(()=>{
const ASSETS={"tchouameni":"assets/mt-redesign/premios/79c5a54b26dbf559.webp","guler":"assets/mt-redesign/premios/5463428cb77718ac.webp","bellingham":"assets/mt-redesign/premios/0aaf11d0feb2ecfd.webp","huijsen":"assets/mt-redesign/premios/edbadc305d248e57.webp","mbappe":"assets/mt-redesign/premios/dc61aacc121a5fcc.webp","vini":"assets/mt-redesign/premios/77e3589a9968a7f4.webp","courtois":"assets/mt-redesign/premios/9975ef954678c2d3.webp","valverde":"assets/mt-redesign/premios/e6257127f3e6905c.webp","crest":"assets/mt-redesign/premios/76df568f81ab34a5.webp","logo":"assets/mt-redesign/premios/4b151e316ddb5934.webp","brand":"assets/mt-redesign/premios/ceda0c2d2eed64fa.webp"}; const CROPS={"bellingham":[110.0,-10.0,-36.5],"courtois":[162.54,-34.524,0.0],"guler":[111.751,-5.65,-5.65],"huijsen":[119.127,-8.727,-4.364],"mbappe":[106.557,-3.279,0.0],"tchouameni":[103.046,-1.325,-3.311],"valverde":[103.333,-1.515,-4.545],"vini":[133.784,-16.892,0.0]};
const $=id=>document.getElementById(id), fmt=n=>n.toLocaleString('es-MX'), names={mbappe:'Kylian Mbappé',huijsen:'Dean Huijsen',valverde:'Fede Valverde',guler:'Arda Güler',bellingham:'Jude Bellingham',vini:'Vinicius Jr',tchouameni:'Aurélien Tchouaméni',courtois:'Thibaut Courtois'};
const dates=['16','17','18','19','21','22','24'];
const ids=['2133242714720530879','2133602062428705132','2133968260026826967','2134336636427419875','2135051367706161181','2135423100078489735','2136144048591458746'];
const data=[
 ['q1','Cuartos de final · 1','mbappe','huijsen',88,12,1260],
 ['q2','Cuartos de final · 2','valverde','guler',27,73,915],
 ['q3','Cuartos de final · 3','bellingham','vini',84,16,686],
 ['q4','Cuartos de final · 4','tchouameni','courtois',3,97,722],
 ['s1','Semifinal · 1','mbappe','guler',29,71,1203],
 ['s2','Semifinal · 2','bellingham','courtois',56,44,701],
 ['f','Final','guler','bellingham',72,28,2211]
].map((a,i)=>({key:a[0],round:a[1],a:a[2],b:a[3],p:[a[4],a[5]],votes:a[6],date:dates[i]+' de diciembre de 2026',id:ids[i],url:ids[i]?'https://x.com/madrid_total2/status/'+ids[i]:null,status:a[6]!==null?'Finalizada':ids[i]?'En votación':'Pendiente'}));
const byKey=Object.fromEntries(data.map(m=>[m.key,m]));
const portrait=(key)=>key?'<span class="aw-stage-face" role="img" aria-label="'+names[key]+'"><img class="aw-original-portrait" alt="" src="'+ASSETS[key]+'" style="--crop-w:'+CROPS[key][0]+'%;--crop-x:'+CROPS[key][1]+'%;--crop-y:'+CROPS[key][2]+'%"></span>':'<span class="aw-stage-face" aria-label="Por definir">?</span>';
const won=(m,i)=>m.votes!==null&&m.p[i]>m.p[1-i];
const champion=(m,i)=>m.key==='f'&&won(m,i);
const championBadge='<span class="aw-champion-badge"><span aria-hidden="true">🏆</span> Campeón</span>';
const person=(m,key,i)=>'<div class="aw-stage-player '+(won(m,i)?'winner':m.votes?'eliminated':'')+(champion(m,i)?' is-champion':'')+'">'+portrait(key)+'<div class="aw-stage-person">'+(champion(m,i)?championBadge:'')+'<strong>'+(names[key]||'Por definir')+'</strong><em>'+(m.p[i]===null?'—':m.p[i]+'%'+(won(m,i)?' ✓':''))+'</em></div></div>';
const match=k=>{let m=byKey[k];return '<article class="aw-stage-match" data-phase="'+k+'"><div class="aw-stage-state '+(m.status==='En votación'?'live':'')+'">'+m.status+'</div><button type="button" class="aw-stage-open" data-aw-detail="'+k+'" aria-label="Ver encuesta: '+(names[m.a]||'Por definir')+' contra '+(names[m.b]||'Por definir')+'" aria-expanded="false" aria-controls="award-match-detail">'+person(m,m.a,0)+person(m,m.b,1)+'</button><div class="aw-stage-meta"><span>'+(m.votes?fmt(m.votes)+' votos':m.status==='En votación'?'Encuesta abierta':dates[data.indexOf(m)]+' dic.')+'</span><button class="aw-detail-hint" data-aw-detail="'+k+'" style="border:0;background:none;padding:0;cursor:pointer;font:inherit;font-weight:650">Ver detalle ›</button></div></article>'};
const column=(cl,label,ks)=>{const semi=cl==='left-s'||cl==='right-s';return '<div class="aw-column '+cl+'"><div class="aw-stage-round-label">'+label+'</div><div class="aw-col-inner">'+ks.map(k=>semi?'<div class="aw-semi-card"><span class="aw-semi-label">madridtotal.mx</span>'+match(k)+'</div>':match(k)).join('')+'</div></div>'};
$('award-bracket').innerHTML='<section class="aw-stage" aria-label="Cuadro eliminatorio de Jugador del Año 2026"><header class="aw-stage-header"><div class="aw-stage-brand">MT | Madrid Total</div><div class="aw-stage-headline"><img class="aw-crest" src="'+ASSETS.crest+'" alt="Escudo del Real Madrid"><small>REAL MADRID</small><h3>JUGADOR<br>DEL AÑO</h3><span class="aw-stage-year">2026</span></div><div class="aw-stage-signature"><img src="'+ASSETS.logo+'" alt="Madrid Total"></div></header><div class="aw-stage-rounds">'+column('left-q','Cuartos de final',['q1','q2'])+column('left-s','Semifinal',['s1'])+'<div class="aw-column aw-stage-center"><div class="aw-stage-round-label">Final</div><div class="aw-col-inner">'+match('f')+'<span class="aw-stage-cup" role="img" aria-label="Trofeo del jugador del año"></span><div class="aw-stage-champ"><span aria-hidden="true">🏆</span> Arda Güler · Campeón</div><span class="aw-watermark">madridtotal.mx</span></div></div>'+column('right-s','Semifinal',['s2'])+column('right-q','Cuartos de final',['q3','q4'])+'</div><div class="aw-stage-foot">Toca cualquier enfrentamiento para consultar su encuesta.</div></section>';
// Compact representation uses the same tournament data, photos and detail dialog.
const compactFinal=()=>{const m=byKey.f;const finalist=(key,i)=>'<div class="aw-compact-finalist'+(champion(m,i)?' is-champion':'')+'">'+(champion(m,i)?championBadge:'')+portrait(key)+'<strong>'+(names[key]||'Por definir')+'</strong>'+(m.p[i]===null?'':'<span class="aw-final-score">'+m.p[i]+'%'+(won(m,i)?' ✓':'')+'</span>')+'</div>';return '<button type="button" class="aw-compact-final" data-aw-detail="f" aria-haspopup="dialog" aria-controls="award-match-detail"><span class="aw-compact-final-top"><strong>Gran final</strong><span>'+m.status+'</span></span><span class="aw-compact-duel">'+finalist(m.a,0)+'<span class="aw-compact-vs">VS</span>'+finalist(m.b,1)+'</span><span class="aw-compact-final-foot">'+(m.votes!==null?fmt(m.votes)+' votos · ':'')+'Ver detalle</span></button>'};
const compactMatch=k=>{const m=byKey[k];const player=(key,i)=>'<span class="aw-compact-line '+(won(m,i)?'is-winner':'')+'">'+portrait(key)+'<strong>'+(names[key]||'Por definir')+'</strong><em>'+(m.p[i]===null?'—':m.p[i]+'%'+(won(m,i)?' ✓':''))+'</em></span>';return '<button type="button" class="aw-compact-match" data-aw-detail="'+k+'" aria-haspopup="dialog" aria-controls="award-match-detail"><span class="aw-compact-match-head"><span>'+m.round+'</span><span>'+m.status+'</span></span>'+player(m.a,0)+player(m.b,1)+'<span class="aw-compact-match-foot"><span>'+(m.votes!==null?fmt(m.votes)+' votos':'Pendiente')+'</span><span>Ver detalle</span></span></button>'};
const compact=document.createElement('div');compact.className='aw-compact';
compact.innerHTML='<header class="aw-compact-head"><img class="aw-compact-crest" src="'+ASSETS.crest+'" alt="Real Madrid"><div class="aw-compact-title"><h3>Jugador del Año</h3><span class="aw-compact-year">2026</span></div><img class="aw-compact-logo" src="'+ASSETS.logo+'" alt="Madrid Total"></header><div class="aw-round-selector segmented" role="tablist" aria-label="Rondas del torneo"><button type="button" id="aw-tab-f" class="active" role="tab" aria-selected="true" aria-controls="aw-panel-f" data-aw-round="f">Final</button><button type="button" id="aw-tab-s" role="tab" aria-selected="false" aria-controls="aw-panel-s" data-aw-round="s" tabindex="-1">Semifinales</button><button type="button" id="aw-tab-q" role="tab" aria-selected="false" aria-controls="aw-panel-q" data-aw-round="q" tabindex="-1">Cuartos</button></div><div id="aw-panel-f" role="tabpanel" aria-labelledby="aw-tab-f" class="aw-round-panel">'+compactFinal()+'<p class="aw-compact-caption">'+(byKey.f.votes===null?(byKey.f.status==='En votación'?'La votación de la final ya está abierta en X.':'El ganador se decidirá en la encuesta de X.'):'Arda Güler, Jugador del Año 2026 elegido por la comunidad de X.')+'</p><button type="button" class="aw-compact-next" data-aw-round="s">Ver camino a la final</button></div><div id="aw-panel-s" role="tabpanel" aria-labelledby="aw-tab-s" class="aw-round-panel" hidden><div class="aw-compact-results">'+['s1','s2'].map(compactMatch).join('')+'</div></div><div id="aw-panel-q" role="tabpanel" aria-labelledby="aw-tab-q" class="aw-round-panel" hidden><div class="aw-compact-results">'+['q1','q2','q3','q4'].map(compactMatch).join('')+'</div></div>';
$('award-bracket').querySelector('.aw-stage').prepend(compact);
const tabs=[...compact.querySelectorAll('[role=tab]')];
function selectRound(round,focus=false){for(const tab of tabs){const on=tab.dataset.awRound===round;tab.setAttribute('aria-selected',String(on));tab.classList.toggle('active',on);tab.tabIndex=on?0:-1;$(tab.getAttribute('aria-controls')).hidden=!on;if(on&&focus)tab.focus({preventScroll:true})}}
compact.addEventListener('click',e=>{const b=e.target.closest('[data-aw-round]');if(b)selectRound(b.dataset.awRound,b.classList.contains('aw-compact-next'))});
compact.querySelector('[role=tablist]').addEventListener('keydown',e=>{let n=tabs.indexOf(document.activeElement);if(n<0)return;let i=e.key==='ArrowRight'?(n+1)%tabs.length:e.key==='ArrowLeft'?(n+tabs.length-1)%tabs.length:e.key==='Home'?0:e.key==='End'?tabs.length-1:-1;if(i>=0){e.preventDefault();selectRound(tabs[i].dataset.awRound,true)}});
const bracket=$('award-bracket');
function updateCompact(){const mode=document.querySelector('.mt-preview-layout')?.value;const simulation=document.documentElement.classList.contains('mt-app-mode')&&['iphone','duo-side'].includes(mode);const w=bracket.clientWidth;if(w)bracket.classList.toggle('aw-narrow',w<=760||simulation)}
if(window.ResizeObserver)new ResizeObserver(updateCompact).observe(bracket);
window.addEventListener('resize',updateCompact,{passive:true});window.addEventListener('hashchange',()=>requestAnimationFrame(updateCompact));
document.addEventListener('change',e=>{if(e.target.matches('.mt-preview-layout'))requestAnimationFrame(updateCompact)});
document.addEventListener('click',e=>{if(e.target.closest('.mt-app-preview-switch'))requestAnimationFrame(updateCompact)});
requestAnimationFrame(updateCompact);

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
const cards=[m.a,m.b].map((key,i)=>'<div class="aw-vs-card '+(won(m,i)?'winner':'')+(champion(m,i)?' is-champion':'')+'">'+(champion(m,i)?championBadge:'')+portrait(key)+'<strong>'+(names[key]||'Por definir')+'</strong><span class="aw-bigpct">'+(has?m.p[i]+'%':'—')+'</span><small>'+(has?'≈ '+fmt(estimates[i])+' votos':m.status==='En votación'?'En votación':'Pendiente')+'</small></div>').join('');
const metrics=has?'<div class="aw-result-bar" aria-label="Distribución publicada: '+m.p[0]+'% y '+m.p[1]+'%"><span style="width:'+m.p[0]+'%;'+(!won(m,0)?'background:#787180':'')+'"></span><span style="width:'+m.p[1]+'%;'+(won(m,1)?'background:linear-gradient(90deg,#f195e0,#ef5a88)':'')+'"></span></div><div class="aw-result-summary"><div><strong>'+fmt(m.votes)+'</strong><small>Votos totales</small></div><div><strong>'+Math.abs(m.p[0]-m.p[1])+' pp</strong><small>Margen de victoria</small></div><div><strong>≈ '+fmt(Math.abs(estimates[0]-estimates[1]))+'</strong><small>Votos de diferencia</small></div></div><p class="aw-precise">'+winner+(m.key==='f'?' ganó el premio Jugador del Año 2026.':' avanzó a la siguiente ronda.')+' Los votos individuales y su diferencia son estimaciones calculadas con los porcentajes redondeados de X.</p>':'<p class="aw-precise">'+(m.status==='En votación'?'La encuesta sigue abierta. Los resultados se registrarán al finalizar.':'La final enfrenta a Arda Güler y Jude Bellingham. Los resultados se registrarán al finalizar la encuesta.')+'</p>';
const tweet=m.url?'<div class="aw-tweet-status" id="aw-tweet-status" role="status">Cargando publicación original de X…</div><div class="aw-tweet-embed" id="aw-tweet-embed"></div><a class="pill" target="_blank" rel="noopener noreferrer" href="'+m.url+'">'+(m.status==='En votación'?'Votar en X ↗':'Abrir encuesta en X ↗')+'</a>':'<p>La publicación de la final estará disponible cuando se publique la encuesta.</p>';
const panel=$('award-match-detail');const modal=$('aw-modal');previousFocus=document.activeElement;modal.hidden=false;document.documentElement.classList.add('aw-modal-open');panel.innerHTML='<div class="aw-detail-head"><div><div class="aw-detail-kicker">'+m.round+' · '+m.date+'</div><h2 id="aw-modal-title">'+names[m.a]+' vs '+(names[m.b]||'Por definir')+'</h2><span class="aw-detail-kicker">'+m.status+'</span></div><button class="aw-detail-x" type="button" aria-label="Cerrar información">×</button></div><div class="aw-detail-grid"><div class="aw-result"><div class="aw-versus">'+cards+'</div>'+metrics+'<div class="aw-detail-watermark">madridtotal.mx</div></div><aside class="aw-tweet"><h3>Encuesta original</h3>'+tweet+'</aside></div>';
panel.querySelector('.aw-detail-x').onclick=close; panel.scrollTop=0;panel.querySelector('.aw-detail-x').focus({preventScroll:true}); if(m.id)loadTweet(m,$('aw-tweet-embed'));
}
function close(){if(!selected)return;selected=null;$('aw-modal').hidden=true;$('award-match-detail').innerHTML='';if(fullModal.hidden)document.documentElement.classList.remove('aw-modal-open');document.querySelectorAll('.aw-stage-match').forEach(a=>{a.dataset.selected='false';a.querySelector('.aw-stage-open').setAttribute('aria-expanded','false')});previousFocus?.focus({preventScroll:true});previousFocus=null}
// Open the real, current full bracket in a separate interactive, zoomable overview.
const fullTrigger=document.createElement('button');
fullTrigger.type='button';fullTrigger.className='aw-full-trigger';fullTrigger.setAttribute('aria-haspopup','dialog');fullTrigger.setAttribute('aria-controls','aw-full-modal');
fullTrigger.innerHTML='<span class="aw-full-icon" aria-hidden="true">▦</span> Bracket completo';
compact.append(fullTrigger);
const fullModal=document.createElement('div');fullModal.id='aw-full-modal';fullModal.hidden=true;
fullModal.innerHTML='<section class="aw-full-dialog" role="dialog" aria-modal="true" aria-labelledby="aw-full-title"><header class="aw-full-head"><div><h2 id="aw-full-title">Bracket completo</h2><p>Jugador del Año · 2026</p></div><button type="button" class="aw-full-close" aria-label="Cerrar bracket">×</button></header><div class="aw-full-tools"><button type="button" data-aw-fit>Ver todo</button><div class="aw-full-zoom-group"><button type="button" data-aw-minus aria-label="Alejar">−</button><span class="aw-full-scale" aria-live="polite"></span><button type="button" data-aw-plus aria-label="Acercar">+</button></div></div><div class="aw-full-scroll" tabindex="0" aria-label="Cuadro eliminatorio desplazable"><div class="aw-full-fit"></div></div><p class="aw-full-tip">Toca un enfrentamiento para ver su encuesta. Amplía y desliza para recorrer el cuadro.</p></section>';
$('aw-modal').before(fullModal);
const fullScroll=fullModal.querySelector('.aw-full-scroll'),fullFit=fullModal.querySelector('.aw-full-fit'),fullClose=fullModal.querySelector('.aw-full-close'),fullMinus=fullModal.querySelector('[data-aw-minus]'),fullPlus=fullModal.querySelector('[data-aw-plus]');
let fullBoard=null,fullZoom=1,fullAuto=true,fullPreviousFocus=null;
function fitScale(){return Math.min(1,Math.max(.15,(fullScroll.clientWidth-2)/1040))}
function renderFull(zoom,center=false){
 if(!fullBoard||fullModal.hidden)return;
 const old=fullZoom||1,oldWidth=fullFit.clientWidth;const x=(fullScroll.scrollLeft+fullScroll.clientWidth/2)/old,y=(fullScroll.scrollTop+fullScroll.clientHeight/2)/old;
 fullZoom=Math.max(fitScale(),Math.min(1.4,zoom));fullBoard.style.transform='scale('+fullZoom+')';fullFit.style.width=Math.ceil(1040*fullZoom)+'px';fullFit.style.height=Math.ceil(fullBoard.offsetHeight*fullZoom)+'px';
 fullModal.querySelector('.aw-full-scale').textContent=Math.round(fullZoom*100)+'%';fullMinus.disabled=fullZoom<=fitScale()+.005;fullPlus.disabled=fullZoom>=1.395;
 if(center&&oldWidth){fullScroll.scrollLeft=Math.max(0,x*fullZoom-fullScroll.clientWidth/2);fullScroll.scrollTop=Math.max(0,y*fullZoom-fullScroll.clientHeight/2)}
}
function openFull(){
 if(!fullModal.hidden)return;
 fullPreviousFocus=document.activeElement;fullBoard=document.createElement('section');fullBoard.className='aw-stage aw-full-board';fullBoard.setAttribute('aria-label','Cuadro eliminatorio completo');
 // Clone only the actual round cards and footer, no duplicate compact controls or IDs.
 fullBoard.append(bracket.querySelector('.aw-stage-rounds').cloneNode(true),bracket.querySelector('.aw-stage-foot').cloneNode(true));
 fullFit.replaceChildren(fullBoard);fullModal.hidden=false;document.documentElement.classList.add('aw-modal-open');fullAuto=true;fullZoom=1;renderFull(fitScale());fullScroll.scrollTo(0,0);fullClose.focus({preventScroll:true});requestAnimationFrame(()=>renderFull(fitScale()));
}
function closeFull(){
 if(fullModal.hidden)return;if(selected)close();
 fullModal.hidden=true;fullFit.replaceChildren();fullBoard=null;document.documentElement.classList.remove('aw-modal-open');fullPreviousFocus?.focus({preventScroll:true});fullPreviousFocus=null;
}
fullTrigger.addEventListener('click',openFull);fullClose.addEventListener('click',closeFull);
fullModal.querySelector('[data-aw-fit]').addEventListener('click',()=>{fullAuto=true;renderFull(fitScale());fullScroll.scrollTo(0,0)});
fullPlus.addEventListener('click',()=>{fullAuto=false;renderFull(fullZoom*1.3,true)});
fullMinus.addEventListener('click',()=>{fullAuto=false;renderFull(fullZoom/1.3,true)});
fullModal.addEventListener('click',e=>{if(e.target===fullModal){closeFull();return}const b=e.target.closest('[data-aw-detail]');if(b)show(b.dataset.awDetail)});
window.addEventListener('resize',()=>{if(!fullModal.hidden)requestAnimationFrame(()=>renderFull(fullAuto?fitScale():fullZoom))},{passive:true});
document.addEventListener('keydown',e=>{
 if(fullModal.hidden||selected)return;
 if(e.key==='Escape'){e.preventDefault();closeFull();return}
 if(e.key==='Tab'){const items=[...fullModal.querySelectorAll('button:not(:disabled),[tabindex="0"]')].filter(el=>el.getClientRects().length);if(e.shiftKey&&document.activeElement===items[0]){e.preventDefault();items.at(-1)?.focus()}else if(!e.shiftKey&&document.activeElement===items.at(-1)){e.preventDefault();items[0]?.focus()}}
});

$('award-bracket').addEventListener('click',e=>{let b=e.target.closest('[data-aw-detail]');if(b)show(b.dataset.awDetail)});
$('aw-modal').addEventListener('click',e=>{if(e.target===$('aw-modal'))close()});
document.querySelector('[data-aw-jump]').addEventListener('click',e=>{e.preventDefault();if(bracket.classList.contains('aw-narrow'))selectRound('f');(bracket.classList.contains('aw-narrow')?bracket:$('award-edition')).scrollIntoView({behavior:'smooth',block:'start'})});
window.addEventListener('hashchange',()=>{if(location.hash!=='#premios'){close();closeFull()}});
document.addEventListener('keydown',e=>{if(!selected)return;if(e.key==='Escape'){close();return}if(e.key==='Tab'){let items=[...$('award-match-detail').querySelectorAll('button,a[href],summary,iframe,[tabindex="0"]')].filter(el=>el.getClientRects().length);if(e.shiftKey&&document.activeElement===items[0]){e.preventDefault();items.at(-1)?.focus()}else if(!e.shiftKey&&document.activeElement===items.at(-1)){e.preventDefault();items[0]?.focus()}}});
})();
