(()=>{
 const q=new URLSearchParams(location.search),sources=['instagram','facebook','google','direct'],contents=['bio','reel','page','group-golf-lovers-toronto-gta','group-fun-things-toronto','group-affordable-golf-ontario','group-small-business-toronto','group-gta-business-community','group-north-york','group-first-time-homebuyer-ontario','group-toronto-buy-sell-marketplace','group-real-estate-toronto-gta','group-local-business-toronto','group-gta-business-networking','toronto-regional-small-business','toronto-business-owners','group-toronto-deals-classifieds','group-toronto-gta-buy-sell','group-toronto-buy-sell-687726'];
 const source=q.get('utm_source')||(!document.referrer?'direct':new URL(document.referrer).hostname.includes('google.')?'google':'other');
 const a={source:sources.includes(source)?source:'other',content:contents.includes(q.get('utm_content'))?q.get('utm_content'):'unassigned',test:q.get('ns_test')==='1'||location.hostname!=='northsidegta.ca'&&location.hostname!=='www.northsidegta.ca'};
 window.moveAttribution=a;
 const permitted=!(navigator.doNotTrack==='1'||navigator.globalPrivacyControl),seen=new Set(),id=crypto.randomUUID();
 function send(event){if(!permitted||seen.has(event))return;seen.add(event);fetch('/api/toronto-movers-metrics',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({event,id,...a}),keepalive:true}).catch(()=>{});}
 function visit(){if(document.visibilityState==='visible')send('page_view');}
 document.addEventListener('visibilitychange',visit);visit();document.querySelector('#move-form').addEventListener('input',()=>send('form_start'),{once:true});
})();
