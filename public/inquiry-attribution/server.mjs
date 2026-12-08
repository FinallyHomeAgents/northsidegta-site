import {normalizeAttribution} from './attribution.mjs';
import {groupIds} from './registry.mjs';
export function inquiryEvidence(raw,pageUrl,receivedAt){return normalizeAttribution(raw,{pageUrl,now:Date.parse(receivedAt),groupIds});}
