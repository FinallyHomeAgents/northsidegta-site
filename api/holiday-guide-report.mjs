import {requestedPeriod,readPeriod} from '../lib/results-periods.mjs';
import {timingSafeEqual} from 'node:crypto';
import {prefix} from '../lib/holiday-guide-metrics.mjs';
const unpack=r=>Array.isArray(r)?Object.fromEntries(Array.from({length:r.length/2},(_,i)=>[r[2*i],Number(r[2*i+1])])):r||{};
export function createReportHandler({env=process.env,getCommand,now=()=>new Date()}={}){return async(req,res)=>{
 res.setHeader('Cache-Control','no-store');if(req.method!=='GET')return res.status(405).json({ok:false});
 const secret=env.NORTHSIDE_GOLF_REPORT_SECRET,token=(req.headers?.authorization||'').replace(/^Bearer /,'');
 if(!secret||secret.length<32||Buffer.byteLength(token)!==Buffer.byteLength(secret)||!timingSafeEqual(Buffer.from(token),Buffer.from(secret)))return res.status(401).json({ok:false});
 let period;try{period=requestedPeriod(req);}catch{return res.status(400).json({ok:false});}
 try{const result=await readPeriod(await getCommand(),{prefix:prefix(env),period,mode:'split',now:now(),trackingStarted:env.HOLIDAY_GUIDE_TRACKING_STARTED||null});
 return res.status(200).json({...result,campaign:'holiday-guide',live:env.HOLIDAY_GUIDE_LIVE_ENABLED==='true',timezone:'UTC'});
 }catch{return res.status(503).json({ok:false});}
};}
export default createReportHandler({getCommand:async()=>{const {websiteOutbox}=await import('../lib/headquarters-capture.mjs');const db=websiteOutbox();return c=>db.command(c);}});
