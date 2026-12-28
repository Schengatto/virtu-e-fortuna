# Virtù e Fortuna

Gioco di strategia 3D nel browser, ambientato nel Rinascimento italiano e ispirato ai classici Anno 1503 e 1404. In italiano e inglese.

**Gioca:** https://schengatto.github.io/virtu-e-fortuna/

Si parte nel 1450 con una nave e pochi coloni. Si fonda un porto, si costruisce la città, si governano economia e popolazione, si tratta con Milano, Venezia e Napoli e ci si difende da predoni, lanzichenecchi, corsari e pirati.

- Catene produttive con cantieri, carri e lavoratori visibili sulla mappa
- Albero dei saperi con cinque rami: economia, arti, commercio, diplomazia, guerra
- Corte con personaggi storici, da Leonardo a Machiavelli
- Due mappe: un arcipelago generato e l'Italia con le terre confinanti, dalla Provenza alla Bosnia, in quarantuno regioni
- Si costruisce solo nel proprio territorio, che si allarga con mercati e porti
- Sei colture per le fattorie, con rese diverse da terra a terra
- Salvataggi nel browser, con esportazione e importazione su file
- Installabile da Chrome e giocabile senza rete dopo la prima apertura

Date e incontri storici sono liberamente reinventati.

## Sviluppo

Non serve compilare per giocare: basta servire la cartella.

```
npm install
npm start        # server locale
npm run build    # rigenera js-en/ e la cache offline
npm run check    # elenca i testi ancora da tradurre
```

Il codice si modifica in `js/`. La cartella `js-en/` è generata a partire da `js/` e dai dizionari in `i18n/`: non va modificata a mano.

## Librerie

[three.js](https://threejs.org) r147, licenza MIT (vedi `lib/three-LICENSE.txt`).

## Autore

Creato da [Enrico Schintu](https://enricoschintu.com).
