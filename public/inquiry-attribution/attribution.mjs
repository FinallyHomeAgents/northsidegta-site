// Private candidate. Browser evidence is not independently verified acquisition.
export const TTL=30*60*1000;
export function safePage(value){try{const u=new URL(value);if(u.protocol!=='https:'||!['northsidegta.ca','www.northsidegta.ca'].includes(u.hostname)||u.port||u.username||u.password||u.pathname.length>350)return null;return 'https://northsidegta.ca'+(u.pathname==='/'?'/':u.pathname.replace(/\/$/,''));}catch{return null;}}
const channels=new Set(['google_referred','google_tagged_organic','paid_tagged','facebook','instagram','referral','unknown']);
const evidence=new Set(['referrer','recognized_link','utm','none']);
export function sourceAtArrival(href,referrer='',links=[]){
 const page=safePage(href);if(!page)return null;const u=new URL(href),p=u.searchParams;
 const unknown={channel:'unknown',evidence:'none',group:null};
 for(const k of ['utm_source','utm_medium','utm_campaign','utm_content'])if(p.getAll(k).length>1)return unknown;
 const source=(p.get('utm_source')||'').toLowerCase(),medium=(p.get('utm_medium')||'').toLowerCase();
 if(['gclid','dclid','gbraid','wbraid','msclkid'].some(k=>p.has(k))||['cpc','ppc','paid','paid_social','display'].includes(medium))return {channel:'paid_tagged',evidence:'utm',group:null};
 // Exact approved URL tag combination and destination; unknown group tags never become group labels.
 const match=links.find(l=>safePage(l.url)===page&&(l.placementOnly?['utm_source','utm_content']:['utm_source','utm_medium','utm_campaign','utm_content']).every(k=>new URL(l.url).searchParams.get(k)===p.get(k))&&source==='facebook'&&/^[-a-z0-9]{1,80}$/.test(l.id));
 if(match)return {channel:'facebook',evidence:'recognized_link',group:match.id};
 if(source==='google'&&medium==='organic')return {channel:'google_tagged_organic',evidence:'utm',group:null};
 if(['facebook','instagram'].includes(source)&&['social','organic_social','organic-social'].includes(medium))return {channel:source,evidence:'utm',group:null};
 if([...p.keys()].some(k=>k.startsWith('utm_')))return unknown;
 try{const r=new URL(referrer);if(!['https:','http:'].includes(r.protocol)||r.username||r.password)return unknown;
 const h=r.hostname.toLowerCase();if(['northsidegta.ca','www.northsidegta.ca'].includes(h))return unknown;
 if(['google.com','www.google.com','google.ca','www.google.ca'].includes(h))return {channel:'google_referred',evidence:'referrer',group:null};
 if(['facebook.com','www.facebook.com','m.facebook.com','l.facebook.com','lm.facebook.com'].includes(h))return {channel:'facebook',evidence:'referrer',group:null};
 return {channel:'referral',evidence:'referrer',group:null};
 }catch{return unknown;}
}
export function createAttributionJourney({clock=Date.now,links=[]}={}){
 let arrival=null;
 return {clear(){arrival=null;},visit(href,referrer=''){
 const page=safePage(href),at=clock();if(!page||!Number.isFinite(at)){arrival=null;return null;}
 if(arrival&&(at<arrival.at||at-arrival.at>TTL))arrival=null;
 const tagged=[...new URL(href).searchParams.keys()].some(k=>k.startsWith('utm_')||['gclid','dclid','gbraid','wbraid','msclkid'].includes(k));
 if(!arrival||tagged)arrival={at,page,...sourceAtArrival(href,referrer,links)};
 return {...arrival};
 },submission(pageUrl){const at=clock();if(!arrival||!safePage(pageUrl)||at<arrival.at||at-arrival.at>TTL)return null;return {version:1,evidenceLevel:'browser_reported',entryPage:arrival.page,formPage:safePage(pageUrl),observedAt:new Date(arrival.at).toISOString(),channel:arrival.channel,evidence:arrival.evidence,group:arrival.group};}};
}
export function normalizeAttribution(value,{pageUrl,now=Date.now(),groupIds=[]}={}){
 if(!value||typeof value!=='object'||Array.isArray(value)||value.version!==1||value.evidenceLevel!=='browser_reported'||!channels.has(value.channel)||!evidence.has(value.evidence))return null;
 const entryPage=safePage(value.entryPage),formPage=safePage(value.formPage),at=Date.parse(value.observedAt);
 if(!entryPage||formPage!==safePage(pageUrl)||!formPage||!Number.isFinite(at)||!Number.isFinite(now)||at>now+60000||now-at>TTL)return null;
 let group=typeof value.group==='string'&&/^[-a-z0-9]{1,80}$/.test(value.group)&&value.channel==='facebook'&&value.evidence==='recognized_link'?value.group:null;
 // Server can restrict IDs to its existing distribution registry. Never print raw tags.
 if(groupIds&&!groupIds.includes(group))group=null;
 const valid=(value.channel==='unknown'&&value.evidence==='none')||(value.channel==='google_referred'&&value.evidence==='referrer')||(value.channel==='google_tagged_organic'&&value.evidence==='utm')||(value.channel==='paid_tagged'&&value.evidence==='utm')||(['facebook','instagram'].includes(value.channel)&&['referrer','utm','recognized_link'].includes(value.evidence))||(value.channel==='referral'&&value.evidence==='referrer');
 if(!valid)return null;
 return {version:1,evidenceLevel:'browser_reported',entryPage,formPage,observedAt:new Date(at).toISOString(),channel:value.channel,evidence:value.evidence,group};
}
