import {requestedPeriod,readPeriod} from '../results-periods.mjs';
import {timingSafeEqual} from 'node:crypto';
import {sources,placements} from './metrics.mjs';
export function createReportHandler({env=process.env,getCommand,now=()=>new Date()}={}){return async(req,res)=>{
 res.setHeader('Cache-Control','no-store');
 if(req.method!=='GET')return res.status(405).json({ok:false});
 const secret=env.NORTHSIDE_GOLF_REPORT_SECRET;
 const provided=String(req.headers?.authorization||'');
 if(!secret||secret.length<32)return res.status(503).json({error:'Reporting connection unavailable.'});
 const expected='Bearer '+secret;
 if(Buffer.byteLength(provided)!==Buffer.byteLength(expected)||!timingSafeEqual(Buffer.from(provided),Buffer.from(expected)))return res.status(401).json({error:'Unauthorized.'});
 let period;try{period=requestedPeriod(req);}catch{return res.status(400).json({ok:false});}
 try{const result=await readPeriod(await getCommand(),{prefix:'northside:golf-metrics:v1:',period,mode:'golf',now:now(),trackingStarted:'2026-10-30T18:30:05Z'});
 return res.status(200).json({...result,campaign:'uxbridge-golf',live:env.HOLIDAY_GUIDE_LIVE_ENABLED==='true',timezone:'UTC'});
 }catch{return res.status(503).json({error:'Campaign totals temporarily unavailable.'});}
};}
