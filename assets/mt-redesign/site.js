
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const photo=(p,kind='face')=>`<img class="${kind}" src="${(kind==='face'?DATA.fronts:DATA.portraits)[DATA.ids[p]]}" alt="">`;
const emblem=k=>DATA.logos[k]?`<img src="${DATA.logos[k]}" alt="">`: '';
$$('[data-img]').forEach(e=>e.src=DATA.assets[e.dataset.img]);$$('[data-logo]').forEach(e=>e.src=DATA.logos[e.dataset.logo]);
const social=[
 ['X','x','𝕏','153k','https://x.com/madrid_total2?s=21'],
 ['Facebook','facebook','f','143k','https://www.facebook.com/share/1ZugyrfZaS/?mibextid=wwXIfr'],
 ['Instagram','instagram','◎','128k','https://www.instagram.com/madrid_total2/'],
 ['TikTok','tiktok','♪','70.5k','https://www.tiktok.com/@madrid_total2?_r=1&_t=ZS-94hI3UkbtAK'],
 ['YouTube','youtube','▶','33.6k','https://www.youtube.com/@madridtotal']
];
const socialIcons={"x": "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmIiByb2xlPSJpbWciIHZpZXdCb3g9IjAgMCAyNCAyNCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48dGl0bGU+WDwvdGl0bGU+PHBhdGggZD0iTTE0LjIzNCAxMC4xNjIgMjIuOTc3IDBoLTIuMDcybC03LjU5MSA4LjgyNEw3LjI1MSAwSC4yNThsOS4xNjggMTMuMzQzTC4yNTggMjRIMi4zM2w4LjAxNi05LjMxOEwxNi43NDkgMjRoNi45OTN6bS0yLjgzNyAzLjI5OS0uOTI5LTEuMzI5TDMuMDc2IDEuNTZoMy4xODJsNS45NjUgOC41MzIuOTI5IDEuMzI5IDcuNzU0IDExLjA5aC0zLjE4MnoiLz48L3N2Zz4=", "facebook": "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmIiByb2xlPSJpbWciIHZpZXdCb3g9IjAgMCAyNCAyNCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48dGl0bGU+RmFjZWJvb2s8L3RpdGxlPjxwYXRoIGQ9Ik05LjEwMSAyMy42OTF2LTcuOThINi42Mjd2LTMuNjY3aDIuNDc0di0xLjU4YzAtNC4wODUgMS44NDgtNS45NzggNS44NTgtNS45NzguNDAxIDAgLjk1NS4wNDIgMS40NjguMTAzYTguNjggOC42OCAwIDAgMSAxLjE0MS4xOTV2My4zMjVhOC42MjMgOC42MjMgMCAwIDAtLjY1My0uMDM2IDI2LjgwNSAyNi44MDUgMCAwIDAtLjczMy0uMDA5Yy0uNzA3IDAtMS4yNTkuMDk2LTEuNjc1LjMwOWExLjY4NiAxLjY4NiAwIDAgMC0uNjc5LjYyMmMtLjI1OC40Mi0uMzc0Ljk5NS0uMzc0IDEuNzUydjEuMjk3aDMuOTE5bC0uMzg2IDIuMTAzLS4yODcgMS41NjRoLTMuMjQ2djguMjQ1QzE5LjM5NiAyMy4yMzggMjQgMTguMTc5IDI0IDEyLjA0NGMwLTYuNjI3LTUuMzczLTEyLTEyLTEycy0xMiA1LjM3My0xMiAxMmMwIDUuNjI4IDMuODc0IDEwLjM1IDkuMTAxIDExLjY0N1oiLz48L3N2Zz4=", "instagram": "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmIiByb2xlPSJpbWciIHZpZXdCb3g9IjAgMCAyNCAyNCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48dGl0bGU+SW5zdGFncmFtPC90aXRsZT48cGF0aCBkPSJNNy4wMzAxLjA4NGMtMS4yNzY4LjA2MDItMi4xNDg3LjI2NC0yLjkxMS41NjM0LS43ODg4LjMwNzUtMS40NTc1LjcyLTIuMTIyOCAxLjM4NzctLjY2NTIuNjY3Ny0xLjA3NSAxLjMzNjgtMS4zODAyIDIuMTI3LS4yOTU0Ljc2MzgtLjQ5NTYgMS42MzY1LS41NTIgMi45MTQtLjA1NjQgMS4yNzc1LS4wNjg5IDEuNjg4Mi0uMDYyNiA0Ljk0Ny4wMDYyIDMuMjU4Ni4wMjA2IDMuNjY3MS4wODI1IDQuOTQ3My4wNjEgMS4yNzY1LjI2NCAyLjE0ODIuNTYzNSAyLjkxMDcuMzA4Ljc4ODkuNzIgMS40NTczIDEuMzg4IDIuMTIyOC42Njc5LjY2NTUgMS4zMzY1IDEuMDc0MyAyLjEyODUgMS4zOC43NjMyLjI5NSAxLjYzNjEuNDk2MSAyLjkxMzQuNTUyIDEuMjc3My4wNTYgMS42ODg0LjA2OSA0Ljk0NjIuMDYyNyAzLjI1NzgtLjAwNjIgMy42NjgtLjAyMDcgNC45NDc4LS4wODE0IDEuMjgtLjA2MDcgMi4xNDctLjI2NTIgMi45MDk4LS41NjMzLjc4ODktLjMwODYgMS40NTc4LS43MiAyLjEyMjgtMS4zODgxLjY2NS0uNjY4MiAxLjA3NDUtMS4zMzc4IDEuMzc5NS0yLjEyODQuMjk1Ny0uNzYzMi40OTY2LTEuNjM2LjU1Mi0yLjkxMjQuMDU2LTEuMjgwOS4wNjkyLTEuNjg5OC4wNjMtNC45NDgtLjAwNjMtMy4yNTgzLS4wMjEtMy42NjY4LS4wODE3LTQuOTQ2NS0uMDYwNy0xLjI3OTctLjI2NC0yLjE0ODctLjU2MzMtMi45MTE3LS4zMDg0LS43ODg5LS43Mi0xLjQ1NjgtMS4zODc2LTIuMTIyOEMyMS4yOTgyIDEuMzMgMjAuNjI4LjkyMDggMTkuODM3OC42MTY1IDE5LjA3NC4zMjEgMTguMjAxNy4xMTk3IDE2LjkyNDQuMDY0NSAxNS42NDcxLjAwOTMgMTUuMjM2LS4wMDUgMTEuOTc3LjAwMTQgOC43MTguMDA3NiA4LjMxLjAyMTUgNy4wMzAxLjA4MzltLjE0MDIgMjEuNjkzMmMtMS4xNy0uMDUwOS0xLjgwNTMtLjI0NTMtMi4yMjg3LS40MDgtLjU2MDYtLjIxNi0uOTYtLjQ3NzEtMS4zODE5LS44OTUtLjQyMi0uNDE3OC0uNjgxMS0uODE4Ni0uOS0xLjM3OC0uMTY0NC0uNDIzNC0uMzYyNC0xLjA1OC0uNDE3MS0yLjIyOC0uMDU5NS0xLjI2NDUtLjA3Mi0xLjY0NDItLjA3OS00Ljg0OC0uMDA3LTMuMjAzNy4wMDUzLTMuNTgzLjA2MDctNC44NDguMDUtMS4xNjkuMjQ1Ni0xLjgwNS40MDgtMi4yMjgyLjIxNi0uNTYxMy40NzYyLS45Ni44OTUtMS4zODE2LjQxODgtLjQyMTcuODE4NC0uNjgxNCAxLjM3ODMtLjkwMDMuNDIzLS4xNjUxIDEuMDU3NS0uMzYxNCAyLjIyNy0uNDE3MSAxLjI2NTUtLjA2IDEuNjQ0Ny0uMDcyIDQuODQ4LS4wNzkgMy4yMDMzLS4wMDcgMy41ODM1LjAwNSA0Ljg0OTUuMDYwOCAxLjE2OS4wNTA4IDEuODA1My4yNDQ1IDIuMjI4LjQwOC41NjA4LjIxNi45Ni40NzU0IDEuMzgxNi44OTUuNDIxNy40MTk0LjY4MTYuODE3Ni45MDA1IDEuMzc4Ny4xNjUzLjQyMTcuMzYxNyAxLjA1Ni40MTY5IDIuMjI2My4wNjAyIDEuMjY1NS4wNzM5IDEuNjQ1LjA3OTYgNC44NDguMDA1OCAzLjIwMy0uMDA1NSAzLjU4MzQtLjA2MSA0Ljg0OC0uMDUxIDEuMTctLjI0NSAxLjgwNTUtLjQwOCAyLjIyOTQtLjIxNi41NjA0LS40NzYzLjk2LS44OTU0IDEuMzgxNC0uNDE5LjQyMTUtLjgxODEuNjgxMS0xLjM3ODMuOS0uNDIyNC4xNjQ5LTEuMDU3Ny4zNjE3LTIuMjI2Mi40MTc0LTEuMjY1Ni4wNTk1LTEuNjQ0OC4wNzItNC44NDkzLjA3OS0zLjIwNDUuMDA3LTMuNTgyNS0uMDA2LTQuODQ4LS4wNjA4TTE2Ljk1MyA1LjU4NjRBMS40NCAxLjQ0IDAgMSAwIDE4LjM5IDQuMTQ0YTEuNDQgMS40NCAwIDAgMC0xLjQzNyAxLjQ0MjRNNS44Mzg1IDEyLjAxMmMuMDA2NyAzLjQwMzIgMi43NzA2IDYuMTU1NyA2LjE3MyA2LjE0OTMgMy40MDI2LS4wMDY1IDYuMTU3LTIuNzcwMSA2LjE1MDYtNi4xNzMzLS4wMDY1LTMuNDAzMi0yLjc3MS02LjE1NjUtNi4xNzQtNi4xNDk4LTMuNDAzLjAwNjctNi4xNTYgMi43NzEtNi4xNDk2IDYuMTczOE04IDEyLjAwNzdhNCA0IDAgMSAxIDQuMDA4IDMuOTkyMUEzLjk5OTYgMy45OTk2IDAgMCAxIDggMTIuMDA3NyIvPjwvc3ZnPg==", "tiktok": "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmIiByb2xlPSJpbWciIHZpZXdCb3g9IjAgMCAyNCAyNCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48dGl0bGU+VGlrVG9rPC90aXRsZT48cGF0aCBkPSJNMTIuNTI1LjAyYzEuMzEtLjAyIDIuNjEtLjAxIDMuOTEtLjAyLjA4IDEuNTMuNjMgMy4wOSAxLjc1IDQuMTcgMS4xMiAxLjExIDIuNyAxLjYyIDQuMjQgMS43OXY0LjAzYy0xLjQ0LS4wNS0yLjg5LS4zNS00LjItLjk3LS41Ny0uMjYtMS4xLS41OS0xLjYyLS45My0uMDEgMi45Mi4wMSA1Ljg0LS4wMiA4Ljc1LS4wOCAxLjQtLjU0IDIuNzktMS4zNSAzLjk0LTEuMzEgMS45Mi0zLjU4IDMuMTctNS45MSAzLjIxLTEuNDMuMDgtMi44Ni0uMzEtNC4wOC0xLjAzLTIuMDItMS4xOS0zLjQ0LTMuMzctMy42NS01LjcxLS4wMi0uNS0uMDMtMS0uMDEtMS40OS4xOC0xLjkgMS4xMi0zLjcyIDIuNTgtNC45NiAxLjY2LTEuNDQgMy45OC0yLjEzIDYuMTUtMS43Mi4wMiAxLjQ4LS4wNCAyLjk2LS4wNCA0LjQ0LS45OS0uMzItMi4xNS0uMjMtMy4wMi4zNy0uNjMuNDEtMS4xMSAxLjA0LTEuMzYgMS43NS0uMjEuNTEtLjE1IDEuMDctLjE0IDEuNjEuMjQgMS42NCAxLjgyIDMuMDIgMy41IDIuODcgMS4xMi0uMDEgMi4xOS0uNjYgMi43Ny0xLjYxLjE5LS4zMy40LS42Ny40MS0xLjA2LjEtMS43OS4wNi0zLjU3LjA3LTUuMzYuMDEtNC4wMy0uMDEtOC4wNS4wMi0xMi4wN3oiLz48L3N2Zz4=", "youtube": "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmIiByb2xlPSJpbWciIHZpZXdCb3g9IjAgMCAyNCAyNCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48dGl0bGU+WW91VHViZTwvdGl0bGU+PHBhdGggZD0iTTIzLjQ5OCA2LjE4NmEzLjAxNiAzLjAxNiAwIDAgMC0yLjEyMi0yLjEzNkMxOS41MDUgMy41NDUgMTIgMy41NDUgMTIgMy41NDVzLTcuNTA1IDAtOS4zNzcuNTA1QTMuMDE3IDMuMDE3IDAgMCAwIC41MDIgNi4xODZDMCA4LjA3IDAgMTIgMCAxMnMwIDMuOTMuNTAyIDUuODE0YTMuMDE2IDMuMDE2IDAgMCAwIDIuMTIyIDIuMTM2YzEuODcxLjUwNSA5LjM3Ni41MDUgOS4zNzYuNTA1czcuNTA1IDAgOS4zNzctLjUwNWEzLjAxNSAzLjAxNSAwIDAgMCAyLjEyMi0yLjEzNkMyNCAxNS45MyAyNCAxMiAyNCAxMnMwLTMuOTMtLjUwMi01LjgxNHpNOS41NDUgMTUuNTY4VjguNDMyTDE1LjgxOCAxMmwtNi4yNzMgMy41Njh6Ii8+PC9zdmc+"};const mark=(k,small=false)=>{let x=social.find(s=>s[1]===k);return `<span aria-hidden="true" class="social-mark ${k} ${small?'small':''}"><img src="${socialIcons[k]}" alt=""></span>`};
$('#mt-collab-platforms').innerHTML=social.map(([name,k,icon,n,url])=>`<a href="${url}" target="_blank" rel="noopener noreferrer" aria-label="${esc(name)}" title="${esc(name)}">${mark(k)}</a>`).join('');
$('#about-social-links').innerHTML=social.map(([name,k,icon,n,url])=>`<a class="about-social-link" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="${esc(name)}" title="${esc(name)}">${mark(k)}</a>`).join('');

$('#social-grid').innerHTML=social.map(([name,k,icon,n,url])=>`<a class="surface social-item" href="${url}" target="_blank" rel="noopener noreferrer"><div class="social-top">${mark(k)}<span class="arrow">↗</span></div><b data-mt-followers="${k}">${n}</b><small>${name}</small></a>`).join('');
const proof=[
 ['Toni Kroos','Cita','x','https://twitter.com/tonikroos/status/1974023091761147986'],
 ['Jude Bellingham','Respuesta','instagram','https://www.instagram.com/p/DKkYigyArHF/'],
 ['Sergio Ramos','Likes','instagram','https://www.instagram.com/reel/DKF0K39PtXp/'],
 ['Rodrygo','Like','instagram','https://www.instagram.com/reel/DIJx5_ag01K/'],
 ['Gilberto Mora','Like','instagram','https://www.instagram.com/reel/DD3Afj4ABEb/'],
 ['Luka Dončić','Retuit','x','https://x.com/madrid_total2/status/1885935198908383549'],
 ['Rodry, Jude y Vini','Interacción','x','https://x.com/madrid_total2/status/1794757800381563138'],
 ['Brahim Díaz','Follow','x','https://x.com/madrid_total2/status/1923457713184366786?a=X4Pt7yf26R1whiYWpro&s=46'],
 ["Fátima Bosch","2 Likes","x",[["Like 1","https://x.com/madrid_total2/status/2127576076729647494?a=tLUblRgUT5OqDgY1SH8&s=46"],["Like 2","https://x.com/madrid_total2/status/2125787070048137404?a=fyx1yzNUC3keGjBq9pQ&s=46"]]],
 ["Joselu Mato","Respuesta y like","x",[["Respuesta","https://x.com/joselumato9/status/2047207084668698804?a=crixu1MSNUmqsifVFcY&s=46"],["Like","https://x.com/madrid_total2/status/2045747597407580333?a=0Mj2R1ZwyaFk4QvbR2g&s=46"]]],
 ["Jude Bellingham","Respuesta","x","https://x.com/madrid_total2/status/1951444740181991543?a=bpZKjq6NNaP4zo_uKek&s=46"],
 ["Thibaut Courtois","Like","x","https://x.com/madrid_total2/status/1822403199992574431?a=d31vnDvsC3IJb9yeyUM&s=46"],
 ["Marcelo","Like","x","https://x.com/madrid_total2/status/1796281055931998350?a=LntSAfTlC8IZbk39H9Y&s=46"],
 ["DjMaRiiO","Follow","x","https://x.com/madrid_total2/status/1790774464545771790?a=abAUedvLq-dXo_CBBcg&s=46"]
];
const proofPeople=[
 [['kroos','Toni Kroos']],[['jude','Jude Bellingham']],[['ramos','Sergio Ramos']],[['rodrygo','Rodrygo']],[['mora','Gilberto Mora']],[['luka','Luka Dončić']],[['rodrygo','Rodrygo'],['jude','Jude Bellingham'],['vini','Vinicius Jr.']],[['brahim','Brahim Díaz']],
 [["fatima","Fátima Bosch"]],
 [["joselu","Joselu Mato"]],
 [["jude","Jude Bellingham"]],
 [["courtois","Thibaut Courtois"]],
 [["marcelo","Marcelo"]],
 [["djmariio","DjMaRiiO"]]
];
const impactPortraits=DATA.proofFaces;
const proofPosts=p=>Array.isArray(p[3])?p[3]:[[p[1],p[3]]];
const proofInitials=label=>label.trim().split(/\s+/).map(s=>s[0]).join('').slice(0,2).toUpperCase();
const proofAvatar=([key,label])=>`<span class="proof-avatar"><span class="proof-initials" aria-hidden="true">${key==='djmariio'?'DJ':esc(proofInitials(label))}</span>${impactPortraits[key]?`<img src="${esc(impactPortraits[key])}" alt="${esc(label)}" loading="lazy" referrerpolicy="no-referrer">`:''}</span>`;
$('#proof-grid').innerHTML=proof.map((p,i)=>{
 const [name,type,k]=p,posts=proofPosts(p),multi=posts.length>1,platform=k==='x'?'X':'Instagram';
 return `<article class="surface proof"><button class="proof-trigger" type="button" aria-expanded="false" aria-controls="proof-panel-${i}"><div class="proof-top">${mark(k,true)}${k==='x'?'X (Twitter)':'Instagram'}</div><div class="proof-main"><div class="proof-faces ${proofPeople[i].length>1?'group':''}">${proofPeople[i].map(proofAvatar).join('')}</div><div class="proof-person"><b>${esc(name)}</b><span>${esc(type)}</span></div></div><div class="proof-type"><span class="proof-toggle-label">Ver ${multi?'publicaciones':'publicación'}</span><span class="proof-chevron" aria-hidden="true"></span></div></button><div class="proof-panel" id="proof-panel-${i}" hidden><div class="proof-scroll" tabindex="0" aria-label="Publicaciones de ${esc(name)}">${posts.map(([label,url])=>`<div class="proof-post">${multi?`<div class="proof-post-label">${esc(label)}</div>`:''}<div class="proof-embed"></div></div>`).join('')}</div><div class="proof-links">${posts.map(([label,url])=>`<a class="proof-link" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${multi?esc(label)+' en '+platform:'Abrir en '+platform} ↗</a>`).join('')}</div></div></article>`;
}).join('');
$$('.proof-avatar img').forEach(img=>{const fallback=()=>img.hidden=true;img.addEventListener('error',fallback);if(img.complete&&!img.naturalWidth)fallback()});
const scripts={};
function widgetScript(name,url){
 if(scripts[name])return scripts[name];
 scripts[name]=new Promise((resolve,reject)=>{
  const script=document.createElement('script');script.async=true;script.src=url;script.onload=resolve;script.onerror=reject;document.head.append(script);
 });
 return scripts[name];
}
async function showProof(card,i){
 const p=proof[i],k=p[2],posts=proofPosts(p),boxes=[...card.querySelectorAll('.proof-embed')];
 await Promise.all(posts.map(([,url],n)=>showProofPost(k,url,boxes[n])));
}
async function showProofPost(k,url,box){
 if(box.dataset.loaded)return;box.dataset.loaded='true';
 // Network-dependent authentic embed; keep the original post link visible regardless of provider availability.
 box.innerHTML='<p class="proof-loading">Cargando publicación…</p>';
 const timer=setTimeout(()=>{const msg=box.querySelector('.proof-loading');if(msg)msg.textContent='Si no se muestra la publicación, ábrela en la red social.'},7000);
 try{
  if(k==='x'){
   await widgetScript('x','https://platform.twitter.com/widgets.js');
   if(!window.twttr?.widgets)throw Error('Widget no disponible');
   const mount=document.createElement('div');box.append(mount);
   const embed=await window.twttr.widgets.createTweet(url.match(/status\/(\d+)/)[1],mount,{theme:'light',dnt:true,align:'center',conversation:'none'});
   if(!embed)throw Error('Publicación no disponible');
   box.querySelector('.proof-loading')?.remove();
  }else{
   const block=document.createElement('blockquote');
   block.className='instagram-media';block.setAttribute('data-instgrm-permalink',url);block.setAttribute('data-instgrm-version','14');block.innerHTML=`<a href="${url}" target="_blank" rel="noopener">Ver esta publicación en Instagram</a>`;
   box.append(block);
   await widgetScript('ig','https://www.instagram.com/embed.js');
   if(!window.instgrm?.Embeds)throw Error('Widget no disponible');window.instgrm.Embeds.process();
   box.querySelector('.proof-loading')?.remove();
  }
 }catch(e){box.innerHTML='<p class="proof-loading">No se pudo cargar la publicación aquí. Puedes verla directamente en la red social.</p>'}finally{clearTimeout(timer)}
}
$$('.proof-trigger').forEach((button,i)=>button.addEventListener('click',()=>{
 const card=button.closest('.proof'),panel=card.querySelector('.proof-panel'),open=button.getAttribute('aria-expanded')!=='true';
 panel.hidden=!open;button.setAttribute('aria-expanded',String(open));button.querySelector('.proof-toggle-label').textContent=(open?'Ocultar ':'Ver ')+(proofPosts(proof[i]).length>1?'publicaciones':'publicación');card.classList.toggle('expanded',open);if(open)showProof(card,i);
}));

let competition='all',mvpTab='oficial',historyPlayer='all';
const mvpRows=tab=>tab==='oficial'?DATA.matches:tab==='mt'?DATA.mvpMT:DATA.mvpComunidad;
function standings(comp,rows=DATA.matches){const subset=rows.filter(m=>comp==='all'||m[0]===comp);return DATA.players.map((n,i)=>({n,i,v:subset.filter(m=>m[3]===i).length})).filter(x=>x.v).sort((a,b)=>b.v-a.v||a.i-b.i)}
const all=standings('all');
$('#home-top').innerHTML=all.slice(0,3).map(x=>`<div class="mini-player ${x.v===all[0].v?'lead':''}">${photo(x.i,'portrait')}<b>${x.v} MVP</b><span>${esc(x.n)}</span></div>`).join('');
$('#fantasy-cards').innerHTML=[0,1,2].map(i=>`<div class="fantasy-card">${photo(i)}<span>${esc(DATA.players[i].split(' ').at(-1))}</span></div>`).join('');
function matchScore(c,j,r){
 const score=DATA.scores[c+'-'+j],venue=DATA.venues[c+'-'+j];
 if(!score||!venue)return '<div class="match-score pending"><strong>—</strong><small>Sin dato</small></div>';
 const [rm,opp]=score,kind=rm>opp?'win':rm<opp?'loss':'draw',label=rm>opp?'Victoria':rm<opp?'Derrota':'Empate';
 const home=venue==='home',local=home?rm:opp,visitor=home?opp:rm,place=home?'Local':'Visitante';
 const homeName=home?'Real Madrid':r,awayName=home?r:'Real Madrid';
 // Solid, monochromatic functional icons, outside the result badge.
 const shape=home?'<path d="M12 2.8 2.7 10a1 1 0 0 0 .6 1.8h1.5v7.3a1.4 1.4 0 0 0 1.4 1.4h3.6v-5.7h4.4v5.7h3.6a1.4 1.4 0 0 0 1.4-1.4v-7.3h1.5a1 1 0 0 0 .6-1.8L12 2.8Z"/>':'<path d="M21.8 3.6a1.6 1.6 0 0 0-2.3 0l-4.9 4.9-8.3-3-1.7 1.7 6.4 4.8-4.4 4.4-3.1-.6L2 17.3l4.7 1.7 1.7 4.7 1.5-1.5-.6-3.1 4.4-4.4 4.8 6.4 1.7-1.7-3-8.3 4.9-4.9a1.6 1.6 0 0 0 0-2.6Z"/>';
 return `<div class="match-result-group"><span class="venue-icon" role="img" aria-label="Real Madrid · ${place}" title="Real Madrid · ${place}"><svg viewBox="0 0 24 24" aria-hidden="true">${shape}</svg></span><div class="match-score ${kind}" aria-label="${esc(homeName)} ${local}, ${esc(awayName)} ${visitor}. ${label}"><strong>${local} – ${visitor}</strong><small>${label}</small></div></div>`;
}
function rankingCompetitions(){return competition==='all'?['Liga','UCL']:[competition]}
function rankingColumnHeads(){
 return '<div class="rank-breakdown '+(competition==='all'?'':'single')+'">'+rankingCompetitions().map(c=>`<span class="rank-competition-head" title="${c==='Liga'?'LaLiga':'Champions League'}">${emblem(c)}<span>${c==='Liga'?'LaLiga':'UCL'}</span></span>`).join('')+'</div>';
}
function rankingBreakdown(p,subset){
 return '<div class="rank-breakdown '+(competition==='all'?'':'single')+'">'+rankingCompetitions().map(c=>{
  const n=subset.filter(m=>m[0]===c&&m[3]===p).length;
  return `<span class="rank-stat ${n?'':'zero'}" aria-label="${n} MVPs de ${c==='Liga'?'LaLiga':'Champions League'}">${n}</span>`;
 }).join('')+'</div>';
}
function renderMVP(){
 const method=$('#mvp-method');
 $('#mvp-heading-title').textContent=mvpTab==='mt'?'Mis MVPs':mvpTab==='comunidad'?'MVPs de la comunidad':'Los protagonistas';
 method.hidden=mvpTab==='oficial';
 method.innerHTML=mvpTab==='mt'?'Estos son los MVPs que yo elegí personalmente, basándome en lo que vi en cada partido. No son los MVPs oficiales ni el resultado de una votación.':mvpTab==='comunidad'?'Los MVPs elegidos por la comunidad de Madrid Total mediante votaciones en mi cuenta de <a href="https://x.com/madrid_total2" target="_blank" rel="noopener noreferrer">X (Twitter)</a>.':'';

 const rows=mvpRows(mvpTab);let list=standings(competition,rows),max=list[0]?.v||0,lead=list.filter(x=>x.v===max).length,subset=rows.filter(m=>competition==='all'||m[0]===competition),label=competition==='all'?'Todas las competiciones':competition==='Liga'?'LaLiga':'Champions League';
 const empty=list.length===0;
 $('#mvp-content').hidden=false;$('#mvp-empty').hidden=!empty;
 $('#mvp-empty h2').textContent=mvpTab==='comunidad'?'Próximamente':'Sin MVPs registrados';
 $('#empty-message').textContent=mvpTab==='comunidad'?'Aquí aparecerán los MVPs elegidos por la comunidad.':'No hay MVPs de '+(mvpTab==='mt'?'Madrid Total':'esta temporada')+' registrados en esta competición.';
 ['#top-three','#rank-title','#ranking','#history-controls','#match-title','#matches','#match-summary'].forEach(sel=>$(sel).hidden=empty);
 $('#top-three').classList.toggle('single-mvp',list.length===1);
 if(empty){$('#rank-context').textContent=label+' · 0 MVPs registrados';return;}
 let rank=x=>list.findIndex(p=>p.v===x.v)+1;
 $('#rank-context').textContent=label+' · '+subset.length+(subset.length===1?' partido · ':' partidos · ')+(lead>1?'Liderato compartido':'Líder de MVPs');
 $('#rank-title').textContent=competition==='all'?'Ranking de temporada 2026/27':'Ranking 2026/27 · '+label;
 $('#top-three').innerHTML=list.slice(0,3).map(x=>`<article class="surface mvp-card ${x.v===max?'leader':''}" role="button" tabindex="0" data-history-player="${x.i}" aria-label="Ver partidos MVP de ${esc(x.n)}" aria-pressed="${historyPlayer===String(x.i)}">${photo(x.i,'portrait')}<div class="mvp-rank">${x.v===max?'★ 01 · '+(lead>1?'COLÍDER':'LÍDER'):String(rank(x)).padStart(2,'0')+' · POSICIÓN'}</div><div class="num">${x.v}<small> MVP</small></div><h3>${esc(x.n)}</h3><small class="mt-origin">madridtotal.mx</small></article>`).join('');
 $('#ranking').innerHTML='<div class="ranking-head" aria-hidden="true"><span>#</span><span>Jugador</span>'+rankingColumnHeads()+'<span>Total</span></div>'+list.map(x=>`<div class="ranking-row" role="button" tabindex="0" data-history-player="${x.i}" aria-label="Ver partidos MVP de ${esc(x.n)}" aria-pressed="${historyPlayer===String(x.i)}"><span class="rank-label ${x.v===max?'gold':''}">${String(rank(x)).padStart(2,'0')}</span><div class="player">${photo(x.i)}<div class="playerinfo"><b>${esc(x.n)}</b><div class="progress"><i style="width:${x.v/max*100}%"></i></div><small class="mt-origin">madridtotal.mx</small></div></div>${rankingBreakdown(x.i,subset)}<span class="count" aria-label="${x.v} MVPs en total">${x.v}</span></div>`).join('')+'<div class="mt-origin-table">madridtotal.mx</div>';
 const select=$('#mvp-player-filter');
 if(historyPlayer!=='all'&&!subset.some(m=>String(m[3])===historyPlayer))historyPlayer='all';
 select.innerHTML='<option value="all">Todos los jugadores</option>'+list.map(x=>'<option value="'+x.i+'">'+esc(x.n)+'</option>').join('');select.value=historyPlayer;
 const matchSubset=historyPlayer==='all'?subset:subset.filter(m=>String(m[3])===historyPlayer);
 $('#match-title').textContent=historyPlayer==='all'?'Partido a partido':'MVP de '+DATA.players[Number(historyPlayer)];
 $$('[data-history-player]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.historyPlayer===historyPlayer)));
 $('#matches').innerHTML=[...matchSubset].reverse().map(([c,j,r,p,d,poll])=>`<div class="game-row"><div class="identity">${emblem(c)}<span>${c==='Liga'?'LaLiga':'UCL'} · Fecha ${j}<small class="match-date">${d}</small>${mvpTab==='comunidad'&&poll?`<small class="match-date"><a href="${esc(poll.url)}" target="_blank" rel="noopener noreferrer">Encuesta en X ↗</a> · ${esc(poll.percent)} % de ${esc(poll.votes)} votos</small>`:''}<small class="mt-origin">madridtotal.mx</small></span></div><div class="match-opponent-and-score"><div class="identity">${emblem(r)}<span>${esc(r)}</span></div>${matchScore(c,j,r)}</div><div class="player"><button type="button" class="mt-mvp-open" data-mvp-card="${esc(mvpTab+'-'+c.toLowerCase()+'-'+j)}" aria-label="Ver tarjeta MVP de ${esc(DATA.players[p])}" title="Ver tarjeta MVP"><b>${esc(DATA.players[p])}</b><span aria-hidden="true">↗</span></button>${photo(p)}</div></div>`).join('')+'<div class="mt-origin-table">madridtotal.mx</div>';
 $('#match-summary').textContent=(historyPlayer==='all'?'':DATA.players[Number(historyPlayer)]+' · ')+matchSubset.length+' '+(matchSubset.length===1?'partido registrado':'partidos registrados')+' · '+label+'.';
}
function activate(sel,el){$$(sel).forEach(b=>{b.classList.toggle('active',b===el);b.setAttribute('aria-pressed',String(b===el))})}
$$('[data-comp]').forEach(b=>b.addEventListener('click',()=>{competition=b.dataset.comp;activate('[data-comp]',b);renderMVP()}));
$$('[data-tab]').forEach(b=>b.addEventListener('click',()=>{mvpTab=b.dataset.tab;activate('[data-tab]',b);renderMVP()}));
$('#mvp-player-filter').addEventListener('change',e=>{historyPlayer=e.target.value;renderMVP()});
function jumpToMVPHistory(player){
 if(!mvpRows(mvpTab).some(m=>(competition==='all'||m[0]===competition)&&String(m[3])===player))return;
 historyPlayer=player;renderMVP();
 requestAnimationFrame(()=>{
   const target=$('#history-controls');
   $('#mvp-player-filter').focus({preventScroll:true});
   target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
 });
}
['#top-three','#ranking'].forEach(sel=>{
 const group=$(sel);
 group.addEventListener('click',e=>{const item=e.target.closest('[data-history-player]');if(item)jumpToMVPHistory(item.dataset.historyPlayer)});
 group.addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const item=e.target.closest('[data-history-player]');if(item){e.preventDefault();jumpToMVPHistory(item.dataset.historyPlayer)}});
});

renderMVP();
const coach=DATA.coach;
const pct=(n,total)=>(n/total*100).toFixed(1);
const outcomes=[['Victorias',coach.wins,'#30865b'],[(coach.draws===1?'Empate':'Empates'),coach.draws,'#b3b3bc'],['Derrotas',coach.losses,'#ce6a6b']];
const metrics=[['Goles a favor',coach.gf],['Goles en contra',coach.ga],['Diferencia de goles',(coach.gf-coach.ga>0?'+':'')+(coach.gf-coach.ga)],['Porterías a cero',coach.clean]];
$('#coach-dashboard').innerHTML=`
<section class="coach-hero"><div class="coach-hero-copy"><div class="eyebrow">Segunda etapa</div><h2>${coach.name}</h2><p class="coach-period">${coach.period}</p><div class="coach-wins"><strong>${pct(coach.wins,coach.games)}%</strong><span>de victorias</span></div><small class="mt-origin">madridtotal.mx</small></div><figure class="coach-image"><img src="${DATA.assets.mourinho}" alt="Retrato de José Mourinho"><figcaption></figcaption></figure></section>
<section class="coach-section"><h2>Balance de partidos</h2><div class="surface coach-results"><div class="coach-results-title"><strong>${coach.games} partidos</strong><span>Todas las competiciones</span></div><div class="coach-bar" role="img" aria-label="${coach.wins} victorias, ${coach.draws} empate, ${coach.losses} derrotas">${outcomes.map(x=>`<i style="width:${pct(x[1],coach.games)}%"></i>`).join('')}</div><div class="coach-outcomes">${outcomes.map(([label,value,color])=>`<div class="coach-outcome" style="--dot:${color}"><i></i><div><strong>${value}</strong><small>${label}</small></div></div>`).join('')}</div><small class="mt-origin">madridtotal.mx</small></div></section>
<section class="coach-section"><h2>Rendimiento ofensivo y defensivo</h2><div class="coach-metrics">${metrics.map(([label,value],i)=>`<article class="surface coach-metric ${i===2?'gold-metric':''}"><span>${label}</span><div class="mt-metric-value"><strong>${value}</strong><small class="mt-origin">madridtotal.mx</small></div></article>`).join('')}</div></section>
<section class="coach-section"><h2>Momentos destacados</h2><div class="coach-highlights">${coach.highlights.map(([logo,title,place])=>`<article class="surface coach-highlight">${emblem(logo)}<b>${title}</b><span>${place}</span><small class="mt-origin">madridtotal.mx</small></article>`).join('')}</div></section><p class="coach-source">Estadísticas recopiladas partido a partido por Madrid Total · corte al 20 de diciembre de 2026 · madridtotal.mx</p>`;

const EN_FRIO_ENABLED=false;document.body.classList.toggle('en-frio-disabled',!EN_FRIO_ENABLED);
const homeAnchors=['inicio','redes','impacto','partners','fantasy','latest-home'];
function route(){let hash=decodeURIComponent(location.hash.slice(1)||'inicio'),page='home';if(!EN_FRIO_ENABLED&&(['newsletter','archivo','signup','signup-article','latest-home'].includes(hash)||hash.startsWith('articulo/'))){hash='inicio';history.replaceState(null,'','#inicio')}if(hash==='premios')page='awards';else if(hash==='cristiano')page='cr';else if(hash==='mvps')page='mvp';else if(hash==='entrenadores')page='coach';else if(['quien-soy','mt-live-gallery','experiencias-en-vivo','mt-world'].includes(hash))page='about';else if(hash==='colaboraciones')page='collabs';else if(EN_FRIO_ENABLED&&(['newsletter','archivo','signup','signup-article','latest-home'].includes(hash)||hash.startsWith('articulo/'))){location.href=hash.startsWith('articulo/')?'newsletter-post.html?slug='+encodeURIComponent(hash.slice(9)):'newsletter.html';return;}
 $$('.view').forEach(v=>v.hidden=v.id!==page+'-view');$$('[data-nav]').forEach(a=>a.classList.toggle('current',a.dataset.nav===(page==='cr'?'cristiano':page==='awards'?'premios':page==='mvp'?'mvps':page==='coach'?'entrenadores':page==='about'?'quien-soy':page==='home'?'inicio':page==='collabs'?'colaboraciones':'newsletter')));
 $('#navlinks').classList.remove('open');$('#menu').setAttribute('aria-expanded','false');
 requestAnimationFrame(()=>{if(homeAnchors.includes(hash)&&hash!=='inicio'||['archivo','signup','signup-article','mt-live-gallery','experiencias-en-vivo','mt-world'].includes(hash)){document.getElementById(hash)?.scrollIntoView({block:'start'});}else window.scrollTo(0,0)})
}
$('#menu').addEventListener('click',()=>{const open=$('#navlinks').classList.toggle('open');$('#menu').setAttribute('aria-expanded',String(open))});
window.addEventListener('hashchange',route);route();
(()=>{
 const button=document.getElementById('theme-toggle'),root=document.documentElement;
 const update=()=>{let dark=window.mtTheme.mode==='dark';button.setAttribute('aria-label',dark?'Activar modo claro':'Activar modo oscuro');button.setAttribute('aria-pressed',String(dark));button.title=dark?'Modo claro':'Modo oscuro';};
 update();window.mtTheme.onSystemChange(update);
 let timer;
 button.addEventListener('click',()=>{root.classList.add('theme-changing');window.mtTheme.toggle();update();clearTimeout(timer);timer=setTimeout(()=>root.classList.remove('theme-changing'),260)});
 const reduced=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(reduced||!('IntersectionObserver' in window))return;
 // Reveal once, only when content is visible: no hidden content if JS or animations fail.
 const observer=new IntersectionObserver(entries=>{for(const e of entries){if(!e.isIntersecting)continue;e.target.classList.add('mt-reveal');observer.unobserve(e.target);e.target.addEventListener('animationend',()=>e.target.classList.remove('mt-reveal'),{once:true})}},{threshold:.10});
 document.querySelectorAll('.hero-content,.section-head,.mvp-feature,.social-grid,.proof-grid,.partner,.fantasy,.pageintro,#mvp-tabs,#mvp-content,.coach-hero,.coach-section,.about-hero,.about-section,.about-community,.article').forEach(el=>observer.observe(el));
})();


// Live public follower totals from Estudio MT; static JSON is the fallback.
(()=>{
 const keys=['x','facebook','instagram','tiktok','youtube'];
 const endpoint='https://mt-followers-public.humanerabbit2.chatgpt.site/followers';
 const valid=data=>keys.every(k=>Number.isSafeInteger(data?.platforms?.[k]?.followers)&&data.platforms[k].followers>=0);
 const format=n=>n>=1000000?(Math.round(n/100000)/10)+'M':n>=1000?(Math.round(n/100)/10)+'k':String(n);
 const apply=data=>{
  for(const k of keys)document.querySelectorAll('[data-mt-followers="'+k+'"]').forEach(el=>el.textContent=format(data.platforms[k].followers));
  document.querySelectorAll('[data-mt-total]').forEach(el=>el.textContent=format(keys.reduce((sum,k)=>sum+data.platforms[k].followers,0)));
 };
 async function read(url){const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),10000);try{const r=await fetch(url,{cache:'no-store',signal:ctrl.signal,credentials:'omit'});if(!r.ok)throw Error('Unable to load follower totals');const data=await r.json();if(!valid(data))throw Error('Invalid follower totals');return data}finally{clearTimeout(timer)}}
 let loading=false,hasLive=false;
 async function refresh(){
  if(loading)return;loading=true;
  try{apply(await read(endpoint));hasLive=true}
  catch{if(!hasLive){try{apply(await read('data/social-followers.json'))}catch{/* Keep HTML fallback. */}}}
  finally{loading=false}
 }
 refresh();
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()});
 setInterval(()=>{if(!document.hidden)refresh()},30000);
})();

/* Published personal match album and photo carousel. */
(()=>{
const $=s=>document.querySelector(s),grid=$('#mt-gallery-grid'),stage=$('#mt-live-stage'),dialog=$('#mt-gallery-dialog');
const esc=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const safe=s=>typeof s==='string'&&/^(?:assets\/|images\/)[a-zA-Z0-9_./-]+$/.test(s)&&!s.includes('..')?s:'';
const asset=p=>p.startsWith('asset:')?DATA.assets[p.slice(6)]:p;
const records=(DATA.experiences||[]).map((e,i)=>({...e,id:'published-'+i,photos:e.photos.map(asset).filter(safe)}));
const date=s=>new Date(s+'T12:00:00').toLocaleDateString('es-MX',{day:'numeric',month:'long',year:'numeric'});
const match=e=>e.home+' vs '+e.away;
const logo=e=>DATA.logos[e.compKey]||DATA.galleryLogos[e.compKey];
const fan=e=>e.fanKey==='rm'?DATA.assets.rmCrest:DATA.galleryLogos[e.fanKey];
const goals=e=>'<div class="mt-gallery-goals">'+[['home',e.home],['away',e.away]].map(([side,name])=>'<div><b>'+esc(name)+'</b><span>'+esc((e.goals[side]||[]).join(' · ')||'Sin goles')+'</span></div>').join('')+'</div>';
const badges=e=>'<div class="mt-gallery-badges"><div class="mt-gallery-comp"><img src="'+safe(logo(e))+'" alt=""><span>'+esc(e.competition)+'</span></div><div class="mt-gallery-fan fan-'+esc(e.fanKey)+'"><img src="'+safe(fan(e))+'" alt=""><span>'+esc(e.fanName)+'</span></div></div>';
const marker=e=>e.milestone?'<div class="mt-gallery-milestone"><strong>974 · 975</strong><span>Goles de Cristiano que vi en persona</span></div>':'';
const categories=[['all','Todos'],['rm','Real Madrid'],['cr7','Cristiano'],['pumas','Pumas']].filter(([key])=>key==='all'||records.some(e=>e.fanKey===key));
const filters=$('#mt-album-filters'),summary=$('#mt-album-summary');
let active='all';
const shortDate=s=>new Date(s+'T12:00:00').toLocaleDateString('es-MX',{day:'numeric',month:'short',year:'numeric'});
const shortComp=e=>({world:'Mundial 2026',mx:'Liga MX',Liga:'LaLiga',UCL:'Champions League'})[e.compKey]||e.competition;
const filterIcon=key=>key==='all'?'<span class="mt-album-tab-icon mt-album-tab-all" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.8"/></svg></span>':'<span class="mt-album-tab-icon mt-album-tab-'+esc(key)+'" aria-hidden="true"><img loading="lazy" decoding="async" src="'+safe(key==='rm'?DATA.assets.rmCrest:DATA.galleryLogos[key])+'" alt=""></span>';
filters.innerHTML=categories.map(([key,label])=>'<button type="button" data-album-filter="'+key+'" aria-pressed="'+(key==='all')+'">'+filterIcon(key)+'<span class="mt-album-tab-label">'+esc(label)+'</span></button>').join('');
function renderAlbum(){
 const shown=records.filter(e=>active==='all'||e.fanKey===active);
 const photoCount=shown.reduce((n,e)=>n+e.photos.length,0);summary.textContent=shown.length+' '+(shown.length===1?'partido':'partidos')+' · '+photoCount+' '+(photoCount===1?'foto':'fotos');
 filters.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.albumFilter===active)));
 grid.innerHTML=shown.map(e=>'<button type="button" class="surface mt-gallery-card" data-gallery-id="'+e.id+'" aria-haspopup="dialog" aria-label="Ver detalles de '+esc(match(e))+'"><div class="mt-gallery-cover '+(e.away==='Levante'?'mt-gallery-wide':'')+'"><img loading="lazy" src="'+e.photos[0]+'" alt=""><span class="mt-photo-origin">madridtotal.mx</span><span class="mt-gallery-example"><span aria-hidden="true">▧</span> '+e.photos.length+'</span>'+(e.milestone?'<span class="mt-album-milestone">Goles 974 · 975</span>':'')+'</div><div class="mt-gallery-info"><div class="mt-album-meta"><img src="'+safe(logo(e))+'" alt=""><span>'+esc(shortComp(e))+'</span><img class="mt-album-fan fan-'+esc(e.fanKey)+'" src="'+safe(fan(e))+'" alt="'+esc(e.fanName)+'"></div><div class="mt-album-matchline"><h4>'+esc(e.home)+'<span>'+esc(e.away)+'</span></h4><strong class="mt-gallery-score">'+esc(e.score)+'</strong></div><div class="mt-album-foot"><time datetime="'+esc(e.date)+'">'+esc(shortDate(e.date))+'</time><span aria-hidden="true">›</span></div></div></button>').join('');
}
filters.addEventListener('click',e=>{const b=e.target.closest('[data-album-filter]');if(b){active=b.dataset.albumFilter;renderAlbum()}});
renderAlbum();
window.mtInstallLiquidGlass(document.querySelector('#mt-album-filters'),{
 tabsSelector:'[data-album-filter]',activeTab:t=>t.getAttribute('aria-pressed')==='true',
 enabled:()=>true,observeAttributes:['aria-pressed'],verticalAllowed:false
});
let current=null,idx=0;
function updatePhoto(){
 const im=$('#mt-gallery-photo-view');im.src=current.photos[idx];im.alt=match(current)+' · Foto '+(idx+1);
 $('#mt-gallery-photo-counter').textContent=(idx+1)+' de '+current.photos.length;
 $('#mt-gallery-prev').disabled=idx===0;$('#mt-gallery-next').disabled=idx===current.photos.length-1;
 $('#mt-gallery-thumbs').querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-current',i===idx?'true':'false'));
}
function open(e,i=0){
 current=e;idx=i;$('#mt-gallery-dialog-title').textContent=match(e)+' · '+e.score;
 $('#mt-gallery-dialog-meta').innerHTML=badges(e)+'<h3 class="mt-album-detail-title">'+esc(e.title)+'</h3><span>'+esc(date(e.date))+' · '+esc(e.venue)+'</span>'+marker(e)+(e.note?'<p class="mt-gallery-note">'+esc(e.note)+'</p>':'')+goals(e);
 $('#mt-gallery-thumbs').innerHTML=e.photos.length>1?e.photos.map((p,j)=>'<button type="button" data-photo="'+j+'" aria-label="Foto '+(j+1)+'"><img src="'+p+'" alt=""></button>').join(''):'';
 updatePhoto();if(!dialog.open)dialog.showModal();
}
window.mtOpenGalleryMatch=i=>{if(records[i])open(records[i])};
grid.addEventListener('click',e=>{const b=e.target.closest('[data-gallery-id]');if(b){const r=records.find(x=>x.id===b.dataset.galleryId);if(r)open(r)}});
$('#mt-gallery-prev').onclick=()=>{if(current&&idx>0){idx--;updatePhoto()}};
$('#mt-gallery-next').onclick=()=>{if(current&&idx<current.photos.length-1){idx++;updatePhoto()}};
$('#mt-gallery-close').onclick=()=>dialog.close();
$('#mt-gallery-thumbs').onclick=e=>{const b=e.target.closest('[data-photo]');if(b){idx=Number(b.dataset.photo);updatePhoto()}};
dialog.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();$('#mt-gallery-next').click()}if(e.key==='ArrowLeft'){e.preventDefault();$('#mt-gallery-prev').click()}});
let touch=null;$('#mt-gallery-photo-view').addEventListener('touchstart',e=>{touch=e.changedTouches[0].clientX},{passive:true});
$('#mt-gallery-photo-view').addEventListener('touchend',e=>{if(touch===null)return;const dx=e.changedTouches[0].clientX-touch;if(Math.abs(dx)>45)$(dx<0?'#mt-gallery-next':'#mt-gallery-prev').click();touch=null},{passive:true});
const photos=records.flatMap(e=>e.photos.map((src,i)=>({e,i,src})));
const groups=records.filter(e=>e.photos.length);
stage.innerHTML=groups.map((e,j)=>'<button type="button" class="mt-live-slide" data-slide="'+j+'" aria-label="Ver '+e.photos.length+' '+(e.photos.length===1?'foto':'fotos')+' de '+esc(match(e))+'"><img draggable="false" loading="lazy" src="'+e.photos[0]+'" alt="'+esc(match(e))+'"><span class="mt-live-caption"><strong>'+esc(e.fanKey==='cr7'?'Cristiano · '+e.away:match(e))+'</strong><small>'+date(e.date)+'</small></span>'+(e.photos.length>1?'<span class="mt-live-group-count">'+e.photos.length+' fotos</span>':'')+'</button>').join('');
const count=$('#mt-live-count'),progress=$('#mt-live-progress'),prev=$('#mt-live-prev'),next=$('#mt-live-next');
count.textContent=records.length+' partidos · '+photos.length+' fotos';
function sync(){const max=stage.scrollWidth-stage.clientWidth;const ratio=max>0?stage.scrollLeft/max:0;progress.style.width=(max>0?Math.min(100,Math.max(15,15+ratio*85)):100)+'%';prev.disabled=stage.scrollLeft<2;next.disabled=stage.scrollLeft>=max-2}
function step(dir){const s=stage.querySelector('.mt-live-slide');if(s)stage.scrollBy({left:dir*(s.offsetWidth+12),behavior:'smooth'})}
prev.onclick=()=>step(-1);next.onclick=()=>step(1);
stage.addEventListener('scroll',sync,{passive:true});window.addEventListener('resize',sync);
let drag=null,suppress=false;
stage.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0)return;drag={x:e.clientX,left:stage.scrollLeft,moved:false};suppress=false});
window.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x;if(Math.abs(dx)>5){drag.moved=true;stage.classList.add('dragging');stage.scrollLeft=drag.left-dx}});
window.addEventListener('pointerup',()=>{if(!drag)return;suppress=drag.moved;drag=null;stage.classList.remove('dragging');if(suppress)setTimeout(()=>suppress=false,100)});
stage.addEventListener('click',e=>{if(suppress){e.preventDefault();return}const b=e.target.closest('[data-slide]');if(b){const p=groups[Number(b.dataset.slide)];if(p)open(p,0)}});
if(window.ResizeObserver)new ResizeObserver(sync).observe(stage);
requestAnimationFrame(sync);
})();


(()=>{
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const reviewing=()=>document.body.classList.contains('mt-review-active');
 const initGlass=()=>document.querySelectorAll('.segmented').forEach(group=>{
  if(group.dataset.glassReady||group.matches('#comp-filter,#mvp-tabs'))return;
  const buttons=[...group.querySelectorAll(':scope > button')];if(buttons.length<2)return;
  group.dataset.glassReady='true'; group.classList.add('mt-glass-control');
  const lens=document.createElement('span');lens.className='mt-glass-lens';lens.setAttribute('aria-hidden','true');group.prepend(lens);
  let gesture=null,hold=0,suppressTill=0;
  const selected=()=>buttons.find(b=>b.getAttribute('aria-pressed')==='true'||b.classList.contains('active'))||buttons[0];
  const locate=(b,x=null)=>{
   const r=group.getBoundingClientRect(),t=b.getBoundingClientRect();
   if(!r.width||!t.width)return;
   const left= x===null ? t.left-r.left-group.clientLeft : Math.max(3,Math.min(group.clientWidth-t.width-3,x-r.left-group.clientLeft-t.width/2));
   lens.style.setProperty('--lens-x',left+'px');lens.style.setProperty('--lens-y',(t.top-r.top-group.clientTop)+'px');lens.style.setProperty('--lens-w',t.width+'px');lens.style.setProperty('--lens-h',t.height+'px');
  };
  const sync=()=>{if(!gesture)locate(selected())};
  const nearest=x=>buttons.reduce((a,b)=>Math.abs((b.getBoundingClientRect().left+b.getBoundingClientRect().right)/2-x)<Math.abs((a.getBoundingClientRect().left+a.getBoundingClientRect().right)/2-x)?b:a);
  const hover=b=>buttons.forEach(v=>v.classList.toggle('mt-glass-hover',v===b));
  const lift=()=>{if(!gesture)return;gesture.held=true;group.dataset.glassLift='true';hover(gesture.target);locate(gesture.target)};
  group.addEventListener('pointerdown',e=>{
   if(reviewing()||e.button!==0||!e.isPrimary||gesture)return;
   const b=e.target.closest('button');if(!buttons.includes(b)||b.disabled)return;
   gesture={id:e.pointerId,x:e.clientX,y:e.clientY,target:b,moved:false,held:false};hold=setTimeout(lift,165);
  });
  window.addEventListener('pointermove',e=>{
   if(!gesture||e.pointerId!==gesture.id)return;
   let dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;
   if(!gesture.moved&&Math.abs(dy)>12&&Math.abs(dy)>Math.abs(dx)){finish(e,true);return}
   if(!gesture.moved&&Math.abs(dx)>7){gesture.moved=true;clearTimeout(hold);lift();group.dataset.glassDrag='true';try{group.setPointerCapture(e.pointerId)}catch{}}
   if(gesture.moved){gesture.target=nearest(e.clientX);hover(gesture.target);locate(gesture.target,e.clientX);if(e.cancelable)e.preventDefault()}
  },{passive:false});
  function finish(e,cancel=false){
   if(!gesture||e.pointerId!==gesture.id)return;
   clearTimeout(hold);const g=gesture;gesture=null;delete group.dataset.glassLift;delete group.dataset.glassDrag;hover(null);
   if(!cancel&&(g.moved||g.held)){suppressTill=performance.now()+400;g.target.click()}
   if(group.hasPointerCapture?.(e.pointerId)){try{group.releasePointerCapture(e.pointerId)}catch{}}
   locate(selected());
  }
  window.addEventListener('pointerup',e=>finish(e));window.addEventListener('pointercancel',e=>finish(e,true));
  group.addEventListener('lostpointercapture',e=>finish(e,true));
  group.addEventListener('click',e=>{if(e.isTrusted&&performance.now()<suppressTill){e.preventDefault();e.stopImmediatePropagation();suppressTill=0}},true);
  const mo=new MutationObserver(sync);buttons.forEach(b=>mo.observe(b,{attributes:true,attributeFilter:['class','aria-pressed']}));
  if('ResizeObserver'in window)new ResizeObserver(sync).observe(group);
  window.addEventListener('hashchange',()=>requestAnimationFrame(sync));window.addEventListener('resize',sync);requestAnimationFrame(sync);
 });
 initGlass();
 document.addEventListener('DOMContentLoaded',initGlass,{once:true});
})();

;(()=>{
const style=document.createElement("style");style.textContent=":root{--milk:rgba(248,249,255,.64);--rim:#ffffffcc;--gleam:#ffffffcc;--ink:#171822;--drop:#ffffff8c;--fog:#f1f2f6;--focus:#76530a}\n:root[data-theme=dark]{--milk:rgba(22,24,33,.67);--rim:#ffffff40;--gleam:#ffffff61;--ink:#fafaff;--drop:#ffffff29;--fog:#202127;--focus:#ffe29a}\nhtml body .mt-optic{\n background:radial-gradient(ellipse 115px 80px at var(--gx,18%) var(--gy,-22%),var(--shine,#ffffff33),transparent 98%),linear-gradient(155deg,#ffffff24,transparent 37%,transparent 67%,#ffffff15),var(--milk)!important;\n border:1px solid var(--rim)!important;\n box-shadow:inset 0 1px 1px var(--gleam),inset 1px 0 2px #fff3,inset -1px -1px 2px #ffffff52,inset 0 -3px 6px #1117290c,0 1px 3px #10142420,0 9px 29px #0a10201a!important;\n -webkit-backdrop-filter:saturate(165%) blur(15px)!important;\n backdrop-filter:var(--lens,brightness(1)) saturate(165%) blur(15px)!important;\n}\nhtml body .topbar.mt-optic{border:0!important;border-bottom:1px solid var(--rim)!important;box-shadow:0 2px 14px #151a290a!important}\nhtml body .mt-app-more-panel.mt-optic{background-color:color-mix(in srgb,var(--fog) 55%,transparent)!important}\nhtml body #inicio .mt-optic{--milk:#10132254;--rim:#ffffff68;--gleam:#ffffff73;color:white!important;text-shadow:0 1px 5px #0008;backdrop-filter:var(--lens,brightness(1)) saturate(145%) blur(6px)!important;-webkit-backdrop-filter:saturate(145%) blur(6px)!important}\nhtml body .mt-app-dock.mt-optic :is(a,button){color:var(--ink)!important;opacity:1!important}\nhtml body .mt-app-dock.mt-optic :is(.mt-app-icon,.mt-app-label){opacity:1!important}\nhtml body .mt-app-dock.mt-optic [aria-current=page] .mt-app-icon{color:var(--focus)!important}\nhtml body .mt-optic .mt-liquid-drop,html body .mt-optic .mt-glider{\n background:linear-gradient(145deg,#ffffff30,transparent 56%,#ffffff15),var(--drop)!important;\n box-shadow:inset 0 1px 1px var(--gleam),inset 0 -1px 2px #ffffff57,0 2px 7px #14182921!important;\n border:1px solid var(--rim)!important}\nhtml body .mt-optic[data-liquid-lift=true] .mt-liquid-drop{background:#ffffff26!important;box-shadow:inset 0 1px 2px #fffe,inset 0 -2px 3px #fffa,0 6px 15px #11142c35!important}\n.mt-track{position:relative;isolation:isolate;border-radius:24px!important}\n.mt-glider{position:absolute;left:0;top:0;pointer-events:none;border-radius:22px;z-index:-1}\n.mt-glider.ready{transition:transform .41s cubic-bezier(.2,.9,.21,1.14),width .34s ease,height .34s ease}\nhtml body .mt-track.mt-optic button{background:transparent!important;box-shadow:none!important;color:var(--ink)!important}\nhtml body .mt-track.mt-optic button:is(.active,[aria-pressed=true]){color:var(--focus)!important;font-weight:700}\n.mt-optic:is(:active,:focus-within){--shine:#ffffff52}\n@media(prefers-reduced-motion:no-preference){\n#inicio .mt-optic,.mt-optic button,.mt-optic .mt-app-icon{transition:scale .32s cubic-bezier(.16,.86,.3,1.5)}\n#inicio .mt-optic:active,.mt-track button:active{scale:.96}\n.mt-app-dock :is(a,button):active .mt-app-icon{scale:1.13}\n}\n@media(prefers-reduced-motion:reduce){.mt-glider.ready{transition:none}}\n@media(prefers-reduced-transparency:reduce),(prefers-contrast:more){\nhtml body .mt-optic,html body #inicio .mt-optic{background:var(--fog)!important;color:var(--ink)!important;text-shadow:none;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}}\nhtml[data-theme=dark] .mt-optic:not(:active){--shine:#ffffff19}\nhtml body .mt-app-more-panel.mt-optic{--milk:color-mix(in srgb,var(--fog) 83%,transparent)}\nhtml body #comp-filter button{min-width:0}\n@media(max-width:460px){html body #comp-filter button{padding-inline:3px;gap:4px}html body #comp-filter button img{max-width:19px;object-fit:contain}}\n.mt-track,.mt-track button,.mt-track img{touch-action:pan-y pinch-zoom;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;-webkit-user-drag:none}\nhtml body .mt-track[data-sliding] .mt-glider{transition:none;scale:1.025 1.05;transform-origin:0 0}\nhtml body .mt-track[data-sliding] button{scale:1;transform:none;cursor:grabbing}\nhtml body .mt-track button{cursor:pointer}\nhtml body #comp-filter.mt-track{display:grid!important;grid-template-columns:minmax(max-content,1fr) minmax(max-content,1.2fr) minmax(max-content,1.85fr);width:min(100%,440px);max-width:100%;gap:2px;box-sizing:border-box}\nhtml body #comp-filter.mt-track button{width:auto!important;min-width:max-content!important;padding-inline:clamp(6px,1.4vw,13px)!important;gap:5px;white-space:nowrap}\n@media(max-width:520px){html body #comp-filter.mt-track button{padding-inline:4px!important;font-size:clamp(10px,2.9vw,12px)!important;gap:3px}}\n@media(max-width:350px){html body #comp-filter.mt-track button img{display:none}}\n@media(prefers-reduced-motion:reduce){html body .mt-track[data-sliding] .mt-glider{scale:none}}\n";document.head.append(style);
// Ignore implicit touch capture transfer from a child to its parent.
document.addEventListener("lostpointercapture",e=>{const bar=e.target.closest?.(".mt-app-dock,#mt-album-filters");if(bar&&bar!==e.target&&bar.hasPointerCapture(e.pointerId))e.stopPropagation()},true);
})();
(()=>{
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
const ns='http://www.w3.org/2000/svg';
const defs=document.createElementNS(ns,'svg');
defs.setAttribute('width',0);defs.setAttribute('height',0);defs.style.position='absolute';defs.setAttribute('aria-hidden','true');document.body.append(defs);
// Signed distance to the rounded boundary gives the direction of refraction.
function lens(el,id){
 if(!window.chrome || !CSS.supports('backdrop-filter','url(#lens) blur(2px)'))return;
 const filter=document.createElementNS(ns,'filter');
 filter.id='mt-lens-'+id;
 filter.setAttribute('color-interpolation-filters','sRGB');
 filter.setAttribute('x','0%');filter.setAttribute('y','0%');filter.setAttribute('width','100%');filter.setAttribute('height','100%');
 filter.innerHTML='<feImage result="field" preserveAspectRatio="none" width="100%" height="100%"/><feDisplacementMap in="SourceGraphic" in2="field" scale="22" xChannelSelector="R" yChannelSelector="G"/>';
 defs.append(filter);
 new ResizeObserver(()=>{
 const w=el.offsetWidth,h=el.offsetHeight;if(!w||!h)return;
 const r=Math.min(w/2,h/2,parseFloat(getComputedStyle(el).borderTopLeftRadius)||20);
 const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
 const ctx=canvas.getContext('2d'),im=ctx.createImageData(w,h);
 for(let i=0;i<w*h;i++){
 const x=i%w+.5-w/2,y=Math.floor(i/w)+.5-h/2;
 const a=Math.max(0,Math.abs(x)-w/2+r),b=Math.max(0,Math.abs(y)-h/2+r),d=Math.hypot(a,b);
 const k=d?114*Math.pow(Math.max(0,1-Math.abs(r-d)/Math.min(13,r)),1.6)/d:0;
 im.data.set([128-Math.sign(x)*a*k,128-Math.sign(y)*b*k,128,255],4*i)
 }
 ctx.putImageData(im,0,0);filter.firstChild.setAttribute('href',canvas.toDataURL());
 el.style.setProperty('--lens','url(#'+filter.id+')')
 }).observe(el)
}
function track(el){
 let drag=null,ignoreUntil=0;
 const choices=()=>Array.from(el.querySelectorAll('button:not(:disabled)')).filter(b=>b.offsetWidth);
 function follow(e){
  if(!drag||drag.id!==e.pointerId)return;
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(!drag.moved){
   if(Math.abs(dy)>Math.abs(dx)&&Math.abs(dy)>6){drag=null;sync();return}
   if(Math.abs(dx)<5)return;
   drag.moved=true;el.dataset.sliding='';
   try{el.setPointerCapture(e.pointerId)}catch{}
  }
  const rect=el.getBoundingClientRect(),x=e.clientX-rect.left-el.clientLeft;
  const buttons=choices();
  const chosen=buttons.find(b=>x<=b.offsetLeft+b.offsetWidth+1)||buttons.at(-1);
  if(!chosen)return;
  drag.choice=chosen;
  const w=chosen.offsetWidth,left=Math.max(3,Math.min(el.clientWidth-w-3,x-w/2));
  slider.style.width=w+'px';slider.style.height=chosen.offsetHeight+'px';
  slider.style.transform='translate3d('+left+'px,'+chosen.offsetTop+'px,0)';
 }
 function stop(e,cancel){
  if(!drag||e.pointerId!==drag.id)return;
  if(!cancel)follow(e);
  const chosen=drag?.choice;drag=null;delete el.dataset.sliding;
  if(chosen&&!cancel){ignoreUntil=performance.now()+450;chosen.click()}
  sync()
 }
 el.addEventListener('dragstart',e=>e.preventDefault());
 el.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0||drag)return;
  ignoreUntil=0;drag={x:e.clientX,y:e.clientY,id:e.pointerId}
 });
 window.addEventListener('pointermove',follow,{passive:true});
 window.addEventListener('pointerup',e=>stop(e,false));
 window.addEventListener('pointercancel',e=>stop(e,true));
 el.addEventListener('lostpointercapture',e=>{if(e.target===el)stop(e,true)});
 el.addEventListener('click',e=>{
  if(e.isTrusted&&e.detail&&performance.now()<ignoreUntil){e.preventDefault();e.stopImmediatePropagation()}
 },true);
 const slider=document.createElement('span');slider.className='mt-glider';slider.ariaHidden='true';el.classList.add('mt-track');el.prepend(slider);
 function sync(){
 const active=el.querySelector('button[aria-pressed=true],button.active');
 if(!active?.offsetWidth)return;
 slider.style.width=active.offsetWidth+'px';slider.style.height=active.offsetHeight+'px';
 slider.style.transform='translate3d('+active.offsetLeft+'px,'+active.offsetTop+'px,0)';
 if(!slider.classList.contains('ready'))requestAnimationFrame(()=>slider.classList.add('ready'))
 }
 const ro=new ResizeObserver(sync);ro.observe(el);el.querySelectorAll('button').forEach(b=>ro.observe(b));
 new MutationObserver(sync).observe(el,{subtree:true,attributes:true,attributeFilter:['aria-pressed']});sync()
}
document.querySelectorAll('.mt-app-dock,.mt-app-more-panel,.topbar,#inicio .hero-bottom,#inicio .pill.light,#mt-album-filters,#mvp-tabs,#comp-filter,#mt-cr-filter').forEach((el,i)=>{
 el.classList.add('mt-optic');
 if(el.matches('.mt-app-dock,#inicio a'))lens(el,i);
 if(el.matches('#mvp-tabs,#comp-filter,#mt-cr-filter'))track(el);
 function light(e){
 if(reduced.matches)return;
 const r=el.getBoundingClientRect();
 el.style.setProperty('--gx',e.clientX-r.left+'px');el.style.setProperty('--gy',e.clientY-r.top+'px')
 }
 el.addEventListener('pointermove',light,{passive:true});el.addEventListener('pointerdown',light,{passive:true});
 el.addEventListener('pointerleave',()=>{el.style.removeProperty('--gx');el.style.removeProperty('--gy')})
})

// MT Web · reuse the app material while retaining browser navigation.
;(()=>{
 const html=document.documentElement,header=document.querySelector('.topbar'),nav=header?.querySelector('.nav'),links=nav?.querySelector('#navlinks'),menu=nav?.querySelector('#menu');
 if(!links||!menu||!header.classList.contains('mt-optic'))return;
 const style=document.createElement('style');
 style.textContent=`
html:not(.mt-app-mode) body .topbar.mt-optic{
 background:none!important;border:0!important;box-shadow:none!important;
 -webkit-backdrop-filter:none!important;backdrop-filter:none!important;
 padding:10px max(10px,env(safe-area-inset-right)) 8px max(10px,env(safe-area-inset-left));pointer-events:none
}
html:not(.mt-app-mode) .topbar .nav{position:relative;isolation:isolate;width:min(1280px,100%);padding:0 11px 0 15px;height:60px;gap:12px;pointer-events:auto}
.web-glass,.web-selection{display:none;pointer-events:none}
html:not(.mt-app-mode) .web-glass{display:block;position:absolute;inset:0;border-radius:999px;z-index:-1;--milk:color-mix(in srgb,var(--fog) 72%,transparent)}
html:not(.mt-app-mode) .topbar .brand img{border-radius:50%;width:36px;height:36px}
html:not(.mt-app-mode) .topbar .nav-actions{gap:5px}
html:not(.mt-app-mode) .topbar :is(.theme-toggle,.menu){
 border:1px solid var(--rim);border-radius:50%;width:40px;height:40px;line-height:1;padding:0;background:var(--drop);box-shadow:inset 0 1px 2px var(--gleam),0 2px 6px #11122210
}
html:not(.mt-app-mode) .topbar .menu[aria-expanded=true]{background:var(--ink);color:var(--paper)}
html:not(.mt-app-mode) .topbar .navlinks a{color:var(--ink);font-weight:560;white-space:nowrap;border-radius:22px;transition:background .18s,color .18s}
html:not(.mt-app-mode) .topbar .navlinks a[aria-current]{color:var(--focus);font-weight:700}
html:not(.mt-app-mode) .topbar .navlinks a:hover{background:#9992}
@media(min-width:1141px){
 html:not(.mt-app-mode) .topbar .navlinks{position:relative;display:flex;gap:1px;isolation:isolate;touch-action:pan-y pinch-zoom;user-select:none;-webkit-user-select:none}
 html:not(.mt-app-mode) .topbar .navlinks a{padding:12px clamp(7px,.81vw,12px);touch-action:pan-y pinch-zoom;-webkit-user-drag:none}
 html:not(.mt-app-mode) .topbar .menu{display:none}
 html:not(.mt-app-mode) .web-selection{display:block;position:absolute;inset:0 auto 0 0;z-index:-1;will-change:transform;width:0;border-radius:999px;background:linear-gradient(145deg,#ffffff30,transparent 56%,#ffffff15),var(--drop);box-shadow:inset 0 1px 1px var(--gleam),inset 0 -1px 2px #ffffff57,0 2px 7px #14182921;border:1px solid var(--rim)}
}
@media(prefers-reduced-motion:no-preference){
 .web-selection.settled{transition:transform .39s cubic-bezier(.2,.9,.21,1.12),width .32s ease}
 .web-selection.dragging{transition:none;scale:1.015 1.09}
}
`;
 document.head.append(style);
 const glass=document.createElement('i'),pill=document.createElement('i');
 glass.className='web-glass mt-optic';pill.className='web-selection';
 for(const el of [glass,pill])el.setAttribute('aria-hidden','true');
 nav.prepend(glass);links.prepend(pill);lens(glass,'web');
 nav.addEventListener('pointermove',e=>{
  if(app()||reduced.matches)return;
  const r=nav.getBoundingClientRect();
  glass.style.setProperty('--gx',(e.clientX-r.left)+'px');glass.style.setProperty('--gy',(e.clientY-r.top)+'px')
 },{passive:true});
 nav.addEventListener('pointerleave',()=>{glass.style.setProperty('--gx','18%');glass.style.setProperty('--gy','-22%')});
 const small=matchMedia('(max-width:1140px)'),standalone=matchMedia('(display-mode: standalone)'),app=()=>html.classList.contains('mt-app-mode'),items=[...links.querySelectorAll('a')];
 function layout(){
  const installed=standalone.matches||navigator.standalone===true;
  const compact=small.matches||installed;
  if(!compact&&document.querySelector('[data-app-more][aria-expanded=true]'))document.querySelector('.mt-app-more-close')?.click();
  html.classList.toggle('mt-app-mode',compact);
  if(!compact)html.classList.remove('mt-dock-side');
 }
 layout();
 standalone.addEventListener('change',()=>{layout();sync()});
 let drag,ignore=0;
 function sync(){
  if(app()){drag=null;return}

  const active=items.find(a=>a.hash&&a.hash===location.hash)||items.find(a=>a.classList.contains('current'))||items[0];
  for(const a of items)if(a===active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
  if(small.matches||drag)return;
  pill.style.width=active.offsetWidth+'px';pill.style.transform='translateX('+active.offsetLeft+'px)';
  requestAnimationFrame(()=>pill.classList.add('settled'))
 }
 window.addEventListener('hashchange',sync);small.addEventListener('change',()=>{layout();sync()});
 new ResizeObserver(sync).observe(links);
 links.addEventListener('click',e=>{if(e.isTrusted&&e.detail&&performance.now()<ignore){e.preventDefault();e.stopImmediatePropagation();ignore=0;return}},true);
 links.addEventListener('pointerdown',e=>{
  if(app()||small.matches||!e.isPrimary||e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  ignore=0;drag={id:e.pointerId,x:e.clientX,y:e.clientY}
 });
 links.addEventListener('dragstart',e=>{if(drag)e.preventDefault()});
 window.addEventListener('pointermove',e=>{
  if(!drag||drag.id!==e.pointerId)return;
  if(!drag.choice){
   if(Math.abs(e.clientY-drag.y)>Math.abs(e.clientX-drag.x)+5){drag=null;return}
   if(Math.abs(e.clientX-drag.x)<6)return;
   try{links.setPointerCapture(e.pointerId)}catch{}
   pill.classList.add('dragging')
  }
  const x=e.clientX-links.getBoundingClientRect().left,visible=items.filter(a=>a.offsetWidth);
  const target=visible.find(a=>a.offsetLeft+a.offsetWidth>=x)||visible.at(-1);
  if(!target)return;
  drag.choice=target;const w=target.offsetWidth;
  pill.style.width=w+'px';pill.style.transform='translateX('+Math.max(0,Math.min(x-w/2,links.clientWidth-w))+'px)'
 });
 function end(e){
  if(!drag||drag.id!==e.pointerId)return;
  const choice=drag.choice;drag=null;pill.classList.remove('dragging');
  if(choice&&e.type==='pointerup'){ignore=performance.now()+400;choice.click()}
  sync()
 }
 window.addEventListener('pointerup',end);window.addEventListener('pointercancel',end);
 links.addEventListener('lostpointercapture',e=>{if(e.target===links)end(e)});
 sync()
})();

})();
