import {prefix} from './toronto-movers-metrics.mjs';
// Inject the existing read-only Redis command. Default excludes marked tests.
export async function sourceReport({command,env,dates,includeTests=false}){
 const p=prefix(env)+(includeTests?'tests:':'');const rows=[];
 for(const date of dates){if(!/^\d{4}-\d{2}-\d{2}$/.test(date))throw Error('Invalid day');const raw=await command(['HGETALL',p+'sources:'+date]);const counts=Array.isArray(raw)?Object.fromEntries(Array.from({length:raw.length/2},(_,i)=>[raw[i*2],Number(raw[i*2+1])])):raw;rows.push({date,counts});}
 return {tests:includeTests,timezone:'UTC',rows};
}
