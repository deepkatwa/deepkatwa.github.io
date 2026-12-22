/* Analytics for Deep Katwa's portfolio; no advertising or personal identifiers. */
(() => {
  'use strict';
  const measurementId = 'G-3CZ6SBCS48';
  const preferenceKey = 'dk_analytics_preference_v1';
  let preference;
  try { preference = localStorage.getItem(preferenceKey); } catch {}
  let started = false;
  const resume = location.pathname.endsWith('/resume.html');

  function send(event) {
    if (started && preference === 'allow' && typeof window.gtag === 'function') {
      window.gtag('event', event, {send_to: measurementId});
    }
  }
  function startAnalytics() {
    if (started || preference !== 'allow') return;
    started = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function(){window.dataLayer.push(arguments);};
    window.gtag('consent','default',{
      analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'
    });
    window.gtag('js',new Date());
    window.gtag('config',measurementId,{
      allow_google_signals:false,
      allow_ad_personalization_signals:false,
      page_location:location.origin+location.pathname,
      page_referrer:document.referrer ? new URL(document.referrer).origin : ''
    });
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id='+measurementId;
    document.head.append(script);
    if(resume) send('resume_view');
  }
  function setPreference(value) {
    preference = value;
    try {localStorage.setItem(preferenceKey,value);} catch {}
    panel.hidden = true;
    if(value==='allow') startAnalytics();
    else if(started) {
      window.gtag('consent','update',{analytics_storage:'denied'});
      window['ga-disable-'+measurementId] = true;
      for(const entry of document.cookie.split(';')){
        const key=entry.split('=')[0].trim();
        if(key==='_ga'||key.startsWith('_ga_')) document.cookie=key+'=; Max-Age=0; Path=/; SameSite=Lax';
      }
      location.reload();
    }
  }
  const style=document.createElement('style');
  style.textContent=`
    .dk-analytics-panel { position:fixed; z-index:999; bottom:16px; left:16px; right:16px; max-width:460px; margin-left:auto; background:#fff; color:#142337; border:1px solid #cbd5dc; border-radius:10px; padding:16px; box-shadow:0 6px 25px #111d2e28; font:14px/1.5 system-ui,sans-serif }
    .dk-analytics-panel[hidden]{display:none}
    .dk-analytics-panel p{margin:0 0 12px}
    .dk-analytics-panel button{font:600 14px/1.3 system-ui,sans-serif;border:1px solid #142337;border-radius:6px;padding:9px 12px;margin:0 6px 4px 0;cursor:pointer;background:white;color:#142337}
    .dk-analytics-panel button.dk-allow{background:#142337;color:white}
    .dk-privacy-control{display:block;margin:10px auto; padding:6px 12px;border:0;background:transparent;color:inherit;font:14px/1.4 system-ui,sans-serif;text-decoration:underline;cursor:pointer}
    .dk-analytics-panel a{text-decoration:underline;color:#2756a8}
    @media print{.dk-analytics-panel,.dk-privacy-control{display:none!important}}
  `;
  document.head.append(style);
  const panel = document.createElement('aside');
  panel.className='dk-analytics-panel';
  panel.setAttribute('aria-label','Analytics preferences');
  panel.hidden = preference==='allow'||preference==='deny';
  panel.innerHTML='<p><strong>Analytics preferences</strong></p><p>Optional Google Analytics helps me understand visits and engagement. No advertising tracking is enabled. <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">How Google uses data</a>.</p><button type="button" class="dk-allow">Allow analytics</button><button type="button" class="dk-deny">Decline</button>';
  panel.querySelector('.dk-allow').addEventListener('click',()=>setPreference('allow'));
  panel.querySelector('.dk-deny').addEventListener('click',()=>setPreference('deny'));
  document.body.append(panel);
  const manage=document.createElement('button');
  manage.className='dk-privacy-control';
  manage.type='button';
  manage.textContent='Analytics preferences';
  manage.addEventListener('click',()=>{panel.hidden=!panel.hidden;if(!panel.hidden)panel.querySelector('button').focus();});
  (document.querySelector('footer')||document.body).append(manage);
  if(preference==='allow') startAnalytics();
  document.addEventListener('click',e=>{
    const link=e.target.closest('a');
    const button=e.target.closest('button');
    if(link){
      const href=link.getAttribute('href')||'';
      if(href.startsWith('mailto:'))send('contact_click');
      else if(href.includes('linkedin.com/in/deep-katwa'))send('linkedin_click');
      else if(href.endsWith('resume.html'))send('resume_click');
    } else if(button?.id==='copy-email')send('contact_copy');
    else if(resume && button?.textContent.includes('Print / Save PDF'))send('resume_print');
  });
})();
