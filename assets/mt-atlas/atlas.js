(()=>{
const $=s=>document.querySelector(s),base='assets/mt-atlas/';
const teams=[['Sporting CP','2002–2003',5,31,'sporting.png','#25936b'],['Manchester United','2003–2009 · 2021–2022',145,346,'united.png','#d94848'],['Real Madrid','2009–2018',450,438,'rmCrest.webp','#bba066'],['Juventus','2018–2021',101,134,'juventus.png','#888a98'],['Al Nassr','2023–actualidad',145,168,'nassr.png','#c3a634'],['Portugal','2003–2026',146,234,'fpf-transparent.png','#4279ca']];
const competitionFilter=$('#comp-filter');
if(competitionFilter){
 const competitionStyle=document.createElement('style');
 competitionStyle.textContent=`
 @media(max-width:950px){
 #comp-filter.segmented{width:max-content;max-width:100%;flex:0 1 auto}
 #comp-filter.segmented>button{flex:0 1 auto;min-width:max-content;white-space:nowrap;padding-inline:12px}
 #comp-filter.segmented>button img{flex:0 0 auto}
 }
 @media(max-width:420px){
 #comp-filter.segmented{width:100%;gap:2px}
 #comp-filter.segmented>button{flex:1 0 auto;padding-inline:6px;font-size:clamp(10px,2.65vw,12px);gap:4px}
 #comp-filter.segmented>button img{width:19px;height:19px}
 }
 @media(max-width:340px){
 #comp-filter.segmented>button{padding-inline:4px;gap:3px;font-size:10px}
 #comp-filter.segmented>button img{width:17px;height:17px}
 }
 `;
 document.head.append(competitionStyle);
}
const careerRecords=$('.mt-cr-extra-records');
if(careerRecords){
 const award=document.createElement('article');
 award.className='surface mt-greatest';
 award.setAttribute('aria-label','Globe Soccer Awards 2026 · The Greatest');
 const gallery=[
 ['trofeo.webp','Cristiano Ronaldo sostiene el trofeo The Greatest','50% 32%','cover'],
 ['discurso.webp','Cristiano Ronaldo sonriendo durante su discurso','50% 50%','contain'],
 ['retrato.webp','Cristiano Ronaldo con el trofeo, fotografía de Portugal','50% 37%','contain'],
 ['contraluz.webp','Cristiano Ronaldo de perfil con el trofeo','50% 50%','contain'],
 ['saludo.webp','Cristiano Ronaldo saluda al público durante la gala','50% 43%','contain'],
 ['diseno-mt.webp','Diseño de Madrid Total: Mejor jugador de la historia','50% 50%','contain']
 ];
 const photoBase=base+'greatest/';
 const style=document.createElement('style');
 style.textContent=`
 .mt-cr-extra-records article.mt-greatest{grid-column:1/-1;position:relative;display:grid;grid-template-columns:minmax(0,.94fr) minmax(0,1.06fr);grid-template-areas:"copy photo" "thumbs photo";align-items:center;gap:0;padding:0;border:1px solid #b494573d;overflow:hidden;background:radial-gradient(ellipse at 5% 100%,#563d1b66,transparent 55%),linear-gradient(125deg,#13151d,#080a11 70%);color:#f9f4e9;box-shadow:0 14px 38px #0002}
 .mt-greatest-copy{grid-area:copy;min-width:0;padding:32px 28px 14px 32px;align-self:end}
 .mt-greatest-copy .greatest-event{display:block;color:#dfc78d;font-size:11px;font-weight:700;letter-spacing:.15em;text-transform:uppercase;margin:0 0 16px;line-height:1.4}
 .mt-greatest-copy h3{font-size:clamp(41px,5.1vw,78px);line-height:.94;letter-spacing:-.065em;font-weight:750;margin:0 0 12px;color:#f4e3b2}
 .mt-greatest-copy p{color:#f3efe8;font-size:clamp(19px,2.1vw,27px);line-height:1.2;font-weight:650;letter-spacing:-.04em;margin:0 0 15px}
 .mt-greatest-copy .greatest-date{color:#d5d0c6;line-height:1.45;font-size:13px;margin:0 0 14px;display:block}
 .mt-greatest-copy .greatest-links{display:flex;flex-wrap:wrap;gap:9px 15px;align-items:center}
 .mt-greatest-copy .greatest-source{color:#dfc78d;font-size:13px;text-decoration:underline;text-underline-offset:3px}
 .mt-greatest-photo{grid-area:photo;display:block;position:relative;align-self:stretch;min-width:0;min-height:372px;border:0;padding:0;cursor:zoom-in;background:radial-gradient(ellipse at center,#183457,#080b13 75%);overflow:hidden}
 .mt-greatest-photo img{display:block;width:100%;height:100%;position:absolute;inset:0;object-fit:cover;object-position:50% 32%}
 .mt-greatest-photo .greatest-expand{position:absolute;right:12px;bottom:12px;z-index:1;background:#111827b8;border:1px solid #fff3;border-radius:999px;padding:8px 13px;color:#fff;font-size:12px;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}
 .mt-greatest-thumbs{grid-area:thumbs;padding:12px 28px 25px 32px;min-width:0;align-self:start;display:grid;gap:8px}
 .mt-greatest-thumbs .greatest-choices{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:7px}
 .mt-greatest-thumbs .greatest-choice{display:block;width:100%;min-width:0;aspect-ratio:1;border:2px solid transparent;border-radius:12px;background:#ffffff13;padding:2px;cursor:pointer;opacity:.75;transition:opacity .17s,border-color .17s}
 .mt-greatest-thumbs .greatest-choice:hover,.mt-greatest-thumbs .greatest-choice[aria-pressed="true"]{opacity:1;border-color:#e4be70}
 .mt-greatest-thumbs .greatest-choice:focus-visible,.mt-greatest-photo:focus-visible{outline:2px solid #f4d58a;outline-offset:-3px}
 .mt-greatest-thumbs img{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 32%;border-radius:8px}
 .mt-greatest-thumbs .greatest-choice:last-child img{object-fit:contain}
 .mt-greatest-thumbs .greatest-caption{font-size:11px;color:#c7c0b1;line-height:1.4}
 .mt-greatest-viewer{position:fixed;inset:0;margin:auto;width:min(94vw,1100px);height:min(92dvh,960px);max-width:none;max-height:none;box-sizing:border-box;border:1px solid #ffffff2b;border-radius:24px;background:#0b0d14;color:#fff;padding:16px;overflow:hidden;box-shadow:0 24px 100px #0009;font-family:inherit}
 .mt-greatest-viewer[open]{display:grid;grid-template-rows:auto minmax(0,1fr) auto;gap:10px}
 .mt-greatest-viewer::backdrop{background:#05070cdb;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}
 .mt-greatest-viewer .greatest-viewer-top{display:flex;align-items:center;justify-content:space-between;gap:12px}
 .mt-greatest-viewer .greatest-viewer-top strong{font-size:15px;letter-spacing:-.02em;color:#f3e0ad}
 .mt-greatest-viewer button{display:grid;place-items:center;flex-shrink:0;border:1px solid #fff3;background:#ffffff14;color:#fff;border-radius:50%;width:44px;height:44px;cursor:pointer;padding:0;font:inherit;font-size:25px}
 .mt-greatest-viewer button:hover{background:#ffffff28}
 .mt-greatest-viewer button:focus-visible{outline:2px solid #f4d58a;outline-offset:3px}
 .mt-greatest-viewer .greatest-viewer-stage{display:grid;place-items:center;min-height:0;overflow:hidden}
 .mt-greatest-viewer img{display:block;max-width:100%;max-height:100%;width:100%;height:100%;object-fit:contain}
 .mt-greatest-viewer .greatest-viewer-bottom{display:flex;align-items:center;justify-content:space-between;gap:12px}
 .mt-greatest-viewer .greatest-viewer-caption{text-align:center;color:#e1ded5;font-size:13px;line-height:1.4}
 @media(max-width:740px){
 .mt-greatest-viewer{width:calc(100% - 16px);height:calc(100dvh - 24px);border-radius:18px;padding:12px}

 .mt-cr-extra-records article.mt-greatest{grid-template-columns:minmax(0,1fr);grid-template-areas:"copy" "photo" "thumbs";padding:0}
 .mt-greatest-copy{padding:24px 20px 19px}
 .mt-greatest-copy h3{font-size:clamp(44px,11vw,64px)}
 .mt-greatest-copy .greatest-event{margin-bottom:12px}
 .mt-greatest-copy p{font-size:21px;margin:0 0 9px}
 .mt-greatest-copy .greatest-date{margin-bottom:8px}
 /* Keep a definite photo row on narrow screens: the absolutely positioned image
    cannot contribute intrinsic height, and mobile Safari may collapse the button. */
 .mt-cr-extra-records article.mt-greatest{grid-template-rows:auto auto auto}
 .mt-cr-extra-records article.mt-greatest .mt-greatest-photo{display:block;align-self:stretch;justify-self:stretch;width:100%;height:clamp(260px,85vw,460px);min-height:260px;aspect-ratio:auto;-webkit-appearance:none;appearance:none;border-radius:0}
 .mt-greatest-thumbs{padding:13px 17px 17px}
 .mt-greatest-thumbs .greatest-choices{gap:5px}
 .mt-greatest-thumbs .greatest-choice{border-radius:9px}
 .mt-greatest-thumbs img{border-radius:5px}
 }
 @media(prefers-reduced-motion:reduce){.mt-greatest-thumbs .greatest-choice{transition:none}}
 `;
 document.head.append(style);
 award.innerHTML='<div class="mt-greatest-copy"><span class="greatest-event">Globe Soccer Awards · 2026</span><h3>The Greatest</h3><p>Mejor jugador de la historia</p><span class="greatest-date">Premio especial · 28 de diciembre de 2026</span><div class="greatest-links"><a class="greatest-source" href="https://www.globesoccer.com/winners/cristiano-ronaldo-the-greatest-2026/" target="_blank" rel="noopener">Fuente: Globe Soccer</a><a class="greatest-source" href="https://www.instagram.com/p/DhggQnjTT1v/" target="_blank" rel="noopener">Ver publicación en Instagram</a></div></div><button type="button" class="mt-greatest-photo" aria-haspopup="dialog" aria-label="Ampliar fotografía"><img loading="lazy" decoding="async" src="'+photoBase+gallery[0][0]+'" alt="'+gallery[0][1]+'"><span class="greatest-expand">Ampliar foto</span></button><div class="mt-greatest-thumbs"><div class="greatest-choices" aria-label="Galería del premio The Greatest">'+gallery.map(([file,description],i)=>'<button type="button" class="greatest-choice" data-greatest-photo="'+i+'" aria-label="'+description+'" aria-pressed="'+(i===0)+'"><img loading="lazy" decoding="async" src="'+photoBase+file+'" alt=""></button>').join('')+'</div><span class="greatest-caption" aria-live="polite">1 de '+gallery.length+' · '+gallery[0][1]+'</span></div>';
 const mainPhoto=award.querySelector('.mt-greatest-photo'),heroImage=mainPhoto.querySelector('img'),caption=award.querySelector('.greatest-caption');
 let activePhoto=0,previousOverflow='';
 const viewer=document.createElement('dialog');
 viewer.className='mt-greatest-viewer';
 viewer.setAttribute('aria-label','Galería ampliada de The Greatest');
 viewer.innerHTML='<div class="greatest-viewer-top"><strong>The Greatest · 2026</strong><button type="button" data-viewer-close aria-label="Cerrar fotografía" autofocus>×</button></div><div class="greatest-viewer-stage"><img alt=""></div><div class="greatest-viewer-bottom"><button type="button" data-viewer-prev aria-label="Fotografía anterior">‹</button><span class="greatest-viewer-caption" aria-live="polite"></span><button type="button" data-viewer-next aria-label="Fotografía siguiente">›</button></div>';
 document.body.append(viewer);
 const viewerImage=viewer.querySelector('img'),viewerCaption=viewer.querySelector('.greatest-viewer-caption');
 function selectPhoto(i){
  activePhoto=(i+gallery.length)%gallery.length;
  const [file,description,position,fit]=gallery[activePhoto];
  heroImage.src=photoBase+file;heroImage.alt=description;heroImage.style.objectPosition=position;heroImage.style.objectFit=fit;
  award.querySelectorAll('[data-greatest-photo]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.greatestPhoto)===activePhoto)));
  caption.textContent=(activePhoto+1)+' de '+gallery.length+' · '+description;
  if(viewer.open){viewerImage.src=photoBase+file;viewerImage.alt=description;viewerCaption.textContent=caption.textContent;}
 }
 mainPhoto.addEventListener('click',()=>{
  if(viewer.open)return;
  viewer.showModal();previousOverflow=document.documentElement.style.overflow;document.documentElement.style.overflow='hidden';
  selectPhoto(activePhoto);
 });
 award.addEventListener('click',e=>{
  const button=e.target.closest('[data-greatest-photo]');if(button)selectPhoto(Number(button.dataset.greatestPhoto));
 });
 viewer.addEventListener('click',e=>{
  if(e.target.closest('[data-viewer-close]'))viewer.close();
  else if(e.target.closest('[data-viewer-prev]'))selectPhoto(activePhoto-1);
  else if(e.target.closest('[data-viewer-next]'))selectPhoto(activePhoto+1);
  else if(e.target===viewer){const r=viewer.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)viewer.close();}
 });
 viewer.addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();selectPhoto(activePhoto+(e.key==='ArrowLeft'?-1:1));}
 });
 viewer.addEventListener('close',()=>{document.documentElement.style.overflow=previousOverflow;mainPhoto.focus({preventScroll:true});});
 const honours=document.createElement('article');
 honours.className='surface';
 honours.style.cssText='grid-column:1/-1;display:flex;flex-direction:column;gap:7px';
 honours.innerHTML='<b style="font-size:18px">Palmarés individual de carrera</b><small style="font-size:14px;line-height:1.6">5 Balones de Oro · 5 reconocimientos FIFA al mejor jugador del mundo (2008, 2013, 2014, 2016 y 2017) · B.O.A.T. 2026 (mejor Balón de Oro de la historia) · 4 Botas de Oro Europeas · 7 veces máximo goleador de la Champions · máximo goleador de liga en Inglaterra, España, Italia y Arabia Saudí · récords de goles y partidos con Portugal.</small>';
 careerRecords.append(honours,award);
 const archive=document.createElement('article');
 archive.className='surface';
 archive.style.cssText='grid-column:1/-1;display:flex;flex-direction:column;gap:12px';
 const groups=[["Premios internacionales",[["B.O.A.T. · Ballon d’Or of All Time","28 de octubre de 2026 · France Football: el Balón de Oro de 2008 fue elegido el mejor de la historia por votación de los aficionados."],["Onze d’Or","2008 y 2016/17"],["World Soccer Player of the Year","2008, 2013, 2014, 2016 y 2017"],["Globe Soccer · Best Player of the Year","2011, 2014, 2016, 2017, 2018 y 2019"],["Globe Soccer · Player of the Century","2001–2020 · entregado en 2020"],["UEFA · Premio especial al máximo goleador histórico de la Champions League","2024 · entregado por el presidente de la UEFA, por sus 140 goles"],["Globe Soccer · Máximo goleador de todos los tiempos ×2","2021 y 2024"],["MARCA Leyenda","2019 · Reconocimiento a su trayectoria"],["Liga Portugal · O Melhor de Sempre","2025 · Distinción honorífica al mejor de siempre"],["The Guardian · Mejor futbolista del mundo ×2","2014 y 2016"]]],["Equipos ideales",[["FIFA FIFPRO World 11","15 apariciones consecutivas: 2007–2021"],["UEFA Team of the Year","15 apariciones: 2004 y 2007–2020"],["Ballon d’Or Dream Team","2020"],["UEFA Champions League Squad of the Season","Varias ediciones"],["IFFHS World Team of the Year ×5","2017, 2018, 2019, 2020 y 2021"],["IFFHS · Once ideal europeo de la década","2011–2020"],["IFFHS · Once ideal histórico de Europa","Reconocimiento de carrera"]]],["Reconocimientos de goleador · IFFHS",[["Máximo goleador mundial ×5","2011 (60), 2013 (69), 2014 (61), 2015 (57) y 2023 (54)"],["Máximo goleador internacional ×5","2013, 2014, 2016, 2017 y 2019 · Club en torneos internacionales y selección"],["Máximo goleador de primeras divisiones ×3","2013/14, 2014/15 y 2020"],["Más lideratos anuales de goleo en la década","4 lideratos en el periodo 2011–2020"],["Máximo goleador mundial del siglo XXI","Clasificación IFFHS al 1 de enero de 2021"],["Máximo goleador internacional del siglo XXI","Clasificación IFFHS al 1 de enero de 2021"],["Máximo goleador de ligas nacionales del siglo XXI","Clasificación IFFHS al 1 de enero de 2021"]]]];
 const links=[["France Football · B.O.A.T.","https://ballondor.com/es/news/posts/boat-cristiano-ronaldo-2008-elegido-como-el-ballon-dor-de-todos-los-tiempos"],["Globe Soccer","https://www.globesoccer.com/history/edition-2020/"],["UEFA · Premio especial 2024","https://www.uefa.com/uefachampionsleague/news/0290-1bba8222dbee-c67bbff473ca-1000--cristiano-ronaldo-honoured-as-uefa-champions-league-all-/"],["FIFPRO · Historial del World 11","https://www.fifpro.org/en/articles/2023/10/history-mens-world-11"],["UEFA · Récords","https://www.uefa.com/uefanationsleague/news/0253-0d820b46805f-b78ccae2c451-1000--cristiano-ronaldo-all-time-leading-scorer-in-men-s-interna/"],["Globe Soccer · Goleador histórico 2021","https://www.globesoccer.com/history/edition-2021/"],["Globe Soccer · Goleador histórico 2024","https://www.globesoccer.com/history/edition-2024/"],["IFFHS · Goleadores 2011–2020","https://portal.iffhs.com/posts/914"],["IFFHS · Goleadores del siglo XXI","https://portal.iffhs.com/posts/969"],["Liga Portugal · O Melhor de Sempre","https://www.ligaportugal.pt/noticias/25330/cristiano-ronaldo-o-melhor-de-sempre"],["Historial de premios individuales","https://en.wikipedia.org/wiki/List_of_career_achievements_by_Cristiano_Ronaldo"]];
 archive.innerHTML='<h3 style="font-size:21px;letter-spacing:-.04em;margin:0">Reconocimientos de carrera</h3><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:18px">'+groups.map(([title,rows])=>'<section style="min-width:0"><h4 style="margin:0 0 6px;font-size:15px;color:var(--muted)">'+title+'</h4><ul style="list-style:none;margin:0;padding:0">'+rows.map(([name,note])=>'<li style="padding:10px 0;border-bottom:1px solid color-mix(in srgb,currentColor 12%,transparent);display:grid;gap:4px"><b style="font-size:14px;line-height:1.4;overflow-wrap:anywhere">'+name+'</b><small style="font-size:13px;line-height:1.5">'+note+'</small></li>').join('')+'</ul></section>').join('')+'</div><div style="display:flex;flex-wrap:wrap;gap:8px 14px;font-size:12px">'+links.map(([name,url])=>'<a href="'+url+'" target="_blank" rel="noopener">'+name+'</a>').join('')+'</div>';
 careerRecords.append(archive);
}
const desktop=matchMedia('(min-width:1001px)'),summary=$('.mt-cr-split article:nth-child(2)'),detail=document.createElement('article');
detail.className='surface mt-cr-inline';detail.hidden=true;detail.id='mt-cr-inline';detail.setAttribute('aria-live','polite');summary.after(detail);
let selectedTeam=-1;
const order=[2,5,1,4,3,0],totalGoals=teams.reduce((n,t)=>n+t[2],0);
const colors=['#21aeb0','#df5159','#9771dc','#9197aa','#e5ac31','#23895a'];
const percent=i=>(100*teams[i][2]/totalGoals).toFixed(1)+'%';
const pt=(a,r)=>[120+r*Math.sin(a),120-r*Math.cos(a)].join(' ');
let angle=0;
const slices=order.map(i=>{
 const a=angle,b=angle+=Math.PI*2*teams[i][2]/totalGoals;
 const d='M'+pt(a,110)+' A110 110 0 0 1 '+pt(b,110)+' L'+pt(b,81)+' A81 81 0 0 0 '+pt(a,81)+' Z';
 return '<path data-share="'+i+'" d="'+d+'" fill="'+colors[i]+'" stroke="var(--paper)" stroke-width="1.4"/>';
});
summary.classList.add('career-share');
summary.innerHTML='<h3>Goles de carrera</h3><div class="career-ring"><svg viewBox="0 0 240 240" aria-hidden="true">'+slices.join('')+'</svg><div class="career-center"></div></div><div class="career-key">'+order.map(i=>'<button type="button" data-share="'+i+'" style="--key:'+colors[i]+'"><i></i><img alt="" src="'+base+teams[i][4]+'"><span>'+teams[i][0]+'</span><span>'+teams[i][2]+'</span><b>'+percent(i)+'</b></button>').join('')+'</div>';
const center=summary.querySelector('.career-center');
function highlight(i){
 center.innerHTML=i==null?'<strong>'+totalGoals+'</strong><small>Goles en total</small>':'<small>'+teams[i][0]+'</small><strong>'+percent(i)+'</strong><small>'+teams[i][2]+' goles</small>';
 summary.classList.toggle('exploring',i!=null);
 summary.querySelectorAll('[data-share]').forEach(el=>el.classList.toggle('chosen',el.dataset.share===i));
}
highlight(null);
for(const el of summary.querySelectorAll('[data-share]')){
 const i=el.dataset.share;
 el.addEventListener('pointerenter',()=>highlight(i));
 el.addEventListener('pointerleave',()=>highlight(null));
 el.addEventListener('focus',()=>highlight(i));
 el.addEventListener('blur',()=>highlight(null));
 el.addEventListener('click',()=>{
  highlight(null);
  openClub(+i,summary.querySelector('button[data-share="'+i+'"]'));
  if(desktop.matches)detail.querySelector('.cr-return').focus({preventScroll:true});
 });
}

function markSelection(){
 document.querySelectorAll('[data-cr-team]').forEach(b=>{
  b.classList.toggle('is-selected',desktop.matches&&Number(b.dataset.crTeam)===selectedTeam);
  if(desktop.matches){b.removeAttribute('aria-haspopup');b.setAttribute('aria-controls',detail.id);b.setAttribute('aria-pressed',String(b.classList.contains('is-selected')))}
  else{b.removeAttribute('aria-pressed');b.removeAttribute('aria-controls');b.setAttribute('aria-haspopup','dialog')}
 })
}
function resetDetail(){selectedTeam=-1;detail.hidden=true;detail.replaceChildren();summary.hidden=false;$('.mt-cr-board').style.alignSelf='';markSelection()}
detail.onclick=e=>{if(e.target.closest('.cr-return')){const i=selectedTeam;resetDetail();document.querySelector('[data-cr-team="'+i+'"]')?.focus({preventScroll:true})}};
function renderTeams(metric='goals'){let idx=metric==='goals'?2:3,max=Math.max(...teams.map(t=>t[idx]));
$('#mt-cr-clubs').innerHTML=teams.map((t,i)=>'<button type="button" data-cr-team="'+i+'" class="mt-cr-team" aria-haspopup="dialog"><span class="mt-portrait"><img class="mt-portrait-pic" src="'+base+clubDetails[i][0]+'" alt=""><img class="mt-portrait-badge" loading="lazy" src="'+base+t[4]+'" alt="" onerror="this.style.visibility=\'hidden\'"></span><div><b>'+t[0]+'</b><small>'+t[1]+'</small><div class="mt-cr-team-bar"><i style="width:'+t[idx]/max*100+'%;background:'+t[5]+'"></i></div></div><span class="mt-cr-team-value">'+t[idx]+'</span><span class="mt-cr-chevron" aria-hidden="true">›</span></button>').join('');markSelection()}
$('#mt-cr-filter').onclick=e=>{let b=e.target.closest('[data-cr-metric]');if(b){$('#mt-cr-filter').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));renderTeams(b.dataset.crMetric)}};
document.addEventListener('click',e=>{let b=e.target.closest('[data-mt-match]');if(b){let i=Number(b.dataset.mtMatch);window.mtOpenGalleryMatch(i)}});
const clubDetails=[
['cr-sporting.webp','El inicio de todo.',1,[['Supercopa de Portugal',1]],'3','25','Liga portuguesa','Primer gol oficial: 7 de octubre de 2002.',''],
['cr-united.webp','De promesa a Balón de Oro.',10,[['Premier League',3],['FA Cup',1],['Copa de la Liga',2],['Community Shield',2],['Champions League',1],['Mundial de Clubes',1]],'103','236','Premier League','Balón de Oro 2008 · Bota de Oro 2007/08 · Premio Puskás 2009 (gol de larga distancia contra el Porto).',''],
['cr-madrid.webp','El máximo goleador del Madrid.',16,[['LaLiga',2],['Copa del Rey',2],['Supercopa de España',2],['Champions League',4],['Supercopa de Europa',3],['Mundial de Clubes',3]],'311','292','LaLiga','4 Balones de Oro · 3 Botas de Oro · 17 goles en una edición de Champions.',''],
['cr-juventus.webp','Centenario en Italia.',5,[['Serie A',2],['Coppa Italia',1],['Supercopa italiana',2]],'81','98','Serie A','Capocannoniere de Serie A 2020/21.',''],
['cr-nassr.webp','La última frontera.',3,[['Copa de Campeones Árabe',1],['Liga saudí',1],['Supercopa saudí',1]],'115','122','Liga saudí','35 goles en la liga 2023/24.',''],
['cr-portugal.jpg','Una historia de récords.',3,[['Eurocopa',1],['UEFA Nations League',2]],'14','30','Eurocopa','11 goles en 27 partidos de Mundial · 6 ediciones marcando · Máximo goleador de la Nations League 2025 (Liga A).','']
];
const clubHonours=[
  {
    "awards": [
      [
        "Promesa del fútbol portugués",
        "Sin premios individuales mayores en su breve etapa profesional."
      ]
    ],
    "records": [
      [
        "Primeros goles oficiales",
        "7 de octubre de 2002."
      ],
      [
        "Supertaça Cândido de Oliveira 2002",
        "Único título colectivo de su etapa; suplente no utilizado."
      ]
    ]
  },
  {
    "awards": [
      [
        "Balón de Oro",
        "2008 · Elegido B.O.A.T. en 2026 por France Football"
      ],
      [
        "FIFA World Player of the Year",
        "2008"
      ],
      [
        "Bota de Oro de la Premier League",
        "2007/08 · 31 goles"
      ],
      [
        "Bota de Oro Europea",
        "2007/08"
      ],
      [
        "Premio Puskás",
        "2009 · Disparo de larga distancia contra el Porto"
      ],
      [
        "PFA Players’ Player of the Year",
        "2006/07 y 2007/08"
      ],
      [
        "Sir Matt Busby Player of the Year",
        "2003/04, 2006/07, 2007/08 y 2021/22"
      ],
      [
        "Máximo goleador de la Champions League",
        "2007/08"
      ],
      [
        "UEFA Club Footballer of the Year",
        "2007/08"
      ],
      [
        "UEFA Club Forward of the Year",
        "2007/08"
      ],
      [
        "Trofeo Bravo",
        "2004"
      ],
      [
        "FIFPRO World Player of the Year",
        "2007/08 · entregado en 2008"
      ],
      [
        "FIFPRO Young Player Fan Award",
        "2004/05 y 2005/06 · elegido por los aficionados"
      ],
      [
        "PFA Young Player of the Year",
        "2006/07"
      ],
      [
        "FWA Footballer of the Year",
        "2006/07 y 2007/08"
      ],
      [
        "Premier League Player of the Season",
        "2006/07 y 2007/08"
      ],
      [
        "PFA Fans’ Player of the Year ×2",
        "2006/07 y 2007/08"
      ]
    ],
    "records": [
      [
        "Récord del Manchester United en una temporada de Premier League",
        "31 goles en 2007/08."
      ],
      [
        "Figura de la era Ferguson",
        "Uno de sus jugadores más determinantes."
      ]
    ],
    "sources": [
      [
        "Manchester United",
        "https://www.manutd.com/en/news/cristiano-ronaldo-wins-man-utd-sir-matt-busby-player-of-the-year-award-2021-22-06-june-2022"
      ],
      [
        "FIFA · Premio Puskás",
        "https://inside.fifa.com/es/news/una-decada-de-los-mejores-goles-3024206"
      ],
      [
        "UEFA · FIFPRO 2008",
        "https://www.uefa.com/uefachampionsleague/news/01d2-0e7033fdbaca-daae14be815e-1000%E2%80%93ronaldo-voted-fifpro-world-player-of-the-year/"
      ],
      [
        "UEFA · FIFPRO 2005",
        "https://www.uefa.com/uefachampionsleague/news/01ad-0e6cfbcad300-5178c4820aab-1000--ronaldinho-collects-players-prize/"
      ],
      [
        "UEFA · FIFPRO 2006",
        "https://www.uefa.com/uefachampionsleague/news/0250-0c50f26aa01e-3270f0ad847c-1000--ronaldinho-tops-world-players-poll/"
      ]
    ]
  },
  {
    "awards": [
      [
        "Balón de Oro ×4",
        "FIFA Ballon d’Or: 2013 y 2014 · Ballon d’Or: 2016 y 2017"
      ],
      [
        "The Best FIFA Men’s Player ×2",
        "2016 y 2017"
      ],
      [
        "Trofeo Pichichi ×3",
        "2010/11 (40 goles), 2013/14 (31) y 2014/15 (48)"
      ],
      [
        "Bota de Oro Europea ×3",
        "2010/11, 2013/14 y 2014/15"
      ],
      [
        "Máximo goleador de la Champions League",
        "2012/13, 2013/14, 2014/15, 2015/16, 2016/17 y 2017/18 · 7 veces en toda su carrera"
      ],
      [
        "UEFA Men’s Player of the Year",
        "2013/14, 2015/16 y 2016/17"
      ],
      [
        "Balón de Oro del Mundial de Clubes",
        "2016"
      ],
      [
        "Mejor jugador de LaLiga",
        "2013/14"
      ],
      [
        "Trofeo Alfredo Di Stéfano",
        "2011/12, 2012/13, 2013/14 y 2015/16"
      ],
      [
        "Mejor delantero de la Champions League · UEFA ×2",
        "2016/17 y 2017/18 · Además del reconocimiento de 2007/08 con el United"
      ],
      [
        "Mejor gol de la Champions League · Observadores UEFA ×2",
        "2014/15 (Liverpool) y 2017/18 (Juventus)"
      ],
      [
        "Mejor gol de la temporada · UEFA.com",
        "2017/18 · Chilena contra la Juventus"
      ],
      [
        "Champions Nº 1 · MARCA y La Gazzetta dello Sport",
        "2015/16 · Elegido por los lectores de ambos medios"
      ],
      [
        "MVP de LaLiga",
        "2012/13"
      ],
      [
        "Mejor delantero y mejor gol de LaLiga",
        "2013/14 · Dos distinciones en los premios de la liga"
      ],
      [
        "Mejor jugador de LaLiga elegido por aficionados · Facebook Football Awards",
        "2016"
      ]
    ],
    "records": [
      [
        "Máximo goleador histórico del Real Madrid",
        "450 goles."
      ],
      [
        "Máximo goleador histórico de la Champions League",
        "140 goles."
      ],
      [
        "Récord de goles en una edición de Champions",
        "17 goles en 2013/14."
      ],
      [
        "Temporadas de 50+ goles",
        "En múltiples campañas con el Madrid."
      ]
    ],
    "sources": [
      [
        "UEFA · Récords de Cristiano",
        "https://www.uefa.com/uefanationsleague/news/0253-0d820b46805f-b78ccae2c451-1000--cristiano-ronaldo-all-time-leading-scorer-in-men-s-interna/"
      ],
      [
        "MARCA · Champions Nº 1",
        "https://info.elmundo.es/noticia.aspx?id=4025"
      ]
    ]
  },
  {
    "awards": [
      [
        "Capocannoniere de la Serie A",
        "2020/21 · 29 goles"
      ],
      [
        "MVP de la Serie A",
        "2018/19"
      ],
      [
        "Mejor jugador de la Serie A · Gran Galà del Calcio (AIC)",
        "2018/19 y 2019/20"
      ],
      [
        "MVP de la Juventus",
        "2019/20 y 2020/21"
      ],
      [
        "Mejor delantero de la Serie A",
        "2020/21"
      ],
      [
        "Jugador del Mes",
        "Varios premios de la Serie A y de la Juventus"
      ],
      [
        "Golden Foot",
        "2020"
      ],
      [
        "Mejor gol de la Champions League · Observadores UEFA",
        "2018/19 · Volea contra el Manchester United"
      ],
      [
        "Mejor gol de la Champions League · Votación UEFA.com",
        "2019/20 · Gol contra el Lyon"
      ]
    ],
    "records": [
      [
        "Más de 100 goles con Juventus",
        "Primer jugador del club en alcanzar 100 goles en sus primeras tres temporadas."
      ],
      [
        "Protagonista de títulos",
        "Clave en los títulos de liga y copa."
      ]
    ],
    "sources": [
      [
        "Juventus · MVP 2019/20",
        "https://www.juventus.com/en/news/articles/mvp-of-the-year-cristiano-wins"
      ],
      [
        "Juventus · MVP 2020/21",
        "https://www.juventus.com/en/news/articles/cuadra-named-may-s-mvp-cristiano-mvp-of-the-season"
      ],
      [
        "Lega Serie A · Premios 2020/21",
        "https://img.legaseriea.it/vimages/16fdc2e35eddea51/cs_82_-_mvp_stagione_20-21.pdf"
      ],
      [
        "UEFA · Informe técnico de Champions 2018/19",
        "https://www.uefa.com/MultimediaFiles/Download/Publications/uefaorg/General/02/61/96/22/2619622_DOWNLOAD.pdf"
      ]
    ]
  },
  {
    "awards": [
      [
        "Máximo goleador de la Saudi Pro League ×2",
        "2023/24 (35 goles) y 2024/25 (25)"
      ],
      [
        "Mejor jugador de Oriente Medio · Globe Soccer Awards",
        "2023, 2024 y 2025"
      ],
      [
        "Máximo goleador de la Arab Club Champions Cup",
        "2023"
      ],
      [
        "Fans’ Player of the Season de la Saudi Pro League",
        "2024/25"
      ],
      [
        "Gol de la temporada · Saudi Pro League",
        "2024/25"
      ],
      [
        "Jugador del Mes",
        "Varios premios"
      ],
      [
        "The Greatest · Globe Soccer Awards",
        "2026 · Mejor jugador de la historia"
      ]
    ],
    "records": [
      [
        "Récord de goles en una temporada de liga saudí",
        "35 goles en 2023/24."
      ],
      [
        "Más de 100 goles con Al Nassr",
        "Uno de los grandes goleadores de la liga saudí en poco tiempo."
      ]
    ],
    "sources": [
      [
        "Saudi Pro League · Fans’ Choice Awards",
        "https://www.spl.com.sa/en/news/ronaldo-and-al-ittihad-win-big-in-fans-choice-awards"
      ],
      [
        "Globe Soccer · The Greatest",
        "https://www.globesoccer.com/winners/cristiano-ronaldo-the-greatest-2026/"
      ]
    ]
  },
  {
    "awards": [
      [
        "Bota de Oro de la Eurocopa",
        "2020 · 5 goles"
      ],
      [
        "Máximo goleador de la UEFA Nations League",
        "2019 (fase final, 3 goles) y 2025 (Liga A, 8 goles)"
      ],
      [
        "Equipo del torneo de la Eurocopa",
        "2004, 2012 y 2016"
      ],
      [
        "All-Time XI de la Eurocopa",
        "Once histórico"
      ],
      [
        "The Best FIFA Special Award",
        "2021 · entregado en enero de 2022 por el récord histórico de goles con selecciones masculinas"
      ],
      [
        "Mejor jugador portugués · FPF / Quinas de Ouro",
        "Reconocimiento de la FPF en varias ediciones de los Quinas de Ouro."
      ],
      [
        "Mejor deportista portugués en el extranjero · CNID ×10",
        "2007, 2008, 2009, 2011, 2012, 2013, 2015, 2016, 2017 y 2018 (compartido con Bernardo Silva)"
      ],
      [
        "Globos de Ouro de Portugal ×11",
        "Mejor futbolista: 2007, 2008 y 2009 · Mejor deportista: 2011, 2012 y 2014–2019"
      ],
      [
        "Quinas de Ouro · Mejor jugador portugués de la historia",
        "2015 · Elegido jugador del centenario de la FPF"
      ],
      [
        "Quinas de Platina · FPF",
        "2024 · Distinción por superar 200 partidos con Portugal"
      ],
      [
        "Mejor gol de la fase final de la UEFA Nations League",
        "2019 · Contra Suiza"
      ]
    ],
    "records": [
      [
        "Máximo goleador histórico del fútbol masculino internacional",
        "146 goles."
      ],
      [
        "Jugador con más partidos internacionales masculinos de la historia",
        "234 partidos."
      ],
      [
        "Máximo goleador histórico de la Eurocopa",
        "14 goles."
      ],
      [
        "Único futbolista masculino en marcar en 6 Mundiales",
        "2006, 2010, 2014, 2018, 2022 y 2026 · 11 goles en 27 partidos."
      ],
      [
        "Más hat-tricks internacionales",
        "10."
      ],
      [
        "Más goles en clasificatorios de Mundiales y Eurocopas",
        "Récord en ambas competiciones."
      ],
      [
        "Capitán con más partidos de Portugal",
        "Referente histórico de la selección."
      ]
    ],
    "sources": [
      [
        "UEFA · Nations League",
        "https://es.uefa.com/uefanationsleague/news/0291-1bd3209e1216-df79d4613b48-1000--maximo-goleador-alipay-de-la-nations-league-2024-25-vikt/"
      ],
      [
        "UEFA · Equipo del torneo",
        "https://www.uefa.com/uefaeuro/history/news/0253-0d7e2e625399-3637c1584e8e-1000--uefa-euro-2016-team-of-the-tournament-revealed/"
      ],
      [
        "FIFA · Premio especial",
        "https://publications.fifa.com/en/annual-report-2021/2021-at-a-glance/the-best-fifa-football-awards/"
      ],
      [
        "FPF / Sindicato de Jugadores · Quinas de Ouro",
        "https://sjogadores.pt/?id=9310&op=OP_SHOW_DETAIL&pt=news"
      ],
      [
        "CNID · Trofeo 2018",
        "https://cnid.pt/2019/04/02/cristiano-ronaldo-e-bernardo-silva-ja-tem-o-trofeu-cnid-2018/"
      ],
      [
        "FPF · Resultados Quinas de Ouro 2015",
        "https://www.fpf.pt/Portals/0/Documentos/Noticias/Institucional/Centenario/Quinas_de_Ouro_resultados.pdf"
      ],
      [
        "RTP · Quinas de Platina",
        "https://www.rtp.pt/noticias/futebol-nacional/embaixador-de-excelencia-cristiano-ronaldo-distinguido-com-quinas-de-platina_d1614202"
      ],
      [
        "UEFA · Nations League 2019",
        "https://editorial.uefa.com/resources/0264-10fc2d3cc741-d1c88a85252d-1000/uefa_nations_league_finals_pk_2021.pdf"
      ]
    ]
  }
];
function honoursFor(i){
 const h=clubHonours[i];
 const section=(title,rows)=>'<section style="min-width:0"><h3 style="font-size:18px;margin:0 0 10px;letter-spacing:-.035em">'+title+'</h3><ul style="list-style:none;padding:0;margin:0;display:grid;gap:0">'+rows.map(([name,note])=>'<li style="padding:10px 0;border-bottom:1px solid color-mix(in srgb,currentColor 12%,transparent);display:grid;gap:3px"><b style="font-size:14px;line-height:1.35;overflow-wrap:anywhere">'+name+'</b><small style="line-height:1.5;color:var(--muted);font-size:13px;overflow-wrap:anywhere">'+note+'</small></li>').join('')+'</ul></section>';
 return '<div class="mt-cr-honours" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:20px;margin-top:22px;padding-top:18px;border-top:1px solid color-mix(in srgb,currentColor 12%,transparent)">'+section('Premios individuales',h.awards)+section('Récords y trayectoria',h.records)+'</div>'+(h.sources?'<div class="mt-cr-detail-note" style="display:flex;flex-wrap:wrap;gap:8px 14px;margin-top:12px">'+h.sources.map(([name,url])=>'<a href="'+url+'" target="_blank" rel="noopener">'+name+'</a>').join('')+'</div>':'');
}
renderTeams();const cd=$('#mt-cr-club-dialog');let clubTrigger=null;
function openClub(i,trigger){
 const t=teams[i],d=clubDetails[i];clubTrigger=trigger;
 const html='<div class="mt-cr-detail-hero" style="--team:'+t[5]+'"><img class="mt-cr-detail-photo" src="'+base+d[0]+'" alt="Cristiano Ronaldo con '+t[0]+'"><div class="mt-cr-detail-hero-copy"><img class="mt-cr-detail-crest" src="'+base+t[4]+'" alt=""><small>'+t[1]+'</small><h2 id="mt-cr-detail-title">'+t[0]+'</h2><p>'+d[1]+'</p></div></div><div class="mt-cr-detail-content"><div class="mt-cr-detail-kpis"><div><strong>'+t[2]+'</strong><small>Goles</small></div><div><strong>'+t[3]+'</strong><small>Partidos</small></div><div><strong>'+(t[2]/t[3]).toFixed(2)+'</strong><small>Goles / partido</small></div><div><strong>'+d[2]+'</strong><small>Títulos colectivos</small></div></div><section class="mt-cr-detail-share"><div><b>Porcentaje de los 992 goles</b><strong>'+(t[2]/992*100).toFixed(1)+'%</strong></div><div class="mt-cr-team-bar"><i style="width:'+t[2]/992*100+'%;background:'+t[5]+'"></i></div></section><div class="mt-cr-detail-columns"><section><h3>Palmarés</h3><div class="mt-cr-trophy-list">'+d[3].map(([n,k])=>'<div><span>🏆 '+n+'</span><b>× '+k+'</b></div>').join('')+'</div></section><section><h3>'+d[6]+'</h3><div class="mt-cr-league-kpi"><b>'+d[4]+'</b><span>goles en '+d[5]+' partidos</span></div><h3>Huella histórica</h3><p>'+d[7]+'</p></section></div>'+honoursFor(i)+'<p class="mt-cr-detail-note">Datos del mismo corte del contador. Palmarés colectivo: incluye títulos del equipo durante su etapa, incluso si no disputó la final. <a href="https://www.sportingnews.com/in/football/news/cristiano-ronaldo-1000-goal-cr7-career-soccer-history-record/fc9619a155e93e866a5871ee" target="_blank" rel="noopener">Estadísticas</a> · <a href="https://bolavip.com/en/amp/soccer/cristiano-ronaldos-career-titles-compared-with-lionel-messi-after-al-nassrs-2026-saudi-super-cup-win" target="_blank" rel="noopener">Palmarés</a>'+(d[8]?' · <a href="'+d[8]+'" target="_blank" rel="noopener">Fotografía</a>':'')+'</p></div>';
 if(desktop.matches){
  selectedTeam=i;summary.hidden=true;detail.hidden=false;$('.mt-cr-board').style.alignSelf='start';
  detail.innerHTML='<button type="button" class="cr-return">Ver total</button>'+html.replace('id="mt-cr-detail-title"','id="cr-inline-title"');
  markSelection();return
 }
 $('#mt-cr-club-detail').innerHTML=html;cd.showModal();cd.scrollTop=0;
}
$('#mt-cr-clubs').addEventListener('click',e=>{let b=e.target.closest('[data-cr-team]');if(b)openClub(Number(b.dataset.crTeam),b)});
cd.querySelector('.mt-cr-detail-close').onclick=()=>cd.close();cd.addEventListener('click',e=>{if(e.target===cd)cd.close()});cd.addEventListener('close',()=>{clubTrigger?.focus({preventScroll:true});clubTrigger=null});
desktop.addEventListener('change',()=>{if(cd.open)cd.close();resetDetail()});
window.addEventListener('hashchange',()=>{if(location.hash!=='#cristiano'){if(cd.open)cd.close();resetDetail()}});
const game=DATA.experiences,places=[['Houston','Estados Unidos',-95.41,29.685,'Houston'],['CDMX','México',-99.192,19.332,'Universitario'],['Philadelphia','Estados Unidos',-75.1675,39.9008,'Lincoln Financial Field'],['Madrid','España',-3.688,40.453,'Bernabéu']].map(([city,country,x,y,key])=>({city,country,x,y,games:game.filter(g=>g.venue.includes(key))})).filter(p=>p.games.length);
$('#mt-world-stats').textContent=new Set(places.map(p=>p.country)).size+' países · '+places.length+' estadios · '+game.length+' partidos · '+game.flatMap(g=>g.photos).length+' fotos';
const map=$('#mt-atlas-map'),canvas=map.querySelector('canvas'),ctx=canvas.getContext('2d');
let scale=1,cx=-50,cy=32,active=0,w,h,drag;
const date=g=>new Date(g.date+'T12:00').toLocaleDateString('es-MX',{day:'numeric',month:'short',year:'numeric'});
const pic=g=>g.photos[0].startsWith('asset:')?DATA.assets[g.photos[0].slice(6)]:g.photos[0];
places.forEach((p,i)=>{let b=document.createElement('button');b.className='mt-atlas-pin';b.innerHTML='<img loading="lazy" src="'+pic(p.games[0])+'" alt="">'+p.city;b.onclick=()=>select(i);$('#mt-atlas-pins').append(b);p.pin=b;let t=document.createElement('button');t.textContent=p.city;t.onclick=()=>select(i);$('#mt-atlas-city').append(t);p.tab=t});
function select(i){active=i;const p=places[i];places.forEach((q,j)=>{q.pin.classList.toggle('selected',j===i);q.tab.setAttribute('aria-pressed',i===j)});$('#mt-atlas-details').innerHTML='<h3>'+p.games[0].venue.split(' · ')[0]+'</h3><small style="color:var(--muted)">'+p.country+' · '+p.games.length+(p.games.length===1?' partido':' partidos')+'</small>'+p.games.map(g=>'<button type="button" class="mt-atlas-item" data-mt-match="'+game.indexOf(g)+'"><img loading="lazy" src="'+pic(g)+'" alt=""><span><small>'+date(g)+'</small><b>'+g.home+' vs. '+g.away+'</b><small>'+g.photos.length+' '+(g.photos.length===1?'foto':'fotos')+'</small></span><strong>'+g.score+'</strong></button>').join('');draw()}
function reset(){scale=1;cx=-50;cy=32;draw()}
function draw(){w=map.clientWidth;h=map.clientHeight;if(!w||!h)return;let d=Math.min(devicePixelRatio,2);if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)}ctx.setTransform(d,0,0,d,0,0);const s=w/139*scale,X=x=>w/2+(x-cx)*s,Y=y=>h*.53-(y-cy)*s*1.19;
let gradient=ctx.createRadialGradient(w*.5,h*.5,0,w*.5,h*.5,w*.85);gradient.addColorStop(0,'#24445d');gradient.addColorStop(1,'#0d1e30');ctx.fillStyle=gradient;ctx.fillRect(0,0,w,h);
ctx.strokeStyle='#ffffff0d';ctx.lineWidth=.65;ctx.beginPath();for(let j=-180;j<=180;j+=15){ctx.moveTo(X(j),0);ctx.lineTo(X(j),h);ctx.moveTo(0,Y(j));ctx.lineTo(w,Y(j))}ctx.stroke();
ctx.strokeStyle='#95b6c744';for(let [id,poly] of land){ctx.beginPath();for(let [x,y] of poly)ctx.lineTo(X(x),Y(y));ctx.closePath();ctx.fillStyle=['MEX','ESP','USA'].includes(id)?'#486e90':'#30475a';ctx.fill();ctx.stroke()}
ctx.fillStyle='#c2d6e393';ctx.font='italic 13px Georgia';ctx.textAlign='center';ctx.fillText('Atlántico',X(-43),Y(20));
places.forEach((p,i)=>{let x=X(p.x),y=Y(p.y);let dx=0,dy=-9;if(p.city==='CDMX')dy=w<450?53:66;if(p.city==='Houston')dx=w<450?-8:0;if(p.city==='Philadelphia'){dx=w<450?18:6;dy=-14}let px=x+dx,py=y+dy;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(px,py+(dy>0?-10:0));ctx.strokeStyle='#d7edffb0';ctx.stroke();ctx.beginPath();ctx.arc(x,y,4.5,0,7);ctx.fillStyle=i===active?'#9edbff':'#d7e8ff';ctx.fill();p.pin.style.left=px+'px';p.pin.style.top=py+'px';p.pin.style.visibility=x<0||x>w||y<0||y>h?'hidden':'visible'});
}
map.querySelectorAll('[data-zoom]').forEach(b=>b.onclick=()=>{scale=Math.min(7,Math.max(1,scale*Number(b.dataset.zoom)));if(scale===1)reset();else draw()});$('#mt-atlas-reset').onclick=reset;
map.onpointerdown=e=>{if(e.target!==canvas)return;drag=[e.clientX,e.clientY,cx,cy];map.setPointerCapture(e.pointerId)};map.onpointermove=e=>{if(!drag)return;cx=Math.max(-168,Math.min(168,drag[2]-(e.clientX-drag[0])*139/w/scale));cy=Math.max(-60,Math.min(78,drag[3]+(e.clientY-drag[1])*139/w/scale/1.19));draw()};map.onlostpointercapture=map.onpointercancel=map.onpointerup=()=>drag=null;
new ResizeObserver(draw).observe(map);select(0);window.addEventListener('hashchange',()=>requestAnimationFrame(draw));
})();
