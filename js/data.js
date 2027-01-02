// Virtus et Fortuna: dati di gioco. Tutti i numeri del bilanciamento stanno qui.
const VER = '0.82.0';
const RES = {
  wood:{n:'Legname',g:'Costruzione',p:4}, planks:{n:'Assi',g:'Costruzione',p:7}, stone:{n:'Pietra',g:'Costruzione',p:8},
  clay:{n:'Argilla',g:'Costruzione',p:4}, bricks:{n:'Mattoni',g:'Costruzione',p:9}, tools:{n:'Attrezzi',g:'Costruzione',p:16}, glass:{n:'Vetro',g:'Costruzione',p:20},
  fish:{n:'Pesce',g:'Cibo',p:5}, meat:{n:'Selvaggina',g:'Cibo',p:7}, grain:{n:'Grano',g:'Dispensa',p:4}, veg:{n:'Ortaggi',g:'Cibo',p:5}, citrus:{n:'Agrumi',g:'Cibo',p:9}, oil:{n:'Olio d’oliva',g:'Dispensa',p:13}, saffron:{n:'Zafferano',g:'Dispensa',p:36}, flour:{n:'Farina',g:'Dispensa',p:6},
  bread:{n:'Pane',g:'Cibo',p:7}, cheese:{n:'Formaggio',g:'Cibo',p:8}, ham:{n:'Salumi',g:'Cibo',p:10}, salt:{n:'Sale',g:'Dispensa',p:8}, hops:{n:'Luppolo',g:'Dispensa',p:5},
  beer:{n:'Birra',g:'Dispensa',p:10}, grapes:{n:'Uva',g:'Dispensa',p:6}, wine:{n:'Vino',g:'Dispensa',p:15}, spice:{n:'Spezie',g:'Dispensa',p:24},
  wool:{n:'Lana',g:'Beni',p:6}, hemp:{n:'Canapa e lino',g:'Beni',p:6}, cloth:{n:'Tessuti',g:'Beni',p:12}, hides:{n:'Pelli',g:'Beni',p:8}, clothes:{n:'Velluti',g:'Beni',p:24},
  wax:{n:'Cera',g:'Beni',p:8}, candles:{n:'Candele',g:'Beni',p:16}, leather:{n:'Cuoio',g:'Beni',p:16}, shoes:{n:'Calzature',g:'Beni',p:30}, cocoons:{n:'Seta grezza',g:'Beni',p:16}, silk:{n:'Seta',g:'Beni',p:46}, maiolica:{n:'Maiolica',g:'Beni',p:19}, jewels:{n:'Gioielli',g:'Beni',p:52}, art:{n:'Opere d’arte',g:'Beni',p:64}, books:{n:'Libri a stampa',g:'Beni',p:44},
  ore:{n:'Minerale di ferro',g:'Metalli',p:7}, coal:{n:'Carbone',g:'Metalli',p:6}, iron:{n:'Ferro',g:'Metalli',p:14}, gold:{n:'Oro grezzo',g:'Metalli',p:28},
  weapons:{n:'Spade',g:'Armi e cavalli',p:30}, bows:{n:'Balestre',g:'Armi e cavalli',p:20}, armor:{n:'Armature',g:'Armi e cavalli',p:38}, horses:{n:'Cavalli',g:'Armi e cavalli',p:42}, powder:{n:'Polvere da sparo',g:'Armi e cavalli',p:26}
};
// gruppi della barra delle risorse: k = merci mostrate sempre in vista, i = icona
const RGROUPS = [{n:'Costruzione',i:'planks',k:['wood','planks','stone']},{n:'Cibo',i:'bread',k:['fish','bread']},{n:'Dispensa',i:'beer',k:['grain','beer']},{n:'Beni',i:'cloth',k:['cloth','clothes']},{n:'Metalli',i:'iron',k:['coal','iron']},{n:'Armi e cavalli',i:'weapons',k:['weapons','bows']}];
for (const g of RGROUPS) g.r = Object.keys(RES).filter(r => RES[r].g === g.n);
// merci che stanno nel granaio; tutte le altre vanno in magazzino
const CIBO = new Set(['fish','meat','grain','veg','citrus','oil','saffron','flour','bread','cheese','ham','salt','hops','beer','grapes','wine','spice']);
const FOODS = ['fish','meat','bread','cheese','ham','veg','citrus'];
// colture delle fattorie: o = raccolto per giro di lavoro, h = resa per stagione (primavera, estate, autunno, inverno), l = livello di fattoria richiesto
const CROPS = [
  {n:'Grano',o:{grain:2},h:[1,1.35,1.2,.35],d:'Farina per il pane e malto per la birra.'},
  {n:'Ortaggi e legumi',o:{veg:1.5},h:[1.2,1.2,1,.7],d:'Cavoli, fave e cipolle: si mangiano subito, anche d’inverno.'},
  {n:'Olivo',o:{oil:.8},h:[.7,.8,1.9,.7],d:'Olio per la tavola e le lampade: con l’olio in dispensa la gente è più felice.'},
  {n:'Agrumi',o:{citrus:1.1},h:[1.1,.6,.9,1.4],d:'Arance e limoni: cibo pregiato che matura d’inverno.'},
  {n:'Canapa e lino',o:{hemp:1.7},h:[.9,1.6,1.1,.3],d:'Fibre per i tessitori quando manca la lana.'},
  {n:'Zafferano',o:{saffron:.3},h:[.6,.5,2.3,.4],l:1,d:'Oro rosso dei campi: rende poco, si vende a caro prezzo.'}];
// resa dei terreni per coltura, nell’ordine qui sopra; 0 = non cresce
const SOIL_I = [[1,1,1.3,0,1,1.1],[1.2,1.1,.6,0,1.3,0],[1.1,1.2,.6,0,1.4,0],[1,1.4,1.1,1.2,1,0],[1.4,1,1.1,1.5,.7,.6],[1.1,.8,1.1,1,.7,1.4],[.7,.8,1.1,1.1,.7,0],[1,1.1,1.2,.6,.9,1.5],[1.3,1,1.6,.9,.7,0],[.8,.9,1.4,1.4,.8,.7]];
const SOIL_A = [[1.1,1,1,0,1,.8],[1.2,1.1,.6,0,1.3,0],[1,1.2,.8,0,1.3,.6],[1.1,1.1,1.2,1.1,.8,0],[1,1,1.3,1.3,.7,0],[1.2,1,.8,0,1.2,1.2],[.9,1.2,1.2,1.2,.8,0],[1.1,.9,1,0,1,1.4],[1,1,1.5,.9,.8,0],[.9,1.1,1.1,1.5,.7,.8]];
const SEASONS = ['Primavera','Estate','Autunno','Inverno'];
const SEASON_LEN = 90;
const MONTHS = ['Gennaio','Febbraio','Marzo','Aprile','Maggio','Giugno','Luglio','Agosto','Settembre','Ottobre','Novembre','Dicembre'], PEACE = 1080; // tre anni di pace da quando il castello è finito; prima nessuno attacca
const HARVEST = [1,1.35,1.2,.35];

// c=categoria, s=[larghezza,profondità], k=costo (g=monete), w=lavoratori, u=manutenzione/min, i=ingressi, o=uscite, t=secondi per ciclo
// un=[classe minima, abitanti richiesti], r=raggio, sv=servizio, site=vincolo di posizione, act=attività per la gestione dei lavoratori
// schede delle costruzioni: id, nome, icona, edifici in ordine di filiera
// ogni categoria è divisa in gruppi, e dentro un gruppo gli edifici seguono la filiera: chi produce sta prima di chi lavora
const CATS = [
  ['casa','Borgo','house',[['Abitato',['castle','house','market','well','pompieri','cimitero']],['Strade',['road','paved','bridge']],['Depositi',['store','granaio']],['Porti e feudi',['port','cantiere','outpost','rocca']]]],
  ['cibo','Cibo','bakery',[['Pesce e carne',['fisher','hunter','dairy','norcineria']],['Pane',['farm','mill','bakery']],['Birra',['hopfarm','brewery']],['Vino',['vineyard','winery']]]],
  ['mat','Materiali','lumber',[['Legno',['lumber','sawmill','charcoal']],['Pietra e argilla',['quarry','claypit','kiln','glassworks']],['Ferro',['coalmine','ironmine','smelter','toolmaker']],['Sale e oro',['saltmine','goldmine']]]],
  ['art','Botteghe','weaver',[['Lana',['sheep','weaver','tailor']],['Seta',['gelseto','setificio']],['Cuoio',['conceria','calzolaio']],['Casa',['vasaio','apiary','chandler']],['Lusso',['scriptorium','artshop','goldsmith']]]],
  ['sap','Servizi','school',[['Fede e sapere',['chapel','school','academy']],['Salute',['doctor','dentist','infirmary']],['Denaro',['gabella','bank']],['Svago',['tavern','bath','arena']],['Verde',['garden','parco']]]],
  ['dec','Decorazioni','fontana',[['Arredo',['aiuola','statua','fontana']],['Piazze',['piazza','piazzona']],['Monumenti',['monumento','arco','battistero','colosso','tempio','anfiteatro','opera']]]],
  ['mil','Guerra','barracks',[['Truppe',['barracks','archery','stable','siege']],['Armi',['weaponsmith','armorer','bowyer','powdermill']],['Mura e torri',['wall','gate','tower','beacon','fortezza']],['Artiglieria',['ballista','bastion','battery']],['Trappole',['stakes','fossa','tagliola','pece','mina','calderone']]]]].map(c=>[c[0],c[1],c[2],c[3].flatMap(g=>g[1]),c[3]]);
const B = {
  castle:{n:'Castello',c:'mil',uniq:1,lv:['Mastio di legno','Rocca del podestà','Castello signorile','Castello ducale','Fortezza del principe'],d:'Il centro del borgo: il primo edificio da costruire dopo il porto. Il suo livello decide quali edifici puoi costruire e fin dove si evolvono. Custodisce tesoro e merci, addestra la milizia e tira sugli assalitori. Finito il castello hai tre anni di pace; se cade, la partita è persa.',s:[5,5],hp:[3600,6000,9500,14000,20000],k:{g:800,planks:70,stone:60,tools:12},rng:[7,8,9,9.8,10.5],dmg:[9,13,18,23,30],rate:1.1,
    ups:[{g:600,planks:40,stone:40},{g:2000,planks:50,stone:90,bricks:60,tools:20},{g:4800,stone:170,bricks:120,tools:40,glass:16,cloth:15},{g:10000,stone:300,bricks:200,tools:80,glass:40,iron:40,books:6,jewels:6}]},
  hall:{n:'Municipio',c:'casa',uniq:1,lv:['Casa comune','Palazzo del Podestà','Palazzo del Popolo','Palazzo della Signoria','Palazzo Ducale'],d:'L’edificio cardine del borgo: il suo livello decide quali edifici puoi costruire e fino a che livello puoi farli evolvere.',s:[3,3],k:{g:150,planks:14,stone:8},hp:[700,1100,1700,2500,3600],
    ups:[{g:400,planks:30,stone:20},{g:1200,planks:40,stone:40,bricks:40,tools:10},{g:3000,stone:90,bricks:80,tools:25,glass:12,cloth:15},{g:7000,stone:180,bricks:120,tools:50,glass:40,books:6,jewels:6}]},
  road:{n:'Strada sterrata',c:'casa',d:'Collega ogni edificio al porto, al castello, a un magazzino o a un granaio. Trascina per tracciarla. Se attraversa le tue mura, in quel punto nasce una porta.',s:[1,1],k:{g:1},line:1},
  paved:{n:'Strada lastricata',c:'casa',d:'I carri vanno più veloci di circa il 40%. Trascinala su una strada sterrata per lastricarla, oppure tocca una strada già fatta.',s:[1,1],k:{g:3,stone:1},line:1},
  bridge:{n:'Ponte',c:'casa',d:'Scavalca i fiumi. Trascina da una riva all’altra: sull’acqua nasce il ponte, sulla terra la strada. Con la strada lastricata diventa di pietra.',s:[1,1],k:{g:8,planks:3},line:1},
  house:{n:'Casa',c:'casa',lv:['Casa di contadini','Casa di artigiani','Casa di mercanti','Palazzo patrizio'],d:'Dà un tetto agli abitanti. Va costruita vicino a un mercato. Con i beni e i servizi richiesti puoi farla evolvere fino a palazzo.',s:[2,2],k:{g:15,planks:3},hp:[180,260,360,520],
    ups:[{g:40,planks:4,bricks:4},{g:120,bricks:8,stone:5,tools:3},{g:320,stone:12,glass:6,tools:4}]},
  store:{n:'Magazzino',c:'casa',lv:['Magazzino','Magazzino fortificato','Fondaco','Gran fondaco'],d:'Conserva materiali, beni, metalli e armi: ne aumenta la capienza e accorcia i viaggi dei carri. Mettilo vicino a cave, miniere e botteghe. Per il cibo serve il granaio.',s:[3,2],k:{g:80,planks:8,stone:4},u:4,hp:[350,600,900,1350]},
  granaio:{n:'Granaio',c:'cibo',lv:['Granaio di legno','Granaio comunale','Granaio della signoria','Gran granaio'],d:'Conserva tutto il cibo e la dispensa, dal grano al vino: ne aumenta la capienza e accorcia i viaggi dei carri. Mettilo vicino a campi, mulini e pescatori.',s:[2,2],k:{g:80,planks:8,stone:4},u:4,hp:[300,550,850,1300]},
  port:{n:'Porto',c:'casa',lv:['Porto commerciale','Porto grande','Porto franco','Porto dell’arsenale'],d:'Il punto di partenza del feudo: raccoglie le merci, accoglie le navi e migliora i prezzi. Va costruito sulla riva. Ogni feudo ha un solo porto.',s:[3,3],uniq:1,k:{g:600,planks:60,stone:20,tools:20},w:2,u:6,site:'coast',act:'serv',hp:[450,700,1000,1500]},

  outpost:{n:'Porto di un nuovo feudo',c:'casa',max:1,lv:['Porto del feudo','Porto grande del feudo','Porto franco del feudo'],d:'Fonda un altro feudo su una costa libera. Una tua nave deve avere a bordo i materiali e salpa per costruirlo; poi un cargo riporta a casa le merci raccolte.',s:[3,3],k:{g:1800,planks:45,stone:30,tools:15},u:10,site:'coast',hp:[450,700,1000]},

  cantiere:{n:'Cantiere navale',c:'casa',uniq:1,lv:['Squero','Cantiere navale','Arsenale'],d:'Qui nasce la tua flotta: caravelle per il commercio, caracche armate e galeoni da guerra. Va costruito sulla riva, davanti al mare aperto.',s:[3,3],k:{g:280,planks:24,stone:8,tools:4},w:3,u:8,site:'coast',act:'serv',hp:[420,700,1100],ups:[{g:900,planks:40,stone:30,tools:12},{g:2600,planks:60,stone:60,bricks:30,iron:20}]},
  fisher:{n:'Pescatore',c:'cibo',lv:['Capanno del pescatore','Casa dei pescatori','Pescheria','Tonnara'],d:'Le barche raggiungono la riserva di pesca più vicina e tornano con il pesce. Ogni riserva regge 4 pescatori. Va posato a cavallo della riva, metà a terra e metà in acqua.',s:[2,2],k:{g:60,planks:4},w:2,u:3,o:{fish:1.3},t:9,site:'coast'},
  hunter:{n:'Cacciatore',c:'cibo',lv:['Capanno di caccia','Casa di caccia','Riserva di caccia'],d:'Selvaggina e pelli. Si costruisce ovunque: i cacciatori raggiungono i cervi che vivono vicino ai boschi grandi.',s:[2,2],k:{g:70,planks:4},w:2,u:3,o:{meat:1.5,hides:.7},t:12},
  farm:{n:'Fattoria',c:'cibo',lv:['Campi','Fattoria','Grande podere','Tenuta modello'],d:'Coltiva la terra: grano, ortaggi, olivi, agrumi, canapa o zafferano. La coltura si sceglie dopo averla costruita.',s:[4,4],k:{g:110,planks:6,tools:2},w:4,u:5,o:{grain:2},t:13,sea:1,},
  mill:{n:'Mulino',c:'cibo',lv:['Mulino a vento','Mulino grande','Mulino dei maestri','Mulini a doppia ruota'],d:'Macina il grano in farina.',s:[2,2],k:{g:120,planks:8,stone:4,tools:3},w:2,u:5,i:{grain:1},o:{flour:1},t:7,},
  bakery:{n:'Forno',c:'cibo',lv:['Forno','Panetteria','Forno di corte','Forni pubblici'],d:'Pane fresco: il cibo più efficiente per un borgo che cresce.',s:[2,2],k:{g:100,planks:4,bricks:6},w:2,u:5,i:{flour:1,wood:.2},o:{bread:2},t:11,},
  dairy:{n:'Caseificio',c:'cibo',lv:['Pascolo','Caseificio','Cascina','Gran cascina'],d:'Mucche al pascolo: formaggio e un po’ di pelli.',s:[4,3],k:{g:160,planks:8,tools:3},w:3,u:6,o:{cheese:1,hides:.35},t:11,},
  norcineria:{n:'Norcineria',c:'cibo',lv:['Porcile','Norcineria','Gran norcineria'],d:'Alleva i maiali con il grano e ne conserva la carne sotto sale. I salumi sono un cibo in più sulla tavola di tutti, e ogni 4 salumi si ricava anche una pelle.',s:[3,3],k:{g:140,planks:8,stone:4},w:2,u:5,i:{grain:1,salt:.25},o:{ham:1.6,hides:.4},t:12,},
  saltmine:{n:'Salina',c:'cibo',lv:['Cava di sale','Salina','Salina reale'],d:'Il sale conserva i cibi degli artigiani. Va su un giacimento di sale.',s:[3,3],k:{g:140,planks:8,tools:4},w:3,u:6,o:{salt:1},t:10,site:'salt',},
  hopfarm:{n:'Luppoleto',c:'cibo',lv:['Luppoleto','Luppoleto a filari','Grande luppoleto'],d:'Luppolo per i birrai.',s:[3,3],k:{g:100,planks:5,tools:2},w:2,u:4,o:{hops:1},t:11,sea:1,},
  brewery:{n:'Birrificio',c:'cibo',lv:['Birrificio','Casa della birra','Birrificio di corte','Gran birrificio'],d:'Luppolo e grano diventano birra.',s:[2,2],k:{g:140,planks:6,bricks:6,tools:2},w:2,u:6,i:{hops:1,grain:.5},o:{beer:1.5},t:11,},
  vineyard:{n:'Vigneto',c:'cibo',lv:['Vigneto','Vigna a terrazze','Tenuta'],d:'Uva per il vino dei mercanti.',s:[4,3],k:{g:180,planks:6,tools:4},w:3,u:6,o:{grapes:1.3},t:12,sea:1,},
  winery:{n:'Cantina',c:'cibo',lv:['Cantina','Cantina a volte','Cantina ducale','Cantina reale'],d:'Pigia l’uva e riempie le botti.',s:[2,2],k:{g:220,planks:6,bricks:8,tools:4},w:2,u:8,i:{grapes:1},o:{wine:1},t:10,},

  lumber:{n:'Boscaiolo',c:'mat',lv:['Capanno del boscaiolo','Casa dei boscaioli','Segheria forestale','Compagnia dei legnami'],d:'Legname da costruzione e da ardere. I boscaioli escono, abbattono gli alberi uno a uno e li riportano. Ogni carico costa tre alberi, che ricrescono in 5 minuti. Due capanni vicini si tolgono il bosco a vicenda.',s:[2,2],k:{g:50,planks:2},w:2,u:2,o:{wood:1.5},t:6,site:'forest',r:6},
  sawmill:{n:'Segheria',c:'mat',lv:['Segheria','Segheria ad acqua','Falegnameria','Segheria dell’arsenale'],d:'Taglia i tronchi in assi.',s:[2,2],k:{g:70,wood:6,tools:1},w:2,u:3,i:{wood:1},o:{planks:1.25},t:7},
  quarry:{n:'Cava di pietra',c:'mat',lv:['Cava','Cava a gradoni','Cava dei maestri','Cava di marmo'],d:'Pietra per mura, chiese e palazzi. Va su un giacimento di pietra.',s:[3,3],k:{g:100,planks:8,tools:3},w:4,u:5,o:{stone:1},t:8,site:'stone'},
  claypit:{n:'Cava d’argilla',c:'mat',lv:['Cava d’argilla','Cava profonda','Grande cava'],d:'Argilla per i mattoni. Va su un giacimento d’argilla.',s:[3,3],k:{g:70,planks:5,tools:1},w:2,u:3,o:{clay:1},t:7,site:'clay'},
  kiln:{n:'Fornace',c:'mat',lv:['Fornace','Fornace doppia','Mattonificio','Fornace dei maestri'],d:'Cuoce l’argilla in mattoni.',s:[2,2],k:{g:90,planks:4,stone:6},w:3,u:4,i:{clay:1,wood:.4},o:{bricks:1.2},t:8},
  glassworks:{n:'Vetreria',c:'mat',lv:['Vetreria','Bottega dei vetrai','Vetreria d’arte','Vetreria muranese'],d:'Fonde sabbia di cava in vetro.',s:[3,2],k:{g:300,bricks:14,stone:8,tools:8},w:3,u:9,i:{stone:.5,coal:.6},o:{glass:1},t:12,},

  charcoal:{n:'Carbonaia',c:'min',lv:['Carbonaia','Carbonaia doppia','Forni da carbone'],d:'Il legname brucia piano sotto la terra e diventa carbone. Va bene dove non ci sono vene di carbone, ma consuma molti alberi.',s:[2,2],k:{g:110,planks:4,stone:6,tools:2},w:2,u:4,i:{wood:2},o:{coal:1},t:11},
  coalmine:{n:'Miniera di carbone',c:'min',lv:['Pozzo di carbone','Miniera di carbone','Miniera profonda','Miniera con argani'],d:'Combustibile per fucine e vetrerie.',s:[3,3],k:{g:160,planks:10,tools:4},w:4,u:7,o:{coal:1},t:9,site:'coal',},
  ironmine:{n:'Miniera di ferro',c:'min',lv:['Pozzo di ferro','Miniera di ferro','Miniera profonda','Miniera con argani'],d:'Minerale da fondere.',s:[3,3],k:{g:180,planks:10,tools:4},w:4,u:7,o:{ore:1},t:9,site:'ore',},
  smelter:{n:'Fonderia',c:'min',lv:['Bassofuoco','Fonderia','Altoforno','Ferriera ducale'],d:'Minerale e carbone diventano ferro.',s:[2,2],k:{g:180,bricks:8,stone:8,tools:3},w:3,u:7,i:{ore:1,coal:.5},o:{iron:1},t:9,},
  toolmaker:{n:'Fabbro',c:'min',lv:['Fabbro','Bottega del fabbro','Mastro fabbro','Officina ducale'],d:'Attrezzi per costruire ed evolvere gli edifici.',s:[2,2],k:{g:140,planks:4,bricks:6,stone:4},w:2,u:5,i:{iron:.5,wood:.5},o:{tools:1},t:10,},
  goldmine:{n:'Miniera d’oro',c:'min',lv:['Filone d’oro','Miniera d’oro','Miniera reale'],d:'Oro per gli orafi. Raro e ambito dai nemici.',s:[3,3],k:{g:600,planks:20,tools:12,stone:10},w:5,u:14,o:{gold:1},t:15,site:'gold',},

  sheep:{n:'Ovile',c:'art',lv:['Ovile','Fattoria delle pecore','Grande ovile'],d:'Lana per i tessitori.',s:[3,3],k:{g:90,planks:5},w:2,u:3,o:{wool:1},t:10,},
  weaver:{n:'Tessitore',c:'art',lv:['Tessitore','Bottega dei telai','Drapperia','Arte della lana'],d:'Lana in tessuti.',s:[2,2],k:{g:120,planks:5,bricks:4},w:2,u:5,i:{wool:1},o:{cloth:1},t:10,},
  tailor:{n:'Sartoria',c:'art',lv:['Sartoria','Sartoria fine','Atelier di corte'],d:'Vesti eleganti da tessuti e pelli.',s:[2,2],k:{g:240,planks:6,bricks:8,tools:4},w:3,u:8,i:{cloth:1,hides:.5},o:{clothes:1},t:12,},
  gelseto:{n:'Gelseto',c:'art',lv:['Gelseto','Gelseto a filari','Bigattiera'],d:'Le foglie dei gelsi nutrono i bachi, che filano i bozzoli di seta grezza.',s:[3,3],k:{g:170,planks:6,tools:3},w:2,u:5,o:{cocoons:1},t:13,sea:1,},
  setificio:{n:'Setificio',c:'art',lv:['Filatoio','Setificio','Arte della seta'],d:'I torcitoi trasformano la seta grezza in stoffe che mezza Europa vuole comprare. È anche un agio per mercanti e nobili.',s:[3,2],k:{g:420,bricks:14,planks:10,tools:8},w:3,u:11,i:{cocoons:1.2},o:{silk:1},t:15,},
  conceria:{n:'Conceria',c:'art',lv:['Conceria','Conceria a vasche','Arte dei cuoiai'],d:'Le pelli stanno in ammollo con sale e corteccia e diventano cuoio. Il cattivo odore arriva lontano, tienila distante dalle case.',s:[3,2],k:{g:130,planks:8,stone:6},w:2,u:5,i:{hides:1,salt:.2},o:{leather:1},t:10,},
  calzolaio:{n:'Calzolaio',c:'art',lv:['Calzolaio','Bottega del calzolaio','Calzolaio di corte'],d:'Scarpe e stivali di cuoio. Sono un agio per artigiani, mercanti e nobili.',s:[2,2],k:{g:160,planks:6,bricks:6,tools:2},w:2,u:6,i:{leather:.8},o:{shoes:1},t:13,},
  vasaio:{n:'Maiolicaro',c:'art',lv:['Vasaio','Bottega della maiolica','Maiolicaro ducale'],d:'Piatti e boccali dipinti nati dall’argilla e dal fuoco. Sono un agio per artigiani, mercanti e nobili.',s:[2,2],k:{g:150,planks:4,bricks:8,tools:2},w:2,u:5,i:{clay:.8,wood:.4},o:{maiolica:1},t:12,},
  apiary:{n:'Apiario',c:'art',lv:['Apiario','Apiario grande','Giardino delle api'],d:'Cera per le candele.',s:[2,2],k:{g:100,planks:5},w:1,u:3,o:{wax:1},t:13,sea:1,},
  chandler:{n:'Candelaio',c:'art',lv:['Candelaio','Cereria','Cereria reale'],d:'Candele per case, scuole e scriptoria.',s:[2,2],k:{g:180,planks:4,bricks:6,tools:3},w:2,u:6,i:{wax:1},o:{candles:1},t:11,},
  scriptorium:{n:'Scriptorium',c:'art',lv:['Scriptorium','Stamperia','Stamperia aldina'],d:'Dai copisti ai torchi: pelli e candele diventano libri. Produce anche punti sapere.',s:[3,2],k:{g:500,bricks:16,stone:12,glass:6,tools:8},w:3,u:12,i:{hides:1,candles:.4},o:{books:1},t:15,},
  goldsmith:{n:'Orafo',c:'art',lv:['Orafo','Bottega orafa','Gioielliere di corte','Bottega dei maestri orafi'],d:'Gioielli per i nobili.',s:[2,2],k:{g:500,bricks:12,glass:6,tools:8},w:2,u:12,i:{gold:1,coal:.3},o:{jewels:1},t:14,},

  artshop:{n:'Bottega d’arte',c:'art',lv:['Bottega d’arte','Bottega del maestro','Scuola d’arte'],d:'Marmo, tela e pigmenti diventano statue e dipinti per i nobili.',s:[2,2],k:{g:450,bricks:14,stone:10,glass:4},w:3,u:11,i:{stone:.6,cloth:.4},o:{art:.8},t:18},
  bank:{n:'Banco',c:'serv',uniq:1,lv:['Banco dei cambi','Banco di famiglia','Gran banco','Banco di San Giorgio'],d:'Presta e cambia monete: rende ogni minuto in base agli abitanti. Se ne può avere uno solo.',s:[3,2],k:{g:900,bricks:24,stone:16,glass:4,iron:4},w:3,u:6,hp:[400,600,900,1350]},
  academy:{n:'Accademia',c:'serv',uniq:1,lv:['Accademia','Accademia platonica','Accademia dei Lincei','Accademia universale'],d:'Filosofi, medici e ingegneri a confronto: molti punti sapere. Se ne può avere una sola.',s:[3,3],k:{g:1200,bricks:20,stone:36,glass:8,books:4},w:4,u:16,hp:[500,800,1200,1800]},
  market:{n:'Mercato',c:'serv',max:1,lv:['Piazza del mercato','Mercato coperto','Loggia dei mercanti','Gran loggia'],d:'Le case si possono costruire solo nei suoi dintorni, nella zona dorata. Ogni livello la allarga. Puoi averne uno per ogni livello del castello.',s:[3,3],k:{g:100,planks:8},w:2,u:5,sv:'market',r:11},
  well:{n:'Pozzo',c:'serv',lv:['Pozzo','Fontana','Fontana monumentale'],d:'Acqua pulita: spegne gli incendi nei dintorni e rende più felici le case vicine.',s:[1,1],k:{g:40,stone:4},u:1,sv:'well',r:6},
  chapel:{n:'Cappella',c:'serv',lv:['Cappella','Basilica','Cattedrale con cupola'],d:'La fede del borgo. Gli artigiani vogliono una cappella, i mercanti una basilica, i nobili una cattedrale.',s:[3,4],k:{g:200,planks:8,stone:14},w:1,u:8,sv:'chapel',r:11,hp:[500,900,1800],
    ups:[{g:700,stone:40,bricks:30,tools:12},{g:3000,stone:140,glass:40,tools:40,gold:10}]},
  tavern:{n:'Taverna',c:'serv',lv:['Taverna','Locanda','Gran locanda'],d:'Birra, musica e pettegolezzi per gli artigiani.',s:[2,2],k:{g:140,planks:8,bricks:4},w:2,u:6,sv:'tavern',r:9,},
  infirmary:{n:'Infermeria',c:'serv',lv:['Erborista','Infermeria','Ospedale','Ospedale maggiore'],d:'Limita le pestilenze. I soldati feriti guariscono in fretta se li porti nella sua zona, e a ogni livello la cura è più rapida.',s:[2,2],k:{g:180,planks:6,bricks:8},w:2,u:7,sv:'infirmary',r:11,},
  school:{n:'Scuola',c:'serv',lv:['Scuola d’abaco','Collegio','Studio universitario','Università'],d:'Produce i punti sapere da spendere nell’albero dei saperi. I mercanti la vogliono vicino a casa.',s:[3,2],k:{g:180,planks:12,stone:8,tools:2},w:2,u:6,sv:'school',r:10,},
  bath:{n:'Bagno pubblico',c:'serv',lv:['Bagno pubblico','Terme','Terme ducali'],d:'Acqua calda e buona compagnia per i mercanti.',s:[2,2],k:{g:300,bricks:14,stone:10,tools:4},w:2,u:9,sv:'bath',r:9,},
  garden:{n:'Giardino',c:'serv',lv:['Giardino','Giardino all’italiana','Giardino delle fontane'],d:'Verde, siepi e statue: rende più gradita la zona, così le case possono evolvere anche vicino alle botteghe.',s:[2,2],k:{g:60,planks:2,stone:2},u:2,r:8},
  aiuola:{n:'Aiuola',c:'dec',dec:1,d:'Fiori di stagione in un cordolo di pietra. Piccola ed economica, sta bene lungo le strade.',s:[1,1],k:{g:20,stone:1},u:.4,r:5},
  statua:{n:'Statua',c:'dec',dec:1,d:'Una figura di marmo su un piedistallo, per dare un volto a un angolo di strada.',s:[1,1],k:{g:220,stone:16,tools:2},u:2,r:6},
  fontana:{n:'Fontana monumentale',c:'dec',dec:1,d:'Acqua che scende di vasca in vasca. Rinfresca la zona e attira chi passeggia.',s:[2,2],k:{g:700,stone:40,tools:5},u:5,r:8},
  monumento:{n:'Monumento equestre',c:'dec',dec:1,d:'Un condottiero di bronzo a cavallo, alto sul suo basamento.',s:[2,2],k:{g:7000,stone:140,iron:40,tools:25},u:18,r:9},
  colosso:{n:'Colosso di marmo',c:'dec',dec:1,d:'Una statua gigantesca, più alta delle case, che si vede da tutto il borgo.',s:[3,3],k:{g:20000,stone:480,tools:60,art:12},u:32,r:14},
  piazza:{n:'Piazza',c:'dec',dec:1,d:'Lastricato, panchine, alberi e un obelisco al centro. Il posto giusto per incontrarsi.',s:[3,3],k:{g:650,stone:45,bricks:20},u:4,r:8},
  piazzona:{n:'Piazza grande',c:'dec',dec:1,d:'Il salotto della città: un ventaglio di mattoni, una fontana a tre vasche, un portico e le statue agli angoli.',s:[5,5],k:{g:10000,stone:280,bricks:160,tools:30},u:26,r:13},
  parco:{n:'Parco signorile',c:'dec',dec:1,d:'Viali, labirinto di siepi, laghetto e frutteto. Aria buona per tutto il quartiere.',s:[4,4],k:{g:1800,planks:30,stone:50,tools:8},u:10,r:12},
  arco:{n:'Arco trionfale',c:'dec',dec:1,uniq:1,d:'Un arco dell’antica Roma liberato dalla terra e restaurato. Ce n’è uno solo.',s:[3,2],k:{g:13000,stone:400,tools:45},u:24,r:12},
  battistero:{n:'Battistero',c:'dec',dec:1,uniq:1,d:'Otto lati di marmo bianco e verde con le porte dorate. Ce n’è uno solo.',s:[3,3],k:{g:17000,stone:420,bricks:140,glass:40,tools:50},u:30,r:14},
  tempio:{n:'Tempio antico',c:'dec',dec:1,uniq:1,d:'Colonne e timpano di un culto dimenticato, che gli umanisti vengono a disegnare. Ce n’è uno solo.',s:[3,4],k:{g:24000,stone:560,bricks:120,tools:70},u:34,r:14},
  anfiteatro:{n:'Anfiteatro romano',c:'dec',dec:1,uniq:1,d:'Le arcate di un’arena romana, in parte crollate, tornate a essere l’orgoglio della città. Ce n’è uno solo.',s:[5,5],k:{g:38000,stone:700,bricks:300,tools:100},u:50,r:17},
  opera:{n:'La Grande Opera',c:'dec',uniq:1,lv:['Fondamenta della Grande Opera','Navate della Grande Opera','Facciata della Grande Opera','Cupola della Grande Opera'],d:'Il tempio più grande d’Italia, l’ultima prova del Magnifico. Si innalza in quattro tappe, e fra una e l’altra passa un anno di lavori. Ce n’è uno solo.',s:[5,5],k:{g:15000,stone:400,bricks:200,planks:100},u:30,r:18,
    ups:[{g:20000,stone:450,iron:50,glass:60,candles:40},{g:28000,stone:400,maiolica:50,silk:50,art:40},{g:36000,bricks:400,jewels:40,books:40,art:50}]},
  gabella:{n:'Casa del gabelliere',c:'serv',lv:['Gabella','Esattoria','Camera dei conti'],d:'Gli esattori passano di casa in casa a riscuotere. Senza di loro una parte delle tasse non arriva mai in cassa.',s:[2,2],k:{g:140,planks:8,stone:6},w:1,u:3,r:20,act:'serv'},
  doctor:{n:'Medico',c:'serv',lv:['Medico condotto','Speziale e medico','Collegio dei medici'],d:'Visita le case vicine: rallenta il contagio e accorcia le malattie.',s:[2,2],k:{g:110,planks:8,stone:3},w:1,u:4,sv:'doctor',r:12,act:'serv'},
  dentist:{n:'Cavadenti',c:'serv',lv:['Barbiere cavadenti','Cerusico','Maestro cerusico'],d:'Denti, salassi e piccole ferite: aiuta a guarire e tiene su il morale.',s:[2,2],k:{g:120,planks:6,bricks:4},w:1,u:4,sv:'dentist',r:10,act:'serv'},
  arena:{n:'Campo del palio',c:'serv',lv:['Campo del palio','Lizza','Teatro all’antica'],d:'Palii, giostre e commedie per i nobili.',s:[4,4],k:{g:900,planks:40,stone:24,cloth:12,tools:12},w:4,u:20,sv:'arena',r:13,},

  wall:{n:'Mura',c:'mil',lv:['Palizzata','Mura di pietra','Mura bastionate','Cinta a stella'],d:'Trascina per tracciare la cinta: dove incrocia una strada nasce una porta, e una strada tracciata dopo ne apre una. Nasce come palizzata e, con il castello al livello 2, si evolve in mura di pietra, un tratto alla volta o tutta insieme. Torri, baliste e bastioni si possono aggiungere anche dopo, direttamente sopra.',s:[1,1],k:{g:5,wood:2},hp:[260,800,1500,2250],line:1,ups:[{g:12,stone:4},{g:25,stone:6,tools:1},{g:45,stone:9,bricks:5}]},
  gate:{n:'Porta',c:'mil',lv:['Porta di legno','Porta ferrata','Barbacane','Porta monumentale'],d:'Lascia passare i tuoi e ferma i nemici. Si mette su una strada.',s:[1,1],k:{g:30,wood:6,planks:4},hp:[320,900,1700,2550],ups:[{g:60,stone:10,tools:2},{g:120,stone:14,iron:4},{g:300,stone:24,bricks:14,iron:6}]},
  tower:{n:'Torre',c:'mil',lv:['Torretta di legno','Torre di pietra','Torre con colubrina','Torrione d’artiglieria'],d:'Tira da sola sui nemici che si avvicinano. Si può costruire anche sopra le mura.',s:[1,1],k:{g:80,planks:10,stone:4},w:1,u:4,hp:[380,900,1500,2250],rng:[6.5,7.5,9,10],dmg:[9,15,28,39],rate:1.3,ups:[{g:180,stone:16,tools:3},{g:450,stone:20,iron:8,planks:12},{g:1100,stone:34,bricks:24,iron:12,powder:4}]},
  stakes:{n:'Cavalli di frisia',c:'mil',lv:['Cavalli di frisia','Palizzata chiodata','Barriera ferrata'],d:'Pali aguzzi da trascinare in linea: rallentano gli assalitori e feriscono chi prova ad abbatterli. Le strade restano libere.',s:[1,1],k:{g:4,wood:2},hp:[170,380,700],line:1,ups:[{g:8,wood:3,tools:1},{g:18,iron:2}]},
  fossa:{n:'Fossa con pali',c:'mil',trap:1,lv:['Fossa con pali','Fossa profonda','Fossa con punte di ferro'],d:'Coperta di rami, i nemici non la vedono: chi ci cade si ferisce gravemente. Si riarma da sola quando il campo è libero. I tuoi ci passano senza pericolo.',s:[1,1],k:{g:10,wood:4},hp:[120,180,260],line:1,ups:[{g:18,wood:4,tools:1},{g:35,iron:2}],tr:[45,75,115]},
  tagliola:{n:'Tagliola',c:'mil',trap:1,lv:['Tagliola','Tagliola dentata','Tagliola doppia'],d:'Ganasce di ferro nascoste nell’erba: bloccano sul posto chi le calpesta, mentre torri e tiratori fanno il resto.',s:[1,1],k:{g:22,wood:2,tools:1},hp:[120,180,260],line:1,ups:[{g:25,tools:1},{g:45,iron:2}],tr:[15,25,40],fermo:[4,6,8]},
  pece:{n:'Pozza di pece',c:'mil',trap:1,lv:['Pozza di pece','Pece e zolfo','Fuoco greco'],d:'Al primo passo prende fuoco e brucia per alcuni secondi chiunque la attraversi. Ottima dove il nemico passa in gruppo.',s:[1,1],k:{g:30,wood:6,coal:2},hp:[120,180,260],line:1,ups:[{g:40,coal:3},{g:80,coal:4,powder:1}],tr:[10,15,22]},
  mina:{n:'Mina a polvere',c:'mil',trap:1,lv:['Mina a polvere','Mina pesante','Fornello di mina'],d:'Un barile di polvere sotto terra: esplode sotto il primo nemico e travolge chi gli sta vicino. Vale per una volta sola.',s:[1,1],k:{g:60,planks:2,powder:2},hp:[100,140,180],line:1,ups:[{g:60,powder:1},{g:110,powder:2}],tr:[95,145,215]},
  calderone:{n:'Calderone d’olio',c:'mil',d:'Si monta sopra un tratto di mura di pietra o una porta: rovescia olio bollente su chi assalta. Tocca le mura dove lo vuoi.',s:[1,1],k:{g:70,stone:4,iron:2},hp:[100],line:1},
  fortezza:{n:'Fortezza',c:'mil',max:1,lv:['Avamposto fortificato','Rocca di confine','Forte bastionato'],d:'Presidio da mettere dove vuoi. Tira sui nemici che si avvicinano e tiene lontani dalla sua zona gli accampamenti dei predoni e i coloni dei rivali. Puoi averne una per ogni livello del castello, e altre due con il sapere Rete di fortezze.',s:[3,3],k:{g:260,planks:18,stone:18},w:2,u:8,hp:[1100,2100,3400],rng:[7,8,9.5],dmg:[10,17,30],rate:1.2,act:'mil'},
  beacon:{n:'Torre di vedetta',c:'mil',lv:['Torre di vedetta','Torre dei segnali','Faro di guardia'],d:'Dall’alto si avvista il nemico molto prima: 60 secondi di anticipo in più, 20 per ogni livello. Si può costruire anche sopra le mura.',s:[1,1],k:{g:90,planks:12,stone:2},w:1,u:3,hp:[300,600,1000],act:'mil'},
  ballista:{n:'Balista',c:'mil',lv:['Balista','Balista pesante','Scorpione doppio'],d:'Un grande dardo ogni pochi secondi: lenta, ma trafigge i nemici più grossi da lontano. Mettila sopra le mura, prende il posto dei tratti che copre.',s:[2,2],k:{g:220,planks:16,wood:10,iron:2},w:2,u:6,hp:[420,800,1300],rng:[9,10,11],dmg:[38,58,84],rate:2.8,act:'mil'},
  bastion:{n:'Bastione',c:'mil',lv:['Bastione','Bastione a punta','Fortezza a stella','Cittadella'],d:'Tozzo, larghissimo e pieno di archibugieri: spara di continuo e regge a lungo. Mettilo sopra le mura o su un angolo della cinta, prende il posto dei tratti che copre.',s:[3,3],k:{g:480,stone:40,bricks:24,tools:6},w:3,u:12,hp:[2200,3600,5600,8400],rng:[6.5,7.5,8.5,9.5],dmg:[11,16,23,32],rate:.5,act:'mil'},
  battery:{n:'Batteria di bombarde',c:'mil',lv:['Batteria di bombarde','Batteria di colubrine','Gran batteria'],d:'Bronzo puntato sulla strada del nemico: ogni palla colpisce un gruppo intero. Mettila sopra le mura, prende il posto dei tratti che copre.',s:[2,2],k:{g:600,stone:20,iron:10,powder:4,planks:8},w:3,u:13,hp:[600,1000,1600],rng:[9.5,11,12.5],dmg:[34,50,72],rate:3.6,big:1,act:'mil'},
  cimitero:{n:'Cimitero',c:'casa',lv:['Camposanto','Cimitero della Misericordia','Camposanto monumentale'],d:'Dà sepoltura a chi muore di vecchiaia. I becchini vanno a prendere i defunti nelle case, e dal secondo livello arrivano con il carro funebre.',s:[3,3],k:{g:120,planks:6,stone:8},w:2,u:3,act:'serv'},
  pompieri:{n:'Pompieri',c:'casa',lv:['Caserma dei pompieri','Posto delle pompe','Compagnia dei pompieri'],d:'Le squadre corrono agli incendi con secchi e pompe. Dove non arrivano pozzi, fiumi o mare, sono l’unico rimedio.',s:[2,2],k:{g:160,planks:10,stone:6,tools:3},w:2,u:5,r:26,act:'serv'},
  barracks:{n:'Caserma',c:'mil',lv:['Caserma','Piazza d’armi','Accademia militare','Scuola di guerra'],d:'Addestra picchieri; al livello 2 fanti di ventura, al livello 3 uomini d’arme a cavallo.',s:[3,3],k:{g:200,planks:14,stone:6},w:2,u:8,hp:[600,900,1400,2100]},
  archery:{n:'Campo dei tiratori',c:'mil',lv:['Campo dei tiratori','Tiro a segno','Scuola degli archibugieri'],d:'Addestra balestrieri; al livello 2, con la tecnologia giusta, archibugieri.',s:[3,3],k:{g:200,planks:16},w:2,u:7,hp:[450,700,1000]},
  siege:{n:'Fonderia di cannoni',c:'mil',lv:['Fonderia di cannoni','Arsenale','Grande arsenale'],d:'Fonde bombarde di bronzo per spezzare gli eserciti nemici.',s:[3,3],k:{g:500,planks:24,stone:12,tools:10},w:3,u:12,hp:[500,800,1100]},
  bowyer:{n:'Balestraio',c:'mil',lv:['Balestraio','Bottega delle balestre','Mastro balestraio'],d:'Balestre in legno con corde di lana.',s:[2,2],k:{g:120,planks:6},w:2,u:5,i:{wood:1,wool:.3},o:{bows:1},t:12,},
  weaponsmith:{n:'Spadaio',c:'mil',lv:['Spadaio','Fucina d’armi','Armeria ducale','Armeria del principe'],d:'Spade per fanti e uomini d’arme.',s:[2,2],k:{g:220,bricks:8,stone:6,tools:4},w:3,u:8,i:{iron:1,coal:.5},o:{weapons:1},t:13,},
  armorer:{n:'Armaiolo',c:'mil',lv:['Armaiolo','Bottega delle corazze','Mastro corazzaio'],d:'Armature di ferro e cuoio.',s:[2,2],k:{g:280,bricks:10,stone:6,tools:5},w:3,u:9,i:{iron:1,hides:.5},o:{armor:1},t:16,},
  powdermill:{n:'Polveriera',c:'mil',lv:['Polveriera','Mulino da polvere','Polverificio ducale'],d:'Salnitro e carbone macinati ad acqua: polvere per archibugi e cannoni.',s:[2,2],k:{g:320,planks:12,stone:14,tools:5},w:2,u:9,i:{coal:.7,salt:.5},o:{powder:1},t:14},
  stable:{n:'Allevamento di cavalli',c:'mil',lv:['Allevamento','Scuderia','Scuderia reale'],d:'Destrieri da guerra nutriti a grano.',s:[4,3],k:{g:350,planks:18,tools:6},w:3,u:9,i:{grain:1.5},o:{horses:1},t:18,}
};
// SERVIZI: raggio di copertura di partenza e quanto si allarga a ogni livello
const SVZ = new Set(['well','pompieri','chapel','school','doctor','dentist','infirmary','gabella','tavern','bath','arena','garden','parco']);
const radT = (t, l = 0) => Math.round(B[t].r * (1 + (t === 'well' ? .4 : .25) * l) * 10) / 10; // +25% a livello, +40% il pozzo
for (const k in B) { const d = B[k]; d.id = k; d.hp ||= [220,340,500]; d.act ||= d.c;  d.u ||= 0; d.w ||= 0; }
// il castello degli altri feudi
B.rocca={...B.castle,n:'Castello del feudo',uniq:0,max:1,c:'mil',d:'Il castello di un altro feudo, uno solo per ciascun porto. Difende la zona e conserva merci. Insieme al suo porto raddoppia la stiva e i carichi verso casa, e fa rendere di più le botteghe e le cave del feudo.',lv:['Mastio del feudo','Rocca del feudo','Castello del feudo','Castello marchionale','Fortezza del feudo'],hp:[2200,3600,5600,8200,12000],k:{g:2500,planks:110,stone:140,bricks:60,tools:20},
  ups:[{g:1800,planks:60,stone:90,bricks:40},{g:4000,planks:80,stone:160,bricks:100,tools:30},{g:7500,stone:240,bricks:160,tools:50,glass:20},{g:13000,stone:380,bricks:240,tools:90,glass:40,iron:40}]};
for (const [c,,,L] of CATS) for (const t of L) B[t].c = c;
// edifici con il quarto livello: si apre con il castello al quinto
const L4 = new Set(['store','granaio','port','market','fisher','farm','mill','bakery','dairy','brewery','winery','lumber','sawmill','quarry','kiln','glassworks','coalmine','ironmine','smelter','toolmaker','weaver','goldsmith','school','academy','infirmary','bank','wall','gate','tower','bastion','barracks','weaponsmith']);
const MAXLV = t => B[t]?.dec ? 0 : t === 'hall' || t === 'castle' || t === 'rocca' ? 4 : t === 'house' || t === 'opera' ? 3 : t === 'road' || t === 'bridge' ? 0 : L4.has(t) ? 3 : 2;
function upCost(t, l) { // costo per passare dal livello l a l+1
  const d = B[t]; if (d.ups) return d.ups[l];
  const s = Math.max(1, Math.round(d.s[0] * d.s[1] / 4)), g = d.k.g;
  return l === 0 ? {g:Math.round(g*1.5), planks:4+2*s, bricks:4+2*s, tools:2} : l === 1 ? {g:g*4, stone:8+4*s, tools:4+2*s, glass:2+s} : {g:Math.min(6000,Math.round(g*9/10)*10), stone:18+7*s, bricks:12+5*s, tools:8+3*s, glass:5+2*s, iron:4+2*s};
}
// sblocchi: [livello del castello, edifici che devono già esistere]
const REQ = {
  hall:[0,['port']],house:[1,['market']],road:[0,['port']],lumber:[1,[]],fisher:[1,[]],market:[1,[]],well:[1,[]],castle:[0,['port']],paved:[2,['quarry']],
  sawmill:[1,['lumber']],hunter:[1,['lumber']],store:[1,['sawmill']],granaio:[1,['sawmill']],claypit:[1,['sawmill']],quarry:[1,['sawmill']],kiln:[1,['claypit']],barracks:[1,['castle']],wall:[1,['castle']],gate:[1,['wall']],tower:[1,['castle']],fortezza:[1,['castle']],stakes:[1,['castle']],fossa:[1,['castle']],tagliola:[2,['castle','toolmaker']],pece:[2,['tower']],mina:[3,['powdermill']],calderone:[2,['wall']],beacon:[1,['castle']],pompieri:[1,['market']],cimitero:[1,['market']],ballista:[2,['tower']],bastion:[3,['tower','kiln']],battery:[3,['tower']],
  farm:[2,[]],mill:[2,['farm']],bakery:[2,['mill','kiln']],sheep:[2,[]],weaver:[2,['sheep']],chapel:[2,['quarry']],hopfarm:[2,['farm']],brewery:[2,['hopfarm']],tavern:[2,['brewery']],port:[0,[]],outpost:[2,['port']],rocca:[2,['outpost']],cantiere:[1,['port','sawmill']],saltmine:[2,['port']],
  charcoal:[2,['lumber']],coalmine:[2,['quarry']],ironmine:[2,['quarry']],smelter:[2,['ironmine','coalmine']],toolmaker:[2,['smelter']],archery:[2,['barracks']],bowyer:[2,['archery','sheep']],infirmary:[2,['chapel']],garden:[1,[]],gabella:[1,['market']],doctor:[1,['market']],dentist:[2,['doctor']],
  dairy:[3,['farm']],vineyard:[3,['farm']],winery:[3,['vineyard']],apiary:[3,[]],chandler:[3,['apiary']],tailor:[3,['weaver']],glassworks:[3,['coalmine','kiln']],school:[1,['market']],bath:[3,['well','kiln']],weaponsmith:[3,['smelter']],armorer:[3,['smelter']],stable:[3,['farm','barracks']],siege:[3,['toolmaker','archery']],powdermill:[2,['coalmine','saltmine']],artshop:[3,['school']],bank:[3,['market']],academy:[4,['school']],
  aiuola:[1,[]],statua:[1,['quarry']],piazza:[1,['market','quarry']],fontana:[2,['well','quarry']],monumento:[3,['statua','smelter']],parco:[2,['garden']],piazzona:[3,['piazza','kiln']],arco:[3,['monumento']],battistero:[3,['chapel','glassworks']],tempio:[3,['arco']],colosso:[3,['monumento','artshop']],anfiteatro:[4,['tempio']],opera:[4,[]],
  norcineria:[2,['farm']],conceria:[2,['hunter']],calzolaio:[2,['conceria','kiln']],vasaio:[2,['kiln']],gelseto:[3,['farm']],setificio:[3,['gelseto','kiln']],goldmine:[4,['ironmine']],goldsmith:[4,['goldmine']],scriptorium:[3,['school','chandler']],arena:[4,['stable']]
};
// le catene produttive si aprono tutte insieme: conta solo il livello del castello, non l'aver già costruito chi fornisce la materia prima
for(const t in REQ)REQ[t][1]=B[t]?.o?[]:REQ[t][1].filter(b=>!B[b]?.o);
// livello di castello richiesto per portare un edificio al livello successivo
const HREQ = {opera:[4,5,5],cantiere:[2,3],house:[2,3,4],chapel:[3,4],wall:[2,4,5],gate:[2,4,5],tower:[2,4,5]}, hreq = (t,l) => t==='hall' || t==='castle' ? 0 : (HREQ[t]||[2,4,5])[l];
// requisiti per far crescere il castello: abitanti ed edifici
const HALL_UP = [{p:45,b:['market','sawmill','quarry']},{p:110,b:['bakery','weaver','chapel','tavern','port']},{p:230,b:['school','bath','toolmaker','glassworks','winery']},{p:420,b:['scriptorium','goldsmith','arena','artshop']}];
const RESERVE = {stone:1100,clay:1100,ore:800,coal:900,salt:700,gold:350}; // quantità estraibile prima che la vena si esaurisca
const LVMUL = [1,1.6,2.4,3.4];

const TIERS = [
  {n:'Contadini', cap:8,  wf:.8, tax:1.0, needs:['food'], sv:[['market',0]]},
  {n:'Artigiani', cap:16, wf:.7, tax:1.7, needs:['food','salt','cloth','beer'], sv:[['market',0],['chapel',0],['tavern',0]]},
  {n:'Mercanti',  cap:28, wf:.5, tax:2.8, needs:['food','salt','beer','clothes','wine','candles'], sv:[['market',0],['chapel',1],['bath',0],['school',0]]},
  {n:'Nobili',    cap:42, wf:.2, tax:4.6, needs:['food','wine','clothes','art','spice','jewels','books'], sv:[['market',0],['chapel',2],['bath',0],['arena',0]]}
];
// consumo al minuto ogni 100 abitanti
const USE = {food:12, salt:3, cloth:3, beer:5, clothes:3, wine:4, candles:3, spice:2.4, jewels:1.6, books:1.6, art:1.2};

// agi: non servono per evolvere una casa, ma dove arrivano la gente è più felice e paga più tasse. l = classi che li vogliono, u = consumo al minuto ogni 100 abitanti
const AGI = {shoes:{l:1,u:1.6}, maiolica:{l:1,u:1.5}, silk:{l:2,u:1.5}}, AGI_H = 3, AGI_T = .05;

// paga al minuto di ogni soldato
const SALARI = {b:1.5,p:1}; // stipendio al minuto di costruttori e manovali, anche quando aspettano un cantiere
const PAGA = {militia:1.6,spear:4,halb:4,archer:4,pavis:4.5,xbow:7,guard:7,sword:7,strad:9.8,knight:12.6,organ:11.2,cata:11.2};
const U = { // truppe: a=sprite, rng=gittata in caselle
  militia:{n:'Miliziano',hp:45,ar:0,dmg:5,rng:.9,sp:1.7,cd:1.1,k:{g:12},from:['castle',0],t:5,d:'Popolani con la roncola. Pronti subito, deboli.'},
  spear:{n:'Picchiere',hp:70,ar:2,dmg:8,rng:1.2,sp:1.6,cd:1.1,k:{g:25,wood:3},from:['barracks',0],t:7,vs:'cav',d:'Ferma la cavalleria: danno doppio ai cavalieri.'},
  sword:{n:'Fante di ventura',hp:105,ar:7,dmg:14,rng:.9,sp:1.55,cd:1,k:{g:50,weapons:1,armor:1},from:['barracks',1],t:10,d:'Spada e corazza milanese: il nerbo dell’esercito.'},
  knight:{n:'Uomo d’arme',hp:155,ar:9,dmg:24,rng:1.1,sp:2.9,cd:1.1,cav:1,k:{g:120,weapons:1,armor:1,horses:1},from:['barracks',2],t:14,d:'Cavalleria pesante, veloce e devastante. Teme le picche.'},
  archer:{n:'Balestriere',hp:50,ar:1,dmg:8,rng:5.5,sp:1.7,cd:1.5,k:{g:30,bows:1},from:['archery',0],t:8,d:'Tira da lontano, anche da dietro le mura.'},
  xbow:{n:'Archibugiere',hp:70,ar:2,dmg:21,rng:6,sp:1.45,cd:2.6,k:{g:60,wood:2,iron:1,powder:1},from:['archery',1],t:11,d:'Un colpo di piombo ogni tanto, ma buca le corazze.'},
  cata:{n:'Bombarda',hp:155,ar:1,dmg:38,rng:8.5,sp:.85,cd:4.2,siege:1,k:{g:250,planks:6,iron:9,powder:3},from:['siege',0],t:20,d:'Palle di ferro che travolgono interi gruppi.'},
  guard:{n:'Guardia del castello',hp:95,ar:7,dmg:11,rng:1.1,sp:1.5,cd:1,def:1,k:{g:45,weapons:1},from:['castle',1],t:9,d:'Veterani di presidio: vicino al castello e alle torri subiscono un terzo di danni in meno.'},
  halb:{n:'Alabardiere',hp:98,ar:5,dmg:13,rng:1.3,sp:1.45,cd:1.25,def:1,vs:'cav',k:{g:40,wood:3,iron:1},from:['barracks',0],t:9,d:'Difensore pesante: doppio danno ai cavalieri, più saldo accanto alle fortificazioni.'},
  pavis:{n:'Pavesaro',hp:90,ar:5,dmg:9,rng:5,sp:1.35,cd:1.6,def:1,k:{g:45,bows:1,planks:2},from:['archery',0],t:10,d:'Balestriere dietro un grande scudo: resiste ai tiratori nemici.'},
  strad:{n:'Stradiota',hp:100,ar:3,dmg:15,rng:1.1,sp:3.5,cd:1,cav:1,k:{g:80,horses:1},from:['stable',0],t:10,d:'Cavalleria leggera veneziana: arriva per prima e insegue chi fugge.'},
  organ:{n:'Organo a più canne',hp:145,ar:1,dmg:30,rng:5.5,sp:.95,cd:2.4,def:1,k:{g:180,planks:6,iron:6,powder:2},from:['siege',0],t:16,d:'Dodici canne che sparano insieme: ferma una carica da sola.'},
  // nemici
  capo:{n:'Capo dei predoni',hp:230,ar:4,dmg:20,rng:1.05,sp:1.45,cd:1.2,e:1,loot:4,big:1.25},
  bandit:{n:'Predone',hp:48,dmg:6,rng:.9,sp:1.6,cd:1.1,e:1,loot:3}, bandarch:{n:'Bracconiere',hp:36,dmg:6,rng:4.6,sp:1.6,cd:1.7,e:1},
  barb:{n:'Lanzichenecco',hp:82,ar:2,dmg:11,rng:.95,sp:1.65,cd:1.1,e:1,loot:1}, brute:{n:'Doppiosoldo',hp:200,ar:4,dmg:26,rng:1.1,sp:1.2,cd:1.7,e:1,big:1.35},
  viking:{n:'Corsaro',hp:100,ar:2,dmg:13,rng:.95,sp:1.6,cd:1,e:1,loot:4}, berserk:{n:'Giannizzero',hp:120,ar:1,dmg:22,rng:.95,sp:2.1,cd:.85,e:1,loot:4},
  pirate:{n:'Pirata',hp:80,ar:1,dmg:11,rng:.95,sp:1.7,cd:1,e:1,loot:4}, pirgun:{n:'Pirata con archibugio',hp:58,dmg:13,rng:5,sp:1.55,cd:2.4,e:1,loot:2},
  rebel:{n:'Ribelle',hp:46,dmg:6,rng:.95,sp:1.6,cd:1.1,e:1}, rebela:{n:'Popolana in rivolta',hp:38,dmg:5,rng:3.6,sp:1.6,cd:1.8,e:1},
  kspear:{n:'Picchiere nemico',hp:80,ar:2,dmg:9,rng:1.2,sp:1.5,cd:1.1,e:1,vs:'cav'}, ksword:{n:'Fante nemico',hp:124,ar:5,dmg:15,rng:.9,sp:1.45,cd:1,e:1},
  karch:{n:'Archibugiere nemico',hp:55,dmg:10,rng:5.5,sp:1.5,cd:1.6,e:1}, kknight:{n:'Cavaliere nemico',hp:180,ar:6,dmg:25,rng:1.1,sp:2.6,cd:1.1,e:1,cav:1}, kcata:{n:'Colubrina',hp:180,dmg:60,rng:8,sp:.75,cd:5,e:1,siege:1}
};
const REALMS = [
  {n:'Ducato di Milano',r:'il duca Francesco Sforza',c:'#3f7a3a',ag:.55,base:5,isl:'Milano',sell:['iron','weapons','armor','tools'],buy:['bread','beer','wine','cloth','oil','silk'],d:'Armaioli e condottieri. Rispetta la forza, detesta chi arma i suoi vicini.'},
  {n:'Repubblica di Venezia',r:'il doge Francesco Foscari',c:'#86215c',ag:.2,base:20,isl:'Venezia',sell:['glass','spice','wine','salt','cloth'],buy:['iron','tools','fish','jewels','saffron','leather'],d:'Regina del mare e delle spezie. Preferisce i trattati alle spade.'},
  {n:'Regno di Napoli',r:'il re Alfonso d’Aragona',c:'#d08a1b',ag:.9,base:-30,isl:'Napoli',sell:['salt','gold','coal','grain'],buy:['planks','stone','weapons','bread','hemp','silk'],d:'Oro, sale e ambizione. Se ti crede debole, attacca.'}];
const FOES = {
  rebel:{n:'Ribelli',c:'#a5452a',mix:[['rebel',.7],['rebela',.3]],cost:1,aim:['gabella','bank','store','granaio','castle','market'],txt:'Il popolo infelice prende le armi e assalta i palazzi.'},
  bandit:{n:'Predoni',c:'#8a5a2b',mix:[['bandit',.75],['bandarch',.25]],cost:1,aim:['store','market','fisher','lumber','sawmill'],txt:'Una banda di predoni esce dai boschi dell’interno per rubare monete e merci.'},
  lega:{n:'La Lega contro di te',c:'#5a1c3a',sea:1,mix:[['kspear',.3],['ksword',.3],['karch',.2],['kknight',.13],['kcata',.07]],cost:1.9,aim:['castle'],txt:'Tutte le potenze d’Italia marciano insieme sul tuo castello.'},
  barb:{n:'Lanzichenecchi',c:'#b3261e',sea:1,mix:[['barb',.88],['brute',.12]],cost:1.6,aim:['house','market','farm'],txt:'Mercenari senza paga sbarcano sulla costa per saccheggiare e bruciare le case.'},
  viking:{n:'Corsari barbareschi',c:'#2b7a9b',mix:[['viking',.75],['berserk',.25]],cost:1.6,sea:1,aim:['port','fisher','store','market','chapel'],txt:'Galee a remi all’orizzonte: i corsari puntano sul porto.'},
  pirate:{n:'Pirati',c:'#1f1b1d',mix:[['pirate',.75],['pirgun',.25]],cost:1.5,sea:1,aim:['port','store','market','fisher','bank'],txt:'Vele nere all’orizzonte.'},
  citta:{n:'Città nemiche',c:'#8a3550',mix:[['kspear',.32],['ksword',.32],['karch',.22],['kknight',.08],['kcata',.06]],cost:1.9,aim:['castle'],txt:'Le città libere hanno mura ed eserciti propri. Se i rapporti si guastano dichiarano guerra e marciano sul borgo.'},
  realm:{n:'Esercito',c:'#7a2f8f',sea:1,mix:[['kspear',.3],['ksword',.3],['karch',.22],['kknight',.12],['kcata',.06]],cost:1.9,aim:['castle'],txt:'Un esercito regolare con artiglieria sbarca e marcia sul castello.'}
};
const GAPMIN = 720; // mai più di un attacco ogni due anni di gioco
const DIFF = { // first/gap: secondi prima e fra gli attacchi, k: forza nemica, ai: velocità dei rivali, up: costi di mantenimento, st: scorte iniziali
  pace:{n:'Facile',d:'Attacchi rari e deboli, rivali lenti, casse e stive piene. Per imparare o costruire in pace.',first:1380,gap:1260,k:.55,gold:3000,ai:.75,up:.8,st:1.3},
  norm:{n:'Normale',d:'Un equilibrio fra economia e difesa. I rivali crescono al tuo passo.',first:1200,gap:1020,k:.8,gold:2200,ai:1,up:1,st:1},
  hard:{n:'Difficile',d:'Nemici più forti, meno scorte, costi più alti e rivali intraprendenti.',first:1140,gap:840,k:1.15,gold:1600,ai:1.3,up:1.15,st:.8},
  epic:{n:'Leggendaria',d:'Finiti i tre anni di pace gli assalti sono durissimi e i rivali corrono. Ogni moneta conta.',first:1105,gap:740,k:1.6,gold:1100,ai:1.7,up:1.3,st:.65}
};
const PRIMI = {port:1,castle:1,lumber:2,sawmill:1,house:4,market:1,pompieri:1,quarry:1,gabella:1}; // ciò che la stiva deve permettere di costruire
const START = {wood:40,planks:40,stone:25,bricks:10,tools:30,fish:90,meat:30,bread:70};
const primiK = () => {const o={};for(const t in PRIMI)for(const r in B[t].k)o[r]=(o[r]||0)+B[t].k[r]*PRIMI[t];return o}; // la stiva della nave

const cnt = (t,l=0) => S.b.filter(b => b.t === t && b.l >= l && !b.dead && b.grow >= 1).length;
const has = (...L) => L.reduce((a,t) => a + Math.min(1, cnt(t)), 0), HL = () => S.b.reduce((a,b) => (b.t === 'castle' || b.t === 'hall') && b.grow >= 1 ? Math.max(a, b.l + 1) : a, 0);
const GOALS = [
  {n:'Terra!',d:'Naviga lungo la costa, scegli l’approdo e fonda il porto commerciale: sarà il cuore del tuo feudo.',f:()=>[S.founded?1:0,1],k:{g:100}},
  {n:'Il mastio',d:'Traccia una strada dal porto e costruisci il castello: è il centro del borgo e senza di lui non si costruisce altro. Quando è finito hai tre anni di pace.',f:()=>[HL()?1:0,1],k:{g:150,planks:15}},
  {n:'Un tetto e un focolare',d:'Costruisci un mercato, poi 3 case nella zona dorata che ha intorno: i coloni lasciano le tende. I manovali portano i materiali, poi arrivano i costruttori.',f:()=>[has('market')+Math.min(3,cnt('house')-S.h0),4],k:{g:100,planks:10}},
  {n:'Il mare provvede',d:'Costruisci il capanno di un pescatore sulla riva: sfama tutto il borgo.',f:()=>[has('fisher'),1],k:{g:150}},
  {n:'Dal bosco alle assi',d:'Costruisci 2 boscaioli: sbloccano la segheria. Poi costruisci anche quella.',f:()=>[Math.min(2,cnt('lumber'))+Math.min(1,cnt('sawmill')),3],k:{tools:6}},
  {n:'La scuola d’abaco',d:'Costruisci una scuola: produce punti sapere. Poi apri la scheda Saperi e sblocca il primo nodo dell’albero.',f:()=>[Math.min(1,cnt('school'))+Math.min(1,Object.keys(S.tech).length),2],k:{g:200,tools:4}},
  {n:'Pietra e mattoni',d:'Apri una cava di pietra, una cava d’argilla e una fornace. I giacimenti appaiono quando scegli l’edificio.',f:()=>[has('quarry','claypit','kiln'),3],k:{g:150,tools:5}},
  {n:'Scorte al sicuro',d:'Costruisci un magazzino per i materiali e un granaio per il cibo: aumentano la capienza e accorciano i viaggi. Attenzione però, i ladri li cercano: tienili vicino a torri e soldati.',f:()=>[has('store','granaio'),2],k:{g:250,stone:15}},
  {n:'Cinquanta anime',d:'Porta la popolazione a 50 abitanti.',f:()=>[POP(),50],k:{g:200}},
  {n:'Pronti a difendersi',d:'Costruisci una caserma e addestra 6 soldati.',f:()=>[S.u.filter(u=>!U[u.k].e).length,6],k:{g:200,wood:20}},
  {n:'Il Podestà',d:'Seleziona il castello e fallo evolvere al livello 2: apre nuovi mestieri.',f:()=>[HL(),2],k:{g:300,bricks:15}},
  {n:'Mercanti di mare',d:'Carica la nave con merci del borgo, attracca in un porto straniero e concludi un affare.',f:()=>[S.shT>0||!S.rv.some(r=>r.alive)?1:0,1],k:{g:400}},
  {n:'Pane quotidiano',d:'Completa la catena fattoria, mulino e forno.',f:()=>[has('farm','mill','bakery'),3],k:{g:250}},
  {n:'La prima evoluzione',d:'Fai evolvere 4 case in case di artigiani. Vicino servono un pozzo e una cappella, gli altri requisiti sono nella scheda della casa.',f:()=>[cnt('house',1),4],k:{g:300,bricks:20}},
  {n:'Lume dell’ingegno',d:'Sblocca 5 saperi nell’albero, su almeno 2 rami diversi.',f:()=>{const L=Object.keys(S.tech);return[Math.min(L.length,new Set(L.map(k=>TECH[k].r)).size>1?5:4),5]},k:{g:350,glass:6}},
  {n:'Respingi gli assalitori',d:'Sconfiggi la prima incursione nemica.',f:()=>[S.won,1],k:{g:300,weapons:4}},
  {n:'Oltre il mare',d:'Esplora un’altra terra: passaci vicino con la nave, o usa la scheda Terre.',f:()=>[S.seen.reduce((a,b)=>a+(b?1:0),0)-1,1],k:{g:300,planks:20}},
  {n:'Un secondo feudo',d:'Carica una nave con i materiali per un porto e fonda un altro feudo su una costa libera. Lì trovi ciò che manca alla tua terra.',f:()=>[cnt('outpost'),1],k:{g:500,tools:10}},
  {n:'Bisogni degli artigiani',d:'Rifornisci il borgo di tessuti, birra e sale, e costruisci cappella e taverna. Il sale si estrae in un altro feudo o si compra.',f:()=>[(S.got.cloth>0)+(S.got.beer>0)+(S.got.salt>0)+has('chapel','tavern'),5],k:{g:500}},
  {n:'Il castello signorile',d:'Porta il castello al livello 3 per accogliere i mercanti.',f:()=>[HL(),3],k:{g:600,tools:10}},
  {n:'Fuoco e ferro',d:'Produci 20 attrezzi nelle tue fucine.',f:()=>[Math.floor(S.got.tools||0),20],k:{g:400,iron:10}},
  {n:'Una mano tesa',d:'Firma un trattato commerciale con una delle potenze rivali.',f:()=>[S.rv.some(r=>r.alive)?S.pact.filter(p=>p>0).length:1,1],k:{g:500}},
  {n:'Vie lastricate',d:'Lastrica 30 caselle di strada: i carri voleranno.',f:()=>{let n=0;for(let i=0;i<N*N;i++)if(W.road[i]===2&&own1(i))n++;return[n,30]},k:{g:300,stone:20}},
  {n:'Mura di pietra',d:'Erigi 20 tratti di mura di pietra e 3 torri.',f:()=>[Math.min(20,cnt('wall',1))+Math.min(3,cnt('tower')),23],k:{g:500,stone:30}},
  {n:'L’età dei mercanti',d:'Ospita 100 mercanti.',f:()=>[S.pop[2]+S.pop[3],100],k:{g:1000,glass:15}},
  {n:'Un genio a corte',d:'Dalla scheda Saperi, chiama a corte 2 personaggi illustri.',f:()=>[S.court.length,2],k:{g:900,books:4}},
  {n:'Signori della guerra',d:'Respingi 8 attacchi.',f:()=>[S.won,8],k:{g:1500}},
  {n:'La corona',d:'Fortezza del principe, cattedrale con cupola e 80 nobili: allora l’Italia guarderà a te.',f:()=>[Math.min(1,cnt('chapel',2))*30+Math.min(80,S.pop[3])+Math.min(1,cnt('castle',2))*40+(HL()>4?50:0),200],k:{g:5000},win:1}
];
const GOALS_V1 = ['Un tetto e un focolare','Il mare provvede','Dal bosco alle assi','Cinquanta anime','Pietra e mattoni','Pronti a difendersi','Pane quotidiano','La prima evoluzione','Respingi gli assalitori','Bisogni degli artigiani','Fuoco e ferro','Mura di pietra','L’età dei mercanti','Signori della guerra','La corona'];
const GOALS_V2 = ['Un tetto e un focolare', 'Il mare provvede', 'Dal bosco alle assi', 'Cinquanta anime', 'Pietra e mattoni', 'Pronti a difendersi', 'La casa del borgomastro', 'Pane quotidiano', 'La prima evoluzione', 'Respingi gli assalitori', 'Oltre il mare', 'La prima colonia', 'Bisogni degli artigiani', 'Il municipio', 'Fuoco e ferro', 'Una mano tesa', 'Mura di pietra', 'L’età dei mercanti', 'Signori della guerra', 'La corona'];
const diffH=k=>{const d=DIFF[k],n=DIFF.norm,pc=(a,b)=>{const q=Math.round((a/b-1)*100);return q?(q>0?'+':'−')+Math.abs(q)+'%':'base'},m=s=>(s/60).toFixed(1).replace('.0','').replace('.',',')+' min';return`<p>${d.d}</p><dl>${[['Pace','3 anni dal castello'],['Primo attacco','dopo '+(d.first/360).toFixed(1).replace('.0','').replace('.',',')+' anni'],['Attacchi seguenti','ogni '+(d.gap/360).toFixed(1).replace('.0','').replace('.',',')+' anni circa'],['Forza dei nemici',pc(d.k,n.k)],['Crescita dei rivali',pc(d.ai,n.ai)],['Monete iniziali',d.gold],['Merci nella stiva',pc(d.st,n.st)],['Costi di gestione',pc(d.up,n.up)]].map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`};
const GID = ['Terra!','La casa comune','Un tetto e un focolare','Il mare provvede','Dal bosco alle assi','La scuola d’abaco','Pietra e mattoni','Il mastio','Cinquanta anime','Pronti a difendersi','La casa del borgomastro','Mercanti di mare','Pane quotidiano','La prima evoluzione','Lume dell’ingegno','Respingi gli assalitori','Oltre il mare','La prima colonia','Bisogni degli artigiani','Il municipio','Fuoco e ferro','Una mano tesa','Vie lastricate','Mura di pietra','L’età dei mercanti','Un genio a corte','Signori della guerra','La corona']; // nomi fissi degli obiettivi per i salvataggi, uguali in ogni lingua
