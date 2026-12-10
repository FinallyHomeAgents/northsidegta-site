// Anonymous counters only: no contact data, URLs, IPs or visitor identity.
export const periods = ['24h','7d','30d','all'];
export function requestedPeriod(req){const q=new URL(req.url,'https://northsidegta.ca').searchParams;const p=q.get('period')||({7:'7d',30:'30d'}[q.get('days')||7]);if(!periods.includes(p))throw Error('Invalid period');return p;}
export const timedCounterLua = `
redis.call('SET',KEYS[#KEYS-1],ARGV[#ARGV-1],'NX')
redis.call('ZADD',KEYS[#KEYS],ARGV[#ARGV-1],ARGV[#ARGV])
redis.call('ZREMRANGEBYSCORE',KEYS[#KEYS],'-inf',tonumber(ARGV[#ARGV-1])-172800000)
redis.call('EXPIRE',KEYS[#KEYS],259200)
`;
// Read and preserve existing anonymous daily aggregates before their former 90-day expiry.
// Counts are never rewritten. Atomic read keeps totals and source rows consistent.
const reportLua=`
local p=ARGV[1]; local period=ARGV[2]; local cutoff=ARGV[3]; local now=tonumber(ARGV[4]); local mode=ARGV[5]
local rows={};local tests={};local first=nil;local excluded=0
local function add(source,placement,event,count,test)
 if event=='lead_confirmed' then event='inquiry_saved' end
 if event~='page_view' and event~='form_start' and event~='inquiry_saved' then return end
 local target=test and tests or rows;local key=source..'|'..placement..'|'..event
 if not target[key] then target[key]={source=source,placement=placement,event=event,count=0} end
 target[key].count=target[key].count+count
end
local fine=redis.call('GET',p..'precise-start')
if period=='24h' then
 local entries=redis.call('ZRANGEBYSCORE',p..'recent','('..tostring(now-86400000),now)
 for _,entry in ipairs(entries) do local a=cjson.decode(entry);add(a[1],a[2],a[3],1,a[4]) end
else
 for _,test in ipairs({false,true}) do
 local base=p..(test and 'tests:' or ''); local cursor='0';local scanned=0;local visited={}
 repeat
 local page=redis.call('SCAN',cursor,'MATCH',base..'????-??-??','COUNT',500);cursor=page[1]
 for _,key in ipairs(page[2]) do
 local day=string.sub(key,#base+1)
 if string.match(day,'^%d%d%d%d%-%d%d%-%d%d$') and not visited[key] then
 visited[key]=true
 scanned=scanned+1;if scanned>10000 then return redis.error_reply('History too large') end
 redis.call('PERSIST',key)
 if not first or day<first then first=day end
 if mode=='split' then redis.call('PERSIST',base..'sources:'..day) end
 if (period=='all' or day>=cutoff) and day<=ARGV[6] then
 local values=redis.call('HGETALL',key)
 if mode=='split' then
 local sk=base..'sources:'..day;redis.call('PERSIST',sk);local sources=redis.call('HGETALL',sk);local accounted={}
 for i=1,#sources,2 do
 local source,placement,event=string.match(sources[i],'^([^:]+):([^:]+):([^:]+)$');local n=tonumber(sources[i+1]);if not source or not n or n<0 then return redis.error_reply('Invalid count') end
 accounted[event]=(accounted[event] or 0)+n;add(source,placement,event,n,test)
 end
 for i=1,#values,2 do local n=tonumber(values[i+1])-(accounted[values[i]] or 0);if n>0 then add('legacy','unassigned',values[i],n,test) end end
 else
 for i=1,#values,2 do
 local source,placement,event,audience=string.match(values[i],'^([^|]+)|([^|]+)|([^|]+)|?(.*)$');local n=tonumber(values[i+1]);if not source or not n or n<0 then return redis.error_reply('Invalid count') end
 if mode=='golf' and day=='2026-10-30' and source=='personal' and placement=='unspecified' and event=='page_view' and n>0 then n=n-1;excluded=excluded+1 end
 add(source,placement,event,n,test or audience=='internal-test')
 end
 end
 end
 end
 end
 until cursor=='0'
 end
end
local function array(t)local a={};for _,v in pairs(t) do table.insert(a,v) end;return a end
return cjson.encode({rows=array(rows),testRows=array(tests),first=first,preciseStarted=fine,internalTestExcluded=excluded})`;
export async function readPeriod(command,{prefix,period,mode='split',now=new Date(),trackingStarted=null}){
 const ms=now.getTime(),days=period==='7d'?7:period==='30d'?30:null;
 const from=days?new Date(ms-(days-1)*86400000).toISOString().slice(0,10):'';
 const raw=JSON.parse(await command(['EVAL',reportLua,0,prefix,period,from,String(ms),mode,now.toISOString().slice(0,10)]));
 const precise=raw.preciseStarted?new Date(Number(raw.preciseStarted)).toISOString():null;
 const first=trackingStarted|| (raw.first?raw.first+'T00:00:00.000Z':null);
 const partial=period==='24h'&&(!precise||Date.parse(precise)>ms-86400000);
 return {...raw,rows:Array.isArray(raw.rows)?raw.rows:[],testRows:Array.isArray(raw.testRows)?raw.testRows:[],days,period,asOf:now.toISOString(),trackingStarted:first,rangeStart:period==='24h'?new Date(ms-86400000).toISOString():period==='all'?first:from+'T00:00:00.000Z',preciseStarted:precise,partial,coverageNote:period==='24h'?(partial?'24-hour timing is newly enabled. Earlier daily counts cannot be reconstructed; this view is incomplete until a full day has been collected.':'Rolling past 24 hours.'):(period==='all'?'Total of retained tracking history. Daily aggregates are now preserved; any history already expired before this update cannot be recovered.':'Includes today and the preceding '+(days-1)+' UTC calendar days.')};
}
