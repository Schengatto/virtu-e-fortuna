#!/usr/bin/env bash
# Si lancia UNA volta dal PC, in Git Bash, dopo aver installato il gioco:  bash collega.sh [nome ssh del server]
# Crea una chiave nuova che può solo pubblicare questo gioco, la salva nei segreti di GitHub e la cancella dal PC.
set -euo pipefail; umask 077
HOST=${1:-codepress}; REPO=${VEF_REPO:-Schengatto/virtu-e-fortuna}; QUI=$(cd "$(dirname "$0")" && pwd)
fermo(){ echo "FERMO: $*" >&2; exit 1; }
for c in gh ssh ssh-keygen; do command -v $c >/dev/null || fermo "manca il programma $c."; done
[ "$(gh api "repos/$REPO" --jq .permissions.admin 2>/dev/null)" = true ] || fermo "gh non è collegato all'account che amministra $REPO. Controlla con: gh auth status"
ssh "$HOST" 'test -L /var/www/virtus-et-fortuna/current' || fermo "il gioco non risulta installato su $HOST: lancia prima installa.sh."
T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
ssh-keygen -q -t ed25519 -N '' -C vef-github -f "$T/k"
PUB=$(cut -d' ' -f1,2 "$T/k.pub")
OUT=$(ssh "$HOST" "bash -s -- '$PUB'" < "$QUI/attiva.sh") || fermo "preparazione del server non riuscita."
HK=$(printf '%s\n' "$OUT" | sed -n 's/^HOSTKEY //p' | tr -d '\r'); [ -n "$HK" ] || fermo "il server non ha dato la sua chiave."
IP=$(ssh -G "$HOST" | awk '$1=="hostname"{print $2}' | tr -d '\r'); PORTA=$(ssh -G "$HOST" | awk '$1=="port"{print $2}' | tr -d '\r')
[ "$PORTA" = 22 ] && N=$IP || N="[$IP]:$PORTA"; echo "$N $HK" > "$T/kh"
ssh -F /dev/null -i "$T/k" -p "$PORTA" -o IdentitiesOnly=yes -o BatchMode=yes -o StrictHostKeyChecking=yes -o UserKnownHostsFile="$T/kh" "vefdeploy@$IP" stato | grep '^online ' || fermo "la chiave nuova non funziona."
gh secret set VEF_SSH_KEY -R "$REPO" < "$T/k"
gh variable set VEF_SSH_HOST -R "$REPO" --body "$IP"; gh variable set VEF_SSH_PORT -R "$REPO" --body "$PORTA"
gh variable set VEF_KNOWN_HOSTS -R "$REPO" --body "$(cat "$T/kh")"; gh variable set VEF_DEPLOY -R "$REPO" --body on
gh workflow run pubblica.yml -R "$REPO" && echo "Fatto: prima pubblicazione avviata. La chiave è stata cancellata da questo PC."
