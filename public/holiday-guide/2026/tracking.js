(()=>{
 const q=new URLSearchParams(location.search),sources=['instagram','facebook','google','direct','website'],contents=['group-toronto-for-families','group-ontario-day-trips-guide','group-bradford-newmarket-barrie-classified','group-pages-of-scugog','group-eg-sports-community-culture','group-aurora-in-the-loop','group-north-durham-buy-sell-network','group-strictly-events-georgina','group-jacksons-point-community','group-whats-up-newmarket','group-local-to-port-perry','group-newmarket-whats-happening','group-aurora-newmarket-small-businesses','group-connect-georgina','group-simcoe-landing-buddies','group-connecting-uxbridge','group-eg-whats-happening','group-stouffville-community-chat','group-aurora-community-connection','insights','community','bio','reel','page','group-golf-lovers-toronto-gta','group-fun-things-toronto','group-affordable-golf-ontario','group-small-business-toronto','group-gta-business-community','group-north-york','group-first-time-homebuyer-ontario','group-toronto-buy-sell-marketplace','group-real-estate-toronto-gta','group-local-business-toronto','group-gta-business-networking','toronto-regional-small-business','toronto-business-owners','group-toronto-deals-classifieds','group-toronto-gta-buy-sell','group-toronto-buy-sell-687726'];
 let ref;try{ref=new URL(document.referrer)}catch{}
 const host=ref?.hostname||'';
 const source=q.get('utm_source')||(host==='northsidegta.ca'||host==='www.northsidegta.ca'?'website':/(^|\.)facebook\.com$|(^|\.)fb\.com$/.test(host)?'facebook':/(^|\.)instagram\.com$/.test(host)?'instagram':/(^|\.)google\.[a-z.]+$/.test(host)?'google':host?'other':'direct');
 const placement=q.get('utm_content')||(source==='website'&&/^\/insights(?:\/|$)/.test(ref?.pathname)?'insights':source==='website'&&/^\/community(?:\/|$)/.test(ref?.pathname)?'community':'unassigned');
 const a={source:sources.includes(source)?source:'other',content:contents.includes(placement)?placement:'unassigned',test:q.get('ns_test')==='1'||location.hostname!=='northsidegta.ca'&&location.hostname!=='www.northsidegta.ca'};
 window.holidayAttribution=a;
 try{if(a.test)sessionStorage.setItem('holiday-test','1');a.test=a.test||sessionStorage.getItem('holiday-test')==='1'}catch{}
 const permitted=!(navigator.doNotTrack==='1'||navigator.globalPrivacyControl),seen=new Set(),id=crypto.randomUUID();
 function send(event){if(!permitted||seen.has(event))return;seen.add(event);fetch('/api/holiday-guide-metrics',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({event,id,...a}),keepalive:true}).catch(()=>{});}
 function visit(){if(document.visibilityState==='visible')send('page_view');}
 document.addEventListener('visibilitychange',visit);visit();document.querySelector('#holiday-form').addEventListener('input',()=>send('form_start'),{once:true});
})();

