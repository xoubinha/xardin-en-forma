{
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// ── Rutina: "veces x series|repeticións|tempo|descanso|esforzo" para as 8 semanas
const TAB={S:'Superior',I:'Inferior',C:'Completo'};
const EX={
S:[
['flex','Flexións inclinadas','Se chegas a 8, aumenta a inclinación.','incline push ups','2x2|6-10|3020|90-120|6;1x2|6-10|3020|90-120|6;1x2|6-10|3020|90-120|7;3x3|6-10|3020|90-120|7;1x3|6-10|3020|90-120|8'],
['remo','Remo con botella de auga','Se chegas a 12, sobes o peso. Faino con cada brazo.','remo a una mano con botella','3x2|6-10|3020|90-120|6;1x2|6-10|3020|90-120|7;3x3|8-12|3020|90-120|7;1x3|8-12|3020|90-120|8'],
['press','Press de ombro con botellas','Se chegas a 12, sobes o peso. Faino con cada brazo.','press de hombro con botellas','3x2|6-10|2010|90-120|6;1x2|6-10|2010|90-120|7;2x3|8-12|2010|90-120|7;1x3|8-12|3010|90-120|7;1x3|8-12|3010|90-120|8'],
['curl','Curl de bíceps con botellas','Se chegas a 12, sobes o peso. Faino con cada brazo.','curl de biceps con botellas','3x2|6-10|3010|90-120|6;1x2|6-10|3010|90-120|7;3x3|8-12|3010|90-120|7;1x3|8-12|3010|90-120|8'],
['plancha','Pranchas estáticas','Importante ter a lumbar recta!','plancha abdominal principiantes','2x2|10-15 seg|X|90|6;1x2|10-15 seg|X|90|7;1x3|10-15 seg|X|90|7;3x3|15-20 seg|X|90|7;1x3|15-20 seg|X|90|8']],
I:[
['senta','Sentadilla con cadeira de apoio','','sentadilla con silla de apoyo','3x2|6-10|3020|90-120|6;1x2|6-10|3020|90-120|7;3x3|8-12|3020|90-120|7;1x3|8-12|3020|90-120|8'],
['ponte','Ponte de glúteo','Deitada boca arriba, eleva a cadeira apertando os glúteos. Aguanta 1-2 segundos arriba! Se chegas a 15, sobe o peso (pon unha botella).','puente de gluteo','3x2|6-10|3020|90-120|6;1x2|6-10|3020|90-120|7;3x3|8-12|3020|90-120|7;1x3|8-12|3020|90-120|8'],
['later','Pasos laterais','O peso ten que estar na perna que queda no centro. As repeticións son por perna.','zancada lateral principiantes','3x2|6-10|2010|90-120|6;1x2|6-10|2010|90-120|7;2x3|8-12|2010|90-120|7;1x3|8-12|3010|90-120|7;1x3|8-12|3010|90-120|8'],
['steps','Step-ups','Idealmente na escaleira. As repeticións son por perna.','step ups escalon','3x2|8-12|3010|90-120|6;1x2|8-12|3010|90-120|7;3x3|8-12|3010|90-120|7;1x3|8-12|3010|90-120|8'],
['puntas','Poñerse de puntillas','','elevacion de talones de pie','2x2|8-10|3010|90|6;1x2|8-10|3010|90|7;1x3|8-10|3010|90|7;3x3|10-15|3010|90|7;1x3|10-15|X|90|8']],
C:[
['flex','Flexións inclinadas','Se chegas a 8, aumenta a inclinación.','incline push ups','3x2|6-10|3020|90-120|6;1x2|6-10|3020|90-120|7;3x3|6-10|3020|90-120|7;1x3|6-10|3020|90-120|8'],
['senta','Sentadilla con cadeira de apoio','','sentadilla con silla de apoyo','3x2|6-10|3020|90-120|6;1x2|6-10|3020|90-120|7;3x3|8-12|3020|90-120|7;1x3|8-12|3020|90-120|8'],
['chan','Levantarse do chan','','levantarse del suelo ejercicio mayores','3x2|4-8|X|60-90|6;1x2|4-8|X|60-90|7;3x3|4-8|X|60-90|7;1x3|4-8|X|60-90|8'],
['garza','Garza','Equilibrio sobre unha perna.','equilibrio a una pierna ejercicio','3x2|4-8|10-15 seg|60-90|6;1x2|4-8|10-15 seg|60-90|7;3x3|4-8|15-20 seg|60-90|7;1x3|4-8|20-25 seg|60-90|8'],
['lina','Andar en liña recta','','andar en linea recta equilibrio talon punta','3x2|8-10 pasos|X|60-90|6;1x2|8-10 pasos|X|60-90|7;3x3|8-10 pasos|X|60-90|7;1x3|8-10 pasos|X|60-90|8']]};
const cad='Esta semana podes facela tocando co cu a cadeira. Cadeira alta! Tamén podes axudarte cos brazos.',aga='Agárrate a unha cadeira para estar máis segura.',sol='Intenta soltar a cadeira!';
const NOTE={'I0':[cad,cad],'I2':[aga,aga,sol],'C1':[cad,cad,sol],'C3':[aga,aga,sol]};
const TOP={flex:[8,'aumenta un pouco a inclinación'],remo:[12,'sobe o peso'],press:[12,'sobe o peso'],curl:[12,'sobe o peso'],ponte:[15,'sobe o peso']};
const wkOf=(t,i,w)=>{let n=w;for(const r of EX[t][i][4].split(';')){const m=r.match(/^(\d)x(.*)$/);if(n<=+m[1]){const[s,re,te,de,es]=m[2].split('|');return{s:+s,re,te,de,es:+es}}n-=+m[1]}};
// ── Puntos e prezos
const PTS={ex:5,adestro:10,semana:30,meta:2,tope:20}; // un adestramento enteiro = 35; pasos: 1 por cada 1.000
const PR={silvestre:8,flor:12,planta:14,comida:16,arbore:60,adorno:70,especial:250};
const PX={dalia:16,peonia:16,camelia:16,hortensia:16,rosa:15,xirasol:15,cerdeira:90,xacaranda:100,magnolia:90,glicinia:120,palmeira:80,pedras:25,paxareira:50,arco:110,estanque:130,fonte:150,horreo:220,dorna:180,cenador:250,invernadoiro:320,muino:400,faro:500};
const pasosPts=n=>Math.min(PTS.tope,Math.floor(n/1000))+(n>=S.goal?PTS.meta:0);
const pagado=s=>s?s.g??(s.ok?5:0):0;
const price=s=>PX[s]||PR[SP[s][0]];
const PET='<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><g transform="translate(10 10)"><g fill="#7d4cc4"><circle cy="-5" r="4"/><circle cx="4.800" cy="-1.500" r="4"/><circle cx="3" cy="4" r="4"/><circle cx="-3" cy="4" r="4"/><circle cx="-4.800" cy="-1.500" r="4"/></g><circle r="2.800" fill="#fff"/></g></svg>';
const pr=n=>`<span class="pr">${PET}${n}<span style="position:absolute;clip-path:inset(50%)"> pétalos</span></span>`;
// ── Estado (gárdase neste móbil)
// Calendario: a semana 1 empeza o luns S.start; S.days = día (0 luns … 6 domingo) de Superior, Inferior e Completo
const DN=['luns','martes','mércores','xoves','venres','sábado','domingo'],MN='xan feb mar abr maio xuño xul ago set out nov dec'.split(' ');
const iso=d=>[d.getFullYear(),d.getMonth()+1,d.getDate()].map(n=>String(n).padStart(2,'0')).join('-');
const day=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)},add=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
const today=()=>iso(new Date()),dw=d=>(d.getDay()+6)%7,mon=d=>add(d,-dw(d)),dm=d=>d.getDate()+' '+MN[d.getMonth()];
const luns0=()=>{const n=new Date();return iso(dw(n)?add(mon(n),7):n)}; // hoxe se é luns; se non, o seguinte
const KEY='xardin-v1';let store=true;
const fresh=()=>({v:1,name:'O meu xardín',pts:15,earn:0,season:1,tab:'S',week:1,log:{},ses:{},steps:{},goal:4000,items:[{id:'i1',s:'lila',c:0,x:1120,y:600,k:1,f:0,w:-9}],inv:[],got:{lila:1},gifts:[],n:1,sky:'auto',place:'ria',start:luns0(),days:[0,2,4]});
let S=fresh(),raw=null;
const load=()=>{raw=localStorage.getItem(KEY);const j=JSON.parse(raw);if(j&&j.v===1)S=Object.assign(fresh(),j)};
try{load()}catch(e){store=false}
const save=()=>{try{daily();raw=JSON.stringify(S);localStorage.setItem(KEY,raw)}catch(e){store=false}};
// Copia automática: garda como estaba todo antes do primeiro cambio de cada día (últimos 7 días con uso)
const DIAS='xardin-dias',dias=()=>{try{const l=JSON.parse(localStorage.getItem(DIAS));return Array.isArray(l)?l:[]}catch(e){return[]}};
const daily=()=>{if(!raw)return;const l=dias(),d=today();if(l.some(x=>x.d===d))return;try{localStorage.setItem(DIAS,JSON.stringify([...l,{d,s:JSON.parse(raw)}].slice(-7)))}catch(e){}};
// Se a app está aberta en dous sitios á vez, colle sempre o último gardado antes de tocar nada
const sync=()=>{if(!store||drag)return;try{if(localStorage.getItem(KEY)===raw)return;load()}catch(e){return}if(sel&&!S.items.some(i=>i.id===sel))sel=null;if(!visit&&!D.open)show(view)};
let view='xardin',sel=null,pop=null,open=null,cat='flor',visit=null,ses=null,T=null,drag=null,scrolled=false,ac=null;
const key=(t,w,i)=>[S.season,t,w,i].join('.');
const exDone=(t,w,i)=>!!S.log[key(t,w,i)]?.p;
const cnt=(t,w)=>EX[t].filter((_,i)=>exDone(t,w,i)).length;
const nSes=()=>Object.keys(S.ses).length;
const dateOf=(w,d)=>add(day(S.start),(w-1)*7+d);
const sesOn=(t,w)=>S.ses[[S.season,t,w].join('.')];
const next=()=>{for(let w=1;w<=8;w++)for(const t in TAB)if(cnt(t,w)<5)return{t,w};return null};
// Se quedou unha semana a medias, móvese á semana de hoxe para que as datas cadren
const align=()=>{const n=next();if(!n)return;const m=mon(new Date());if(dateOf(n.w,0)<m){S.start=iso(add(m,-(n.w-1)*7));save()}};
const mode=()=>{if(S.sky!=='auto')return S.sky;const h=new Date().getHours();return h>=8&&h<18?'dia':h>=18&&h<21||h===7?'solpor':'noite'};
const grow=i=>SP[i.s][0]==='arbore'?Math.min(1,.64+.12*Math.max(0,nSes()-(i.w??-9))):1;
const drawn=l=>l.map(i=>({...i,g:i.g??grow(i)}));
let toastT;const toast=m=>{const t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>t.hidden=true,3600)};
const petals=()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;for(let i=0;i<26;i++){const e=document.createElement('i');e.className='pt';e.style.cssText=`left:${Math.random()*100}%;background:${['#b48aeb','#7d4cc4','#ffce3a','#f08cb8'][i%4]};animation-delay:${Math.random()*.8}s`;document.body.append(e);setTimeout(()=>e.remove(),4200)}};
const beep=(n=1)=>{try{for(let i=0;i<n;i++){const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.28;o.frequency.value=660+i*180;g.gain.setValueAtTime(.18,t);g.gain.exponentialRampToValueAtTime(.001,t+.25);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.26)}}catch(e){}try{navigator.vibrate?.([200,90,200])}catch(e){}};
const earn=(n)=>{S.pts+=n;S.earn+=n};
// ── Xardín
function garden(keep=true){
 const p=$('#pan'),x=p.scrollLeft,l=visit?visit.items:drawn(S.items),m=visit?visit.m||'dia':mode();
 p.innerHTML=svgOf(l,{mode:m,lugar:visit?visit.l:S.place,live:!visit,sel,pop,vis:true,attr:`role="group" aria-label="Xardín con ${l.length} plantas e adornos"`});pop=null;
 $('#xardin').classList.toggle('night',m==='noite');$('#xardin').style.background=fondo(visit?visit.l:S.place,m);
 if(!scrolled&&p.clientWidth){let v=.55;try{v=parseFloat(localStorage.getItem('xardin-x')??.55)}catch(e){}p.scrollLeft=(p.scrollWidth-p.clientWidth)*(v>=0&&v<=1?v:.55);scrolled=true}else if(keep)p.scrollLeft=x;
 $('#gname').textContent=visit?visit.name:S.name;
 $('#gsub').textContent=visit?'Estás de visita':`${l.length} ${l.length===1?'planta':'plantas e adornos'}`;
 $('#pil').innerHTML=pr(S.pts);$('#pil').hidden=!!visit;$('#nb').textContent=S.inv.length;$('#nb').hidden=!S.inv.length;document.querySelectorAll('.top .ic').forEach(b=>b.hidden=!!visit);
 foot();
}
let sx;$('#pan').addEventListener('scroll',()=>{clearTimeout(sx);sx=setTimeout(()=>{const p=$('#pan'),m=p.scrollWidth-p.clientWidth;if(!visit&&m>0)try{localStorage.setItem('xardin-x',(p.scrollLeft/m).toFixed(3))}catch(e){}},250)},{passive:true});
function find(id){const it=S.items.find(i=>i.id===id);if(!it)return;close();sel=id;show('xardin');const p=$('#pan');p.scrollTo({left:it.x*p.scrollWidth/WD-p.clientWidth/2,behavior:'smooth'})}
function foot(){
 const f=$('#foot');
 if(visit){f.innerHTML=`<div class="card row"><h2 class="g">${visit.demo?'Así pode quedar o teu':'Que bonito!'}</h2><button class="b" data-a="home">Volver ao meu</button></div>`;return}
 const it=S.items.find(i=>i.id===sel);
 if(it){f.innerHTML=`<div class="card"><h2>${SP[it.s][1]}</h2><p>Arrástraa ou toca onde a queres.</p>${it.de?`<p class="nt" style="margin-top:8px">${esc(it.de)}</p>`:''}<div class="tools"><button data-a="inv">Á cesta</button><button data-a="k-">Menor</button><button data-a="k+">Maior</button><button data-a="fl">Virar</button><button class="ok" data-a="ok">Listo</button></div></div>`;return}
 const n=next(),c=n&&cnt(n.t,n.w),d=n&&dateOf(n.w,S.days[Object.keys(TAB).indexOf(n.t)]),q=n&&(iso(d)===today()?'Hoxe toca':d<new Date()?'Pendente':DN[dw(d)][0].toUpperCase()+DN[dw(d)].slice(1)+' '+dm(d));
 f.innerHTML=`<div class="card row" style="flex-wrap:nowrap"><div class="g"><p style="line-height:1.25">${n?q:'Oito semanas. Parabéns!'}</p><h2>${n?TAB[n.t]:'Rutina completa!'}</h2>${n?`<p style="line-height:1.25">Semana ${n.w}, ${c} de 5</p>`:''}</div><button class="b" data-a="${n?'go':'axustes'}">${n?(c?'Seguir':'Empezar'):'Nova tempada'}</button></div>`;
}
const svg=()=>$('#pan svg'),pt=e=>{const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg().getScreenCTM().inverse());return{x:Math.max(40,Math.min(WD-40,p.x)),y:Math.max(450,Math.min(940,p.y))}};
function moveTo(it,p){it.x=Math.round(p.x);it.y=Math.round(p.y);const g=svg().querySelector('.sel');g?.setAttribute('transform',`translate(${it.x} ${it.y}) scale(${dep(it.y)*it.k*grow(it)})`)}
let justDragged=0;
$('#pan').addEventListener('pointerdown',e=>{if(!sel||!e.target.closest('.sel'))return;const it=S.items.find(i=>i.id===sel),p=pt(e);drag={it,dx:it.x-p.x,dy:it.y-p.y,m:0};try{$('#pan').setPointerCapture(e.pointerId)}catch(x){}});
$('#pan').addEventListener('pointermove',e=>{if(!drag)return;const p=pt(e);drag.m=1;moveTo(drag.it,{x:p.x+drag.dx,y:Math.max(450,Math.min(940,p.y+drag.dy))})});
const drop=()=>{if(!drag)return;if(drag.m){justDragged=Date.now();save();garden()}drag=null};
addEventListener('pointerup',drop);addEventListener('pointercancel',drop);
for(const n of['touchstart','touchmove'])$('#pan').addEventListener(n,e=>{if(drag||n==='touchstart'&&sel&&e.target.closest('.sel'))e.preventDefault()},{passive:false});
$('#pan').addEventListener('click',e=>{if(visit||Date.now()-justDragged<300)return;const g=e.target.closest('.it');
 if(g&&g.dataset.id!==sel){sel=g.dataset.id;return garden()}
 if(sel&&!g){const it=S.items.find(i=>i.id===sel),p=pt(e);it.x=Math.round(p.x);it.y=Math.round(p.y);save();garden()}});
$('#pan').addEventListener('keydown',e=>{const g=e.target.closest('.it');if(!g||visit)return;const id=g.dataset.id;if(e.key==='Enter'||e.key===' '){e.preventDefault();sel=sel===id?null:id}else{const d={ArrowLeft:[-20,0],ArrowRight:[20,0],ArrowUp:[0,-14],ArrowDown:[0,14]}[e.key];if(!d||sel!==id)return;e.preventDefault();const it=S.items.find(i=>i.id===id);it.x=Math.max(40,Math.min(WD-40,it.x+d[0]));it.y=Math.max(450,Math.min(940,it.y+d[1]));save()}garden();svg().querySelector(`[data-id="${id}"]`)?.focus()});
function spot(){const p=$('#pan'),r=p.scrollWidth/WD||1,a=p.scrollLeft/r+70,b=(p.scrollLeft+p.clientWidth)/r-70;let best,bd=-1;for(let i=0;i<60;i++){const x=a+Math.random()*Math.max(10,b-a),y=500+Math.random()*250,d=Math.min(400,...S.items.map(o=>Math.hypot(o.x-x,(o.y-y)*1.6)));if(d>bd){bd=d;best={x:Math.round(x),y:Math.round(y)}}}return best}
function plant(id){const i=S.inv.findIndex(v=>v.id===id);if(i<0)return;const[v]=S.inv.splice(i,1);show('xardin');const it={...v,...spot(),k:v.k||1,f:v.f||0,w:v.w??nSes()};S.items.push(it);sel=pop=it.id;save();close();garden()}
// ── Adestrar
const last=(ek)=>{let b=null;for(const k in S.log){const[,t,w,i]=k.split('.'),l=S.log[k];if(EX[t]?.[i]?.[0]===ek&&l.p&&(!b||l.at>b.at))b=l}return b};
const dia=t=>dm(new Date(t));
const kgs=v=>String(v).replace('.',',');
const hist=(ek,no)=>Object.entries(S.log).filter(([k,l])=>{const[,t,,i]=k.split('.');return k!==no&&l.p&&EX[t]?.[i]?.[0]===ek}).map(e=>e[1]).sort((x,y)=>y.at-x.at).slice(0,4);
const range=r=>{const n=r.match(/\d+/g).map(Number);return{lo:n[0],hi:n[1]||n[0]}};
function sets(t,w,i){const k=key(t,w,i),c=wkOf(t,i,w),L=last(EX[t][i][0]);if(!S.log[k])return Array.from({length:c.s},(_,j)=>({k:L?.s[Math.min(j,L.s.length-1)]?.k??0,r:range(c.re).lo,d:0}));return S.log[k].s}
function touch(t,w,i){const k=key(t,w,i);return S.log[k]??=({s:sets(t,w,i),at:Date.now()})}
const CK='<svg viewBox="0 0 24 24" fill="none" stroke="#5b2fa3" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l5 5 9-11"/></svg>';
function train(){ses?session():week();anim()}
function week(){
 const w=S.week,td=today(),ks=Object.keys(TAB),dn=ks.filter(t=>cnt(t,w)===5).length,st=S.steps[td]||{n:''},a0=dateOf(w,0);
 const rows=DN.map((nm,d)=>{const dt=dateOf(w,d),k=iso(dt),hx=k===td,t=ks[S.days.indexOf(d)],tile=`<span class="t">${nm.slice(0,3)}<b>${dt.getDate()}</b></span>`,s=S.steps[k];
  if(t){const c=cnt(t,w),ok=c===5,on=sesOn(t,w);return`<li><button class="d ${ok?'ok':''} ${hx?'hx':''}" data-tab="${t}">${tile}<span class="g"><strong>${TAB[t]}</strong>${ok?`Feito${on&&on!==k?' o '+dm(day(on)):''}`:c?`${c} de 5 exercicios`:hx?'Toca hoxe! 5 exercicios':'5 exercicios'}</span>${ok?CK.replace('<svg','<svg style="width:28px;flex:none"'):'<b aria-hidden="true" style="font-size:26px;color:var(--deep)">›</b>'}</button></li>`}
  return`<li class="d ${hx?'hx':''} ${s?.ok?'ok':''}">${tile}<span class="g"><strong>${d===6?'Descanso':'Paseo e descanso'}</strong>${s?.ok?`${(+s.n||0).toLocaleString('es')} pasos`:d===6?'Se che apetece, un paseo':`${S.goal.toLocaleString('es')} pasos`}</span></li>`}).join('');
 $('#adestrar').innerHTML=`<div class="in"><h1>Adestrar</h1>
 <div class="wk"><button data-a="w-" aria-label="Semana anterior" ${w<2?'disabled':''}>‹</button><div><h2>Semana ${w} de 8</h2><p>${dm(a0)} a ${dm(add(a0,6))}</p></div><button data-a="w+" aria-label="Semana seguinte" ${w>7?'disabled':''}>›</button></div>
 <div class="tres" aria-hidden="true">${ks.map((_,i)=>`<i class="${i<dn?'on':''}"></i>`).join('')}</div><p id="res" style="font-weight:800">${dn===3?'Semana completa, os 3 adestramentos feitos!':`${dn} de 3 adestramentos feitos`}</p>
 ${day(S.start)>new Date()&&w===1&&!dn?`<p class="nt">Empezas o luns ${dm(a0)}. Se tes ganas, podes empezar xa.</p>`:''}
 ${ks.some(t=>sesOn(t,w)===td)?'<p class="nt">Hoxe xa adestraches. Mañá toca descansar: cun paseo chega.</p>':''}
 <ul class="ds">${rows}</ul>
 <div class="pas"><h2>Pasos de hoxe</h2><p>1 pétalo por cada 1.000 pasos, e ${PTS.meta} máis se chegas a ${S.goal.toLocaleString('es')} a ritmo Wonder.</p><div class="row" style="margin-top:12px;flex-wrap:nowrap"><input class="g" id="pasos" inputmode="numeric" placeholder="Cantos deches?" aria-label="Pasos de hoxe" value="${esc(st.n)}"><button class="b" data-a="pasos">${pagado(st)?'Actualizar':'Anotar'}</button></div>${pagado(st)?`<p style="margin-top:10px;font-weight:800">Levas ${pagado(st)} pétalos hoxe polos pasos. Se andas máis, actualízao.</p>`:''}</div>
 <p style="margin-top:18px;color:var(--soft)">Un día non podes? Faino ao seguinte. Deixa polo menos un día de descanso entre adestramentos. A todo o mundo lle dá preguiza facer deporte de vez en cando, o importante é a constancia.</p>
 ${ks.some(t=>cnt(t,w))?`<button class="b l" data-a="rep" data-w="${w}" style="margin-top:14px;width:100%">Repetir esta semana</button>`:''}</div>`;
}
function session(){
 const t=ses,w=S.week,d=dateOf(w,S.days[Object.keys(TAB).indexOf(t)]);
 $('#adestrar').innerHTML=`<div class="in"><button class="bk" data-a="sem">‹ Semana ${w}</button><h1>${TAB[t]}</h1><p style="color:var(--soft);font-weight:600;margin-top:4px">${DN[dw(d)]} ${dm(d)}, ${cnt(t,w)} de 5 exercicios feitos</p>
 ${EX[t].map((e,i)=>exCard(t,w,i)).join('')}<p style="margin-top:18px;color:var(--soft)">Se algo che doe, para.</p></div>`;
}
function exCard(t,w,i){
 const[ek,nm,cue,q]=EX[t][i],c=wkOf(t,i,w),dn=exDone(t,w,i),op=open===i,s=sets(t,w,i),sec=/seg/.test(c.re),pas=/pasos/.test(c.re),r=range(c.re),nt=NOTE[t+i]?.[w-1],L=last(ek),top=TOP[ek],un=sec?'Segundos':pas?'Pasos':'Repeticións',hold=/seg/.test(c.te)?range(c.te):sec?r:null,tm=/^\d{4}$/.test(c.te)?[+c.te[0],+c.te[2]]:null,H=hist(ek,key(t,w,i));
 let h=`<article class="ex"><button class="hd" data-ex="${i}" aria-expanded="${op}"><span class="dot" style="${dn?'background:var(--sun)':''}">${dn?CK.replace('<svg','<svg style="width:26px"'):`<b style="color:var(--ink)">${s.filter(x=>x.d).length}/${s.length}</b>`}</span><span class="g"><h3 style="color:var(--ink)">${nm}</h3>${c.s} series de ${c.re.replace('-',' a ').replace('seg','segundos')}${sec||pas?'':' repeticións'}</span>${dn?'':pr(PTS.ex)}</button>`;
 if(!op)return h+'</article>';
 h+=`<div class="bd">${cue?`<p>${cue}</p>`:''}${nt?`<p class="nt">${nt}</p>`:''}${!dn&&L&&top&&L.s.every(x=>x.r>=top[0])?`<p class="nt">A última vez chegaches a ${top[0]} en todas as series: hoxe ${top[1]}.</p>`:''}
 <dl><div><dt>Descanso entre series</dt><dd>${c.de.replace('-',' a ')} segundos</dd></div><div><dt>Esforzo</dt><dd>${c.es} de 10: poderías facer ${10-c.es} máis</dd></div>${hold&&!sec?`<div><dt>Aguanta cada vez</dt><dd>${hold.lo} a ${hold.hi} segundos</dd></div>`:''}</dl>
 ${tm?`<div class="rt"><div class="tr"><i data-tm="${tm}"></i></div><p><b>Baixa en ${tm[0]} segundos, sube en ${tm[1]===1?'1 segundo':tm[1]+' segundos'}.</b><br>Segue a boliña para levar o ritmo.</p></div>`:''}
 ${hold?`<button class="b l" data-hold="${hold.lo}" style="margin-bottom:12px">Cronómetro de ${hold.lo} segundos</button>`:''}`;
 h+=s.map((x,j)=>`<div class="st"><b>Serie ${j+1}</b>${num(i,j,'k',x.k,'Peso (kg)')}${num(i,j,'r',x.r,un)}<button class="ck ${x.d?'on':''}" data-ck="${i}.${j}" aria-pressed="${!!x.d}" aria-label="Serie ${j+1} feita">${CK}</button></div>`).join('');
 h+=H.length?`<div class="hi"><h4>O que levantaches antes</h4>${H.map(l=>`<p><b>${dia(l.at)}</b><span>${l.s.map(x=>`${x.k?kgs(x.k)+' kg':'Sen peso'} × ${x.r}`).join('<br>')}</span></p>`).join('')}</div>`:'<p style="color:var(--soft);font-size:15px">Se non usas peso, déixao en 0. A próxima vez verás aquí o que levantaches.</p>';
 return h+`<a href="https://www.youtube.com/results?search_query=${encodeURIComponent('como hacer '+q)}" target="_blank" rel="noopener" style="color:var(--deep);font-weight:800;display:inline-block;padding:10px 0">Buscar vídeos de como se fai</a></div></article>`;
}
const num=(i,j,f,v,l)=>`<div><label for="n${i}${j}${f}">${l}</label><div class="sp"><button data-st="${i}.${j}.${f}.-1" aria-label="Menos">−</button><input id="n${i}${j}${f}" data-in="${i}.${j}.${f}" inputmode="decimal" value="${String(v).replace('.',',')}"><button data-st="${i}.${j}.${f}.1" aria-label="Máis">+</button></div></div>`;
function anim(){document.querySelectorAll('[data-tm]').forEach(b=>{const[d,u]=b.dataset.tm.split(',').map(Number),z=d+u;if(!matchMedia('(prefers-reduced-motion:reduce)').matches)b.animate([{transform:'translateY(0)'},{transform:'translateY(48px)',offset:d/z},{transform:'translateY(0)'}],{duration:z*1000,iterations:Infinity})})}
function check(i,j){
 const t=S.tab,w=S.week,k=key(t,w,i),l=touch(t,w,i),x=l.s[j];x.d=x.d?0:1;l.at=Date.now();
 const all=l.s.every(s=>s.d);
 if(all&&!l.p){l.p=1;earn(PTS.ex);const nw=[['Exercicio rematado',PTS.ex]],full=cnt(t,w)===5;
  if(full){S.ses[[S.season,t,w].join('.')]=today();earn(PTS.adestro);nw.push([`Adestramento ${TAB[t]} completo`,PTS.adestro]);if(Object.keys(TAB).every(k=>cnt(k,w)===5)){earn(PTS.semana);nw.push([`Semana ${w} completa`,PTS.semana])}}
  petals();beep(3);
  if(full){stopT();dlg(`<h2>Adestramento feito!</h2>${nw.map(([a,b])=>`<p class="row" style="margin-top:10px"><span class="g">${a}</span>${pr('+'+b)}</p>`).join('')}<p style="margin-top:16px">Tes ${S.pts} pétalos para gastar no xardín.</p><button class="b s" data-a="tenda" style="width:100%">Ir á tenda</button><button class="b l" data-a="home" style="width:100%">Ver o xardín</button>`)}
  else{toast(`+${PTS.ex} pétalos. Moi ben!`);open=EX[t].findIndex((_,n)=>!exDone(t,w,n));startT(range(wkOf(t,i,w).de).lo,'Descansa antes do seguinte')}
 }else if(x.d&&!all)startT(range(wkOf(t,i,w).de).lo,'Descansa entre series');
 save();const y=$('#adestrar').scrollTop;train();$('#adestrar').scrollTop=y;
}
// ── Temporizador
function startT(s,l,hold){try{ac??=new(window.AudioContext||window.webkitAudioContext)();ac.resume()}catch(e){}T={end:Date.now()+s*1000,l,hold};$('#tm').hidden=false;tick()}
function stopT(){T=null;$('#tm').hidden=true}
function tick(){if(!T)return;const s=Math.ceil((T.end-Date.now())/1000);if(s<=0){beep(2);toast(T.hold?'Tempo! Xa podes soltar.':'Listo, a pola seguinte serie!');return stopT()}$('#tt').textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;$('#tl').textContent=T.l;document.querySelector('[data-a="t+"]').hidden=!!T.hold}
setInterval(tick,250);
// ── Tenda
function shop(){
 const L=Object.keys(SP).filter(s=>SP[s][0]===cat),y=$('#tenda').scrollTop,fx=$('.fil')?.scrollLeft||0;
 $('#tenda').innerHTML=`<div class="in"><div class="sal"><h1>Tenda</h1>${pr(S.pts)}</div><p>Gañas ${PTS.ex} pétalos por exercicio, ${PTS.adestro} máis por adestramento enteiro, ${PTS.semana} por semana e 1 por cada 1.000 pasos.</p>
 <div class="fil" style="margin-top:14px">${Object.keys(CAT).map(c=>`<button data-cat="${c}" aria-pressed="${c===cat}">${CAT[c]}</button>`).join('')}<button data-cat="vis" aria-pressed="${cat==='vis'}">Visitantes</button></div><div class="gr" style="margin-top:14px">${cat==='vis'?VIS.map(v=>{const on=S.items.length>=v[2];return`<figure class="${on?'':'no'}"><svg viewBox="-70 -92 140 106" aria-hidden="true">${v[3]}</svg><figcaption>${on?v[1]:`Vén con ${v[2]} plantas`}</figcaption></figure>`}).join(''):L.map(s=>`<button data-buy="${s}" class="${price(s)>S.pts?'far':''}">${thumb(s)}${SP[s][1]}${pr(price(s))}</button>`).join('')}</div>${cat==='vis'?'<p style="margin-top:14px">Os visitantes non se mercan: veñen sós cando o xardín medra.</p>':''}</div>`;
 $('#tenda').scrollTop=y;$('.fil').scrollLeft=fx;
}
let bc=0;
function buy(s,c=0){bc=c;const a=SP[s],p=price(s),ok=S.pts>=p,cn=a[2];
 dlg(`<h2>${a[1]}</h2><div class="big">${thumb(s,c)}${pr(p)}</div>${cn.length>1?`<p style="text-align:center;margin-bottom:8px">Escolle a cor</p><div class="cs">${cn.map((x,i)=>`<button data-col="${s}.${i}" style="background:${x}" aria-pressed="${i===c}" aria-label="Cor ${i+1}"></button>`).join('')}</div>`:''}${a[0]==='arbore'?'<p style="margin-top:14px">Plántase pequena e medra con cada adestramento completo.</p>':''}
 ${ok?`<button class="b" data-a="buy" data-s="${s}" style="width:100%;margin-top:18px">Mercar e plantar</button>`:`<p class="nt" style="margin-top:16px">Fáltanche ${p-S.pts} pétalos: ${p-S.pts<=PTS.ex?'un exercicio máis e xa está':p-S.pts<=35?'un adestramento máis e xa está':`uns ${Math.ceil((p-S.pts)/35)} adestramentos, ou menos se andas moito`}.</p><button class="b" data-a="go" style="width:100%">Ir adestrar</button>`}`)}
// ── Diálogos
const D=$('#dlg');const dlg=h=>{$('#toast').hidden=true;D.innerHTML=`<button class="x" data-a="close" aria-label="Pechar">×</button>`+h;if(!D.open)D.showModal();D.scrollTop=0};const close=()=>{if(D.open)D.close()};
D.addEventListener('click',e=>{if(e.target===D)close()});
const basket=()=>dlg(`<h2>As túas plantas</h2><h3 style="margin-top:8px">Na cesta</h3>${S.inv.length?`<p>Toca unha para plantala.</p><div class="gr" style="margin-top:10px">${S.inv.map(i=>`<button data-plant="${i.id}">${thumb(i.s,i.c)}${SP[i.s][1]}${i.de?`<small>${esc(i.de)}</small>`:''}</button>`).join('')}</div>`:'<p>Está baleira. Aquí quedan as que quites do xardín e os agasallos sen plantar.</p>'}<h3>No xardín: ${S.items.length}</h3><p>Non ves algunha? Tócaa e lévote onde está.</p><div class="gr" style="margin-top:10px">${[...S.items].sort((x,y)=>KS.indexOf(x.s)-KS.indexOf(y.s)).map(i=>`<button data-find="${i.id}">${thumb(i.s,i.c)}${SP[i.s][1]}</button>`).join('')}</div>`);
// Códigos: X1 xardín · R1 agasallo · C1 copia completa
const enc=(p,o)=>{const b=new TextEncoder().encode(JSON.stringify(o));let s='';b.forEach(x=>s+=String.fromCharCode(x));return p+btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const decode=t=>{const m=String(t).match(/([XRC]1)([\w-]{12,})/);if(!m)return null;try{const s=atob(m[2].replace(/-/g,'+').replace(/_/g,'/'));return{t:m[1],o:JSON.parse(new TextDecoder().decode(Uint8Array.from(s,c=>c.charCodeAt(0))))}}catch(e){return null}};
const own=(()=>{try{return self===top&&/^http/.test(location.protocol)}catch(e){return false}})();
const wrap=(c,txt)=>own?`${txt} ${location.origin+location.pathname}#${c}`:`${txt} Abre a app do xardín, toca Compartir, pega este texto e dálle a Abrir:\n${c}`;
const KS=Object.keys(SP);
const gCode=()=>enc('X1',{n:S.name,m:mode(),l:S.place,i:drawn(S.items).map(i=>[i.s,i.c,i.x,i.y,Math.round(i.k*i.g*100),i.f?1:0])});
const num2=(v,a,b,d)=>Number.isFinite(v)?Math.max(a,Math.min(b,v)):d;
const okL=l=>typeof l==='string'&&Object.hasOwn(LUG,l)?l:'ria';
const okItem=(s,c)=>typeof s==='string'&&Object.hasOwn(SP,s)&&Number.isInteger(c)&&!!SP[s][2][c];
function openCode(t){const d=decode(t);if(!d)return toast('Non atopei ningún código nese texto.');
 const o=d.o||{};
 if(d.t==='X1'){visit={name:String(o.n||'Un xardín').slice(0,40),m:['dia','solpor','noite'].includes(o.m)?o.m:'dia',l:okL(o.l),items:(Array.isArray(o.i)?o.i:[]).slice(0,600).filter(a=>okItem(a[0],a[1])).map((a,n)=>({id:'v'+n,s:a[0],c:a[1],x:num2(a[2],0,WD,900),y:num2(a[3],430,1000,700),k:num2(a[4],30,250,100)/100,g:1,f:a[5]?1:0}))};sel=null;close();show('xardin')}
 else if(d.t==='R1'){if(!okItem(o.s,o.c))return toast('Este agasallo non se pode abrir.');const id=String(o.id);if(S.gifts.includes(id))return toast('Este agasallo xa o abriches.');S.gifts.push(id);const de=[String(o.m||'').slice(0,160),o.d?'De '+String(o.d).slice(0,40):''].filter(Boolean).join(' · ');const v={id:'i'+(++S.n),s:o.s,c:o.c,de,w:-9};S.inv.push(v);save();petals();garden();dlg(`<h2>Tes un agasallo!</h2><div class="big">${thumb(o.s,o.c)}${SP[o.s][1]}</div>${de?`<p class="nt">${esc(de)}</p>`:''}<button class="b" data-plant="${v.id}" style="width:100%">Plantar</button>`)}
 else{pend=o;askRestore(`a copia «${esc(o.name)}»`)}}
const askRestore=t=>dlg(`<h2>Recuperar esta copia?</h2><p>Poñerá ${t}, con ${Array.isArray(pend.items)?pend.items.length:0} plantas e ${+pend.pts||0} pétalos. Agora tes ${S.items.length} plantas e ${S.pts} pétalos.</p><button class="b" data-a="restore" style="width:100%">Si, recuperar</button><button class="b l" data-a="close" style="width:100%">Non</button>`);
let pend=null,url=null,blob=null;
function restore(){const o=pend;if(!o||o.v!==1||!Array.isArray(o.items)||!Array.isArray(o.inv))return toast('A copia non é válida.');const f=fresh(),n={...f};for(const k in f)if(typeof o[k]===typeof f[k])n[k]=o[k];n.items=o.items.filter(i=>okItem(i.s,i.c)).map(i=>({...i,id:'i'+String(i.id).replace(/\W/g,'').slice(1),x:num2(i.x,0,WD,900),y:num2(i.y,430,1000,700),k:num2(i.k,.4,2,1)}));
 const f1=v=>num2(+v,0,99999,0),dt=/^\d{4}-\d\d-\d\d$/;n.log={};for(const[k,l]of Object.entries(o.log||{}))if(/^\d+(~\d+)?\.[SIC]\.[1-8]\.[0-4]$/.test(k)&&Array.isArray(l?.s))n.log[k]={s:l.s.slice(0,6).map(x=>({k:f1(x.k),r:f1(x.r),d:x.d?1:0})),at:+l.at||0,...(l.p?{p:1}:{})};
 n.ses={};for(const[k,d]of Object.entries(o.ses||{}))if(dt.test(d))n.ses[k]=d;
 if(!dt.test(n.start))n.start=f.start;if(!(n.days.length===3&&new Set(n.days).size===3&&n.days.every(d=>Number.isInteger(d)&&d>=0&&d<7)))n.days=f.days;n.week=Math.round(num2(n.week,1,8,1));if(!TAB[n.tab])n.tab='S';n.place=okL(n.place);
 n.inv=o.inv.filter(i=>okItem(i.s,i.c)).map(i=>({...i,id:'i'+String(i.id).replace(/\W/g,'').slice(1)}));S=n;align();save();close();show('xardin');toast('Copia recuperada.')}
async function copy(t,m){try{await navigator.clipboard.writeText(t);toast(m)}catch(e){dlg(`<h2>Copia este texto</h2><textarea id="cp" rows="7" readonly></textarea>`);$('#cp').value=t;$('#cp').select()}}
function places(){const m=mode();dlg(`<h2>Escolle o lugar</h2><p>As túas plantas van contigo, no mesmo sitio.</p><div class="lg">${Object.keys(LUG).map(l=>`<button data-lug="${l}" aria-pressed="${l===S.place}">${svgOf([],{mode:m,lugar:l,id:'l'+l,attr:'aria-hidden="true"'})}<span>${LUG[l][0]}</span></button>`).join('')}</div>`)}
function share(){dlg(`<h2>Compartir</h2>
 <button class="b" data-a="img" style="width:100%">Facer unha foto do xardín</button><div id="pic"></div>
 <button class="b l" data-a="lnk" style="width:100%">${own?'Copiar ligazón para que o visiten':'Copiar código para que o visiten'}</button>
 <h3>Regalar unha planta</h3><p>Escolle a planta e escribe unha nota. Quen reciba o código poderá plantala no seu xardín.</p><div style="display:grid;gap:8px;margin-top:10px"><select id="gs" aria-label="Planta">${Object.keys(CAT).map(c=>`<optgroup label="${CAT[c]}">${KS.filter(s=>SP[s][0]===c).map(s=>`<option value="${s}">${SP[s][1]}</option>`).join('')}</optgroup>`).join('')}</select><input id="gd" maxlength="40" placeholder="De parte de…" aria-label="De parte de"><input id="gm" maxlength="160" placeholder="Unha nota (opcional)" aria-label="Nota"></div><button class="b l" data-a="gift" style="width:100%">Copiar agasallo</button>
 <h3>Teño un código</h3><textarea id="cod" rows="2" placeholder="Pega aquí un xardín, un agasallo ou unha copia" aria-label="Código"></textarea><button class="b l" data-a="opencode" style="width:100%">Abrir</button>
 <button class="b l" data-a="demo" style="width:100%;background:none">Ver un xardín de exemplo</button>`)}
async function photo(){const h=$('#pic');h.innerHTML='<p style="margin-top:10px">Preparando a foto…</p>';
 try{const m=mode(),s=svgOf(drawn(S.items),{mode:m,lugar:S.place,vis:true,attr:`width="${WD}" height="${HT}"`});const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);await im.decode();const c=document.createElement('canvas');c.width=WD;c.height=1130;const x=c.getContext('2d');x.fillStyle='#efe6ff';x.fillRect(0,0,WD,1130);x.drawImage(im,0,0,WD,HT);x.fillStyle='#2c1a4d';await document.fonts.load('60px Caprasimo').catch(()=>{});x.textBaseline='middle';x.font='600 34px "Nunito Sans",sans-serif';const r=`${S.items.length} ${S.items.length===1?"planta":"plantas"}, ${nSes()} ${nSes()===1?'adestramento':'adestramentos'}`,rw=x.measureText(r).width;x.fillText(r,WD-50-rw,1068);x.font='60px Caprasimo,Georgia,serif';x.fillText(S.name,50,1066,WD-150-rw);
 blob=await new Promise(r=>c.toBlob(r,'image/png'));if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(blob);const f=new File([blob],'xardin.png',{type:'image/png'});let can=false;try{can=own&&navigator.canShare?.({files:[f]})}catch(e){}
 h.innerHTML=`<img class="pic" alt="O teu xardín" src="${url}"><div class="row">${can?'<button class="b" data-a="send">Enviar a foto</button>':''}<button class="b l" data-a="dl">Descargar</button></div><p style="margin-top:8px;font-size:15px;color:var(--soft)">Tamén podes manter premida a foto para gardala ou enviala.</p>`}catch(e){h.innerHTML='<p style="margin-top:10px">Non se puido facer a foto. Proba cunha captura de pantalla.</p>'}}
async function dl(){try{if(own){const a=document.createElement('a');a.href=url;a.download='xardin.png';a.click();return}const d=window.claude?await claude.use('downloads'):null;if(!d)throw 0;await d.save({filename:'xardin.png',data:blob})}catch(e){toast('Mantén premida a foto para gardala.')}}
function settings(){const ks=Object.keys(TAB),n=next(),cw=n?n.w:8;
 $('#axustes').innerHTML=`<div class="in aj"><h1>Axustes</h1><div class="nums"><div><b>${nSes()}</b>adestramentos</div><div><b>${Object.values(S.log).filter(l=>l.p).length}</b>exercicios</div><div><b>${S.earn}</b>pétalos gañados</div></div>
 <h2>Copia de seguridade</h2><p>Os datos gárdanse só neste móbil e neste navegador. Para non perdelos, ou para cambiar de móbil, copia este texto e gárdao, por exemplo nun WhatsApp.</p><button class="b" data-a="bak">Copiar datos</button><label for="tx">Pegar unha copia para recuperala</label><textarea id="tx" rows="3"></textarea><button class="b l" data-a="rec">Recuperar datos</button>
 ${dias().length?`<h2>Volver a un día anterior</h2><p>A app garda soa como estaba todo ao empezar cada día que a usas.</p>${dias().slice().reverse().map(x=>`<button class="b l" data-dia="${esc(x.d)}" style="width:100%">${dm(day(x.d))}: ${x.s?.items?.length||0} plantas, ${+x.s?.pts||0} pétalos</button>`).join('')}`:''}
 <h2>Repetir semana</h2><p>Volve facer unha semana desde cero. Os pesos, os pétalos e o xardín consérvanse, e o calendario móvese.</p><select id="rw" aria-label="Semana que queres repetir">${Array.from({length:8},(_,i)=>`<option value="${i+1}" ${i+1===cw?'selected':''}>Semana ${i+1}${ks.every(t=>cnt(t,i+1)===5)?', feita':ks.some(t=>cnt(t,i+1))?', a medias':''}</option>`).join('')}</select><button class="b l" data-a="rep">Repetir semana</button>
 <h2>Días de adestramento</h2><p>Deixa polo menos un día de descanso entre eles.</p>${ks.map((t,i)=>`<label for="dy${i}">${TAB[t]}</label><select id="dy${i}" data-dy="${i}" style="margin-top:4px">${DN.map((d,j)=>`<option value="${j}" ${S.days[i]===j?'selected':''}>${d}</option>`).join('')}</select>`).join('')}
 <h2>O xardín</h2><label for="nm">Nome</label><input id="nm" maxlength="32" style="margin-top:4px"><label>Lugar</label><button class="b l" data-a="lugar" style="margin-top:4px">${LUG[okL(S.place)][0]}: cambiar</button><label for="sky">Ceo</label><select id="sky" style="margin-top:4px"><option value="auto">Segundo a hora</option><option value="dia">Día</option><option value="solpor">Solpor</option><option value="noite">Noite</option></select>
 <h2>Obxectivo de pasos ao día</h2><input id="goal" inputmode="numeric" aria-label="Obxectivo de pasos">
 <h2>Nova tempada</h2><p>Volve á semana 1 o próximo luns. O xardín, os pétalos e os pesos consérvanse.</p><button class="b l" data-a="sea">Empezar outra tempada</button><h2>Actualizar a app</h2><p>Tes a versión ${VER}. ${own?'Actualízase soa ao abrila, e non perdes nada.':''}</p>${own?'<button class="b l" data-a="up">Buscar actualización</button>':''}</div>`;$('#nm').value=S.name;$('#sky').value=S.sky;$('#goal').value=S.goal}
let rw=1;
// Este luns se aínda dá tempo (luns a mércores e sen adestrar esta semana); se non, o seguinte
const repMon=()=>{const n=new Date(),m=mon(n);return dw(n)<3&&!Object.values(S.ses).some(d=>day(d)>=m)?m:add(m,7)};
function askRep(w){rw=w;const m=repMon();dlg(`<h2>Repetir a semana ${w}?</h2><p>Os 3 adestramentos quedan outra vez por facer, e a semana ${w} vai do ${dm(m)} ao ${dm(add(m,6))}. Non perdes nada do gañado, e os pesos que apuntaches seguen no historial.</p><button class="b" data-a="repok" style="width:100%">Si, repetir</button><button class="b l" data-a="close" style="width:100%">Non</button>`)}
function doRep(){const w=rw,m=repMon(),tag=S.season+'~'+Date.now();for(const o of[S.log,S.ses])for(const k of Object.keys(o)){const p=k.split('.');if(p[0]===String(S.season)&&+p[2]===w){p[0]=tag;o[p.join('.')]=o[k];delete o[k]}}
 S.start=iso(add(m,-(w-1)*7));S.week=w;open=null;ses=null;save();close();show('adestrar');$('#adestrar').scrollTop=0;toast(`Semana ${w} lista para repetir.`)}
function demo(){const q=rng(5),ks=KS.filter(s=>!['arbore','adorno','especial'].includes(SP[s][0])),it=[];const add=(s,c,x,y,k=1,f=0)=>it.push({id:'d'+it.length,s,c,x,y,k,g:1,f});
 [['xacaranda',150,520],['bidueiro',360,480],['cerdeira',560,500,1],['lila',1090,520],['magnolia',1290,500],['limoeiro',1470,530],['salgueiro',1690,560],['glicinia',280,700],['horreo',1290,680],['faro',1010,470],['fonte',560,700],['arco',858,500],['banco',1130,800],['farol',640,900],['farol',1090,640],['estanque',1560,840],['carretilla',420,880],['paxareira',760,460],['randeeira',1720,730],['pedras',830,900],['pedras',820,780]].forEach(a=>add(a[0],a[3]||0,a[1],a[2]));
 for(let i=0,n=0;n<900&&i<66;n++){const x=50+q()*1700,y=470+q()*510;if(Math.abs(x-840)<165||it.some(o=>Math.hypot(o.x-x,(o.y-y)*1.5)<74*dep(y)))continue;const s=ks[i*7%ks.length];add(s,q()>.45?0:Math.floor(q()*SP[s][2].length),Math.round(x),Math.round(y),.9+q()*.2,q()>.5?1:0);i++}
 visit={name:'Xardín de exemplo',m:mode(),l:S.place,items:it,demo:1};sel=null;close();show('xardin')}
// ── Navegación e accións
function show(v){view=v;if(v!=='xardin'){visit=null;sel=null}for(const s of['xardin','adestrar','tenda','axustes'])$('#'+s).hidden=s!==v;document.querySelectorAll('nav button').forEach(b=>b.dataset.v===v?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));if(v==='xardin')garden();if(v!=='adestrar')ses=null;if(v==='adestrar')train();if(v==='tenda')shop();if(v==='axustes')settings()}
const re=()=>{const y=$('#adestrar').scrollTop;train();$('#adestrar').scrollTop=y};
const setN=(i,j,f,v)=>{const l=touch(S.tab,S.week,i);l.s[j][f]=Math.max(0,Math.min(999,Math.round(v*10)/10));if(f==='k')l.s.forEach((x,n)=>{if(n>j&&!x.d){x.k=l.s[j].k;const el=$(`#n${i}${n}k`);if(el)el.value=kgs(x.k)}});save();return l.s[j][f]};
const A={
 go(){const n=next();if(n){S.tab=ses=n.t;S.week=n.w;open=EX[n.t].findIndex((_,i)=>!exDone(n.t,n.w,i));save()}close();show('adestrar');$('#adestrar').scrollTop=0},
 home(){visit=null;close();show('xardin')},tenda(){close();show('tenda')},cesta:basket,share,lugar:places,axustes(){if(!visit){close();show('axustes');$('#axustes').scrollTop=0}},sem(){ses=null;train();$('#adestrar').scrollTop=0},close,
 ok(){sel=null;garden()},
 'k-'(){const i=S.items.find(i=>i.id===sel);i.k=Math.max(.6,Math.round((i.k-.15)*100)/100);save();garden()},'k+'(){const i=S.items.find(i=>i.id===sel);i.k=Math.min(1.6,Math.round((i.k+.15)*100)/100);save();garden()},
 fl(){const i=S.items.find(i=>i.id===sel);i.f=i.f?0:1;save();garden()},inv(){const n=S.items.findIndex(i=>i.id===sel);S.inv.push(...S.items.splice(n,1));sel=null;save();garden();toast('Gardada na cesta. Desde alí podes volver plantala.')},
 'w-'(){S.week--;open=null;save();re()},'w+'(){S.week++;open=null;save();re()},
 pasos(){const n=parseInt($('#pasos').value.replace(/\D/g,''))||0;if(!n)return toast('Escribe cantos pasos deches hoxe.');const d=today(),o=S.steps[d],b=pagado(o),g=Math.max(b,pasosPts(n)),m=g-b;S.steps[d]={n:String(n),ok:1,g};if(m)earn(m);save();if(m)petals();toast(m?`+${m} ${m===1?'pétalo':'pétalos'} por ${n.toLocaleString('es')} pasos.`:n<1000?'Anotado. A partir de 1.000 pasos gañas pétalos.':'Anotado.');re()},
 't+'(){if(T){T.end+=30000;tick()}},tx:stopT,
 buy(b){const s=b.dataset.s,p=price(s);if(S.pts<p)return;S.pts-=p;S.got[s]=(S.got[s]||0)+1;const v={id:'i'+(++S.n),s,c:bc};S.inv.push(v);const n=S.items.length+1,vi=VIS.find(x=>x[2]===n);plant(v.id);petals();if(vi)toast(`${vi[1]} vén vivir ao teu xardín!`)},
 img:photo,up(){update(1)},dl,async send(){try{await navigator.share({files:[new File([blob],'xardin.png',{type:'image/png'})],title:S.name})}catch(e){if(e.name!=='AbortError')toast('Mantén premida a foto para enviala.')}},
 lnk(){copy(wrap(gCode(),`Mira o meu xardín, «${S.name}»!`),'Copiado. Xa podes pegalo en WhatsApp.')},
 gift(){copy(wrap(enc('R1',{id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),s:$('#gs').value,c:0,d:$('#gd').value.trim(),m:$('#gm').value.trim()}),'Tes un agasallo para o teu xardín.'),'Agasallo copiado. Pégao en WhatsApp.')},
 opencode(){openCode($('#cod').value)},demo,bak(){copy(enc('C1',S),'Copia feita. Pégaa nun sitio seguro.')},restore,
 rep(b){askRep(+(b.dataset.w||$('#rw').value))},repok:doRep,rec(){const t=$('#tx').value;decode(t)?.t==='C1'?openCode(t):toast('Ese texto non é unha copia válida. Non se cambiou nada.')},
 sea(){S.season++;S.start=luns0();S.week=1;S.tab='S';open=null;save();close();toast('Nova tempada, semana 1!');show('adestrar')}
};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.v){close();visit=null;ses=null;show(d.v)}
 else if(d.a)A[d.a]?.(b);
 else if(d.tab){S.tab=ses=d.tab;open=EX[ses].findIndex((_,i)=>!exDone(ses,S.week,i));save();train();$('#adestrar').scrollTop=0}
 else if(d.ex){open=open===+d.ex?null:+d.ex;re()}
 else if(d.ck){const[i,j]=d.ck.split('.').map(Number);try{ac??=new(window.AudioContext||window.webkitAudioContext)()}catch(x){}check(i,j)}
 else if(d.st){const[i,j,f,n]=d.st.split('.'),v=touch(S.tab,S.week,+i).s[j][f]+(f==='k'?.5:1)*n;$(`#n${i}${j}${f}`).value=String(setN(+i,+j,f,v)).replace('.',',')}
 else if(d.hold)startT(+d.hold,'Aguanta aí!',1);
 else if(d.cat){cat=d.cat;shop();$('#tenda').scrollTop=0}
 else if(d.buy)buy(d.buy);else if(d.col){const[s,c]=d.col.split('.');buy(s,+c)}
 else if(d.plant)plant(d.plant);else if(d.find)find(d.find);
 else if(d.dia){const x=dias().find(x=>x.d===d.dia);if(x){pend=x.s;askRestore(`como estaba ao empezar o ${dm(day(x.d))}`)}}
 else if(d.lug){S.place=okL(d.lug);save();close();show('xardin');toast(LUG[S.place][0])}
});
document.addEventListener('input',e=>{const t=e.target;if(t.id==='nm'){S.name=t.value.trim()||'O meu xardín';save()}if(t.id==='sky'){S.sky=t.value;save()}if(t.id==='goal'){const n=parseInt(t.value.replace(/\D/g,''));if(n>0&&n<1e5){S.goal=n;save()}}});
document.addEventListener('change',e=>{const t=e.target;if(t.dataset.dy){const i=+t.dataset.dy,v=+t.value,o=S.days.indexOf(v);if(o>=0)S.days[o]=S.days[i];S.days[i]=v;save();const s=$('#axustes').scrollTop;settings();$('#axustes').scrollTop=s;toast('Días cambiados.')}if(t.dataset.in){const[i,j,f]=t.dataset.in.split('.'),v=parseFloat(t.value.replace(',','.'));t.value=String(setN(+i,+j,f,Number.isFinite(v)?v:0)).replace('.',',')}});
// Actualización: ao subir cambios, aumenta VER aquí e os dous ?v= de index.html
const VER=9;let upT=0;
async function update(man){
 if(!own||!man&&Date.now()-upT<60000)return;upT=Date.now();
 try{const u=location.pathname,m=(await(await fetch(u+'?t='+Date.now(),{cache:'no-store'})).text()).match(/app\.js\?v=(\d+)/),v=m?+m[1]:0;
  if(v<=VER){if(man)toast('Xa tes a última versión.');return}
  if(!man&&(T||D.open||sel||ses||visit||/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)))return void(upT=0);
  let k='';try{k=sessionStorage.getItem('xardin-up')}catch(e){}if(!man&&k===String(v))return;try{sessionStorage.setItem('xardin-up',v)}catch(e){}
  await fetch(u,{cache:'reload'});location.reload();
 }catch(e){if(man)toast('Non puiden comprobalo. Mira se tes conexión.')}
}
// Ao abrir por unha ligazón con ?v=, renova tamén a copia gardada do enderezo que abre a icona
const refresh=()=>{if(!own)return;try{if(localStorage.getItem('xardin-ver')===String(VER))return}catch(e){}
 fetch(location.pathname,{cache:'reload'}).then(r=>{if(r.ok)try{localStorage.setItem('xardin-ver',VER)}catch(e){}}).catch(()=>{})};
const hash=()=>{const h=location.hash.slice(1);if(h==='exemplo')demo();else if(/^[XRC]1/.test(h)){openCode(h);try{history.replaceState(null,'',location.pathname)}catch(e){}}};
addEventListener('hashchange',hash);addEventListener('storage',e=>{if(e.key===KEY)sync()});for(const n of['pageshow','focus'])addEventListener(n,sync);for(const n of['pointerdown','keydown'])document.addEventListener(n,sync,true);
let seen=today();document.addEventListener('visibilitychange',()=>{if(document.hidden)return;sync();update();if(seen===today())return;seen=today();align();if(!visit&&!D.open&&!ses)show(view)});addEventListener('resize',()=>{if(view==='xardin'&&!scrolled)garden()});
align();show('xardin');hash();refresh();update();if(!store)toast('Este navegador non deixa gardar: fai unha copia en Axustes.');
}
