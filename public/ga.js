(function(){
  var ID='G-RNXD24VR42', KEY='sp-consent-v1';
  window.dataLayer=window.dataLayer||[];
  function gtag(){dataLayer.push(arguments)}
  window.gtag=gtag;
  gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});
  var c=null; try{c=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}
  function apply(on){gtag('consent','update',{analytics_storage:on?'granted':'denied'})}
  if(c) apply(!!c.analytics);
  var s=document.createElement('script'); s.async=true; s.src='https://www.googletagmanager.com/gtag/js?id='+ID; document.head.appendChild(s);
  gtag('js',new Date()); gtag('config',ID,{allow_google_signals:false,allow_ad_personalization_signals:false});
  function banner(){
    if(document.getElementById('sp-cb')) return;
    var d=document.createElement('div'); d.id='sp-cb'; d.className='cookiebar no-print'; d.setAttribute('role','dialog'); d.setAttribute('aria-label','Cookie consent');
    d.innerHTML='<p>Anonymous analytics cookies only with your OK. No ads. <a href="/privacy/">Privacy</a></p><div><button type="button" class="btn sm" data-c="1">Accept</button><button type="button" class="btn sm ghost2" data-c="0">Decline</button></div>';
    d.addEventListener('click',function(ev){var v=ev.target.getAttribute('data-c');if(v===null)return;var on=v==='1';try{localStorage.setItem(KEY,JSON.stringify({analytics:on,ts:Date.now()}))}catch(e){}apply(on);d.remove()});
    document.body.appendChild(d);
  }
  function init(){ if(!c) banner(); document.querySelectorAll('[data-cookie-settings]').forEach(function(b){b.addEventListener('click',function(e){e.preventDefault();banner()})}); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();

/* affiliate_click / clic_amazon: every click (left, middle, keyboard) on an Amazon link -> GA4, beacon transport */
(function(){
  function isAmz(h){try{var x=new URL(h,location.href).hostname.toLowerCase();return /(^|\.)amazon\.[a-z.]+$/.test(x)||/(^|\.)amzn\.(to|asia|com|eu)$/.test(x)}catch(e){return false}}
  function asin(h){var m=h.match(/\/(?:dp|gp\/product)\/([A-Z0-9]{10})(?![A-Z0-9])/i);return m?m[1].toUpperCase():''}
  function pname(a){var n=a.getAttribute('data-product')||'';if(!n){var b=a.closest('.pick, .gear-card, .card, tr, li, [data-product-box]');if(b){var h=b.querySelector('h3, h4, strong, td');if(h)n=h.textContent}}return (n||'').replace(/\s+/g,' ').trim().slice(0,100)}
  var last=0;
  function on(e){var a=e.target&&e.target.closest&&e.target.closest('a[href]');if(!a||!isAmz(a.href))return;if(e.type==='auxclick'&&e.button!==1)return;var t=Date.now();if(t-last<300)return;last=t;if(typeof window.gtag!=='function')return;
    var p={link_url:a.href,link_domain:new URL(a.href).hostname,asin:asin(a.href),product_name:pname(a),page_path:location.pathname,link_text:(a.textContent||'').replace(/\s+/g,' ').trim().slice(0,100),outbound:true,transport_type:'beacon'};
    window.gtag('event','affiliate_click',p);window.gtag('event','clic_amazon',p)}
  document.addEventListener('click',on,true);document.addEventListener('auxclick',on,true);
})();
