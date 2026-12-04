'use strict';
// ====================== ÜLKELER & PARA BİRİMLERİ ======================
// kod:[ad, bayrak, para, sembol, 1 USD karşılığı, yıllık değer kaybı, oynaklık, kurumlar vergisi, gümrük birliği]
const CTRY={
 TR:['Türkiye','🇹🇷','TRY','₺',34,.28,.12,.25,'AB'],US:['ABD','🇺🇸','USD','$',1,0,0,.21,'KAS'],GB:['Birleşik Krallık','🇬🇧','GBP','£',.79,0,.07,.25,''],
 AZ:['Azerbaycan','🇦🇿','AZN','₼',1.7,.01,.03,.20,''],DE:['Almanya','🇩🇪','EUR','€',.92,0,.06,.30,'AB'],RU:['Rusya','🇷🇺','RUB','₽',92,.08,.18,.20,'AEB'],
 NL:['Hollanda','🇳🇱','EUR','€',.92,0,.06,.25,'AB'],FR:['Fransa','🇫🇷','EUR','€',.92,0,.06,.25,'AB'],ES:['İspanya','🇪🇸','EUR','€',.92,0,.06,.25,'AB'],IT:['İtalya','🇮🇹','EUR','€',.92,0,.06,.24,'AB'],
 AT:['Avusturya','🇦🇹','EUR','€',.92,0,.06,.23,'AB'],GR:['Yunanistan','🇬🇷','EUR','€',.92,0,.06,.22,'AB'],BE:['Belçika','🇧🇪','EUR','€',.92,0,.06,.25,'AB'],
 PL:['Polonya','🇵🇱','PLN','zł',4,.02,.08,.19,'AB'],RO:['Romanya','🇷🇴','RON','lei',4.6,.02,.06,.16,'AB'],HU:['Macaristan','🇭🇺','HUF','Ft',360,.04,.1,.09,'AB'],
 RS:['Sırbistan','🇷🇸','RSD','din',108,.01,.06,.15,''],CH:['İsviçre','🇨🇭','CHF','Fr',.88,-.01,.05,.15,''],GE:['Gürcistan','🇬🇪','GEL','₾',2.7,.02,.07,.15,''],
 KZ:['Kazakistan','🇰🇿','KZT','₸',450,.06,.12,.20,'AEB'],EG:['Mısır','🇪🇬','EGP','E£',48,.15,.2,.225,''],NG:['Nijerya','🇳🇬','NGN','₦',1500,.2,.25,.30,''],
 ZA:['Güney Afrika','🇿🇦','ZAR','R',18.5,.04,.12,.27,''],KE:['Kenya','🇰🇪','KES','KSh',130,.04,.1,.30,''],MA:['Fas','🇲🇦','MAD','DH',10,.01,.05,.31,''],
 AE:['BAE','🇦🇪','AED','Dh',3.67,0,0,.09,'KİK'],SA:['Suudi Arabistan','🇸🇦','SAR','SR',3.75,0,0,.20,'KİK'],IR:['İran','🇮🇷','IRR','Rl',42000,.3,.3,.25,''],
 IN:['Hindistan','🇮🇳','INR','₹',83,.03,.05,.25,''],PK:['Pakistan','🇵🇰','PKR','Rs',280,.1,.15,.29,''],SG:['Singapur','🇸🇬','SGD','S$',1.35,0,.04,.17,'ASEAN'],
 CN:['Çin','🇨🇳','CNY','¥',7.2,0,.04,.25,''],HK:['Hong Kong','🇭🇰','HKD','HK$',7.8,0,.01,.165,''],JP:['Japonya','🇯🇵','JPY','¥',150,.02,.1,.30,''],
 KR:['Güney Kore','🇰🇷','KRW','₩',1350,.01,.08,.24,''],TH:['Tayland','🇹🇭','THB','฿',36,.01,.06,.20,'ASEAN'],ID:['Endonezya','🇮🇩','IDR','Rp',15800,.03,.07,.22,'ASEAN'],
 PH:['Filipinler','🇵🇭','PHP','₱',57,.02,.06,.25,'ASEAN'],AU:['Avustralya','🇦🇺','AUD','A$',1.5,0,.08,.30,''],NZ:['Yeni Zelanda','🇳🇿','NZD','NZ$',1.65,0,.08,.28,''],
 CA:['Kanada','🇨🇦','CAD','C$',1.36,0,.05,.26,'KAS'],MX:['Meksika','🇲🇽','MXN','Mex$',17,.03,.1,.30,'KAS'],PA:['Panama','🇵🇦','USD','$',1,0,0,.25,''],
 BR:['Brezilya','🇧🇷','BRL','R$',5,.04,.12,.34,'MERC'],AR:['Arjantin','🇦🇷','ARS','AR$',900,.8,.3,.35,'MERC'],CL:['Şili','🇨🇱','CLP','CL$',900,.02,.08,.27,''],
 PE:['Peru','🇵🇪','PEN','S/',3.7,.01,.05,.30,''],CO:['Kolombiya','🇨🇴','COP','CO$',3900,.04,.09,.35,''],MR:['Mars Kolonisi','🔴','MRK','Ꝟ',.01,0,.2,0,'']
};
const UNIONN={AB:'AB Gümrük Birliği',KAS:'Kuzey Amerika Serbest Ticaret',AEB:'Avrasya Ekonomik Birliği',KİK:'Körfez İşbirliği',ASEAN:'ASEAN',MERC:'Mercosur'};
const CUR={};Object.values(CTRY).forEach(c=>{if(!CUR[c[2]])CUR[c[2]]={s:c[3],b:c[4],dr:c[5],v:c[6]}});
// sektörler → ucuz (c) ve talep gören (d) mallar
const INDC={Tarım:{ic:'🌾',c:[0,1,9,4],d:[7]},Enerji:{ic:'⛽',c:[5],d:[2,8]},Sanayi:{ic:'🏭',c:[2,8],d:[3,5]},Madencilik:{ic:'⛏️',c:[3,2],d:[0]},Teknoloji:{ic:'💻',c:[7],d:[3]},
 Finans:{ic:'🏦',c:[],d:[7,4,9]},Turizm:{ic:'🏖️',c:[],d:[9,4,0]},Liman:{ic:'⚓',c:[6],d:[]},Lojistik:{ic:'📦',c:[],d:[]},Uzay:{ic:'🚀',c:[],d:[0,9,7]}};
// mevcut 67 şehrin ülke, nüfus (milyon), sektör bilgisi
[['TR',15.6,'Sanayi'],['TR',5.8,'Sanayi'],['TR',4.4,'Liman'],['TR',1.9,'Liman'],['DE',1.9,'Liman'],['NL',.65,'Liman'],['GB',9,'Finans'],['IT',1.4,'Sanayi'],['RU',12.6,'Finans'],['EG',21,'Sanayi'],
 ['NG',15,'Liman'],['AE',3.6,'Lojistik'],['IN',21,'Liman'],['SG',5.9,'Lojistik'],['CN',26,'Sanayi'],['JP',37,'Teknoloji'],['AU',5.3,'Finans'],['US',8.3,'Finans'],['US',2.7,'Lojistik'],['US',2.3,'Enerji'],
 ['US',3.9,'Liman'],['BR',12.3,'Sanayi'],['TR',3.2,'Sanayi'],['TR',2.6,'Turizm'],['TR',1.4,'Tarım'],['TR',.8,'Liman'],['TR',2.1,'Sanayi'],['TR',2.3,'Tarım'],['TR',2,'Sanayi'],['TR',2.3,'Tarım'],
 ['TR',.76,'Tarım'],['FR',2.1,'Finans'],['ES',3.3,'Finans'],['ES',1.6,'Liman'],['PL',1.8,'Teknoloji'],['AT',1.9,'Finans'],['GR',3.1,'Liman'],['RO',.3,'Liman'],['IR',9,'Enerji'],['SA',7.6,'Enerji'],
 ['SA',4.7,'Liman'],['PK',16,'Liman'],['IN',32,'Sanayi'],['TH',10.5,'Sanayi'],['HK',7.5,'Finans'],['KR',3.4,'Liman'],['KR',9.7,'Teknoloji'],['ID',10.6,'Sanayi'],['PH',13.5,'Sanayi'],['ZA',5.6,'Madencilik'],
 ['ZA',3.9,'Liman'],['KE',4.4,'Tarım'],['KE',1.2,'Liman'],['MA',3.7,'Sanayi'],['CA',2.8,'Finans'],['CA',1.8,'Sanayi'],['US',.45,'Turizm'],['CA',.66,'Liman'],['MX',9.2,'Sanayi'],['PA',1.5,'Lojistik'],
 ['AR',3,'Tarım'],['CL',6.3,'Madencilik'],['PE',10,'Madencilik'],['CO',7.9,'Tarım'],['AU',2.1,'Madencilik'],['AU',5,'Sanayi'],['NZ',1.7,'Tarım']
].forEach((x,i)=>{const c=CITIES[i];if(c){c.cc=x[0];c.pop=x[1];c.ind=x[2]}});
// yeni şehirler: ad, enlem, boylam, kara, liman, demiryolu, şube fiyatı, bölge, deniz noktası, ülke, nüfus, sektör
[
 ['Seattle',47.6,-122.3,'AM',1,1,2.4e6,'NA','vanc','US',4,'Teknoloji'],['San Francisco',37.8,-122.4,'AM',1,1,3.8e6,'NA','calif','US',4.7,'Teknoloji'],['Dallas',32.8,-96.8,'AM',0,1,2.1e6,'NA','','US',7.6,'Enerji'],
 ['Atlanta',33.7,-84.4,'AM',0,1,1.9e6,'NA','','US',6.1,'Lojistik'],['Boston',42.4,-71.1,'AM',1,1,2.6e6,'NA','usE','US',4.9,'Finans'],['Denver',39.7,-105,'AM',0,1,1.6e6,'NA','','US',2.9,'Enerji'],
 ['Las Vegas',36.2,-115.1,'AM',0,1,1.4e6,'NA','','US',2.3,'Turizm'],['Memphis',35.1,-90,'AM',0,1,1.1e6,'NA','','US',1.3,'Lojistik'],['Savannah',32.1,-81.1,'AM',1,1,1.2e6,'NA','usE','US',.4,'Liman'],
 ['New Orleans',30,-90.1,'AM',1,1,1.3e6,'NA','gom','US',1.3,'Liman'],['Detroit',42.3,-83,'AM',0,1,1.3e6,'NA','','US',4.3,'Sanayi'],['Phoenix',33.4,-112,'AM',0,1,1.5e6,'NA','','US',5,'Teknoloji'],
 ['Manchester',53.5,-2.2,'EA',0,1,1.1e6,'EU','','GB',2.8,'Sanayi'],['Birmingham',52.5,-1.9,'EA',0,1,1e6,'EU','','GB',2.9,'Sanayi'],['Liverpool',53.4,-3,'EA',1,1,900e3,'EU','irish','GB',.9,'Liman'],
 ['Glasgow',55.9,-4.3,'EA',1,1,800e3,'EU','irish','GB',1.7,'Sanayi'],['Edinburgh',55.95,-3.2,'EA',1,1,900e3,'EU','nsea','GB',.9,'Finans'],['Southampton',50.9,-1.4,'EA',1,1,850e3,'EU','engch','GB',.9,'Liman'],
 ['Felixstowe',51.96,1.35,'EA',1,1,800e3,'EU','nsea','GB',.03,'Liman'],['Bristol',51.45,-2.6,'EA',1,1,850e3,'EU','irish','GB',.7,'Teknoloji'],
 ['Bakü',40.4,49.87,'EA',1,1,600e3,'ME','casp','AZ',2.3,'Enerji'],['Gence',40.7,46.36,'EA',0,1,200e3,'ME','','AZ',.33,'Tarım'],['Sumgayıt',40.6,49.6,'EA',0,1,220e3,'ME','','AZ',.35,'Sanayi'],
 ['Nahçıvan',39.2,45.4,'EA',0,1,150e3,'ME','','AZ',.09,'Tarım'],['Lenkeran',38.75,48.85,'EA',1,1,150e3,'ME','casp','AZ',.22,'Tarım'],['Şeki',41.2,47.2,'EA',0,0,120e3,'ME','','AZ',.07,'Turizm'],
 ['Alat Limanı',39.95,49.4,'EA',1,1,300e3,'ME','casp','AZ',.01,'Liman'],
 ['Berlin',52.5,13.4,'EA',0,1,1.3e6,'EU','','DE',3.7,'Teknoloji'],['Münih',48.1,11.6,'EA',0,1,1.4e6,'EU','','DE',1.5,'Sanayi'],['Frankfurt',50.1,8.7,'EA',0,1,1.3e6,'EU','','DE',.75,'Finans'],
 ['Köln',50.9,6.96,'EA',0,1,1e6,'EU','','DE',1.1,'Sanayi'],['Stuttgart',48.8,9.2,'EA',0,1,1.1e6,'EU','','DE',.63,'Sanayi'],['Düsseldorf',51.2,6.8,'EA',0,1,1.1e6,'EU','','DE',.62,'Finans'],
 ['Bremen',53.1,8.8,'EA',1,1,800e3,'EU','nsea','DE',.57,'Liman'],['Leipzig',51.3,12.4,'EA',0,1,700e3,'EU','','DE',.6,'Lojistik'],['Duisburg',51.4,6.76,'EA',0,1,750e3,'EU','','DE',.5,'Lojistik'],
 ['Nürnberg',49.45,11.08,'EA',0,1,800e3,'EU','','DE',.52,'Sanayi'],['Hannover',52.37,9.73,'EA',0,1,800e3,'EU','','DE',.54,'Sanayi'],
 ['St. Petersburg',59.9,30.3,'EA',1,1,900e3,'EU','balt','RU',5.4,'Liman'],['Novorossiysk',44.7,37.8,'EA',1,1,500e3,'EU','blk','RU',.34,'Liman'],['Kazan',55.8,49.1,'EA',0,1,500e3,'EU','','RU',1.3,'Sanayi'],
 ['Yekaterinburg',56.8,60.6,'EA',0,1,500e3,'EU','','RU',1.5,'Sanayi'],['Novosibirsk',55,82.9,'EA',0,1,500e3,'AS','','RU',1.6,'Sanayi'],['Vladivostok',43.1,131.9,'EA',1,1,700e3,'AS','jpS','RU',.6,'Liman'],
 ['Astrahan',46.35,48.04,'EA',1,1,300e3,'EU','casp','RU',.5,'Liman'],['Murmansk',68.97,33.08,'EA',1,1,350e3,'EU','nord1','RU',.27,'Liman'],['Soçi',43.6,39.7,'EA',1,1,600e3,'EU','blk','RU',.4,'Turizm'],
 ['Tiflis',41.7,44.8,'EA',0,1,300e3,'ME','','GE',1.2,'Lojistik'],['Batum',41.64,41.64,'EA',1,1,250e3,'ME','blk','GE',.17,'Liman'],
 ['Aktau',43.65,51.2,'EA',1,1,250e3,'AS','casp','KZ',.26,'Liman'],['Almatı',43.24,76.9,'EA',0,1,500e3,'AS','','KZ',2,'Finans'],['Astana',51.17,71.43,'EA',0,1,450e3,'AS','','KZ',1.3,'Finans'],
 ['Kayseri',38.7,35.5,'EA',0,1,90e3,'TR','','TR',1.4,'Sanayi'],['Diyarbakır',37.9,40.2,'EA',0,1,70e3,'TR','','TR',1.8,'Tarım'],['Eskişehir',39.8,30.5,'EA',0,1,85e3,'TR','','TR',.9,'Sanayi'],
 ['Tekirdağ',41,27.5,'EA',1,1,110e3,'TR','mar','TR',.6,'Liman'],['Kars',40.6,43.1,'EA',0,1,60e3,'TR','','TR',.1,'Tarım'],['İskenderun',36.6,36.2,'EA',1,1,120e3,'TR','medE','TR',.25,'Liman'],
 ['Basel',47.56,7.59,'EA',0,1,900e3,'EU','','CH',.18,'Lojistik'],['Budapeşte',47.5,19.04,'EA',0,1,600e3,'EU','','HU',1.75,'Sanayi'],['Belgrad',44.8,20.46,'EA',0,1,400e3,'EU','','RS',1.4,'Sanayi'],
 ['Gdańsk',54.35,18.65,'EA',1,1,500e3,'EU','balt','PL',.47,'Liman'],['Lyon',45.76,4.84,'EA',0,1,800e3,'EU','','FR',1.4,'Sanayi'],['Marsilya',43.3,5.37,'EA',1,1,900e3,'EU','medW','FR',.87,'Liman'],
 ['Valensiya',39.47,-.38,'EA',1,1,700e3,'EU','medW','ES',.8,'Liman'],['Cenova',44.4,8.93,'EA',1,1,800e3,'EU','medW','IT',.58,'Liman'],['Anvers',51.22,4.4,'EA',1,1,900e3,'EU','nsea','BE',.53,'Liman'],
 ['Mars Kolonisi',-58,-150,'MARS',0,0,500e6,'OC','','MR',.01,'Uzay']
].forEach(c=>CITIES.push({i:CITIES.length,n:c[0],lat:c[1],lon:c[2],land:c[3],port:!!c[4],rail:!!c[5],cost:c[6],reg:c[7],wp:c[8],cc:c[9],pop:c[10],ind:c[11]}));
N=CITIES.length;
const MARS=CITIES.find(c=>c.land==='MARS').i,BASE_N=N;
const RIVERS={Ren:['Rotterdam','Duisburg','Düsseldorf','Köln','Basel'],Tuna:['Viyana','Budapeşte','Belgrad','Köstence'],Volga:['Moskova','Kazan','Astrahan']};
const cityIdx=n=>CITIES.findIndex(c=>c.n===n);
const RIVI={};for(const r in RIVERS)RIVI[r]=RIVERS[r].map(cityIdx);
// yeni deniz noktaları
Object.assign(WP,{balt:[57,19],irish:[53.5,-5],casp:[42,50.5],nord1:[72,35]});
WE.push(['nsea','balt'],['irish','engch'],['irish','natl'],['nord1','nsea']);
// yeni araç kategorileri
Object.assign(CATS,{
 van:{n:'Kurye & Van',ic:'🛵',city:1,hrs:10,rate:.12,load:.05,deliv:1,crew:1,crewDay:80,fp:1.2,wear:2000,lvl:1,dist:1.25,cap:[.2,1,1.5,2.5,3.5,5],spd:[60,90,100,110,110,100],fuel:[.03,.08,.1,.12,.14,.16],price:[3e3,25e3,35e3,45e3,55e3,70e3],crewN:'kurye'},
 barge:{n:'Nehir gemisi',ic:'🛳️',river:1,hrs:20,rate:.05,load:.5,deliv:5,crew:4,crewDay:600,fp:.8,wear:5000,lvl:3,dist:1.3,cap:[1000,1500,2000,3000,4000,6000],spd:[15,17,18,18,20,20],fuel:[3,4,5,6,8,10],price:[1.5e6,2.4e6,3.2e6,4.5e6,6e6,8.5e6],crewN:'gemici'},
 airship:{n:'Kargo zeplini',ic:'🎈',hrs:20,rate:1.2,load:.2,deliv:10,crew:5,crewDay:2000,fp:.9,wear:6000,lvl:7,dist:1.05,cap:[20,40,60,100,150,250],spd:[110,120,130,140,150,150],fuel:[.5,.8,1,1.5,2,3],price:[8e6,15e6,25e6,40e6,60e6,90e6],range:[3000,4000,5000,6000,8000,10000],crewN:'zeplin ekibi'},
 rocket:{n:'Uzay aracı',ic:'🚀',space:1,hrs:24,rate:20,load:2,deliv:30,crew:6,crewDay:20000,fp:2,wear:1500,lvl:12,dist:1,cap:[8,14,22,34,50,80],spd:[100,110,120,130,140,150],fuel:[5,8,12,18,25,40],price:[150e6,280e6,480e6,750e6,1.15e9,1.8e9],crewN:'astronot'}});
CARGO_CATS.push('barge');
CREWT.van='Kurye';CREWT.barge='Kaptan';CREWT.airship='Pilot';CREWT.rocket='Astronot';
// yeni markalar (özgün isimler)
const BASE_B=BRANDS.length;
BRANDS.push(
 ['Mercedis Van','van','Almanya',1.1,.92,['Sprinta Kurye','Vita Kompakt','Vita Uzun','Sprinta 314','Sprinta 516','eSprinta'],'#9aa4ab'],
 ['Fort Ticari','van','Türkiye',.95,.88,['Kurier Mini','Transet Kurier','Transet Custom','Transet 350','Transet Jumbo','E-Transet'],'#18397a'],
 ['Yamaho Moto','van','Japonya',.9,.9,['Kurye 125','Kurye 150','NMaks 155','Trisiti Kargo','e-Kurye','Kargo ATV'],'#d62d2d'],
 ['Dronex','van','Çin',1.2,.9,['Mini Drone','Paket Drone','Ağır Drone','Hibrit Drone','Filo Drone','Kargo VTOL'],'#22d3ee','drone'],
 ['Ren-Tuna Tersanesi','barge','Almanya',1,.9,['Motorschiff 1000','Motorschiff 1500','Ren Tankeri','Konteyner Barj','İtme Konvoy 4','İtme Konvoy 6'],'#3b82f6'],
 ['Volqa Tersanesi','barge','Rusya',.85,.84,['Volqa-Don 1000','Volqa-Don 1500','Neva Tanker','Omka Barj','Sibirya Konvoy','Volqa Maks'],'#ef4444'],
 ['Zeplintek','airship','Almanya',1,.86,['ZT-20','ZT-40','ZT-60 Kargo','ZT-100 Ağır','ZT-150 Lift','ZT-250 Titan'],'#a855f7','airship'],
 ['Skayliner','airship','İngiltere',1.05,.88,['Ayrlander 10','Ayrlander 20','Ayrlander 50','Sky-100','Sky-150','Sky-250'],'#f97316','airship'],
 ['SpaceY','rocket','ABD',1.1,.85,['Falkon 1','Falkon 9','Falkon Ağır','Dragan Kargo','Starşip','Starşip XL'],'#e5e7eb','space'],
 ['Blue Orijin','rocket','ABD',1,.83,['Yeni Şepard','Yeni Glen','Mavi Ay','Glen XL','Orijin Kargo','Orijin Titan'],'#2563eb','space']);
function addModels(bi){const b=BRANDS[bi],c=CATS[b[1]],q=b[3],ev=b[7]==='ev';b[5].forEach((n,i)=>{const cp=c.cap[i]*(0.96+(q-.85)*.3);
 M.push({id:M.length,bi,brand:b[0],cat:b[1],name:n,tier:i,q,rel:b[4],col:b[6],tech:b[7]||'',cap:cp>=10?Math.round(cp):Math.round(cp*10)/10,
  spd:Math.round(c.spd[i]*(0.97+(q-.85)*.15)),fuel:ev?[.9,1,1.1,1.15,1.2,1.25][i]:+(c.fuel[i]*(1.08-(q-.85)*.3)).toFixed(2),fp:ev?.18:0,price:Math.round(c.price[i]*q/1000)*1000,
  range:c.range?Math.round(c.range[i]*(0.95+(q-.85)*.3)/100)*100:0,crewDay:Math.round(c.crewDay*(0.6+0.15*i))})})}
for(let bi=BASE_B;bi<BRANDS.length;bi++)addModels(bi);
const BASE_M=M.length;
TECH.push(
 {id:'proto',n:'Prototip araç geliştirme',ic:'🧪',d:'Kendi araç modelini tasarlamanı sağlar',c:8e6,t:12,l:6,r:['pred']},
 {id:'airship',n:'Hibrit zeplin teknolojisi',ic:'🎈',d:'Kargo zeplinlerini açar',c:15e6,t:15,l:7,r:['route']},
 {id:'nsr',n:'Buz sınıfı gövde',ic:'🧊',d:'Gemiler Kuzey Deniz Rotasını kışın da kullanır',c:40e6,t:15,l:8,r:['lng']},
 {id:'hyper',n:'Hiperloop',ic:'🚄',d:'Hiperloop hattı mega projesini açar',c:200e6,t:30,l:10,r:['route','h2']},
 {id:'space',n:'Uzay lojistiği',ic:'🚀',d:'Uzay araçlarını ve uzay limanını açar',c:500e6,t:40,l:12,r:['airship','ai']});
// yeni ekipmanlar ve yükler
Object.assign(EQ,{lowbed:['Lowbed (Ağır yük)',.07,'🏗️'],live:['Hayvan taşıma',.05,'🐄'],armor:['Zırhlı',.12,'🛡️'],carrier:['Araç taşıyıcı',.06,'🚗']});
CARGO.push(['Ağır yük (türbin/trafo)',2.2,'lowbed'],['Canlı hayvan',1.5,'live'],['Değerli yük',2.5,'armor'],['Otomobil',1.3,'carrier']);
// ofis binası seviyeleri ve 20 özellik
const BLV=['Küçük ofis','Büro katı','İki katlı ofis','Ofis binası','Plaza','İş merkezi','Bölge müdürlüğü','Kule','Gökdelen','Merkez kule'];
const BMOD=[
 ['rec','Resepsiyon','🛎️',1,.05,'Bu şehirden sözleşmeler +%5 ödeme'],['sales','Satış masası','💼',1,.06,'Bu şehirden +1 teklif/gün'],['park','Otopark & garaj','🅿️',1,.05,'Bu şehirde bakım -%25'],
 ['meet','Toplantı salonu','🤝',2,.08,'İhalelerde teklifin %3 daha güçlü'],['call','Çağrı merkezi','☎️',2,.08,'VIP teklif şansı artar'],['cafe','Kafeterya','☕',2,.05,'Çalışan mutluluğu +2'],
 ['ops','Operasyon kontrol merkezi','🖥️',3,.15,'Bu şehirden kalkan seferler +%3 hızlı'],['it','Bilgi işlem odası','🧑‍💻',3,.12,'Siber saldırılardan etkilenmezsin'],['acad','Eğitim akademisi','🎓',3,.15,'Ekip deneyimi +%50'],
 ['charge','Şarj istasyonu','🔌',3,.1,'Bu şehirden elektrikli araç enerjisi -%40'],['gym','Spor salonu','🏋️',4,.1,'Mutluluk +3, yorgunluk daha hızlı geçer'],['kids','Kreş','🧸',4,.1,'Mutluluk +3, sendikalaşma azalır'],
 ['solar','Güneş panelleri','☀️',4,.12,'Bina gideri -%30, karbon kredisi kazandırır'],['law','Hukuk departmanı','⚖️',5,.2,'Cezalar ve denetimler -%50'],['sec','Güvenlik birimi','🛡️',5,.2,'Hırsızlık, korsan ve kaçakçılık baskını -%30'],
 ['mkt','Pazarlama departmanı','📣',5,.2,'Kampanyalar %20 ucuz'],['data','Veri merkezi','🗄️',6,.3,'Tüm ödemeler +%2'],['xdock','Aktarma merkezi','🔀',6,.3,'Bu şehirden aktarmalı işler +%15'],
 ['heli','Helikopter pisti','🚁',8,.5,'İtibar +3, VIP müşteriler artar'],['pent','Yönetici çatı katı','🌇',9,.8,'CEO deneyimi +%50, itibar +5']];
// mega projeler
const MEGA=[
 ['road','Paralı otoyol/köprü (Yap-İşlet-Devret)','🌉',80e6,'İki şubeyi bağlayan geçiş ücretli yol; günlük gişe geliri ve bu şehirler arası kara seferleri %15 kısa',5,''],
 ['hyper','Hiperloop hattı','🚄',600e6,'İki şube arası ultra hızlı kargo hattı; yüksek günlük gelir',10,'hyper'],
 ['space','Uzay limanı','🛰️',900e6,'Uydu fırlatma gelirleri ve Mars kolonisine uzay seferleri',12,'space'],
 ['fuel','Akaryakıt istasyonu zinciri','⛽',20e6,'Her istasyon yakıt maliyetini %2 düşürür (en fazla %20) ve satış geliri getirir',3,''],
 ['charge','Şarj istasyonu ağı','🔌',15e6,'Elektrikli araç enerji maliyeti %50 düşer, halktan şarj geliri',4,'ev'],
 ['shop','Tamirhane zinciri','🔧',10e6,'Bakım maliyeti -%30 ve dış müşterilerden servis geliri',3,''],
 ['factory','Araç fabrikası (kendi markan)','🏭',300e6,'Tasarladığın modelleri piyasaya satar; kendi filon %30 ucuza alır',9,'proto'],
 ['museum','Lojistik müzesi','🏛️',25e6,'İtibar +5, bilet geliri',4,''],
 ['academy','Şoför akademisi','🎓',12e6,'Ekiplerini parayla eğit, iş başvuruları daha yetenekli olur',3,'']];
const FACT=[['Makine fabrikası','⚙️',[[2,2],[3,.2]],[8,1.2]],['Elektronik montaj','💻',[[3,.3]],[7,.25]],['Gıda işleme','🫒',[[0,3]],[9,.6]],['Rafineri','🛢️',[[5,4]],[2,.5]]];
const TRAITS={night:['Gece kuşu','🌙','Gece seferlerinde +%8 hız'],care:['Dikkatli','🧐','Kaza riski -%35'],fast:['Hızlı','⚡','+%5 hız, +%20 kaza riski'],eco:['Tutumlu','🍃','Yakıt -%6'],tough:['Dayanıklı','💪','Yorgunluk -%30'],social:['Sosyal','😊','Mutluluk +1']};
const CEOSK={neg:['Müzakere','🗣️','Sözleşme ödemeleri +%2/puan'],lead:['Liderlik','👑','Mutluluk +2/puan'],vis:['Vizyon','🔭','Ar-Ge süresi -%5/puan'],log:['Lojistik uzmanlığı','🧭','Sefer hızı +%1/puan'],fin:['Finans','💹','Faiz ve vergi -%3/puan']};
const CULT={bal:['Dengeli','⚖️','Ek etki yok'],eff:['Verimlilik odaklı','⚙️','Hız +%5, mutluluk -10'],happy:['Mutluluk odaklı','😊','Mutluluk +10, hız -%3']};
const HOLI=[[0,10,'Yeni yıl durgunluğu','🎆',.85],[80,90,'Ramazan Bayramı','🌙',1.2],[150,160,'Kurban Bayramı','🐑',1.2],[180,240,'Yaz turizm sezonu','🏖️',1.1],[320,330,'Efsane Cuma / Black Friday','🛍️',1.35],[340,360,'Yılbaşı kargo yoğunluğu','🎄',1.3]];
const BOARD=[
 ['Yönetim kurulu daha agresif büyüme istiyor.',[['Büyümeye yatırım (2 yeni teklif/gün, 30 gün)',()=>{S.bst=S.day+30}],['Temkinli ol (kredi faizi -%10, 60 gün)',()=>{S.cautious=S.day+60}]]],
 ['Hissedarlar temettü artışı talep ediyor.',[['Prim dağıt (nakit -%2, itibar +3)',()=>{S.cash*=.98;S.rep=cl(S.rep+3,0,100)}],['Reddet (itibar -2)',()=>{S.rep=cl(S.rep-2,0,100)}]]],
 ['Kurul yeşil dönüşüm planı öneriyor.',[['Onayla (karbon kredisi +500)',()=>{S.ccred+=500}],['Ertele',()=>{}]]],
 ['Bir yönetici rakibe geçmekle tehdit ediyor.',[['Zam ver (aylık maaş +%10)',()=>{S.mgrPay=(S.mgrPay||1)*1.1}],['Gitmesine izin ver (mutluluk -5)',()=>{S.mood=cl(S.mood-5,0,100)}]]]];
const STORY=[
 ['Bir şoförün müşteriden pahalı bir hediye aldığı ortaya çıktı.',[['Uyar (mutluluk -2)',()=>{S.mood=cl(S.mood-2,0,100)}],['İşten çıkar (itibar +2, mutluluk -5)',()=>{S.rep=cl(S.rep+2,0,100);S.mood=cl(S.mood-5,0,100)}]]],
 ['Bir gazeteci filondaki emisyonlarla ilgili haber hazırlıyor.',[['Röportaj ver (itibar +3)',()=>{S.rep=cl(S.rep+3,0,100)}],['Sessiz kal (itibar -3)',()=>{S.rep=cl(S.rep-3,0,100)}]]],
 ['Çalışanlar ofise ücretsiz kahve istiyor.',[['Kabul (-20 B $, mutluluk +4)',()=>{spend(20e3);S.mood=cl(S.mood+4,0,100)}],['Reddet (mutluluk -2)',()=>{S.mood=cl(S.mood-2,0,100)}]]],
 ['Yerel bir futbol kulübü forma sponsoru arıyor.',[['Sponsor ol (-150 B $, itibar +4)',()=>{spend(150e3);S.rep=cl(S.rep+4,0,100)}],['Geç',()=>{}]]],
 ['Bir müşteri gizli bir indirim talep ediyor.',[['İndirim ver (müşteriler +5 sadakat)',()=>{S.cl=S.cl.map(x=>cl(x+5,0,100))}],['Reddet',()=>{}]]],
 ['Depoda küçük bir yangın çıktı!',[['Hemen müdahale et (-50 B $)',()=>{spend(50e3)}],['Sigortaya bırak (itibar -2)',()=>{S.rep=cl(S.rep-2,0,100)}]]]];
const CEON=['Deniz','Ece','Mert','Selin','Kaan','Elif','Bora','Defne'];
