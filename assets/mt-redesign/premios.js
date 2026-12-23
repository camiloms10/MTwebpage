(()=>{
const ASSETS={"tchouameni":"assets/mt-redesign/premios/79c5a54b26dbf559.webp","guler":"assets/mt-redesign/premios/5463428cb77718ac.webp","bellingham":"assets/mt-redesign/premios/0aaf11d0feb2ecfd.webp","huijsen":"assets/mt-redesign/premios/edbadc305d248e57.webp","mbappe":"assets/mt-redesign/premios/dc61aacc121a5fcc.webp","vini":"assets/mt-redesign/premios/77e3589a9968a7f4.webp","courtois":"assets/mt-redesign/premios/9975ef954678c2d3.webp","valverde":"assets/mt-redesign/premios/e6257127f3e6905c.webp","crest":"assets/mt-redesign/premios/76df568f81ab34a5.webp","logo":"assets/mt-redesign/premios/4b151e316ddb5934.webp","brand":"assets/mt-redesign/premios/ceda0c2d2eed64fa.webp"}; const CROPS={"bellingham":[110.0,-10.0,-36.5],"courtois":[162.54,-34.524,0.0],"guler":[111.751,-5.65,-5.65],"huijsen":[119.127,-8.727,-4.364],"mbappe":[106.557,-3.279,0.0],"tchouameni":[103.046,-1.325,-3.311],"valverde":[103.333,-1.515,-4.545],"vini":[133.784,-16.892,0.0]};
const $=id=>document.getElementById(id), fmt=n=>n.toLocaleString('es-MX'), names={mbappe:'Kylian Mbappé',huijsen:'Dean Huijsen',valverde:'Fede Valverde',guler:'Arda Güler',bellingham:'Jude Bellingham',vini:'Vinicius Jr',tchouameni:'Aurélien Tchouaméni',courtois:'Thibaut Courtois'};
const dates=['16','17','18','19','21','22','23'];
const ids=['2133242714720530879','2133602062428705132','2133968260026826967','2134336636427419875','2135051367706161181','2135423100078489735',null];
const data=[
 ['q1','Cuartos de final · 1','mbappe','huijsen',88,12,1260],
 ['q2','Cuartos de final · 2','valverde','guler',27,73,915],
 ['q3','Cuartos de final · 3','bellingham','vini',84,16,686],
 ['q4','Cuartos de final · 4','tchouameni','courtois',3,97,722],
 ['s1','Semifinal · 1','mbappe','guler',29,71,1203],
 ['s2','Semifinal · 2','bellingham','courtois',null,null,null],
 ['f','Final','guler',null,null,null,null]
].map((a,i)=>({key:a[0],round:a[1],a:a[2],b:a[3],p:[a[4],a[5]],votes:a[6],date:dates[i]+' de diciembre de 2026',id:ids[i],url:ids[i]?'https://x.com/madrid_total2/status/'+ids[i]:null,status:i<5?'Finalizada':i===5?'En votación':'Pendiente'}));
const byKey=Object.fromEntries(data.map(m=>[m.key,m]));
const portrait=(key)=>key?'<span class="aw-stage-face" role="img" aria-label="'+names[key]+'"><img class="aw-original-portrait" alt="" src="'+ASSETS[key]+'" style="--crop-w:'+CROPS[key][0]+'%;--crop-x:'+CROPS[key][1]+'%;--crop-y:'+CROPS[key][2]+'%"></span>':'<span class="aw-stage-face" aria-label="Por definir">?</span>';
const won=(m,i)=>m.votes!==null&&m.p[i]>m.p[1-i];
const person=(m,key,i)=>'<div class="aw-stage-player '+(won(m,i)?'winner':m.votes?'eliminated':'')+'">'+portrait(key)+'<div class="aw-stage-person"><strong>'+(names[key]||'Por definir')+'</strong><em>'+(m.p[i]===null?'—':m.p[i]+'%'+(won(m,i)?' ✓':''))+'</em></div></div>';
const match=k=>{let m=byKey[k];return '<article class="aw-stage-match" data-phase="'+k+'"><div class="aw-stage-state '+(m.status==='En votación'?'live':'')+'">'+m.status+'</div><button type="button" class="aw-stage-open" data-aw-detail="'+k+'" aria-label="Ver encuesta: '+(names[m.a]||'Por definir')+' contra '+(names[m.b]||'Por definir')+'" aria-expanded="false" aria-controls="award-match-detail">'+person(m,m.a,0)+person(m,m.b,1)+'</button><div class="aw-stage-meta"><span>'+(m.votes?fmt(m.votes)+' votos':m.status==='En votación'?'Encuesta abierta':'23 dic.')+'</span><button class="aw-detail-hint" data-aw-detail="'+k+'" style="border:0;background:none;padding:0;cursor:pointer;font:inherit;font-weight:650">Ver detalle ›</button></div></article>'};
const column=(cl,label,ks)=>{const semi=cl==='left-s'||cl==='right-s';return '<div class="aw-column '+cl+'"><div class="aw-stage-round-label">'+label+'</div><div class="aw-col-inner">'+ks.map(k=>semi?'<div class="aw-semi-card"><span class="aw-semi-label">madridtotal.mx</span>'+match(k)+'</div>':match(k)).join('')+'</div></div>'};
$('award-bracket').innerHTML='<section class="aw-stage" aria-label="Cuadro eliminatorio de Jugador del Año 2026"><header class="aw-stage-header"><div class="aw-stage-brand">MT | Madrid Total</div><div class="aw-stage-headline"><img class="aw-crest" src="'+ASSETS.crest+'" alt="Escudo del Real Madrid"><small>REAL MADRID</small><h3>JUGADOR<br>DEL AÑO</h3><span class="aw-stage-year">2026</span></div><div class="aw-stage-signature"><img src="'+ASSETS.logo+'" alt="Madrid Total"></div></header><div class="aw-stage-rounds">'+column('left-q','Cuartos de final',['q1','q2'])+column('left-s','Semifinal',['s1'])+'<div class="aw-column aw-stage-center"><div class="aw-stage-round-label">Final</div><div class="aw-col-inner">'+match('f')+'<span class="aw-stage-cup" role="img" aria-label="Trofeo del jugador del año"></span><div class="aw-stage-champ">Ganador por definir</div><span class="aw-watermark">madridtotal.mx</span></div></div>'+column('right-s','Semifinal',['s2'])+column('right-q','Cuartos de final',['q3','q4'])+'</div><div class="aw-stage-foot">Toca cualquier enfrentamiento para consultar su encuesta.</div></section>';
let selected=null, widgetPromise, previousFocus=null;
function loadTweet(m,box){
 if(!m.id)return;
 const status=$('aw-tweet-status');
 if(!widgetPromise){widgetPromise=new Promise((resolve,reject)=>{
  if(window.twttr?.widgets){resolve(window.twttr);return}
  let tag=document.querySelector('script[src="https://platform.twitter.com/widgets.js"]');
  const ready=()=>{if(window.twttr?.ready)window.twttr.ready(resolve);else if(window.twttr?.widgets)resolve(window.twttr);else reject()};
  if(!tag){tag=document.createElement('script');tag.src='https://platform.twitter.com/widgets.js';tag.async=true;tag.addEventListener('load',ready,{once:true});tag.addEventListener('error',reject,{once:true});document.head.append(tag)}
  else if(window.twttr?.ready)window.twttr.ready(resolve);
  else {tag.addEventListener('load',ready,{once:true});tag.addEventListener('error',reject,{once:true})}
  setTimeout(reject,10000)
 }).catch(e=>{widgetPromise=null;throw e})}
 const fail=()=>{if(box.isConnected&&selected===m.key&&status){status.textContent='No se pudo cargar la publicación aquí. Puedes abrir la encuesta original en X.';box.hidden=true}};
 const timer=setTimeout(fail,11000);
 widgetPromise.then(t=>{if(selected!==m.key||!box.isConnected)return;return t.widgets.createTweet(m.id,box,{theme:document.documentElement.dataset.theme==='dark'?'dark':'light',dnt:true,conversation:'none',align:'center',lang:'es',width:420})}).then(el=>{
 clearTimeout(timer);if(!box.isConnected||selected!==m.key)return;if(!el){fail();return}
 box.hidden=false;status.hidden=true;
 }).catch(()=>{clearTimeout(timer);fail()});
}
function show(k){let m=byKey[k];if(!m)return;selected=k;document.querySelectorAll('.aw-stage-match').forEach(a=>{a.dataset.selected=String(a.dataset.phase===k);a.querySelector('.aw-stage-open').setAttribute('aria-expanded',String(a.dataset.phase===k))});
const has=m.votes!==null, est=has?Math.round(m.votes*m.p[0]/100):null, estimates=[est,has?m.votes-est:null], winner=has?(won(m,0)?names[m.a]:names[m.b]):null;
const cards=[m.a,m.b].map((key,i)=>'<div class="aw-vs-card '+(won(m,i)?'winner':'')+'">'+portrait(key)+'<strong>'+(names[key]||'Por definir')+'</strong><span class="aw-bigpct">'+(has?m.p[i]+'%':'—')+'</span><small>'+(has?'≈ '+fmt(estimates[i])+' votos':m.status==='En votación'?'En votación':'Pendiente')+'</small></div>').join('');
const metrics=has?'<div class="aw-result-bar" aria-label="Distribución publicada: '+m.p[0]+'% y '+m.p[1]+'%"><span style="width:'+m.p[0]+'%;'+(!won(m,0)?'background:#787180':'')+'"></span><span style="width:'+m.p[1]+'%;'+(won(m,1)?'background:linear-gradient(90deg,#f195e0,#ef5a88)':'')+'"></span></div><div class="aw-result-summary"><div><strong>'+fmt(m.votes)+'</strong><small>Votos totales</small></div><div><strong>'+Math.abs(m.p[0]-m.p[1])+' pp</strong><small>Margen de victoria</small></div><div><strong>≈ '+fmt(Math.abs(estimates[0]-estimates[1]))+'</strong><small>Votos de diferencia</small></div></div><p class="aw-precise">'+winner+' avanzó a la siguiente ronda. Los votos individuales y su diferencia son estimaciones calculadas con los porcentajes redondeados de X.</p>':'<p class="aw-precise">'+(m.status==='En votación'?'La encuesta sigue abierta. Los resultados se registrarán al finalizar.':'La final está programada para el 23 de diciembre. El segundo finalista aún está por definirse.')+'</p>';
const tweet=m.url?'<div class="aw-tweet-status" id="aw-tweet-status" role="status">Cargando publicación original de X…</div><div class="aw-tweet-embed" id="aw-tweet-embed"></div><a class="pill" target="_blank" rel="noopener noreferrer" href="'+m.url+'">Abrir encuesta en X ↗</a>':'<p>La publicación de la final estará disponible cuando se publique la encuesta.</p>';
const panel=$('award-match-detail');const modal=$('aw-modal');previousFocus=document.activeElement;modal.hidden=false;document.documentElement.classList.add('aw-modal-open');panel.innerHTML='<div class="aw-detail-head"><div><div class="aw-detail-kicker">'+m.round+' · '+m.date+'</div><h2 id="aw-modal-title">'+names[m.a]+' vs '+(names[m.b]||'Por definir')+'</h2><span class="aw-detail-kicker">'+m.status+'</span></div><button class="aw-detail-x" type="button" aria-label="Cerrar información">×</button></div><div class="aw-detail-grid"><div class="aw-result"><div class="aw-versus">'+cards+'</div>'+metrics+'<div class="aw-detail-watermark">madridtotal.mx</div></div><aside class="aw-tweet"><h3>Encuesta original</h3>'+tweet+'</aside></div>';
panel.querySelector('.aw-detail-x').onclick=close; panel.scrollTop=0;panel.querySelector('.aw-detail-x').focus({preventScroll:true}); if(m.id)loadTweet(m,$('aw-tweet-embed'));
}
function close(){if(!selected)return;selected=null;$('aw-modal').hidden=true;$('award-match-detail').innerHTML='';document.documentElement.classList.remove('aw-modal-open');document.querySelectorAll('.aw-stage-match').forEach(a=>{a.dataset.selected='false';a.querySelector('.aw-stage-open').setAttribute('aria-expanded','false')});previousFocus?.focus({preventScroll:true});previousFocus=null}
$('award-bracket').addEventListener('click',e=>{let b=e.target.closest('[data-aw-detail]');if(b)show(b.dataset.awDetail)});
$('aw-modal').addEventListener('click',e=>{if(e.target===$('aw-modal'))close()});
document.querySelector('[data-aw-jump]').addEventListener('click',e=>{e.preventDefault();$('award-edition').scrollIntoView({behavior:'smooth',block:'start'})});
window.addEventListener('hashchange',()=>{if(location.hash!=='#premios')close()});
document.addEventListener('keydown',e=>{if(!selected)return;if(e.key==='Escape'){close();return}if(e.key==='Tab'){let items=[...$('award-match-detail').querySelectorAll('button,a[href],summary,iframe,[tabindex="0"]')].filter(el=>el.getClientRects().length);if(e.shiftKey&&document.activeElement===items[0]){e.preventDefault();items.at(-1)?.focus()}else if(!e.shiftKey&&document.activeElement===items.at(-1)){e.preventDefault();items[0]?.focus()}}});
})();
