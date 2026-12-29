// Saperi: albero tecnologico (5 rami, 9 stadi, 80 saperi) e corte di personaggi storici
const TK=id=>S&&S.tech&&S.tech[id]?1:0, PG=id=>S&&S.court&&S.court.includes(id)?1:0;
// rami dell'albero: r = ramo, l = altezza, x = lato (-1 sinistra, 0 centro, 1 destra), k = punti sapere, q = dipendenze
const AREE=[{n:"Economy",c:'#a8741a'},{n:"Arts",c:'#8f3b6e'},{n:"Trade",c:'#2b6f86'},{n:"Diplomacy",c:'#5b4a9c'},{n:"War",c:'#a32d1c'}];
const TECH={
 rotaz:{r:0,l:0,x:0,n:"Crop rotation",i:'r:grain',k:4,q:[],d:"Fields, vineyards, hop gardens and pastures yield 25% more.",h:"Camillo Tarello writes about it in Venice in 1567."},
 ingr:{r:0,l:1,x:-1,n:"Gears and mills",i:'b:mill',k:7,q:['rotaz'],d:"Mills, sawmills, bakeries and weavers work 25% faster.",h:"Taccola and Francesco di Giorgio draw water-powered machines."},
 partita:{r:0,l:1,x:1,n:"Double-entry bookkeeping",i:'r:coin',k:7,q:['rotaz'],d:"Debit and credit in order: taxes +10%.",h:"Luca Pacioli describes it in print in 1494."},
 carbon:{r:0,l:2,x:-1,n:"Charcoal burning",i:'b:charcoal',k:12,q:['ingr'],d:"Unlocks the charcoal kiln: burns timber to make coal.",h:"Apennine charcoal burners cover their stacks with earth and leaves."},
 catasto:{r:0,l:2,x:1,n:"Land registry",i:'b:gabella',k:12,q:['partita'],d:"Goods and families listed one by one: taxes +8%.",h:"Florence introduces it in 1427.",e:{tax:.08}},
 forni:{r:0,l:3,x:-1,n:"Blast furnace",i:'b:smelter',k:18,q:['carbon'],d:"Smelters, forges, kilns and glassworks work 30% faster.",h:"In the Lombard valleys iron furnaces run without a pause."},
 irrig:{r:0,l:3,x:1,n:"Water meadows and canals",i:'b:farm:1',k:18,q:['rotaz'],d:"Fields, vineyards, hop gardens and pastures yield 15% more.",h:"Lombardy’s irrigated meadows give hay even in winter.",e:{agr:.15}},
 argani:{r:0,l:4,x:-1,n:"Mine winches",i:'b:ironmine:1',k:26,q:['forni'],d:"Quarries and mines 30% faster.",h:"Agricola describes the machines in De re metallica, 1556.",e:{min:.3}},
 zecca:{r:0,l:4,x:1,n:"Gold florin",i:'r:gold',k:26,q:['catasto'],d:"A coin everyone trusts: taxes +12%.",h:"The florin is first struck in Florence in 1252."},
 orol:{r:0,l:5,x:-1,n:"Mechanical clock",i:'r:tools',k:35,q:['ingr'],d:"Bells mark the working day: all production +10%.",h:"Giovanni Dondi completes the Astrarium in Padua in 1364."},
 chiuse:{r:0,l:5,x:1,n:"Locks and canals",i:'r:planks',k:35,q:['irrig'],d:"Carts go 25% faster.",h:"Bertola da Novate digs canals for the Sforza."},
 gualch:{r:0,l:6,x:-1,n:"Fulling mills",i:'r:cloth',k:46,q:['orol'],d:"Sheepfolds, weavers and tailors 25% faster.",h:"Cloth mills pound wool along the Arno.",e:{tes:.25}},
 conserv:{r:0,l:6,x:1,n:"Cellars and preserves",i:'b:store:1',k:46,q:['chiuse'],d:"Storage capacity +60 for every good.",h:"Salt, vinegar and barrels keep the harvest until spring.",e:{cap:60}},
 manif:{r:0,l:7,x:-1,n:"Manufactories",i:'b:weaver:2',k:58,q:['argani','gualch'],d:"Unlocks the fourth level of fields, workshops, quarries and mines.",h:"The Wool Guild coordinates hundreds of Florentine workshops."},
 pubbl:{r:0,l:7,x:1,n:"Public accounting",i:'b:bank:1',k:58,q:['zecca'],d:"Building upkeep −12%.",h:"Genoa’s stewards keep double-entry books from 1340.",e:{up:.12}},
 macchine:{r:0,l:8,x:0,n:"Leonardo’s machines",i:'r:sci',k:75,q:['manif','pubbl'],d:"All production +10%, building sites 15% faster.",h:"Leonardo works in Milan for Ludovico il Moro."},
 uman:{r:1,l:0,x:0,n:"Humanism",i:'r:books',k:4,q:[],d:"The classics are rediscovered: happiness +4.",h:"Poggio Bracciolini finds Lucretius again in 1417."},
 stampa:{r:1,l:1,x:-1,n:"Movable type",i:'b:scriptorium',k:7,q:['uman'],d:"Unlocks the scriptorium. Schools give 30% more points.",h:"Sweynheym and Pannartz print at Subiaco in 1465."},
 prosp:{r:1,l:1,x:1,n:"Perspective",i:'b:artshop',k:7,q:['uman'],d:"Unlocks the artist’s workshop.",h:"Alberti explains it in De pictura, 1435."},
 abaco:{r:1,l:2,x:-1,n:"Abacus masters",i:'b:school',k:12,q:['stampa'],d:"Knowledge points +15%.",h:"Fibonacci’s Liber abbaci brings Indian numerals in 1202.",e:{sci:.15}},
 fresco:{r:1,l:2,x:1,n:"Fresco",i:'b:chapel:1',k:12,q:['prosp'],d:"Painted churches and palaces: happiness +2.",h:"Masaccio paints the Brancacci Chapel around 1425.",e:{hap:2}},
 accad:{r:1,l:3,x:-1,n:"Neoplatonic philosophy",i:'b:academy',k:18,q:['stampa'],d:"Unlocks the academy, which produces many knowledge points.",h:"Marsilio Ficino translates Plato for Cosimo de’ Medici."},
 olio:{r:1,l:3,x:1,n:"Oil painting",i:'r:art',k:18,q:['fresco'],d:"Artist’s workshops +30%, happiness +2.",h:"Antonello da Messina brings it to Venice in 1475."},
 bibl:{r:1,l:4,x:-1,n:"Public libraries",i:'r:books',k:26,q:['abaco'],d:"Knowledge points +20%.",h:"Michelozzo designs the library of San Marco in Florence.",e:{sci:.2}},
 scult:{r:1,l:4,x:1,n:"Lost-wax casting",i:'r:art',k:26,q:['prosp'],d:"Goldsmiths, art workshops and scriptoria 15% faster.",h:"Cellini unveils his bronze Perseus in 1554.",e:{lus:.15}},
 anat:{r:1,l:5,x:-1,n:"Anatomy",i:'b:infirmary',k:35,q:['accad'],d:"Plagues do half the harm. Soldiers’ health +10%.",h:"Vesalius, professor in Padua, publishes the Fabrica in 1543."},
 cupola:{r:1,l:5,x:1,n:"Double-shell dome",i:'b:chapel:2',k:35,q:['scult','ingr'],d:"Unlocks the domed cathedral.",h:"Brunelleschi completes the one in Florence in 1436."},
 lazz:{r:1,l:6,x:-1,n:"Lazarettos",i:'b:infirmary:1',k:46,q:['anat'],d:"Illness claims 30% fewer victims. Births +15%.",h:"Venice opens the Lazzaretto Vecchio in 1423.",e:{malat:.3,nasc:.15}},
 citta:{r:1,l:6,x:1,n:"The ideal city",i:'b:garden:2',k:46,q:['cupola'],d:"Construction 20% faster, happiness +2.",h:"Filarete imagines Sforzinda around 1464.",e:{build:.2,hap:2}},
 studium:{r:1,l:7,x:-1,n:"University studies",i:'b:school:2',k:58,q:['bibl','lazz'],d:"Unlocks the fourth level of school, academy and infirmary. Knowledge points +10%.",h:"Law is taught in Bologna by the end of the 11th century.",e:{sci:.1}},
 teatro:{r:1,l:7,x:1,n:"Classical theatre",i:'b:arena:2',k:58,q:['olio'],d:"Plays and music for all: happiness +3.",h:"Palladio designs the Teatro Olimpico in Vicenza in 1580.",e:{hap:3}},
 mecen:{r:1,l:8,x:0,n:"Patronage",i:'r:jewels',k:75,q:['studium','teatro'],d:"One more place at court. Talents cost 30% less per minute.",h:"The Medici support Botticelli, Poliziano and the young Michelangelo."},
 bussola:{r:2,l:0,x:0,n:"Compass and portolan",i:'r:sail',k:4,q:[],d:"Ships 35% faster.",h:"Portolan charts guide Italian sailors from the 13th century."},
 caracca:{r:2,l:1,x:-1,n:"Armed carrack",i:'b:cantiere:1',k:7,q:['bussola'],d:"Unlocks the carrack at the shipyard. Hold of all ships +20.",h:"Genoa and Venice fit out large cargo ships."},
 lettera:{r:2,l:1,x:1,n:"Bill of exchange",i:'b:bank',k:7,q:['bussola'],d:"Unlocks the bank. Prices 8% better.",h:"Tuscan banks make it good across Europe."},
 portol:{r:2,l:2,x:-1,n:"Nautical charts",i:'r:sail',k:12,q:['bussola'],d:"Ships 15% faster.",h:"The Carta Pisana dates from the late 13th century.",e:{nav:.15}},
 dazi:{r:2,l:2,x:1,n:"Customs houses",i:'b:gate:1',k:12,q:['lettera'],d:"Taxes +6%, goods bought for 4% less.",h:"Duties fill the coffers of the Tuscan communes.",e:{tax:.06,compra:.04}},
 assic:{r:2,l:3,x:-1,n:"Marine insurance",i:'r:cloth',k:18,q:['caracca'],d:"Pirate boardings cost half as much.",h:"Genoa and Florence sign policies as early as the 14th century."},
 fiere:{r:2,l:3,x:1,n:"Fairs and free markets",i:'b:market:1',k:18,q:['dazi'],d:"You sell goods for 10% more.",h:"Italian merchants enliven the fairs of Geneva and Lyon."},
 fari:{r:2,l:4,x:-1,n:"Lighthouses",i:'b:beacon:1',k:26,q:['portol'],d:"Ships 10% faster, hold +10.",h:"Genoa’s Lanterna takes its present form in 1543.",e:{nav:.1,stiva:10}},
 pesi:{r:2,l:4,x:1,n:"Weights and measures",i:'r:gold',k:26,q:['lettera'],d:"Sell goods for 6% more.",h:"Pegolotti compares the coins and weights of half of Europe around 1340.",e:{vendi:.06}},
 convog:{r:2,l:5,x:-1,n:"Galley convoys",i:'b:port:1',k:35,q:['assic','fari'],d:"Ship holds +30.",h:"Every year Venice sends convoys to Alexandria and Flanders.",e:{stiva:30}},
 corrieri:{r:2,l:5,x:1,n:"Post riders",i:'r:horses',k:35,q:['pesi'],d:"Carts travel 20% faster.",h:"The Tasso family of Bergamo organise the Empire’s mail.",e:{cart:.2}},
 rotte:{r:2,l:6,x:-1,n:"Spice routes",i:'r:spice',k:46,q:['convog'],d:"Sell goods for 8% more.",h:"Pepper reaches Venice by way of Alexandria.",e:{vendi:.08}},
 corpor:{r:2,l:6,x:1,n:"Guilds",i:'b:market:1',k:46,q:['fiere','corrieri'],d:"Goldsmiths, art workshops and scriptoria +10%, goods bought for 6% less.",h:"In 1293 the Ordinances of Justice hand Florence’s government to the guilds.",e:{lus:.1,compra:.06}},
 catena:{r:2,l:7,x:-1,n:"Assembly-line arsenal",i:'b:cantiere:2',k:58,q:['convog'],d:"Construction 35% faster, ships ready in half the time.",h:"The Venice Arsenal fits out galleys in series."},
 empor:{r:2,l:7,x:1,n:"Emporiums",i:'b:store:2',k:58,q:['corpor'],d:"Unlocks the fourth level of port, market, warehouse and bank. Capacity +60.",h:"The Fondaco dei Tedeschi hosts northern merchants at Rialto.",e:{cap:60}},
 compag:{r:2,l:8,x:0,n:"Merchant companies",i:'b:store:2',k:75,q:['rotte','catena','empor'],d:"Two more ships. Foreign ports pay better: sales from the hold +15%.",h:"Bardi, Peruzzi and Medici open branches across half of Europe."},
 orat:{r:3,l:0,x:0,n:"Resident ambassadors",i:'r:clothes',k:4,q:[],d:"Relations +10 with every power at once, then they grow on their own.",h:"Nicodemo Tranchedini represents Milan in Florence for years."},
 doni:{r:3,l:1,x:-1,n:"Art of the gift",i:'r:spice',k:7,q:['orat'],d:"Gifts improve relations 60% more.",h:"In 1487 Lorenzo receives a giraffe from the sultan of Egypt."},
 cifr:{r:3,l:1,x:1,n:"Ciphers and informers",i:'r:candles',k:7,q:['orat'],d:"Attacks are sighted 2 minutes ahead.",h:"Alberti describes the cipher disk around 1467."},
 ceri:{r:3,l:2,x:-1,n:"Court ceremonial",i:'r:clothes',k:12,q:['doni'],d:"Gifts improve relations by a further 25%.",h:"Italian courts regulate audiences, gifts and precedence.",e:{doni:.25}},
 staff:{r:3,l:2,x:1,n:"Mounted couriers",i:'u:strad',k:12,q:['cifr'],d:"Attacks are spotted 30 seconds sooner.",h:"Urgent news travels from post to post, day and night.",e:{warn:30}},
 matrim:{r:3,l:3,x:-1,n:"Marriage politics",i:'r:wine',k:18,q:['doni'],d:"Treaties and alliances require less close relations.",h:"Francesco Sforza marries Bianca Maria Visconti in 1441."},
 condotta:{r:3,l:3,x:1,n:"Condotta contracts",i:'u:sword',k:18,q:['staff'],d:"Soldiers’ pay drops by 25%.",h:"Cities hire captains with a contract, the condotta."},
 nunzi:{r:3,l:4,x:-1,n:"Nuncios and prelates",i:'b:chapel:1',k:26,q:['ceri'],d:"Treaties and alliances cost 15% less.",h:"The first permanent nuncios appear around 1500.",e:{patto:.15}},
 spie:{r:3,l:4,x:1,n:"Spy network",i:'r:candles',k:26,q:['cifr'],d:"Setting two realms against each other costs 40% less.",h:"Venice entrusts its secrets to the Council of Ten.",e:{spie:.4}},
 privil:{r:3,l:5,x:-1,n:"Privileges for newcomers",i:'r:pop',k:35,q:['matrim'],d:"Births +25%.",h:"Livorno draws foreign merchants with the Livornine laws of 1591.",e:{nasc:.25}},
 capit:{r:3,l:5,x:1,n:"Terms of enlistment",i:'r:weapons',k:35,q:['condotta'],d:"Soldiers’ wages −15%, mercenaries for 20% less.",h:"The contract sets men, wages and length of service.",e:{paga:.15,merc:.2}},
 equil:{r:3,l:6,x:-1,n:"Balance of powers",i:'b:hall:3',k:46,q:['nunzi','privil'],d:"Rivals declare war on you only if relations are terrible.",h:"The Peace of Lodi calms the Italian powers in 1454."},
 censo:{r:3,l:6,x:1,n:"The art of tribute",i:'r:coin',k:46,q:['spie'],d:"Tribute you receive yields 30% more.",h:"Lesser cities buy peace by paying dues.",e:{trib:.3}},
 lega:{r:3,l:7,x:-1,n:"Italic League",i:'b:hall:2',k:58,q:['equil'],d:"Relations with every power grow faster.",h:"Between 1454 and 1455 the Italian powers pledge mutual aid.",e:{relg:.008}},
 tesoro:{r:3,l:7,x:1,n:"State treasury",i:'b:bank:2',k:58,q:['capit','censo'],d:"Taxes +6%, building upkeep −5%.",h:"Venice funds its wars with the Monti, loans from its citizens.",e:{tax:.06,up:.05}},
 ragion:{r:3,l:8,x:0,n:"Reason of State",i:'b:castle:1',k:75,q:['lega','tesoro'],d:"Treaties and alliances cost 40% less, tributes yield 60% more.",h:"Giovanni Botero devotes a treatise to it in 1589."},
 picche:{r:4,l:0,x:0,n:"Pike square",i:'u:spear',k:4,q:[],d:"Pikemen and militia: health +25%.",h:"Swiss pikemen come down into Italy with Charles VIII in 1494."},
 polv:{r:4,l:1,x:-1,n:"Gunpowder",i:'r:powder',k:7,q:['picche'],d:"Unlocks the powder mill.",h:"Biringuccio covers it in the Pirotechnia, 1540."},
 fabbri:{r:4,l:1,x:1,n:"Tempered steel",i:'r:weapons',k:7,q:['picche'],d:"Damage of all troops +8%.",h:"The Missaglia family’s Milanese armour sells across Europe.",e:{udm:.08}},
 archib:{r:4,l:2,x:-1,n:"Arquebus",i:'u:xbow',k:12,q:['polv'],d:"Unlocks arquebusiers at the marksmen’s range.",h:"At Cerignola, in 1503, it decides the battle."},
 scarpa:{r:4,l:2,x:1,n:"Sloped walls",i:'b:wall:1',k:12,q:['fabbri'],d:"Walls, towers and bastions: health +15%.",h:"Sloping bases take hits better and keep ladders at bay.",e:{thp:.15}},
 disc:{r:4,l:3,x:-1,n:"Trained militia",i:'b:barracks:1',k:18,q:['picche'],d:"Damage of all troops +12%.",h:"Machiavelli organises the Florentine militia in 1506."},
 bomb:{r:4,l:3,x:1,n:"Bronze casting",i:'u:cata',k:18,q:['polv','forni'],d:"Unlocks the cannon foundry and the galleon. Ship cannons deal 25% more damage.",h:"Alfonso d’Este casts famous cannons in Ferrara."},
 chirur:{r:4,l:4,x:-1,n:"Field surgeons",i:'b:infirmary',k:26,q:['disc'],d:"Soldiers’ health +10%.",h:"Ambroise Paré treats gunshot wounds without boiling oil.",e:{uhp:.1}},
 bast:{r:4,l:4,x:1,n:"Bastion fortresses",i:'b:tower:2',k:26,q:['scarpa'],d:"Walls and towers +40% health, towers +30% damage. Unlocks their third level.",h:"Sangallo and Sanmicheli design the new fortresses."},
 maneggio:{r:4,l:5,x:-1,n:"Horsemanship",i:'r:horses',k:35,q:['chirur'],d:"Troop training 25% faster.",h:"Federico Grisone publishes a treatise on it in Naples in 1550.",e:{adde:.25}},
 colub:{r:4,l:5,x:1,n:"Culverins",i:'b:battery:1',k:35,q:['bomb'],d:"Towers, bastions, ballistas and batteries: damage +15%.",h:"Long, slender barrels outrange bombards.",e:{tdm:.15}},
 tattica:{r:4,l:6,x:-1,n:"Mixed order",i:'u:spear',k:46,q:['archib'],d:"Damage of all troops +10%.",h:"Pikes and arquebuses fight side by side.",e:{udm:.1}},
 armerie:{r:4,l:6,x:1,n:"Public armouries",i:'b:weaponsmith:1',k:46,q:['bast'],d:"Swordsmiths, armourers, crossbow makers, powder mills and stud farms 30% faster.",h:"The Venetian Arsenal holds arms for thousands of men.",e:{armi:.3}},
 veter:{r:4,l:7,x:-1,n:"Veteran companies",i:'u:sword',k:58,q:['maneggio'],d:"Soldiers’ health +10%, damage +5%.",h:"Giovanni dalle Bande Nere wants light, disciplined soldiers.",e:{uhp:.1,udm:.05}},
 stella:{r:4,l:7,x:1,n:"Star fort",i:'b:bastion:2',k:58,q:['armerie'],d:"Unlocks the fourth level of walls, towers, bastions, castle and barracks.",h:"Palmanova is founded in 1593 with nine points."},
 artig:{r:4,l:8,x:0,n:"Field artillery",i:'b:siege:1',k:75,q:['tattica','colub'],d:"Damage of cannons and bombards +40%.",h:"At Ravenna, in 1512, it breaks the enemy ranks."}};
// somma degli effetti numerici (campo e) dei saperi sbloccati
let efK='',efV={};const EF=k=>{if(!S?.tech)return 0;const n=S.gid+S.seed+Object.keys(S.tech).length;if(n!==efK||efV._s!==S.tech){efK=n;efV={_s:S.tech};for(const t in S.tech)for(const e in TECH[t]?.e||{})efV[e]=(efV[e]||0)+TECH[t].e[e]}return efV[k]||0};
const BT={charcoal:'carbon',scriptorium:'stampa',artshop:'prosp',academy:'accad',bank:'lettera',powdermill:'polv',siege:'bomb',battery:'bomb'}; // edifici che richiedono una tecnologia
const LT={chapel:[,'cupola'],wall:[,'bast','stella'],gate:[,'bast','stella'],tower:[,'bast','stella']}; // livelli che la richiedono
const UT={xbow:'archib',cata:'bomb',organ:'bomb'};
const COURT={
 alberti:{n:'Leon Battista Alberti',y:'1404-1472',o:"Architect and humanist",g:500,u:10,h:2,d:"Building sites 30% faster.",p:{h:'beret',c:'#7a2333',k:'#3a2a20',b:0}},
 colleoni:{n:'Bartolomeo Colleoni',y:'1395-1475',o:'Condottiero',g:600,u:14,h:2,d:"Troop damage +15%.",p:{h:'elmo',c:'#8c98a3',k:'#6b5a4a',b:1}},
 colombo:{n:"Christopher Columbus",y:'1451-1506',o:"Navigator",g:600,u:12,h:2,t:'bussola',d:"Ships 25% faster, hold +20.",p:{h:'tricorno',c:'#4a3a2c',k:'#b8a48a',b:0}},
 pacioli:{n:'Luca Pacioli',y:'1447-1517',o:"Mathematician and accountant",g:550,u:8,h:2,t:'partita',d:"Running costs −12%.",p:{h:'frate',c:'#8a7a62',k:'#5a4636',b:0}},
 leonardo:{n:'Leonardo da Vinci',y:'1452-1519',o:"Engineer and painter",g:1200,u:20,h:3,t:'ingr',d:"Knowledge +40%, artist’s workshops +25%.",p:{h:'beret',c:'#5a2552',k:'#d8d2c6',b:2}},
 lorenzo:{n:'Lorenzo de’ Medici',y:'1449-1492',o:"Lord and patron",g:1300,u:16,h:3,d:"Taxes +10%, happiness +3.",p:{h:"none",c:'#a32a2a',k:'#1f1713',b:0}},
 isabella:{n:'Isabella d’Este',y:'1474-1539',o:"Marchioness of Mantua",g:1000,u:16,h:3,d:"Happiness +6.",p:{h:'balzo',c:'#2f6b4a',k:'#8a5230',b:0,f:1}},
 caterina:{n:'Caterina Sforza',y:'1463-1509',o:"Lady of Imola and Forlì",g:1000,u:16,h:3,d:"Towers and castle: damage +40%.",p:{h:'velo',c:'#7a2f8f',k:'#b5762e',b:0,f:1}},
 machiavelli:{n:'Niccolò Machiavelli',y:'1469-1527',o:"Secretary and diplomat",g:900,u:14,h:3,d:"Gifts cost 40% less and relations improve faster.",p:{h:"none",c:'#5a1f1f',k:'#2a201a',b:0}},
 manuzio:{n:"Aldus Manutius",y:'1449-1515',o:"Printer",g:900,u:12,h:4,t:'stampa',d:"Book production +60%, knowledge +15%.",p:{h:'beret',c:'#1f2b3f',k:'#6b5a4a',b:0}},
 michelangelo:{n:'Michelangelo Buonarroti',y:'1475-1564',o:"Sculptor, painter, architect",g:1600,u:22,h:4,t:'prosp',d:"Works of art +100%, happiness +4.",p:{h:"none",c:'#3f4a3a',k:'#4a3a2c',b:2}}};
const courtMax=()=>Math.max(0,HL()-1)+(HL()>1?TK('mecen'):0);
// ---- effetti
const G_AGR=['farm','vineyard','hopfarm','sheep','dairy'],G_MEC=['mill','sawmill','bakery','weaver'],G_MIN=['quarry','claypit','saltmine','coalmine','ironmine','goldmine'],G_TES=['sheep','weaver','tailor'],G_LUS=['goldsmith','artshop','scriptorium'],G_ARM=['weaponsmith','armorer','bowyer','powdermill','stable'],G_FUO=['charcoal','smelter','toolmaker','kiln','glassworks','weaponsmith','armorer'];
const prodMul=t=>(1+(G_AGR.includes(t)?EF('agr'):0)+(G_MIN.includes(t)?EF('min'):0)+(G_TES.includes(t)?EF('tes'):0)+(G_LUS.includes(t)?EF('lus'):0)+(G_ARM.includes(t)?EF('armi'):0))*(TK('rotaz')&&G_AGR.includes(t)?1.25:1)*(TK('ingr')&&G_MEC.includes(t)?1.25:1)*(TK('forni')&&G_FUO.includes(t)?1.3:1)*(TK('orol')?1.1:1)*(TK('macchine')?1.1:1)*(t==='artshop'&&TK('olio')?1.3:1)*(t==='scriptorium'&&PG('manuzio')?1.6:1)*(t==='artshop'?(1+PG('michelangelo'))*(1+.25*PG('leonardo')):1);
const hpMul=t=>['wall','gate','tower','bastion','battery','ballista'].includes(t)?(1+.4*TK('bast'))*(1+EF('thp')):1, dmgMul=t=>(1+EF('tdm'))*(TK('bast')&&['tower','bastion','ballista','battery'].includes(t)?1.3:1)*(PG('caterina')?1.4:1), uHp=k=>(TK('picche')&&(k==='spear'||k==='militia')?1.25:1)*(1+.1*TK('anat'))*(1+EF('uhp'));
const hapAdd=()=>EF('hap')+4*TK('uman')+2*TK('olio')+3*PG('lorenzo')+6*PG('isabella')+4*PG('michelangelo'), taxMul=()=>(1+EF('tax'))*(1+.1*TK('partita'))*(1+.12*TK('zecca'))*(1+.1*PG('lorenzo')), upMul=()=>(1-.12*PG('pacioli'))*(1-EF('up')), courtUp=()=>(S.court||[]).reduce((a,c)=>a+COURT[c].u,0)*(1-.3*TK('mecen'));
const buildMul=()=>(1+EF('build'))*(1+.35*TK('catena'))*(1+.15*TK('macchine'))*(1+.3*PG('alberti')), cartMul=()=>1+.25*TK('chiuse')+EF('cart'), shV=s=>2.7*(NAVI[s?.t]?.sp||1)*SPK()*(1+.35*TK('bussola')+EF('nav'))*(1+.25*PG('colombo')), shCap=s=>s?.t==='carro'?40+EF('stiva')*.25:(NAVI[s?.t]?.cap||60)+EF('stiva')+20*TK('caracca')+20*PG('colombo');
const bankInc=()=>S.b.reduce((a,b)=>b.t==='bank'&&b.w>0&&b.grow>=1?a+(9+POP()*.07)*LVMUL[b.l]:a,0);
const SCHOOL=()=>S.b.some(b=>b.t==='school'&&b.grow>=1);
// punti sapere al minuto: la scuola è la fonte, scriptorium e accademia aggiungono; le scuole oltre la prima rendono meno
function sciSrc(){const o={school:0,scriptorium:0,academy:0},n={school:0,scriptorium:0,academy:0};for(const b of S.b.filter(b=>b.t in o&&b.grow>=1&&b.w>0).sort((a,b)=>b.l-a.l))o[b.t]+={school:1,scriptorium:.6,academy:1.8}[b.t]*LVMUL[b.l]*b.w/Math.max(1,lvW(b))*Math.pow(.55,n[b.t]++);o.school*=1+.3*TK('stampa');return o}
const sciRate=()=>{const o=sciSrc();return SCHOOL()?(o.school+o.scriptorium+o.academy)*(1+.4*PG('leonardo')+.15*PG('manuzio')+EF('sci')):0};
const techOk=k=>!TK(k)&&TECH[k].q.every(TK), canTech=k=>techOk(k)&&SCHOOL()&&Math.floor(S.sci+1e-6)>=TECH[k].k;
function sciSec(){S.sciR=sciRate();const a=Math.floor(S.sci||0);S.sci=Math.min(250,(S.sci||0)+S.sciR/60);if(Math.floor(S.sci)>a&&!S.tnag&&Object.keys(TECH).some(canTech)){S.tnag=1;emit("You have enough points for new knowledge: open the books from the Knowledge tab.",'up')}}
function gainTech(k){const u0=S.u.map(u=>uHp(u.k)),w0=hpMul('wall');S.tech[k]=1;S.tnag=0;const w=hpMul('wall')/w0;if(w!==1)for(const b of S.b)if(['wall','gate','tower','bastion','battery','ballista'].includes(b.t))b.hp*=w;S.u.forEach((u,i)=>{const q=uHp(u.k)/u0[i];if(q!==1){u.hp*=q;u.max*=q}});if(k==='orat')for(const i of alive())rel(i,10);emit("New knowledge: "+TECH[k].n+'!','goal');sfx('goal')}
function buyTech(k){if(TK(k))return'';if(!SCHOOL())return"you need a school";if(!techOk(k))return"first you need: "+TECH[k].q.filter(q=>!TK(q)).map(q=>TECH[q].n).join(', ');if(Math.floor(S.sci+1e-6)<TECH[k].k)return"you need "+TECH[k].k+" knowledge points";S.sci-=TECH[k].k;gainTech(k);return''}
const pactMin=v=>v===1?(TK('matrim')?8:20):(TK('matrim')?40:55), pactCost=v=>Math.round((v===1?400:1500)*(1-.4*TK('ragion')-EF('patto'))), WARN=()=>(TK('cifr')?120:75)+EF('warn')+(S.b||[]).reduce((m,b)=>b.t==='beacon'&&b.w>0&&b.grow>=1?Math.max(m,60+b.l*20):m,0), fleetMax=l=>Math.max(0,l)+2+2*TK('compag')+S.b.reduce((a,b)=>b.t==='cantiere'&&b.grow>=1?a+1+b.l:a,0);
function grantTech(k){if(!k||S.tech[k])return;TECH[k].q.forEach(grantTech);S.tech[k]=1}
// i salvataggi di prima dell'albero conoscono già ciò che hanno costruito
function legacyTech(){for(const b of S.b){grantTech(BT[b.t]);for(let l=0;l<b.l;l++)grantTech(LT[b.t]?.[l]);if(b.t==='archery'&&b.l>0)grantTech('archib')}for(const u of S.u)grantTech(UT[u.k])}
const techWhy=(b,l)=>{const t=LT[b.t]?.[l];return t&&!TK(t)?"requires "+TECH[t].n:''};
// ---- schermata
const tImg=i=>{const[a,b,l]=i.split(':');return a==='r'?rico(b).u:a==='u'?uico(b):bico(b,+l||0)};
function portrait(c){const p=c.p,S1=p.f?'#eec3a2':'#dba77f',k=p.k;const hat={beret:`<path d="M17 27c-3-10 6-17 18-15 11 2 14 9 11 15z" fill="${p.c}"/><path d="M17 27h29v3H17z" fill="#1f1713"/>`,elmo:`<path d="M17 32c0-14 6-20 15-20s15 6 15 20l-4-4H21z" fill="#b5bfc7"/><path d="M31 9h2v20h-2z" fill="#8c98a3"/>`,tricorno:`<path d="M12 27c6-3 34-3 40 0-3-9-9-14-20-14S15 18 12 27z" fill="#2b211a"/>`,frate:`<path d="M18 30c0-9 5-15 14-15s14 6 14 15c-2-5-6-7-14-7s-12 2-14 7z" fill="${k}"/>`,balzo:`<circle cx="32" cy="22" r="14" fill="${p.c}"/><path d="M20 20c6-5 18-5 24 0M20 26c6-5 18-5 24 0" stroke="#e2b13c" stroke-width="2" fill="none"/>`,velo:`<path d="M15 46c-2-22 5-33 17-33s19 11 17 33l-6-4V28H21v14z" fill="#f1ebdd"/>`,nessuno:''}[p.h];
  const hair=p.h==='velo'?'':`<path d="M18 ${p.b===2?52:44}c-3-19 3-29 14-29s17 10 14 29l-4-3V27H22v14z" fill="${k}"/>`,beard=p.b?`<path d="M22 37c1 ${p.b===2?26:13} 19 ${p.b===2?26:13} 20 0-4 4-16 4-20 0z" fill="${k}"/>`:'';
  return`<svg viewBox="0 0 64 64" class="por" aria-hidden="true"><rect width="64" height="64" fill="#33463f"/><path d="M0 64V40l14-9 12 11 14-14 24 17v19z" fill="#4c6355"/><path d="M8 64c2-13 11-16 24-16s22 3 24 16z" fill="${p.c}"/><path d="M26 44h12v7c-3 4-9 4-12 0z" fill="${S1}"/>${hair}<ellipse cx="32" cy="33" rx="10" ry="12.5" fill="${S1}"/>${beard}<path d="M27 31h2.6v2H27zM34.400 31h2.600v2h-2.600z" fill="#1c120c"/><path d="M26 28h4.500M33.500 28H38" stroke="${k}" stroke-width="1.500"/><path d="M32 32l-1.300 5h2.200" stroke="#a8704c" stroke-width="1.200" fill="none"/><path d="M29.500 40.500h5" stroke="#8f4c3c" stroke-width="1.500"/>${hat}<rect x="1.500" y="1.500" width="61" height="61" fill="none" stroke="#c79a3d" stroke-width="3"/></svg>`}
// ---- i libri: vedi libri.js
const TV={sel:null};
const tState=k=>TK(k)?'dn':techOk(k)?(canTech(k)?'ok':'wt'):'no';
function treeInfo(){const k=TV.sel;if(k==='_scuola'||!k){const o=sciSrc(),f=v=>v.toFixed(1),sc=SCHOOL();return`<div class="ti1"><span class="tic"><img src="${tImg('b:school')}" alt=""></span><div class="f"><h3>${sc?"The school, root of all knowledge":"You need a school"}</h3><p>${sc?"Masters and pupils produce knowledge points: spend them on the highlighted entries. Upgrading the school, or opening a scriptorium and academy, produces more.":"Knowledge points come from the abacus school. Build it near the houses, connect it to a road and assign workers to it."}</p>${sc?`<small>Schools ${f(o.school)}, scriptorium ${f(o.scriptorium)}, academy ${f(o.academy)} per minute</small>`:reqs('school').length?`<p class="warn">First you need: ${reqs('school').join(', ')}</p>`:''}</div></div>${sc?'':`<div class="act"><button class="pri" data-a="tsc" ${unlocked('school')?'':'disabled'}>Build the school</button></div>`}`}
  const t=TECH[k],st=tState(k),w=st==='dn'?'':buyWhy(k);return`<div class="ti1"><span class="tic" style="--c:${AREE[t.r].c}"><img src="${tImg(t.i)}" alt=""></span><div class="f"><h3>${t.n}</h3><p><b>${t.d}</b></p><small>${t.h}</small>${t.q.length?`<div class="tq">${t.q.map(q=>`<button data-a="tsel" data-k="${q}" class="${TK(q)?'y':''}">${TK(q)?'✓ ':''}${TECH[q].n}</button>`).join('')}</div>`:''}</div></div><div class="act">${st==='dn'?"<b class=\"tdn\">Unlocked</b>":`<button class="pri" data-a="tbuy" data-k="${k}" ${st==='ok'?'':'disabled'}>Unlock, ${t.k} points</button>`}${w?`<small>${w}</small>`:''}</div>`}
const buyWhy=k=>!SCHOOL()?"You need a school.":!techOk(k)?"First unlock the knowledge it depends on.":S.sci<TECH[k].k?"You are short by "+(TECH[k].k-Math.floor(S.sci))+" points"+(S.sciR>0?", about "+Math.ceil((TECH[k].k-S.sci)/S.sciR)+" minutes.":'.'):'';
const treeKey=()=>Object.keys(S.tech).length+'_'+Math.floor(S.sci)+'_'+SCHOOL();
UI.treeClose=function(){this.treeOpen=0;$('sap')?.classList.add('hid')};
UI.court=function(){this.treeClose();const m=$('modal').firstElementChild,y=this.techOpen?m.scrollTop:0,mx=courtMax(),n=S.court.length;
  let h=`<button class="x" data-a="mclose" aria-label="Close">×</button><h2>Court of talents</h2><div class="act"><button data-a="tec" data-v="albero">Back to the library</button></div><p>${mx?`Your court hosts ${n} of ${mx} talents. Every town hall level opens a place.`:"With a level 2 town hall you can call the first talent to court."} Each asks for a fee and pay per minute.</p><div class="cg">${Object.entries(COURT).map(([k,c])=>{const on=PG(k),lk=HL()<c.h?"requires town hall level "+c.h:c.t&&!TK(c.t)?"requires "+TECH[c.t].n:'';return`<div class="ct ${on?'on':''}">${portrait(c)}<div class="f"><b>${c.n}</b><small>${c.o}, ${c.y}</small><p>${c.d}</p>${lk?`<small class="lk1">${lk[0].toUpperCase()+lk.slice(1)}</small>`:`<button data-a="crt" data-k="${k}" class="${on?'':'pri'}" ${!on&&(n>=mx||S.gold<c.g)?'disabled':''}>${on?(this.crq===k?"Are you sure?":"Dismiss"):"Hire, "+c.g+" coins"}</button><small> ${c.u} per minute</small>`}</div></div>`}).join('')}</div>`;
  this.modal(h);$('modal').classList.add('wide');this.techOpen=1;m.scrollTop=y};
UI.tech=function(t){t==='corte'?this.court():this.tree()};
Object.assign(UI.acts,{tec(d){sfx('click');UI.tech(d.v)},tcl(){UI.treeClose();sfx('click')},
 tsc(){UI.treeClose();UI.tab='sap';UI.tabs();UI.cards();UI.setMode('school')},
 crt(d){const c=COURT[d.k];if(PG(d.k)){if(UI.crq!==d.k){UI.crq=d.k;UI.court();setTimeout(()=>{UI.crq=0;if(UI.techOpen)UI.court()},3000);return}UI.crq=0;S.court=S.court.filter(x=>x!==d.k);emit(c.n+" leaves your court.",'')}else{if(S.court.length>=courtMax())return say("the court is full");if(S.gold<c.g)return say("not enough coins");S.gold-=outG('saper',c.g);S.court.push(d.k);emit(c.n+" joins your court!",'goal');sfx('goal')}UI.court()}});
function techTick(){for(const b of document.querySelectorAll('#rail [data-p=sap],#quick [data-p=sap]')){const n=SCHOOL()&&Object.keys(TECH).some(canTech)?Math.floor(S.sci):0;b.classList.toggle('bdg',n>0);if(n)b.dataset.n=n}if(!UI.treeOpen)return;if(TV.key!==treeKey())UI.treeDraw();$('tnum').textContent=Math.floor(S.sci);$('tpr').style.width=(S.sci%1*100).toFixed(0)+'%';$('tsr').textContent=SCHOOL()?(S.sciR||0).toFixed(1)+" per minute":"no active school"}
