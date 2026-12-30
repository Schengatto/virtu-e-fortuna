#!/usr/bin/env bash
# Virtus et Fortuna: installazione e aggiornamento su un server Ubuntu con nginx e certbot.
# Uso:  bash installa.sh [dominio]          installa o aggiorna
#       bash installa.sh [dominio] indietro torna alla versione precedente
# Tocca solo: /var/www/virtus-et-fortuna, un file in conf.d, un file password e il certificato del dominio.
set -euo pipefail
D=${1:-virtusetfortuna.codepress.it}; AZIONE=${2:-installa}
BASE=/var/www/virtus-et-fortuna; CONF=/etc/nginx/conf.d/virtus-et-fortuna.conf; PW=/etc/nginx/virtus-et-fortuna.htpasswd
CERT=/etc/letsencrypt/live/$D; QUI=$(cd "$(dirname "$0")" && pwd)
fermo(){ echo "FERMO: $*" >&2; exit 1; }
[ "$(id -u)" = 0 ] || fermo "serve l'utente root."
[[ $D =~ ^[a-z0-9.-]+$ ]] || fermo "dominio non valido."
for c in nginx certbot openssl curl tar; do command -v $c >/dev/null || fermo "manca il programma $c."; done

if [ "$AZIONE" = indietro ]; then
  P=$(cat $BASE/precedente 2>/dev/null) || fermo "nessuna versione precedente."
  [ -d "$BASE/releases/$P" ] || fermo "la versione $P non c'è più."
  A=$(basename "$(readlink $BASE/current)"); ln -sfn "releases/$P" $BASE/current; echo "$A" > $BASE/precedente
  echo "Online la versione $P."; exit 0
fi

nginx -t 2>/dev/null || fermo "la configurazione nginx del server ha già un errore: non tocco nulla. Controlla con nginx -t."
grep -rlE "server_name[^;]*[[:space:]]$D[ ;]" /etc/nginx --include='*' 2>/dev/null | grep -vxF "$CONF" | grep -q . && fermo "il dominio $D è già usato da un altro sito in /etc/nginx."

# --- file del gioco
T=$(ls -1 "$QUI"/virtus-et-fortuna-*.tar.gz 2>/dev/null | sort -V | tail -1); [ -n "$T" ] || fermo "manca il pacchetto del gioco accanto a questo script."
V=$(basename "$T" .tar.gz); V=${V#virtus-et-fortuna-}
[ -f "$T.sha256" ] && { (cd "$QUI" && sha256sum -c --quiet "$(basename "$T").sha256") || fermo "il pacchetto è rovinato: ricopialo."; }
mkdir -p $BASE/releases $BASE/acme; N=$BASE/releases/.nuova; rm -rf "$N"; mkdir "$N"
tar -xzf "$T" -C "$N" --no-same-owner; [ -f "$N/index.html" ] || fermo "pacchetto incompleto."
chmod -R a+rX,go-w "$N"; rm -rf "${BASE:?}/releases/$V.vecchia"; [ -d "$BASE/releases/$V" ] && mv "$BASE/releases/$V" "$BASE/releases/$V.vecchia"
mv "$N" "$BASE/releases/$V"; rm -rf "${BASE:?}/releases/$V.vecchia"

# --- password: la scegli tu, resta solo sul server
if [ ! -s $PW ]; then
  echo "Scegli l'accesso alla beta. La password non si vede mentre scrivi."
  read -rp "Nome utente: " U; [[ $U =~ ^[A-Za-z0-9._-]+$ ]] || fermo "usa solo lettere, numeri, punto, trattino."
  read -rsp "Password (almeno 10 caratteri): " P1; echo; read -rsp "Ripeti la password: " P2; echo
  [ "$P1" = "$P2" ] || fermo "le due password sono diverse."; [ ${#P1} -ge 10 ] || fermo "password troppo corta."
  (umask 077; printf '%s:%s\n' "$U" "$(printf '%s' "$P1" | openssl passwd -apr1 -stdin)" > $PW); unset P1 P2
fi
G=$(sed -nE 's/^[[:space:]]*user[[:space:]]+([A-Za-z0-9_-]+)([[:space:]]+([A-Za-z0-9_-]+))?;.*/\1 \3/p' /etc/nginx/nginx.conf | head -1); set -- $G; G=${2:-${1:-www-data}}
chown root:"$G" $PW; chmod 640 $PW

# --- nginx: se qualcosa non va si rimette tutto com'era
COPIA=; [ -f $CONF ] && { COPIA=$(mktemp); cp $CONF "$COPIA"; }
ripristina(){ if [ -n "$COPIA" ]; then cp "$COPIA" $CONF; else rm -f $CONF; fi; nginx -t 2>/dev/null && nginx -s reload; fermo "$1 Ho rimesso la configurazione di prima."; }
applica(){ nginx -t 2>/tmp/vef-nginx.log || { cat /tmp/vef-nginx.log >&2; ripristina "nginx rifiuta la nuova configurazione."; }; nginx -s reload; sleep 1; }
HTTP="server {
  listen 80; server_name $D; access_log off;
  location ^~ /.well-known/acme-challenge/ { root $BASE/acme; auth_basic off; }
  location / { return 301 https://\$host\$request_uri; }
}"
if [ ! -s "$CERT/fullchain.pem" ]; then
  getent ahosts "$D" >/dev/null || { echo "I file sono copiati, ma il dominio $D non ha ancora un indirizzo."; fermo "crea il record DNS di tipo A verso questo server e rilancia lo stesso comando."; }
  echo "$HTTP" > $CONF; applica
  mkdir -p $BASE/acme/.well-known/acme-challenge; echo prova-$$ > $BASE/acme/.well-known/acme-challenge/vef
  [ "$(curl -fsS -m 10 "http://$D/.well-known/acme-challenge/vef" 2>/dev/null)" = "prova-$$" ] || ripristina "il dominio $D non arriva a questo server. Controlla il record DNS."
  rm -f $BASE/acme/.well-known/acme-challenge/vef
  certbot certonly --webroot -w $BASE/acme -d "$D" --non-interactive --deploy-hook "nginx -s reload" || ripristina "certificato non ottenuto."
fi
if [ "$(printf '%s\n1.25.1\n' "$(nginx -v 2>&1 | grep -oE '[0-9]+(\.[0-9]+)+')" | sort -V | head -1)" = 1.25.1 ]; then L="listen 443 ssl; http2 on;"; else L="listen 443 ssl http2;"; fi
cat > $CONF <<N
$HTTP
server {
  $L server_name $D;
  ssl_certificate $CERT/fullchain.pem; ssl_certificate_key $CERT/privkey.pem; ssl_protocols TLSv1.2 TLSv1.3;
  root $BASE/current; index index.html;
  # nessun registro delle visite: è quello che dice l'informativa sulla privacy
  access_log off; error_log /dev/null crit;
  auth_basic "Virtus et Fortuna beta"; auth_basic_user_file $PW;
  gzip on; gzip_vary on; gzip_min_length 1024; gzip_types text/css application/javascript text/javascript application/json application/manifest+json image/svg+xml text/plain;
  add_header Cache-Control "no-cache" always; add_header X-Content-Type-Options nosniff always;
  add_header Referrer-Policy same-origin always; add_header X-Robots-Tag "noindex, nofollow" always; add_header X-Frame-Options SAMEORIGIN always;
  location = /manifest.webmanifest { auth_basic off; types { } default_type application/manifest+json; }
  location ~ ^/icons/(192|512|favicon|maskable[^/]*)\.png\$ { auth_basic off; }
  location = /versione.txt { auth_basic off; }
  location = /robots.txt { auth_basic off; default_type text/plain; return 200 "User-agent: *\\nDisallow:\\n"; }
  # le pagine legali devono restare leggibili da tutti
  location ~ ^/(privacy|note-legali)\.html\$ { auth_basic off; }
  location ~ /\. { deny all; }
  location / { try_files \$uri \$uri/ =404; }
}
N
A=$(basename "$(readlink $BASE/current 2>/dev/null || true)"); ln -sfn "releases/$V" $BASE/current; [ -n "$A" ] && [ "$A" != "$V" ] && echo "$A" > $BASE/precedente
applica

id vefdeploy >/dev/null 2>&1 && chown -hR vefdeploy:vefdeploy $BASE

# --- verifica sul sito vero
s(){ curl -ks --noproxy "$D" -m 15 -o /dev/null -w '%{http_code}' --resolve "$D:443:127.0.0.1" "https://$D$1"; }
[ "$(s /)" = 401 ] || fermo "il sito risponde $(s /) invece di chiedere la password: controlla subito."
[ "$(s /privacy.html)" = 200 ] && [ "$(s /manifest.webmanifest)" = 200 ] || fermo "alcune pagine non rispondono."
# conserva le ultime 5 versioni
ls -1dt $BASE/releases/*/ | tail -n +6 | while read -r x; do x=$(basename "$x"); [ "$x" = "$V" ] || [ "$x" = "$(cat $BASE/precedente 2>/dev/null)" ] || rm -rf "${BASE:?}/releases/$x"; done
echo; echo "Fatto: versione $V online su https://$D (protetta da password)."
