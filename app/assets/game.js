'use strict';
// ====================== VERİ ======================
const CATS={
 truck:{n:'Kamyon',ic:'🚛',hrs:10,rate:0.12,load:0.15,deliv:1,crew:2,crewDay:160,fp:1.2,wear:2500,lvl:1,dist:1.25,
  cap:[18,22,26,30,36,44],spd:[80,85,85,90,90,85],fuel:[.28,.30,.32,.34,.38,.44],price:[85e3,105e3,125e3,150e3,185e3,230e3],crewN:'şoför'},
 train:{n:'Tren',ic:'🚆',hrs:20,rate:0.07,load:0.4,deliv:3,crew:2,crewDay:420,fp:1.2,wear:6000,lvl:3,dist:1.3,
  cap:[800,1200,1600,2200,3000,4000],spd:[80,90,100,100,110,120],fuel:[8,10,12,14,17,20],price:[3.5e6,4.8e6,6.2e6,8e6,10.5e6,14e6],crewN:'makinist'},
 ship:{n:'Gemi',ic:'🚢',hrs:24,rate:0.04,load:1.0,deliv:10,crew:22,crewDay:4000,fp:0.7,wear:4000,lvl:5,dist:1,
  cap:[8e3,2e4,4e4,7e4,1.1e5,1.6e5],spd:[26,30,32,34,36,38],fuel:[25,45,70,100,140,190],price:[18e6,40e6,80e6,140e6,240e6,360e6],crewN:'mürettebat'},
 plane:{n:'Uçak',ic:'✈️',hrs:14,rate:3.0,load:0.15,deliv:5,crew:4,crewDay:3500,fp:0.9,wear:8000,lvl:7,dist:1.05,
  cap:[12,20,40,65,105,130],spd:[650,780,820,850,900,880],fuel:[2.2,3,4.5,6.5,9.5,11.5],price:[15e6,30e6,60e6,110e6,280e6,360e6],range:[3000,4500,6500,8000,9000,8200],crewN:'pilot/ekip'}
};

Object.assign(CATS,{
 bus:{n:'Otobüs',ic:'🚌',pax:1,hrs:12,fare:.06,load:.1,deliv:1,crew:1,crewDay:120,fp:1.2,wear:3000,lvl:2,dist:1.25,cap:[30,40,46,50,54,80],spd:[90,95,95,100,100,95],fuel:[.2,.25,.28,.3,.32,.4],price:[120e3,220e3,280e3,320e3,380e3,520e3],crewN:'şoför'},
 ferry:{n:'Feribot',ic:'⛴️',pax:1,sea:1,hrs:20,fare:.2,load:.3,deliv:7,crew:12,crewDay:2500,fp:.7,wear:4000,lvl:4,dist:1,maxd:3000,cap:[400,700,900,1200,1800,2500],spd:[60,65,60,50,45,42],fuel:[30,45,55,80,110,140],price:[12e6,20e6,30e6,45e6,70e6,95e6],crewN:'denizci'},
 pax:{n:'Yolcu uçağı',ic:'🛫',pax:1,hrs:16,fare:.2,load:.12,deliv:5,crew:8,crewDay:5000,fp:.9,wear:8000,lvl:6,dist:1.05,cap:[130,170,200,290,350,410],spd:[830,840,840,900,905,905],fuel:[2.6,3,3.3,5.5,7,8.5],price:[50e6,60e6,70e6,150e6,250e6,330e6],range:[6000,6300,7400,13500,13900,13500],crewN:'pilot/kabin'}});
CATS.ship.sea=1;
const CARGO_CATS=['truck','train','ship','plane'];
// [marka, kategori, ülke, fiyat/kalite, güvenilirlik, modeller, renk, gereken teknoloji]
const BRANDS=[
 ['Valvo','truck','İsveç',1.08,.92,['FK 280','FE 355','FN 420','FNX 460','FJ 500','FJ16 750'],'#2f6fb3'],
 ['Scanta','truck','İsveç',1.10,.93,['P 285','G 415','R 455','S 505','R 585 V8','S 775 V8'],'#c8202f'],
 ['Mercedis','truck','Almanya',1.12,.91,['Ateqo 1530','Axar 1840','Aroks 2045','Aktros L 1845','Aktros F 1851','Aktros L 2563'],'#9aa4ab'],
 ['MAK','truck','Almanya',1.02,.88,['TQL 12.250','TQM 18.320','TQS 18.440','TQX 18.510','TQX 18.640','TQX 41.680'],'#e2e6e8'],
 ['DAV','truck','Hollanda',1.00,.89,['LV 290','CV 410','CV 480','XV 480','XQ 530','XQ+ 530'],'#1d4f91'],
 ['Iveko','truck','İtalya',.94,.84,['Eurokargo 160','Trakkar 410','S-Wey 460','S-Wey 490','S-Wey 530','X-Wey 570'],'#1b75bc'],
 ['Renoult Trucks','truck','Fransa',.96,.85,['D Wido 320','C 435','T 445','T 485','T Haigh 520','K 525'],'#f2c230'],
 ['Fort Trucks','truck','Türkiye',.88,.86,['Kargo 1833','Kargo 1846','Kargo 3542','F-Lina 1848','F-Maks 500','F-Maks L'],'#18397a'],
 ['Siemans Mobility','train','Almanya',1.10,.94,['Smartran','Vektron DC','Vektron AC','Vektron MS','Eurosprinta ES64','Vektron Dual'],'#00a0a8'],
 ['Alstam','train','Fransa',1.04,.90,['Prima M5','Trakx AC3','Trakx F140','Prima H5','Prima III','Prima T9'],'#d6252c'],
 ['Stadter','train','İsviçre',1.06,.92,['EuroLite','Euro4002','EuroDuo','Euro9001','Class 98','SALI KZ9A'],'#e8e8e8'],
 ['CRRK','train','Çin',.86,.84,['HXD3K','HXD2K','HXD1K','HXD1E','HXN6','Shenhuo 12-dingil'],'#2b8a3e'],
 ['Hyunday Heavy Ind.','ship','G. Kore',1.02,.91,['Feeder 1.000 TEU','Handymax 50K','Panamax 4.500 TEU','Post-Panamax 8.000 TEU','Neo-Panamax 14.000 TEU','ULCV 24.000 TEU'],'#1f5fae'],
 ['Samsong Heavy Ind.','ship','G. Kore',1.05,.92,['Feeder 1.200 TEU','Supramax 58K','Aframax Tanker','Capesize 180K','Neo-Panamax 15.000 TEU','Megamax 23.000 TEU'],'#1428a0'],
 ['Hanwa Ocean','ship','G. Kore',1.00,.89,['Multipurpose 12K','Handysize 38K','Panamax Bulk 82K','Suezmax Tanker','VLCC 300K','ULCV 24.000 TEU'],'#f37321'],
 ['Damon Shipyards','ship','Hollanda',.92,.87,['Kombi Freighter 3850','Container Feeder 800','Bulk 35K','Multicargo 14K','Container 5.000 TEU','Coaster XL'],'#e4002b'],
 ['Boeling','plane','ABD',1.08,.92,['738-800F','758-200F','768-300F','778-200F','748-400F','748-8F'],'#1d428a'],
 ['Airbas','plane','Avrupa',1.06,.92,['A322F','A323F','A301-600F','A331-200F','A351F','A381F'],'#00205b'],
 ['Embrair','plane','Brezilya',.95,.90,['E176F','E191F','E196F','C-391 Milenyum','E196-E2F','KC-391 Ağır'],'#0067b1'],
 ['Antanov','plane','Ukrayna',.85,.82,['An-27','An-33','An-75','An-13','An-125 Ruslana','An-226 Mrija'],'#ffd500'],
 ['E-Seri Elektrikli','truck','Çeşitli',1.25,.93,['Valvo FK Elektrik','Renoult E-Tek D','DAV XD Elektrik','MAK eTQX','Mercedis eAktros 600','Tesra Semi'],'#22c55e','ev'],

 ['Mercedis Otobüs','bus','Almanya',1.1,.92,['Sprinta City 75','Intoura','Turismo 15','Turismo 16','Travega 16','Travega 17 SHD'],'#9aa4ab'],
 ['Temza','bus','Türkiye',.92,.87,['Prestiş','MD9K','HD12K','HD13K','Maratan 12','Maratan 13'],'#d62d2d'],
 ['Setro','bus','Almanya',1.08,.91,['S 512 HD','S 516 HD','S 518 HD','S 519 HD','S 532 DT','S 432 DT'],'#c9a227'],
 ['Austral','ferry','Avustralya',1.04,.9,['Oto Express 50','Oto Express 72','Hibrit 82','Oto Express 109','Trimaran 103','Oto Express 118'],'#0d6efd'],
 ['Fincantiero','ferry','İtalya',1.06,.91,['Ro-Pax 1000','Ro-Pax 1500','Ro-Pax 2000','Ro-Pax 2500','Cruise Ferry 3000','Mega Ro-Pax 3500'],'#003a70'],
 ['Boeling Yolcu','pax','ABD',1.07,.92,['738 Maks 8','738 Maks 10','788-8','788-9','778-300ER','778-9'],'#1d428a'],
 ['Airbas Yolcu','pax','Avrupa',1.05,.92,['A221-300','A322neo','A323neo','A331-900','A351-900','A351-1000'],'#00205b']
];
const M=[];BRANDS.forEach((b,bi)=>b[5].forEach((n,i)=>{const c=CATS[b[1]],q=b[3],ev=b[7]==='ev';
 M.push({id:M.length,bi,brand:b[0],cat:b[1],name:n,tier:i,q,rel:b[4],col:b[6],tech:b[7]||'',cap:Math.round(c.cap[i]*(0.96+(q-.85)*.3)),
  spd:Math.round(c.spd[i]*(0.97+(q-.85)*.15)),fuel:ev?[.9,1,1.1,1.15,1.2,1.25][i]:+(c.fuel[i]*(1.08-(q-.85)*.3)).toFixed(2),fp:ev?.18:0,price:Math.round(c.price[i]*q/1000)*1000,
  range:c.range?Math.round(c.range[i]*(0.95+(q-.85)*.3)/100)*100:0,crewDay:Math.round(c.crewDay*(0.6+0.15*i))})}));
const REG={TR:['Türkiye','TRY',.25],EU:['Avrupa','EUR',.24],ME:['Orta Doğu','AED',.09],AS:['Asya','CNY',.25],AF:['Afrika','ZAR',.27],NA:['K. Amerika','USD',.21],SA:['G. Amerika','BRL',.34],OC:['Okyanusya','AUD',.30]};
// ad, enlem, boylam, kara, liman, demiryolu, şube fiyatı, bölge, deniz noktası
const CITIES=[
 ['İstanbul',41,29,'EA',1,1,0,'TR','mar'],['Ankara',39.9,32.8,'EA',0,1,120e3,'TR'],['İzmir',38.4,27.1,'EA',1,1,150e3,'TR','aeg'],['Mersin',36.8,34.6,'EA',1,1,140e3,'TR','medE'],
 ['Hamburg',53.5,10,'EA',1,1,900e3,'EU','nsea'],['Rotterdam',51.9,4.5,'EA',1,1,950e3,'EU','nsea'],['Londra',51.5,-0.1,'EA',1,1,1.4e6,'EU','engch'],['Milano',45.5,9.2,'EA',0,1,700e3,'EU'],
 ['Moskova',55.8,37.6,'EA',0,1,800e3,'EU'],['Kahire',30,31.2,'EA',1,1,400e3,'AF','suezN'],['Lagos',6.5,3.4,'EA',1,0,450e3,'AF','gulfG'],['Dubai',25.2,55.3,'EA',1,0,1.6e6,'ME','horm'],
 ['Mumbai',19,72.8,'EA',1,1,1.1e6,'AS','arab'],['Singapur',1.3,103.8,'EA',1,1,2.4e6,'AS','sing'],['Şanghay',31.2,121.5,'EA',1,1,2.6e6,'AS','ecs'],['Tokyo',35.7,139.7,'JP',1,1,3.2e6,'AS','jpS'],
 ['Sidney',-33.9,151.2,'AU',1,1,2.2e6,'OC','aussE'],['New York',40.7,-74,'AM',1,1,4e6,'NA','usE'],['Chicago',41.9,-87.6,'AM',0,1,2.5e6,'NA'],['Houston',29.8,-95.4,'AM',1,1,2.2e6,'NA','gom'],
 ['Los Angeles',34,-118,'AM',1,1,3.6e6,'NA','calif'],['São Paulo',-23.5,-46.6,'AM',1,0,1.8e6,'SA','santos'],
 ['Bursa',40.2,29.1,'EA',1,1,160e3,'TR','mar'],['Antalya',36.9,30.7,'EA',1,0,180e3,'TR','medE'],['Samsun',41.3,36.3,'EA',1,1,110e3,'TR','blk'],['Trabzon',41,39.7,'EA',1,0,100e3,'TR','blk'],
 ['Gaziantep',37.1,37.4,'EA',0,1,110e3,'TR'],['Konya',37.9,32.5,'EA',0,1,90e3,'TR'],['Kocaeli',40.8,29.9,'EA',1,1,170e3,'TR','mar'],['Adana',37,35.3,'EA',0,1,120e3,'TR'],['Erzurum',39.9,41.3,'EA',0,1,80e3,'TR'],
 ['Paris',48.9,2.35,'EA',0,1,1.3e6,'EU'],['Madrid',40.4,-3.7,'EA',0,1,900e3,'EU'],['Barselona',41.4,2.2,'EA',1,1,1e6,'EU','medW'],['Varşova',52.2,21,'EA',0,1,600e3,'EU'],['Viyana',48.2,16.4,'EA',0,1,800e3,'EU'],
 ['Atina',37.9,23.7,'EA',1,1,500e3,'EU','aeg'],['Köstence',44.2,28.6,'EA',1,1,350e3,'EU','blk'],['Tahran',35.7,51.4,'EA',0,1,450e3,'ME'],['Riyad',24.7,46.7,'EA',0,1,1.2e6,'ME'],['Cidde',21.5,39.2,'EA',1,0,900e3,'ME','redS'],
 ['Karaçi',24.9,67,'EA',1,1,500e3,'AS','arab'],['Delhi',28.6,77.2,'EA',0,1,800e3,'AS'],['Bangkok',13.7,100.5,'EA',1,1,900e3,'AS','scs'],['Hong Kong',22.3,114.2,'EA',1,1,2.8e6,'AS','scs'],['Busan',35.1,129,'EA',1,1,1.6e6,'AS','jpS'],
 ['Seul',37.6,127,'EA',0,1,2e6,'AS'],['Cakarta',-6.2,106.8,'ID',1,0,900e3,'AS','sing'],['Manila',14.6,121,'PH',1,0,700e3,'AS','phil'],['Johannesburg',-26.2,28,'EA',0,1,700e3,'AF'],['Durban',-29.9,31,'EA',1,1,500e3,'AF','moz'],
 ['Nairobi',-1.3,36.8,'EA',0,1,400e3,'AF'],['Mombasa',-4,39.7,'EA',1,1,350e3,'AF','eafr'],['Kazablanka',33.6,-7.6,'EA',1,1,450e3,'AF','canary'],['Toronto',43.7,-79.4,'AM',0,1,2.2e6,'NA'],['Montreal',45.5,-73.6,'AM',1,1,1.9e6,'NA','usE'],
 ['Miami',25.8,-80.2,'AM',1,1,2.4e6,'NA','flor'],['Vancouver',49.3,-123.1,'AM',1,1,2.6e6,'NA','vanc'],['Meksiko',19.4,-99.1,'AM',0,1,1.1e6,'NA'],['Panama',9,-79.5,'AM',1,0,600e3,'NA','panE'],
 ['Buenos Aires',-34.6,-58.4,'AM',1,1,900e3,'SA','plata'],['Santiago',-33.4,-70.7,'AM',1,1,800e3,'SA','pacSA'],['Lima',-12,-77,'AM',1,0,700e3,'SA','pacSA'],['Bogota',4.7,-74.1,'AM',0,0,600e3,'SA'],
 ['Perth',-31.9,115.9,'AU',1,1,1.4e6,'OC','aussW'],['Melbourne',-37.8,145,'AU',1,1,1.9e6,'OC','aussS'],['Auckland',-36.8,174.8,'NZ',1,0,1.5e6,'OC','tas']
].map((c,i)=>({i,n:c[0],lat:c[1],lon:c[2],land:c[3],port:!!c[4],rail:!!c[5],cost:c[6],reg:c[7],wp:c[8]||''}));
let N=CITIES.length;
const CARGO=[['Genel kargo',1,'std'],['Konteyner',1,'std'],['Elektronik',1.4,'std'],['Otomotiv parçası',1.2,'std'],['Tekstil',1.05,'std'],['Dökme maden',.75,'std'],['Makine',1.15,'std'],['Tahıl',.8,'std'],['Mobilya',1,'std'],['E-ticaret paketi',1.3,'std'],
 ['Soğuk zincir gıda',1.3,'frigo'],['İlaç',1.7,'frigo'],['Akaryakıt',1.35,'tank'],['Kimyasal',1.5,'tank'],['Tehlikeli madde',1.7,'adr']];
const EQ={std:['Standart / Tenteli',0,'📦'],frigo:['Frigorifik',.06,'❄️'],tank:['Tanker',.08,'🛢️'],adr:['ADR Tehlikeli Madde',.05,'☢️']};
const COMS=[['Buğday','🌾',240],['Pamuk','🧶',1800],['Çelik','🔩',700],['Bakır','🟠',8800],['Kahve','☕',4500],['Ham petrol','🛢️',520,'tank'],['Kereste','🪵',350],['Elektronik','💻',22000],['Oto parçası','⚙️',6000],['Zeytinyağı','🫒',5200]];
const CLIENTS=['Anadolu Gıda','Ege Tekstil','Marmara Otomotiv','Pasifik Elektronik','Nordik İlaç','Sahra Madencilik','Boğaz Kimya','Atlas Mobilya','Kuzey Tahıl','Delta Makine','Akdeniz Enerji','Orion E-Ticaret'];
const RIV=[['Atlas Kargo','#e05d5d',2e6],['Boğaziçi Lojistik','#4aa8ff',5e6],['TransAvrasya','#b07cff',12e6],['Okyanus Hatları','#2fc4d6',30e6],['Kuzey Yıldızı Freight','#f08a3c',80e6],['Pasifik Express','#9ad04b',200e6]];
const MGR={sales:['Satış Müdürü','💼','Sözleşme ödemesi +%6 / seviye, daha çok teklif'],ops:['Operasyon Müdürü','🧭','Sefer hızı +%4 / seviye'],maint:['Bakım Şefi','🔧','Aşınma -%10 / seviye'],fin:['Finans Müdürü','📊','Kredi faizi -%10 / seviye'],hr:['İK Müdürü','🧑‍🤝‍🧑','Ekip maliyeti -%5 / seviye']};
const TECH=[
 {id:'tele',n:'Telematik',ic:'📡',d:'GPS modülü %50 ucuz, arıza -%15',c:250e3,t:5,l:2,r:[]},
 {id:'route',n:'Rota optimizasyonu',ic:'🧭',d:'Tüm seferler %5 hızlı',c:600e3,t:8,l:3,r:['tele']},
 {id:'wh',n:'Akıllı depo',ic:'🏭',d:'Depo kapasitesi +%50, depolama gideri -%50',c:1e6,t:8,l:3,r:[]},
 {id:'ev',n:'Elektrikli kamyonlar',ic:'🔋',d:'E-Seri elektrikli kamyonları açar',c:1.5e6,t:10,l:4,r:['tele']},
 {id:'pred',n:'Kestirimci bakım',ic:'🩺',d:'Aşınma -%20',c:2e6,t:10,l:4,r:['tele']},
 {id:'h2',n:'Hidrojen trenler',ic:'💧',d:'Tren yakıtı -%30',c:8e6,t:12,l:5,r:[]},
 {id:'ai',n:'Yapay zekâ talep tahmini',ic:'🤖',d:'+2 teklif/gün, ödeme +%5',c:3e6,t:12,l:6,r:['route']},
 {id:'lng',n:'LNG tahrikli gemiler',ic:'⚓',d:'Gemi yakıtı -%25',c:20e6,t:15,l:6,r:[]},
 {id:'block',n:'Blokzincir gümrük',ic:'🔗',d:'Gümrük masrafı -%60',c:6e6,t:10,l:7,r:['ai']},
 {id:'saf',n:'Sürdürülebilir havacılık yakıtı',ic:'🌱',d:'Uçak yakıtı -%15, itibar +5',c:30e6,t:15,l:8,r:[]},
 {id:'drone',n:'Drone ile son-mil',ic:'🛸',d:'Kamyon sözleşmeleri +%8',c:12e6,t:14,l:8,r:['ai']},
 {id:'auto',n:'Otonom sürüş',ic:'🚘',d:'Kamyon ekip maliyeti -%70',c:25e6,t:20,l:9,r:['ev','ai']}
];
const ACH=[
 ['first_v','🚚','İlk araç','İlk aracını al',()=>S.veh.length>=1,20e3],['fleet10','🚛','Filo 10','10 araca ulaş',()=>S.veh.length>=10,200e3],['fleet50','🏭','Dev filo','50 araca ulaş',()=>S.veh.length>=50,5e6],
 ['train1','🚆','Raylara hoş geldin','İlk trenini al',()=>hasCat('train'),200e3],['ship1','🚢','Denizlere açıl','İlk gemini al',()=>hasCat('ship'),500e3],['plane1','✈️','Göklerin hakimi','İlk uçağını al',()=>hasCat('plane'),1e6],
 ['allcat','🌐','Çok modlu','4 kategoride araç sahibi ol',()=>['truck','train','ship','plane'].every(hasCat),2e6],['ev1','🔋','Yeşil lojistik','Elektrikli kamyon al',()=>S.veh.some(v=>M[v.m].tech==='ev'),300e3],
 ['del10','📦','Güvenilir taşıyıcı','10 teslimat',()=>S.tot.del>=10,50e3],['del100','📦','Profesyonel','100 teslimat',()=>S.tot.del>=100,1e6],['del1000','🏅','Lojistik efsanesi','1000 teslimat',()=>S.tot.del>=1000,20e6],
 ['hub5','🏢','Bölgesel güç','5 şube',()=>Object.keys(S.hubs).length>=5,300e3],['hub15','🏙️','Küresel ağ','15 şube',()=>Object.keys(S.hubs).length>=15,5e6],
 ['wh1','🏭','Tüccar','İlk deponu kur',()=>Object.keys(S.wh).length>=1,100e3],['ipo','📈','Halka arz','Şirketini halka aç',()=>S.pub>0,500e3],['tender1','🔨','İhale kurdu','İlk ihaleni kazan',()=>S.tot.tenders>=1,500e3],
 ['tech5','🔬','İnovatör','5 teknoloji araştır',()=>Object.keys(S.tech).length>=5,2e6],['nw1m','💰','Milyoner','Net değer 1 M $',()=>netWorth()>=1e6,50e3],['nw1b','💎','Milyarder','Net değer 1 Mr $',()=>netWorth()>=1e9,20e6],
 ['rep90','⭐','Saygın marka','İtibar 90',()=>S.rep>=90,1e6],['rank1','👑','Sektör lideri','Tüm rakipleri geç',()=>S.rv.every(r=>r.acq||netWorth()>r.nw),50e6],
 ['acq1','🤝','Birleşme','Bir rakibi satın al',()=>S.rv.some(r=>r.acq),10e6],['pax1','🚌','Yolcu taşımacılığı','İlk yolcu aracını al',()=>S.veh.some(v=>CATS[M[v.m].cat].pax),300e3],
 ['term1','⚓','Terminal sahibi','İlk terminalini kur',()=>Object.keys(S.term).length>0,2e6],['crew5','🎖️','Usta kadro','5 yıldızlı bir ekip üyesi yetiştir',()=>S.crew.some(c=>c.lvl>=5),1e6]
];
const DAYS=['Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi','Pazar'];
const MONTHS=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
const ECO=[['Büyüme',1.15,'a'],['Stabil',1,'b'],['Durgunluk',.85,'y'],['Kriz',.7,'r']];
const EVENTS=[
 {k:'canal',t:'Süveyş Kanalı\'nda tıkanıklık! Süveyş üzerinden geçen gemiler %30 yavaş.',d:10},
 {k:'strike',t:'Tır şoförleri grevde! Kamyon seferleri %25 yavaş.',d:6},
 {k:'air',t:'Volkanik kül bulutu: hava seferleri %35 yavaş.',d:5},
 {k:'boom',t:'E-ticaret patlaması! Navlun fiyatları %25 arttı.',d:12},
 {k:'oil',t:'Petrol fiyatları fırladı!',d:0},{k:'cheap',t:'OPEC üretimi artırdı, yakıt ucuzladı.',d:0},
 {k:'pirate',t:'Aden Körfezi\'nde korsan saldırıları arttı! Deniz riski 3 katına çıktı.',d:15}
];
const WX={snow:['Kar','❄️',{truck:.72,train:.85},1.5],storm:['Fırtına','🌊',{ship:.7,plane:.9},2],fog:['Sis','🌫️',{plane:.8,truck:.9},1.3],heat:['Sıcak hava','🔥',{truck:.93,train:.95},1],monsoon:['Muson','🌧️',{ship:.8,truck:.85},1.5]};
// deniz yolu ağı
const WP={gib:[35.9,-5.6],medW:[37.5,4],medC:[36,14],medE:[34.5,27],aeg:[37.5,25],mar:[40.7,28.5],blk:[43,34],suezN:[31.4,32.3],suezS:[29.8,32.6],redS:[15,41.5],aden:[12.3,46],arab:[15,62],horm:[26.3,56.5],
 indS:[5.5,80.5],bay:[12,88],malac:[3,100.5],sing:[1.2,104],scs:[12,113],phil:[15,119],ecs:[29,124],yel:[35,124],jpS:[33,136],npac:[42,170],haw:[21,-157],npacE:[38,-140],vanc:[48.5,-126],calif:[33,-119],
 mexW:[16,-100],panW:[7.5,-79.8],panE:[9.6,-79.6],pacSA:[-20,-75],carib:[17,-75],flor:[24.5,-80],gom:[26,-91],usE:[39,-72],natl:[45,-40],engch:[49.8,-3],nsea:[54,4],biscay:[45,-9],canary:[28,-16],
 wafr:[4,-10],gulfG:[3,4],angola:[-12,10],cape:[-35.5,19],moz:[-20,40],eafr:[-4,41],braz:[-8,-34],santos:[-25,-45],plata:[-36,-55],aussW:[-32,113],aussS:[-39,138],aussE:[-32,154],indoS:[-9,110],tas:[-38,165],coral:[-15,158]};
const WE=('gib-medW gib-canary gib-biscay gib-natl medW-medC medC-medE medC-aeg aeg-medE aeg-mar mar-blk medE-suezN suezN-suezS suezS-redS redS-aden aden-arab aden-eafr arab-horm arab-indS indS-bay indS-malac bay-malac '+
 'malac-sing sing-scs sing-indoS scs-phil scs-ecs phil-ecs ecs-yel ecs-jpS yel-jpS jpS-npac jpS-haw npac-npacE npac-vanc npacE-calif vanc-calif haw-calif haw-coral calif-mexW mexW-panW panW-panE panW-pacSA pacSA-plata '+
 'panE-carib carib-flor carib-braz carib-canary flor-gom flor-usE usE-natl natl-engch engch-nsea engch-biscay canary-wafr wafr-gulfG wafr-braz gulfG-angola angola-cape cape-moz cape-plata cape-aussW moz-eafr eafr-indS '+
 'indoS-aussW aussW-aussS aussS-aussE aussS-tas aussE-tas aussE-coral coral-phil braz-santos santos-plata').split(' ').map(s=>s.split('-'));
const FN=['Ahmet','Mehmet','Ayşe','Fatma','Mustafa','Emre','Zeynep','Elif','Murat','Can','Deniz','Burak','Selin','Hakan','Oğuz','Ece','Kerem','Hans','Lars','Marco','Pierre','John','Maria','Yuki','Chen','Ivan','Sofia','Omar','Raj','Lucas'];
const LN=['Yılmaz','Kaya','Demir','Şahin','Çelik','Yıldız','Aydın','Öztürk','Arslan','Doğan','Koç','Kurt','Müller','Rossi','Smith','Tanaka','Wang','Petrov','García','Silva','Nielsen','Dubois'];
const CREWT={truck:'Şoför',bus:'Şoför',train:'Makinist',ship:'Kaptan',ferry:'Kaptan',plane:'Pilot',pax:'Pilot'};
const CXP=[0,0,10,30,70,150],CFEE=[0,2e3,8e3,25e3,60e3,150e3];
const ADS=[['social','Sosyal medya kampanyası','📱',50e3,14,{rep:2,con:.1}],['tv','TV reklamı','📺',500e3,21,{rep:5,con:.25,pax:.1}],['fair','Lojistik fuarı standı','🎪',200e3,7,{loy:8,rep:1}],
 ['club','Spor kulübü sponsorluğu','⚽',5e6,90,{rep:10,pax:.15,con:.1}],['race','Yarış takımı sponsorluğu','🏎️',50e6,180,{rep:20,pay:.05,pax:.1}]];
const CRISES=[{k:'pandemic',n:'Küresel salgın',ic:'🦠',d:[40,70],t:'Küresel salgın! Yolcu talebi çöktü, ekonomi krizde.'},{k:'war',n:'Bölgesel çatışma',ic:'⚔️',d:[30,60],reg:1,t:'Çatışma çıktı! Bölgeye tüm seferler durdu.'},
 {k:'port',n:'Liman grevi',ic:'⚓',d:[10,20],reg:1,t:'Liman işçileri grevde! Gemiler yanaşamıyor.'},{k:'cyber',n:'Siber saldırı',ic:'💻',d:[3,6],t:'Küresel siber saldırı! Seferler %20 yavaş.'}];
const DIF={easy:['Kolay',2,.8,1.15,.5,.5],normal:['Normal',1,1,1,1,1],hard:['Zor',.6,1.2,.9,1.6,1.5],sandbox:['Sandbox',1,1,1,1,1]};
const TERM={p:['Liman terminali','⚓',25e6,50e3],a:['Hava kargo terminali','🛬',15e6,35e3]};
const OFFC=[0,2e6,4e6,6e6];
const SCN=[
 {id:'free',n:'Serbest oyun',d:'Klasik başlangıç, hedef yok.'},
 {id:'eagle',n:'Anadolu Kartalı',d:'5 yılda Türkiye\'deki tüm şehirlerde şube aç ve 100 M $ net değere ulaş.',days:1800,rw:20e6,goal:()=>CITIES.filter(c=>c.reg==='TR').every(c=>S.hubs[c.i])&&netWorth()>=1e8,prog:()=>CITIES.filter(c=>c.reg==='TR'&&S.hubs[c.i]).length+'/'+CITIES.filter(c=>c.reg==='TR').length+' şube · '+fc(netWorth())+' / 100 M $'},
 {id:'rescue',n:'Batık şirketi kurtar',d:'5 M $ borç ve 4 eski kamyonla başla. 3 yılda borcu kapat ve 50 M $ net değere ulaş.',days:1080,rw:10e6,setup:()=>{S.cash=150e3;S.loan=5e6;for(let i=0;i<4;i++)newV(M.find(m=>m.brand==='Iveko'&&m.tier===1).id,0,{cond:45,bought:-1200})},goal:()=>S.loan<=0&&netWorth()>=5e7,prog:()=>'Borç '+fc(S.loan)+' · '+fc(netWorth())+' / 50 M $'},
 {id:'sea',n:'Deniz İmparatoru',d:'60 M $ ve denizcilik lisansıyla başla. 4 yılda 15 gemiye ulaş.',days:1440,rw:100e6,setup:()=>{S.cash=60e6;S.xp=lvlXp(5)},goal:()=>S.veh.filter(v=>CATS[M[v.m].cat].sea).length>=15,prog:()=>S.veh.filter(v=>CATS[M[v.m].cat].sea).length+'/15 gemi'},
 {id:'sky',n:'Gökyüzü Ağı',d:'150 M $ ve havacılık lisansıyla başla. 4 yılda 20 uçak ve 20 şubeye ulaş.',days:1440,rw:200e6,setup:()=>{S.cash=150e6;S.xp=lvlXp(7)},goal:()=>S.veh.filter(v=>['plane','pax'].includes(M[v.m].cat)).length>=20&&Object.keys(S.hubs).length>=20,prog:()=>S.veh.filter(v=>['plane','pax'].includes(M[v.m].cat)).length+'/20 uçak · '+Object.keys(S.hubs).length+'/20 şube'},
 {id:'leader',n:'Sektör lideri',d:'Normal başlangıç. 10 yılda tüm rakipleri geç veya satın al.',days:3600,rw:500e6,goal:()=>S.rv.every(r=>r.acq||netWorth()>r.nw),prog:()=>'Sıralama: '+(1+S.rv.filter(r=>!r.acq&&r.nw>netWorth()).length)+'. sıra'}
];
const TUT=[[null,'👋 Hoş geldin patron! Bu kısa tur oyunun temellerini gösterir.'],['shop','🏪 Galeri: Buradan araç satın alırsın. İlk kamyonunu İstanbul şubene sipariş et.'],['con','📦 Sözleşmeler: Yük taşıma tekliflerini kabul et, aracını gönder, teslim edince para kazan.'],
 ['lines','🔁 Hatlar: Araçlarını şubeler arasında otomatik sefere koy. Yolcu araçları da hatlarda çalışır.'],['hubs','🏢 Şubeler: Yeni şehirlerde şube, bölge ofisi ve terminal aç.'],['trade','🏭 Depo: Ucuz al, pahalı sat. Mal ticaretiyle ek gelir.'],
 ['staff','👥 Personel: Ekiplerinin yorgunluğunu ve mutluluğunu takip et; grevlere dikkat!'],['tech','🔬 Ar-Ge: Teknolojilerle kalıcı avantajlar ve yeni araçlar aç.'],['quest','🏆 Görevler: Günlük/haftalık görevler, başarımlar ve senaryo hedefin burada.'],
 [null,'⏩ Üstteki hız düğmeleriyle zamanı hızlandır veya durdur. Araçlara 🤖 otomatik iş modu verebilirsin. İyi şanslar!']];
// ====================== DURUM ======================
let S=null,cur='home',sub={},lastRender=0,dirty=true;
let OPT={snd:1,mus:1};try{Object.assign(OPT,JSON.parse(localStorage.getItem('lojistik_opt')||'{}'))}catch(e){}
let R=Math.random;const rnd=(a,b)=>a+R()*(b-a),ri=(a,b)=>Math.floor(rnd(a,b+1)),pick=a=>a[Math.floor(R()*a.length)],cl=(x,a,b)=>Math.max(a,Math.min(b,x));
function fresh(name){return {ver:2,name:name||'Lojistik A.Ş.',t:0,day:0,cash:450000,hubs:{0:1},veh:[],con:[],loan:0,mgr:{sales:0,ops:0,maint:0,fin:0,hr:0},
 xp:0,fuel:1,eco:{i:1,until:30},ev:{},log:[],hist:[450000],dRev:0,dCost:0,lastRev:0,lastCost:0,tot:{rev:0,cost:0,del:0,late:0,km:0,bought:0,tenders:0,tax:0,fail:0},seq:1,speed:1,month:30}}
function mig(){const d=fresh(S.name);for(const k in d)if(S[k]===undefined)S[k]=d[k];for(const k in d.tot)if(S.tot[k]===undefined)S.tot[k]=0;
 const def={rep:50,wh:{},cg:COMS.map(()=>1),rv:RIV.map(r=>({nw:r[2],p:r[2]/1e6,pp:r[2]/1e6,own:0})),tn:[],cl:CLIENTS.map(()=>0),used:[],usedDay:-99,pub:0,ins:{v:0,c:0},fl:null,
  fx:Object.fromEntries(Object.keys(REG).map(k=>[k,1])),wx:{},tech:{},rs:null,ach:{},q:null,mRev:0,mCost:0,mConRev:0,
  crew:[],cand:[],candD:-99,mood:70,union:10,pay:1,strike:null,bonusD:-99,crisis:[],term:{},off:{},ads:{},fare:{bus:1,ferry:1,pax:1},rr:{},rcat:{},hr:[],hc:[],scn:'free',dif:'normal',scnDone:null,autoNew:0,tut:null};
 for(const k in def)if(S[k]===undefined)S[k]=def[k];S.ver=3;
 S.veh.forEach(v=>{v.up=v.up||{eng:0,eff:0,cap:0,gps:0};v.eq=v.eq||'std';if(v.earned===undefined)v.earned=0;if(v.spent===undefined)v.spent=0;if(v.line&&v.line.a!==undefined)v.line={s:[v.line.a,v.line.b]};
  if(!v.cr||!S.crew.some(c=>c.id===v.cr)){const c=newCrew(1);c.v=v.id;v.cr=c.id;S.crew.push(c)}});
 S.con.forEach(c=>{if(!c.stg){c.stg=[{o:c.o,d:c.d,cat:c.cat}];c.si=0;c.fo=c.o;c.fd=c.d}if(!c.eq)c.eq='std';if(c.cl===undefined)c.cl=ri(0,CLIENTS.length-1)});
 if(!S.q)genQuests(true);if(!S.cand.length)genCand()}
function newGame(name,slot,scn,dif){OPT.slot=slot||1;saveOpt();S=fresh(name);S.scn=scn||'free';S.dif=dif||'normal';S.cash*=DIF[S.dif][1];mig();
 const sc=SCN.find(x=>x.id===S.scn);if(sc&&sc.setup)sc.setup();if(S.dif==='sandbox'){S.cash=1e12;S.xp=lvlXp(15)}S.hist=[S.cash];
 log('🏁 '+S.name+' kuruldu! İstanbul merkez ofisin hazır. Galeri\'den ilk aracını al.','y');for(let i=0;i<5;i++)genCon(true);genUsed();S.tut=0;save()}
const slotKey=n=>'lojistik_slot_'+n;
function saveOpt(){try{localStorage.setItem('lojistik_opt',JSON.stringify(OPT))}catch(e){}}
function save(){if(!S)return;S.rts=Date.now();try{localStorage.setItem(slotKey(OPT.slot||1),JSON.stringify(S))}catch(e){}}
function load(n){try{const s=localStorage.getItem(slotKey(n));if(s){S=JSON.parse(s);OPT.slot=n;saveOpt();mig();return true}}catch(e){}return false}
function slotInfo(n){try{return JSON.parse(localStorage.getItem(slotKey(n))||'null')}catch(e){return null}}
function log(t,c){S.log.unshift({d:S.day+1,t,c:c||''});if(S.log.length>80)S.log.length=80}
// ====================== YARDIMCI ======================
const fm=n=>(n<0?'-':'')+Math.round(Math.abs(n)).toLocaleString('tr-TR')+' $';
function fc(n){const a=Math.abs(n),s=n<0?'-':'',en=OPT.lang==='en';if(a>=1e9)return s+(a/1e9).toFixed(2).replace('.',',')+(en?' B $':' Mr $');if(a>=1e6)return s+(a/1e6).toFixed(1).replace('.',',')+' M $';if(a>=1e4)return s+(a/1e3).toFixed(1).replace('.',',')+(en?' K $':' B $');return s+Math.round(a).toLocaleString('tr-TR')+' $'}
const fn=n=>Math.round(n).toLocaleString('tr-TR');
const fd=d=>d<1?Math.max(1,Math.round(d*24))+' saat':(d.toFixed(1).replace('.',','))+' gün';
const pct=x=>'%'+(x*100).toFixed(1).replace('.',',');
const C=i=>CITIES[i];
function havLL(a1,o1,a2,o2){const r=Math.PI/180,dl=(a2-a1)*r,dn=(o2-o1)*r,x=Math.sin(dl/2)**2+Math.cos(a1*r)*Math.cos(a2*r)*Math.sin(dn/2)**2;return 6371*2*Math.atan2(Math.sqrt(x),Math.sqrt(1-x))}
const hav=(a,b)=>havLL(C(a).lat,C(a).lon,C(b).lat,C(b).lon);
const SP={};
function seaPath(a,b){if(a===b)return {d:0,n:[],pts:[]};const key=a<b?a+'_'+b:b+'_'+a;if(key in SP){const r=SP[key];return r&&a>b?{d:r.d,n:r.n.slice().reverse(),pts:r.pts.slice().reverse()}:r}
 const A=C(a),B=C(b);if(!A.port||!B.port||!A.wp||!B.wp){SP[key]=null;return null}
 const s=a<b?a:b,t=a<b?b:a,pos=k=>k[0]==='#'?[C(+k.slice(1)).lat,C(+k.slice(1)).lon]:WP[k],adj={};
 const add=(x,y)=>{const p=pos(x),q=pos(y),w=havLL(p[0],p[1],q[0],q[1]);(adj[x]=adj[x]||[]).push([y,w]);(adj[y]=adj[y]||[]).push([x,w])};
 WE.forEach(e=>add(e[0],e[1]));add('#'+s,C(s).wp);add('#'+t,C(t).wp);
 const dist={},prev={},done={};dist['#'+s]=0;
 for(;;){let u=null,bd=Infinity;for(const k in dist)if(!done[k]&&dist[k]<bd){bd=dist[k];u=k}if(u===null||u==='#'+t)break;done[u]=1;
  for(const [v,w] of adj[u]||[]){const nd=bd+w;if(dist[v]===undefined||nd<dist[v]){dist[v]=nd;prev[v]=u}}}
 if(dist['#'+t]===undefined){SP[key]=null;return null}
 const nodes=[];let k='#'+t;while(k){nodes.unshift(k);k=prev[k]}
 SP[key]={d:Math.round(dist['#'+t]*1.05+120),n:nodes,pts:nodes.map(pos)};return seaPath(a,b)}
function dist(a,b,cat){if(a===b)return 0;if(CATS[cat].sea){const p=seaPath(a,b);return p?p.d:Infinity}return Math.round(hav(a,b)*CATS[cat].dist)}
function feas(cat,a,b,m){if(a===b)return true;if(blocked(a,cat)||blocked(b,cat))return false;const A=C(a),B=C(b);
 if(cat==='truck'||cat==='bus')return A.land===B.land;if(cat==='train')return A.land===B.land&&A.rail&&B.rail;if(cat==='ship')return !!seaPath(a,b);
 if(cat==='ferry'){const p=seaPath(a,b);return !!p&&p.d<=CATS.ferry.maxd}if(cat==='plane'||cat==='pax')return !m||dist(a,b,cat)<=VSm(m).range;return false}
const dif=()=>DIF[S.dif||'normal'];
function crisisOn(k){return (S.crisis||[]).find(c=>c.k===k&&c.u>S.day)}
function blocked(i,cat){return !!S&&(S.crisis||[]).some(c=>c.u>S.day&&c.reg===C(i).reg&&(c.k==='war'||(c.k==='port'&&CATS[cat]&&CATS[cat].sea)))}
function adOn(k){return S.ads&&S.ads[k]>S.day}
function adEff(e){return ADS.reduce((s,a)=>s+(adOn(a[0])&&a[5][e]||0),0)}
function crewOf(v){return S.crew.find(c=>c.id===v.cr)}
function newCrew(l){l=l||1;return {id:S.seq++,n:pick(FN)+' '+pick(LN),lvl:l,xp:CXP[l],fat:0,v:null}}
function genCand(){S.cand=[];S.candD=S.day;for(let i=0;i<5;i++)S.cand.push(newCrew(Math.min(5,1+Math.floor(R()*R()*5)+(R()<.2?1:0))))}
function termL(i,k){const t=S.term[i];return t?t[k]||0:0}
function officeMonth(){return Object.values(S.off).reduce((s,l)=>s+30e3*l,0)}
const unit=m=>CATS[m.cat].pax?'yolcu':'t';
function rec(v,net,b){const r=C(b).reg,k=M[v.m].cat;S.rr[r]=(S.rr[r]||0)+net;S.rcat[k]=(S.rcat[k]||0)+net;v.earned+=net}
function paxLoad(cat){const f=S.fare[cat]||1;let l=cl(.92-(f-1)*.9,.12,1)*(.85+S.rep/330)*ECO[S.eco.i][1]*(1+adEff('pax'));const mo=Math.floor(S.day/30)%12;if(mo>=5&&mo<8)l*=1.12;if(crisisOn('pandemic'))l*=.3;return cl(l,.05,1)}
function viaSuez(a,b){const p=seaPath(a,b);return !!p&&p.n.includes('suezN')&&p.n.includes('suezS')}
function canalFees(a,b,cap){const p=seaPath(a,b);if(!p)return [];const f=[];
 if(p.n.includes('suezN')&&p.n.includes('suezS'))f.push(['Süveyş Kanalı',20000+cap*3]);if(p.n.includes('panW')&&p.n.includes('panE'))f.push(['Panama Kanalı',15000+cap*3.5]);
 if(p.n.includes('mar')&&p.n.includes('blk'))f.push(['İstanbul Boğazı',3000+cap*.4]);return f}
function pirateRisk(a,b){const p=seaPath(a,b);if(!p)return 0;let r=0;if(p.n.includes('aden'))r+=.012;if(p.n.includes('malac'))r+=.006;if(p.n.includes('gulfG'))r+=.008;return r*(evOn('pirate')?3:1)}
const level=()=>1+Math.floor(Math.sqrt(S.xp/40));
const lvlXp=l=>40*(l-1)*(l-1);
const hasT=k=>!!S.tech[k];
const hasCat=k=>S.veh.some(v=>M[v.m].cat===k);
function evOn(k){return S.ev[k]&&S.ev[k]>S.day}
function VSm(m,u){u=u||{};return {cap:Math.round(m.cap*(1+.06*(u.cap||0))),spd:m.spd*(1+.05*(u.eng||0)),fuel:m.fuel*(1-.07*(u.eff||0)),range:m.range*(1+.05*(u.eff||0))}}
const VS=v=>VSm(M[v.m],v.up);
function wxAt(i){const w=S.wx[C(i).reg];return w&&w.u>S.day?w:null}
function wxMul(cat,a,b){let m=1;[a,b].forEach(i=>{const w=wxAt(i);if(w&&WX[w.k][2][cat])m=Math.min(m,WX[w.k][2][cat])});return m}
function speedMul(cat,a,b){let m=(1+S.mgr.ops*.04)*(hasT('route')?1.05:1)*wxMul(cat,a,b);if(cat==='ship'&&evOn('canal')&&viaSuez(a,b))m/=1.3;if(cat==='truck'&&evOn('strike'))m/=1.25;if(cat==='plane'&&evOn('air'))m/=1.35;if(crisisOn('cyber'))m*=.8;return m}
function legDays(v,a,b){const m=M[v.m],c=CATS[m.cat],cr=crewOf(v),cs=cr?(1+.02*(cr.lvl-1))*(cr.fat>80?.9:1):1,air=m.cat==='plane'||m.cat==='pax',tl=(c.sea&&(termL(a,'p')||termL(b,'p')))||(air&&(termL(a,'a')||termL(b,'a')))?.6:1;
 return dist(a,b,m.cat)/(VS(v).spd*c.hrs*speedMul(m.cat,a,b)*cs)+c.load*(1+m.tier*.15)*tl}
function fuelIdx(){return S.fl&&S.fl.u>S.day?S.fl.p:S.fuel}
function fuelCost(v,d){const m=M[v.m],c=m.cat;let k=m.fp?1:fuelIdx();if((c==='ship'||c==='ferry')&&hasT('lng'))k*=.75;if((c==='plane'||c==='pax')&&hasT('saf'))k*=.85;if(c==='train'&&hasT('h2'))k*=.7;return d*VS(v).fuel*(m.fp||CATS[c].fp)*k*dif()[2]}
function crewMul(){return 1-S.mgr.hr*.05}
function vCrew(v){const m=M[v.m],cr=crewOf(v);return m.crewDay*crewMul()*(m.cat==='truck'&&hasT('auto')?.3:1)*(S.pay||1)*dif()[2]*(cr?1+.12*(cr.lvl-1):1)}
function payMul(cat){return dif()[3]*(1+adEff('pay'))*(crisisOn('pandemic')?1.1:1)*(1+S.mgr.sales*.06)*ECO[S.eco.i][1]*(evOn('boom')?1.25:1)*(hasT('ai')?1.05:1)*(cat==='truck'&&hasT('drone')?1.08:1)*(0.9+S.rep/500)}
function vval(v){const m=M[v.m];return m.price*0.82*Math.pow(0.9985,S.day-v.bought)*(0.55+0.45*v.cond/100)}
function fleetVal(){return S.veh.reduce((s,v)=>s+vval(v),0)}
function stockVal(){let s=0;for(const ci in S.wh)COMS.forEach((c,k)=>s+=(S.wh[ci].st[k]||0)*cprice(+ci,k)*.9);return s}
function shareVal(){return S.rv.reduce((s,r)=>s+r.own*r.p,0)}
function netWorth(){return S.cash-S.loan+Object.values(S.term).reduce((s,t)=>s+t.inv*.7,0)+fleetVal()+Object.keys(S.hubs).reduce((s,h)=>s+C(+h).cost*.6,0)+stockVal()+shareVal()}
function credit(){return Math.max(500000,netWorth()*0.5)}
function interest(){return 0.0006*(1-S.mgr.fin*.1)}
function rentMonth(){return Object.keys(S.hubs).reduce((s,h)=>s+Math.round(C(+h).cost*.012*(1-.15*(S.off[C(+h).reg]||0))),0)}
function mgrSalary(k){const l=S.mgr[k];return l?Math.round(6000*l*l*(1+S.veh.length/40)):0}
function salaryMonth(){return Object.keys(MGR).reduce((s,k)=>s+mgrSalary(k),0)}
function crewDayTot(){return S.veh.reduce((s,v)=>s+vCrew(v)*(v.st==='move'?1:.5),0)}
function insMonth(){return (S.ins.v?fleetVal()*.0025:0)+(S.ins.c?Math.max(5000,S.mConRev*.015):0)}
function storeMonth(){let t=0;for(const ci in S.wh)t+=whUsed(+ci);return t*.5*(hasT('wh')?.5:1)}
function vname(v){const m=M[v.m];return (m.tech==='ev'?'':m.brand.split(' ')[0]+' ')+m.name}
function spend(x){S.cash-=x;S.dCost+=x;S.mCost+=x;S.tot.cost+=x}
function earn(x){S.cash+=x;S.dRev+=x;S.mRev+=x;S.tot.rev+=x}
function capex(x){S.cash-=x}
function settle(g,a,b){const rt=C(b).reg,fx=S.fx[rt],tax=REG[rt][2]*.4*(1-.2*(S.off[rt]||0)),cus=C(a).reg!==rt?.03*(hasT('block')?.4:1):0;S.tot.tax+=g*fx*(tax+cus);return {net:g*fx*(1-tax-cus),fx,tax,cus}}
function season(){const m=Math.floor(S.day/30)%12;return m===11||m<2?['Kış','❄️']:m<5?['İlkbahar','🌱']:m<8?['Yaz','☀️']:['Sonbahar','🍂']}
function cityF(ci,k){const x=Math.sin(ci*12.9898+k*78.233)*43758.5453;return .72+.6*(x-Math.floor(x))}
function cprice(ci,k){return COMS[k][2]*cityF(ci,k)*S.cg[k]*(1+.03*Math.sin(S.day*.7+ci+k))}
function whCap(ci){const w=S.wh[ci];return w?[0,1000,3000,8000,20000,50000,120000][w.lvl]*(hasT('wh')?1.5:1):0}
function whUsed(ci){const w=S.wh[ci];return w?COMS.reduce((s,c,k)=>s+(w.st[k]||0),0):0}
// ====================== SES ======================
let AC=null;
function au(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state==='suspended')AC.resume();return AC}
function tone(f,t0,d,type,vol){const a=AC,o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.value=f;g.gain.setValueAtTime(0.0001,t0);g.gain.linearRampToValueAtTime(vol||.1,t0+.02);g.gain.exponentialRampToValueAtTime(.0001,t0+d);o.connect(g);g.connect(a.destination);o.start(t0);o.stop(t0+d+.05)}
function sfx(k){if(!OPT.snd||!AC||AC.state!=='running')return;const t=AC.currentTime;
 const F={click:()=>tone(700,t,.05,'triangle',.05),cash:()=>{tone(880,t,.12,'square',.04);tone(1320,t+.07,.2,'square',.04)},buy:()=>[523,659,784].forEach((f,i)=>tone(f,t+i*.07,.25,'triangle',.09)),
  lvl:()=>[523,659,784,1047].forEach((f,i)=>tone(f,t+i*.1,.4,'triangle',.11)),bad:()=>{tone(220,t,.3,'sawtooth',.05);tone(160,t+.15,.35,'sawtooth',.05)},ach:()=>[784,988,1175,1568].forEach((f,i)=>tone(f,t+i*.08,.45,'sine',.11))};(F[k]||F.click)()}
const CH=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]],mf=n=>440*Math.pow(2,(n-69)/12);let mStep=0,mNext=0;
function musicTick(){if(!OPT.mus||!AC||AC.state!=='running')return;const st=60/88/2;if(mNext<AC.currentTime)mNext=AC.currentTime+.05;
 while(mNext<AC.currentTime+.5){const ch=CH[Math.floor(mStep/16)%4],i=mStep%8;
  if(mStep%16===0)ch.forEach(n=>tone(mf(n-12),mNext,st*15,'triangle',.018));
  if(R()<.85)tone(mf(ch[[0,1,2,1,0,2,1,2][i]]+12),mNext,st*1.8,'sine',.022);
  if(i%4===0)tone(mf(ch[0]-24),mNext,st*3.5,'sine',.045);mNext+=st;mStep++}}
setInterval(musicTick,180);
document.addEventListener('pointerdown',()=>au(),true);
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('.btn,.nb,.tabs b,.tile,.ib'))sfx('click')},true);
// ====================== ARAÇ GÖRSELİ ======================
function vsvg(m){const c=m.col,cat=m.cat==='pax'?'plane':m.cat;
 if(cat==='bus')return `<svg viewBox="0 0 64 36"><rect x="2" y="6" width="58" height="20" rx="4" fill="${c}"/><rect x="2" y="9" width="52" height="7" fill="#9fd8ff"/>${[8,16,24,32,40,48].map(x=>`<rect x="${x}" y="9" width="1.5" height="7" fill="${c}"/>`).join('')}<rect x="54" y="9" width="6" height="12" fill="#9fd8ff"/><circle cx="13" cy="27" r="4" fill="#111"/><circle cx="48" cy="27" r="4" fill="#111"/></svg>`;
 if(cat==='ferry')return `<svg viewBox="0 0 64 36"><path d="M1 30h62" stroke="#2b6b8a" stroke-width="2"/><path d="M2 21h60l-5 9H6z" fill="${c}"/><rect x="8" y="13" width="48" height="8" fill="#eef4f6"/><rect x="14" y="7" width="34" height="6" fill="#eef4f6"/>${[10,16,22,28,34,40,46,52].map(x=>`<rect x="${x}" y="15.5" width="3" height="2.5" fill="#0b1d24"/>`).join('')}<rect x="40" y="2" width="4" height="5" fill="${c}"/></svg>`;
 if(cat==='truck')return `<svg viewBox="0 0 64 36"><rect x="1" y="5" width="41" height="21" rx="2" fill="#dfe9ee"/><rect x="1" y="5" width="41" height="5" fill="${c}"/><path d="M43 11h10l8 8v7H43z" fill="${c}"/><path d="M46 13h6.5l4.5 5.5H46z" fill="#9fd8ff"/><rect x="1" y="25" width="61" height="3" fill="#33454c"/>${[9,17,34,52].map(x=>`<circle cx="${x}" cy="29" r="4" fill="#111"/><circle cx="${x}" cy="29" r="1.6" fill="#888"/>`).join('')}${m.tech==='ev'?'<text x="20" y="21" font-size="9" fill="#22c55e">⚡</text>':''}</svg>`;
 if(cat==='train')return `<svg viewBox="0 0 64 36"><path d="M22 4l6 4M30 4l-6 4" stroke="#888" stroke-width="1"/><path d="M2 9h54l6 7v10H2z" fill="${c}"/><rect x="2" y="17" width="60" height="3" fill="#0b1d24" opacity=".5"/><rect x="50" y="11" width="7" height="5" fill="#9fd8ff"/>${[8,15,22,29,36].map(x=>`<rect x="${x}" y="11" width="4" height="4" fill="#0b1d24" opacity=".35"/>`).join('')}<rect x="2" y="26" width="60" height="2" fill="#333"/>${[9,17,45,53].map(x=>`<circle cx="${x}" cy="30" r="3.2" fill="#111"/>`).join('')}</svg>`;
 if(cat==='ship')return `<svg viewBox="0 0 64 36"><path d="M1 30h62" stroke="#2b6b8a" stroke-width="2"/><path d="M2 21h60l-6 9H7z" fill="${c}"/><rect x="2" y="21" width="60" height="2" fill="#c33"/>${[6,13,20,27,34,41].map((x,i)=>`<rect x="${x}" y="${13-(i%2)*4}" width="6" height="${8+(i%2)*4}" fill="${['#e05d5d','#4aa8ff','#f4bf45','#35d39a','#b07cff','#f08a3c'][i]}"/>`).join('')}<rect x="49" y="8" width="9" height="13" fill="#e9f2f5"/><rect x="50" y="10" width="7" height="2" fill="#0b1d24"/><rect x="54" y="4" width="2" height="4" fill="#333"/></svg>`;
 return `<svg viewBox="0 0 64 36"><path d="M4 18c0-3 4-5 10-5h38c6 0 10 3 11 5-1 2-5 5-11 5H14c-6 0-10-2-10-5z" fill="#eef4f6"/><path d="M6 15L2 5h6l8 9z" fill="${c}"/><path d="M26 20l12 12h6l-6-12z" fill="${c}"/><path d="M28 16l10-9h5l-4 9z" fill="${c}" opacity=".7"/><ellipse cx="34" cy="25" rx="5" ry="2.2" fill="#556"/><path d="M54 14h6l2 3h-8z" fill="#9fd8ff"/>${[18,22,26,30,34,38,42,46].map(x=>`<circle cx="${x}" cy="17" r=".9" fill="#456"/>`).join('')}</svg>`}
// ====================== SÖZLEŞME ======================
function estDays(o,d,cat){const c=CATS[cat];return dist(o,d,cat)/(c.spd[2]*c.hrs)+c.load}
function stagePay(o,d,cat,tons,cm){return tons*dist(o,d,cat)*CATS[cat].rate*cm*rnd(.95,1.3)*payMul(cat)}
function pickCargo(std){const c=std?CARGO.filter(x=>x[2]==='std'):CARGO;return pick(c)}
function genCon(starter){const hubs=Object.keys(S.hubs).map(Number),lv=level(),ok=k=>CATS[k].lvl<=lv+1||starter&&k==='truck';
 for(let tries=0;tries<40;tries++){
  const o=R()<.85?pick(hubs):ri(0,N-1),cli=ri(0,CLIENTS.length-1),loy=S.cl[cli],cmul=(1+loy/250);
  if(!starter&&lv>=3&&R()<.18){const m=ri(0,N-1),d=ri(0,N-1);if(m===o||d===m||d===o)continue;
   const k1s=['ship','plane'].filter(k=>ok(k)&&feas(k,o,m)&&dist(o,m,k)<(k==='plane'?8500:1e9)),k2s=['truck','train'].filter(k=>ok(k)&&feas(k,m,d));if(!k1s.length||!k2s.length)continue;
   const k1=pick(k1s),k2=pick(k2s),mt=cl(Math.floor(lv/2)+ri(-1,0),0,5),cg=pickCargo();
   const tons=Math.round(Math.min(CATS[k2].cap[mt],k1==='plane'?CATS.plane.cap[mt]:1e9)*rnd(.4,.9));
   const pay=Math.round((stagePay(o,m,k1,tons,cg[1])+stagePay(m,d,k2,tons,cg[1]))*1.15*cmul);
   S.con.push({id:S.seq++,o,d:m,cat:k1,fo:o,fd:d,stg:[{o,d:m,cat:k1},{o:m,d,cat:k2}],si:0,cargo:cg[0],eq:cg[2],tons,pay,cl:cli,dl:S.day+Math.ceil((estDays(o,m,k1)+estDays(m,d,k2))*rnd(1.8,2.5)+2),exp:S.day+ri(4,8),st:'open'});return}
  const d=ri(0,N-1);if(d===o)continue;
  const cats=CARGO_CATS.filter(k=>ok(k)&&feas(k,o,d));if(!cats.length)continue;
  const cat=starter?'truck':pick(cats);if(!feas(cat,o,d))continue;
  const c=CATS[cat],mt=cl(Math.floor(lv/2)+ri(-1,1),0,5),tons=Math.round(c.cap[mt]*rnd(.45,.95));
  const cg=pickCargo(starter||lv<2),dst=dist(o,d,cat);if(cat==='plane'&&dst>9000)continue;
  const vip=loy>=60&&R()<.25,urgent=!vip&&R()<.18,est=estDays(o,d,cat)+(o in S.hubs?0:1);
  const pay=Math.round(stagePay(o,d,cat,tons,cg[1])*(urgent?1.5:1)*(vip?1.3:1)*cmul);if(pay<800)continue;
  S.con.push({id:S.seq++,o,d,cat,fo:o,fd:d,stg:[{o,d,cat}],si:0,cargo:cg[0],eq:cg[2],tons,pay,urgent,vip,cl:cli,dl:S.day+Math.ceil(est*(urgent?1.25:rnd(1.6,2.4))+1),exp:S.day+ri(3,7),st:'open'});return}}
function openCons(){return S.con.filter(c=>c.st==='open')}
function vOk(v,cat,tons,eq,a,b){const m=M[v.m];return m.cat===cat&&v.st==='idle'&&VS(v).cap>=tons&&(eq==='std'||v.eq===eq)&&feas(cat,v.city,a,VSm(m,v.up))&&feas(cat,a,b,VSm(m,v.up))}
function eligible(c){return S.veh.filter(v=>vOk(v,c.cat,c.tons,c.eq,c.o,c.d))}
function assign(cid,vid){const c=S.con.find(x=>x.id===cid),v=S.veh.find(x=>x.id===vid);if(!c||!v)return;
 c.st='active';c.v=v.id;v.line=null;v.legs=[];if(v.city!==c.o)v.legs.push({a:v.city,b:c.o});v.legs.push({a:c.o,b:c.d,con:c.id});nextLeg(v);
 toast('📦 '+vname(v)+' yola çıktı');closeM();render()}
function failCon(k,why){k.st='fail';S.tot.fail++;
 if(S.ins.c){const p=k.pay*.7;earn(p);log('🛡️ Kargo sigortası ödedi: '+fc(p)+' ('+why+')','y')}else{const f=k.pay*.25;spend(f);S.rep=cl(S.rep-6,0,100);S.cl[k.cl]=cl(S.cl[k.cl]-20,0,100);log('❌ '+why+' — '+k.cargo+' kaybedildi. Tazminat '+fc(f),'r');sfx('bad')}}
// ====================== ARAÇ HAREKETİ ======================
function nextLeg(v){if(!v.legs.length&&v.line){const st=v.line.s,i=st.indexOf(v.city),to=i<0?st[0]:st[(i+1)%st.length];if(to!==v.city)v.legs.push({a:v.city,b:to,line:i>=0?1:0})}
 if(!v.legs.length){v.st='idle';v.leg=null;return}
 const L=v.legs[0],m=M[v.m],cr=crewOf(v);
 if(S.strike||!feas(m.cat,L.a,L.b,VS(v))){v.st='wait';v.leg=null;return}
 if(cr&&cr.fat>85&&v.autoRest!==false){v.st='rest';v.until=S.t+1;v.leg=null;return}
 v.legs.shift();const d=dist(L.a,L.b,m.cat);let days=legDays(v,L.a,L.b);
 const br=(100-v.cond)/100*(1.15-m.rel)*1.2*(v.up.gps?.6:1)*(hasT('tele')?.85:1);if(R()<br){const x=rnd(.5,2.5);days+=x;log('⚠️ '+vname(v)+' arızalandı! '+fd(x)+' gecikme.','r')}
 let inc=null;const w=[wxAt(L.a),wxAt(L.b)].reduce((s,x)=>Math.max(s,x?WX[x.k][3]:1),1),crf=cr?(1-.12*(cr.lvl-1))*(cr.fat>80?2:1):1.3;
 if(R()<.004*w*(v.up.gps?.5:1)*crf*dif()[5])inc='acc';else if(CATS[m.cat].sea&&R()<pirateRisk(L.a,L.b)*dif()[5])inc='pir';
 const f0=fuelCost(v,d);spend(f0);v.spent=(v.spent||0)+f0;if(CATS[m.cat].sea)canalFees(L.a,L.b,VS(v).cap).forEach(f=>{spend(f[1]);v.spent+=f[1];S.tot.canal=(S.tot.canal||0)+f[1]});
 v.st='move';v.leg={a:L.a,b:L.b,s:S.t,e:S.t+days,d,con:L.con,line:L.line,tr:L.tr,inc}}
function dropLegs(v){v.legs.forEach(L=>{if(L.con){const c=S.con.find(x=>x.id===L.con);if(c&&c.st==='active'){c.st='open';c.v=null}}if(L.tr&&S.wh[L.a])S.wh[L.a].st[L.tr.k]=(S.wh[L.a].st[L.tr.k]||0)+L.tr.t});v.legs=[]}
function autoDispatch(v){if(v.st!=='idle'||v.line||!v.ai)return false;let best=null,bs=-Infinity;const m=M[v.m];
 openCons().forEach(c=>{if(CATS[c.cat].lvl>level()||!vOk(v,c.cat,c.tons,c.eq,c.o,c.d))return;let t=legDays(v,c.o,c.d),rd=0;if(v.city!==c.o){t+=legDays(v,v.city,c.o);rd=dist(v.city,c.o,m.cat)}if(S.t+t>c.dl+.5)return;
  const sc=v.ai==='near'?-rd-t*100:(c.pay-fuelCost(v,dist(c.o,c.d,m.cat)+rd))/t;if(sc>bs){bs=sc;best=c}});
 if(best){best.st='active';best.v=v.id;v.legs=[];if(v.city!==best.o)v.legs.push({a:v.city,b:best.o});v.legs.push({a:best.o,b:best.d,con:best.id});nextLeg(v);return true}return false}
function arrive(v){const L=v.leg,m=M[v.m],c=CATS[m.cat],days=L.e-L.s;v.city=L.b;v.km+=L.d;S.tot.km+=L.d;
 const cr=crewOf(v);if(cr){cr.fat=Math.min(100,cr.fat+days*6);cr.xp+=days;const ol=cr.lvl;while(cr.lvl<5&&cr.xp>=CXP[cr.lvl+1])cr.lvl++;if(cr.lvl>ol)log('🎖️ '+cr.n+' '+cr.lvl+' yıldıza yükseldi!','a')}
 v.cond=Math.max(5,v.cond-L.d/c.wear*(1-S.mgr.maint*.1)*(hasT('pred')?.8:1)*(1.25-m.rel*.4));
 let lost=false;
 if(L.inc==='acc'){v.cond=Math.max(5,v.cond-30);const rp=m.price*.06,pay=S.ins.v?rp*.1:rp;spend(pay);v.spent+=pay;log('💥 '+vname(v)+' kaza yaptı! Onarım '+fc(pay)+(S.ins.v?' (sigorta karşıladı)':''),'r');sfx('bad');lost=R()<.4;if(cr)cr.fat=Math.min(100,cr.fat+20)}
 if(L.inc==='pir'){const r=m.price*.02,pay=S.ins.v?r*.1:r;spend(pay);v.spent+=pay;log('🏴‍☠️ '+vname(v)+' korsan saldırısına uğradı! Fidye '+fc(pay)+(S.ins.v?' (sigorta)':''),'r');sfx('bad');lost=true}
 if(L.con){const k=S.con.find(x=>x.id===L.con);if(k){
  if(lost)failCon(k,L.inc==='pir'?'Korsan saldırısı':'Kaza');
  else if(k.si<k.stg.length-1){k.si++;const s=k.stg[k.si];k.o=s.o;k.d=s.d;k.cat=s.cat;k.st='open';k.v=null;k.exp=k.dl+3;log('🔀 Aktarma: '+k.cargo+' '+C(s.o).n+'\'da. Sıradaki aşama için '+CATS[s.cat].n.toLowerCase()+' gönder.','y');toast('🔀 Aktarma bekliyor: '+C(s.o).n)}
  else{const late=S.day>k.dl;let g=k.pay;if(late){g*=.6;S.tot.late++;S.xp=Math.max(0,S.xp-3);S.rep=cl(S.rep-3,0,100);S.cl[k.cl]=cl(S.cl[k.cl]-10,0,100);log('⏰ Gecikme cezası: '+k.cargo+' → '+C(k.fd).n+' (%40 kesinti)','r')}
   else{S.rep=cl(S.rep+(k.vip?2:1)*.8,0,100);S.cl[k.cl]=cl(S.cl[k.cl]+5,0,100)}
   const st=settle(g,k.fo,k.fd);earn(st.net);S.mConRev+=st.net;rec(v,st.net,k.fd);k.st='done';S.tot.del++;const lv=level();S.xp+=Math.round(6+Math.log10(g)*3);
   if(level()>lv){log('⭐ Seviye atladın: Seviye '+level()+'!','y');toast('⭐ Seviye '+level()+'!');sfx('lvl')}else sfx('cash');
   log('✅ '+vname(v)+' teslim etti: '+fn(k.tons)+' t '+k.cargo+' → '+C(k.fd).n+' +'+fc(st.net),'a')}}}
 if(L.tr){const w=S.wh[L.b];if(lost){if(S.ins.c){const val=L.tr.t*cprice(L.a,L.tr.k)*.8;earn(val);log('🛡️ Sigorta yük bedelini ödedi: '+fc(val),'y')}else log('❌ '+fn(L.tr.t)+' t '+COMS[L.tr.k][0]+' kaybedildi!','r')}
  else if(w){const free=Math.max(0,whCap(L.b)-whUsed(L.b)),t=Math.min(free,L.tr.t),over=L.tr.t-t;w.st[L.tr.k]=(w.st[L.tr.k]||0)+t;if(over>0){earn(over*cprice(L.b,L.tr.k)*.8);log('📦 Depo dolu: '+fn(over)+' t ucuza satıldı.','y')}log('🏭 '+fn(t)+' t '+COMS[L.tr.k][0]+' '+C(L.b).n+' deposuna ulaştı.','a')}}
 if(L.line&&!lost){let g;if(c.pax){const p=Math.round(VS(v).cap*paxLoad(m.cat)*rnd(.92,1.05));g=p*L.d*c.fare*(S.fare[m.cat]||1)*dif()[3];S.tot.pax=(S.tot.pax||0)+p}else g=VS(v).cap*rnd(.55,.95)*L.d*c.rate*.75*payMul(m.cat);
  const st=settle(g,L.a,L.b);earn(st.net);rec(v,st.net,L.b);S.xp+=0.5}
 if(v.auto&&S.hubs[v.city]&&v.cond<60)service(v,true);
 v.leg=null;nextLeg(v);if(v.st==='idle'&&v.ai)autoDispatch(v)}
function serviceCost(v){const m=M[v.m];return Math.round(m.price*.03*(100-v.cond)/100*(S.hubs[v.city]?1:1.6))}
function service(v,silent){const c=serviceCost(v);spend(c);v.spent=(v.spent||0)+c;v.cond=100;if(!silent)toast('🔧 Bakım yapıldı: -'+fc(c))}
// ====================== GÖREVLER ======================
const QK={del:['teslimat yap',n=>n],rev:['gelir elde et',n=>fc(n)],km:['km yol kat et',n=>fn(n)],bought:['araç satın al',n=>n]};
function mkQuest(k,w){const lv=level(),m=w?5:1;let n;
 if(k==='del')n=(ri(2,4)+Math.floor(lv/2))*m;else if(k==='rev')n=Math.max(20000,Math.round((S.lastRev||20000)*rnd(1,1.6)/1000)*1000)*m;
 else if(k==='km')n=Math.max(1000,Math.round(S.tot.km/Math.max(1,S.day)*rnd(.9,1.4)/100)*100)*m;else n=w?3:1;
 return {k,n,b:S.tot[k],rw:Math.round((15000+lv*lv*8000)*(w?6:1)*(k==='bought'?.7:1)),cl:0}}
function genQuests(force){if(!S.q)S.q={d:[],w:[],dd:-1,wd:-1};
 if(force||S.q.dd!==S.day){S.q.dd=S.day;const ks=['del','rev','km','bought'].sort(()=>R()-.5).slice(0,3);S.q.d=ks.map(k=>mkQuest(k,0))}
 if(force||S.q.wd<0||S.day-S.q.wd>=7){S.q.wd=S.day;S.q.w=['del','rev','km'].map(k=>mkQuest(k,1))}}
function qProg(q){return cl((S.tot[q.k]-q.b)/q.n,0,1)}
function claim(t,i){const q=S.q[t][i];if(!q||q.cl||qProg(q)<1)return;q.cl=1;S.cash+=q.rw;S.xp+=t==='w'?15:4;toast('🎁 Ödül: '+fc(q.rw));sfx('ach');render()}
function readyQuests(){return S.q?[...S.q.d,...S.q.w].filter(q=>!q.cl&&qProg(q)>=1).length:0}
function checkAch(){ACH.forEach(a=>{if(!S.ach[a[0]]&&a[4]()){S.ach[a[0]]=S.day+1;S.cash+=a[5];log('🏆 Başarım: '+a[2]+' (+'+fc(a[5])+')','y');toast('🏆 '+a[2]+'!');sfx('ach')}})}
// ====================== İHALE / RAKİP / İKİNCİ EL ======================
function genTender(){const hubs=Object.keys(S.hubs).map(Number),lv=level();
 for(let t=0;t<30;t++){const o=pick(hubs),d=ri(0,N-1);if(o===d)continue;const cats=CARGO_CATS.filter(k=>CATS[k].lvl<=lv&&feas(k,o,d)&&(k!=='plane'||dist(o,d,k)<8000));if(!cats.length)continue;
  const cat=pick(cats),c=CATS[cat],mt=cl(Math.floor(lv/2),0,5),tons=Math.round(c.cap[mt]*rnd(.5,.9)),trips=ri(3,8),cg=pickCargo(true);
  const per=tons*dist(o,d,cat)*c.rate*cg[1]*1.25*payMul(cat);
  S.tn.push({id:S.seq++,o,d,cat,tons,trips,cargo:cg[0],max:Math.round(per*trips),close:S.day+ri(3,6),cl:ri(0,CLIENTS.length-1),bid:0});return}}
function bid(id,f){const t=S.tn.find(x=>x.id===id);t.bid=Math.round(t.max*f);toast('🔨 Teklif verildi: '+fc(t.bid));closeM();render()}
function resolveTenders(){S.tn=S.tn.filter(t=>{if(S.day<t.close)return true;if(!t.bid)return false;
 const act=S.rv.map((r,i)=>i).filter(i=>!S.rv[i].acq),rv=act.length?[0,1,2].map(()=>({i:pick(act),b:t.max*rnd(.72,1)/dif()[4]**.1})):[{i:-1,b:Infinity}],best=rv.reduce((a,b)=>a.b<b.b?a:b),me=t.bid*(1.15-S.rep/333);
 if(me<best.b){S.tot.tenders++;S.xp+=10;const est=estDays(t.o,t.d,t.cat);for(let i=0;i<t.trips;i++)S.con.push({id:S.seq++,o:t.o,d:t.d,cat:t.cat,fo:t.o,fd:t.d,stg:[{o:t.o,d:t.d,cat:t.cat}],si:0,cargo:t.cargo,eq:'std',tons:t.tons,pay:Math.round(t.bid/t.trips),cl:t.cl,tender:1,dl:S.day+Math.ceil(est*2+3+i*Math.max(2,est)),exp:S.day+Math.ceil(est*2+3+i*Math.max(2,est)),st:'open'});
  log('🔨 İhaleyi kazandın! '+C(t.o).n+' → '+C(t.d).n+' · '+t.trips+' sefer · '+fc(t.bid),'a');toast('🔨 İhale kazanıldı!');sfx('ach')}
 else log('🔨 İhaleyi '+RIV[best.i][0]+' kazandı ('+fc(best.b)+').','r');return false})}
function genUsed(){S.used=[];S.usedDay=S.day;const lv=level();for(let i=0;i<8;i++){const ms=M.filter(m=>CATS[m.cat].lvl<=lv+1&&!m.tech),m=pick(ms);
 const cs=CITIES.filter(c=>hubOk(m.cat,c.i)),c=pick(cs),cond=ri(35,90),age=ri(100,1500);
 S.used.push({m:m.id,cond,age,city:c.i,price:Math.round(m.price*Math.pow(.9985,age)*(cond/100*.6+.25)/100)*100})}}
// ====================== ZAMAN ======================
function daily(){S.day++;
 spend(crewDayTot());S.veh.forEach(v=>{v.spent=(v.spent||0)+vCrew(v)*(v.st==='move'?1:.5)});const res=S.crew.filter(c=>!c.v).length;if(res)spend(res*80);
 if(S.loan>0)spend(S.loan*interest());
 S.fuel=cl(S.fuel*rnd(.985,1.017),.6,1.8);S.cg=S.cg.map(g=>cl(g*rnd(.97,1.032)+(1-g)*.01,.55,1.7));
 for(const k in S.fx)S.fx[k]=cl(S.fx[k]*rnd(.99,1.011)+(1-S.fx[k])*.01,.75,1.3);
 if(S.day>=S.eco.until){const old=S.eco.i;S.eco.i=R()<.45?0:R()<.6?1:R()<.75?2:3;S.eco.until=S.day+ri(20,55);if(old!==S.eco.i)log('📈 Ekonomi: '+ECO[S.eco.i][0]+' dönemi başladı.','y')}
 if(R()<.035){const e=pick(EVENTS);if(e.k==='oil')S.fuel=cl(S.fuel*1.18,.6,1.8);else if(e.k==='cheap')S.fuel=cl(S.fuel*.86,.6,1.8);else S.ev[e.k]=S.day+e.d;log('📰 '+e.t,'y');toast('📰 '+e.t)}
 S.crisis=(S.crisis||[]).filter(c=>c.u>S.day);
 if(!S.crisis.length&&S.day>20&&R()<.005){const k=pick(CRISES),reg=k.reg?pick(k.k==='war'?['ME','AF','SA','AS']:Object.keys(REG)):null;S.crisis=[{k:k.k,reg,u:S.day+ri(k.d[0],k.d[1])}];
  if(k.k==='pandemic'){S.eco.i=3;S.eco.until=S.day+40}log(k.ic+' '+(reg?REG[reg][0]+': ':'')+k.t,'r');toast(k.ic+' '+k.n+'!');sfx('bad')}
 const mo=Math.floor(S.day/30)%12,win=mo===11||mo<2,sum=mo>=5&&mo<8;
 for(const r in REG){const w=S.wx[r];if(w&&w.u>S.day)continue;const south=r==='OC'||r==='SA',wi=south?sum:win,su=south?win:sum;let k=null;
  if(wi&&['TR','EU','NA','AS'].includes(r)&&R()<.1)k='snow';else if(R()<(wi?.06:.035))k='storm';else if(R()<.035)k='fog';else if(su&&['TR','ME','EU','NA','AF'].includes(r)&&R()<.05)k='heat';else if(r==='AS'&&mo>=5&&mo<=8&&R()<.1)k='monsoon';
  if(k){S.wx[r]={k,u:S.day+ri(2,5)};if(r==='TR'||R()<.3)log(WX[k][1]+' '+REG[r][0]+': '+WX[k][0]+'! Seferler etkileniyor.','y')}}
 S.veh.forEach(v=>{if(v.st!=='move'){const c=crewOf(v);if(c)c.fat=Math.max(0,c.fat-30)}});S.crew.filter(c=>!c.v).forEach(c=>c.fat=Math.max(0,c.fat-30));
 const af=S.crew.length?S.crew.reduce((s,c)=>s+c.fat,0)/S.crew.length:0,tg=55+((S.pay||1)-1)*150-af*.25+(S.bonusD>S.day-30?10:0)-(S.dif==='hard'?5:0);
 S.mood=cl(S.mood+(tg-S.mood)*.1,0,100);S.union=cl(S.union+(S.mood<40?1:-.3),0,100);
 if(S.strike&&S.day>=S.strike.u){S.strike=null;log('✊ Grev sona erdi.','a')}
 if(!S.strike&&S.mood<35&&S.veh.length>=3&&R()<.02*(1+S.union/30)){S.strike={u:S.day+ri(5,10)};log('✊ Çalışanlar greve gitti! Yeni sefer başlamıyor. Personel ekranından uzlaş.','r');toast('✊ GREV!');sfx('bad')}
 if(S.day>=S.month){S.month+=30;const r=rentMonth(),s=salaryMonth(),ins=insMonth(),stc=storeMonth(),of=officeMonth();spend(r+s+ins+stc+of);
  let div=0;const prof=S.mRev-S.mCost;if(S.pub>0&&prof>0){div=S.pub*prof*.3;spend(div)}
  log('🧾 Aylık: kira '+fc(r)+', maaş '+fc(s)+(ins?', sigorta '+fc(ins):'')+(stc?', depolama '+fc(stc):'')+(of?', ofis '+fc(of):'')+(div?', temettü '+fc(div):''));S.mRev=0;S.mCost=0;S.mConRev=0}
 let ti=0;for(const ci in S.term){const t=S.term[ci],cf=cl(C(+ci).cost/1.5e6,.4,2.5);['p','a'].forEach(k=>{if(t[k])ti+=TERM[k][3]*t[k]*cf*ECO[S.eco.i][1]})}if(ti){earn(ti);S.tot.term=(S.tot.term||0)+ti;S.rcat.term=(S.rcat.term||0)+ti}
 S.con.forEach(c=>{if(c.st==='open'&&c.exp<=S.day){if(c.tender||c.si>0){failCon(c,c.tender?'İhale seferi yapılmadı':'Aktarma tamamlanmadı')}else c.st='x'}});
 const eco=ECO[S.eco.i][1];let stolen=0;
 S.rv.forEach(r=>{if(r.acq)return;r.pp=r.p;r.nw*=1+rnd(-.012,.021)*eco;r.p=Math.max(.01,r.nw/1e6*rnd(.97,1.03));if(R()<.22*dif()[4]*(S.truce&&S.truce[S.rv.indexOf(r)]>S.day?0:1)){const oc=openCons().filter(c=>!c.vip&&!c.tender&&c.si===0);if(oc.length){pick(oc).st='x';stolen++}}});
 if(stolen>1&&R()<.3)log('🏁 Rakipler '+stolen+' teklifi kaptı. Hızlı ol!');
 S.con=S.con.filter(c=>c.st!=='x'&&c.st!=='fail'&&!(c.st==='done'&&c.dl<S.day-3));
 const offs=Object.values(S.off).reduce((a,b)=>a+b,0),want=4+Object.keys(S.hubs).length*2+level()+S.mgr.sales+(hasT('ai')?3:0)+offs+Math.round(adEff('con')*10);
 let n=ri(1,3)+Math.floor(S.mgr.sales/2)+(hasT('ai')?2:0)+ri(0,offs)+(R()<adEff('con')*2?1:0);while(n-->0&&openCons().length<want)genCon();
 if(level()>=2&&S.tn.length<3&&R()<.25)genTender();resolveTenders();
 if(S.day-S.usedDay>=7)genUsed();if(S.day-S.candD>=7)genCand();
 if(S.rs&&S.day>=S.rs.u){S.tech[S.rs.id]=1;const t=TECH.find(x=>x.id===S.rs.id);if(t.id==='saf')S.rep=cl(S.rep+5,0,100);log('🔬 Araştırma tamamlandı: '+t.n,'a');toast('🔬 '+t.n+' hazır!');sfx('lvl');S.rs=null}
 S.veh.filter(v=>v.st==='wait'||(v.st==='idle'&&v.line)).forEach(nextLeg);S.veh.filter(v=>v.st==='idle'&&v.ai).forEach(autoDispatch);
 genQuests();checkAch();scnCheck();
 S.hr.push(Math.round(S.dRev));S.hc.push(Math.round(S.dCost));if(S.hr.length>120){S.hr.shift();S.hc.shift()}
 S.lastRev=S.dRev;S.lastCost=S.dCost;S.dRev=0;S.dCost=0;
 S.hist.push(Math.round(S.cash));if(S.hist.length>120)S.hist.shift();
 if(S.cash<0)log('🚨 Kasa ekside! Kredi çek veya araç sat.','r');
 if(S.day%2===0)save();dirty=true}
function scnCheck(){const sc=SCN.find(x=>x.id===S.scn);if(!sc||!sc.goal||S.scnDone)return;
 if(sc.goal()){S.scnDone='win';S.cash+=sc.rw;log('🏆 Senaryo tamamlandı: '+sc.n+'!','y');sfx('ach');openM('🏆 Tebrikler!',`<div class="big" style="font-size:20px">${sc.n}</div><div>Senaryo tamamlandı! Ödül: <b class="gd">${fc(sc.rw)}</b>. Serbest oyunla devam edebilirsin.</div>`)}
 else if(S.day>=sc.days){S.scnDone='lose';log('⌛ Senaryo süresi doldu: '+sc.n,'r');openM('⌛ Süre doldu',`<div>${sc.n} hedefine ulaşılamadı. Oyuna serbest modda devam edebilirsin.</div>`)}}
function scnCard(){const sc=SCN.find(x=>x.id===S.scn);if(!sc||!sc.goal)return '';return `<div class="card" style="margin-bottom:9px"><div class="row"><b style="flex:1">🎯 Senaryo: ${sc.n}</b>${S.scnDone?`<span class="tag ${S.scnDone==='win'?'a':'r'}">${S.scnDone==='win'?'Tamamlandı':'Başarısız'}</span>`:`<span class="tag y">${Math.max(0,sc.days-S.day)} gün kaldı</span>`}</div><div class="mu">${sc.d}</div><b>${sc.prog()}</b></div>`}
let lastT=0;
function stepVeh(){for(const v of S.veh){if(v.st==='deliv'&&S.t>=v.until){v.st='idle';log('🆕 '+vname(v)+' teslim alındı ('+C(v.city).n+')','a');dirty=true;if(v.ai)autoDispatch(v)}
 if(v.st==='rest'&&S.t>=v.until){const c=crewOf(v);if(c)c.fat=Math.min(c.fat,30);nextLeg(v);dirty=true}
 let g=0;while(v.st==='move'&&S.t>=v.leg.e&&g++<20){arrive(v);dirty=true}}}
function simulate(days){const end=S.t+days;while(S.t<end){S.t=Math.min(end,S.t+.05);stepVeh();while(Math.floor(S.t)>S.day)daily()}}
let paused=false;
function loop(ts){const dt=Math.min(.25,(ts-(lastT||ts))/1000);lastT=ts;
 if(S&&S.speed>0&&!paused){S.t+=dt*S.speed/4;stepVeh();while(Math.floor(S.t)>S.day)daily()}
 if(S){if(dirty&&ts-lastRender>350&&cur!=='map')render();else tickUI();drawTop();if(cur==='map')drawMap()}
 requestAnimationFrame(loop)}
function offline(){if(!S||!S.rts||!S.speed)return;const days=Math.min(3,(Date.now()-S.rts)/60000/10);S.rts=Date.now();if(days<.1)return;const c0=S.cash,d0=S.tot.del,r0=S.tot.rev;simulate(days);dirty=true;
 openM('🌙 Sen yokken…',`<div><b>${fd(days)}</b> geçti (en fazla 3 gün; gerçek 10 dakika = 1 gün).</div><div class="st"><div>Teslimat<b>${S.tot.del-d0}</b></div><div>Gelir<b class="up">${fc(S.tot.rev-r0)}</b></div><div>Kasa değişimi<b class="${S.cash>=c0?'up':'dn'}">${fc(S.cash-c0)}</b></div></div>`)}
function tickUI(){document.querySelectorAll('[data-p]').forEach(e=>{const v=S.veh.find(x=>x.id==e.dataset.p);if(v&&v.leg){const p=cl((S.t-v.leg.s)/(v.leg.e-v.leg.s),0,1);e.style.width=(p*100)+'%'}})}
// ====================== ARAYÜZ ======================
const NAV=[['home','🏠','Ana ekran'],['map','🗺️','Harita'],['fleet','🚚','Filo'],['shop','🏪','Galeri'],['con','📦','Sözleşme'],['lines','🔁','Hatlar'],['hubs','🏢','Şubeler'],['trade','🏭','Depo'],
 ['bank','🏦','Banka'],['market','📈','Borsa'],['ads','📣','Pazarlama'],['staff','👥','Personel'],['tech','🔬','Ar-Ge'],['quest','🏆','Görevler'],['stats','📊','Rapor']];
function drawNav(){if(!S)return;const n=openCons().length,q=readyQuests(),tn=S.tn.filter(t=>!t.bid).length;document.getElementById('nav').innerHTML=NAV.map(x=>{const b=x[0]==='con'?n+tn:x[0]==='quest'?q:0;
 return `<div class="nb ${cur===x[0]?'on':''}" onclick="go('${x[0]}')"><i>${x[1]}</i>${x[2]}${b?`<span class="dot">${b}</span>`:''}</div>`}).join('');document.getElementById('nav').innerHTML=tx(document.getElementById('nav').innerHTML);drawTut()}
let topCache='';
function drawTop(){const lv=level(),p=(S.xp-lvlXp(lv))/(lvlXp(lv+1)-lvlXp(lv)),se=season();
 const h=`<div class="co"><b>${esc(S.name)}</b><small>● Seviye ${lv} · %${Math.floor(p*100)} · ⭐ İtibar ${Math.round(S.rep)} · ${ECO[S.eco.i][0]} · ${S.veh.length} araç</small></div>
 <div class="pill ${S.cash<0?'red':''}">💰 ${fc(S.cash)}</div>
 <div class="pill">${se[1]} ${S.day%30+1} ${MONTHS[Math.floor(S.day/30)%12]} Y${Math.floor(S.day/360)+1} · ${OPT.lang==='en'?DAYS[S.day%7]:DAYS[S.day%7].slice(0,3)}</div>
 <div class="spd">${[0,1,2,4].map(s=>`<b class="${S.speed===s?'on':''}" onclick="setSpd(${s})">${s?s+'x':'II'}</b>`).join('')}</div>
 <button class="ib" onclick="settings()">⚙️</button>`;if(h!==topCache){topCache=h;document.getElementById('top').innerHTML=tx(h)}}
function setSpd(s){S.speed=s}
function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
function go(p,o){cur=p;sub=o||{};document.getElementById('main').scrollTop=0;dirty=true;render();updTitle()}
function updTitle(){document.title=(!S||cur==='home')&&!document.getElementById('modal').classList.contains('on')?'root':'sub'}
window.onBack=function(){if(document.getElementById('modal').classList.contains('on'))closeM();else if(S)go('home')};
function render(){if(!S)return;document.documentElement.lang=OPT.lang==='en'?'en':'tr';lastRender=performance.now();dirty=false;drawNav();const mn=document.getElementById('main'),st=mn.scrollTop;
 mn.innerHTML=tx((SCR[cur]||SCR.home)());mn.scrollTop=st;if(cur==='home')drawChart();if(cur==='map')initMap();if(cur==='stats')drawBars()}
function drawTut(){let el=document.getElementById('tut');const t=S&&S.tut!=null&&S.tut<TUT.length?TUT[S.tut]:null;
 if(t){if(!el){el=document.createElement('div');el.id='tut';document.body.appendChild(el)}
  el.innerHTML=tx(`<div>${t[1]}</div><div class="row" style="margin-top:8px"><span class="mu" style="flex:1">${S.tut+1}/${TUT.length}</span><span class="btn s sm" onclick="S.tut=null;drawTut()">Geç</span>${t[0]?`<span class="btn s sm" onclick="go('${t[0]}')">Göster</span>`:''}<span class="btn sm" onclick="S.tut++;drawTut()">${S.tut<TUT.length-1?'İleri':'Bitir'}</span></div>`);
  document.querySelectorAll('.nb').forEach(n=>n.classList.toggle('hl',!!t[0]&&n.getAttribute('onclick')===`go('${t[0]}')`))}
 else{if(el)el.remove();document.querySelectorAll('.nb.hl').forEach(n=>n.classList.remove('hl'))}}
function toast(t){const d=document.createElement('div');d.textContent=tx(t);const w=document.getElementById('toast');w.appendChild(d);setTimeout(()=>d.remove(),2200);while(w.children.length>2)w.firstChild.remove()}
function openM(t,h){document.getElementById('mtt').textContent=tx(t);document.getElementById('mbd').innerHTML=tx(h);document.getElementById('modal').classList.add('on');updTitle()}
function closeM(){document.getElementById('modal').classList.remove('on');updTitle()}
function vstatus(v){if(v.st==='deliv')return `<span class="tag b">Teslimat · ${fd(v.until-S.t)}</span>`;if(v.st==='idle')return `<span class="tag">Boşta · ${C(v.city).n}${v.ai?' · 🤖':''}</span>`;
 if(v.st==='wait')return `<span class="tag r">⏸ Bekliyor · ${C(v.city).n}</span>`;if(v.st==='rest')return `<span class="tag b">😴 Mola · ${C(v.city).n}</span>`;
 const L=v.leg;return `<span class="tag ${L.con?'y':L.line?'a':'b'}">${L.con?'Sözleşme':L.line?'Hat':L.tr?'Sevkiyat':'Boş sefer'} · ${C(L.a).n} → ${C(L.b).n}</span>`}
function tripBar(v){if(v.st!=='move')return '';const L=v.leg,p=cl((S.t-L.s)/(L.e-L.s),0,1);return `<div class="trip"><div class="bar ${L.line?'g':''}"><i data-p="${v.id}" style="width:${p*100}%"></i></div><span class="mu">${fd(Math.max(0,L.e-S.t))}</span></div>`}
const em=m=>`<div class="em">${vsvg(m)}</div>`;
const SCR={};
SCR.home=()=>{const moving=S.veh.filter(v=>v.st==='move'),oc=openCons(),nw=netWorth(),net=S.lastRev-S.lastCost,wx=Object.entries(S.wx).filter(([r,w])=>w.u>S.day);
 return `<div class="hero"><div class="card cashc"><div class="row"><span class="lbl">Kasa</span><span class="tag ${ECO[S.eco.i][2]}">● Ekonomi: ${ECO[S.eco.i][0]} · ${S.eco.until-S.day} gün</span></div>
 <div class="big">${fm(S.cash)}</div><div class="${net>=0?'up':'dn'}">${net>=0?'▲':'▼'} ${fc(net)}/gün net · <span class="up">net değer ${fc(nw)}</span></div>
 <canvas class="chart" id="chart"></canvas>
 <div class="grid g4" style="margin-top:6px;border-top:1px solid var(--ln);padding-top:7px">
 <div><div class="lbl">Borç</div><b class="${S.loan?'dn':''}">${S.loan?fc(-S.loan):'—'}</b></div><div><div class="lbl">Aylık sabit</div><b>${fc(-(rentMonth()+salaryMonth()+insMonth()+storeMonth()))}</b></div>
 <div><div class="lbl">Günlük ekip</div><b>${fc(-crewDayTot())}</b></div><div><div class="lbl">Yakıt</div><b class="${fuelIdx()>1?'dn':'up'}">${(fuelIdx()*100).toFixed(0)}${S.fl&&S.fl.u>S.day?' 🔒':''}</b></div></div>
 <div style="margin-top:6px">${wx.length?wx.map(([r,w])=>`<span class="wx">${WX[w.k][1]} ${REG[r][0]}: ${WX[w.k][0]}</span>`).join(''):'<span class="wx">☀️ Hava açık</span>'}${(S.crisis||[]).filter(c=>c.u>S.day).map(c=>{const k=CRISES.find(x=>x.k===c.k);return `<span class="wx" style="border-color:#c5473a">${k.ic} ${c.reg?REG[c.reg][0]+': ':''}${k.n} · ${c.u-S.day} gün</span>`}).join('')}${S.strike?'<span class="wx" style="border-color:#c5473a">✊ GREV</span>':''}${Object.keys(S.ev).filter(evOn).map(k=>`<span class="wx">📰 ${{canal:'Süveyş tıkalı',strike:'Grev',air:'Kül bulutu',boom:'Navlun patlaması',pirate:'Korsan riski'}[k]}</span>`).join('')}</div></div>
 <div class="card" style="flex:1;display:flex;flex-direction:column;gap:7px"><div class="lbl">Bugün</div>
 <div class="grid g2">
  <div class="tile" onclick="go('con')"><div class="ic" style="background:#3b3220">📦</div><div><b>Sözleşmeler</b><span>${oc.length} açık teklif</span></div></div>
  <div class="tile" onclick="go('con',{f:'tn'})"><div class="ic" style="background:#3a2320">🔨</div><div><b>İhaleler</b><span>${S.tn.length} açık ihale</span></div></div>
  <div class="tile" onclick="go('fleet')"><div class="ic" style="background:#1b3a30">🚚</div><div><b>Filo</b><span>${S.veh.length} araç · ${moving.length} yolda</span></div></div>
  <div class="tile" onclick="go('trade')"><div class="ic" style="background:#1d2f4a">🏭</div><div><b>Depo & Ticaret</b><span>${Object.keys(S.wh).length} depo</span></div></div>
  <div class="tile" onclick="go('quest')"><div class="ic" style="background:#2c2348">🏆</div><div><b>Görevler</b><span>${readyQuests()} ödül hazır</span></div></div>
  <div class="tile" onclick="go('tech')"><div class="ic" style="background:#203a3a">🔬</div><div><b>Ar-Ge</b><span>${S.rs?'Araştırılıyor…':Object.keys(S.tech).length+'/'+TECH.length+' teknoloji'}</span></div></div>
 </div>
 <div class="cta" onclick="go('shop')"><div style="flex:1"><small>${M.length} MODEL · ${BRANDS.length} MARKA</small><b>Galeriyi keşfet →</b></div><span style="font-size:26px">🏪</span></div></div></div>
 <h2>Aktif seferler <small>· ${moving.length}</small><span class="sp"></span><span class="gd" onclick="go('fleet')">Tümü ›</span></h2>
 ${moving.length?`<div class="grid g3">${moving.slice(0,6).map(v=>`<div class="vc" onclick="vinfo(${v.id})"><div class="hd">${em(M[v.m])}<div class="t"><b>${vname(v)}</b><span>${C(v.leg.a).n} → ${C(v.leg.b).n}</span></div></div>${tripBar(v)}</div>`).join('')}</div>`
 :`<div class="empty">Şu an yolda araç yok. ${S.veh.length?'Sözleşmelerden iş al veya hat kur.':'Galeri\'den ilk aracını satın al!'}</div>`}
 <h2>Haberler</h2><div class="log">${S.log.slice(0,8).map(l=>`<div class="${l.c}"><span class="mu">Gün ${l.d}</span> · ${l.t}</div>`).join('')}</div>`};
function drawChart(){const c=document.getElementById('chart');if(!c)return;const w=c.clientWidth,h=c.clientHeight,dp=devicePixelRatio||1;c.width=w*dp;c.height=h*dp;const x=c.getContext('2d');x.scale(dp,dp);
 const d=S.hist.slice(-90);if(d.length<2)return;const mn=Math.min(...d),mx=Math.max(...d),r=mx-mn||1;x.beginPath();
 d.forEach((v,i)=>{const px=i/(d.length-1)*w,py=h-4-(v-mn)/r*(h-10);i?x.lineTo(px,py):x.moveTo(px,py)});x.strokeStyle='#35d39a';x.lineWidth=2.2;x.stroke();
 x.lineTo(w,h);x.lineTo(0,h);x.closePath();const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'rgba(53,211,154,.28)');g.addColorStop(1,'rgba(53,211,154,0)');x.fillStyle=g;x.fill()}
// ---------- FİLO ----------
SCR.fleet=()=>{const f=sub.f||'all';let vs=S.veh.filter(v=>f==='all'||M[v.m].cat===f);
 return `<div class="tabs">${[['all','Tümü']].concat(Object.keys(CATS).map(k=>[k,CATS[k].ic+' '+CATS[k].n])).map(t=>`<b class="${f===t[0]?'on':''}" onclick="go('fleet',{f:'${t[0]}'})">${t[1]} (${t[0]==='all'?S.veh.length:S.veh.filter(v=>M[v.m].cat===t[0]).length})</b>`).join('')}</div>
 ${vs.length?`<div class="grid g3">${vs.slice(0,sub.n||60).map(vcard).join('')}</div>${vs.length>(sub.n||60)?`<div class="row" style="margin-top:8px"><span class="btn s" onclick="go('fleet',{f:'${f}',n:${(sub.n||60)+60}})">⬇ Daha fazla göster (${vs.length-(sub.n||60)})</span></div>`:''}`:`<div class="empty">Bu kategoride aracın yok.<br><br><span class="btn" onclick="go('shop')">Galeriye git</span></div>`}`};
function vcard(v){const m=M[v.m],s=VS(v),u=v.up,cr=crewOf(v);return `<div class="vc" onclick="vinfo(${v.id})"><div class="hd">${em(m)}<div class="t"><b>${vname(v)}</b><span>#${v.id} · ${fn(s.cap)} ${unit(m)} · ${Math.round(s.spd)} km/s ${v.eq!=='std'?EQ[v.eq][2]:''}${u.gps?'📡':''}${u.eng+u.eff+u.cap?' ⬆'+(u.eng+u.eff+u.cap):''}${v.ai?' 🤖':''}</span></div></div>
 ${vstatus(v)}${v.line?`<span class="mu" style="font-size:11px">🔁 ${v.line.s.map(i=>C(i).n).join(' → ')} ⟲</span>`:''}${tripBar(v)}<div class="row" style="font-size:11.5px"><span class="mu">Durum</span><div class="bar g" style="flex:1"><i style="width:${v.cond}%;${v.cond<50?'background:var(--rd)':''}"></i></div><b>%${Math.round(v.cond)}</b>${cr?`<span class="${cr.fat>80?'dn':'mu'}">😴${Math.round(cr.fat)}</span>`:''}</div></div>`}
const UPG={eng:['Motor gücü','+%5 hız',3],eff:['Yakıt verimliliği','-%7 yakıt, +%5 menzil',3],cap:['Kapasite','+%6 kapasite',3],gps:['GPS takip','Arıza -%40, kaza riski -%50',1]};
function upCost(v,k){const l=v.up[k];return Math.round(M[v.m].price*[.05,.08,.12][l]*(k==='gps'?(hasT('tele')?.25:.5):1))}
function vinfo(id){const v=S.veh.find(x=>x.id===id);if(!v)return;const m=M[v.m],c=CATS[m.cat],s=VS(v),cr=crewOf(v);
 openM(c.ic+' '+vname(v)+' #'+v.id,`<div class="row">${em(m)}<div>${vstatus(v)} <span class="tag">${EQ[v.eq][2]} ${EQ[v.eq][0]}</span>${v.line?`<div class="mu" style="font-size:11px">🔁 ${v.line.s.map(i=>C(i).n).join(' → ')} ⟲</div>`:''}</div></div>${tripBar(v)}
 <div class="st"><div>Marka<b>${m.brand}</b></div><div>Kapasite<b>${fn(s.cap)} ${unit(m)}</b></div><div>Hız<b>${Math.round(s.spd)} km/s</b></div>
 <div>${m.fp?'Enerji':'Yakıt'}<b>${s.fuel.toFixed(2)} ${m.fp?'kWh':'L'}/km</b></div><div>Ekip/gün<b>${fc(vCrew(v))}</b></div><div>${m.range?'Menzil<b>'+fn(s.range)+' km</b>':'Güvenilirlik<b>%'+Math.round(m.rel*100)+'</b>'}</div>
 <div>Toplam km<b>${fn(v.km)}</b></div><div>Kazandırdı<b class="up">${fc(v.earned)}</b></div><div>Değeri<b>${fc(vval(v))}</b></div></div>
 <div class="row"><span class="mu">Kondisyon</span><div class="bar g" style="flex:1"><i style="width:${v.cond}%"></i></div><b>%${Math.round(v.cond)}</b></div>
 <div class="li"><div class="f"><b>👤 ${cr?cr.n+' '+'★'.repeat(cr.lvl):'—'}</b><span>${CREWT[m.cat]} · yorgunluk %${cr?Math.round(cr.fat):0}</span></div><span class="btn sm s" onclick="crewDlg(${v.id})">Değiştir</span></div>
 ${c.pax?'':`<div class="row" style="flex-wrap:wrap"><span class="mu">🤖 Otomatik iş:</span>${[[0,'Kapalı'],['profit','En kârlı'],['near','En yakın']].map(([k,n])=>`<span class="btn sm ${(v.ai||0)===k?'':'s'}" onclick="setAi(${v.id},${k?`'${k}'`:0})">${n}</span>`).join('')}</div>`}
 <label class="row"><input type="checkbox" style="width:auto" ${v.auto?'checked':''} onchange="S.veh.find(x=>x.id===${v.id}).auto=this.checked"> Şubeye varınca otomatik bakım (%60 altı)</label>
 <div class="row" style="flex-wrap:wrap">
 ${v.st==='idle'&&v.cond<99?`<span class="btn s" onclick="doService(${v.id})">🔧 Bakım (${fc(serviceCost(v))})</span>`:''}
 ${v.st==='idle'?`<span class="btn" onclick="lineDlg(${v.id})">🔁 Hat kur</span><span class="btn s" onclick="moveDlg(${v.id})">📍 Taşı</span><span class="btn s" onclick="upDlg(${v.id})">⬆️ Geliştir</span>`:''}
 ${v.line?`<span class="btn s" onclick="stopLine(${v.id})">⏹ Hattı durdur</span>`:''}
 ${v.st==='wait'?`<span class="btn r" onclick="cancelWait(${v.id})">✖ Görevi iptal et</span>`:''}
 ${v.st==='idle'?`<span class="btn r" onclick="sellV(${v.id})">💸 Sat (${fc(vval(v))})</span>`:''}</div>`)}
function setAi(id,k){const v=S.veh.find(x=>x.id===id);v.ai=k;if(k)autoDispatch(v);vinfo(id)}
function cancelWait(id){const v=S.veh.find(x=>x.id===id);dropLegs(v);v.line=null;v.st='idle';closeM();render()}
function crewDlg(id){const res=S.crew.filter(c=>!c.v);
 openM('👤 Ekip değiştir',`<div class="mu">Yedek ekipten birini seç. Mevcut ekip yedeğe geçer. Yeni personeli Personel ekranından işe alabilirsin.</div>`+(res.map(c=>`<div class="li"><div class="f"><b>${c.n} ${'★'.repeat(c.lvl)}</b><span>Yorgunluk %${Math.round(c.fat)} · deneyim ${Math.round(c.xp)} gün</span></div><span class="btn sm" onclick="swapCrew(${id},${c.id})">Ata</span></div>`).join('')||`<div class="empty">Yedek ekip yok.<br><br><span class="btn" onclick="closeM();go('staff')">Personel</span></div>`))}
function swapCrew(vid,cid){const v=S.veh.find(x=>x.id===vid),c=S.crew.find(x=>x.id===cid),o=crewOf(v);if(o)o.v=null;c.v=v.id;v.cr=c.id;vinfo(vid)}
function upDlg(id){const v=S.veh.find(x=>x.id===id),m=M[v.m];
 openM('⬆️ Geliştirme — '+vname(v),Object.keys(UPG).map(k=>{const l=v.up[k],mx=UPG[k][2],c=l<mx?upCost(v,k):0;return `<div class="li"><div class="f"><b>${UPG[k][0]} ${'●'.repeat(l)}${'○'.repeat(mx-l)}</b><span>${UPG[k][1]}</span></div>${l<mx?`<span class="btn sm ${S.cash<c?'dis':''}" onclick="doUp(${id},'${k}')">${fc(c)}</span>`:'<span class="tag y">MAKS</span>'}</div>`}).join('')+
 `<b>Ekipman / Römork</b><div class="mu">Özel yükler (soğuk zincir, akaryakıt, tehlikeli madde) uygun ekipman ister.</div>`+Object.keys(EQ).map(k=>{const c=Math.round(m.price*EQ[k][1]);return `<div class="li"><div class="f"><b>${EQ[k][2]} ${EQ[k][0]}</b><span>${k==='std'?'Genel yükler':CARGO.filter(x=>x[2]===k).map(x=>x[0]).join(', ')}</span></div>${v.eq===k?'<span class="tag a">Takılı</span>':`<span class="btn sm s ${S.cash<c?'dis':''}" onclick="doEq(${id},'${k}')">${c?fc(c):'Ücretsiz'}</span>`}</div>`}).join(''))}
function doUp(id,k){const v=S.veh.find(x=>x.id===id),c=upCost(v,k);if(S.cash<c)return;capex(c);v.up[k]++;sfx('buy');upDlg(id)}
function doEq(id,k){const v=S.veh.find(x=>x.id===id),c=Math.round(M[v.m].price*EQ[k][1]);if(S.cash<c)return;capex(c);v.eq=k;sfx('buy');upDlg(id)}
function doService(id){const v=S.veh.find(x=>x.id===id);if(S.cash<serviceCost(v))return toast('Yetersiz bakiye');service(v);closeM();render()}
function stopLine(id){const v=S.veh.find(x=>x.id===id);v.line=null;if(v.st==='wait'){dropLegs(v);v.st='idle'}toast('Hat durduruldu');closeM();render()}
function sellV(id){const v=S.veh.find(x=>x.id===id),p=vval(v),cr=crewOf(v);if(cr)cr.v=null;S.cash+=p;S.veh=S.veh.filter(x=>x!==v);log('💸 '+vname(v)+' satıldı: '+fc(p));sfx('cash');closeM();render();save()}
function moveDlg(id){const v=S.veh.find(x=>x.id===id),m=M[v.m];const ok=CITIES.filter(c=>c.i!==v.city&&feas(m.cat,v.city,c.i,VS(v)));
 openM('📍 Aracı taşı',ok.length?ok.map(c=>`<div class="li"><div class="f"><b>${c.n} ${S.hubs[c.i]?'🏢':''}</b><span>${fn(dist(v.city,c.i,m.cat))} km · ${fd(legDays(v,v.city,c.i))} · yakıt ${fc(fuelCost(v,dist(v.city,c.i,m.cat)))}</span></div><span class="btn sm" onclick="doMove(${id},${c.i})">Git</span></div>`).join(''):'<div class="empty">Gidilebilecek yer yok.</div>')}
function doMove(id,to){const v=S.veh.find(x=>x.id===id);v.legs=[{a:v.city,b:to}];nextLeg(v);closeM();render()}
function lineEst(v,a,b){const m=M[v.m],s=VS(v),c=CATS[m.cat],d=dist(a,b,m.cat),days=legDays(v,a,b),fee=c.sea?canalFees(a,b,s.cap).reduce((x,f)=>x+f[1],0):0,g=c.pax?s.cap*paxLoad(m.cat)*d*c.fare*(S.fare[m.cat]||1)*dif()[3]:s.cap*.75*d*c.rate*.75*payMul(m.cat);return {d,days,fee,net:g*.9-fuelCost(v,d)-fee-vCrew(v)*days}}
function lineDlg(id){const v=S.veh.find(x=>x.id===id),m=M[v.m],s=VS(v),hubs=Object.keys(S.hubs).map(Number);
 const pairs=[];hubs.forEach(a=>hubs.forEach(b=>{if(a<b&&feas(m.cat,a,b,s)&&feas(m.cat,v.city,a,s))pairs.push([a,b])}));
 pairs.sort((p,q)=>dist(q[0],q[1],m.cat)-dist(p[0],p[1],m.cat));
 const h=pairs.slice(0,40).map(([a,b])=>{const e=lineEst(v,a,b);return `<div class="li"><div class="f"><b>${C(a).n} ⇄ ${C(b).n}</b><span>${fn(e.d)} km · tek yön ${fd(e.days)} · tahmini net <b class="${e.net>0?'up':'dn'}">${fc(e.net/e.days)}/gün</b>${e.fee?' · kanal '+fc(e.fee):''}</span></div><span class="btn g sm" onclick="setRoute(${id},[${a},${b}])">Kur</span></div>`}).join('');
 openM('🔁 Hat kur — '+vname(v),`<div class="mu">Hatlar şubelerin arasında sürekli sefer yapar ve her varışta gelir getirir.</div><span class="btn s" onclick="RB=[];routeDlg(${id})">🧩 Çok duraklı rota oluştur</span>`+(h||`<div class="empty">Bu araç için uygun şube çifti yok. ${m.cat==='ship'||m.cat==='ferry'?'Limanlı':m.cat==='train'?'Demiryollu':''} ikinci bir şube aç.<br><br><span class="btn" onclick="closeM();go('hubs')">Şubeler</span></div>`))}
let RB=[];
function routeDlg(id){const v=S.veh.find(x=>x.id===id),m=M[v.m],s=VS(v),last=RB[RB.length-1],hubs=Object.keys(S.hubs).map(Number).filter(h=>!RB.includes(h)&&(last===undefined?feas(m.cat,v.city,h,s):feas(m.cat,last,h,s)));
 const ok=RB.length>=2&&feas(m.cat,RB[RB.length-1],RB[0],s);let tot=0;if(RB.length>1)for(let i=0;i<RB.length;i++)tot+=dist(RB[i],RB[(i+1)%RB.length],m.cat);
 openM('🧩 Rota — '+vname(v),`<div class="card"><b>${RB.length?RB.map(i=>C(i).n).join(' → ')+(RB.length>1?' → '+C(RB[0]).n:''):'Durak seç…'}</b><div class="mu">${RB.length>1?fn(tot)+' km tur':''}${RB.length>=2&&!ok?' · ⚠️ Son duraktan başa dönülemiyor':''}</div></div>
 <div class="row">${RB.length?`<span class="btn s sm" onclick="RB.pop();routeDlg(${id})">↩ Geri al</span>`:''}<span class="btn g sm ${ok?'':'dis'}" onclick="setRoute(${id},RB.slice())">💾 Rotayı kaydet</span></div>
 ${hubs.map(h=>`<div class="li"><div class="f"><b>🏢 ${C(h).n}</b><span>${last===undefined?'Başlangıç':fn(dist(last,h,m.cat))+' km'}</span></div><span class="btn sm" onclick="RB.push(${h});routeDlg(${id})">Ekle</span></div>`).join('')||'<div class="mu">Eklenebilecek şube yok.</div>'}`)}
function setRoute(id,st){const v=S.veh.find(x=>x.id===id);v.line={s:st};v.ai=0;v.legs=[];if(!st.includes(v.city))v.legs.push({a:v.city,b:st[0]});nextLeg(v);toast('🔁 Hat kuruldu');closeM();render()}
function setLine(id,a,b){setRoute(id,[a,b])}
// ---------- GALERİ ----------
SCR.shop=()=>{const lv=level();if(sub.c==='used')return shopTabs('used',lv)+`<div class="card mu" style="margin-bottom:9px">♻️ İkinci el pazarı her hafta yenilenir. Ucuzdur ama yıpranmıştır. Araç bulunduğu şehirde hemen teslim edilir.</div>
 <div class="grid g3">${S.used.map((u,i)=>{const m=M[u.m],lock=CATS[m.cat].lvl>lv;return `<div class="vc ${lock?'lock':''}"><div class="hd">${em(m)}<div class="t"><b>${m.brand.split(' ')[0]} ${m.name}</b><span>📍 ${C(u.city).n} · ${Math.round(u.age/360*10)/10} yaşında</span></div></div>
 <div class="st"><div>Kapasite<b>${fn(m.cap)} ${unit(m)}</b></div><div>Kondisyon<b class="${u.cond<50?'dn':''}">%${u.cond}</b></div><div>Sıfırı<b>${fc(m.price)}</b></div></div>
 <div class="row"><b class="gd" style="flex:1;font-size:15px">${fc(u.price)}</b><span class="btn sm ${lock||S.cash<u.price?'dis':''}" onclick="buyUsed(${i})">Satın al</span></div></div>`}).join('')||'<div class="empty">Pazar boş</div>'}</div>`;
 const cat=sub.c||'truck',bs=BRANDS.map((b,i)=>[b,i]).filter(x=>x[0][1]===cat),bi=sub.b!=null&&BRANDS[sub.b][1]===cat?sub.b:bs[0][1],B=BRANDS[bi],lock=CATS[cat].lvl>lv||(B[7]&&!hasT(B[7]));
 return shopTabs(cat,lv)+`<div class="tabs">${bs.map(([b,i])=>`<b class="${bi===i?'on':''}" onclick="go('shop',{c:'${cat}',b:${i}})">${b[0]}${b[7]&&!hasT(b[7])?' 🔒':''}</b>`).join('')}</div>
 ${lock?`<div class="card" style="margin-bottom:9px">🔒 ${B[7]&&!hasT(B[7])?'Bu seri için Ar-Ge\'de <b class="gd">'+TECH.find(t=>t.id===B[7]).n+'</b> araştırılmalı.':CATS[cat].n+' satın almak için <b class="gd">Seviye '+CATS[cat].lvl+'</b> gerekli.'}</div>`:''}
 <div class="card" style="margin-bottom:9px"><div class="row"><span style="width:14px;height:14px;border-radius:4px;background:${B[6]}"></span><b style="font-size:16px;flex:1">${B[0]}</b><span class="tag">${B[2]}</span><span class="tag a">Güvenilirlik %${Math.round(B[4]*100)}</span></div></div>
 <div class="grid g3 ${lock?'lock':''}">${M.filter(m=>m.bi===bi).map(m=>`<div class="vc"><div class="hd">${em(m)}<div class="t"><b>${m.name}</b><span>${m.brand} · Sınıf ${m.tier+1}</span></div></div>
 <div class="st"><div>Kapasite<b>${fn(m.cap)} ${unit(m)}</b></div><div>Hız<b>${m.spd} km/s</b></div><div>${m.fp?'Enerji':'Yakıt'}<b>${m.fuel} ${m.fp?'kWh':'L'}/km</b></div>
 <div>Ekip<b>${CATS[m.cat].crew+(m.cat==='ship'?m.tier*2:0)} kişi</b></div><div>Ekip/gün<b>${fc(m.crewDay)}</b></div><div>${m.range?'Menzil<b>'+fn(m.range)+' km</b>':'Teslim<b>'+CATS[m.cat].deliv+' gün</b>'}</div></div>
 <div class="row"><b class="gd" style="flex:1;font-size:15px">${fc(m.price)}</b><span class="btn sm ${lock||S.cash<m.price?'dis':''}" onclick="buyDlg(${m.id})">Satın al</span></div></div>`).join('')}</div>`};
function shopTabs(c,lv){return `<div class="tabs">${Object.keys(CATS).map(k=>`<b class="${c===k?'on':''}" onclick="go('shop',{c:'${k}'})">${CATS[k].ic} ${CATS[k].n} ${CATS[k].lvl>lv?'🔒':''}</b>`).join('')}<b class="${c==='used'?'on':''}" onclick="go('shop',{c:'used'})">♻️ İkinci el</b></div>`}
function hubOk(cat,h){return CATS[cat].sea?C(h).port&&!!C(h).wp:cat==='train'?C(h).rail:true}
function buyDlg(mid){const m=M[mid],ok=Object.keys(S.hubs).map(Number).filter(h=>hubOk(m.cat,h));
 openM('🛒 '+m.brand+' '+m.name,`<div class="row">${em(m)}<div>Fiyat: <b class="gd">${fm(m.price)}</b> · Teslimat ${CATS[m.cat].deliv} gün</div></div><div class="mu">Teslim alınacak şubeyi seç:</div>`+
 (ok.length?ok.map(h=>`<div class="li"><div class="f"><b>🏢 ${C(h).n}</b><span>${C(h).port?'⚓ Liman ':''}${C(h).rail?'🛤️ Demiryolu ':''}✈️ Havalimanı</span></div><span class="btn sm" onclick="buy(${mid},${h})">Buraya teslim</span></div>`).join(''):`<div class="empty">Bu araç için uygun şuben yok (${m.cat==='ship'?'limanlı':'demiryollu'} şube gerekli).<br><br><span class="btn" onclick="closeM();go('hubs')">Şube aç</span></div>`))}
function newV(mid,city,o){const v=Object.assign({id:S.seq++,m:mid,city,cond:100,km:0,bought:S.day,st:'idle',until:0,legs:[],leg:null,line:null,earned:0,spent:0,auto:true,up:{eng:0,eff:0,cap:0,gps:0},eq:'std',ai:S.autoNew&&!CATS[M[mid].cat].pax?'profit':0},o);
 const fr=S.crew.find(c=>!c.v),cr=fr||newCrew(1);if(!fr)S.crew.push(cr);cr.v=v.id;v.cr=cr.id;S.veh.push(v);S.tot.bought++;return v}
function buy(mid,h){const m=M[mid];if(S.cash<m.price)return toast('Yetersiz bakiye');capex(m.price);
 newV(mid,h,{st:'deliv',until:S.t+CATS[m.cat].deliv*(S.veh.length?1:.25)});log('🛒 '+m.brand+' '+m.name+' sipariş edildi ('+C(h).n+').');toast('🛒 Sipariş verildi!');sfx('buy');checkAch();closeM();render();save()}
function buyUsed(i){const u=S.used[i];if(!u||S.cash<u.price)return;capex(u.price);newV(u.m,u.city,{cond:u.cond,bought:S.day-u.age});S.used.splice(i,1);log('♻️ İkinci el '+M[u.m].name+' alındı ('+C(u.city).n+').');sfx('buy');checkAch();render();save()}
// ---------- SÖZLEŞMELER ----------
SCR.con=()=>{const f=sub.f||'open',lv=level(),T=`<div class="tabs"><b class="${f==='open'?'on':''}" onclick="go('con',{f:'open'})">Açık teklifler (${openCons().length})</b><b class="${f==='act'?'on':''}" onclick="go('con',{f:'act'})">Devam eden (${S.con.filter(c=>c.st==='active').length})</b><b class="${f==='tn'?'on':''}" onclick="go('con',{f:'tn'})">🔨 İhaleler (${S.tn.length})</b><b class="${f==='cl'?'on':''}" onclick="go('con',{f:'cl'})">🤝 Müşteriler</b></div>`;
 if(f==='tn')return T+`<div class="card mu" style="margin-bottom:9px">🔨 İhalelerde en düşük teklifi veren kazanır. Yüksek itibar teklifini avantajlı kılar. Kazanırsan birden çok seferlik garantili sözleşme alırsın; yapmazsan ceza ödersin.</div>`+
  (S.tn.length?`<div class="grid g2">${S.tn.map(t=>`<div class="vc"><div class="hd"><div class="em" style="font-size:24px">${CATS[t.cat].ic}</div><div class="t"><b>${C(t.o).n} → ${C(t.d).n}</b><span>${CLIENTS[t.cl]} · ${t.trips} sefer × ${fn(t.tons)} t ${t.cargo}</span></div></div>
  <div class="row"><span class="tag">Bütçe ${fc(t.max)}</span><span class="tag y">Kapanış: ${t.close-S.day} gün</span>${t.bid?`<span class="tag a">Teklifin: ${fc(t.bid)}</span>`:''}</div>
  <div class="row">${[1,.95,.9,.85,.8,.75].map(x=>`<span class="btn sm ${t.bid?'s':''}" onclick="bid(${t.id},${x})">%${x*100}</span>`).join('')}</div></div>`).join('')}</div>`:'<div class="empty">Açık ihale yok. (Seviye 2+)</div>');
 if(f==='cl')return T+`<div class="card mu" style="margin-bottom:9px">🤝 Zamanında teslimat müşteri sadakatini artırır. Sadık müşteriler (60+) daha yüksek ödeme ve rakiplerin alamayacağı ⭐ VIP teklifler gönderir.</div>
  <div class="grid g3">${CLIENTS.map((n,i)=>`<div class="vc"><b>${n}</b><div class="row"><div class="bar g" style="flex:1"><i style="width:${S.cl[i]}%"></i></div><b>${Math.round(S.cl[i])}</b></div><span class="mu">${S.cl[i]>=60?'⭐ Sadık müşteri':S.cl[i]>=30?'Düzenli müşteri':'Yeni müşteri'} · ödeme +%${Math.round(S.cl[i]/2.5)}</span></div>`).join('')}</div>`;
 const list=S.con.filter(c=>f==='open'?c.st==='open':c.st==='active');list.sort((a,b)=>b.pay-a.pay);
 return T+(list.length?`<div class="grid g2">${list.map(c=>{const el=f==='open'?eligible(c).length:0,lock=CATS[c.cat].lvl>lv,mm=c.stg.length>1;
 return `<div class="vc" ${c.vip?'style="border-color:#7a6020"':''}><div class="hd"><div class="em" style="font-size:24px">${CATS[c.cat].ic}</div><div class="t"><b>${C(c.o).n} → ${C(c.d).n}${mm?' <span class="mu">⇢ '+C(c.fd).n+'</span>':''}</b><span>${fn(c.tons)} t ${c.cargo} · ${fn(dist(c.o,c.d,c.cat))} km · ${CLIENTS[c.cl]}</span></div>
 <b class="up" style="font-size:15px">${fc(c.pay)}</b></div>
 <div class="row" style="flex-wrap:wrap;gap:5px">${c.vip?'<span class="tag y">⭐ VIP</span>':''}${c.tender?'<span class="tag y">🔨 İhale</span>':''}${c.urgent?'<span class="tag r">⚡ ACİL</span>':''}${mm?`<span class="tag b">🔀 Aşama ${c.si+1}/${c.stg.length}</span>`:''}${c.eq!=='std'?`<span class="tag r">${EQ[c.eq][2]} ${EQ[c.eq][0]}</span>`:''}<span class="tag">⏳ ${Math.max(0,c.dl-S.day)} gün</span>${c.st==='open'&&!c.tender&&!mm?`<span class="tag">İlan: ${c.exp-S.day} gün</span>`:''}<span class="tag b">${CATS[c.cat].n}</span></div>
 ${c.st==='open'?`<div class="row"><span class="mu" style="flex:1">${lock?'🔒 Seviye '+CATS[c.cat].lvl+' gerekli':el?el+' uygun araç':'Uygun boşta araç yok'}</span><span class="btn sm ${el&&!lock?'g':'dis'}" onclick="conDlg(${c.id})">Kabul et</span></div>`
 :(()=>{const v=S.veh.find(x=>x.id===c.v);return v?`<div class="mu">${vname(v)}</div>`+tripBar(v):''})()}</div>`}).join('')}</div>`
 :`<div class="empty">${f==='open'?'Şu an açık teklif yok. Yeni şubeler açarak daha çok teklif al.':'Devam eden sözleşme yok.'}</div>`)};
function conDlg(id){const c=S.con.find(x=>x.id===id),vs=eligible(c),st=settle(c.pay,c.fo,c.fd);S.tot.tax-=c.pay*st.fx*(st.tax+st.cus);
 openM('📦 '+C(c.o).n+' → '+C(c.d).n,`<div><b>${fn(c.tons)} t ${c.cargo}</b> · ${CLIENTS[c.cl]} · Son teslim: ${Math.max(0,c.dl-S.day)} gün</div>
 <div class="st"><div>Brüt ödeme<b>${fc(c.pay)}</b></div><div>Döviz kuru (${REG[C(c.fd).reg][1]})<b>×${st.fx.toFixed(3)}</b></div><div>Vergi + gümrük<b class="dn">${pct(st.tax+st.cus)}</b></div><div>Net tahmini<b class="up">${fc(st.net)}</b></div></div>
 ${c.stg.length>1?`<div class="mu">🔀 Aktarmalı: ${c.stg.map(s=>CATS[s.cat].ic+' '+C(s.o).n+'→'+C(s.d).n).join(' ⇢ ')}</div>`:''}
 <div class="mu">Gönderilecek aracı seç (başka şehirdekiler önce yükleme noktasına boş gider):</div>`+
 vs.map(v=>{const m=M[v.m];let t=legDays(v,c.o,c.d),dd=dist(c.o,c.d,m.cat),f0=fuelCost(v,dd)+(m.cat==='ship'?canalFees(c.o,c.d,VS(v).cap).reduce((s,f)=>s+f[1],0):0);if(v.city!==c.o){t+=legDays(v,v.city,c.o);f0+=fuelCost(v,dist(v.city,c.o,m.cat))}
  const late=S.t+t>c.dl+1;return `<div class="li"><div class="f"><b>${CATS[m.cat].ic} ${vname(v)} #${v.id}</b><span>${C(v.city).n} · ${fn(VS(v).cap)} t · ${fd(t)} ${late?'<b class="dn">GECİKİR</b>':'<b class="up">zamanında</b>'} · yakıt/kanal ${fc(f0)}</span></div><span class="btn g sm" onclick="assign(${c.id},${v.id})">Gönder</span></div>`}).join(''))}
// ---------- HATLAR ----------
SCR.lines=()=>{const ls=S.veh.filter(v=>v.line),idle=S.veh.filter(v=>v.st==='idle'&&!v.line);
 return `<div class="card mu" style="margin-bottom:9px">🔁 Hatlar, araçlarının şubeler arasında otomatik ve sürekli sefer yapmasını sağlar. Çok duraklı rotalar da kurabilirsin. Yolcu araçları (otobüs, feribot, yolcu uçağı) yalnızca hatlarda çalışır.</div>
 <h2>🎫 Bilet fiyatları</h2><div class="grid g3">${['bus','ferry','pax'].map(k=>`<div class="vc"><b>${CATS[k].ic} ${CATS[k].n}</b><div class="row"><span class="btn sm s" onclick="setFare('${k}',-.05)">−</span><b style="flex:1;text-align:center">%${Math.round(S.fare[k]*100)}</b><span class="btn sm s" onclick="setFare('${k}',.05)">+</span></div><span class="mu">Tahmini doluluk %${Math.round(paxLoad(k)*100)}</span></div>`).join('')}</div>
 <h2>Aktif hatlar <small>· ${ls.length}</small></h2>${ls.length?`<div class="grid g3">${ls.map(vcard).join('')}</div>`:'<div class="empty">Henüz hat yok.</div>'}
 <h2>Boştaki araçlar <small>· ${idle.length}</small></h2>${idle.length?`<div class="grid g3">${idle.map(v=>`<div class="vc"><div class="hd">${em(M[v.m])}<div class="t"><b>${vname(v)}</b><span>${C(v.city).n}</span></div></div><span class="btn g sm" onclick="lineDlg(${v.id})">Hat kur</span></div>`).join('')}</div>`:'<div class="empty">Boşta araç yok.</div>'}`};
function setFare(k,d){S.fare[k]=cl(Math.round((S.fare[k]+d)*100)/100,.5,2);render()}
// ---------- ŞUBELER ----------
const LANDN={EA:'Avrasya/Afrika',AM:'Amerika',JP:'Japonya',AU:'Avustralya',ID:'Endonezya',PH:'Filipinler',NZ:'Yeni Zelanda'};
SCR.hubs=()=>{const r=sub.r||'all';return `<div class="card mu" style="margin-bottom:9px">🏢 Şubeler sözleşme teklifi getirir, hat kurmanı, depo açmanı ve araç teslim almanı sağlar. Gemi ve feribot için limanlı, tren için demiryollu şube gerekir.</div>
 <h2>🏛️ Bölge ofisleri</h2><div class="grid g4">${Object.keys(REG).map(k=>{const l=S.off[k]||0,has=Object.keys(S.hubs).some(h=>C(+h).reg===k),c=OFFC[l+1];return `<div class="vc"><b>${REG[k][0]}</b><span class="mu" style="font-size:11px">Sv ${l}/3 · vergi -%${l*20} · kira -%${l*15}</span>${l<3?`<span class="btn sm ${!has||S.cash<c?'dis':''}" onclick="buyOff('${k}')">${l?'Büyüt':'Aç'} ${fc(c)}</span>`:'<span class="tag y">MAKS</span>'}</div>`}).join('')}</div>
 <div class="mu" style="font-size:11px;margin:4px 0">Ofis, bölgede vergiyi %20 ve şube kirasını %15 düşürür, teklif sayısını artırır (seviye başına). Aylık gider 30 B $/seviye. Bölgede şube gerekir.</div>
 <h2>🏙️ Şehirler</h2><div class="tabs">${[['all','Tümü']].concat(Object.keys(REG).map(k=>[k,REG[k][0]])).map(t=>`<b class="${r===t[0]?'on':''}" onclick="go('hubs',{r:'${t[0]}'})">${t[1]}</b>`).join('')}</div>
 <div class="grid g3">${CITIES.filter(c=>r==='all'||c.reg===r).sort((a,b)=>(S.hubs[b.i]?1:0)-(S.hubs[a.i]?1:0)).map(c=>{const own=S.hubs[c.i],n=S.veh.filter(v=>v.city===c.i&&v.st!=='move').length,w=wxAt(c.i);
 return `<div class="vc" ${own?'style="border-color:#7a6020"':''}><div class="hd"><div class="em" style="font-size:24px">${own?'🏢':'🏙️'}</div><div class="t"><b>${c.n}</b><span>${REG[c.reg][0]} · ${LANDN[c.land]}</span></div></div>
 <div class="row" style="gap:4px;flex-wrap:wrap"><span class="chip">✈️</span>${c.port?'<span class="chip">⚓ Liman</span>':''}${c.rail?'<span class="chip">🛤️ Demiryolu</span>':''}${S.wh[c.i]?'<span class="chip">🏭 Depo</span>':''}${w?`<span class="chip">${WX[w.k][1]} ${WX[w.k][0]}</span>`:''}${blocked(c.i,'truck')?'<span class="chip">⚔️ Kapalı</span>':''}</div>
 ${own?`<div class="row"><span class="tag y">Senin şuben</span><span class="mu">${n} araç burada</span></div><div class="row" style="flex-wrap:wrap;gap:4px">${c.port&&c.wp?termBtn(c.i,'p'):''}${termBtn(c.i,'a')}</div>`:`<div class="row"><b class="gd" style="flex:1">${fc(c.cost)}</b><span class="btn sm ${S.cash<c.cost?'dis':''}" onclick="buyHub(${c.i})">Şube aç</span></div><span class="mu" style="font-size:11px">Kira ${fc(c.cost*.012)}/ay</span>`}</div>`}).join('')}</div>`};
function termBtn(i,k){const l=termL(i,k),cost=TERM[k][2]*Math.pow(2,l),inc=TERM[k][3]*cl(C(i).cost/1.5e6,.4,2.5);
 return (l?`<span class="chip">${TERM[k][1]} Sv${l} · +${fc(inc*l)}/gün</span>`:'')+(l<3?`<span class="btn sm s ${S.cash<cost||level()<5?'dis':''}" onclick="buyTerm(${i},'${k}')">${TERM[k][1]} ${l?'Sv'+(l+1):TERM[k][0]} ${fc(cost)}</span>`:'')}
function buyTerm(i,k){if(level()<5)return toast('Terminal için Seviye 5 gerekli');const l=termL(i,k),cost=TERM[k][2]*Math.pow(2,l);if(l>=3||S.cash<cost)return;capex(cost);const t=S.term[i]=S.term[i]||{p:0,a:0,inv:0};t[k]=l+1;t.inv+=cost;log(TERM[k][1]+' '+C(i).n+' '+TERM[k][0]+' seviye '+(l+1)+'!','a');sfx('buy');checkAch();render()}
function buyOff(k){const l=S.off[k]||0,c=OFFC[l+1];if(l>=3||S.cash<c||!Object.keys(S.hubs).some(h=>C(+h).reg===k))return;capex(c);S.off[k]=l+1;log('🏛️ '+REG[k][0]+' bölge ofisi seviye '+(l+1)+'.','a');sfx('buy');render()}
function buyHub(i){const c=C(i);if(S.cash<c.cost)return toast('Yetersiz bakiye');capex(c.cost);S.hubs[i]=1;S.xp+=8;log('🏢 '+c.n+' şubesi açıldı!','a');toast('🏢 '+c.n+' şubesi açıldı');sfx('buy');for(let k=0;k<3;k++)genCon();checkAch();render();save()}
// ---------- DEPO & TİCARET ----------
SCR.trade=()=>{const hs=Object.keys(S.hubs).map(Number);let ci=sub.ci!=null&&S.hubs[sub.ci]?sub.ci:hs[0];const w=S.wh[ci];
 const T=`<div class="card mu" style="margin-bottom:9px">🏭 Mal fiyatları şehirden şehre değişir. Ucuz yerden al, depoda beklet, kendi araçlarınla pahalı şehre sevk et ve sat. Fiyatlar her gün oynar.</div>
 <div class="tabs">${hs.map(h=>`<b class="${ci===h?'on':''}" onclick="go('trade',{ci:${h}})">${S.wh[h]?'🏭 ':''}${C(h).n}</b>`).join('')}</div>`;
 if(!w)return T+`<div class="card"><b>${C(ci).n}</b> şubesinde depo yok.<br><br><span class="btn ${S.cash<150e3?'dis':''}" onclick="buildWh(${ci})">🏭 Depo kur (${fc(150e3)} · 1.000 t)</span></div>
  <h2>${C(ci).n} piyasa fiyatları</h2>`+priceTable(ci,false);
 const used=whUsed(ci),cap=whCap(ci),uc=150e3*Math.pow(3,w.lvl);
 return T+`<div class="card"><div class="row"><b style="flex:1">🏭 ${C(ci).n} deposu · Seviye ${w.lvl}</b>${w.lvl<6?`<span class="btn sm ${S.cash<uc?'dis':''}" onclick="upWh(${ci})">⬆️ Büyüt ${fc(uc)}</span>`:''}</div>
 <div class="row"><div class="bar g" style="flex:1"><i style="width:${used/cap*100}%"></i></div><b>${fn(used)} / ${fn(cap)} t</b></div><span class="mu">Depolama gideri ${hasT('wh')?'0,25':'0,5'} $/t/ay</span></div>
 <h2>Piyasa & stok</h2>`+priceTable(ci,true)};
function priceTable(ci,own){const w=S.wh[ci],whs=Object.keys(S.wh).map(Number).filter(x=>x!==ci);
 return `<table class="t"><tr><th>MAL</th><th>FİYAT/t</th><th>STOK</th><th>EN İYİ SATIŞ</th><th></th></tr>${COMS.map((c,k)=>{const p=cprice(ci,k),st=w?(w.st[k]||0):0;let best=null;whs.forEach(x=>{const q=cprice(x,k);if(!best||q>best[1])best=[x,q]});
 return `<tr><td>${c[1]} ${c[0]}${c[3]?' <span class="mu">('+EQ[c[3]][0]+')</span>':''}</td><td><b>${fn(p)} $</b></td><td>${fn(st)} t</td><td>${best?`${C(best[0]).n} <b class="${best[1]>p?'up':'dn'}">${best[1]>p?'+':''}${Math.round((best[1]/p-1)*100)}%</b>`:'<span class="mu">—</span>'}</td>
 <td>${own?`<span class="btn sm g" onclick="tradeC(${ci},${k},100)">+100</span> <span class="btn sm g" onclick="tradeC(${ci},${k},1000)">+1B</span> ${st?`<span class="btn sm s" onclick="tradeC(${ci},${k},-${st})">Sat</span> <span class="btn sm" onclick="shipDlg(${ci},${k})">🚚</span>`:''}`:''}</td></tr>`}).join('')}</table>`}
function buildWh(ci){if(S.cash<150e3)return;capex(150e3);S.wh[ci]={lvl:1,st:{}};log('🏭 '+C(ci).n+' deposu kuruldu.','a');sfx('buy');checkAch();render()}
function upWh(ci){const w=S.wh[ci],c=150e3*Math.pow(3,w.lvl);if(S.cash<c)return;capex(c);w.lvl++;sfx('buy');render()}
function tradeC(ci,k,t){const w=S.wh[ci],p=cprice(ci,k);if(t>0){t=Math.min(t,whCap(ci)-whUsed(ci),Math.floor(S.cash/p));if(t<=0)return toast('Depo dolu veya bakiye yetersiz');S.cash-=p*t;w.st[k]=(w.st[k]||0)+t;toast(`🛒 ${fn(t)} t ${COMS[k][0]} alındı`)}
 else{t=Math.min(-t,w.st[k]||0);const g=p*t*.98;earn(g);w.st[k]-=t;toast(`💰 ${fn(t)} t satıldı: ${fc(g)}`);sfx('cash')}render()}
function shipDlg(ci,k){const dests=Object.keys(S.wh).map(Number).filter(x=>x!==ci);
 openM('🚚 Sevkiyat: '+COMS[k][0],dests.length?`<div class="mu">Hedef depoyu seç:</div>`+dests.map(d=>`<div class="li"><div class="f"><b>🏭 ${C(d).n}</b><span>Fiyat ${fn(cprice(d,k))} $/t (burada ${fn(cprice(ci,k))}) · boş ${fn(whCap(d)-whUsed(d))} t</span></div><span class="btn sm" onclick="shipDlg2(${ci},${k},${d})">Seç</span></div>`).join(''):'<div class="empty">Sevkiyat için ikinci bir depo kur.</div>')}
function shipDlg2(ci,k,d){const st=S.wh[ci].st[k]||0,eq=COMS[k][3]||'std',vs=S.veh.filter(v=>['truck','train','ship','plane'].some(cat=>vOk(v,cat,1,eq,ci,d)));
 openM('🚚 '+C(ci).n+' → '+C(d).n,`<div class="mu">Stok: ${fn(st)} t ${COMS[k][0]}. Araç kapasitesi kadar yüklenir.</div>`+(vs.map(v=>{const t=Math.min(st,VS(v).cap);return `<div class="li"><div class="f"><b>${CATS[M[v.m].cat].ic} ${vname(v)}</b><span>${C(v.city).n} · ${fn(t)} t yükler · ${fd(legDays(v,ci,d)+(v.city!==ci?legDays(v,v.city,ci):0))}</span></div><span class="btn g sm" onclick="doShip(${ci},${k},${d},${v.id})">Gönder</span></div>`}).join('')||`<div class="empty">Uygun boşta araç yok${eq!=='std'?' ('+EQ[eq][0]+' ekipmanı gerekli)':''}.</div>`))}
function doShip(ci,k,d,vid){const v=S.veh.find(x=>x.id===vid),w=S.wh[ci],t=Math.min(w.st[k]||0,VS(v).cap);if(t<=0)return;w.st[k]-=t;v.line=null;v.legs=[];if(v.city!==ci)v.legs.push({a:v.city,b:ci});v.legs.push({a:ci,b:d,tr:{k,t}});nextLeg(v);toast('🚚 Sevkiyat başladı');closeM();render()}
// ---------- BANKA ----------
SCR.bank=()=>{const lim=credit(),av=Math.max(0,lim-S.loan),fl=S.fl&&S.fl.u>S.day;
 return `<div class="grid g3"><div class="card"><div class="lbl">Borç</div><div class="big" style="font-size:22px">${fm(S.loan)}</div></div>
 <div class="card"><div class="lbl">Kredi limiti</div><div class="big" style="font-size:22px">${fc(lim)}</div><span class="mu">Net değerin %50'si</span></div>
 <div class="card"><div class="lbl">Faiz</div><div class="big" style="font-size:22px">%${(interest()*100).toFixed(3)}/gün</div><span class="mu">Günlük ${fc(S.loan*interest())}</span></div></div>
 <h2>Kredi çek</h2><div class="row" style="flex-wrap:wrap">${[0.1,0.25,0.5,1].map(p=>{const a=Math.floor(av*p/1000)*1000;return `<span class="btn g ${a<1000?'dis':''}" onclick="borrow(${a})">+${fc(a)}</span>`}).join('')}</div>
 <h2>Borç öde</h2><div class="row" style="flex-wrap:wrap">${[0.1,0.25,0.5,1].map(p=>{const m=Math.min(S.loan,Math.max(0,S.cash)),a=p===1?Math.floor(m):Math.floor(m*p/1000)*1000;return `<span class="btn s ${a<=0?'dis':''}" onclick="repay(${a})">-${fc(a)}</span>`}).join('')}</div>
 <h2>🛡️ Sigorta</h2><div class="grid g2">
 <div class="vc"><b>Araç sigortası</b><span class="mu">Kaza onarımı ve korsan fidyesinin %90'ını karşılar.</span><div class="row"><span style="flex:1">Prim: <b>${fc(fleetVal()*.0025)}/ay</b></span><span class="btn sm ${S.ins.v?'r':'g'}" onclick="S.ins.v=${S.ins.v?0:1};render()">${S.ins.v?'İptal et':'Poliçe al'}</span></div></div>
 <div class="vc"><b>Kargo sigortası</b><span class="mu">Kaybolan yükün %70'ini öder, tazminat cezasını kaldırır.</span><div class="row"><span style="flex:1">Prim: <b>${fc(Math.max(5000,S.mConRev*.015))}/ay</b></span><span class="btn sm ${S.ins.c?'r':'g'}" onclick="S.ins.c=${S.ins.c?0:1};render()">${S.ins.c?'İptal et':'Poliçe al'}</span></div></div></div>
 <h2>⛽ Yakıt anlaşması</h2><div class="card">${fl?`🔒 Yakıt fiyatı <b>${(S.fl.p*100).toFixed(0)}</b> endeksinde sabit · ${S.fl.u-S.day} gün kaldı`:`Güncel endeks <b>${(S.fuel*100).toFixed(0)}</b>. Fiyatı sabitle, ani zamlardan korun.<div class="row" style="margin-top:7px"><span class="btn s" onclick="lockFuel(30,1.04)">30 gün @ ${(S.fuel*104).toFixed(0)}</span><span class="btn s" onclick="lockFuel(90,1.08)">90 gün @ ${(S.fuel*108).toFixed(0)}</span></div>`}</div>
 <h2>💱 Döviz & vergiler</h2><table class="t"><tr><th>BÖLGE</th><th>PARA</th><th>KUR ENDEKSİ</th><th>VERGİ*</th></tr>${Object.keys(REG).map(k=>`<tr><td>${REG[k][0]}</td><td>${REG[k][1]}</td><td><b class="${S.fx[k]>=1?'up':'dn'}">${S.fx[k].toFixed(3)}</b></td><td>${pct(REG[k][2]*.4)}</td></tr>`).join('')}</table>
 <div class="mu" style="margin-top:5px">* Gelirler varış bölgesinin parasıyla ödenir. Bölgeler arası taşımada +%3 gümrük${hasT('block')?' (blokzincir ile %1,2)':''}. Ödenen toplam vergi: ${fc(S.tot.tax)}</div>`};
function borrow(a){S.loan+=a;S.cash+=a;log('🏦 '+fc(a)+' kredi çekildi.');render()}
function repay(a){a=Math.min(a,S.loan,S.cash);S.loan-=a;S.cash-=a;log('🏦 '+fc(a)+' borç ödendi.');render()}
function lockFuel(d,f){S.fl={p:S.fuel*f,u:S.day+d};log('⛽ Yakıt anlaşması: '+d+' gün sabit fiyat.');render()}
// ---------- BORSA ----------
function valuation(){return Math.max(1e6,netWorth()*1.3)}
SCR.market=()=>{const val=valuation(),all=[[S.name,netWorth(),'#f4bf45',1]].concat(S.rv.map((r,i)=>[RIV[i][0],r.nw,RIV[i][1],0,r.acq])).filter(x=>!x[4]).sort((a,b)=>b[1]-a[1]);
 return `<div class="grid g2"><div class="card"><div class="lbl">Şirketin</div><b style="font-size:17px">${esc(S.name)}</b><div class="st" style="margin-top:6px"><div>Piyasa değeri<b>${fc(val)}</b></div><div>Halka açık<b>%${Math.round(S.pub*100)}</b></div><div>Senin payın<b>%${Math.round((1-S.pub)*100)}</b></div></div>
 <div class="row" style="margin-top:7px;flex-wrap:wrap"><span class="btn g ${S.pub>=.49||level()<4?'dis':''}" onclick="ipo()">📈 %10 halka arz (+${fc(val*.1)})</span><span class="btn s ${S.pub<=0||S.cash<val*.11?'dis':''}" onclick="buyback()">Geri al (${fc(val*.11)})</span></div>
 <span class="mu" style="font-size:11px">${level()<4?'Halka arz için Seviye 4 gerekli. ':''}Halka açık pay oranında aylık kârın %30'u temettü olarak ödenir.</span></div>
 <div class="card"><div class="lbl">Sektör sıralaması</div>${all.map((x,i)=>`<div class="row" style="padding:3px 0;${x[3]?'color:var(--gd);font-weight:800':''}"><b style="width:20px">${i+1}.</b><span style="width:10px;height:10px;border-radius:3px;background:${x[2]}"></span><span style="flex:1">${esc(x[0])}</span><b>${fc(x[1])}</b></div>`).join('')}</div></div>
 <h2>Rakip hisseleri</h2><table class="t"><tr><th>ŞİRKET</th><th>FİYAT</th><th>DEĞİŞİM</th><th>SENDE</th><th></th></tr>${S.rv.map((r,i)=>{const ch=r.p/r.pp-1;if(r.acq)return `<tr><td><span style="color:${RIV[i][1]}">●</span> ${RIV[i][0]}</td><td colspan="4" class="up">🤝 Satın alındı</td></tr>`;
 return `<tr><td><span style="color:${RIV[i][1]}">●</span> ${RIV[i][0]}</td><td><b>${r.p.toFixed(2)} $</b></td><td class="${ch>=0?'up':'dn'}">${ch>=0?'▲':'▼'}${pct(Math.abs(ch))}</td><td>${fn(r.own)} (%${(r.own/1e4).toFixed(1)})<br><span class="mu">${fc(r.own*r.p)}</span></td>
 <td><span class="btn sm g" onclick="stk(${i},10000)">+10B</span> <span class="btn sm g" onclick="stk(${i},100000)">+100B</span> ${r.own?`<span class="btn sm s" onclick="stk(${i},-${r.own})">Sat</span>`:''} ${r.own>=510000?`<span class="btn sm" onclick="acquire(${i})">🤝 Şirketi satın al</span>`:''}</td></tr>`}).join('')}</table>
 <div class="mu" style="margin-top:5px">Her şirketin 1.000.000 hissesi var. %51'ine sahip olursan şirketi nakdi ve filosuyla birlikte satın alabilirsin. İşlem komisyonu %0,5.</div>`};
function stk(i,n){const r=S.rv[i];if(r.acq)return;if(n>0){n=Math.min(n,1e6-r.own);const c=n*r.p*1.005;if(n<=0)return;if(S.cash<c)return toast('Yetersiz bakiye');S.cash-=c;r.own+=n}else{n=Math.min(-n,r.own);S.cash+=n*r.p*.995;r.own-=n;sfx('cash')}render()}
function acquire(i){const r=S.rv[i];if(r.acq||r.own<510000)return;r.acq=1;r.own=0;const cash=r.nw*.25;S.cash+=cash;let n=cl(Math.round(r.nw/30e6),2,25),added=0;const hubs=Object.keys(S.hubs).map(Number);
 for(let k=0;k<n;k++){const ms=M.filter(m=>CATS[m.cat].lvl<=level()&&!m.tech&&m.tier<=3),m=pick(ms),hs=hubs.filter(h=>hubOk(m.cat,h));if(!hs.length)continue;newV(m.id,pick(hs),{cond:ri(50,90),bought:S.day-ri(200,900)});added++}
 S.xp+=30;log('🤝 '+RIV[i][0]+' satın alındı! +'+fc(cash)+' nakit, '+added+' araç filona katıldı.','y');toast('🤝 '+RIV[i][0]+' artık senin!');sfx('ach');checkAch();render();save()}
SCR.ads=()=>`<div class="card mu" style="margin-bottom:9px">📣 Pazarlama kampanyaları itibarını, teklif sayısını ve yolcu talebini artırır. Aynı kampanya bitmeden tekrar başlatılamaz.</div>
 <div class="grid g2">${ADS.map(a=>{const on=adOn(a[0]),e=a[5];return `<div class="vc" ${on?'style="border-color:#1f6d52"':''}><div class="hd"><div class="em" style="font-size:24px">${a[2]}</div><div class="t"><b>${a[1]}</b><span>${a[4]} gün · ${[e.rep?'itibar +'+e.rep:'',e.con?'teklif +%'+Math.round(e.con*100):'',e.pax?'yolcu talebi +%'+Math.round(e.pax*100):'',e.loy?'müşteri sadakati +'+e.loy:'',e.pay?'ödemeler +%'+Math.round(e.pay*100):''].filter(x=>x).join(' · ')}</span></div></div>
 <div class="row">${on?`<span class="tag a">Aktif · ${S.ads[a[0]]-S.day} gün</span>`:`<b class="gd" style="flex:1">${fc(a[3])}</b><span class="btn sm ${S.cash<a[3]?'dis':''}" onclick="runAd('${a[0]}')">Başlat</span>`}</div></div>`}).join('')}</div>`;
function runAd(k){const a=ADS.find(x=>x[0]===k);if(adOn(k)||S.cash<a[3])return;spend(a[3]);S.ads[k]=S.day+a[4];const e=a[5];if(e.rep)S.rep=cl(S.rep+e.rep,0,100);if(e.loy)S.cl=S.cl.map(x=>cl(x+e.loy,0,100));log('📣 Kampanya başladı: '+a[1],'a');sfx('buy');render()}

function ipo(){if(S.pub>=.49||level()<4)return;const g=valuation()*.1;S.cash+=g;S.pub=Math.round((S.pub+.1)*100)/100;log('📈 %10 halka arz: '+fc(g)+' sermaye.','a');sfx('ach');checkAch();render()}
function buyback(){const c=valuation()*.11;if(S.pub<=0||S.cash<c)return;S.cash-=c;S.pub=Math.max(0,Math.round((S.pub-.1)*100)/100);log('📉 %10 hisse geri alındı.');render()}
// ---------- PERSONEL ----------
SCR.staff=()=>{const res=S.crew.filter(c=>!c.v),as=S.crew.filter(c=>c.v),af=S.crew.length?S.crew.reduce((s,c)=>s+c.fat,0)/S.crew.length:0,crew={};
 S.veh.forEach(v=>{const m=M[v.m],c=CATS[m.cat];crew[m.cat]=(crew[m.cat]||0)+(m.cat==='truck'&&hasT('auto')?0:c.crew)+(c.sea?m.tier*2:0)});
 return `${S.strike?`<div class="card" style="border-color:#c5473a;margin-bottom:9px"><b class="dn">✊ GREV! ${S.strike.u-S.day} gün sürecek.</b> Yeni sefer başlamıyor.<div class="row" style="margin-top:6px"><span class="btn r" onclick="settleStrike()">🤝 Uzlaş (+%10 maaş)</span></div></div>`:''}
 <div class="grid g3"><div class="card"><div class="lbl">Çalışan mutluluğu</div><div class="row"><div class="bar g" style="flex:1"><i style="width:${S.mood}%;${S.mood<40?'background:var(--rd)':''}"></i></div><b>${Math.round(S.mood)}</b></div><span class="mu" style="font-size:11px">${S.mood<35?'⚠️ Grev riski yüksek':S.mood<55?'Huzursuz':'Memnun'}</span></div>
 <div class="card"><div class="lbl">Sendikalaşma</div><b style="font-size:18px">%${Math.round(S.union)}</b><br><span class="mu" style="font-size:11px">Ort. yorgunluk %${Math.round(af)}</span></div>
 <div class="card"><div class="lbl">Maaş seviyesi</div><div class="row"><span class="btn sm s" onclick="setPay(-.05)">−</span><b style="flex:1;text-align:center">%${Math.round(S.pay*100)}</b><span class="btn sm s" onclick="setPay(.05)">+</span></div><span class="btn sm g ${S.bonusD>S.day-30?'dis':''}" onclick="giveBonus()" style="margin-top:5px">🎁 Prim ver (${fc(crewDayTot()*15)})</span></div></div>
 <h2>Yöneticiler</h2><div class="grid g2">${Object.keys(MGR).map(k=>{const l=S.mgr[k],cost=Math.round(25000*Math.pow(l+1,2.4));
 return `<div class="vc"><div class="hd"><div class="em">${MGR[k][1]}</div><div class="t"><b>${MGR[k][0]}</b><span>${MGR[k][2]}</span></div></div>
 <div class="row"><span class="tag ${l?'a':''}">Seviye ${l}/5</span><span class="mu" style="flex:1">Maaş ${fc(mgrSalary(k))}/ay</span>${l<5?`<span class="btn sm ${S.cash<cost?'dis':''}" onclick="hire('${k}',${cost})">${l?'Terfi':'İşe al'} ${fc(cost)}</span>`:'<span class="tag y">MAKS</span>'}</div></div>`}).join('')}</div>
 <h2>İş başvuruları <small>· haftalık yenilenir</small></h2><div class="grid g3">${S.cand.map((c,i)=>`<div class="vc"><b>${c.n} ${'★'.repeat(c.lvl)}</b><span class="mu" style="font-size:11px">Hız +%${(c.lvl-1)*2} · kaza riski -%${(c.lvl-1)*12} · maaş +%${(c.lvl-1)*12}</span><span class="btn sm ${S.cash<CFEE[c.lvl]?'dis':''}" onclick="hireCand(${i})">İşe al ${fc(CFEE[c.lvl])}</span></div>`).join('')||'<div class="mu">Başvuru yok</div>'}</div>
 <h2>Ekip <small>· ${as.length} görevde · ${res.length} yedek</small></h2><table class="t"><tr><th>AD</th><th>SEVİYE</th><th>YORGUNLUK</th><th>ARAÇ</th><th></th></tr>${S.crew.slice().sort((a,b)=>b.lvl-a.lvl||b.xp-a.xp).slice(0,80).map(c=>{const v=c.v&&S.veh.find(x=>x.id===c.v);
 return `<tr><td>${c.n}</td><td class="gd">${'★'.repeat(c.lvl)}</td><td><div class="bar" style="width:70px"><i style="width:${c.fat}%;${c.fat>80?'background:var(--rd)':''}"></i></div></td><td>${v?CATS[M[v.m].cat].ic+' '+vname(v):'<span class="mu">Yedek</span>'}</td><td>${v?'':`<span class="btn sm r" onclick="fireCrew(${c.id})">Çıkar</span>`}</td></tr>`}).join('')}</table>
 <h2>Saha ekibi</h2><div class="grid g4">${Object.keys(CATS).map(k=>`<div class="card"><div class="lbl">${CATS[k].ic} ${CATS[k].crewN}</div><div class="big" style="font-size:22px">${crew[k]||0}</div></div>`).join('')}</div>
 <div class="mu" style="margin-top:8px">Saha ekibinin maaşı araç başına günlük ödenir (boştaki araçlar %50, yedek personel 80 $/gün). Toplam: <b>${fc(crewDayTot())}/gün</b>. Yorgunluk %85'i geçen ekip otomatik mola verir.</div>`};
function setPay(d){S.pay=cl(Math.round((S.pay+d)*100)/100,.8,1.6);render()}
function giveBonus(){const c=crewDayTot()*15;if(S.bonusD>S.day-30||S.cash<c)return;spend(c);S.bonusD=S.day;S.mood=cl(S.mood+12,0,100);toast('🎁 Prim verildi');sfx('cash');render()}
function settleStrike(){S.pay=Math.min(1.6,Math.round((S.pay+.1)*100)/100);S.strike=null;S.mood=cl(S.mood+15,0,100);S.union=cl(S.union-10,0,100);log('🤝 Sendikayla uzlaşıldı, maaşlar %10 arttı.','a');render()}
function hireCand(i){const c=S.cand[i],f=CFEE[c.lvl];if(S.cash<f)return;capex(f);S.cand.splice(i,1);S.crew.push(c);toast('👤 '+c.n+' işe alındı');render()}
function fireCrew(id){S.crew=S.crew.filter(c=>c.id!==id||c.v);render()}
function hire(k,c){if(S.cash<c)return;capex(c);S.mgr[k]++;log('👔 '+MGR[k][0]+' seviye '+S.mgr[k]+'.','a');sfx('buy');render()}
// ---------- AR-GE ----------
SCR.tech=()=>`<div class="card mu" style="margin-bottom:9px">🔬 Aynı anda bir teknoloji araştırılabilir. Teknolojiler kalıcı avantaj sağlar ve yeni araçların kilidini açar.</div>
 ${S.rs?(()=>{const t=TECH.find(x=>x.id===S.rs.id);return `<div class="card" style="margin-bottom:9px"><b>${t.ic} ${t.n} araştırılıyor</b><div class="row"><div class="bar g" style="flex:1"><i style="width:${cl(1-(S.rs.u-S.day)/t.t,0,1)*100}%"></i></div><span>${S.rs.u-S.day} gün</span></div></div>`})():''}
 <div class="grid g3">${TECH.map(t=>{const done=hasT(t.id),req=t.r.every(hasT),lv=level()>=t.l,can=!done&&!S.rs&&req&&lv&&S.cash>=t.c;
 return `<div class="vc ${!done&&(!req||!lv)?'lock':''}" ${done?'style="border-color:#1f6d52"':''}><div class="hd"><div class="em" style="font-size:24px">${t.ic}</div><div class="t"><b>${t.n}</b><span>${t.d}</span></div></div>
 ${t.r.length?`<span class="mu" style="font-size:11px">Gerekli: ${t.r.map(x=>(hasT(x)?'✅':'⬜')+' '+TECH.find(y=>y.id===x).n).join(', ')}</span>`:''}
 <div class="row">${done?'<span class="tag a">✅ Tamamlandı</span>':`<span class="mu" style="flex:1">Sv ${t.l} · ${t.t} gün</span><span class="btn sm ${can?'':'dis'}" onclick="research('${t.id}')">${fc(t.c)}</span>`}</div></div>`}).join('')}</div>`;
function research(id){const t=TECH.find(x=>x.id===id);if(S.rs||S.cash<t.c)return;capex(t.c);S.rs={id,u:S.day+(S.dif==='sandbox'?0:t.t)};toast('🔬 Araştırma başladı');sfx('buy');render()}
// ---------- GÖREVLER ----------
SCR.quest=()=>{const ql=(t,arr)=>arr.map((q,i)=>{const p=qProg(q);return `<div class="vc"><div class="row"><b style="flex:1">${QK[q.k][1](q.n)} ${QK[q.k][0]}</b><span class="gd">🎁 ${fc(q.rw)}</span></div>
 <div class="qp"><div class="bar g"><i style="width:${p*100}%"></i></div><span class="mu">%${Math.floor(p*100)}</span>${q.cl?'<span class="tag a">Alındı</span>':`<span class="btn sm ${p<1?'dis':'g'}" onclick="claim('${t}',${i})">Al</span>`}</div></div>`}).join('');
 return scnCard()+`<h2>Günlük görevler <small>· yarın yenilenir</small></h2><div class="grid g3">${ql('d',S.q.d)}</div>
 <h2>Haftalık görevler <small>· ${7-(S.day-S.q.wd)} gün kaldı</small></h2><div class="grid g3">${ql('w',S.q.w)}</div>
 <h2>Başarımlar <small>· ${Object.keys(S.ach).length}/${ACH.length}</small></h2><div class="grid g3">${ACH.map(a=>`<div class="ach ${S.ach[a[0]]?'':'no'}"><i>${a[1]}</i><div style="flex:1"><b>${a[2]}</b><br><span class="mu" style="font-size:11px">${a[3]} · ${fc(a[5])}</span></div>${S.ach[a[0]]?'<span class="tag a">✓</span>':''}</div>`).join('')}</div>`};
// ---------- RAPOR ----------
SCR.stats=()=>{const byB={};S.veh.forEach(v=>{const b=M[v.m].brand;byB[b]=(byB[b]||0)+1});
 const bars=(o,lab)=>{const e=Object.entries(o).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]),mx=e.length?e[0][1]:1;return e.length?e.map(([k,v])=>`<div class="row" style="font-size:12px;margin:3px 0"><span style="width:115px">${lab(k)}</span><div class="bar g" style="flex:1"><i style="width:${v/mx*100}%"></i></div><b style="width:78px;text-align:right">${fc(v)}</b></div>`).join(''):'<div class="mu">—</div>'};
 const vp=S.veh.map(v=>({v,net:v.earned-(v.spent||0)})).sort((a,b)=>b.net-a.net);
 return `<div class="grid g4">${[['Toplam gelir',fc(S.tot.rev)],['Toplam gider',fc(S.tot.cost)],['Teslimat',fn(S.tot.del)],['Geciken / kayıp',fn(S.tot.late)+' / '+fn(S.tot.fail)],['Taşınan yolcu',fn(S.tot.pax||0)],['Terminal geliri',fc(S.tot.term||0)],['Toplam km',fn(S.tot.km)],['Net değer',fc(netWorth())],['Vergi & gümrük',fc(S.tot.tax)],['Kanal ücretleri',fc(S.tot.canal||0)],['İtibar',Math.round(S.rep)],['Kazanılan ihale',S.tot.tenders]].map(x=>`<div class="card"><div class="lbl">${x[0]}</div><b style="font-size:16px">${x[1]}</b></div>`).join('')}</div>
 <h2>Günlük gelir / gider <small>· son 45 gün</small></h2><div class="card"><canvas id="ch1" style="width:100%;height:120px;display:block"></canvas><div class="mu" style="font-size:11px"><span class="up">■</span> Gelir &nbsp; <span class="dn">■</span> Gider · Dün net: <b>${fc(S.lastRev-S.lastCost)}</b></div></div>
 <div class="grid g2"><div><h2>Bölgelere göre gelir</h2><div class="card">${bars(S.rr,k=>REG[k][0])}</div></div><div><h2>Kategorilere göre gelir</h2><div class="card">${bars(S.rcat,k=>({term:'⚓ Terminaller',mega:'🏗️ Mega projeler'}[k]||CATS[k].ic+' '+CATS[k].n))}</div></div></div>
 <h2>Araç kârlılığı</h2><table class="t"><tr><th>ARAÇ</th><th>GELİR</th><th>GİDER</th><th>NET</th><th>GETİRİ</th></tr>${vp.slice(0,20).map(({v,net})=>`<tr><td>${CATS[M[v.m].cat].ic} ${vname(v)} #${v.id}</td><td class="up">${fc(v.earned)}</td><td class="dn">${fc(v.spent||0)}</td><td><b class="${net>=0?'up':'dn'}">${fc(net)}</b></td><td>${pct(net/M[v.m].price)}</td></tr>`).join('')}</table>
 <h2>Marka dağılımı</h2>${Object.keys(byB).length?`<div class="row" style="flex-wrap:wrap">${Object.entries(byB).map(([b,n])=>`<span class="chip">${b}: <b>${n}</b></span>`).join('')}</div>`:'<div class="empty">Araç yok</div>'}
 <h2>Tüm kayıtlar</h2><div class="log">${S.log.map(l=>`<div class="${l.c}"><span class="mu">Gün ${l.d}</span> · ${l.t}</div>`).join('')}</div>`};
function drawBars(){const c=document.getElementById('ch1');if(!c)return;const w=c.clientWidth,h=c.clientHeight,dp=devicePixelRatio||1;c.width=w*dp;c.height=h*dp;const x=c.getContext('2d');x.scale(dp,dp);
 const r=S.hr.slice(-45),k=S.hc.slice(-45),n=r.length;if(!n)return;const mx=Math.max(1,...r,...k),bw=w/n;x.fillStyle='rgba(120,180,200,.2)';x.fillRect(0,h-1,w,1);
 for(let i=0;i<n;i++){const a=r[i]/mx*(h-14),b=(k[i]||0)/mx*(h-14);x.fillStyle='#35d39a';x.fillRect(i*bw+1,h-a,Math.max(1,bw/2-1),a);x.fillStyle='#ff6b5b';x.fillRect(i*bw+bw/2,h-b,Math.max(1,bw/2-1),b)}
 x.fillStyle='#8aa6b1';x.font='10px system-ui';x.fillText(fc(mx),4,10)}
// ---------- HARİTA ----------
const LAND=[
 [[-168,66],[-140,70],[-95,72],[-80,63],[-60,55],[-53,47],[-66,44],[-76,35],[-81,25],[-97,26],[-97,20],[-87,21],[-83,10],[-79,8],[-92,15],[-106,23],[-117,32],[-124,40],[-124,48],[-135,58],[-152,59],[-165,62]],
 [[-79,8],[-62,10],[-50,0],[-35,-6],[-39,-14],[-48,-26],[-58,-35],[-65,-42],[-68,-55],[-75,-50],[-72,-30],[-71,-18],[-80,-5],[-80,1]],
 [[-10,36],[-9,43],[-2,44],[-5,48],[2,51],[8,54],[10,57],[5,60],[10,63],[18,70],[30,70],[45,68],[70,73],[100,77],[140,72],[180,68],[180,62],[160,60],[143,52],[135,43],[129,35],[126,35],[122,30],[120,23],[108,21],[106,10],[100,13],[103,1],[98,8],[96,17],[90,22],[80,15],[77,8],[72,20],[67,25],[57,25],[56,27],[50,30],[48,29],[51,24],[56,26],[59,22],[52,16],[45,13],[43,15],[35,28],[34,31],[35,36],[30,36],[26,38],[26,40],[23,40],[21,37],[19,40],[13,46],[16,41],[18,40],[15,38],[12,42],[8,44],[3,43],[-1,37],[-6,36]],
 [[-17,21],[-6,36],[10,37],[11,33],[20,31],[32,31],[34,28],[39,16],[43,12],[51,11],[40,-3],[40,-15],[35,-24],[32,-29],[20,-35],[18,-30],[12,-17],[13,-6],[9,2],[9,4],[3,6],[-8,4],[-13,8],[-17,14]],
 [[114,-22],[122,-18],[130,-12],[137,-12],[142,-11],[146,-19],[153,-25],[150,-37],[141,-38],[135,-35],[129,-32],[115,-34]],
 [[130,31],[132,34],[136,34],[140,35],[141,38],[142,42],[145,44],[141,45],[140,41],[139,38],[135,35],[131,34]],
 [[-5,50],[1,51],[2,53],[-1,55],[-2,58],[-6,58],[-5,55],[-3,54],[-5,52]],
 [[95,5],[105,-6],[115,-8],[120,-9],[110,-3],[117,1],[109,2],[100,0]],[[-73,60],[-45,60],[-20,70],[-30,83],[-60,82],[-73,77]],
 [[172.7,-34.4],[178.5,-37.7],[174.6,-41.3],[171,-44.5],[166.5,-46],[170.8,-42],[173,-40.9],[174.5,-36.5]],
 [[120,18.5],[122.5,18.5],[124,13],[126,7],[122,7],[119.5,10],[120.5,14.5]],[[49,-12],[50.5,-15.5],[47,-25],[44,-24],[43.5,-21],[44.5,-16]]
];
const SEA=[[[-6,36],[-5,35.5],[10,37.3],[11,33.5],[20,31],[32,31],[36,36.5],[30,36.3],[27,37],[26,40.5],[23,40.5],[22.5,37],[19.5,40],[15,45.5],[12.5,44],[16,41],[18.5,40],[15.5,38],[12,41.5],[9,44.3],[3,43.3],[0,39],[-1,37]],
 [[28,41.2],[31,41.1],[36,41.6],[41.5,41.5],[41.5,42.5],[38,44.8],[34,44.4],[33,45.5],[30.5,46.5],[29.5,45],[28,43.5]],[[47,45],[50,46.5],[53,45],[53,41],[54,37],[50,37],[49,40],[47.5,42.5]],
 [[32.5,30],[35,28],[43.3,12.7],[42.5,15],[39,21],[34,27.5]],[[48,30],[50,29],[56,26.5],[56,24.5],[51.5,24],[50,26],[48,28.5]]];
let MV={x:20,y:30,z:2.2},drag=null;
function initMap(){const cv=document.getElementById('mapc');if(!cv)return;
 cv.onpointerdown=e=>{drag={x:e.clientX,y:e.clientY,mx:MV.x,my:MV.y,mv:0};cv.setPointerCapture(e.pointerId)};
 cv.onpointermove=e=>{if(!drag)return;const s=cv.clientWidth/360*MV.z,dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)+Math.abs(dy)>6)drag.mv=1;MV.x=drag.mx-dx/s;MV.y=cl(drag.my+dy/s,-60,80)};
 cv.onpointerup=e=>{if(drag&&!drag.mv){const r=cv.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top;let best=null,bd=22;CITIES.forEach(c=>{const p=proj(c.lon,c.lat,cv);const d=Math.hypot(p[0]-px,p[1]-py);if(d<bd){bd=d;best=c}});if(best)cityDlg(best.i)}drag=null}}
function proj(lon,lat,cv){const s=cv.clientWidth/360*MV.z;return [cv.clientWidth/2+(lon-MV.x)*s,cv.clientHeight/2-(lat-MV.y)*s]}
function zoom(f){MV.z=cl(MV.z*f,1,20)}
SCR.map=()=>`<canvas id="mapc"></canvas><div class="mapx tl"><span class="mu">Keşfedilen:</span> <b class="gd">${explored()}%</b></div><div class="mapx tr" id="mapinfo"></div>
 <div class="mapui" style="top:auto;bottom:56px;right:10px"><button class="ib" onclick="zoom(1/1.4)">－</button><button class="ib" onclick="zoom(1.4)">＋</button></div>
 <div class="mapx bl"><span>🖐 Kaydır</span><span>🤏 Yakınlaştır</span><span class="gd" onclick="myLoc()">📍 Konumum</span><span onclick="MV={x:20,y:30,z:2.2}">🌍</span><span onclick="MV={x:34.5,y:39,z:13}">TR</span><span onclick="MV={x:10,y:50,z:9}">AB</span></div>
 <div class="mapbar">${[['map','🗺️','Harita'],['quick','⚡','Hızlı iş'],['con','📦','Yük pazarı'],['act','🚚','Aktif seferler'],['tn','🔨','İhaleler'],['hubs','🏢','Şubeler']].map(t=>`<b class="${t[0]==='map'?'on':''}" onclick="mapTab('${t[0]}')"><i>${t[1]}</i>${t[2]}</b>`).join('')}</div>`;
const PC={};
function legPath(cat,a,b){const k=cat+a+'_'+b;if(PC[k])return PC[k];let pts;const A=C(a),B=C(b);
 if(CATS[cat].sea){const p=seaPath(a,b);pts=p?p.pts.map(x=>[x[0],x[1]]):[[A.lat,A.lon],[B.lat,B.lon]]}
 else if(cat==='plane'||cat==='pax'){pts=[];const r=Math.PI/180,v=(la,lo)=>[Math.cos(la*r)*Math.cos(lo*r),Math.cos(la*r)*Math.sin(lo*r),Math.sin(la*r)],p=v(A.lat,A.lon),q=v(B.lat,B.lon),om=Math.acos(cl(p[0]*q[0]+p[1]*q[1]+p[2]*q[2],-1,1));
  for(let i=0;i<=24;i++){const t=i/24,s1=om?Math.sin((1-t)*om)/Math.sin(om):1-t,s2=om?Math.sin(t*om)/Math.sin(om):t,x=s1*p[0]+s2*q[0],y=s1*p[1]+s2*q[1],z=s1*p[2]+s2*q[2];pts.push([Math.atan2(z,Math.hypot(x,y))/r,Math.atan2(y,x)/r])}}
 else pts=[[A.lat,A.lon],[B.lat,B.lon]];
 for(let i=1;i<pts.length;i++){while(pts[i][1]-pts[i-1][1]>180)pts[i][1]-=360;while(pts[i][1]-pts[i-1][1]<-180)pts[i][1]+=360}
 const cum=[0];for(let i=1;i<pts.length;i++)cum.push(cum[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));return PC[k]={pts,cum}}
function pathPos(P,t){const L=P.cum[P.cum.length-1]*t;for(let i=1;i<P.pts.length;i++)if(P.cum[i]>=L){const f=(L-P.cum[i-1])/((P.cum[i]-P.cum[i-1])||1);return [P.pts[i-1][0]+(P.pts[i][0]-P.pts[i-1][0])*f,P.pts[i-1][1]+(P.pts[i][1]-P.pts[i-1][1])*f]}return P.pts[P.pts.length-1]}
function strokePath(x,cv,pts){[0,-360,360].forEach(o=>{if(o&&!pts.some(p=>o<0?p[1]>180:p[1]<-180))return;x.beginPath();pts.forEach((p,i)=>{const r=proj(p[1]+o,p[0],cv);i?x.lineTo(r[0],r[1]):x.moveTo(r[0],r[1])});x.stroke()})}
function drawMap(){const cv=document.getElementById('mapc');if(!cv)return;const w=cv.clientWidth,h=cv.clientHeight,dp=devicePixelRatio||1;if(cv.width!==w*dp||cv.height!==h*dp){cv.width=w*dp;cv.height=h*dp}
 const x=cv.getContext('2d');x.setTransform(dp,0,0,dp,0,0);x.fillStyle='#101417';x.fillRect(0,0,w,h);const z=MV.z,vis=p=>p[0]>-60&&p[0]<w+60&&p[1]>-60&&p[1]<h+60;
 const poly=p=>{x.beginPath();p.forEach((q,i)=>{const r=proj(q[0],q[1],cv);i?x.lineTo(r[0],r[1]):x.moveTo(r[0],r[1])});x.closePath();x.fill();x.stroke()};
 x.lineWidth=1;x.fillStyle='#2d3438';x.strokeStyle='#454d52';LAND.forEach(poly);x.fillStyle='#101417';x.strokeStyle='#2b3236';SEA.forEach(poly);
 x.lineCap='round';if(typeof ROADS!=='undefined')ROADS.forEach(r=>{const A=C(r[0]),B=C(r[1]);if(!A||!B)return;const p=proj(A.lon,A.lat,cv),q=proj(B.lon,B.lat,cv);if(!vis(p)&&!vis(q))return;x.strokeStyle=r[2]?'#727a80':'#4d555a';x.lineWidth=(r[2]?1.7:1)*Math.min(2.4,.6+z/5);x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(q[0],q[1]);x.stroke()});
 x.lineWidth=2;S.veh.forEach(v=>{if(v.line){const st=v.line.s;x.strokeStyle='rgba(255,207,51,.45)';x.setLineDash([6,5]);for(let i=0;i<st.length;i++){if(st.length===2&&i===1)break;strokePath(x,cv,legPath(M[v.m].cat,st[i],st[(i+1)%st.length]).pts)}x.setLineDash([])}});
 const thr=z<2.5?8:z<4?3:z<7?.9:0,up=s=>s.toLocaleUpperCase(OPT.lang==='en'?'en':'tr');
 const cl2=[];CITIES.forEach(c=>{if(c.land==='MARS')return;const p=proj(c.lon,c.lat,cv);if(!vis(p))return;const own=S.hubs[c.i],pop=popOf(c.i),r=Math.min(6.5,2.2+Math.sqrt(pop)*.75)*(z>6?1.15:1);
  if(own){x.beginPath();x.arc(p[0],p[1],r+3.5,0,7);x.fillStyle='rgba(255,207,51,.25)';x.fill()}x.beginPath();x.arc(p[0],p[1],r,0,7);x.fillStyle=own?'#ffcf33':S.wh[c.i]?'#f59e0b':'#e39a16';x.fill();
  const wx=wxAt(c.i);if(wx&&z>=2&&(own||c.i%3===0)){x.font='11px system-ui';x.fillText(WX[wx.k][1],p[0]-16,p[1]+4)}if(own||pop>=thr)cl2.push([c,p,r,own,pop])});
 cl2.sort((a,b)=>(b[3]?1:0)-(a[3]?1:0)||b[4]-a[4]);const boxes=[];
 cl2.forEach(([c,p,r,own,pop])=>{x.font='bold '+(own?11:10)+'px system-ui';const t=(own?'🏢 ':'')+up(tx(c.n))+' - '+up(tx(ctry(c.i)[0])),tw=x.measureText(t).width,bx=[p[0]+r+2,p[1]-11,tw+4,z>=3.5?24:13];
  if(boxes.some(q=>bx[0]<q[0]+q[2]&&bx[0]+bx[2]>q[0]&&bx[1]<q[1]+q[3]&&bx[1]+bx[3]>q[1]))return;boxes.push(bx);
  x.fillStyle=own?'#ffd66b':'#e3a85c';x.fillText(t,p[0]+r+3,p[1]-1);if(z>=3.5){x.font='9px system-ui';x.fillStyle='#9a8d78';x.fillText(flg(c.i)+' '+pop.toFixed(1)+' M'+(S.biz.some(b=>b.c===c.i)?' · 🏪':''),p[0]+r+3,p[1]+10)}});
 x.font='16px system-ui';x.textAlign='center';x.textBaseline='middle';
 S.veh.forEach(v=>{if(v.st!=='move')return;const L=v.leg,cat=M[v.m].cat,t=cl((S.t-L.s)/(L.e-L.s),0,1),P=legPath(cat,L.a,L.b);
  x.strokeStyle=L.con?'rgba(255,207,51,.85)':L.line?'rgba(255,207,51,.5)':'rgba(120,180,255,.6)';x.lineWidth=2.5;strokePath(x,cv,P.pts);x.lineWidth=1;
  const q=pathPos(P,t);[0,-360,360].forEach(o=>{const pp=proj(q[1]+o,q[0],cv);if(pp[0]<-20||pp[0]>w+20)return;x.fillStyle='#ffcf33';x.beginPath();x.arc(pp[0],pp[1],11,0,7);x.fill();x.fillStyle='#14191c';x.beginPath();x.arc(pp[0],pp[1],9.5,0,7);x.fill();x.fillText(CATS[cat].ic,pp[0],pp[1]+1)})});
 x.textAlign='left';x.textBaseline='alphabetic';
 const mi=document.getElementById('mapinfo');if(mi){const f=S.t%1,hh=Math.floor(f*24),mm=Math.floor(f*1440)%60,code=CTRY[S.here||'TR'][2],t=`${CTRY[S.here||'TR'][1]} ${flm(kasaOf(code),code)} · ${DAYS[S.day%7].slice(0,3)} ${String(hh).padStart(2,'0')}:${String(mm).padStart(2,'0')}`;if(mi.textContent!==t)mi.textContent=t}}
function cityDlg(i){const c=C(i),own=S.hubs[i],vs=S.veh.filter(v=>v.city===i&&v.st!=='move'),cs=openCons().filter(k=>k.o===i),w=wxAt(i);
 openM((own?'🏢 ':'🏙️ ')+c.n,`<div class="row" style="gap:4px;flex-wrap:wrap"><span class="chip">${REG[c.reg][0]} · ${REG[c.reg][1]}</span><span class="chip">✈️ Havalimanı</span>${c.port?'<span class="chip">⚓ Liman</span>':''}${c.rail?'<span class="chip">🛤️ Demiryolu</span>':''}${w?`<span class="chip">${WX[w.k][1]} ${WX[w.k][0]}</span>`:''}</div>
 ${own?`<div class="row"><span class="tag y">Senin şuben</span>${S.wh[i]?'<span class="tag a">🏭 Depo</span>':''}<span class="btn sm s" onclick="closeM();go('trade',{ci:${i}})">Piyasa</span></div>`:`<div class="row"><span style="flex:1">Şube maliyeti <b class="gd">${fc(c.cost)}</b></span><span class="btn ${S.cash<c.cost?'dis':''}" onclick="closeM();buyHub(${i})">Şube aç</span></div>`}
 <b>Buradaki araçlar (${vs.length})</b>${vs.map(v=>`<div class="li" onclick="vinfo(${v.id})"><div class="f"><b>${CATS[M[v.m].cat].ic} ${vname(v)}</b><span>${v.st==='deliv'?'Teslimat bekleniyor':'Boşta'}</span></div></div>`).join('')||'<span class="mu">—</span>'}
 <b>Buradan teklifler (${cs.length})</b>${cs.map(k=>`<div class="li"><div class="f"><b>${CATS[k.cat].ic} → ${C(k.d).n}</b><span>${fn(k.tons)} t ${k.cargo} · ${fc(k.pay)}</span></div><span class="btn sm" onclick="conDlg(${k.id})">Aç</span></div>`).join('')||'<span class="mu">—</span>'}`)}
// ---------- AYARLAR ----------
function setOpt(k){OPT[k]=OPT[k]?0:1;saveOpt();au();settings()}
function settings(){openM('⚙️ Ayarlar',`<div class="row"><input id="nm" value="${esc(S.name)}"><span class="btn" onclick="S.name=document.getElementById('nm').value||S.name;closeM();save()">Kaydet</span></div>
 <div class="row" style="flex-wrap:wrap"><span class="btn s" onclick="setOpt('snd')">🔊 Ses efektleri: ${OPT.snd?'Açık':'Kapalı'}</span><span class="btn s" onclick="setOpt('mus')">🎵 Müzik: ${OPT.mus?'Açık':'Kapalı'}</span><span class="btn s" onclick="OPT.lang=OPT.lang==='en'?'tr':'en';saveOpt();topCache='';closeM();render()">🌐 Dil: ${OPT.lang==='en'?'English':'Türkçe'}</span></div>
 <div class="row" style="flex-wrap:wrap"><span class="btn s" onclick="S.autoNew=S.autoNew?0:1;settings()">🤖 Yeni araçlar otomatik iş alsın: ${S.autoNew?'Açık':'Kapalı'}</span><span class="btn s" onclick="S.veh.forEach(v=>{if(!CATS[M[v.m].cat].pax&&!v.line){v.ai='profit';autoDispatch(v)}});toast('🤖 Filo otomatik moda alındı');closeM();render()">🤖 Tüm filoyu otomatiğe al</span></div>
 <div class="row" style="flex-wrap:wrap"><span class="btn s" onclick="S.tut=0;closeM();drawTut()">🎓 Eğitim turunu başlat</span><span class="btn s" onclick="save();closeM();startScreen()">📂 Ana menü / Kayıtlar</span><span class="btn s" onclick="save();toast('💾 Kaydedildi')">💾 Kaydet</span></div>
 <span class="btn r" onclick="if(confirm(tx('Bu kayıt silinsin mi?'))){localStorage.removeItem(slotKey(OPT.slot));closeM();startScreen()}">🗑️ Bu kaydı sil</span>
 <div class="mu" style="font-size:11px">Lojistik İmparatorluğu v3.0 · Kayıt ${OPT.slot} · ${DIF[S.dif][0]} · ${SCN.find(x=>x.id===S.scn).n} · ${BRANDS.length} marka · ${M.length} model · ${N} şehir</div>`)}
function startScreen(){S=null;cur='home';document.getElementById('nav').innerHTML='';document.getElementById('top').innerHTML='';topCache='';drawTut();updTitle();
 document.getElementById('main').innerHTML=tx(`<div style="max-width:660px;margin:6px auto"><div class="row"><div style="font-size:32px">🚛✈️🚢</div><div style="flex:1"><div class="big" style="font-size:22px">Lojistik İmparatorluğu</div><div class="mu">${BRANDS.length} marka · ${M.length} araç · ${N} şehir</div></div><span class="btn s sm" onclick="OPT.lang=OPT.lang==='en'?'tr':'en';saveOpt();startScreen()">🌐 ${OPT.lang==='en'?'Türkçe':'English'}</span></div>
 <h2>Kayıtlar</h2><div class="grid g3">${[1,2,3].map(n=>{const i=slotInfo(n);return `<div class="vc"><b>Kayıt ${n}</b>${i?`<span>${esc(i.name)}</span><span class="mu">Gün ${i.day+1} · ${fc(i.cash!=null?i.cash:(i.usd||0))} · ${DIF[i.dif||'normal'][0]}</span><div class="row"><span class="btn sm g" onclick="contSlot(${n})">▶ Devam</span><span class="btn sm r" onclick="delSlot(${n})">🗑</span></div>`:`<span class="mu">Boş</span><span class="btn sm" onclick="newDlg(${n})">＋ Yeni oyun</span>`}</div>`}).join('')}</div></div>`)}
function contSlot(n){if(load(n)){go('home');offline()}}
function delSlot(n){if(confirm(tx('Bu kayıt silinsin mi?'))){localStorage.removeItem(slotKey(n));startScreen()}}
let ND={scn:'free',dif:'normal',name:''};
function newDlg(n){openM('🏁 Yeni şirket',`<input id="cn" placeholder="Şirket adı (ör. Anadolu Lojistik)" maxlength="28" value="${esc(ND.name)}" oninput="ND.name=this.value">
 <b>Senaryo</b>${SCN.map(s=>`<div class="li" onclick="ND.scn='${s.id}';newDlg(${n})" style="${ND.scn===s.id?'border-color:var(--gd)':''}"><div class="f"><b>${ND.scn===s.id?'🔘':'⚪'} ${s.n}</b><span>${s.d}</span></div></div>`).join('')}
 <b>Zorluk</b><div class="row" style="flex-wrap:wrap">${Object.keys(DIF).map(k=>`<span class="btn sm ${ND.dif===k?'':'s'}" onclick="ND.dif='${k}';newDlg(${n})">${DIF[k][0]}</span>`).join('')}</div>
 <div class="mu" style="font-size:11px">${{easy:'Başlangıç parası ×2, giderler -%20, ödemeler +%15, rakipler zayıf.',normal:'Dengeli deneyim.',hard:'Az para, yüksek giderler, agresif rakipler, daha çok kaza.',sandbox:'Sınırsız para, seviye 15, anında Ar-Ge. Serbestçe kur ve dene.'}[ND.dif]}</div>
 <span class="btn" onclick="closeM();newGame((ND.name||'').trim().toLocaleUpperCase('tr-TR'),${n},ND.scn,ND.dif);go('home')">Şirketi kur 🚀</span>`)}
function onAppPause(){if(!S||paused)return;paused=true;save();try{if(window.Android){Android.cancelAll();if(S.speed>0&&S.veh.length)Android.schedule(1800,tx('🚚 '+S.name),tx('Araçların seferlerini tamamladı. Gelirlerini kontrol et!'),1);Android.schedule(86400,tx('📈 Lojistik İmparatorluğu'),tx('Rakiplerin büyüyor! Şirketine göz at.'),2)}}catch(e){}}
function onAppResume(){if(!paused)return;paused=false;try{if(window.Android)Android.cancelAll()}catch(e){}if(S)offline()}
document.addEventListener('visibilitychange',()=>{document.hidden?onAppPause():onAppResume()});
window.addEventListener('pagehide',()=>{if(S)save()});
setInterval(()=>{if(S&&!paused)save()},15000);
