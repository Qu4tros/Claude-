'use strict';
// ====================== YARDIMCILAR ======================
const ctry=i=>CTRY[C(i).cc]||CTRY.TR,curOf=i=>ctry(i)[2],flg=i=>ctry(i)[1];
function rate(code){return (S&&S.rate&&S.rate[code])||CUR[code].b}
function fmtN(x){const a=Math.abs(x),en=OPT.lang==='en';let s;if(a>=1e9)s=(a/1e9).toFixed(2).replace('.',',')+(en?' B':' Mr');else if(a>=1e6)s=(a/1e6).toFixed(1).replace('.',',')+' M';else s=Math.round(a).toLocaleString('tr-TR');return (x<0?'-':'')+s}
function fl(usd,code){return fmtN(usd*rate(code))+' '+code}
function gauss(){return Math.sqrt(-2*Math.log(R()||1e-9))*Math.cos(2*Math.PI*R())}
function hasMod(i,k){const b=S.bld[i];return !!(b&&b.m[k])}
function modCount(k){let n=0;for(const i in S.bld)if(S.bld[i].m[k]&&S.hubs[i])n++;return n}
const anyMod=k=>modCount(k)>0;
function megaN(k){return S.mega[k]?S.mega[k].n||1:0}
function popOf(i){return C(i).pop*(S.popm[i]||1)}
function nightNow(){const f=S.t%1;return f<.25||f>.8}
const cpi=()=>S.cpi||1;
const fineMul=()=>anyMod('law')?.5:1;
const secMul=()=>anyMod('sec')?.7:1;
const SCOPES={world:['Dünya',null],eu:['Avrupa & Türkiye',['TR','EU','ME']],tr:['Sadece Türkiye',['TR']]};
function cityOn(i){if(i===MARS)return true;const sc=SCOPES[S.scope||'world'];if(!sc[1])return true;return sc[1].includes(C(i).reg)&&(S.scope!=='tr'||C(i).cc==='TR')}
function embargoed(a,b){const A=C(a).cc,B=C(b).cc;return (S.emb||[]).some(e=>e.u>S.day&&((e.a===A&&e.b===B)||(e.a===B&&e.b===A)))}
function rating(){const nw=netWorth(),debt=S.loan+S.bonds.reduce((s,b)=>s+b.amt,0),r=debt/Math.max(1,nw+debt);let sc=r<.1?0:r<.25?1:r<.4?2:r<.55?3:r<.7?4:5;if(S.cash<0)sc=Math.min(6,sc+2);if(S.neg>10)sc=6;return ['AAA','AA','A','BBB','BB','B','CCC'][sc]}
const RATEF={AAA:.7,AA:.8,A:.9,BBB:1,BB:1.2,B:1.5,CCC:2};
function freightIdx(){return ECO[S.eco.i][1]*(evOn('boom')?1.25:1)*(holiday()?holiday()[4]:1)}
function holiday(){const d=S.day%360;return HOLI.find(h=>d>=h[0]&&d<h[1])||null}
function yearNow(){return S.scn==='history'?1960+Math.floor(S.day/120):2026+Math.floor(S.day/360)}
function modelYear(m){const c=m.cat,t=m.tier;if(m.tech==='ev')return 2016;if(c==='rocket')return 2030+t*2;if(c==='airship')return 2022+t;if(c==='plane'||c==='pax')return 1965+t*9;if(c==='van'&&m.tech==='drone')return 2018+t;return 1960+t*9}
function modelLocked(m){return S&&S.scn==='history'&&modelYear(m)>yearNow()}
function addTL(t){S.tl.unshift({d:S.day+1,t});if(S.tl.length>150)S.tl.length=150}
function recSet(k,v,hi){const o=S.recd[k];if(o===undefined||(hi?v>o.v:v<o.v)){S.recd[k]={v,d:S.day+1}}}

// ====================== KAYIT GEÇİŞİ ======================
const _mig=mig;
mig=function(){_mig();
 const D4={rate:Object.fromEntries(Object.keys(CUR).map(k=>[k,CUR[k].b])),cpi:1,infl:.04,ar:[],bonds:[],fut:[],crypto:{c:0,p:30000,on:0},props:[],offshore:0,sub:{},fxw:{},co2p:25,ccred:0,
  ceo:{n:pick(CEON)+' '+pick(LN),lvl:1,xp:0,pts:1,sk:{neg:0,lead:0,vis:0,log:0,fin:0}},culture:'bal',cons:0,boardD:90,evtD:25,pw:{},jv:{},gen:{},emb:[],dis:{},infra:{},popm:{},taxAdj:{},mega:{},fact:{},slots:{},crane:{},bld:{},
  parts:0,safety:0,pack:1,custom:[],recd:{},tl:[],scope:'world',logo:{col:'#f4bf45',ic:'🚚',paint:0},chal:null,neg:0,cityAdd:[],rentL:{},bst:0,cautious:0,mgrPay:1,hol:null,valm:1,qRev:0,qPrev:0,lastYear:0,iron:0,realtime:0,digital:0,charD:-99,ch:0,tot2:{dc:{}},coins:{},cryOn:0,mars:{pop:500,dust:0,b:{}}};
 for(const k in D4)if(S[k]===undefined)S[k]=D4[k];
 // özel şehirler ve modeller
 CITIES.length=BASE_N;N=BASE_N;S.cityAdd.forEach(c=>CITIES.push(Object.assign({},c,{i:CITIES.length})));N=CITIES.length;for(const k in SP)delete SP[k];for(const k in PC)delete PC[k];
 M.length=BASE_M;S.custom.forEach(cm=>M.push(customModel(cm)));
 for(const h in S.hubs){if(!S.bld[h])S.bld[h]={lvl:1,m:{}};if(S.rentL[h]===undefined)S.rentL[h]=C(+h).cost*.012*rate(curOf(+h))}
 S.crew.forEach(c=>{if(!c.tr)c.tr=pick(Object.keys(TRAITS));if(!c.age)c.age=ri(22,55)});
 S.veh.forEach(v=>{['aero','xtank','sleep','bbox','gen'].forEach(k=>{if(v.up[k]===undefined)v.up[k]=0})});
 S.con.forEach(c=>{if(!c.cur){c.cur=curOf(c.fd);c.r0=rate(c.cur)}});
 COINS.forEach(([k,,p0])=>{if(!S.coins[k])S.coins[k]={p:p0,own:0,h:[]}});if(S.crypto&&S.crypto.c){S.coins.LJC.own+=S.crypto.c*S.crypto.p/S.coins.LJC.p;S.crypto.c=0}if(S.crypto&&S.crypto.on&&!S.cryOn)S.cryOn='LJC'};
const _newCrew=newCrew;newCrew=function(l){const c=_newCrew(l);c.tr=pick(Object.keys(TRAITS));c.age=ri(21,50);return c};
function customModel(cm){const c=CATS[cm.cat],t=cm.tier,q=1;return {id:M.length,bi:-1,brand:(S?S.name.split(' ')[0]:'Özel')+' Motors',cat:cm.cat,name:cm.name,tier:t,q,rel:.9+cm.r*.02,col:cm.col||'#f4bf45',tech:'',custom:1,
 cap:Math.round(c.cap[t]*(1+cm.b*.08)*10)/10,spd:Math.round(c.spd[t]*(1+cm.e*.06)),fuel:+(c.fuel[t]*(1+cm.e*.05-cm.r*.04)).toFixed(2),fp:0,price:Math.round(c.price[t]*(1+.12*(cm.b+cm.e+cm.r))/1000)*1000,
 range:c.range?Math.round(c.range[t]*(1+cm.r*.05)):0,crewDay:Math.round(c.crewDay*(0.6+0.15*t))}}

// ====================== TEMEL FORMÜL GÜNCELLEMELERİ ======================
const _dist=dist;
dist=function(a,b,cat){if(a===b)return 0;
 if(cat==='rocket')return (a===MARS||b===MARS)?50000:Infinity;
 if(cat==='van')return 0;
 if(cat==='barge')return Math.round(hav(a,b)*1.3);
 if(cat==='airship')return _dist(a,b,'plane');
 let d=_dist(a,b,cat);
 if(CATS[cat].sea&&isFinite(d)){const A=C(a),B=C(b),eu=x=>x.lon<45&&x.lat>40,as=x=>x.lon>100&&x.lat>20,mo=Math.floor(S?S.day/30:0)%12;
  if(((eu(A)&&as(B))||(eu(B)&&as(A)))&&(mo>=6&&mo<=9||(S&&hasT('nsr'))))d=Math.min(d,Math.round(hav(a,b)*1.35))}
 if(!CATS[cat].sea&&S){const k=a<b?a+'_'+b:b+'_'+a;if(S.infra[k])d*=S.infra[k];const r=S.mega.road;if(r&&((r.a===a&&r.b===b)||(r.a===b&&r.b===a))&&(cat==='truck'||cat==='bus'))d*=.85}
 return Math.round(d)};
const _feas=feas;
feas=function(cat,a,b,m){if(a===b)return true;if(!cityOn(a)||!cityOn(b))return false;if(embargoed(a,b))return false;
 if(a===MARS||b===MARS)return cat==='rocket'&&!!S.mega.space&&(a===S.mega.space.c||b===S.mega.space.c);
 if(cat==='rocket'||cat==='van')return false;
 if(cat==='barge')return Object.values(RIVI).some(r=>r.includes(a)&&r.includes(b))&&!blocked(a,cat)&&!blocked(b,cat);
 if(cat==='airship')return _feas('plane',a,b,m);
 if(C(a).land==='MARS'||C(b).land==='MARS')return false;
 return _feas(cat,a,b,m)};
VSm=function(m,u){u=u||{};const g=1+.04*(u.gen||0);return {cap:m.cap>=10?Math.round(m.cap*(1+.06*(u.cap||0))*g):Math.round(m.cap*(1+.06*(u.cap||0))*g*10)/10,spd:m.spd*(1+.05*(u.eng||0))*(1+.02*(u.gen||0))*(1+.02*(u.xtank||0)),
 fuel:m.fuel*(1-.07*(u.eff||0))*(1-.05*(u.aero||0)),range:m.range*(1+.05*(u.eff||0))*(1+.15*(u.xtank||0))}};
const _legDays=legDays;
legDays=function(v,a,b){const m=M[v.m],cr=crewOf(v);let mul=1;
 if(cr){const t=cr.tr;if(t==='fast')mul*=1.05;if(t==='night'&&nightNow())mul*=1.08}
 if(hasMod(a,'ops'))mul*=1.03;if(S.culture==='eff')mul*=1.05;if(S.culture==='happy')mul*=.97;mul*=1+.01*S.ceo.sk.log;
 if(crisisOn('cyber')&&anyMod('it'))mul/=.8;if(S.dis[a]>S.day||S.dis[b]>S.day)mul*=.6;
 let d=_legDays(v,a,b)/mul;if(m.cat==='rocket')d=(20-1.5*m.tier)*(S.mars.dust>S.day?1.3:1)-(S.mars.b.ramp?3:0);
 const cr2=S.crane[a]||0;if(cr2)d-=CATS[m.cat].load*.15*cr2;
 if(((CATS[m.cat].sea&&S.slots[a]&&S.slots[a].p)||(['plane','pax','airship'].includes(m.cat)&&S.slots[a]&&S.slots[a].a)))d-=CATS[m.cat].load*.2;
 return Math.max(.05,d)};
fuelCost=function(v,d,a){const m=M[v.m],c=m.cat,cr=crewOf(v);let k=m.fp?1:fuelIdx();
 if((c==='ship'||c==='ferry'||c==='barge')&&hasT('lng'))k*=.75;if((c==='plane'||c==='pax'||c==='airship')&&hasT('saf'))k*=.85;if(c==='train'&&hasT('h2'))k*=.7;
 if(m.fp){if(S.mega.charge)k*=.5;if(a!==undefined&&hasMod(a,'charge'))k*=.6}else k*=1-Math.min(.2,.02*megaN('fuel'));
 if(cr&&cr.tr==='eco')k*=.94;if(c==='rocket'&&S.mars.b.water)k*=.75;
 return d*VS(v).fuel*(m.fp||CATS[c].fp)*k*dif()[2]*cpi()};
const _vCrew=vCrew;vCrew=function(v){return _vCrew(v)*cpi()*(S.mgrPay||1)};
payMul=function(cat){let m=dif()[3]*(1+adEff('pay'))*(crisisOn('pandemic')?1.1:1)*(1+S.mgr.sales*.06)*ECO[S.eco.i][1]*(evOn('boom')?1.25:1)*(hasT('ai')?1.05:1)*(cat==='truck'&&hasT('drone')?1.08:1)*(0.9+S.rep/500);
 m*=cpi()*(1+.02*S.ceo.sk.neg)*(S.cons>S.day?1.1:1)*(anyMod('data')?1.02:1)*(Object.values(S.pw).some(u=>u>S.day)?.9:1)*(S.ht&&S.ht.u>S.day?.95:1);
 const h=holiday();if(h)m*=h[4];return m};
settle=function(g,a,b,o){o=o||{};const B=C(b),k=ctry(b),code=k[2];let fx=1;if(o.r0)fx=cl(o.r0/rate(code),.5,1.6);
 let tax=Math.max(0,(k[7]+(S.taxAdj[B.cc]||0)))*.4*(1-.2*(S.off[B.reg]||0))*(S.sub[B.cc]?.85:1)*(S.offshore?.7:1)*(1-.03*S.ceo.sk.fin);
 const same=C(a).cc===B.cc,un=ctry(a)[8]&&ctry(a)[8]===k[8];const cus=same||un?0:.03*(hasT('block')?.4:1);
 S.tot.tax+=g*fx*(tax+cus);return {net:g*fx*(1-tax-cus),fx,tax,cus}};
rentMonth=function(){let t=0;for(const h in S.hubs){t+=(S.rentL[h]||C(+h).cost*.012*rate(curOf(+h)))/rate(curOf(+h))*(1-.15*(S.off[C(+h).reg]||0))}return t};
function bldMonth(){let t=0;for(const i in S.bld){if(!S.hubs[i])continue;const b=S.bld[i];t+=(C(+i).cost||400e3)*.0015*b.lvl*(b.m.solar?.7:1)*(S.digital?.7:1)}return t}
const _netWorth=netWorth;
netWorth=function(){let v=_netWorth();v+=S.props.reduce((s,p)=>s+p.val,0);for(const k in S.fxw)v+=S.fxw[k]/rate(k);for(const k in S.coins)v+=S.coins[k].own*S.coins[k].p;
 for(const i in S.bld)if(S.hubs[i])v+=(S.bld[i].inv||0)*.6;for(const k in S.mega)v+=(S.mega[k].inv||0)*.6;v+=S.ar.reduce((s,r)=>s+r.amtL/rate(r.cur),0);v-=S.bonds.reduce((s,b)=>s+b.amt,0);
 for(const i in S.fact)v+=(S.fact[i].inv||0)*.6;v+=S.ccred*S.co2p;return v};
interest=function(){return 0.0006*(1-S.mgr.fin*.1)*(S.cautious>S.day?.9:1)*RATEF[rating()]*(1-.03*S.ceo.sk.fin)*(.6+S.infl*10)};
serviceCost=function(v){const m=M[v.m];return Math.round(m.price*.03*(100-v.cond)/100*(S.hubs[v.city]?1:1.6)*(S.parts>0?.7:1)*(S.mega.shop?.7:1)*(hasMod(v.city,'park')?.75:1))};
const _service=service;service=function(v,silent){if(S.parts>0)S.parts--;_service(v,silent)};
insMonth=function(){return (S.ins.v?S.veh.reduce((s,v)=>s+vval(v)*.0025*(v.up.bbox?.8:1),0):0)+(S.ins.c?Math.max(5000,S.mConRev*.015):0)};
cityF=function(ci,k){const x=Math.sin(ci*12.9898+k*78.233)*43758.5453,base=.8+.4*(x-Math.floor(x)),ind=INDC[C(ci).ind];return base*(ind&&ind.c.includes(k)?.72:ind&&ind.d.includes(k)?1.28:1)};
valuation=function(){return Math.max(1e6,netWorth()*1.3*(S.valm||1))};
Object.assign(UPG,{aero:['Aerodinamik kit','Yakıt -%5',1],xtank:['Ek yakıt deposu','Menzil +%15, hız +%2',1],sleep:['Yataklı kabin','Ekip yorgunluğu -%40',1],bbox:['Kara kutu','Sigorta primi -%20, kaza -%10',1]});
const _research=research;research=function(id){_research(id);if(S.rs&&S.rs.id===id&&S.dif!=='sandbox'){const t=TECH.find(x=>x.id===id);S.rs.u=S.day+Math.max(1,Math.round(t.t*(1-.05*S.ceo.sk.vis)))}};
const _runAd=runAd;runAd=function(k){const a=ADS.find(x=>x[0]===k);if(anyMod('mkt')&&!adOn(k)&&S.cash>=a[3]*.8){S.cash+=a[3]*.2;S.dCost-=a[3]*.2}_runAd(k)};

// ====================== SÖZLEŞMELER ======================
function decorate(c,starter){c.cur=curOf(c.fd);c.r0=rate(c.cur);
 if(hasMod(c.o,'rec'))c.pay=Math.round(c.pay*1.05);
 if(c.stg.length>1&&hasMod(c.stg[0].d,'xdock'))c.pay=Math.round(c.pay*1.15);
 if(!c.vip&&(hasMod(c.o,'call')||hasMod(c.o,'heli'))&&R()<.12){c.vip=1;c.pay=Math.round(c.pay*1.3)}
 if(!starter&&level()>=3&&R()<.05&&c.stg.length===1){c.smug=1;c.cargo='Kayıt dışı yük';c.eq='std';c.pay=Math.round(c.pay*2.3)}
 if(!starter&&c.pay>300e3&&R()<.4)c.term=pick([30,60]);
 if(S.bst>S.day)c.pay=Math.round(c.pay*1.03)}
const _genCon=genCon;
genCon=function(st){const n=S.con.length;_genCon(st);if(S.con.length>n)decorate(S.con[S.con.length-1],st)};
function pushCon(o,d,cat,tons,cg,mult,extra){const c=CATS[cat],est=estDays(o,d,cat);const pay=Math.round(tons*dist(o,d,cat)*c.rate*cg[1]*rnd(.95,1.25)*payMul(cat)*(mult||1));
 const k=Object.assign({id:S.seq++,o,d,cat,fo:o,fd:d,stg:[{o,d,cat}],si:0,cargo:cg[0],eq:cg[2],tons,pay,cl:ri(0,CLIENTS.length-1),dl:S.day+Math.ceil(est*rnd(1.6,2.3)+1),exp:S.day+ri(3,7),st:'open'},extra||{});decorate(k);S.con.push(k);return k}
function genRiver(){const rs=Object.values(RIVI);for(let t=0;t<10;t++){const r=pick(rs),o=pick(r),d=pick(r);if(o===d||!S.hubs[o]&&R()<.7)continue;if(!feas('barge',o,d))continue;
 const lv=level(),mt=cl(Math.floor(lv/2)+ri(-1,1),0,5);pushCon(o,d,'barge',Math.round(CATS.barge.cap[mt]*rnd(.4,.9)),pickCargo(),1);return}}
function genSpace(){const sp=S.mega.space;if(!sp)return;const out=R()<.6,o=out?sp.c:MARS,d=out?MARS:sp.c,ml=marsLvl(),mine=!out&&S.mars.b.mine&&R()<.6;const own=S.veh.filter(v=>M[v.m].cat==='rocket').map(v=>VS(v).cap),mc=own.length?Math.max(...own):CATS.rocket.cap[ri(0,2)],t=Math.max(1,Math.round(mc*rnd(.4,.9)));pushCon(o,d,'rocket',t,mine?['Nadir Mars minerali',4.5,'std']:['Mars kolonisi ikmali',1.5,'std'],(1+.15*(ml-1))*(S.mars.b.farm?1.2:1),{dl:S.day+45,exp:S.day+10})}
function genAid(ci){const hubs=Object.keys(S.hubs).map(Number).filter(h=>h!==ci&&feas('truck',h,ci));if(!hubs.length)return;const o=pick(hubs);
 pushCon(o,ci,'truck',ri(10,30),['İnsani yardım malzemesi',1.4,'std'],1,{aid:1,dl:S.day+ri(3,6)})}

// ====================== HAREKET ======================
nextLeg=function(v){if(!v.legs.length&&v.line){const st=v.line.s,i=st.indexOf(v.city),to=i<0?st[0]:st[(i+1)%st.length];if(to!==v.city)v.legs.push({a:v.city,b:to,line:i>=0?1:0})}
 if(!v.legs.length){v.st='idle';v.leg=null;return}
 const L=v.legs[0],m=M[v.m],cr=crewOf(v),c=CATS[m.cat];
 if(S.strike||!feas(m.cat,L.a,L.b,VS(v))||(cr&&cr.inj>S.day)){v.st='wait';v.leg=null;return}
 if(cr&&cr.fat>85&&v.autoRest!==false){v.st='rest';v.until=S.t+1;v.leg=null;return}
 v.legs.shift();const d=dist(L.a,L.b,m.cat);let days=legDays(v,L.a,L.b);
 const br=(100-v.cond)/100*(1.15-m.rel)*1.2*(v.up.gps?.6:1)*(hasT('tele')?.85:1);if(R()<br){const x=rnd(.5,2.5)*(S.parts>0?.5:1);days+=x;log('⚠️ '+vname(v)+' arızalandı! '+fd(x)+' gecikme.','r')}
 let inc=null;const w=[wxAt(L.a),wxAt(L.b)].reduce((s,x)=>Math.max(s,x?WX[x.k][3]:1),1);
 let crf=cr?(1-.12*(cr.lvl-1))*(cr.fat>80?2:1):1.3;if(cr&&cr.tr==='care')crf*=.65;if(cr&&cr.tr==='fast')crf*=1.2;crf*=(1-.15*S.safety)*(v.up.bbox?.9:1);
 if(R()<.004*w*(v.up.gps?.5:1)*crf*dif()[5]*(S.iron?1.3:1))inc='acc';else if(c.sea&&R()<pirateRisk(L.a,L.b)*dif()[5]*secMul())inc='pir';
 const liters=d*VS(v).fuel,f0=fuelCost(v,d,L.a);spend(f0);v.spent=(v.spent||0)+f0;
 if(!m.fp&&liters>0){let co2=liters*.0027;if(S.ccred>=co2){S.ccred-=co2}else{const tx=(co2-S.ccred)*S.co2p;S.ccred=0;spend(tx);v.spent+=tx;S.tot.co2=(S.tot.co2||0)+tx}}else if(m.fp)S.ccred+=d*.0006;
 if(c.sea)canalFees(L.a,L.b,VS(v).cap).forEach(f=>{spend(f[1]);v.spent+=f[1];S.tot.canal=(S.tot.canal||0)+f[1]});
 if((c.sea||['plane','pax','airship'].includes(m.cat))&&!(S.slots[L.a]&&(c.sea?S.slots[L.a].p:S.slots[L.a].a))&&!termL(L.a,c.sea?'p':'a')){const fee=c.sea?2000+VS(v).cap*.3:800+VS(v).cap*20;spend(fee);v.spent+=fee}
 const loaded=L.con||L.tr;if(loaded&&L.con){const k=S.con.find(x=>x.id===L.con),t=k?k.tons+(L.ex||[]).reduce((s,id)=>{const e=S.con.find(x=>x.id===id);return s+(e?e.tons:0)},0):0;const pk=[0,2,6][S.pack]*t;if(pk){spend(pk);v.spent+=pk}}
 v.st='move';v.leg={a:L.a,b:L.b,s:S.t,e:S.t+days,d,con:L.con,ex:L.ex,line:L.line,tr:L.tr,inc};if(OPT.anim&&!SIMU&&loaded&&cur!=='map'&&!document.getElementById('modal').classList.contains('on'))anim(v)};
function deliverCon(v,k,lost,L,dmg){if(!k)return;const m=M[v.m];
 if(lost){failCon(k,L.inc==='pir'?'Korsan saldırısı':'Kaza');return}
 if(k.si<k.stg.length-1){k.si++;const s=k.stg[k.si];k.o=s.o;k.d=s.d;k.cat=s.cat;k.st='open';k.v=null;k.exp=k.dl+3;log('🔀 Aktarma: '+k.cargo+' '+C(s.o).n+'\'da. Sıradaki aşama için '+CATS[s.cat].n.toLowerCase()+' gönder.','y');toast('🔀 Aktarma bekliyor: '+C(s.o).n);return}
 if(k.smug&&R()<.25*secMul()*(S.dif==='hard'?1.3:1)){const f=k.pay*fineMul();spend(f);S.rep=cl(S.rep-10,0,100);k.st='fail';S.tot.fail++;v.st='rest';v.until=S.t+5;log('🚔 Gümrük baskını! Kayıt dışı yüke el konuldu. Ceza '+fc(f)+', araç 5 gün bağlandı.','r');sfx('bad');return}
 const late=S.day>k.dl;let g=k.pay;
 if(late){g*=(k.eq==='frigo'||k.eq==='live')?.3:.6;S.tot.late++;S.xp=Math.max(0,S.xp-3);S.rep=cl(S.rep-3,0,100);S.cl[k.cl]=cl(S.cl[k.cl]-10,0,100);log('⏰ Gecikme cezası: '+k.cargo+' → '+C(k.fd).n+((k.eq==='frigo'||k.eq==='live')?' (bozulma, %70 kesinti)':' (%40 kesinti)'),'r')}
 else{S.rep=cl(S.rep+(k.vip?2:1)*.8+(k.aid?2:0),0,100);S.cl[k.cl]=cl(S.cl[k.cl]+5,0,100)}
 if(dmg>0){g*=1-dmg;log('📦 '+k.cargo+' yükünde %'+Math.round(dmg*100)+' hasar.','y')}
 const st=settle(g,k.fo,k.fd,{r0:k.r0});let net=st.net;S.mConRev+=net;
 if(S.cryOn&&S.coins[S.cryOn]){const cc=net*.1;net-=cc;S.coins[S.cryOn].own+=cc/S.coins[S.cryOn].p}if(k.fd===MARS)S.mars.pop+=k.tons*15*(S.mars.b.hab?2:1);
 if(k.term){S.ar.push({amtL:net*rate(k.cur),cur:k.cur,due:S.day+k.term,n:CLIENTS[k.cl]});rec(v,net,k.fd);S.tot.rev+=0}else{earn(net);rec(v,net,k.fd)}
 k.st='done';S.tot.del++;S.tot2.dc[m.cat]=(S.tot2.dc[m.cat]||0)+1;const lv=level();S.xp+=Math.round((6+Math.log10(g)*3)*(S.iron?1.5:1));
 S.ceo.xp+=1*(anyMod('pent')?1.5:1);while(S.ceo.xp>=S.ceo.lvl*50){S.ceo.xp-=S.ceo.lvl*50;S.ceo.lvl++;S.ceo.pts++;log('👔 CEO '+S.ceo.n+' seviye '+S.ceo.lvl+'! Yetenek puanı kazandın.','y')}
 recSet('bigDel',g,1);if(S.tot.del===1)addTL('İlk teslimat: '+k.cargo+' → '+C(k.fd).n);
 if(level()>lv){log('⭐ Seviye atladın: Seviye '+level()+'!','y');toast('⭐ Seviye '+level()+'!');sfx('lvl');addTL('Seviye '+level()+' oldun')}else sfx('cash');
 log('✅ '+vname(v)+' teslim etti: '+fn(k.tons)+' t '+k.cargo+' → '+C(k.fd).n+' +'+fc(net)+(k.term?' ('+k.term+' gün vadeli)':''),'a')}
arrive=function(v){const L=v.leg,m=M[v.m],c=CATS[m.cat],days=L.e-L.s;v.city=L.b;v.km+=L.d;S.tot.km+=L.d;
 const cr=crewOf(v);if(cr){cr.fat=Math.min(100,cr.fat+days*6*(cr.tr==='tough'?.7:1)*(v.up.sleep?.6:1));cr.xp+=days*(anyMod('acad')?1.5:1);const ol=cr.lvl;while(cr.lvl<5&&cr.xp>=CXP[cr.lvl+1])cr.lvl++;if(cr.lvl>ol)log('🎖️ '+cr.n+' '+cr.lvl+' yıldıza yükseldi!','a')}
 v.cond=Math.max(5,v.cond-L.d/c.wear*(1-S.mgr.maint*.1)*(hasT('pred')?.8:1)*(1.25-m.rel*.4));
 let lost=false,dmg=0;
 if(L.inc==='acc'){v.cond=Math.max(5,v.cond-30);const rp=m.price*.06,pay=S.ins.v?rp*.1:rp;spend(pay);v.spent+=pay;log('💥 '+vname(v)+' kaza yaptı! Onarım '+fc(pay)+(S.ins.v?' (sigorta karşıladı)':''),'r');sfx('bad');lost=R()<.4;
  if(cr){cr.fat=Math.min(100,cr.fat+20);if(R()<.5*(1-.2*S.safety)){cr.inj=S.day+ri(5,15);log('🚑 '+cr.n+' yaralandı, '+(cr.inj-S.day)+' gün iş göremez.','r')}}if(!lost)dmg=rnd(.1,.3)*[1.6,1,.4][S.pack]}
 if(L.inc==='pir'){const r=m.price*.02,pay=S.ins.v?r*.1:r;spend(pay);v.spent+=pay;log('🏴‍☠️ '+vname(v)+' korsan saldırısına uğradı! Fidye '+fc(pay)+(S.ins.v?' (sigorta)':''),'r');sfx('bad');lost=true}
 const stw=[wxAt(L.a),wxAt(L.b)].some(x=>x&&x.k==='storm');if(stw&&!lost&&R()<.25)dmg=Math.max(dmg,rnd(.05,.2)*[1.6,1,.4][S.pack]);
 if(L.con){deliverCon(v,S.con.find(x=>x.id===L.con),lost,L,dmg);(L.ex||[]).forEach(id=>deliverCon(v,S.con.find(x=>x.id===id),lost,L,dmg))}
 if(L.tr){const w=S.wh[L.b];if(lost){if(S.ins.c){const val=L.tr.t*cprice(L.a,L.tr.k)*.8;earn(val);log('🛡️ Sigorta yük bedelini ödedi: '+fc(val),'y')}else log('❌ '+fn(L.tr.t)+' t '+COMS[L.tr.k][0]+' kaybedildi!','r')}
  else if(w){const free=Math.max(0,whCap(L.b)-whUsed(L.b)),t=Math.min(free,L.tr.t),over=L.tr.t-t;w.st[L.tr.k]=(w.st[L.tr.k]||0)+t;if(over>0){earn(over*cprice(L.b,L.tr.k)*.8);log('📦 Depo dolu: '+fn(over)+' t ucuza satıldı.','y')}log('🏭 '+fn(t)+' t '+COMS[L.tr.k][0]+' '+C(L.b).n+' deposuna ulaştı.','a')}}
 if(L.line&&!lost){let g;if(c.pax){const p=Math.round(VS(v).cap*paxLoad(m.cat)*rnd(.92,1.05));g=p*L.d*c.fare*(S.fare[m.cat]||1)*dif()[3]*cpi();S.tot.pax=(S.tot.pax||0)+p}else g=VS(v).cap*rnd(.55,.95)*L.d*c.rate*.75*payMul(m.cat);
  const st=settle(g,L.a,L.b);earn(st.net);rec(v,st.net,L.b);S.xp+=0.5}
 if(v.auto&&S.hubs[v.city]&&v.cond<60)service(v,true);
 v.leg=null;nextLeg(v);if(v.st==='idle'){if(v.ai)autoDispatch(v);else if(v.ret)retDispatch(v)}};
function retDispatch(v){const m=M[v.m];let best=null,bs=0;openCons().forEach(c=>{if(c.o!==v.city||!vOk(v,c.cat,c.tons,c.eq,c.o,c.d))return;const t=legDays(v,c.o,c.d);if(S.t+t>c.dl+.5)return;const sc=c.pay/t;if(sc>bs){bs=sc;best=c}});
 if(best){best.st='active';best.v=v.id;v.legs=[{a:best.o,b:best.d,con:best.id}];nextLeg(v);log('↩️ '+vname(v)+' dönüş yükü buldu: '+best.cargo+' → '+C(best.d).n,'a')}}
vOk=function(v,cat,tons,eq,a,b){const m=M[v.m];if(modelLocked(m))return false;const ok=m.cat===cat||(cat==='plane'&&m.cat==='airship');
 return ok&&v.st==='idle'&&VS(v).cap>=tons&&(eq==='std'||v.eq===eq)&&feas(m.cat,v.city,a,VSm(m,v.up))&&feas(m.cat,a,b,VSm(m,v.up))};
stepVeh=function(){for(const v of S.veh){if(v.st==='deliv'&&S.t>=v.until){v.st='idle';log('🆕 '+vname(v)+' teslim alındı ('+C(v.city).n+')','a');dirty=true;if(v.ai)autoDispatch(v)}
 if(v.st==='rest'&&S.t>=v.until){const c=crewOf(v);if(c)c.fat=Math.min(c.fat,30);nextLeg(v);dirty=true}
 if(v.st==='rented'&&S.t>=v.until){v.st='idle';log('🔑 '+vname(v)+' kiradan döndü.','a');dirty=true}
 let g=0;while(v.st==='move'&&S.t>=v.leg.e&&g++<20){arrive(v);dirty=true}}};
resolveTenders=function(){const bm=1-.03*Math.min(3,modCount('meet'));S.tn=S.tn.filter(t=>{if(S.day<t.close)return true;if(!t.bid)return false;
 const act=S.rv.map((r,i)=>i).filter(i=>!S.rv[i].acq),rv=act.length?[0,1,2].map(()=>({i:pick(act),b:t.max*rnd(.72,1)/dif()[4]**.1})):[{i:-1,b:Infinity}],best=rv.reduce((a,b)=>a.b<b.b?a:b),me=t.bid*(1.15-S.rep/333)*bm;
 if(me<best.b){S.tot.tenders++;S.xp+=10;const est=estDays(t.o,t.d,t.cat);for(let i=0;i<t.trips;i++){const k={id:S.seq++,o:t.o,d:t.d,cat:t.cat,fo:t.o,fd:t.d,stg:[{o:t.o,d:t.d,cat:t.cat}],si:0,cargo:t.cargo,eq:'std',tons:t.tons,pay:Math.round(t.bid/t.trips),cl:t.cl,tender:1,dl:S.day+Math.ceil(est*2+3+i*Math.max(2,est)),exp:S.day+Math.ceil(est*2+3+i*Math.max(2,est)),st:'open',term:30};k.cur=curOf(k.fd);k.r0=rate(k.cur);S.con.push(k)}
  log('🔨 İhaleyi kazandın! '+C(t.o).n+' → '+C(t.d).n+' · '+t.trips+' sefer · '+fc(t.bid),'a');toast('🔨 İhale kazanıldı!');sfx('ach');addTL('İhale kazanıldı: '+C(t.o).n+' → '+C(t.d).n)}
 else log('🔨 İhaleyi '+RIV[best.i][0]+' kazandı ('+fc(best.b)+').','r');return false})};
const _newV=newV;newV=function(mid,city,o){const v=_newV(mid,city,o);Object.assign(v.up,{aero:0,xtank:0,sleep:0,bbox:0,gen:S.gen[mid]||0});if(CATS[M[mid].cat].city)v.ai=0;
 if(S.veh.length===1)addTL('İlk araç: '+M[mid].name);if(!S.recd.fleet||S.veh.length>S.recd.fleet.v)recSet('fleet',S.veh.length,1);return v};
const _buyHub=buyHub;buyHub=function(i){const had=Object.keys(S.hubs).some(h=>C(+h).cc===C(i).cc);_buyHub(i);if(S.hubs[i]){if(!S.bld[i])S.bld[i]={lvl:1,m:{},inv:0};S.rentL[i]=C(i).cost*.012*rate(curOf(i));
 if(!had){addTL(flg(i)+' '+ctry(i)[0]+' pazarına girildi ('+C(i).n+')');log(flg(i)+' '+ctry(i)[0]+' pazarına girdin! Kur: 1 $ = '+rate(curOf(i)).toFixed(2)+' '+curOf(i),'a')}}};
const _sellV=sellV;sellV=function(id){const v=S.veh.find(x=>x.id===id);if(v&&v.lease)return toast('Leasing aracı satılamaz. Önce borcunu kapat.');_sellV(id)};

// ====================== GÜNLÜK EKSTRALAR ======================
const _daily=daily;
daily=function(){const monthly=S.day+1>=S.month,quarter=(S.day+1)%90===0,yearly=Math.floor((S.day+1)/360)>Math.floor(S.day/360);
 const r0=S.dRev;_daily();
 // kurlar, enflasyon, kripto
 for(const k in S.rate){const c=CUR[k];S.rate[k]=Math.max(c.b*.3,S.rate[k]*Math.exp(c.dr/360+c.v*gauss()/19))}
 S.infl=cl(S.infl+rnd(-.002,.002),.01,.15);S.cpi*=1+S.infl/360;COINS.forEach(([k,,,vol,dr])=>{const o=S.coins[k];o.p=Math.max(1e-4,o.p*Math.exp(dr+vol*gauss()));o.h.push(o.p);if(o.h.length>60)o.h.shift()});marsDaily();S.co2p*=1+.08/360;
 // tatiller
 const h=holiday();if(h&&(!S.hol||S.hol!==h[2])){S.hol=h[2];log(h[3]+' '+h[2]+' başladı! Navlun talebi '+(h[4]>1?'arttı':'azaldı')+'.','y')}else if(!h)S.hol=null;
 // ek teklifler
 for(const i in S.bld){if(!S.hubs[i])continue;const b=S.bld[i];let n=(b.m.sales?1:0)+(b.lvl>=6?1:0);while(n-->0){const before=S.con.length;for(let t=0;t<5&&S.con.length===before;t++)genCon()}}
 if(R()<.5)genRiver();if(S.mega.space&&R()<.6)genSpace();if(S.bst>S.day)genCon();
 // ekip: yorgunluk, yaş, sağlık
 S.crew.forEach(c=>{if(anyMod('gym'))c.fat=Math.max(0,c.fat-10)});
 let mb=2*Math.min(3,modCount('cafe'))+3*Math.min(2,modCount('gym'))+3*Math.min(2,modCount('kids'))+2*S.ceo.sk.lead+(S.culture==='happy'?10:S.culture==='eff'?-10:0)+S.crew.filter(c=>c.tr==='social').length*.3;
 S.mood=cl(S.mood+mb*.1,0,100);if(anyMod('kids'))S.union=cl(S.union-.5,0,100);
 if(anyMod('solar'))S.ccred+=5*modCount('solar');
 // şehir içi dağıtım (kurye/van/drone)
 const per={};S.veh.filter(v=>v.st==='parcel').forEach(v=>{per[v.city]=(per[v.city]||0)+1});
 S.veh.filter(v=>v.st==='parcel').forEach(v=>{const m=M[v.m],k=per[v.city],inc=VS(v).cap*Math.sqrt(popOf(v.city))*60*payMul('truck')/(1+.05*(k-1))*(m.tech==='drone'?1.4:1);
  const fc0=fuelCost(v,150,v.city);const st=settle(inc,v.city,v.city);earn(st.net);spend(fc0);v.earned+=st.net;v.spent=(v.spent||0)+fc0;S.tot.parcel=(S.tot.parcel||0)+st.net;S.rcat.van=(S.rcat.van||0)+st.net;v.km+=150;v.cond=Math.max(5,v.cond-.4)});
 // kiralanan araçlar
 S.veh.filter(v=>v.st==='rented').forEach(v=>{const g=M[v.m].price*.0008;earn(g);v.earned+=g;v.cond=Math.max(5,v.cond-.3)});
 // fabrikalar
 for(const ci in S.fact){const f=S.fact[ci],w=S.wh[ci],R0=FACT[f.k];if(!w||!S.hubs[ci])continue;let ok=R0[2].every(([k,q])=>(w.st[k]||0)>=q*f.lvl);
  if(ok&&whUsed(+ci)+R0[3][1]*f.lvl<=whCap(+ci)){R0[2].forEach(([k,q])=>w.st[k]-=q*f.lvl);w.st[R0[3][0]]=(w.st[R0[3][0]]||0)+R0[3][1]*f.lvl;f.days=(f.days||0)+1}else f.idle=(f.idle||0)+1}
 // mega projeler
 let mi=0;const mg=S.mega;if(mg.road)mi+=35e3*Math.sqrt(popOf(mg.road.a)+popOf(mg.road.b));if(mg.hyper)mi+=400e3*Math.sqrt(popOf(mg.hyper.a)*popOf(mg.hyper.b))/4;if(mg.space)mi+=500e3;
 if(mg.fuel)mi+=15e3*mg.fuel.n;if(mg.charge)mi+=12e3;if(mg.shop)mi+=10e3;if(mg.museum)mi+=15e3;if(mg.factory)mi+=S.custom.length*60e3;
 mi*=ECO[S.eco.i][1]*cpi();if(mi){earn(mi);S.tot.mega=(S.tot.mega||0)+mi;S.rcat.mega=(S.rcat.mega||0)+mi}
 // gayrimenkul değeri
 S.props.forEach(p=>{p.val*=1+(ECO[S.eco.i][1]-1)*.002+S.infl/360});
 // alacaklar
 S.ar=S.ar.filter(r=>{if(r.due>S.day)return true;if(R()<.02*fineMul()){log('💸 '+r.n+' ödemesini yapmadı! '+fl(r.amtL/rate(r.cur),r.cur)+' alacak battı.','r');return false}const u=r.amtL/rate(r.cur);earn(u);log('💰 Vadeli tahsilat: '+r.n+' '+fmtN(r.amtL)+' '+r.cur+' = '+fc(u),'a');return false});
 // vadeli işlemler
 S.fut=S.fut.filter(f=>{if(f.exp>S.day)return true;const idx=f.k==='fuel'?S.fuel:freightIdx(),pl=f.amt*f.dir*(idx/f.e0-1)*5;S.cash+=f.amt+pl;log('📉 Vadeli işlem kapandı: '+(pl>=0?'+':'')+fc(pl),pl>=0?'a':'r');return false});
 // ambargo, afet, altyapı
 S.emb=S.emb.filter(e=>e.u>S.day);for(const c in S.dis)if(S.dis[c]<=S.day)delete S.dis[c];
 const myC=[...new Set(Object.keys(S.hubs).map(h=>C(+h).cc))],allC=Object.keys(CTRY).filter(k=>k!=='MR');
 if(R()<.003*(S.iron?1.5:1)&&myC.length){const a=pick(myC),b=pick(allC.filter(x=>x!==a));S.emb.push({a,b,u:S.day+ri(30,60)});log('🚫 '+CTRY[a][1]+' '+CTRY[a][0]+' ile '+CTRY[b][1]+' '+CTRY[b][0]+' arasında ticaret ambargosu!','r');toast('🚫 Ambargo!')}
 if(R()<.004*(S.iron?1.5:1)){const ci=ri(0,N-1);if(ci!==MARS){S.dis[ci]=S.day+ri(7,15);log('🌋 '+C(ci).n+' şehrinde doğal afet! Ulaşım yavaşladı, yardım taşıma işleri açıldı.','r');for(let k=0;k<3;k++)genAid(ci)}}
 if(R()<.002){const hs=Object.keys(S.hubs).map(Number);if(hs.length>1){const a=pick(hs),b=pick(hs);if(a!==b&&hav(a,b)<1500&&C(a).land===C(b).land){const k=a<b?a+'_'+b:b+'_'+a;S.infra[k]=.85;log('🌉 '+C(a).n+' – '+C(b).n+' arasında yeni köprü/tünel açıldı! Mesafe %15 kısaldı.','a')}}}
 // rakipler: fiyat savaşı, ortaklık, CEO açıklamaları, düşmanca devralma
 S.rv.forEach((r,i)=>{if(r.acq)return;if(S.pw[i]>S.day)r.nw*=.995;if(S.jv[i]&&monthly){const p=S.jv[i]*.02;earn(p);log('🤝 '+RIV[i][0]+' ortaklık geliri: '+fc(p),'a')}});
 if(R()<.03){const act=S.rv.map((r,i)=>i).filter(i=>!S.rv[i].acq);if(act.length){const i=pick(act);log('🗞️ '+RIV[i][0]+' CEO\'su '+RIVCEO[i][0]+': "'+pick(RIVCEO[i][1])+'"')}}
 if(S.pub>=.3&&!S.ht&&R()<.004){const act=S.rv.map((r,i)=>i).filter(i=>!S.rv[i].acq&&S.rv[i].nw>netWorth()*.5);if(act.length){const i=pick(act);S.ht={i,u:0};openM('⚠️ Düşmanca devralma girişimi!',`<div>${RIV[i][0]} halka açık hisselerini topluyor ve yönetim kurulunda söz hakkı istiyor.</div>
  <span class="btn g" onclick="defendHT(1)">🛡️ Hisse geri alımıyla savun (${fc(valuation()*S.pub*.4)})</span><span class="btn s" onclick="defendHT(0)">Kabul et (90 gün ödemeler -%5)</span>`)}}
 // seçimler, nüfus, model yılı, emeklilik, denetim
 if(yearly){myC.forEach(cc=>{const d=rnd(-.03,.03);S.taxAdj[cc]=cl((S.taxAdj[cc]||0)+d,-.08,.08);log('🗳️ '+CTRY[cc][1]+' '+CTRY[cc][0]+' seçimleri: kurumlar vergisi '+(d>0?'arttı':'azaldı')+' (%'+((CTRY[cc][7]+S.taxAdj[cc])*100).toFixed(1)+').','y')});
  for(let i=0;i<N;i++)S.popm[i]=(S.popm[i]||1)*(1+rnd(-.01,.04));
  for(let k=0;k<5;k++){const m=pick(M.slice(0,BASE_M));S.gen[m.id]=(S.gen[m.id]||0)+1;log('🆕 '+m.brand+' '+m.name+' yeni nesil ('+(S.gen[m.id]+1)+'. nesil) piyasada!','a')}
  S.crew=S.crew.filter(c=>{c.age++;if(c.age<65)return true;const sev=3000*c.lvl*cpi();spend(sev);log('🎉 '+c.n+' emekli oldu. Kıdem tazminatı '+fc(sev),'y');if(c.v){const v=S.veh.find(x=>x.id===c.v);if(v){const n=newCrew(1);n.v=v.id;v.cr=n.id;S.crew.push(n)}}return false});
  if(S.offshore&&R()<.15*fineMul()){const f=netWorth()*.1;spend(f);S.rep=cl(S.rep-15,0,100);log('🕵️ Vergi denetimi offshore yapını buldu! Ceza '+fc(f),'r');sfx('bad')}
  addTL('Yıl '+yearNow()+' başladı · net değer '+fc(netWorth()))}
 if(monthly){let mc=bldMonth()+S.veh.reduce((s,v)=>s+(v.lease?v.lease.m:0),0)+S.props.reduce((s,p)=>-p.val*p.y/12+s,0);
  S.veh.forEach(v=>{if(v.lease){v.lease.left--;if(v.lease.left<=0){delete v.lease;log('🔑 '+vname(v)+' leasing bitti, araç artık senin.','a')}}});
  for(const h in S.slots){const s=S.slots[h];mc+=(s.p?30e3:0)+(s.a?20e3:0)}
  S.bonds=S.bonds.filter(b=>{spend(b.amt*b.cp/12);if(b.due<=S.day){S.cash-=b.amt;log('📜 Tahvil vadesi doldu, '+fc(b.amt)+' geri ödendi.');return false}return true});
  if(mc>0)spend(mc);else earn(-mc);
  const best=S.crew.slice().sort((a,b)=>b.xp-a.xp)[0];if(best){spend(2000);S.mood=cl(S.mood+2,0,100);log('🏅 Ayın çalışanı: '+best.n+' ('+'★'.repeat(best.lvl)+')','a')}
  const rv=S.rv.filter(r=>!r.acq).reduce((m,r)=>Math.max(m,r.nw),0);if(netWorth()>1e9&&netWorth()>rv*2&&R()<.2){const f=netWorth()*.03*fineMul();spend(f);log('⚖️ Rekabet Kurumu tekel soruşturması: ceza '+fc(f),'r')}}
 if(quarter){if(S.pub>0){const g=S.qRev>S.qPrev*1.05;S.valm=cl((S.valm||1)*(g?1.05:.93),.5,2);S.rep=cl(S.rep+(g?2:-2),0,100);log('📊 Yatırımcı toplantısı: çeyrek geliri '+fc(S.qRev)+' — '+(g?'hedef tutturuldu, hisse değeri arttı':'hedef kaçırıldı, hisse değeri düştü')+'.',g?'a':'r')}
  S.qPrev=S.qRev;S.qRev=0}
 S.qRev+=S.dRev||S.lastRev;
 // kurul toplantısı ve olaylar
 if(S.day>=S.boardD){S.boardD=S.day+90;if(S.veh.length>=3){const b=pick(BOARD);decision('🏛️ Yönetim kurulu toplantısı',b)}}
 else if(S.day>=S.evtD){S.evtD=S.day+ri(18,35);if(S.veh.length>=2)decision('💬 Şirketten haber',pick(STORY))}
 // iflas kontrolü
 if(S.cash<0)S.neg++;else S.neg=0;if(S.neg===30)openM('🚨 İflasın eşiğindesin!',`<div>Kasa 30 gündür ekside. Konkordato ilan edebilir veya varlık satabilirsin.</div><span class="btn r" onclick="konk(1)">⚖️ Konkordato (borç -%40, itibar -30)</span><span class="btn s" onclick="konk(0)">🚚 Filonun %30'unu sat</span>`);
 // haftalık meydan okuma
 if(!S.chal||S.day>=S.chal.u)newChal();
 // rekorlar
 recSet('cash',S.cash,1);if(netWorth()>=1e6&&!S.recd.m1)S.recd.m1={v:S.day+1,d:S.day+1};if(netWorth()>=1e9&&!S.recd.b1){S.recd.b1={v:S.day+1,d:S.day+1};addTL('💎 Milyarder oldun!')}
 // gerçek zamanlı modda sağ kalım
 dirty=true};
const RIVCEO=[['Kemal Atlas',['Pazarın hâkimi biziz!','Küçük firmaları yutacağız.']],['Leyla Boğaz',['Müşteri memnuniyeti her şeydir.','Bu çeyrek rekor kırdık.']],['Viktor Trans',['Avrasya koridoru bizim!','Fiyat savaşından korkmayız.']],
 ['Marina Okyanus',['Denizler bizim işimiz.','Yeni gemiler sipariş ettik.']],['Erik Nordstjern',['Kuzey rotası geleceğin rotası.','Rakiplerimizi yakından izliyoruz.']],['Hiro Pacific',['Asya-Pasifik bizim evimiz.','Teknolojide bir adım öndeyiz.']]];
function decision(title,ev){const id='D'+S.day;window._dec=ev[1];openM(title,`<div>${ev[0]}</div>`+ev[1].map((o,i)=>`<span class="btn ${i?'s':''}" onclick="pickDec(${i})">${o[0]}</span>`).join(''))}
function pickDec(i){const o=window._dec&&window._dec[i];if(o){o[1]();log('🗳️ Karar: '+o[0])}window._dec=null;closeM();render()}
function defendHT(y){const h=S.ht;if(!h)return;if(y){const c=valuation()*S.pub*.4;if(S.cash<c){toast('Yetersiz bakiye');return}S.cash-=c;S.pub=Math.max(0,S.pub-.1);log('🛡️ Devralma girişimi püskürtüldü.','a')}else{h.u=S.day+90;log('⚠️ '+RIV[h.i][0]+' yönetim kurulunda; 90 gün ödemeler -%5.','r')}if(y)S.ht=null;closeM();render()}
function konk(k){if(k){S.loan*=.6;S.bonds.forEach(b=>b.amt*=.6);S.rep=cl(S.rep-30,0,100);S.cash=Math.max(S.cash,0);log('⚖️ Konkordato ilan edildi.','r')}else{const vs=S.veh.filter(v=>v.st==='idle'&&!v.lease).slice(0,Math.ceil(S.veh.length*.3));vs.forEach(v=>{S.cash+=vval(v);const c=crewOf(v);if(c)c.v=null;S.veh=S.veh.filter(x=>x!==v)});log('🚚 '+vs.length+' araç satıldı.','y')}S.neg=0;closeM();render()}
const CHAL=[['truck','Bu hafta 6 kamyon teslimatı yap',6],['train','Bu hafta 3 tren teslimatı yap',3],['ship','Bu hafta 2 gemi teslimatı yap',2],['plane','Bu hafta 3 uçak teslimatı yap',3],['barge','Bu hafta 2 nehir gemisi teslimatı yap',2]];
function newChal(){const ok=CHAL.filter(c=>CATS[c[0]].lvl<=level());const c=pick(ok.length?ok:CHAL);S.chal={k:c[0],t:c[1],n:c[2],b:S.tot2.dc[c[0]]||0,u:S.day+7,rw:Math.round((50e3+level()*level()*15e3)*3),cl:0}}
function chalProg(){const c=S.chal;return c?cl(((S.tot2.dc[c.k]||0)-c.b)/c.n,0,1):0}
function claimChal(){const c=S.chal;if(!c||c.cl||chalProg()<1)return;c.cl=1;S.cash+=c.rw;S.xp+=20;toast('🏁 Meydan okuma ödülü: '+fc(c.rw));sfx('ach');render()}

// ====================== DÖNGÜ (gerçek zamanlı mod) ======================
loop=function(ts){const dt=Math.min(.25,(ts-(lastT||ts))/1000);lastT=ts;
 if(S&&!paused&&S.speed>0){S.t+=S.realtime?dt/86400*S.speed:dt*S.speed/4;stepVeh();while(Math.floor(S.t)>S.day)daily()}
 if(S){if(dirty&&ts-lastRender>350&&cur!=='map')render();else tickUI();drawTop();if(cur==='map')drawMap()}
 requestAnimationFrame(loop)};
offline=function(){if(!S||!S.rts||(!S.speed&&!S.realtime))return;const min=(Date.now()-S.rts)/60000,days=S.realtime?Math.min(30,min/1440):Math.min(3,min/10);S.rts=Date.now();if(days<.1)return;
 const c0=S.cash,d0=S.tot.del,r0=S.tot.rev;simulate(days);dirty=true;
 openM('🌙 Sen yokken…',`<div><b>${fd(days)}</b> geçti${S.realtime?' (gerçek zamanlı mod, en fazla 30 gün)':' (en fazla 3 gün; gerçek 10 dakika = 1 gün)'}.</div><div class="st"><div>Teslimat<b>${S.tot.del-d0}</b></div><div>Gelir<b class="up">${fc(S.tot.rev-r0)}</b></div><div>Kasa değişimi<b class="${S.cash>=c0?'up':'dn'}">${fc(S.cash-c0)}</b></div></div>`)};

// ====================== SES (seviye, parçalar, motor sesi) ======================
let VOLK=1;
tone=function(f,t0,d,type,vol){const a=AC,o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.value=f;g.gain.setValueAtTime(0.0001,t0);g.gain.linearRampToValueAtTime(Math.max(.0002,(vol||.1)*VOLK),t0+.02);g.gain.exponentialRampToValueAtTime(.0001,t0+d);o.connect(g);g.connect(a.destination);o.start(t0);o.stop(t0+d+.05)};
const _sfx=sfx;sfx=function(k){VOLK=OPT.vs==null?.8:OPT.vs;_sfx(k)};
const TRACKS=[['Lojistik Ambient',88,'sine',[[57,60,64],[53,57,60],[48,52,55],[55,59,62]]],['Elektronik Yolculuk',112,'square',[[50,53,57],[46,50,53],[48,52,55],[45,48,52]]],['Akustik Liman',76,'triangle',[[55,59,62],[52,55,59],[48,52,55],[50,54,57]]]];
musicTick=function(){if(!OPT.mus||!AC||AC.state!=='running')return;VOLK=OPT.vm==null?.6:OPT.vm;const T=TRACKS[OPT.trk||0],st=60/T[1]/2;if(mNext<AC.currentTime)mNext=AC.currentTime+.05;
 while(mNext<AC.currentTime+.5){const ch=T[3][Math.floor(mStep/16)%4],i=mStep%8;
  if(mStep%16===0)ch.forEach(n=>tone(mf(n-12),mNext,st*15,'triangle',.018));
  if(R()<.85)tone(mf(ch[[0,1,2,1,0,2,1,2][i]]+12),mNext,st*1.8,T[2],T[2]==='square'?.01:.022);
  if(i%4===0)tone(mf(ch[0]-24),mNext,st*3.5,'sine',.045);mNext+=st;mStep++}};
function engine(){if(!OPT.snd||!AC||AC.state!=='running')return;VOLK=OPT.vs==null?.8:OPT.vs;const t=AC.currentTime;tone(55,t,.6,'sawtooth',.03);tone(82,t+.05,.5,'sawtooth',.02);tone(110,t+.2,.4,'square',.012)}
function anim(v){engine();const m=M[v.m],d=document.createElement('div');d.className='anim';d.innerHTML=`<div class="car">${vsvg(m)}</div><div class="road"></div><b>${CATS[m.cat].ic} ${C(v.leg.a).n} → ${C(v.leg.b).n}</b>`;document.body.appendChild(d);setTimeout(()=>d.remove(),1600)}
const _vsvg=vsvg;vsvg=function(m){return _vsvg(S&&S.logo&&S.logo.paint?Object.assign({},m,{col:S.logo.col}):m)};

const _hubOk=hubOk;hubOk=function(cat,h){if(cat==='barge')return Object.values(RIVI).some(r=>r.includes(h));if(cat==='rocket')return !!S.mega.space&&S.mega.space.c===h;if(C(h).land==='MARS')return false;return _hubOk(cat,h)};
let SIMU=0;const _simulate=simulate;simulate=function(d){SIMU=1;try{_simulate(d)}finally{SIMU=0}};

// ====================== KRİPTO PARALAR ======================
const COINS=[['LJC','LojiCoin',30000,.04,.0004],['KRG','KargoToken',2.5,.08,.001],['NVL','NavlunNet',140,.06,0],['DZB','DenizBit',.5,.12,-.0006]];
// ====================== MARS KOLONİSİ ======================
const MLV=[0,2e3,8e3,25e3,80e3,250e3],MLN=['Karakol','Üs','Yerleşim','Kasaba','Şehir','Metropol'];
const MB=[['hab','Kubbe habitat','🏠',80e6,'Koloni nüfusu 2 kat hızlı büyür'],['farm','Sera','🌱',60e6,'Mars seferleri +%20 ödeme'],['water','Buz/su çıkarma','💧',120e6,'Roket yakıtı Mars\'ta üretilir: yakıt -%25'],
 ['solar','Güneş tarlası','☀️',90e6,'Mars şubesi gideri yok, +100 karbon kredisi/gün'],['ramp','Roket rampası','🛫',150e6,'Roket seferleri 3 gün kısa'],['mine','Nadir maden ocağı','⛏️',250e6,'Mars→Dünya maden işleri (×3 ödeme) ve günlük maden geliri']];
function marsLvl(){let l=1;MLV.forEach((t,i)=>{if(S.mars.pop>=t)l=i+1});return Math.min(6,l)}
function marsDaily(){const m=S.mars;if(!S.mega.space)return;m.pop*=1.0008*(m.b.hab?1.0008:1);
 if(m.dust<=S.day&&R()<.02){m.dust=S.day+ri(3,8);log('🌪️ Mars\'ta toz fırtınası! Roket seferleri %30 uzun sürecek.','y')}
 if(m.b.solar)S.ccred+=100;if(m.b.mine&&S.hubs[MARS]){const g=120e3*marsLvl()*cpi();earn(g);S.rcat.mega=(S.rcat.mega||0)+g}
 if(S.hubs[MARS]&&!m.b.solar&&S.day%30===0)spend(2e6);
 const l=marsLvl();if(l>(m.l||1)){m.l=l;log('🔴 Mars kolonisi büyüdü: '+MLN[l-1]+' ('+fn(m.pop)+' kişi)! Mars işleri daha kârlı.','a');addTL('🔴 Mars kolonisi: '+MLN[l-1])}}
// ====================== OPTİMİZASYON ======================
let CIX=null,CIXa=null,CIXn=-1;
crewOf=function(v){if(CIXa!==S.crew||CIXn!==S.crew.length){CIX=new Map();for(const c of S.crew)CIX.set(c.id,c);CIXa=S.crew;CIXn=S.crew.length}return CIX.get(v.cr)};
let RTC={d:-1,s:null,v:'BBB'};const _rating=rating;rating=function(){if(RTC.d!==S.day||RTC.s!==S)RTC={d:S.day,s:S,v:_rating()};return RTC.v};
const HEAVY=new Set(['world','hubs','tele','props','staff','stats','notif','prefs','editor','design','recs','fin','office','market','con','fleet','shop','mars']);
function isTyping(){const a=document.activeElement;return !!a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName)&&!!a.closest('#main,#mbd')}
let lastTop=0,lastTick=0,lastMap=0;
loop=function(ts){const dt=Math.min(.25,(ts-(lastT||ts))/1000);lastT=ts;
 if(S&&!paused&&S.speed>0){S.t+=S.realtime?dt/86400*S.speed:dt*S.speed/4;stepVeh();while(Math.floor(S.t)>S.day)daily()}
 if(S){if(dirty&&cur!=='map'&&!isTyping()&&ts-lastRender>(HEAVY.has(cur)?1500:400))render();else if(ts-lastTick>200){lastTick=ts;tickUI()}
  if(ts-lastTop>250){lastTop=ts;drawTop()}if(cur==='map'&&ts-lastMap>33){lastMap=ts;drawMap()}}
 requestAnimationFrame(loop)};
tickUI=function(){const els=document.querySelectorAll('[data-p]');if(!els.length)return;const mp=new Map();for(const v of S.veh)mp.set(''+v.id,v);
 els.forEach(e=>{const v=mp.get(e.dataset.p);if(v&&v.leg)e.style.width=(cl((S.t-v.leg.s)/(v.leg.e-v.leg.s),0,1)*100)+'%'})};
