// Virtus et Fortuna: dati di gioco. Tutti i numeri del bilanciamento stanno qui.
const VER = '0.81.0';
const RES = {
  wood:{n:"Logs",g:"Building",p:4}, planks:{n:"Planks",g:"Building",p:7}, stone:{n:"Stone",g:"Building",p:8},
  clay:{n:"Clay",g:"Building",p:4}, bricks:{n:"Bricks",g:"Building",p:9}, tools:{n:"Tools",g:"Building",p:16}, glass:{n:"Glass",g:"Building",p:20},
  fish:{n:"Fish",g:"Food",p:5}, meat:{n:"Game",g:"Food",p:7}, grain:{n:"Grain",g:"Larder",p:4}, veg:{n:"Vegetables",g:"Food",p:5}, citrus:{n:"Citrus",g:"Food",p:9}, oil:{n:"Olive oil",g:"Larder",p:13}, saffron:{n:"Saffron",g:"Larder",p:36}, flour:{n:"Flour",g:"Larder",p:6},
  bread:{n:"Bread",g:"Food",p:7}, cheese:{n:"Cheese",g:"Food",p:8}, ham:{n:"Cured meats",g:"Food",p:10}, salt:{n:"Salt",g:"Larder",p:8}, hops:{n:"Hops",g:"Larder",p:5},
  beer:{n:"Beer",g:"Larder",p:10}, grapes:{n:"Grapes",g:"Larder",p:6}, wine:{n:"Wine",g:"Larder",p:15}, spice:{n:"Spices",g:"Larder",p:24},
  wool:{n:"Wool",g:"Goods",p:6}, hemp:{n:"Hemp and flax",g:"Goods",p:6}, cloth:{n:"Cloth",g:"Goods",p:12}, hides:{n:"Hides",g:"Goods",p:8}, clothes:{n:"Velvets",g:"Goods",p:24},
  wax:{n:"Wax",g:"Goods",p:8}, candles:{n:"Candles",g:"Goods",p:16}, leather:{n:"Leather",g:"Goods",p:16}, shoes:{n:"Footwear",g:"Goods",p:30}, cocoons:{n:"Raw silk",g:"Goods",p:16}, silk:{n:"Silk",g:"Goods",p:46}, maiolica:{n:"Majolica",g:"Goods",p:19}, jewels:{n:"Jewellery",g:"Goods",p:52}, art:{n:"Works of art",g:"Goods",p:64}, books:{n:"Printed books",g:"Goods",p:44},
  ore:{n:"Iron ore",g:"Metals",p:7}, coal:{n:"Coal",g:"Metals",p:6}, iron:{n:"Iron",g:"Metals",p:14}, gold:{n:"Gold ore",g:"Metals",p:28},
  weapons:{n:"Swords",g:"Arms and horses",p:30}, bows:{n:"Crossbows",g:"Arms and horses",p:20}, armor:{n:"Armour",g:"Arms and horses",p:38}, horses:{n:"Horses",g:"Arms and horses",p:42}, powder:{n:"Gunpowder",g:"Arms and horses",p:26}
};
// gruppi della barra delle risorse: k = merci mostrate sempre in vista, i = icona
const RGROUPS = [{n:"Building",i:'planks',k:['wood','planks','stone']},{n:"Food",i:'bread',k:['fish','bread']},{n:"Larder",i:'beer',k:['grain','beer']},{n:"Goods",i:'cloth',k:['cloth','clothes']},{n:"Metals",i:'iron',k:['coal','iron']},{n:"Arms and horses",i:'weapons',k:['weapons','bows']}];
for (const g of RGROUPS) g.r = Object.keys(RES).filter(r => RES[r].g === g.n);
// merci che stanno nel granaio; tutte le altre vanno in magazzino
const CIBO = new Set(['fish','meat','grain','veg','citrus','oil','saffron','flour','bread','cheese','ham','salt','hops','beer','grapes','wine','spice']);
const FOODS = ['fish','meat','bread','cheese','ham','veg','citrus'];
// colture delle fattorie: o = raccolto per giro di lavoro, h = resa per stagione (primavera, estate, autunno, inverno), l = livello di fattoria richiesto
const CROPS = [
  {n:"Grain",o:{grain:2},h:[1,1.35,1.2,.35],d:"Flour for bread and malt for beer."},
  {n:"Vegetables and beans",o:{veg:1.5},h:[1.2,1.2,1,.7],d:"Cabbages, broad beans and onions: ready to eat, even in winter."},
  {n:"Olive trees",o:{oil:.8},h:[.7,.8,1.9,.7],d:"Oil for tables and lamps: people are happier when the larder has some."},
  {n:"Citrus",o:{citrus:1.1},h:[1.1,.6,.9,1.4],d:"Oranges and lemons: prized food that ripens in winter."},
  {n:"Hemp and flax",o:{hemp:1.7},h:[.9,1.6,1.1,.3],d:"Fibre for the weavers when wool runs out."},
  {n:"Saffron",o:{saffron:.3},h:[.6,.5,2.3,.4],l:1,d:"Red gold of the fields: small yield, high price."}];
// resa dei terreni per coltura, nell’ordine qui sopra; 0 = non cresce
const SOIL_I = [[1,1,1.3,0,1,1.1],[1.2,1.1,.6,0,1.3,0],[1.1,1.2,.6,0,1.4,0],[1,1.4,1.1,1.2,1,0],[1.4,1,1.1,1.5,.7,.6],[1.1,.8,1.1,1,.7,1.4],[.7,.8,1.1,1.1,.7,0],[1,1.1,1.2,.6,.9,1.5],[1.3,1,1.6,.9,.7,0],[.8,.9,1.4,1.4,.8,.7]];
const SOIL_A = [[1.1,1,1,0,1,.8],[1.2,1.1,.6,0,1.3,0],[1,1.2,.8,0,1.3,.6],[1.1,1.1,1.2,1.1,.8,0],[1,1,1.3,1.3,.7,0],[1.2,1,.8,0,1.2,1.2],[.9,1.2,1.2,1.2,.8,0],[1.1,.9,1,0,1,1.4],[1,1,1.5,.9,.8,0],[.9,1.1,1.1,1.5,.7,.8]];
const SEASONS = ["Spring","Summer","Autumn","Winter"];
const SEASON_LEN = 90;
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"], PEACE = 1080; // tre anni di pace da quando il castello è finito; prima nessuno attacca
const HARVEST = [1,1.35,1.2,.35];

// c=categoria, s=[larghezza,profondità], k=costo (g=monete), w=lavoratori, u=manutenzione/min, i=ingressi, o=uscite, t=secondi per ciclo
// un=[classe minima, abitanti richiesti], r=raggio, sv=servizio, site=vincolo di posizione, act=attività per la gestione dei lavoratori
// schede delle costruzioni: id, nome, icona, edifici in ordine di filiera
// ogni categoria è divisa in gruppi, e dentro un gruppo gli edifici seguono la filiera: chi produce sta prima di chi lavora
const CATS = [
  ['casa',"Town",'house',[["Homes",['castle','house','market','well','pompieri','cimitero']],["Roads",['road','paved','bridge']],["Storage",['store','granaio']],["Ports and fiefs",['port','cantiere','outpost','rocca']]]],
  ['cibo',"Food",'bakery',[["Fish and meat",['fisher','hunter','dairy','norcineria']],["Bread",['farm','mill','bakery']],["Beer",['hopfarm','brewery']],["Wine",['vineyard','winery']]]],
  ['mat',"Materials",'lumber',[["Wood",['lumber','sawmill','charcoal']],["Stone and clay",['quarry','claypit','kiln','glassworks']],["Iron",['coalmine','ironmine','smelter','toolmaker']],["Salt and gold",['saltmine','goldmine']]]],
  ['art',"Workshops",'weaver',[["Wool",['sheep','weaver','tailor']],["Silk",['gelseto','setificio']],["Leather",['conceria','calzolaio']],["House",['vasaio','apiary','chandler']],["Luxury",['scriptorium','artshop','goldsmith']]]],
  ['sap',"Services",'school',[["Faith and learning",['chapel','school','academy']],["Health",['doctor','dentist','infirmary']],["Money",['gabella','bank']],["Leisure",['tavern','bath','arena']],["Green",['garden','parco']]]],
  ['dec',"Decorations",'fontana',[["Details",['aiuola','statua','fontana']],["Squares",['piazza','piazzona']],["Monuments",['monumento','arco','battistero','colosso','tempio','anfiteatro','opera']]]],
  ['mil',"War",'barracks',[["Troops",['barracks','archery','stable','siege']],["Arms",['weaponsmith','armorer','bowyer','powdermill']],["Walls and towers",['wall','gate','tower','beacon','fortezza']],["Artillery",['ballista','bastion','battery']],["Traps",['stakes','fossa','tagliola','pece','mina','calderone']]]]].map(c=>[c[0],c[1],c[2],c[3].flatMap(g=>g[1]),c[3]]);
const B = {
  castle:{n:"Castle",c:'mil',uniq:1,lv:["Wooden keep","Podestà’s stronghold","Lord’s castle","Ducal castle","Prince’s fortress"],d:"The centre of the town: the first building to raise after the port. Its level decides which buildings you can raise and how far they can be upgraded. It guards treasure and goods, trains the militia and shoots at attackers. Once it is finished you have three years of peace; if it falls, the game is lost.",s:[5,5],hp:[3600,6000,9500,14000,20000],k:{g:800,planks:70,stone:60,tools:12},rng:[7,8,9,9.8,10.5],dmg:[9,13,18,23,30],rate:1.1,
    ups:[{g:600,planks:40,stone:40},{g:2000,planks:50,stone:90,bricks:60,tools:20},{g:4800,stone:170,bricks:120,tools:40,glass:16,cloth:15},{g:10000,stone:300,bricks:200,tools:80,glass:40,iron:40,books:6,jewels:6}]},
  hall:{n:"Town hall",c:'casa',uniq:1,lv:["Common house","Podestà’s palace","People’s palace","Palace of the Signoria","Ducal palace"],d:"The keystone of the town: its level decides which buildings you can build and how far you can upgrade them.",s:[3,3],k:{g:150,planks:14,stone:8},hp:[700,1100,1700,2500,3600],
    ups:[{g:400,planks:30,stone:20},{g:1200,planks:40,stone:40,bricks:40,tools:10},{g:3000,stone:90,bricks:80,tools:25,glass:12,cloth:15},{g:7000,stone:180,bricks:120,tools:50,glass:40,books:6,jewels:6}]},
  road:{n:"Dirt road",c:'casa',d:"Links every building to the port, the castle, a warehouse or a granary. Drag to lay it. Where it crosses your walls, a gate appears.",s:[1,1],k:{g:1},line:1},
  paved:{n:"Paved road",c:'casa',d:"Carts go about 40% faster. Drag over a dirt road to pave it, or tap an existing road.",s:[1,1],k:{g:3,stone:1},line:1},
  bridge:{n:"Bridge",c:'casa',d:"Crosses rivers. Drag from one bank to the other: you get a bridge over water and a road on land. Pave it and it turns to stone.",s:[1,1],k:{g:8,planks:3},line:1},
  house:{n:"House",c:'casa',lv:["Peasants’ house","Artisans’ house","Merchants’ house","Patrician palace"],d:"Gives residents a roof. It must be built near a market. With the required goods and services you can upgrade it all the way to a palace.",s:[2,2],k:{g:15,planks:3},hp:[180,260,360,520],
    ups:[{g:40,planks:4,bricks:4},{g:120,bricks:8,stone:5,tools:3},{g:320,stone:12,glass:6,tools:4}]},
  store:{n:"Warehouse",c:'casa',lv:["Warehouse","Fortified warehouse","Trading house","Grand fondaco"],d:"Stores materials, goods, metals and weapons: it adds capacity for them and shortens cart trips. Place it near quarries, mines and workshops. Food needs a granary.",s:[3,2],k:{g:80,planks:8,stone:4},u:4,hp:[350,600,900,1350]},
  granaio:{n:"Granary",c:'cibo',lv:["Wooden granary","Town granary","Lord’s granary","Great granary"],d:"Stores all food and pantry goods, from grain to wine: it adds capacity for them and shortens cart trips. Place it near fields, mills and fishermen.",s:[2,2],k:{g:80,planks:8,stone:4},u:4,hp:[300,550,850,1300]},
  port:{n:"Port",c:'casa',lv:["Trading port","Great port","Free port","Arsenal port"],d:"The starting point of the fief: it gathers goods, welcomes ships and improves prices. It must be built on the shore. Each fief has only one port.",s:[3,3],uniq:1,k:{g:600,planks:60,stone:20,tools:20},w:2,u:6,site:'coast',act:'serv',hp:[450,700,1000,1500]},

  outpost:{n:"Port of a new fief",c:'casa',max:1,lv:["Fief port","Great fief port","Free fief port"],d:"Founds another fief on a free coast. One of your ships must carry the materials and sails off to build it; then a freighter brings the gathered goods home.",s:[3,3],k:{g:1800,planks:45,stone:30,tools:15},u:10,site:'coast',hp:[450,700,1000]},

  cantiere:{n:"Shipyard",c:'casa',uniq:1,lv:["Boatyard","Shipyard","Arsenal"],d:"Your fleet is born here: caravels for trade, armed carracks and war galleons. It must be built on the shore, facing the open sea.",s:[3,3],k:{g:280,planks:24,stone:8,tools:4},w:3,u:8,site:'coast',act:'serv',hp:[420,700,1100],ups:[{g:900,planks:40,stone:30,tools:12},{g:2600,planks:60,stone:60,bricks:30,iron:20}]},
  fisher:{n:"Fisherman",c:'cibo',lv:["Fisherman’s hut","Fishermen’s house","Fishery","Tuna fishery"],d:"Boats sail to the nearest fishing ground and come back with fish. Each ground supports 4 fishers. Place it across the shoreline, half on land and half in the water.",s:[2,2],k:{g:60,planks:4},w:2,u:3,o:{fish:1.3},t:9,site:'coast'},
  hunter:{n:"Hunter",c:'cibo',lv:["Hunting hut","Hunting lodge","Game reserve"],d:"Game and hides. It can be built anywhere: hunters go out to the deer that live near large woods.",s:[2,2],k:{g:70,planks:4},w:2,u:3,o:{meat:1.5,hides:.7},t:12},
  farm:{n:"Farm",c:'cibo',lv:["Fields","Farm","Great estate","Model estate"],d:"Works the land: grain, vegetables, olives, citrus, hemp or saffron. Choose the crop once it is built.",s:[4,4],k:{g:110,planks:6,tools:2},w:4,u:5,o:{grain:2},t:13,sea:1,},
  mill:{n:"Mill",c:'cibo',lv:["Windmill","Great mill","Master millers’ mill","Twin-wheel mills"],d:"Grinds grain into flour.",s:[2,2],k:{g:120,planks:8,stone:4,tools:3},w:2,u:5,i:{grain:1},o:{flour:1},t:7,},
  bakery:{n:"Bakery",c:'cibo',lv:["Bakery","Bakehouse","Court bakery","Public ovens"],d:"Fresh bread: the most efficient food for a growing town.",s:[2,2],k:{g:100,planks:4,bricks:6},w:2,u:5,i:{flour:1,wood:.2},o:{bread:2},t:11,},
  dairy:{n:"Dairy",c:'cibo',lv:["Pasture","Dairy","Farmstead","Grand dairy farm"],d:"Grazing cows: cheese and a few hides.",s:[4,3],k:{g:160,planks:8,tools:3},w:3,u:6,o:{cheese:1,hides:.35},t:11,},
  norcineria:{n:"Pork butcher",c:'cibo',lv:["Pigsty","Pork butcher","Great pork butchery"],d:"Raises pigs on grain and preserves the meat in salt. Cured meats add one more food to everyone’s table, and every 4 of them also yield a hide.",s:[3,3],k:{g:140,planks:8,stone:4},w:2,u:5,i:{grain:1,salt:.25},o:{ham:1.6,hides:.4},t:12,},
  saltmine:{n:"Saltworks",c:'cibo',lv:["Salt quarry","Saltworks","Royal saltworks"],d:"Salt preserves the artisans’ food. Goes on a salt deposit.",s:[3,3],k:{g:140,planks:8,tools:4},w:3,u:6,o:{salt:1},t:10,site:'salt',},
  hopfarm:{n:"Hop garden",c:'cibo',lv:["Hop garden","Rowed hop garden","Great hop garden"],d:"Hops for the brewers.",s:[3,3],k:{g:100,planks:5,tools:2},w:2,u:4,o:{hops:1},t:11,sea:1,},
  brewery:{n:"Brewery",c:'cibo',lv:["Brewery","Beer house","Court brewery","Grand brewery"],d:"Turns hops and grain into beer.",s:[2,2],k:{g:140,planks:6,bricks:6,tools:2},w:2,u:6,i:{hops:1,grain:.5},o:{beer:1.5},t:11,},
  vineyard:{n:"Vineyard",c:'cibo',lv:["Vineyard","Terraced vineyard","Estate"],d:"Grapes for the merchants’ wine.",s:[4,3],k:{g:180,planks:6,tools:4},w:3,u:6,o:{grapes:1.3},t:12,sea:1,},
  winery:{n:"Winery",c:'cibo',lv:["Winery","Vaulted winery","Ducal winery","Royal cellar"],d:"Presses grapes and fills the barrels.",s:[2,2],k:{g:220,planks:6,bricks:8,tools:4},w:2,u:8,i:{grapes:1},o:{wine:1},t:10,},

  lumber:{n:"Woodcutter",c:'mat',lv:["Woodcutter’s hut","Woodcutters’ house","Forestry lodge","Timber company"],d:"Logs for building and burning. Woodcutters go out, fell trees one by one and haul them back. Each load costs three trees, which regrow in 5 minutes. Two huts close together take the woods from each other.",s:[2,2],k:{g:50,planks:2},w:2,u:2,o:{wood:1.5},t:6,site:'forest',r:6},
  sawmill:{n:"Sawmill",c:'mat',lv:["Sawmill","Water-powered sawmill","Carpentry","Arsenal sawmill"],d:"Cuts logs into planks.",s:[2,2],k:{g:70,wood:6,tools:1},w:2,u:3,i:{wood:1},o:{planks:1.25},t:7},
  quarry:{n:"Stone quarry",c:'mat',lv:["Quarry","Stepped quarry","Master masons’ quarry","Marble quarry"],d:"Stone for walls, churches and palaces. Goes on a stone deposit.",s:[3,3],k:{g:100,planks:8,tools:3},w:4,u:5,o:{stone:1},t:8,site:'stone'},
  claypit:{n:"Clay pit",c:'mat',lv:["Clay pit","Deep pit","Great pit"],d:"Clay for bricks. Goes on a clay deposit.",s:[3,3],k:{g:70,planks:5,tools:1},w:2,u:3,o:{clay:1},t:7,site:'clay'},
  kiln:{n:"Kiln",c:'mat',lv:["Kiln","Double kiln","Brickworks","Masters’ kiln"],d:"Fires clay into bricks.",s:[2,2],k:{g:90,planks:4,stone:6},w:3,u:4,i:{clay:1,wood:.4},o:{bricks:1.2},t:8},
  glassworks:{n:"Glassworks",c:'mat',lv:["Glassworks","Glassblowers’ workshop","Art glassworks","Murano glassworks"],d:"Melts quarry sand into glass.",s:[3,2],k:{g:300,bricks:14,stone:8,tools:8},w:3,u:9,i:{stone:.5,coal:.6},o:{glass:1},t:12,},

  charcoal:{n:"Charcoal kiln",c:'min',lv:["Charcoal kiln","Double charcoal kiln","Charcoal ovens"],d:"Timber burns slowly under earth and turns into coal. Useful where there are no coal seams, but it eats up many trees.",s:[2,2],k:{g:110,planks:4,stone:6,tools:2},w:2,u:4,i:{wood:2},o:{coal:1},t:11},
  coalmine:{n:"Coal mine",c:'min',lv:["Coal shaft","Coal mine","Deep mine","Winch-worked mine"],d:"Fuel for forges and glassworks.",s:[3,3],k:{g:160,planks:10,tools:4},w:4,u:7,o:{coal:1},t:9,site:'coal',},
  ironmine:{n:"Iron mine",c:'min',lv:["Iron shaft","Iron mine","Deep mine","Winch-worked mine"],d:"Ore for smelting.",s:[3,3],k:{g:180,planks:10,tools:4},w:4,u:7,o:{ore:1},t:9,site:'ore',},
  smelter:{n:"Smelter",c:'min',lv:["Bloomery","Smelter","Blast furnace","Ducal ironworks"],d:"Turns ore and coal into iron.",s:[2,2],k:{g:180,bricks:8,stone:8,tools:3},w:3,u:7,i:{ore:1,coal:.5},o:{iron:1},t:9,},
  toolmaker:{n:"Toolsmith",c:'min',lv:["Toolsmith","Toolsmith’s workshop","Master toolsmith","Ducal workshop"],d:"Tools for building and upgrading.",s:[2,2],k:{g:140,planks:4,bricks:6,stone:4},w:2,u:5,i:{iron:.5,wood:.5},o:{tools:1},t:10,},
  goldmine:{n:"Gold mine",c:'min',lv:["Gold vein","Gold mine","Royal mine"],d:"Gold for the goldsmiths. Rare, and coveted by enemies.",s:[3,3],k:{g:600,planks:20,tools:12,stone:10},w:5,u:14,o:{gold:1},t:15,site:'gold',},

  sheep:{n:"Sheepfold",c:'art',lv:["Sheepfold","Sheep farm","Great sheepfold"],d:"Wool for the weavers.",s:[3,3],k:{g:90,planks:5},w:2,u:3,o:{wool:1},t:10,},
  weaver:{n:"Weaver",c:'art',lv:["Weaver","Loom workshop","Drapery","Wool guild"],d:"Turns wool into cloth.",s:[2,2],k:{g:120,planks:5,bricks:4},w:2,u:5,i:{wool:1},o:{cloth:1},t:10,},
  tailor:{n:"Tailor",c:'art',lv:["Tailor","Fine tailor","Court atelier"],d:"Elegant clothes from cloth and hides.",s:[2,2],k:{g:240,planks:6,bricks:8,tools:4},w:3,u:8,i:{cloth:1,hides:.5},o:{clothes:1},t:12,},
  gelseto:{n:"Mulberry grove",c:'art',lv:["Mulberry grove","Mulberry rows","Silkworm house"],d:"Mulberry leaves feed the silkworms, which spin cocoons of raw silk.",s:[3,3],k:{g:170,planks:6,tools:3},w:2,u:5,o:{cocoons:1},t:13,sea:1,},
  setificio:{n:"Silk mill",c:'art',lv:["Throwing mill","Silk mill","Silk guild"],d:"Throwing machines turn raw silk into fabrics half of Europe wants to buy. It is also a comfort for merchants and nobles.",s:[3,2],k:{g:420,bricks:14,planks:10,tools:8},w:3,u:11,i:{cocoons:1.2},o:{silk:1},t:15,},
  conceria:{n:"Tannery",c:'art',lv:["Tannery","Pit tannery","Tanners’ guild"],d:"Hides soak with salt and bark and become leather. The stench carries far, so keep it away from houses.",s:[3,2],k:{g:130,planks:8,stone:6},w:2,u:5,i:{hides:1,salt:.2},o:{leather:1},t:10,},
  calzolaio:{n:"Shoemaker",c:'art',lv:["Shoemaker","Shoemaker’s workshop","Court shoemaker"],d:"Leather shoes and boots. They are a comfort for artisans, merchants and nobles.",s:[2,2],k:{g:160,planks:6,bricks:6,tools:2},w:2,u:6,i:{leather:.8},o:{shoes:1},t:13,},
  vasaio:{n:"Majolica maker",c:'art',lv:["Potter","Majolica workshop","Ducal majolica maker"],d:"Painted plates and jugs born of clay and fire. They are a comfort for artisans, merchants and nobles.",s:[2,2],k:{g:150,planks:4,bricks:8,tools:2},w:2,u:5,i:{clay:.8,wood:.4},o:{maiolica:1},t:12,},
  apiary:{n:"Apiary",c:'art',lv:["Apiary","Large apiary","Bee garden"],d:"Wax for candles.",s:[2,2],k:{g:100,planks:5},w:1,u:3,o:{wax:1},t:13,sea:1,},
  chandler:{n:"Chandler",c:'art',lv:["Chandler","Candleworks","Royal candleworks"],d:"Candles for homes, schools and scriptoria.",s:[2,2],k:{g:180,planks:4,bricks:6,tools:3},w:2,u:6,i:{wax:1},o:{candles:1},t:11,},
  scriptorium:{n:'Scriptorium',c:'art',lv:['Scriptorium',"Printing house","Aldine press"],d:"From copyists to presses: hides and candles become books. Also produces knowledge points.",s:[3,2],k:{g:500,bricks:16,stone:12,glass:6,tools:8},w:3,u:12,i:{hides:1,candles:.4},o:{books:1},t:15,},
  goldsmith:{n:"Goldsmith",c:'art',lv:["Goldsmith","Goldsmith’s workshop","Court jeweller","Master goldsmiths’ workshop"],d:"Jewellery for the nobles.",s:[2,2],k:{g:500,bricks:12,glass:6,tools:8},w:2,u:12,i:{gold:1,coal:.3},o:{jewels:1},t:14,},

  artshop:{n:"Artist’s workshop",c:'art',lv:["Artist’s workshop","Master’s workshop","School of art"],d:"Marble, canvas and pigments become statues and paintings for the nobles.",s:[2,2],k:{g:450,bricks:14,stone:10,glass:4},w:3,u:11,i:{stone:.6,cloth:.4},o:{art:.8},t:18},
  bank:{n:"Bank",c:'serv',uniq:1,lv:["Money changer","Family bank","Great bank","Bank of Saint George"],d:"Lends and changes money: earns every minute according to your population. Only one allowed.",s:[3,2],k:{g:900,bricks:24,stone:16,glass:4,iron:4},w:3,u:6,hp:[400,600,900,1350]},
  academy:{n:"Academy",c:'serv',uniq:1,lv:["Academy","Platonic Academy","Academy of the Lynxes","Universal academy"],d:"Philosophers, physicians and engineers in debate: many knowledge points. Only one allowed.",s:[3,3],k:{g:1200,bricks:20,stone:36,glass:8,books:4},w:4,u:16,hp:[500,800,1200,1800]},
  market:{n:"Market",c:'serv',max:1,lv:["Market square","Covered market","Merchants’ loggia","Grand loggia"],d:"Houses can only be built around it, inside the golden area. Each level widens it. You can have one per castle level.",s:[3,3],k:{g:100,planks:8},w:2,u:5,sv:'market',r:11},
  well:{n:"Well",c:'serv',lv:["Well","Fountain","Monumental fountain"],d:"Clean water: puts out nearby fires and makes neighbouring houses happier.",s:[1,1],k:{g:40,stone:4},u:1,sv:'well',r:6},
  chapel:{n:"Chapel",c:'serv',lv:["Chapel",'Basilica',"Domed cathedral"],d:"The faith of the town. Artisans want a chapel, merchants a basilica, nobles a cathedral.",s:[3,4],k:{g:200,planks:8,stone:14},w:1,u:8,sv:'chapel',r:11,hp:[500,900,1800],
    ups:[{g:700,stone:40,bricks:30,tools:12},{g:3000,stone:140,glass:40,tools:40,gold:10}]},
  tavern:{n:"Tavern",c:'serv',lv:["Tavern","Inn","Grand inn"],d:"Beer, music and gossip for the artisans.",s:[2,2],k:{g:140,planks:8,bricks:4},w:2,u:6,sv:'tavern',r:9,},
  infirmary:{n:"Infirmary",c:'serv',lv:["Herbalist","Infirmary","Hospital","Great hospital"],d:"Curbs plagues. Wounded soldiers heal quickly if you bring them into its zone, and each level makes treatment faster.",s:[2,2],k:{g:180,planks:6,bricks:8},w:2,u:7,sv:'infirmary',r:11,},
  school:{n:"School",c:'serv',lv:["Abacus school","College","University","University"],d:"Produces the knowledge points to spend in the tree of knowledge. Merchants want it near home.",s:[3,2],k:{g:180,planks:12,stone:8,tools:2},w:2,u:6,sv:'school',r:10,},
  bath:{n:"Public bath",c:'serv',lv:["Public bath","Baths","Ducal baths"],d:"Hot water and good company for the merchants.",s:[2,2],k:{g:300,bricks:14,stone:10,tools:4},w:2,u:9,sv:'bath',r:9,},
  garden:{n:"Garden",c:'serv',lv:["Garden","Italian garden","Garden of fountains"],d:"Greenery, hedges and statues: it makes the area nicer, so homes can evolve even near workshops.",s:[2,2],k:{g:60,planks:2,stone:2},u:2,r:8},
  aiuola:{n:"Flower bed",c:'dec',dec:1,d:"Seasonal flowers in a stone border. Small and cheap, it looks good along the roads.",s:[1,1],k:{g:20,stone:1},u:.4,r:5},
  statua:{n:"Statue",c:'dec',dec:1,d:"A marble figure on a pedestal, to give a street corner a face.",s:[1,1],k:{g:220,stone:16,tools:2},u:2,r:6},
  fontana:{n:"Monumental fountain",c:'dec',dec:1,d:"Water falling from basin to basin. It cools the area and draws people out for a stroll.",s:[2,2],k:{g:700,stone:40,tools:5},u:5,r:8},
  monumento:{n:"Equestrian monument",c:'dec',dec:1,d:"A bronze condottiero on horseback, high on his base.",s:[2,2],k:{g:7000,stone:140,iron:40,tools:25},u:18,r:9},
  colosso:{n:"Marble colossus",c:'dec',dec:1,d:"A gigantic statue, taller than the houses, visible from the whole town.",s:[3,3],k:{g:20000,stone:480,tools:60,art:12},u:32,r:14},
  piazza:{n:"Square",c:'dec',dec:1,d:"Paving, benches, trees and an obelisk in the middle. The right place to meet.",s:[3,3],k:{g:650,stone:45,bricks:20},u:4,r:8},
  piazzona:{n:"Grand square",c:'dec',dec:1,d:"The city’s drawing room: a fan of bricks, a three-tier fountain, a portico and statues at the corners.",s:[5,5],k:{g:10000,stone:280,bricks:160,tools:30},u:26,r:13},
  parco:{n:"Stately park",c:'dec',dec:1,d:"Avenues, a hedge maze, a pond and an orchard. Fresh air for the whole quarter.",s:[4,4],k:{g:1800,planks:30,stone:50,tools:8},u:10,r:12},
  arco:{n:"Triumphal arch",c:'dec',dec:1,uniq:1,d:"An arch of ancient Rome freed from the earth and restored. There is only one.",s:[3,2],k:{g:13000,stone:400,tools:45},u:24,r:12},
  battistero:{n:"Baptistery",c:'dec',dec:1,uniq:1,d:"Eight sides of white and green marble with gilded doors. There is only one.",s:[3,3],k:{g:17000,stone:420,bricks:140,glass:40,tools:50},u:30,r:14},
  tempio:{n:"Ancient temple",c:'dec',dec:1,uniq:1,d:"Columns and pediment of a forgotten cult, which humanists come to draw. There is only one.",s:[3,4],k:{g:24000,stone:560,bricks:120,tools:70},u:34,r:14},
  anfiteatro:{n:"Roman amphitheatre",c:'dec',dec:1,uniq:1,d:"The arcades of a Roman arena, partly collapsed, once more the pride of the city. There is only one.",s:[5,5],k:{g:38000,stone:700,bricks:300,tools:100},u:50,r:17},
  opera:{n:"The Great Work",c:'dec',uniq:1,lv:["Foundations of the Great Work","Naves of the Great Work","Façade of the Great Work","Dome of the Great Work"],d:"The greatest temple in Italy, the final trial of the Magnificent. It rises in four stages, with a year of work between one and the next. There is only one.",s:[5,5],k:{g:15000,stone:400,bricks:200,planks:100},u:30,r:18,
    ups:[{g:20000,stone:450,iron:50,glass:60,candles:40},{g:28000,stone:400,maiolica:50,silk:50,art:40},{g:36000,bricks:400,jewels:40,books:40,art:50}]},
  gabella:{n:"Tax house",c:'serv',lv:["Toll house","Tax office","Chamber of accounts"],d:"Collectors go from house to house. Without them part of the taxes never reaches your coffers.",s:[2,2],k:{g:140,planks:8,stone:6},w:1,u:3,r:20,act:'serv'},
  doctor:{n:"Doctor",c:'serv',lv:["Town doctor","Apothecary and doctor","College of physicians"],d:"Visits nearby homes: slows contagion and shortens illness.",s:[2,2],k:{g:110,planks:8,stone:3},w:1,u:4,sv:'doctor',r:12,act:'serv'},
  dentist:{n:"Tooth-puller",c:'serv',lv:["Barber and tooth-puller","Surgeon","Master surgeon"],d:"Teeth, bloodletting and small wounds: helps healing and keeps spirits up.",s:[2,2],k:{g:120,planks:6,bricks:4},w:1,u:4,sv:'dentist',r:10,act:'serv'},
  arena:{n:"Palio field",c:'serv',lv:["Palio field","Lists","Classical theatre"],d:"Horse races, jousts and comedies for the nobles.",s:[4,4],k:{g:900,planks:40,stone:24,cloth:12,tools:12},w:4,u:20,sv:'arena',r:13,},

  wall:{n:"Walls",c:'mil',lv:["Palisade","Stone walls","Bastioned walls","Star-shaped walls"],d:"Drag to trace the wall: a gate appears where it crosses a road, and a road laid later opens one. It starts as a palisade and, with a level 2 castle, upgrades to stone walls, one section at a time or all at once. Towers, ballistas and bastions can be added later, right on top.",s:[1,1],k:{g:5,wood:2},hp:[260,800,1500,2250],line:1,ups:[{g:12,stone:4},{g:25,stone:6,tools:1},{g:45,stone:9,bricks:5}]},
  gate:{n:"Gate",c:'mil',lv:["Wooden gate","Iron-bound gate","Barbican","Monumental gate"],d:"Lets your people through and stops enemies. Placed on a road.",s:[1,1],k:{g:30,wood:6,planks:4},hp:[320,900,1700,2550],ups:[{g:60,stone:10,tools:2},{g:120,stone:14,iron:4},{g:300,stone:24,bricks:14,iron:6}]},
  tower:{n:"Tower",c:'mil',lv:["Wooden turret","Stone tower","Culverin tower","Artillery tower"],d:"Shoots at approaching enemies on its own. It can also be built on top of walls.",s:[1,1],k:{g:80,planks:10,stone:4},w:1,u:4,hp:[380,900,1500,2250],rng:[6.5,7.5,9,10],dmg:[9,15,28,39],rate:1.3,ups:[{g:180,stone:16,tools:3},{g:450,stone:20,iron:8,planks:12},{g:1100,stone:34,bricks:24,iron:12,powder:4}]},
  stakes:{n:"Cheval de frise",c:'mil',lv:["Cheval de frise","Spiked palisade","Iron-clad barrier"],d:"Sharpened stakes, dragged out in a line: they slow attackers and wound whoever tries to break them. Roads stay clear.",s:[1,1],k:{g:4,wood:2},hp:[170,380,700],line:1,ups:[{g:8,wood:3,tools:1},{g:18,iron:2}]},
  fossa:{n:"Spiked pit",c:'mil',trap:1,lv:["Spiked pit","Deep pit","Iron-spiked pit"],d:"Covered with branches, so enemies cannot see it: whoever falls in is badly hurt. It resets by itself once the field is clear. Your own people cross it safely.",s:[1,1],k:{g:10,wood:4},hp:[120,180,260],line:1,ups:[{g:18,wood:4,tools:1},{g:35,iron:2}],tr:[45,75,115]},
  tagliola:{n:"Leg-hold trap",c:'mil',trap:1,lv:["Leg-hold trap","Toothed trap","Double trap"],d:"Iron jaws hidden in the grass: they pin whoever steps on them, while towers and archers do the rest.",s:[1,1],k:{g:22,wood:2,tools:1},hp:[120,180,260],line:1,ups:[{g:25,tools:1},{g:45,iron:2}],tr:[15,25,40],fermo:[4,6,8]},
  pece:{n:"Pitch pool",c:'mil',trap:1,lv:["Pitch pool","Pitch and sulphur","Greek fire"],d:"It catches fire at the first step and burns anyone crossing it for a few seconds. Best where enemies pass in groups.",s:[1,1],k:{g:30,wood:6,coal:2},hp:[120,180,260],line:1,ups:[{g:40,coal:3},{g:80,coal:4,powder:1}],tr:[10,15,22]},
  mina:{n:"Powder mine",c:'mil',trap:1,lv:["Powder mine","Heavy mine","Mine chamber"],d:"A buried powder keg: it explodes under the first enemy and catches those nearby. It works only once.",s:[1,1],k:{g:60,planks:2,powder:2},hp:[100,140,180],line:1,ups:[{g:60,powder:1},{g:110,powder:2}],tr:[95,145,215]},
  calderone:{n:"Oil cauldron",c:'mil',d:"Mounted on a stone wall section or a gate: it pours boiling oil on attackers. Tap the wall where you want it.",s:[1,1],k:{g:70,stone:4,iron:2},hp:[100],line:1},
  fortezza:{n:"Fortress",c:'mil',max:1,lv:["Fortified outpost","Border stronghold","Bastion fort"],d:"Garrison you can place wherever you like. It shoots at approaching enemies and keeps marauder camps and rival settlers out of its zone. You may have one for each castle level, plus two more with the Fortress network discovery.",s:[3,3],k:{g:260,planks:18,stone:18},w:2,u:8,hp:[1100,2100,3400],rng:[7,8,9.5],dmg:[10,17,30],rate:1.2,act:'mil'},
  beacon:{n:"Lookout tower",c:'mil',lv:["Lookout tower","Signal tower","Watch beacon"],d:"Spots the enemy much sooner: 60 seconds of extra warning, plus 20 per level. It can also be built on top of walls.",s:[1,1],k:{g:90,planks:12,stone:2},w:1,u:3,hp:[300,600,1000],act:'mil'},
  ballista:{n:"Ballista",c:'mil',lv:["Ballista","Heavy ballista","Twin scorpion"],d:"One great bolt every few seconds: slow, but it skewers the biggest enemies from afar. Place it on top of walls and it takes the place of the sections it covers.",s:[2,2],k:{g:220,planks:16,wood:10,iron:2},w:2,u:6,hp:[420,800,1300],rng:[9,10,11],dmg:[38,58,84],rate:2.8,act:'mil'},
  bastion:{n:"Bastion",c:'mil',lv:["Bastion","Angled bastion","Star fort","Citadel"],d:"Squat, broad and packed with arquebusiers: it fires constantly and holds for a long time. Place it on top of walls or on a corner, it takes the place of the sections it covers.",s:[3,3],k:{g:480,stone:40,bricks:24,tools:6},w:3,u:12,hp:[2200,3600,5600,8400],rng:[6.5,7.5,8.5,9.5],dmg:[11,16,23,32],rate:.5,act:'mil'},
  battery:{n:"Bombard battery",c:'mil',lv:["Bombard battery","Culverin battery","Grand battery"],d:"Bronze trained on the enemy’s road: every ball hits a whole group. Place it on top of walls, it takes the place of the sections it covers.",s:[2,2],k:{g:600,stone:20,iron:10,powder:4,planks:8},w:3,u:13,hp:[600,1000,1600],rng:[9.5,11,12.5],dmg:[34,50,72],rate:3.6,big:1,act:'mil'},
  cimitero:{n:"Cemetery",c:'casa',lv:["Churchyard","Misericordia cemetery","Monumental cemetery"],d:"Buries those who die of old age. The gravediggers fetch the dead from their houses, and from the second level they come with a hearse.",s:[3,3],k:{g:120,planks:6,stone:8},w:2,u:3,act:'serv'},
  pompieri:{n:"Firefighters",c:'casa',lv:["Fire station","Pump station","Fire company"],d:"Crews run to fires with buckets and pumps. Where no well, river or sea is near, they are the only remedy.",s:[2,2],k:{g:160,planks:10,stone:6,tools:3},w:2,u:5,r:26,act:'serv'},
  barracks:{n:"Barracks",c:'mil',lv:["Barracks","Drill ground","Military academy","School of war"],d:"Trains pikemen; mercenary swordsmen at level 2, mounted men-at-arms at level 3.",s:[3,3],k:{g:200,planks:14,stone:6},w:2,u:8,hp:[600,900,1400,2100]},
  archery:{n:"Marksmen’s range",c:'mil',lv:["Marksmen’s range","Shooting range","Arquebusiers’ school"],d:"Trains crossbowmen; at level 2, with the right technology, arquebusiers.",s:[3,3],k:{g:200,planks:16},w:2,u:7,hp:[450,700,1000]},
  siege:{n:"Cannon foundry",c:'mil',lv:["Cannon foundry","Arsenal","Great arsenal"],d:"Casts bronze bombards to break enemy armies.",s:[3,3],k:{g:500,planks:24,stone:12,tools:10},w:3,u:12,hp:[500,800,1100]},
  bowyer:{n:"Crossbow maker",c:'mil',lv:["Crossbow maker","Crossbow workshop","Master crossbow maker"],d:"Wooden crossbows with woollen strings.",s:[2,2],k:{g:120,planks:6},w:2,u:5,i:{wood:1,wool:.3},o:{bows:1},t:12,},
  weaponsmith:{n:"Swordsmith",c:'mil',lv:["Swordsmith","Weapon forge","Ducal armoury","Prince’s armoury"],d:"Swords for infantry and men-at-arms.",s:[2,2],k:{g:220,bricks:8,stone:6,tools:4},w:3,u:8,i:{iron:1,coal:.5},o:{weapons:1},t:13,},
  armorer:{n:"Armourer",c:'mil',lv:["Armourer","Armour workshop","Master armourer"],d:"Armour of iron and leather.",s:[2,2],k:{g:280,bricks:10,stone:6,tools:5},w:3,u:9,i:{iron:1,hides:.5},o:{armor:1},t:16,},
  powdermill:{n:"Powder mill",c:'mil',lv:["Powder mill","Water-powered powder mill","Ducal powder works"],d:"Saltpetre and coal ground by water power: powder for arquebuses and cannons.",s:[2,2],k:{g:320,planks:12,stone:14,tools:5},w:2,u:9,i:{coal:.7,salt:.5},o:{powder:1},t:14},
  stable:{n:"Horse breeder",c:'mil',lv:["Stud farm","Stables","Royal stables"],d:"Grain-fed warhorses.",s:[4,3],k:{g:350,planks:18,tools:6},w:3,u:9,i:{grain:1.5},o:{horses:1},t:18,}
};
// SERVIZI: raggio di copertura di partenza e quanto si allarga a ogni livello
const SVZ = new Set(['well','pompieri','chapel','school','doctor','dentist','infirmary','gabella','tavern','bath','arena','garden','parco']);
const radT = (t, l = 0) => Math.round(B[t].r * (1 + (t === 'well' ? .4 : .25) * l) * 10) / 10; // +25% a livello, +40% il pozzo
for (const k in B) { const d = B[k]; d.id = k; d.hp ||= [220,340,500]; d.act ||= d.c;  d.u ||= 0; d.w ||= 0; }
// il castello degli altri feudi
B.rocca={...B.castle,n:"Fief castle",uniq:0,max:1,c:'mil',d:"The castle of another fief, only one for each port. It defends the area and stores goods. Together with its port it doubles the hold and the cargo sent home, and makes the fief’s workshops and quarries yield more.",lv:["Fief keep","Fief stronghold","Fief castle","Marquis’s castle","Fief fortress"],hp:[2200,3600,5600,8200,12000],k:{g:2500,planks:110,stone:140,bricks:60,tools:20},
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
  {n:"Peasants", cap:8,  wf:.8, tax:1.0, needs:['food'], sv:[['market',0]]},
  {n:"Artisans", cap:16, wf:.7, tax:1.7, needs:['food','salt','cloth','beer'], sv:[['market',0],['chapel',0],['tavern',0]]},
  {n:"Merchants",  cap:28, wf:.5, tax:2.8, needs:['food','salt','beer','clothes','wine','candles'], sv:[['market',0],['chapel',1],['bath',0],['school',0]]},
  {n:"Nobles",    cap:42, wf:.2, tax:4.6, needs:['food','wine','clothes','art','spice','jewels','books'], sv:[['market',0],['chapel',2],['bath',0],['arena',0]]}
];
// consumo al minuto ogni 100 abitanti
const USE = {food:12, salt:3, cloth:3, beer:5, clothes:3, wine:4, candles:3, spice:2.4, jewels:1.6, books:1.6, art:1.2};

// agi: non servono per evolvere una casa, ma dove arrivano la gente è più felice e paga più tasse. l = classi che li vogliono, u = consumo al minuto ogni 100 abitanti
const AGI = {shoes:{l:1,u:1.6}, maiolica:{l:1,u:1.5}, silk:{l:2,u:1.5}}, AGI_H = 3, AGI_T = .05;

// paga al minuto di ogni soldato
const SALARI = {b:1.5,p:1}; // stipendio al minuto di costruttori e manovali, anche quando aspettano un cantiere
const PAGA = {militia:1.6,spear:4,halb:4,archer:4,pavis:4.5,xbow:7,guard:7,sword:7,strad:9.8,knight:12.6,organ:11.2,cata:11.2};
const U = { // truppe: a=sprite, rng=gittata in caselle
  militia:{n:"Militiaman",hp:45,ar:0,dmg:5,rng:.9,sp:1.7,cd:1.1,k:{g:12},from:['castle',0],t:5,d:"Townsfolk with billhooks. Ready at once, but weak."},
  spear:{n:"Pikeman",hp:70,ar:2,dmg:8,rng:1.2,sp:1.6,cd:1.1,k:{g:25,wood:3},from:['barracks',0],t:7,vs:'cav',d:"Stops cavalry: double damage to knights."},
  sword:{n:"Mercenary swordsman",hp:105,ar:7,dmg:14,rng:.9,sp:1.55,cd:1,k:{g:50,weapons:1,armor:1},from:['barracks',1],t:10,d:"Sword and Milanese armour: the backbone of the army."},
  knight:{n:"Man-at-arms",hp:155,ar:9,dmg:24,rng:1.1,sp:2.9,cd:1.1,cav:1,k:{g:120,weapons:1,armor:1,horses:1},from:['barracks',2],t:14,d:"Heavy cavalry, fast and devastating. Fears pikes."},
  archer:{n:"Crossbowman",hp:50,ar:1,dmg:8,rng:5.5,sp:1.7,cd:1.5,k:{g:30,bows:1},from:['archery',0],t:8,d:"Shoots from afar, even from behind walls."},
  xbow:{n:"Arquebusier",hp:70,ar:2,dmg:21,rng:6,sp:1.45,cd:2.6,k:{g:60,wood:2,iron:1,powder:1},from:['archery',1],t:11,d:"A lead shot now and then, but it pierces armour."},
  cata:{n:"Bombard",hp:155,ar:1,dmg:38,rng:8.5,sp:.85,cd:4.2,siege:1,k:{g:250,planks:6,iron:9,powder:3},from:['siege',0],t:20,d:"Iron balls that crush whole groups."},
  guard:{n:"Castle guard",hp:95,ar:7,dmg:11,rng:1.1,sp:1.5,cd:1,def:1,k:{g:45,weapons:1},from:['castle',1],t:9,d:"Garrison veterans: near the castle and towers they take a third less damage."},
  halb:{n:"Halberdier",hp:98,ar:5,dmg:13,rng:1.3,sp:1.45,cd:1.25,def:1,vs:'cav',k:{g:40,wood:3,iron:1},from:['barracks',0],t:9,d:"Heavy defender: double damage to cavalry, steadier beside fortifications."},
  pavis:{n:"Pavisier",hp:90,ar:5,dmg:9,rng:5,sp:1.35,cd:1.6,def:1,k:{g:45,bows:1,planks:2},from:['archery',0],t:10,d:"Crossbowman behind a great shield: withstands enemy marksmen."},
  strad:{n:"Stradiot",hp:100,ar:3,dmg:15,rng:1.1,sp:3.5,cd:1,cav:1,k:{g:80,horses:1},from:['stable',0],t:10,d:"Venetian light cavalry: first to arrive, and it runs down those who flee."},
  organ:{n:"Organ gun",hp:145,ar:1,dmg:30,rng:5.5,sp:.95,cd:2.4,def:1,k:{g:180,planks:6,iron:6,powder:2},from:['siege',0],t:16,d:"Twelve barrels firing at once: it can stop a charge alone."},
  // nemici
  capo:{n:"Raider chief",hp:230,ar:4,dmg:20,rng:1.05,sp:1.45,cd:1.2,e:1,loot:4,big:1.25},
  bandit:{n:"Marauder",hp:48,dmg:6,rng:.9,sp:1.6,cd:1.1,e:1,loot:3}, bandarch:{n:"Poacher",hp:36,dmg:6,rng:4.6,sp:1.6,cd:1.7,e:1},
  barb:{n:"Landsknecht",hp:82,ar:2,dmg:11,rng:.95,sp:1.65,cd:1.1,e:1,loot:1}, brute:{n:"Doppelsöldner",hp:200,ar:4,dmg:26,rng:1.1,sp:1.2,cd:1.7,e:1,big:1.35},
  viking:{n:"Corsair",hp:100,ar:2,dmg:13,rng:.95,sp:1.6,cd:1,e:1,loot:4}, berserk:{n:"Janissary",hp:120,ar:1,dmg:22,rng:.95,sp:2.1,cd:.85,e:1,loot:4},
  pirate:{n:"Pirate",hp:80,ar:1,dmg:11,rng:.95,sp:1.7,cd:1,e:1,loot:4}, pirgun:{n:"Pirate with arquebus",hp:58,dmg:13,rng:5,sp:1.55,cd:2.4,e:1,loot:2},
  rebel:{n:"Rebel",hp:46,dmg:6,rng:.95,sp:1.6,cd:1.1,e:1}, rebela:{n:"Rebel townswoman",hp:38,dmg:5,rng:3.6,sp:1.6,cd:1.8,e:1},
  kspear:{n:"Enemy pikeman",hp:80,ar:2,dmg:9,rng:1.2,sp:1.5,cd:1.1,e:1,vs:'cav'}, ksword:{n:"Enemy swordsman",hp:124,ar:5,dmg:15,rng:.9,sp:1.45,cd:1,e:1},
  karch:{n:"Enemy arquebusier",hp:55,dmg:10,rng:5.5,sp:1.5,cd:1.6,e:1}, kknight:{n:"Enemy knight",hp:180,ar:6,dmg:25,rng:1.1,sp:2.6,cd:1.1,e:1,cav:1}, kcata:{n:"Culverin",hp:180,dmg:60,rng:8,sp:.75,cd:5,e:1,siege:1}
};
const REALMS = [
  {n:"Duchy of Milan",r:"Duke Francesco Sforza",c:'#3f7a3a',ag:.55,base:5,isl:"Milan",sell:['iron','weapons','armor','tools'],buy:['bread','beer','wine','cloth','oil','silk'],d:"Armourers and condottieri. Respects strength, loathes those who arm his neighbours."},
  {n:"Republic of Venice",r:"Doge Francesco Foscari",c:'#86215c',ag:.2,base:20,isl:"Venice",sell:['glass','spice','wine','salt','cloth'],buy:['iron','tools','fish','jewels','saffron','leather'],d:"Queen of the sea and of spices. Prefers treaties to swords."},
  {n:"Kingdom of Naples",r:"King Alfonso of Aragon",c:'#d08a1b',ag:.9,base:-30,isl:"Naples",sell:['salt','gold','coal','grain'],buy:['planks','stone','weapons','bread','hemp','silk'],d:"Gold, salt and ambition. If he thinks you weak, he attacks."}];
const FOES = {
  rebel:{n:"Rebels",c:'#a5452a',mix:[['rebel',.7],['rebela',.3]],cost:1,aim:['gabella','bank','store','granaio','castle','market'],txt:"The unhappy people take up arms and storm the palaces."},
  bandit:{n:"Marauders",c:'#8a5a2b',mix:[['bandit',.75],['bandarch',.25]],cost:1,aim:['store','market','fisher','lumber','sawmill'],txt:"A band of marauders comes out of the inland woods to steal coins and goods."},
  lega:{n:"The League against you",c:'#5a1c3a',sea:1,mix:[['kspear',.3],['ksword',.3],['karch',.2],['kknight',.13],['kcata',.07]],cost:1.9,aim:['castle'],txt:"All the powers of Italy march together on your castle."},
  barb:{n:"Landsknechts",c:'#b3261e',sea:1,mix:[['barb',.88],['brute',.12]],cost:1.6,aim:['house','market','farm'],txt:"Unpaid mercenaries land on the coast to plunder and burn the houses."},
  viking:{n:"Barbary corsairs",c:'#2b7a9b',mix:[['viking',.75],['berserk',.25]],cost:1.6,sea:1,aim:['port','fisher','store','market','chapel'],txt:"Oared galleys on the horizon: the corsairs are heading for the port."},
  pirate:{n:"Pirates",c:'#1f1b1d',mix:[['pirate',.75],['pirgun',.25]],cost:1.5,sea:1,aim:['port','store','market','fisher','bank'],txt:"Black sails on the horizon."},
  citta:{n:"Enemy cities",c:'#8a3550',mix:[['kspear',.32],['ksword',.32],['karch',.22],['kknight',.08],['kcata',.06]],cost:1.9,aim:['castle'],txt:"Free cities have their own walls and armies. If relations sour they declare war and march on your town."},
  realm:{n:"Army",c:'#7a2f8f',sea:1,mix:[['kspear',.3],['ksword',.3],['karch',.22],['kknight',.12],['kcata',.06]],cost:1.9,aim:['castle'],txt:"A regular army with artillery lands and marches on the castle."}
};
const GAPMIN = 720; // mai più di un attacco ogni due anni di gioco
const DIFF = { // first/gap: secondi prima e fra gli attacchi, k: forza nemica, ai: velocità dei rivali, up: costi di mantenimento, st: scorte iniziali
  pace:{n:"Easy",d:"Rare, weak attacks, slow rivals, full coffers and holds. For learning or building in peace.",first:1380,gap:1260,k:.55,gold:3000,ai:.75,up:.8,st:1.3},
  norm:{n:"Normal",d:"A balance of economy and defence. Rivals grow at your pace.",first:1200,gap:1020,k:.8,gold:2200,ai:1,up:1,st:1},
  hard:{n:"Hard",d:"Stronger enemies, fewer supplies, higher costs and enterprising rivals.",first:1140,gap:840,k:1.15,gold:1600,ai:1.3,up:1.15,st:.8},
  epic:{n:"Legendary",d:"Once the three years of peace are over the assaults are brutal and rivals race ahead. Every coin counts.",first:1105,gap:740,k:1.6,gold:1100,ai:1.7,up:1.3,st:.65}
};
const PRIMI = {port:1,castle:1,lumber:2,sawmill:1,house:4,market:1,pompieri:1,quarry:1,gabella:1}; // ciò che la stiva deve permettere di costruire
const START = {wood:40,planks:40,stone:25,bricks:10,tools:30,fish:90,meat:30,bread:70};
const primiK = () => {const o={};for(const t in PRIMI)for(const r in B[t].k)o[r]=(o[r]||0)+B[t].k[r]*PRIMI[t];return o}; // la stiva della nave

const cnt = (t,l=0) => S.b.filter(b => b.t === t && b.l >= l && !b.dead && b.grow >= 1).length;
const has = (...L) => L.reduce((a,t) => a + Math.min(1, cnt(t)), 0), HL = () => S.b.reduce((a,b) => (b.t === 'castle' || b.t === 'hall') && b.grow >= 1 ? Math.max(a, b.l + 1) : a, 0);
const GOALS = [
  {n:"Land ahoy!",d:"Sail along the coast, choose a landing and found the trading port: it will be the heart of your fief.",f:()=>[S.founded?1:0,1],k:{g:100}},
  {n:"The keep",d:"Lay a road from the port and build the castle: it is the centre of the town and nothing else can be built without it. Once finished, you have three years of peace.",f:()=>[HL()?1:0,1],k:{g:150,planks:15}},
  {n:"A roof and a hearth",d:"Build a market, then 3 houses in the golden area around it: the settlers leave their tents. Labourers bring the materials, then the builders arrive.",f:()=>[has('market')+Math.min(3,cnt('house')-S.h0),4],k:{g:100,planks:10}},
  {n:"The sea provides",d:"Build a fisherman’s hut on the shore: it feeds the whole town.",f:()=>[has('fisher'),1],k:{g:150}},
  {n:"From forest to planks",d:"Build 2 woodcutters: they unlock the sawmill. Then build that too.",f:()=>[Math.min(2,cnt('lumber'))+Math.min(1,cnt('sawmill')),3],k:{tools:6}},
  {n:"The abacus school",d:"Build a school: it produces knowledge points. Then open the Science tab and unlock the first node of the tree.",f:()=>[Math.min(1,cnt('school'))+Math.min(1,Object.keys(S.tech).length),2],k:{g:200,tools:4}},
  {n:"Stone and bricks",d:"Open a stone quarry, a clay pit and a kiln. Deposits show up when you pick the building.",f:()=>[has('quarry','claypit','kiln'),3],k:{g:150,tools:5}},
  {n:"Stores kept safe",d:"Build a warehouse for materials and a granary for food: they add capacity and shorten trips. Thieves look for them, though, so keep them close to towers and soldiers.",f:()=>[has('store','granaio'),2],k:{g:250,stone:15}},
  {n:"Fifty souls",d:"Bring the population to 50.",f:()=>[POP(),50],k:{g:200}},
  {n:"Ready to defend",d:"Build a barracks and train 6 soldiers.",f:()=>[S.u.filter(u=>!U[u.k].e).length,6],k:{g:200,wood:20}},
  {n:"The Podestà",d:"Select the castle and upgrade it to level 2: it opens new trades.",f:()=>[HL(),2],k:{g:300,bricks:15}},
  {n:"Sea traders",d:"Load the ship with goods, dock at a foreign port and strike a deal.",f:()=>[S.shT>0||!S.rv.some(r=>r.alive)?1:0,1],k:{g:400}},
  {n:"Daily bread",d:"Complete the chain: farm, mill and bakery.",f:()=>[has('farm','mill','bakery'),3],k:{g:250}},
  {n:"The first upgrade",d:"Upgrade 4 houses to artisan houses. They need a well and a chapel nearby, the other requirements are in the house panel.",f:()=>[cnt('house',1),4],k:{g:300,bricks:20}},
  {n:"Light of genius",d:"Unlock 5 nodes in the tree, on at least 2 different branches.",f:()=>{const L=Object.keys(S.tech);return[Math.min(L.length,new Set(L.map(k=>TECH[k].r)).size>1?5:4),5]},k:{g:350,glass:6}},
  {n:"Repel the attackers",d:"Defeat the first enemy raid.",f:()=>[S.won,1],k:{g:300,weapons:4}},
  {n:"Beyond the sea",d:"Explore another land: sail close to it, or use the Lands tab.",f:()=>[S.seen.reduce((a,b)=>a+(b?1:0),0)-1,1],k:{g:300,planks:20}},
  {n:"A second fief",d:"Load a ship with the materials for a port and found another fief on a free coast. There you will find what your land lacks.",f:()=>[cnt('outpost'),1],k:{g:500,tools:10}},
  {n:"Artisans’ needs",d:"Supply the town with cloth, beer and salt, and build a chapel and a tavern. Salt is mined in another fief or bought.",f:()=>[(S.got.cloth>0)+(S.got.beer>0)+(S.got.salt>0)+has('chapel','tavern'),5],k:{g:500}},
  {n:"The lord’s castle",d:"Bring the castle to level 3 to welcome the merchants.",f:()=>[HL(),3],k:{g:600,tools:10}},
  {n:"Fire and iron",d:"Make 20 tools in your forges.",f:()=>[Math.floor(S.got.tools||0),20],k:{g:400,iron:10}},
  {n:"An outstretched hand",d:"Sign a trade treaty with one of the rival powers.",f:()=>[S.rv.some(r=>r.alive)?S.pact.filter(p=>p>0).length:1,1],k:{g:500}},
  {n:"Paved streets",d:"Pave 30 road tiles: the carts will fly.",f:()=>{let n=0;for(let i=0;i<N*N;i++)if(W.road[i]===2&&own1(i))n++;return[n,30]},k:{g:300,stone:20}},
  {n:"Stone walls",d:"Raise 20 stretches of stone wall and 3 towers.",f:()=>[Math.min(20,cnt('wall',1))+Math.min(3,cnt('tower')),23],k:{g:500,stone:30}},
  {n:"The age of merchants",d:"House 100 merchants.",f:()=>[S.pop[2]+S.pop[3],100],k:{g:1000,glass:15}},
  {n:"A genius at court",d:"From the Science tab, call 2 illustrious figures to your court.",f:()=>[S.court.length,2],k:{g:900,books:4}},
  {n:"Lords of war",d:"Repel 8 attacks.",f:()=>[S.won,8],k:{g:1500}},
  {n:"The crown",d:"A prince’s fortress, a domed cathedral and 80 nobles: then Italy will look to you.",f:()=>[Math.min(1,cnt('chapel',2))*30+Math.min(80,S.pop[3])+Math.min(1,cnt('castle',2))*40+(HL()>4?50:0),200],k:{g:5000},win:1}
];
const GOALS_V1 = ['Un tetto e un focolare','Il mare provvede','Dal bosco alle assi','Cinquanta anime','Pietra e mattoni','Pronti a difendersi','Pane quotidiano','La prima evoluzione','Respingi gli assalitori','Bisogni degli artigiani','Fuoco e ferro','Mura di pietra','L’età dei mercanti','Signori della guerra','La corona'];
const GOALS_V2 = ['Un tetto e un focolare', 'Il mare provvede', 'Dal bosco alle assi', 'Cinquanta anime', 'Pietra e mattoni', 'Pronti a difendersi', 'La casa del borgomastro', 'Pane quotidiano', 'La prima evoluzione', 'Respingi gli assalitori', 'Oltre il mare', 'La prima colonia', 'Bisogni degli artigiani', 'Il municipio', 'Fuoco e ferro', 'Una mano tesa', 'Mura di pietra', 'L’età dei mercanti', 'Signori della guerra', 'La corona'];
const diffH=k=>{const d=DIFF[k],n=DIFF.norm,pc=(a,b)=>{const q=Math.round((a/b-1)*100);return q?(q>0?'+':'−')+Math.abs(q)+'%':"normal"},m=s=>(s/60).toFixed(1).replace('.0','')+' min';return`<p>${d.d}</p><dl>${[["Peace","3 years from the castle"],["First attack","after "+(d.first/360).toFixed(1).replace('.0','')+" years"],["Later attacks","every "+(d.gap/360).toFixed(1).replace('.0','')+" years or so"],["Enemy strength",pc(d.k,n.k)],["Rival growth",pc(d.ai,n.ai)],["Starting coins",d.gold],["Goods in the hold",pc(d.st,n.st)],["Running costs",pc(d.up,n.up)]].map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`};
const GID = ['Terra!','La casa comune','Un tetto e un focolare','Il mare provvede','Dal bosco alle assi','La scuola d’abaco','Pietra e mattoni','Il mastio','Cinquanta anime','Pronti a difendersi','La casa del borgomastro','Mercanti di mare','Pane quotidiano','La prima evoluzione','Lume dell’ingegno','Respingi gli assalitori','Oltre il mare','La prima colonia','Bisogni degli artigiani','Il municipio','Fuoco e ferro','Una mano tesa','Vie lastricate','Mura di pietra','L’età dei mercanti','Un genio a corte','Signori della guerra','La corona']; // nomi fissi degli obiettivi per i salvataggi, uguali in ogni lingua
