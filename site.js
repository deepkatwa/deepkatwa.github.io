const roles = {
 commerce:{label:'Digital commerce & retail',title:'Improve how an online storefront performs.',copy:'Experience across merchandising, pricing, promotional execution, site operations and product discovery at Tira and Nykaa.',metric:'+18%',proofTitle:'Product-search CTR',proof:'Improved on-site product discovery using Algolia.',tags:['Digital merchandising','Promotions','Site operations','CRO'],subject:'E-commerce Manager opportunity'},
 program:{label:'Program and project delivery',title:'Turn business requirements into delivered initiatives.',copy:'Coordinate product, growth, technology and site operations teams; track milestones, dependencies, implementation risks, QA and release readiness.',metric:'75%',proofTitle:'Up to 75% reduction in manual turnaround',proof:'Identified operational bottlenecks and implemented technology-led automation.',tags:['Program delivery','Stakeholder management','Business requirements','UAT'],subject:'Digital Program Manager opportunity'},
 product:{label:'Digital product operations',title:'Help product enhancements reach customers.',copy:'Support feature implementation, digital product discovery, requirements definition, customer journey improvements and cross-functional technology delivery.',metric:'+18%',proofTitle:'Product-search CTR',proof:'Optimized product discovery using Algolia.',tags:['Product operations','Feature implementation','Search','QA'],subject:'Digital Product Operations opportunity'},
 experience:{label:'Digital experience & conversion optimization',title:'Make customer journeys more effective.',copy:'Use funnel analytics, on-site search, A/B testing and personalization to identify friction and support engagement initiatives.',metric:'−12%',proofTitle:'Funnel drop-off',proof:'Analyzed the customer journey and supported targeted UX improvements.',tags:['CRO','Dynamic Yield','Funnel analytics','A/B testing'],subject:'Digital Experience or CRO opportunity'},
 transform:{label:'Digital transformation & process improvement',title:'Reduce manual work through technology.',copy:'Identify operational bottlenecks, coordinate technology implementation and develop tools and validation frameworks to improve execution accuracy.',metric:'75%',proofTitle:'Up to 75% reduction in turnaround',proof:'Implemented technology-led automation for manual operations.',tags:['Process automation','Operational efficiency','Technology implementation'],subject:'Digital Transformation opportunity'},
 analytics:{label:'E-commerce business & digital analytics',title:'Translate digital behavior into action.',copy:'Monitor digital performance, product discovery, conversion funnels and customer journeys. Apply advanced business analytics expertise developed through the completed diploma at IIM Ahmedabad.',metric:'+9%',proofTitle:'Session duration',proof:'Improved on-site discovery using Algolia.',tags:['SQL','GA4','Amplitude','Tableau','Power BI'],subject:'E-commerce Analytics opportunity'}
};
const tabs = Array.from(document.querySelectorAll('.role-selector [role=tab]'));
function setRole(tab, focus=false){
  const role=roles[tab.dataset.role];
  if(!role) return;
  tabs.forEach(t=>{t.setAttribute('aria-selected', String(t===tab));t.tabIndex=t===tab?0:-1});
  document.getElementById('role-detail').setAttribute('aria-labelledby',tab.id);
  for(const [id,val] of Object.entries({'role-label':role.label,'role-title':role.title,'role-copy':role.copy,'role-metric':role.metric,'role-proof-title':role.proofTitle,'role-proof':role.proof}))document.getElementById(id).textContent=val;
  const tags=document.getElementById('role-tags');tags.replaceChildren(...role.tags.map(label=>{const el=document.createElement('span');el.textContent=label;return el}));
  document.getElementById('role-email').href='mailto:deepkatwa.dk@gmail.com?subject='+encodeURIComponent(role.subject);
  if(focus)tab.focus();
}
tabs.forEach((tab,index)=>{
  tab.addEventListener('click',()=>setRole(tab));
  tab.addEventListener('keydown',event=>{
    let next;
    if(['ArrowDown','ArrowRight'].includes(event.key))next=(index+1)%tabs.length;
    if(['ArrowUp','ArrowLeft'].includes(event.key))next=(index+tabs.length-1)%tabs.length;
    if(event.key==='Home')next=0;if(event.key==='End')next=tabs.length-1;
    if(next!==undefined){event.preventDefault();setRole(tabs[next],true)}
  });
});
const menu=document.querySelector('.menu-toggle'),nav=document.getElementById('nav');
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));menu.setAttribute('aria-label',open?'Open navigation':'Close navigation');nav.classList.toggle('open',!open)});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');nav.classList.remove('open')}));
document.getElementById('copy-email').addEventListener('click',async()=>{const status=document.getElementById('copy-status');try{await navigator.clipboard.writeText('deepkatwa.dk@gmail.com');status.textContent='Email address copied.'}catch{status.textContent='deepkatwa.dk@gmail.com'}});
