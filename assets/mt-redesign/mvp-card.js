(() => {
 'use strict';
 const find = s => document.querySelector(s);
 const dialog=find('#mt-mvp-card'), list=find('#matches');
 if (!dialog || !list || typeof dialog.showModal !== 'function') return;
 const ui={title:find('#mt-mvp-card-title'),canvas:find('#mt-mvp-card-image'),save:find('#mt-mvp-save'),copy:find('#mt-mvp-copy'),source:find('#mt-mvp-source'),status:find('#mt-mvp-status'),fallback:find('#mt-mvp-url')};
 const tabs={oficial:'MVP Oficial',mt:'MVP MT',comunidad:'MVP Comunidad'};
 const byTab={oficial:DATA.matches,mt:DATA.mvpMT,comunidad:DATA.mvpComunidad};
 const keyFor=(tab,c,j)=>[tab,c.toLowerCase(),j].join('-');
 const records=new Map();
 for(const [tab,rows] of Object.entries(byTab)) for(const row of rows) records.set(keyFor(tab,row[0],row[1]),{tab,row});
 const imageCache=new Map();
 const exportSide=3840;
 function loadImage(path) {
   if(!path)return Promise.resolve(null);
   if(!imageCache.has(path))imageCache.set(path,new Promise(resolve=>{
    const i=new Image();
    if(path.startsWith('https://assets.realmadrid.com/')){i.crossOrigin='anonymous';i.referrerPolicy='no-referrer';}
    const settle=value=>{clearTimeout(timer);i.onload=null;i.onerror=null;if(!value)imageCache.delete(path);resolve(value);};
    const timer=setTimeout(()=>settle(null),9000);
    i.onload=()=>settle(i);i.onerror=()=>settle(null);i.src=path;
   }));
   return imageCache.get(path);
 }
 let revision=0,current=null,lastTrigger=null,png=null;
 const fileName = rec => 'MT-MVP-'+keyFor(rec.tab,rec.row[0],rec.row[1])+'.png';
 const canonical = rec => 'https://www.madridtotal.mx/?mvp='+encodeURIComponent(keyFor(rec.tab,rec.row[0],rec.row[1]))+'#mvps';
 function setAddress(key){
   const url=new URL(location.href);
   key?url.searchParams.set('mvp',key):url.searchParams.delete('mvp');
   history.replaceState(history.state,'',url);
 }
 function box(ctx,x,y,w,h,r,fill,stroke){
   ctx.beginPath();ctx.roundRect(x,y,w,h,r);
   if(fill){ctx.fillStyle=fill;ctx.fill();}
   if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=2;ctx.stroke();}
 }
 function put(ctx,s,x,y,size,color='#f6f6fa',align='left',family='system-ui',weight=700,maxWidth){
   ctx.fillStyle=color;ctx.font=weight+' '+size+'px '+family;ctx.textBaseline='top';ctx.textAlign=align;
   if(maxWidth)ctx.fillText(s,x,y,maxWidth);else ctx.fillText(s,x,y);
 }
 function contain(ctx,im,x,y,w,h) {
   if(!im)return;
   const scale=Math.min(w/im.naturalWidth,h/im.naturalHeight);
   const rw=im.naturalWidth*scale,rh=im.naturalHeight*scale;
   ctx.drawImage(im,x+(w-rw)/2,y+(h-rh)/2,rw,rh);
 }
 function portrait(ctx,im,x,y,w,h){
   ctx.save();box(ctx,x,y,w,h,36,'#f4f4f5');ctx.clip();
   if(im){
    const scale=Math.max(w/im.naturalWidth,h/im.naturalHeight);
    const rw=im.naturalWidth*scale,rh=im.naturalHeight*scale;
    ctx.drawImage(im,x+(w-rw)/2,y+(h-rh)*.31,rw,rh);
   }
   ctx.restore();box(ctx,x,y,w,h,36,null,'#f6edda');
 }
 async function draw(rec){
   const {tab,row}=rec,[c,j,r,p,d,poll]=row;
   const number=DATA.ids[p],hdPath=DATA.mvpPortraitsHD?.[number];
   const [hd,brand,opponent,real]=await Promise.all([
     loadImage(hdPath),loadImage(DATA.assets.brand),loadImage(DATA.logos[r]),loadImage(DATA.assets.rmCrest),
     document.fonts?.load('bold 17px MTMontserrat').catch(()=>[])
   ]);
   const player=hd||await loadImage(DATA.portraits[number]||DATA.fronts[number]);
   const canvas=document.createElement('canvas');canvas.width=canvas.height=exportSide;
   const x=canvas.getContext('2d');
   x.scale(exportSide/1080,exportSide/1080);x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';
   const gold='#efd58c',soft='#b9bdc9';
   const g=x.createRadialGradient(760,290,0,650,420,890);g.addColorStop(0,'#29231f');g.addColorStop(1,'#0c0e14');x.fillStyle=g;x.fillRect(0,0,1080,1080);
   if(brand){x.save();box(x,60,49,54,54,12,'#111');x.clip();contain(x,brand,60,49,54,54);x.restore();}
   put(x,'MADRID TOTAL',130,52,27);put(x,'TEMPORADA 2026/27',130,84,14,soft);
   put(x,(d||'').toUpperCase(),1020,65,20,soft,'right');
   portrait(x,player,602,145,418,580);
   if(!player)put(x,'MT',811,377,94,'#737683','center');
   box(x,59,179,254,46,22,'#302a21','#665434');put(x,tabs[tab].toUpperCase(),78,191,20,gold);
   const parts=(DATA.players[p]||'').split(' '),name=parts.shift()||'';
   put(x,name,55,253,99,undefined,'left','system-ui',700,510);
   put(x,parts.join(' '),55,355,99,undefined,'left','system-ui',700,515);
   if(poll && Number.isFinite(poll.percent)){
     put(x,poll.percent+' %',62,525,116,gold);
     put(x,'DE '+poll.votes+' VOTOS EN X',67,659,24,soft);
   }else{
     put(x,'MVP',62,533,104,gold);
     put(x,'DEL PARTIDO',67,654,24,soft);
   }
   box(x,60,785,960,188,36,'#1a1c24','#3d3d46');
   put(x,(c==='Liga'?'LALIGA':'CHAMPIONS LEAGUE')+' · '+(c==='Liga'?'JORNADA ':'FECHA ')+j,90,813,18,gold);
   const venue=DATA.venues[c+'-'+j],score=DATA.scores[c+'-'+j],home=venue==='home';
   const left=home?'Real Madrid':r,right=home?r:'Real Madrid';
   contain(x,home?real:opponent,88,855,63,70);contain(x,home?opponent:real,929,855,63,70);
   put(x,left,170,874,28,undefined,'left','system-ui',700,288);put(x,right,909,874,28,undefined,'right','system-ui',700,288);
   put(x,score&&venue?(home?score:[score[1],score[0]]).join(' – '):'–',540,857,63,undefined,'center');
   put(x,'madridtotal.mx',60,1007,19,soft);
   put(x,tab==='comunidad'?'ELEGIDO POR LA COMUNIDAD':tab==='mt'?'ELECCIÓN DE MADRID TOTAL':'RECONOCIMIENTO OFICIAL',1020,1007,15,soft,'right');
   const wm='MT | Madrid Total',mont='MTMontserrat,system-ui';
   put(x,wm,69,491,17,'rgba(232,235,244,.40)','left',mont);
   box(x,832,676,170,35,17,'rgba(12,15,23,.47)');put(x,wm,917,684,17,'rgba(255,255,255,.86)','center',mont);
   put(x,wm,990,816,17,'rgba(232,235,244,.42)','right',mont);
   return {canvas,portraitOk:!!hd||!hdPath};
 }
 function saveCard(){
   if(!current||!png)return;
   const href=URL.createObjectURL(png);
   const a=document.createElement('a');a.href=href;a.download=fileName(current);document.body.append(a);a.click();a.remove();
   setTimeout(()=>URL.revokeObjectURL(href),1500);
 }

 const post={section:find('#mt-mvp-post'),preview:find('#mt-mvp-post-preview'),text:find('#mt-mvp-post-text'),options:find('#mt-mvp-poll-options'),status:find('#mt-mvp-post-state'),embed:find('#mt-mvp-post-embed')};
 let postTimeout=0;
 const clearPost=()=>{
   clearTimeout(postTimeout);post.section.hidden=true;ui.source.hidden=true;
   ui.source.removeAttribute('href');post.embed.replaceChildren();post.options.replaceChildren();
   post.status.textContent='';post.text.textContent='';
 };
 async function showPost(rec,run){
   clearPost();
   const poll=rec.row[5];if(rec.tab!=='comunidad'||!poll?.url)return;
   let url,id;
   try{
     url=new URL(poll.url);
     if(url.protocol!=='https:'||!['x.com','www.x.com','twitter.com','www.twitter.com'].includes(url.hostname))return;
     id=url.pathname.match(/^\/(?:[A-Za-z0-9_]+|i\/web)\/status\/(\d+)\/?$/)?.[1];if(!id)return;
   }catch{return;}
   post.section.hidden=false;post.preview.hidden=false;ui.source.hidden=false;ui.source.href=url.href;
   post.text.textContent=poll.text||'Encuesta de @madrid_total2 para elegir al MVP.';
   if(Array.isArray(poll.options)){
     const list=document.createElement('ul');
     for(const [name,percent] of poll.options){
       const row=document.createElement('li'),title=document.createElement('span'),value=document.createElement('strong');
       title.textContent=name;value.textContent=percent+' %';row.append(title,value);list.append(row);
     }
     const total=document.createElement('small');total.textContent=poll.votes+' votos · resultados finales';post.options.append(list,total);
   }
   const active=()=>run===revision&&dialog.open;
   const unavailable=()=>{if(active())post.status.textContent='El tuit no se pudo mostrar aquí. Puedes abrirlo directamente en X.';};
   post.status.textContent='Cargando el tuit…';postTimeout=setTimeout(unavailable,7000);
   const mount=document.createElement('div');post.embed.append(mount);
   try{
     await widgetScript('x','https://platform.twitter.com/widgets.js');
     if(!active())return;
     const widget=window.twttr?.widgets;
     if(!widget?.createTweet)throw Error('No se cargó el reproductor de X');
     const rendered=await widget.createTweet(id,mount,{theme:'light',dnt:true,align:'center',lang:'es',conversation:'none'});
     if(!active())return;
     if(!rendered)throw Error('Tuit no disponible');
     const iframe=mount.querySelector('iframe');if(iframe)iframe.title='Encuesta original del MVP en X';
     post.preview.hidden=true;post.status.textContent='';
   }catch{
     if(active()){mount.remove();unavailable();}
   }finally{if(active())clearTimeout(postTimeout);}
 }

 function openCard(key,trigger,updateAddress=true){
   const rec=records.get(key);if(!rec)return;
   current=rec;lastTrigger=trigger;png=null;
   const run=++revision,[c,j,r,p,d,poll]=rec.row;
   ui.status.textContent='Preparando imagen…';ui.fallback.hidden=true;ui.save.disabled=true;ui.canvas.hidden=true;
   ui.title.textContent=tabs[rec.tab]+' · '+DATA.players[p];
   ui.canvas.setAttribute('aria-label',DATA.players[p]+', '+tabs[rec.tab]+' ante '+r+(poll?', '+poll.percent+' % de '+poll.votes+' votos':''));
   if(!dialog.open)dialog.showModal();
   showPost(rec,run);
   if(updateAddress)setAddress(key);
   draw(rec).then(({canvas,portraitOk})=>{
     if(run!==revision)return;
     ui.canvas.getContext('2d').drawImage(canvas,0,0,ui.canvas.width,ui.canvas.height);
     ui.canvas.hidden=false;ui.status.textContent=portraitOk?'':'No cargó el retrato en alta resolución. Cierra y vuelve a abrir la ficha para reintentar.';
     if(!portraitOk)return;
     canvas.toBlob(blob=>{if(run!==revision)return;png=blob;ui.save.disabled=!blob;if(!blob)ui.status.textContent='No se pudo preparar la descarga.';},'image/png');
   }).catch(()=>{if(run===revision)ui.status.textContent='No se pudo preparar la imagen.';});
 }
 ui.save.addEventListener('click',saveCard);
 ui.copy.addEventListener('click',async()=>{
    if(!current)return;const rec=current,url=canonical(rec);
    try{await navigator.clipboard.writeText(url);if(current===rec)ui.status.textContent='Enlace copiado.';}
    catch{if(current!==rec)return;ui.fallback.hidden=false;ui.fallback.value=url;ui.fallback.focus();ui.fallback.select();ui.status.textContent='Copia el enlace de la tarjeta.';}
 });
 dialog.addEventListener('close',()=>{
   ++revision;current=null;png=null;clearPost();
   setAddress(null);if(lastTrigger?.isConnected)lastTrigger.focus({preventScroll:true});lastTrigger=null;
 });
 list.addEventListener('click',e=>{
   const button=e.target.closest('.mt-mvp-open');
   if(button){openCard(button.dataset.mvpCard,button);return;}
   if(e.target.closest('a,button'))return;
   const row=e.target.closest('.game-row');const trigger=row?.querySelector('.mt-mvp-open');
   if(trigger)openCard(trigger.dataset.mvpCard,trigger);
 });
 function openDeepLink(){
    const key=new URL(location.href).searchParams.get('mvp');const rec=records.get(key);
    if(!rec)return;
    if(location.hash!=='#mvps'){
      const u=new URL(location.href);u.hash='mvps';history.replaceState(history.state,'',u);route();
    }
    const filter=find('[data-comp="all"]');if(filter?.getAttribute('aria-pressed')!=='true')filter?.click();
    find('[data-tab="'+rec.tab+'"]')?.click();
    const btn=Array.from(list.querySelectorAll('.mt-mvp-open')).find(e=>e.dataset.mvpCard===key);
    openCard(key,btn,false);
 }
 openDeepLink();
})();
