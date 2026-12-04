'use strict';
// ====================== YOL AĞI ======================
const ROADS=(()=>{const out=[],seen={},cs=CITIES.filter(c=>c.land!=='MARS');cs.forEach(a=>{const near=cs.filter(b=>b!==a&&b.land===a.land).map(b=>[b,havLL(a.lat,a.lon,b.lat,b.lon)]).filter(x=>x[1]<1700).sort((p,q)=>p[1]-q[1]).slice(0,3);
 near.forEach(([b,d])=>{const k=a.i<b.i?a.i+'_'+b.i:b.i+'_'+a.i;if(seen[k])return;seen[k]=1;out.push([a.i,b.i,(a.pop||0)>=2&&(b.pop||0)>=2&&d<1300?1:0])})});return out})();
// ====================== KEŞİF ======================
const _mig10=mig;mig=function(){_mig10();if(!S.seen){S.seen={};Object.keys(S.hubs).forEach(h=>S.seen[h]=1);S.veh.forEach(v=>S.seen[v.city]=1)}};
const _arr10=arrive;arrive=function(v){_arr10(v);if(!S.seen[v.city]){S.seen[v.city]=1;if(Object.keys(S.seen).length%10===0)toast('🧭 Keşfedilen şehir: '+Object.keys(S.seen).length)}};
function explored(){return (Object.keys(S.seen||{}).length/Math.max(1,N-1)*100).toFixed(2).replace('.',',')}
function myLoc(){const c=S.here?capOf(S.here):C(0),h=Object.keys(S.hubs).map(Number).find(i=>C(i).cc===S.here);const t=h!==undefined?C(h):c;MV={x:t.lon,y:t.lat,z:9}}
function mapTab(k){if(k==='map')return;if(k==='quick')return quickJobs();if(k==='con')return go('con',{f:'open'});if(k==='act')return go('con',{f:'act'});if(k==='tn')return go('con',{f:'tn'});go(k)}
function quickJobs(){const rows=[];openCons().forEach(c=>{const vs=eligible(c);if(!vs.length)return;let best=null,bt=1e9;vs.forEach(v=>{let t=legDays(v,c.o,c.d)+(v.city!==c.o?legDays(v,v.city,c.o):0);if(t<bt){bt=t;best=v}});if(S.t+bt<=c.dl+.5)rows.push([c,best,bt,c.pay/bt])});rows.sort((a,b)=>b[3]-a[3]);
 openM('⚡ Hızlı iş',`<div class="mu">Hemen gönderebileceğin en kârlı işler (günlük kazanca göre).</div>`+(rows.slice(0,8).map(([c,v,t,pd])=>`<div class="li"><div class="f"><b>${CATS[c.cat].ic} ${C(c.o).n} → ${C(c.d).n}</b><span>${fn(c.tons)} t ${c.cargo} · ${fc(c.pay)} · ${fd(t)} · ≈${fc(pd)}/gün · ${vname(v)}</span></div><span class="btn sm g" onclick="assign(${c.id},${v.id})">Gönder</span></div>`).join('')||'<div class="empty">Şu an hemen gönderilebilecek iş yok.</div>'))}
// ====================== KAYDIRMA, YAKINLAŞTIRMA (fare tekeri + iki parmak) ======================
const _im10=initMap;initMap=function(){_im10();const cv=document.getElementById('mapc');if(!cv||cv._pz)return;cv._pz=1;const pts=new Map();let d0=0,z0=0;
 cv.addEventListener('wheel',e=>{e.preventDefault();zoom(e.deltaY<0?1.15:1/1.15)},{passive:false});
 cv.addEventListener('pointerdown',e=>{pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size===2){const [a,b]=[...pts.values()];d0=Math.hypot(a[0]-b[0],a[1]-b[1]);z0=MV.z;drag=null}});
 cv.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size===2&&d0){const [a,b]=[...pts.values()];MV.z=cl(z0*Math.hypot(a[0]-b[0],a[1]-b[1])/d0,1,20);drag=null}});
 const up=e=>{pts.delete(e.pointerId);if(pts.size<2)d0=0};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up)};
