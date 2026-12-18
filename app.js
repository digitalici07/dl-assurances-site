{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const body=document.body;

/* ---------- icons ---------- */
const I={
home:'M3 11 12 4l9 7M5 10v10h14V10M10 20v-6h4v6',
car:'M3 16v-4l2-5h14l2 5v4H3ZM5 16v3h3v-3M16 16v3h3v-3M6 12h3M15 12h3',
heart:'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10ZM9.5 11h5M12 8.5v5',
grow:'M4 20h16M6 16l4-4 3 3 5-6M14 9h4v4',
life:'M3 17h4l5 2 8-4M12 15V9M12 9c0-3 2-4.5 5-4.5 0 3-2 4.5-5 4.5ZM12 11c0-2-1.5-3.2-4-3.2 0 2 1.5 3.2 4 3.2Z',
school:'M7 9a5 5 0 0 1 10 0v11H7ZM10 4.5h4M7 13h10M10 13v3h4v-3',
paw:'M12 20c-3 0-5-1.4-5-3.4S9 12 12 12s5 2.6 5 4.6S15 20 12 20ZM4 10.5a1.6 1.9 0 1 0 3.2 0a1.6 1.9 0 1 0-3.2 0M16.8 10.5a1.6 1.9 0 1 0 3.2 0a1.6 1.9 0 1 0-3.2 0M7.9 6.5a1.6 1.9 0 1 0 3.2 0a1.6 1.9 0 1 0-3.2 0M12.9 6.5a1.6 1.9 0 1 0 3.2 0a1.6 1.9 0 1 0-3.2 0',
law:'M12 4v16M8 20h8M5 7h14M5 7l-3 6a3 3 0 0 0 6 0ZM19 7l-3 6a3 3 0 0 0 6 0Z',
helmet:'M3 17h18M5 17a7 7 0 0 1 14 0M10 10V6.5h4V10',
build:'M4 21V5h10v16M14 9h6v12M2 21h20M7 8h1M10 8h1M7 12h1M10 12h1M7 16h1M10 16h1M17 13h1M17 17h1',
shield:'M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6ZM9 12l2 2 4-4',
doc:'M6 3h9l3 3v15H6ZM9 9h6M9 13h6M9 17h3',
tent:'M3 20 12 6l9 14ZM12 6v14M9.5 20l2.5-5 2.5 5M12 3v3',
fleet:'M2 18v-3l2-4h9l2 4v3ZM2 18h13M9 9.5 10.5 6h9l2.5 4v4h-5',
taxi:'M3 16v-4l2-5h14l2 5v4H3ZM5 16v3h3v-3M16 16v3h3v-3M9.5 7V4.5h5V7'};
const ico=(k,cls='')=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path pathLength="1" d="${I[k]}"/></svg>`;

/* ---------- content (from the flyer) ---------- */
const D={
part:[
{s:'habitation',t:'Habitation',i:'home',d:'Protégez votre logement et vos biens.',w:'Propriétaires, locataires, colocataires et propriétaires bailleurs, en appartement comme en maison.',p:['Propriétaire, locataire ou bailleur','Incendie, dégâts des eaux, vol','Responsabilité civile de tout le foyer']},
{s:'auto-moto',t:'Auto / Moto',i:'car',d:'Assurez votre véhicule au meilleur prix.',w:'Conducteurs de voitures, deux-roues et scooters, jeunes conducteurs compris.',p:['Du tiers au tous risques','Conducteurs principaux et secondaires','Assistance et véhicule de remplacement selon formule']},
{s:'sante',t:'Santé & complémentaire santé',i:'heart',d:'Couvrez vos frais de santé et d’hospitalisation.',w:'Personnes seules, couples, familles, indépendants et retraités.',p:['Individuel, couple ou famille','Optique, dentaire, hospitalisation','Niveaux de remboursement adaptés à vos usages']},
{s:'prevoyance',t:'Prévoyance / Épargne / Retraite',i:'grow',d:'Protégez votre avenir et préparez votre retraite.',w:'Salariés, indépendants et familles qui veulent sécuriser leurs revenus et leur avenir.',p:['Arrêt de travail, invalidité, décès','Épargne retraite à votre rythme','Protection de vos proches']},
{s:'assurance-vie',t:'Assurance-vie',i:'life',d:'Constituez une épargne sûre et optimisée.',w:'Épargnants qui souhaitent faire fructifier un capital ou préparer une transmission.',p:['Épargne disponible et transmissible','Choix des supports selon votre profil','Désignation des bénéficiaires accompagnée']},
{s:'scolaire',t:'Scolaire',i:'school',d:'Assurez vos enfants contre les accidents de la vie.',w:'Parents d’enfants scolarisés, de la maternelle aux études.',p:['École, activités et vie quotidienne','Accidents corporels','Toute l’année, pas seulement à l’école']},
{s:'animaux',t:'Animaux',i:'paw',d:'Protégez la santé de vos animaux.',w:'Propriétaires de chiens et de chats.',p:['Chiens et chats','Frais vétérinaires, accidents et maladies','Prévention selon formule']},
{s:'protection-juridique',t:'Protection juridique',i:'law',d:'Bénéficiez d’une assistance juridique.',w:'Tous les foyers qui veulent être défendus en cas de litige du quotidien.',p:['Litiges de consommation, voisinage, travail','Informations juridiques par téléphone','Prise en charge des frais de procédure selon contrat']}],
pro:[
{s:'decennale',t:'Assurance décennale',i:'helmet',d:'Couvrez votre responsabilité civile décennale.',w:'Artisans, auto-entrepreneurs et entreprises du bâtiment.',p:['Artisans et entreprises du bâtiment','Attestation pour vos chantiers','Responsabilité civile professionnelle associée']},
{s:'locaux',t:'Locaux professionnels',i:'build',d:'Assurez vos bureaux, entrepôts et commerces.',w:'Commerçants, professions libérales, entreprises propriétaires ou locataires de leurs murs.',p:['Bâtiment, matériel et marchandises','Incendie, dégâts des eaux, vol','Propriétaire ou locataire des murs']},
{s:'multirisque',t:'Multirisque professionnelle',i:'shield',d:'Protégez votre activité contre les risques divers.',w:'TPE, PME, commerçants et artisans qui veulent un contrat unique.',p:['Locaux, équipements et responsabilité','Perte d’exploitation selon formule','Contrat unique adapté à votre métier']},
{s:'protection-juridique-pro',t:'Protection juridique pro',i:'doc',d:'En cas de litige ou de contentieux.',w:'Dirigeants et indépendants exposés aux litiges clients, fournisseurs ou salariés.',p:['Clients, fournisseurs, salariés, administration','Conseil juridique en amont','Frais d’avocat et de procédure selon contrat']},
{s:'evenementiel',t:'Événementiel',i:'tent',d:'Couvrez vos événements professionnels.',w:'Organisateurs de salons, séminaires, lancements et soirées d’entreprise.',p:['Salons, séminaires, soirées','Annulation et responsabilité civile organisateur','Matériel loué ou exposé']},
{s:'flottes',t:'Flottes automobiles',i:'fleet',d:'Assurez votre parc de véhicules.',w:'Entreprises disposant de plusieurs véhicules de service ou utilitaires.',p:['Un contrat pour tous vos véhicules','Ajout et retrait simplifiés','Gestion des sinistres centralisée']},
{s:'vtc-taxi',t:'VTC / Taxi',i:'taxi',d:'Assurez votre activité de transport.',w:'Chauffeurs VTC, taxis indépendants et sociétés de transport de personnes.',p:['Responsabilité civile transport de personnes','Garanties du véhicule et du conducteur','Solutions pour indépendants et sociétés']}]};
const ALL=[...D.part.map(o=>({...o,m:'part'})),...D.pro.map(o=>({...o,m:'pro'}))];
const bySlug=s=>ALL.find(o=>o.s===s);

/* ---------- page transition: the canopy closes, then opens ---------- */
requestAnimationFrame(()=>requestAnimationFrame(()=>document.documentElement.classList.add('ready')));
addEventListener('pageshow',e=>{if(e.persisted){document.documentElement.classList.remove('leaving');document.documentElement.classList.add('ready')}});
const go=href=>{if(RM){location.href=href;return}document.documentElement.classList.add('leaving');setTimeout(()=>location.href=href,560)};
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href]');if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||a.target)return;
  const h=a.getAttribute('href');if(!/^[\w-]+\.html(#[\w-]*)?$/.test(h))return;
  const [file]=h.split('#');const cur=location.pathname.split('/').pop()||'index.html';
  if(file===cur){return}
  e.preventDefault();go(h);
});

/* ---------- letter-rain buttons ---------- */
function rainify(root){$$('.rain').forEach(b=>{if(b.dataset.done)return;b.dataset.done=1;
  const n=[...b.childNodes].find(x=>x.nodeType===3&&x.textContent.trim());if(!n)return;
  const s=n.textContent.trim(),w=document.createElement('span');w.setAttribute('aria-hidden','true');
  w.innerHTML=[...s].map((c,i)=>{const ch=c===' '?'\u00a0':esc(c);return `<span class="ch"><i style="--i:${i}" data-c="${ch}">${ch}</i></span>`}).join('');
  if(!b.getAttribute('aria-label'))b.setAttribute('aria-label',s);b.replaceChild(w,n)})}
rainify();

/* ---------- nav ---------- */
const nav=$('#nav');
$('#burger').onclick=()=>{const o=body.classList.toggle('menu-open');$('#burger').setAttribute('aria-expanded',o);$('#sheet').setAttribute('aria-hidden',!o)};

/* ---------- rain with umbrella cursor (every page head) ---------- */
const hero=$('.rainhost'),cv=$('#rain');
if(hero&&cv){
const cx=cv.getContext('2d');
let W=0,H=0,drops=[],spl=[],um={x:0,y:0,tx:0,ty:0,r:90,auto:true},on=true;
const mk=r=>({x:Math.random()*(W+200)-100,y:r?Math.random()*H:-20-Math.random()*80,v:7+Math.random()*7,l:10+Math.random()*16,a:.15+Math.random()*.35});
const size=()=>{const dpr=Math.min(devicePixelRatio||1,2);W=hero.clientWidth;H=hero.clientHeight;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0);drops=Array.from({length:Math.round(W*H/5200)},()=>mk(true));um.r=Math.max(60,Math.min(110,W*.08))};
const roR=new ResizeObserver(size);roR.observe(hero);
hero.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const b=hero.getBoundingClientRect();um.tx=e.clientX-b.left;um.ty=e.clientY-b.top;um.auto=false});
hero.addEventListener('pointerleave',()=>um.auto=true);
const ioR=new IntersectionObserver(es=>on=es[0].isIntersecting);ioR.observe(hero);
const wind=1.6,ax=+(hero.dataset.ux||.5);
const frame=t=>{
  requestAnimationFrame(frame);if(!on||!W)return;
  if(um.auto){um.tx=W*(ax+.22*Math.sin(t/2600));um.ty=H*(.34+.06*Math.sin(t/1700))}
  um.x+=(um.tx-um.x)*.12;um.y+=(um.ty-um.y)*.12;
  cx.clearRect(0,0,W,H);cx.lineCap='round';
  for(const d of drops){
    d.y+=d.v;d.x+=wind*d.v/9;const dx=d.x-um.x,dy=d.y-um.y;
    if(dy<0&&dy>-um.r&&dx*dx+dy*dy<um.r*um.r){for(let k=0;k<2;k++)spl.push({x:d.x,y:d.y,vx:(dx/um.r)*3+(Math.random()-.5)*2,vy:-1.5-Math.random()*2,life:1});Object.assign(d,mk(false));continue}
    if(d.y>H+20||d.x>W+60)Object.assign(d,mk(false));
    cx.strokeStyle=`rgba(230,245,235,${d.a})`;cx.lineWidth=1.2;cx.beginPath();cx.moveTo(d.x,d.y);cx.lineTo(d.x-wind*d.l/9,d.y-d.l);cx.stroke();
  }
  cx.fillStyle='rgba(255,210,150,.95)';
  spl=spl.filter(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.25;p.life-=.04;if(p.life<=0)return false;cx.globalAlpha=p.life;cx.fillRect(p.x,p.y,2,2);return true});cx.globalAlpha=1;
  const r=um.r;cx.save();cx.translate(um.x,um.y);cx.rotate((um.tx-um.x)*.002);
  cx.beginPath();cx.moveTo(-r,0);cx.bezierCurveTo(-r,-r*1.05,r,-r*1.05,r,0);
  for(let i=5;i>0;i--){const x1=-r+2*r*(i-1)/5,xm=(x1+(-r+2*r*i/5))/2;cx.quadraticCurveTo(xm,-r*.14,x1,0)}
  const pro=body.classList.contains('pro');
  cx.fillStyle=pro?'rgba(13,59,39,.22)':'rgba(242,119,26,.18)';cx.fill();cx.strokeStyle=pro?'rgba(255,255,255,.85)':'rgba(255,160,77,.85)';cx.lineWidth=1.6;cx.stroke();
  cx.beginPath();cx.moveTo(0,-r*.78);cx.lineTo(0,r*.55);cx.arc(-r*.09,r*.55,r*.09,0,Math.PI);cx.stroke();cx.restore();
};
if(!RM)requestAnimationFrame(frame);
}

/* ---------- scroll-linked effects ---------- */
const fam=$('#fam'),hems=$$('.hem.slide'),big=$('#big');
let words=[];
if(big){big.innerHTML=big.textContent.split(' ').map(w=>`<span class="w${/compare|vous|ressemble|prix/i.test(w)?' hi':''}">${esc(w)}</span>`).join(' ');words=$$('#big .w')}
const wave=$('#wave'),ghost=$('#ghost'),dropl=$('#dropl'),track=$('#track'),tsvg=$('#trackSvg');
if(track){const wpath=()=>{const w=track.clientWidth,h=track.clientHeight;const d=`M0 ${h*.06} C${w*.25} ${h*.02} ${w*.2} ${h*.5} ${w*.42} ${h*.42} S${w*.62} ${h*.12} ${w*.72} ${h*.6} S${w*.95} ${h*.98} ${w} ${h*.9}`;wave.setAttribute('d',d);ghost.setAttribute('d',d);tsvg.setAttribute('viewBox',`0 0 ${w} ${h}`)};const roT=new ResizeObserver(wpath);roT.observe(track)}
let tick=false;
function onScroll(){
  tick=false;const y=scrollY,vh=innerHeight;
  nav.classList.toggle('solid',y>40);
  if(!RM){if(fam)fam.style.transform=`scale(1.12) translateY(${Math.min(y,800)*.06}px)`;
    hems.forEach(h=>h.style.webkitMaskPosition=h.style.maskPosition=`${y*.4}px 0`)}
  if(!RM)$$('[data-par]').forEach(im=>{const r=im.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>vh)return;const k=(r.top+r.height/2-vh/2)/vh;im.style.transform=`scale(1.18) translateY(${(-k*8).toFixed(2)}%)`});
  if(big){const b=big.getBoundingClientRect(),p=Math.min(1,Math.max(0,(vh*.85-b.top)/(b.height+vh*.25)));const n=Math.round(p*words.length);words.forEach((w,i)=>w.classList.toggle('on',i<n))}
  if(track){const tb=track.getBoundingClientRect(),tp=Math.min(1,Math.max(0,(vh*.8-tb.top)/tb.height));wave.style.strokeDashoffset=1-tp;
    try{const L=wave.getTotalLength();if(L){const pt=wave.getPointAtLength(L*tp);dropl.setAttribute('transform',`translate(${pt.x} ${pt.y})`)}}catch(e){}}
}
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});
addEventListener('resize',onScroll);

/* ---------- reveals ---------- */
const ioV=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const el=e.target,sib=[...el.parentElement.children].filter(x=>x.hasAttribute('data-r'));el.style.transitionDelay=(Math.min(sib.indexOf(el),8)*90)+'ms';el.classList.add('v');ioV.unobserve(el)}}),{rootMargin:'0px 0px -6% 0px'});
const watch=()=>$$('[data-r]:not(.v)').forEach(el=>ioV.observe(el));

/* ---------- 3D tilt ---------- */
const tilt=()=>{if(!RM)$$('.step').forEach(s=>{s.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=s.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;s.style.transform=`perspective(700px) rotateY(${px*10}deg) rotateX(${-py*10}deg)`});s.addEventListener('pointerleave',()=>s.style.transform='')})};
tilt();

/* ---------- guarantee grids ---------- */
const gcard=o=>`<a class="gc" data-r="rise" href="garantie.html#${o.s}"><span class="gimg"><img loading="lazy" src="img/${o.s}.webp" alt=""></span><span class="gt">${ico(o.i)}<b>${esc(o.t)}</b><span>${esc(o.d)}</span><em>Découvrir →</em></span></a>`;
$$('[data-grid]').forEach(g=>{const m=g.dataset.grid,ex=g.dataset.except;
  g.innerHTML=D[m].filter(o=>o.s!==ex).map(o=>gcard(o)).join('')});

/* ---------- umbrella fan (audience pages) ---------- */
const fan=$('#fan'),card=$('#card'),list=$('#list');
if(fan){
const C={x:320,y:300},R=292,mode=body.classList.contains('pro')?'pro':'part';
let sel=0,open=1,anim=null;
const P=(a,r)=>[C.x+r*Math.cos(a),C.y+r*Math.sin(a)];
const cols={part:['#0d3b27','#2f8f46','#17643a','#3f9e55'],pro:['#f2771a','#c85a0c','#ff9440','#e06a12']};
const draw=()=>{const L=D[mode],n=L.length,mid=-Math.PI/2,cl=cols[mode],s=Math.max(.01,open);
  fan.innerHTML=L.map((o,i)=>{let a0=Math.PI+i*Math.PI/n,a1=Math.PI+(i+1)*Math.PI/n;a0=mid+(a0-mid)*open;a1=mid+(a1-mid)*open;
    const am=(a0+a1)/2,[x0,y0]=P(a0,R),[x1,y1]=P(a1,R),[qx,qy]=P(am,R*.9),[ix,iy]=P(am,R*.64);
    return `<g class="wg${i===sel?' sel':''}" data-i="${i}" tabindex="0" role="button" aria-label="${esc(o.t)}" style="--lift:translate(${(Math.cos(am)*16).toFixed(1)}px,${(Math.sin(am)*16).toFixed(1)}px)"><path d="M${C.x} ${C.y-6} L${x0.toFixed(1)} ${y0.toFixed(1)} Q${qx.toFixed(1)} ${qy.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="${cl[i%4]}"/><g class="ic" transform="translate(${(ix-17*s).toFixed(1)} ${(iy-17*s).toFixed(1)}) scale(${(1.42*s).toFixed(3)})"><path d="${I[o.i]}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></g></g>`}).join('')
  +`<path class="shaft" d="M${C.x} ${C.y-R-14} L${C.x} ${C.y+118} a22 22 0 0 1 -44 0"/><circle class="cap" cx="${C.x}" cy="${C.y-R-16}" r="7"/>`};
const show=()=>{const o=D[mode][sel];
  card.innerHTML=`<div class="swap"><div class="cimg"><img src="img/${o.s}.webp" alt=""></div>${ico(o.i,'bi')}<p class="k">${mode==='part'?'Pour les particuliers':'Pour les professionnels'}</p><h3>${esc(o.t)}</h3><p class="ds">${esc(o.d)}</p><ul>${o.p.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><div class="next" style="margin-top:0"><a class="btn dark" href="garantie.html#${o.s}">En savoir plus <span class="ar">→</span></a><a class="btn" href="devis.html#${o.s}">Devis <span class="ar">→</span></a></div></div>`;
  list.innerHTML=D[mode].map((x,i)=>`<button role="listitem" data-i="${i}" aria-current="${i===sel}">${esc(x.t)}</button>`).join('')};
const pick=i=>{sel=i;$$('#fan .wg').forEach(g=>g.classList.toggle('sel',+g.dataset.i===i));show()};
fan.addEventListener('click',e=>{const g=e.target.closest('.wg');if(g)pick(+g.dataset.i)});
fan.addEventListener('keydown',e=>{const g=e.target.closest('.wg');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();pick(+g.dataset.i);$(`#fan .wg[data-i="${sel}"]`)?.focus()}});
fan.addEventListener('pointerover',e=>{const g=e.target.closest('.wg');if(g&&matchMedia('(hover:hover)').matches&&+g.dataset.i!==sel)pick(+g.dataset.i)});
list.addEventListener('click',e=>{const b=e.target.closest('button');if(b)pick(+b.dataset.i)});
const tween=(from,to,ms,ease)=>new Promise(res=>{if(RM){open=to;draw();return res()}const t0=performance.now();const st=t=>{const k=Math.min(1,(t-t0)/ms);open=from+(to-from)*ease(k);draw();if(k<1)requestAnimationFrame(st);else res()};requestAnimationFrame(st)});
const easeIn=k=>k*k*k,back=k=>1+2.5*Math.pow(k-1,3)+1.5*Math.pow(k-1,2);
/* the switch folds the umbrella, then opens the other audience's page */
$$('.sw button').forEach(b=>b.onclick=async()=>{const to=b.dataset.to;if(!to||anim)return;anim=1;
  $$('.sw button').forEach(x=>x.setAttribute('aria-pressed',x===b));body.classList.toggle('pro',to==='professionnels.html');
  await tween(1,0,420,easeIn);go(to)});
draw();show();
if(!RM){open=0;draw();const ioF=new IntersectionObserver(es=>{if(es[0].isIntersecting){ioF.disconnect();anim=1;tween(0,1,1200,back).then(()=>anim=null)}},{threshold:.3});ioF.observe(fan)}
}

/* ---------- guarantee detail (hash-routed) ---------- */
const det=$('#detail');
if(det){
const renderDet=()=>{
  const o=bySlug(location.hash.slice(1))||ALL[0],pro=o.m==='pro',aud=pro?'Professionnels':'Particuliers',ap=pro?'professionnels.html':'particuliers.html';
  body.classList.toggle('pro',pro);document.title=`${o.t} | DL Assurances`;
  $('#dCrumb').innerHTML=`<a href="index.html">Accueil</a> / <a href="${ap}">${aud}</a> / ${esc(o.t)}`;
  $('#dTitle').innerHTML=`<span class="ln"><span>${esc(o.t)}</span></span>`;
  $('#dLead').textContent=o.d;
  const di=$('#dImg');di.src=`img/${o.s}.webp`;di.alt=o.t;di.parentElement.style.animation='none';di.parentElement.offsetWidth;di.parentElement.style.animation='';
  det.innerHTML=`<div><h2 data-r="rise">Ce que nous étudions avec vous</h2><ul class="pts">${o.p.map(x=>`<li data-r="rise">${esc(x)}</li>`).join('')}</ul>
    <h2 data-r="rise" style="margin-top:48px">Pour qui ?</h2><p data-r="rise" style="margin-top:14px;font-size:19px;max-width:60ch">${esc(o.w)}</p>
    <p data-r="rise" style="margin-top:14px;color:var(--mute);max-width:60ch">Les garanties exactes dépendent de l’assureur et de la formule retenue. Nous vous les présentons noir sur blanc avant toute souscription.</p></div>
    <aside class="aside" data-r="drop"><h3>Devis gratuit</h3><p>Comparez vos assurances et économisez. Réponse personnalisée, sans engagement.</p><a class="btn" href="devis.html#${o.s}">Demander mon devis <span class="ar">→</span></a><a class="btn ghost" style="color:var(--ink)" href="tel:+33698456572">06 98 45 65 72</a></aside>`;
  $('#relTitle').textContent=`Autres garanties ${aud.toLowerCase()}`;
  const g=$('#relGrid');g.dataset.grid=o.m;g.innerHTML=D[o.m].filter(x=>x.s!==o.s).map(x=>gcard(x)).join('');
  watch();
};
renderDet();
addEventListener('hashchange',()=>{renderDet();scrollTo({top:0,behavior:RM?'auto':'smooth'})});
}

/* ---------- odometer phone ---------- */
const tel=$('#tel');
if(tel){const num=tel.textContent.trim();
tel.innerHTML=num.split(' ').map(g=>`<span class="grp od">${[...g].map(c=>`<span class="dg"><span data-d="${c}">${'0123456789'.split('').map(x=>`<span>${x}</span>`).join('')}</span></span>`).join('')}</span>`).join('');
const roll=()=>$$('#tel .dg>span').forEach((s,i)=>{s.style.transitionDelay=(i*70)+'ms';s.style.transform=`translateY(${-s.dataset.d*10}%)`});
if(RM)roll();else{$$('#tel .dg>span').forEach(s=>s.style.transform='translateY(-90%)');const ioP=new IntersectionObserver(es=>{if(es[0].isIntersecting){ioP.disconnect();roll()}},{threshold:.4});ioP.observe(tel);setTimeout(roll,4000)}}

/* ---------- quote wizard ---------- */
const Q=$('#quote');
if(Q){
const prog=$$('#prog span');
const blank=()=>({step:0,prof:'',needs:[],f:{nom:'',tel:'',mail:'',cp:'',cr:'Indifférent',msg:''}});
let S=blank(),dir=1;
const steps=['Votre profil','Vos besoins','Vos coordonnées','Récapitulatif'];
const summary=()=>{const f=S.f;return `Demande de devis gratuit\nProfil : ${S.prof==='pro'?'Professionnel':'Particulier'}\nBesoins : ${S.needs.join(', ')}\nNom : ${f.nom}\nTéléphone : ${f.tel||'non renseigné'}\nE-mail : ${f.mail||'non renseigné'}\nCode postal : ${f.cp||'non renseigné'}\nRappel souhaité : ${f.cr}\n${f.msg?'Message : '+f.msg:''}`.trim()};
const render=()=>{
  prog.forEach((p,i)=>{p.className=i<S.step?'done':i===S.step?'cur':''});
  let h=`<div class="pane${dir<0?' back':''}"><p class="lbl">Étape ${S.step+1} sur 4</p><h3>${steps[S.step]}</h3>`;
  if(S.step===0)h+=`<div class="opts"><button type="button" class="opt" data-p="part" aria-pressed="${S.prof==='part'}"><b>Particulier</b><span>Logement, véhicule, santé, épargne, famille</span></button><button type="button" class="opt" data-p="pro" aria-pressed="${S.prof==='pro'}"><b>Professionnel</b><span>Décennale, locaux, multirisque, flottes, VTC</span></button></div>`;
  if(S.step===1)h+=`<div class="chips">${D[S.prof].map(o=>`<button type="button" aria-pressed="${S.needs.includes(o.t)}" data-n="${esc(o.t)}">${esc(o.t)}</button>`).join('')}</div>`;
  if(S.step===2){const f=S.f;h+=`<div class="fields"><label>Nom et prénom<input id="q_nom" autocomplete="name" value="${esc(f.nom)}"></label><label>Téléphone<input id="q_tel" type="tel" autocomplete="tel" value="${esc(f.tel)}"></label><label>E-mail<input id="q_mail" type="email" autocomplete="email" value="${esc(f.mail)}"></label><label>Code postal<input id="q_cp" inputmode="numeric" autocomplete="postal-code" value="${esc(f.cp)}"></label><label class="full">Rappel souhaité<select id="q_cr">${['Indifférent','Matin','Midi','Après-midi','Soir'].map(x=>`<option${x===f.cr?' selected':''}>${x}</option>`).join('')}</select></label><label class="full">Précisions (facultatif)<textarea id="q_msg">${esc(f.msg)}</textarea></label></div>`}
  if(S.step===3)h+=`<div class="sum" id="sum">${esc(summary())}</div><div class="done-acts"><a class="btn" href="mailto:dl.courtierassurances@gmail.com?subject=${encodeURIComponent('Demande de devis gratuit')}&body=${encodeURIComponent(summary())}">Envoyer par e-mail <span class="ar">→</span></a><button type="button" class="btn ghost" id="copyBtn" style="color:var(--ink)">Copier la demande</button><a class="btn dark" href="tel:+33698456572">Appeler</a></div><p class="note">Le bouton ouvre votre messagerie avec la demande prête. Si rien ne s'ouvre, copiez-la et envoyez-la à dl.courtierassurances@gmail.com ou appelez le 06 98 45 65 72.</p>`;
  h+=`<p class="err" id="err" role="alert"></p><div class="qnav">${S.step>0?'<button type="button" class="prev" id="prev">← Retour</button>':'<span></span>'}${S.step<3?'<button type="submit" class="btn">Continuer <span class="ar">→</span></button>':'<button type="button" class="prev" id="restart">Nouvelle demande</button>'}</div></div>`;
  Q.innerHTML=h;
};
const saveF=()=>{if(S.step!==2)return;for(const k of Object.keys(S.f)){const el=$('#q_'+k);if(el)S.f[k]=el.value.trim()}};
Q.addEventListener('click',e=>{
  const o=e.target.closest('.opt');if(o){if(S.prof!==o.dataset.p)S.needs=[];S.prof=o.dataset.p;dir=1;S.step=1;render();return}
  const c=e.target.closest('.chips button');if(c){const n=c.dataset.n;S.needs=S.needs.includes(n)?S.needs.filter(x=>x!==n):[...S.needs,n];c.setAttribute('aria-pressed',S.needs.includes(n));return}
  if(e.target.closest('#prev')){saveF();dir=-1;S.step--;render();return}
  if(e.target.closest('#restart')){S=blank();dir=-1;render();return}
  const cb=e.target.closest('#copyBtn');if(cb){const fail=()=>{cb.textContent='Sélectionnez le texte ci-dessus';const r=document.createRange();r.selectNodeContents($('#sum'));getSelection().removeAllRanges();getSelection().addRange(r)};try{navigator.clipboard.writeText(summary()).then(()=>cb.textContent='Copié',fail)}catch(err){fail()}}
});
Q.addEventListener('input',saveF);Q.addEventListener('change',saveF);
Q.addEventListener('submit',e=>{e.preventDefault();saveF();const err=$('#err');
  if(S.step===0&&!S.prof)return err.textContent='Choisissez un profil pour continuer.';
  if(S.step===1&&!S.needs.length)return err.textContent='Sélectionnez au moins un besoin.';
  if(S.step===2){if(!S.f.nom)return err.textContent='Indiquez votre nom.';if(!S.f.tel&&!S.f.mail)return err.textContent='Laissez un téléphone ou un e-mail pour être recontacté.';if(S.f.mail&&!/^\S+@\S+\.\S+$/.test(S.f.mail))return err.textContent='Cette adresse e-mail semble incomplète.'}
  dir=1;S.step++;render();
});
const fromHash=()=>{const o=bySlug(location.hash.slice(1));if(o){S.prof=o.m;if(!S.needs.includes(o.t))S.needs=[o.t];if(S.step<2)S.step=2;dir=1}};
addEventListener('hashchange',()=>{fromHash();render()});
const hot=window.claude?.hot;
hot?.snapshot?.(()=>{saveF();return S});
const start=d=>{if(d&&d.f&&typeof d.step==='number')S=d;else fromHash();render()};
hot?.ready?hot.ready(start):start(null);
}

watch();onScroll();
window.__ok=1;
}
