#!/usr/bin/env bash
# Eseguito una volta sul server da collega.sh: crea l'utente che può SOLO pubblicare Virtus et Fortuna.
set -euo pipefail
CHIAVE=${1:-}; BASE=/var/www/virtus-et-fortuna; U=vefdeploy; H=/var/lib/vefdeploy; RX=/usr/local/sbin/vef-ricevi
fermo(){ echo "FERMO: $*" >&2; exit 1; }
[ "$(id -u)" = 0 ] || fermo "serve l'utente root."
[[ $CHIAVE =~ ^ssh-ed25519\ [A-Za-z0-9+/=]+$ ]] || fermo "chiave pubblica non valida."
[ -L $BASE/current ] || fermo "prima installa il gioco con installa.sh."
id $U >/dev/null 2>&1 || useradd --system --create-home --home-dir $H --shell /bin/bash $U
usermod -p '*' $U
C=$( ($(command -v sshd || echo /usr/sbin/sshd) -T -C user=$U,host=x,addr=192.0.2.1 2>/dev/null || true) | tr A-Z a-z)
echo "$C" | grep -qE '^pubkeyauthentication no' && fermo "SSH non accetta chiavi su questo server."
if echo "$C" | grep -qE '^allow(users|groups) ' && ! echo "$C" | grep -qE "^allow(users|groups) .*$U"; then fermo "SSH accetta solo utenti elencati: aggiungi $U ad AllowUsers e rilancia."; fi
cat > $RX.tmp <<'R'
#!/usr/bin/env bash
# Unico comando concesso alla chiave di pubblicazione. Accetta: "pubblica VERSIONE SHA256" con il pacchetto in ingresso, "indietro", "stato".
set -euo pipefail; umask 022; export LC_ALL=C PATH=/usr/bin:/bin
BASE=/var/www/virtus-et-fortuna; MAX=$((60*1024*1024)); read -r A V S X <<<"${SSH_ORIGINAL_COMMAND:-stato}" || true
fermo(){ echo "FERMO: $*" >&2; exit 1; }
exec 9>"$HOME/blocco"; flock -w 60 9 || fermo "un'altra pubblicazione è in corso."
ora(){ basename "$(readlink $BASE/current)"; }
passa(){ local p; p=$(ora); ln -s "releases/$1" $BASE/.current.nuovo; mv -Tf $BASE/.current.nuovo $BASE/current; [ "$p" = "$1" ] || { echo "$p" > $BASE/.precedente.nuovo; mv -f $BASE/.precedente.nuovo $BASE/precedente; }; }
rm -f $BASE/.current.nuovo
case "$A" in
 stato) echo "online $(ora)";;
 indietro) P=$(cat $BASE/precedente 2>/dev/null || true); [[ $P =~ ^[0-9]+\.[0-9]+\.[0-9]+(-[0-9a-f]{7})?$ && -d $BASE/releases/$P ]] || fermo "nessuna versione precedente."; passa "$P"; echo "online $P";;
 pubblica)
  [[ $V =~ ^[0-9]+\.[0-9]+\.[0-9]+-[0-9a-f]{7}$ && $S =~ ^[0-9a-f]{64}$ && -z $X ]] || fermo "richiesta non valida."
  T=$(mktemp -d "$HOME/in.XXXXXX"); N=$BASE/releases/.nuova-$$; trap 'rm -rf "$T" "$N"' EXIT
  head -c $((MAX+1)) > "$T/p.tar.gz"; [ "$(stat -c %s "$T/p.tar.gz")" -le $MAX ] || fermo "pacchetto troppo grande."
  [ "$(sha256sum < "$T/p.tar.gz" | cut -d' ' -f1)" = "$S" ] || fermo "pacchetto rovinato durante l'invio."
  # solo file e cartelle normali, niente collegamenti né percorsi che escono dalla cartella
  tar -tvzf "$T/p.tar.gz" > "$T/l" || fermo "archivio illeggibile."; grep -qvE '^[-d]' "$T/l" && fermo "l'archivio contiene collegamenti o file speciali."
  tar -tzf "$T/p.tar.gz" | grep -qE '(^/|(^|/)\.\.(/|$))' && fermo "percorsi non ammessi."
  [ "$(awk '{s+=$3}END{printf "%d",s}' "$T/l")" -le $((MAX*4)) ] || fermo "contenuto troppo grande."
  mkdir "$N"; tar -xzf "$T/p.tar.gz" -C "$N" --no-same-owner --no-same-permissions
  for f in index.html sw.js elenco.json js/data.js js-en/data.js lib/three.min.js privacy.html note-legali.html; do [ -s "$N/$f" ] || fermo "manca $f."; done
  grep -q "const VER = '${V%-*}'" "$N/js/data.js" || fermo "la versione non corrisponde."
  chmod -R a+rX,go-w "$N"
  if [ -d "$BASE/releases/$V" ]; then [ "$(ora)" = "$V" ] && { echo "online $V (già presente)"; exit 0; }; rm -rf "${BASE:?}/releases/$V" 2>/dev/null || fermo "non riesco a sostituire $V."; fi
  mv "$N" "$BASE/releases/$V"; passa "$V"
  P=$(cat $BASE/precedente 2>/dev/null || true)
  ls -1dt $BASE/releases/*/ | tail -n +6 | while read -r x; do x=$(basename "$x"); [ "$x" = "$V" ] || [ "$x" = "$P" ] || rm -rf "${BASE:?}/releases/$x" 2>/dev/null || true; done
  echo "online $V";;
 *) fermo "comando non ammesso.";;
esac
R
chown root:root $RX.tmp; chmod 755 $RX.tmp; mv -f $RX.tmp $RX
chown -hR $U:$U $BASE
install -d -o root -g root -m 755 $H/.ssh
echo "restrict,command=\"$RX\" $CHIAVE vef-github" > $H/.ssh/authorized_keys; chown root:root $H/.ssh/authorized_keys; chmod 644 $H/.ssh/authorized_keys
echo "HOSTKEY $(cut -d' ' -f1,2 /etc/ssh/ssh_host_ed25519_key.pub)"
