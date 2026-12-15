{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
const FOTOS=[['comedor','El comedor'],['capilla','La capilla'],['criatura','Experimento 4673'],['vestibulo','El vestíbulo'],['pasillo','El ala norte'],['nido','El nido'],['coche','La carretera hacia Vantor'],['atrio','Las salas abiertas'],['quirofano','El quirófano'],['celdas','Las celdas']];
const SALAS=['comedor','vestibulo','nido','celdas','quirofano','atrio'];
const src=n=>`img/${n}.jpg`;

// secciones y pestañas (la direccion guarda donde estas)
const pags=$$('.pag').map(p=>p.id),paneles=$$('.panel').map(p=>p.id);
function ir(){
  let [p,t]=location.hash.slice(1).split('/'); if(!pags.includes(p))p='inicio'; if(!paneles.includes(t))t=paneles[0];
  for(const e of $$('.pag'))e.classList.toggle('ver',e.id===p);
  for(const a of $$('.barra nav a'))a.getAttribute('href')==='#'+p?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');
  for(const e of $$('.panel'))e.classList.toggle('ver',e.id===t);
  for(const b of $$('.pest button')){const s=b.id==='t-'+t;b.setAttribute('aria-selected',s);b.tabIndex=s?0:-1}
  {const n=$('.barra nav'),c=n.querySelector('[aria-current]');if(c)n.scrollLeft=c.offsetLeft-n.offsetLeft-(n.clientWidth-c.offsetWidth)/2}
  document.title=({inicio:'Vanex Studio | HUSH, 20 de enero de 2027',hush:'HUSH | Vanex Studio',proximos:'Próximos juegos | Vanex Studio',estudio:'El estudio | Vanex Studio',contacto:'Contacto | Vanex Studio',creditos:'Créditos | Vanex Studio'})[p];
  return p;
}
let antes=ir();
addEventListener('hashchange',()=>{if(location.hash==='#contenido')return;const p=ir();if(p!==antes)scrollTo(0,0);antes=p});
const tabs=$$('.pest button');
tabs.forEach((b,i)=>{b.onclick=()=>{location.hash='hush/'+b.id.slice(2)};b.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){const n=tabs[(i+d+tabs.length)%tabs.length];n.focus();n.click()}}});

// dias que faltan
{const h=new Date(),d=Math.round((new Date(2027,0,20)-new Date(h.getFullYear(),h.getMonth(),h.getDate()))/864e5);
 $('#dias').textContent=d>0?d:'Ya';$('#diast').textContent=d>1?'días para la salida':d===1?'día para la salida':'ha llegado el día';}

// linterna: si la mueves deprisa haces ruido, y ella viene
{const h=$('#hero'),niv=$('#nivel'),av=$('#aviso'),texto=av.textContent;let r=0,ux,uy,ut=0,oye=false,vivo=false;
 function bucle(){r=Math.max(0,r-.012);niv.style.transform=`scaleX(${Math.min(r,1)})`;if(r>0||oye)requestAnimationFrame(bucle);else vivo=false}
 h.addEventListener('pointermove',e=>{const b=h.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;h.style.setProperty('--x',x+'px');h.style.setProperty('--y',y+'px');
  const t=performance.now();if(ut&&t-ut<120&&!oye)r+=Math.max(0,Math.hypot(x-ux,y-uy)/Math.max(b.width,700)-.012)*.55;ux=x;uy=y;ut=t;
  if(r>=1&&!oye&&!quieto){oye=true;h.classList.add('corte');
   setTimeout(()=>{h.classList.remove('corte');h.classList.add('oye');av.textContent='Te ha oído'},380);
   setTimeout(()=>h.classList.add('corte'),1700);
   setTimeout(()=>{h.classList.remove('corte','oye');av.textContent=texto;r=0;oye=false},2200)}
  if(!vivo){vivo=true;requestAnimationFrame(bucle)}});}

// visor
const visor=$('#visor');
function abre(n,t){const i=visor.querySelector('img');i.src=src(n);i.alt=t;visor.querySelector('p').textContent=t;visor.showModal()}
$('#cerrar').onclick=()=>visor.close();visor.onclick=e=>{if(e.target===visor)visor.close()};

// ruleta de imagenes: un aro que se arrastra, se pasa con flechas o se gira al azar
const N=FOTOS.length,paso=360/N,aro=$('#aro'),rul=$('#ruleta');let ang=0,anim=0;
aro.innerHTML=FOTOS.map(([n,t])=>`<button type="button" tabindex="-1" aria-label="Ampliar: ${t}"><img src="${src(n)}" alt="" width="1280" height="720" draggable="false"></button>`).join('');
const caras=[...aro.children];
const activa=()=>((Math.round(-ang/paso)%N)+N)%N;
function pinta(){if(!aro.clientWidth)return;const r=aro.clientWidth/2/Math.tan(Math.PI/N)+14,a=activa();aro.style.transform=`translateZ(${-r}px) rotateY(${ang}deg)`;
 caras.forEach((c,i)=>{c.style.transform=`rotateY(${i*paso}deg) translateZ(${r}px)`;c.classList.toggle('activa',i===a)});const t=FOTOS[a][1];if($('#pie').textContent!==t)$('#pie').textContent=t}
function gira(a,ms){cancelAnimationFrame(anim);if(quieto){ang=a;pinta();return}const d=ang,t0=performance.now();
 const f=t=>{const k=Math.min(1,Math.max(0,(t-t0)/ms));ang=d+(a-d)*(1-(1-k)**4);pinta();if(k<1)anim=requestAnimationFrame(f)};anim=requestAnimationFrame(f)}
const mueve=d=>gira((Math.round(ang/paso)-d)*paso,600);
$('#ant').onclick=()=>mueve(-1);$('#sig').onclick=()=>mueve(1);
$('#girar').onclick=()=>gira((Math.round(ang/paso)-N*2-1-Math.floor(Math.random()*(N-1)))*paso,3800);
rul.onkeydown=e=>{if(e.key==='ArrowLeft')mueve(-1);else if(e.key==='ArrowRight')mueve(1);else if(e.key==='Enter'&&e.target===rul)abre(...FOTOS[activa()])};
{let x0=null,a0=0,mov=0;
 rul.addEventListener('pointerdown',e=>{cancelAnimationFrame(anim);x0=e.clientX;a0=ang;mov=0});
 addEventListener('pointermove',e=>{if(x0===null)return;mov=e.clientX-x0;ang=a0+mov/aro.clientWidth*paso;pinta()});
 const fin=()=>{if(x0===null)return;x0=null;if(Math.abs(mov)>6)gira((Math.abs(mov)>40?(mov>0?Math.ceil(ang/paso):Math.floor(ang/paso)):Math.round(ang/paso))*paso,500);else if(Math.abs(ang/paso-Math.round(ang/paso))>.01)mueve(0)};
 addEventListener('pointerup',fin);addEventListener('pointercancel',fin);
 caras.forEach((c,i)=>c.onclick=()=>{if(Math.abs(mov)>6)return;const d=((i-activa()+N+N/2)%N)-N/2;d?mueve(d):abre(...FOTOS[i])})}
const roR=new ResizeObserver(pinta);roR.observe(aro);pinta();

$('#salas').innerHTML=SALAS.map(n=>{const t=FOTOS.find(f=>f[0]===n)[1];return `<li><button type="button" data-n="${n}"><img src="${src(n)}" alt="" loading="lazy" width="1280" height="720"><span>${t}</span></button></li>`}).join('');
$('#salas').onclick=e=>{const b=e.target.closest('button');if(b)abre(b.dataset.n,b.textContent)};

$('#copiar').onclick=async()=>{let ok=true;try{await navigator.clipboard.writeText('Vanex_Studio')}catch{ok=false;getSelection().selectAllChildren($('#usuario'))}$('#copiado').textContent=ok?'Copiado: Vanex_Studio':'Seleccionado. Cópialo con Ctrl+C.'};
}
