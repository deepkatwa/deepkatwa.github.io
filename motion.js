/* Motion and interactive performance panel. Core content works without animation. */
(() => {
  'use strict';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const metrics = {
    ops: {title:'Operational turnaround', value:'75%', qualifier:'up to', ring:'−75%', change:75, after:25, description:'Reduction in manual turnaround times through technology-led automation.', note:'Illustrative index of maximum reported reduction (before = 100).'},
    funnel:{title:'Customer journey', value:'−12%', qualifier:'', ring:'−12%', change:12, after:88, description:'Reduced funnel drop-off through customer journey analysis and targeted UX improvements.', note:'Illustrative relative comparison (before = 100).'},
    search:{title:'Product discovery',value:'+18%',qualifier:'',ring:'+18%',change:18,after:118,description:'Improved product-search click-through rate through on-site discovery optimization using Algolia.',note:'Illustrative relative comparison (before = 100).'},
    session:{title:'Customer engagement',value:'+9%',qualifier:'',ring:'+9%',change:9,after:109,description:'Increased session duration through on-site product discovery optimization.',note:'Illustrative relative comparison (before = 100).'}
  };
  const metricTabs = Array.from(document.querySelectorAll('.metric-selector [role=tab]'));
  const panel = document.getElementById('metric-panel');
  function setMetric(tab, focus) {
    const data=metrics[tab.dataset.metric];
    if(!data||!panel)return;
    metricTabs.forEach(t=>{
      t.setAttribute('aria-selected',String(t===tab));
      t.tabIndex=t===tab?0:-1;
    });
    panel.setAttribute('aria-labelledby',tab.id);
    const content={'metric-title':data.title,'metric-value':data.value,'metric-qualifier':data.qualifier,'ring-value':data.ring,'metric-description':data.description,'after-index':data.after,'chart-note':data.note};
    for(const [key,value] of Object.entries(content))document.getElementById(key).textContent=value;
    const max=Math.max(100,data.after);
    document.getElementById('before-bar').style.width=(100/max*100)+'%';
    document.getElementById('after-bar').style.width=(data.after/max*100)+'%';
    document.querySelector('.metric-ring').style.setProperty('--ring-angle',(data.change*3.6)+'deg');
    document.getElementById('metric-chart').setAttribute('aria-label','Illustrative comparison: before 100, after '+data.after);
    if(!reduce.matches) {
      panel.querySelector('.metric-layout').animate(
        [{opacity:.55,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],
        {duration:280,easing:'ease-out'}
      );
    }
    if(focus)tab.focus();
  }
  metricTabs.forEach((tab,index)=>{
    tab.addEventListener('click',()=>setMetric(tab,false));
    tab.addEventListener('keydown',e=>{
      let next;
      if(e.key==='ArrowRight'||e.key==='ArrowDown')next=(index+1)%metricTabs.length;
      else if(e.key==='ArrowLeft'||e.key==='ArrowUp')next=(index-1+metricTabs.length)%metricTabs.length;
      else if(e.key==='Home')next=0;
      else if(e.key==='End')next=metricTabs.length-1;
      if(next!==undefined){e.preventDefault();setMetric(metricTabs[next],true)}
    });
  });
  function count(element) {
    const goal=Number(element.dataset.count);
    if(!Number.isFinite(goal)||reduce.matches)return;
    const start=performance.now();
    function tick(t){
      const progress=Math.min(1,(t-start)/700);
      element.textContent=Math.round(goal*(1-Math.pow(1-progress,3)));
      if(progress<1&&!reduce.matches)requestAnimationFrame(tick);
      else element.textContent=goal;
    }
    requestAnimationFrame(tick);
  }
  if(!reduce.matches && 'IntersectionObserver' in window) {
    const revealEls=Array.from(document.querySelectorAll('.section-heading,.impact-card,.timeline-row,.role-panel,.toolbox,.education-layout>div,.contact-inner>div'));
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(!entry.isIntersecting)return;
        const target=entry.target;
        target.classList.add('visible');
        target.querySelectorAll('[data-count]').forEach(count);
        observer.unobserve(target);
      });
    },{threshold:.035,rootMargin:'0px 0px -15px 0px'});
    revealEls.forEach(el=>{
      el.classList.add('reveal');
      const siblingCards=Array.from(el.parentElement.children).filter(e=>e.classList.contains('impact-card'));
      if(siblingCards.includes(el))el.style.setProperty('--delay',siblingCards.indexOf(el)*85+'ms');
      observer.observe(el);
    });
    document.documentElement.classList.add('motion-ready');
  }
  const rolePanel=document.querySelector('.role-panel');
  const roleTabs=document.querySelector('.role-selector');
  if(rolePanel&&roleTabs&&'MutationObserver' in window) {
    const observer=new MutationObserver(changes=>{
      if(reduce.matches||!changes.some(x=>x.target.getAttribute('aria-selected')==='true'))return;
      rolePanel.classList.remove('is-changing');
      requestAnimationFrame(()=>requestAnimationFrame(()=>{
        rolePanel.classList.add('is-changing');
      }));
    });
    observer.observe(roleTabs,{subtree:true,attributes:true,attributeFilter:['aria-selected']});
  }
  if(fine.matches&&!reduce.matches){
    document.querySelectorAll('.hero-visual,.impact-card').forEach(card=>{
      card.addEventListener('pointermove',e=>{
        const b=card.getBoundingClientRect();
        card.style.setProperty('--x',(e.clientX-b.left)+'px');
        card.style.setProperty('--y',(e.clientY-b.top)+'px');
      },{passive:true});
    });
  }
  const navbar=Array.from(document.querySelectorAll('.topbar nav a'));
  const progress=document.querySelector('.scroll-progress');
  const sections=navbar.map(link=>({link,el:document.getElementById(link.hash.slice(1))})).filter(x=>x.el);
  let queued=false;
  function updateScroll(){
    queued=false;
    const total=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);
    if(progress)progress.style.transform='scaleX('+Math.min(1,window.scrollY/total)+')';
    let current=null;
    for(const item of sections){if(item.el.getBoundingClientRect().top<=150)current=item;}
    if(window.scrollY>=total-8)current=sections.at(-1);
    sections.forEach(({link})=>{
      const active=link===current?.link;
      link.classList.toggle('active',active);
      if(active)link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(updateScroll)}},{passive:true});
  window.addEventListener('resize',updateScroll,{passive:true});
  updateScroll();
})();
