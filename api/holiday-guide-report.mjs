import {timingSafeEqual} from 'node:crypto';
import {prefix} from '../lib/holiday-guide-metrics.mjs';
const unpack=r=>Array.isArray(r)?Object.fromEntries(Array.from({length:r.length/2},(_,i)=>[r[2*i],Number(r[2*i+1])])):r||{};
export function createReportHandler({env=process.env,getCommand,now=()=>new Date()}={}){return async(req,res)=>{
 res.setHeader('Cache-Control','no-store');if(req.method!=='GET')return res.status(405).json({ok:false});
 const secret=env.NORTHSIDE_GOLF_REPORT_SECRET,token=(req.headers?.authorization||'').replace(/^Bearer /,'');
 if(!secret||secret.length<32||Buffer.byteLength(token)!==Buffer.byteLength(secret)||!timingSafeEqual(Buffer.from(token),Buffer.from(secret)))return res.status(401).json({ok:false});
 const days=Number(new URL(req.url,'https://northsidegta.ca').searchParams.get('days')||7);if(![7,30].includes(days))return res.status(400).json({ok:false});
 try{const command=await getCommand(),rows=[],testRows=[];for(let i=0;i<days;i++){
 const day=new Date(now().getTime()-i*86400000).toISOString().slice(0,10);
 for(const test of [false,true]){const p=prefix(env)+(test?'tests:':''),totals=unpack(await command(['HGETALL',p+day])),sources=unpack(await command(['HGETALL',p+'sources:'+day])),target=test?testRows:rows,accounted={};
 for(const [key,count]of Object.entries(sources)){const [source,placement,event]=key.split(':');if(!['page_view','form_start','lead_confirmed'].includes(event)||!Number.isSafeInteger(Number(count))||Number(count)<0)throw Error('Invalid counts');accounted[event]=(accounted[event]||0)+Number(count);target.push({source,placement,event:event==='lead_confirmed'?'inquiry_saved':event,count:Number(count)});}
 for(const event of ['page_view','form_start','lead_confirmed']){const count=Number(totals[event]||0)-(accounted[event]||0);if(count>0)target.push({source:'legacy',placement:'unassigned',event:event==='lead_confirmed'?'inquiry_saved':event,count});}
 }}return res.status(200).json({campaign:'holiday-guide',days,asOf:now().toISOString(),trackingStarted:env.HOLIDAY_GUIDE_TRACKING_STARTED||null,live:env.HOLIDAY_GUIDE_LIVE_ENABLED==='true',internalTestExcluded:true,rows,testRows});
 }catch{return res.status(503).json({ok:false});}
};}
export default createReportHandler({getCommand:async()=>{const {websiteOutbox}=await import('../lib/headquarters-capture.mjs');const db=websiteOutbox();return c=>db.command(c);}});
