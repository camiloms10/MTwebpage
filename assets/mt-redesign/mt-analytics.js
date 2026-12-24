/* Madrid Total — Google Analytics 4, public production pages only. */
(() => {
  'use strict';
  const id = 'G-7T6NTEF9ML';
  const key = 'mt-analytics-consent-v1';
  const allowed = new Set(['/', '/index.html', '/newsletter.html', '/newsletter-post.html']);
  if (!['madridtotal.mx','www.madridtotal.mx'].includes(location.hostname) || !allowed.has(location.pathname)) return;
  const sections = new Set(['inicio','quien-soy','mvps','premios','entrenadores','redes','impacto','colaboraciones','fantasy']);
  let started = false;
  let lastSection = '';
  let panel;
  const disableKey = 'ga-disable-' + id;
  function readChoice() {
    try {
      const value = JSON.parse(localStorage.getItem(key));
      return value && value.expires > Date.now() && ['yes','no'].includes(value.choice) ? value.choice : null;
    } catch (_) { return null; }
  }
  function saveChoice(choice) {
    try { localStorage.setItem(key, JSON.stringify({choice, expires:Date.now()+180*86400000})); } catch (_) {}
  }
  function publicUrl() {
    const url = new URL(location.origin + location.pathname);
    const params = new URLSearchParams(location.search);
    for (const name of ['utm_source','utm_medium','utm_campaign','utm_content','utm_term','utm_id']) {
      const value=params.get(name);
      if (value && !value.includes('@')) url.searchParams.set(name,value.slice(0,120));
    }
    if (location.pathname==='/newsletter-post.html') {
      const slug=params.get('slug');
      if (slug && /^[a-z0-9-]{1,120}$/i.test(slug)) url.searchParams.set('slug',slug);
    }
    const hash=location.hash.slice(1).toLowerCase();
    if (sections.has(hash)) url.hash=hash;
    return url.href;
  }
  function publicReferrer() {
    try {
      const url = new URL(document.referrer);
      if (['madridtotal.mx','www.madridtotal.mx'].includes(url.hostname) && !allowed.has(url.pathname)) return '';
      return url.origin + url.pathname;
    } catch (_) { return ''; }
  }
  function sectionView() {
    if (!started || window[disableKey] || !['/','/index.html'].includes(location.pathname)) return;
    const hash = location.hash.slice(1).toLowerCase() || 'inicio';
    if (!sections.has(hash) || hash===lastSection) return;
    lastSection=hash;
    window.gtag('event','mt_section_view',{section:hash,page_location:publicUrl()});
  }
  function start() {
    if (started) return;
    started = true;
    window[disableKey] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
    const defaults={analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'};
    window.gtag('consent','default',defaults);
    window.gtag('consent','update',{...defaults,analytics_storage:'granted'});
    window.gtag('js',new Date());
    window.gtag('config',id,{cookie_expires:15552000,cookie_update:false,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:publicUrl(),page_referrer:publicReferrer()});
    const script=document.createElement('script');
    script.async=true;
    script.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(id);
    document.head.appendChild(script);
    sectionView();
    window.addEventListener('hashchange',sectionView);
  }
  function clearAnalyticsCookies() {
    const names=document.cookie.split(';').map(s=>s.split('=')[0].trim()).filter(n=>n==='_ga'||n.startsWith('_ga_'));
    for(const name of names) for(const domain of ['', '; domain='+location.hostname, '; domain=.madridtotal.mx']) {
      document.cookie=name+'=; Max-Age=0; path=/; SameSite=Lax; Secure'+domain;
    }
  }
  function choose(choice) {
    saveChoice(choice);
    panel.hidden=true;
    if(choice==='yes') start();
    else {
      window[disableKey]=true;
      clearAnalyticsCookies();
      if(started) location.reload();
    }
  }
  function setup() {
    if(document.getElementById('mt-analytics-notice')) return;
    const style=document.createElement('style');
    style.textContent='#mt-analytics-notice[hidden]{display:none!important}#mt-analytics-notice{position:fixed;z-index:9999;right:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));width:min(390px,calc(100% - 32px));box-sizing:border-box;padding:18px;border:1px solid #7774;border-radius:20px;background:#fafafa;color:#202124;box-shadow:0 8px 35px #0003;font:14px/1.5 system-ui,sans-serif;text-align:left}html.mt-app-mode #mt-analytics-notice{bottom:calc(105px + env(safe-area-inset-bottom,0px))}html[data-theme=dark] #mt-analytics-notice{background:#232326;color:#f5f5f7}@media(prefers-color-scheme:dark){html:not([data-theme]) #mt-analytics-notice{background:#232326;color:#f5f5f7}}#mt-analytics-notice h2{font:700 18px/1.3 system-ui,sans-serif;margin:0 0 6px;color:inherit;letter-spacing:normal;text-transform:none}#mt-analytics-notice p{margin:0 0 10px;color:inherit;font:inherit}#mt-analytics-notice a{color:inherit;text-decoration:underline}#mt-analytics-notice .mt-consent-actions{display:flex;gap:8px;margin-top:12px}#mt-analytics-notice button{flex:1;min-height:42px;padding:8px 10px;border:1px solid #8888;border-radius:12px;background:transparent;color:inherit;font:600 13px/1.3 system-ui,sans-serif;letter-spacing:normal;text-transform:none;box-shadow:none;cursor:pointer}#mt-analytics-manage{display:inline-block;appearance:none;background:none;border:0;padding:5px 0;color:inherit;font:inherit;text-transform:none;letter-spacing:normal;box-shadow:none;cursor:pointer;text-decoration:underline}';
    document.head.appendChild(style);
    panel=document.createElement('aside');
    panel.id='mt-analytics-notice';
    panel.setAttribute('aria-label','Preferencias de analítica');
    panel.hidden=true;
    panel.innerHTML='<h2>Cookies de analítica</h2><p>Usamos Google Analytics para entender cómo se utiliza Madrid Total. Con tu permiso, Google puede guardar cookies de medición durante un máximo de seis meses. No usamos esta etiqueta para publicidad. Puedes cambiar tu decisión en cualquier momento.</p><p><a href="https://policies.google.com/technologies/partner-sites?hl=es" target="_blank" rel="noopener noreferrer">Cómo utiliza Google los datos</a></p><div class="mt-consent-actions"><button type="button" data-choice="no">Rechazar</button><button type="button" data-choice="yes">Aceptar</button></div>';
    document.body.appendChild(panel);
    panel.querySelectorAll('[data-choice]').forEach(btn=>btn.addEventListener('click',()=>choose(btn.dataset.choice)));
    const manage=document.createElement('button');
    manage.type='button';manage.id='mt-analytics-manage';manage.textContent='Preferencias de cookies';
    manage.addEventListener('click',()=>{panel.hidden=false;panel.querySelector('button').focus();});
    const footer=document.querySelector('footer');
    if(footer){const holder=document.createElement('div');holder.style.cssText='padding:8px 16px;text-align:center';holder.appendChild(manage);footer.appendChild(holder);}
    else document.body.appendChild(manage);
    const choice=readChoice();
    if(choice==='yes') start();
    else if(choice==='no') {window[disableKey]=true;clearAnalyticsCookies();}
    else panel.hidden=false;
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',setup,{once:true});
  else setup();
})();
