import {createAttributionJourney} from './attribution.mjs';
import {links} from './registry.mjs';
const journey=createAttributionJourney({links});
let enabled=true; // Owner approved attribution activation on December 8, 2026.
export function configureAttribution(value){enabled=value===true;if(!enabled)journey.clear();}
export function captureArrival(){if(enabled&&typeof window!=='undefined'&&navigator.doNotTrack!=='1'&&!navigator.globalPrivacyControl)journey.visit(window.location.href,document.referrer);else journey.clear();}
export function inquiryAttribution(){if(!enabled||typeof window==='undefined'||navigator.doNotTrack==='1'||navigator.globalPrivacyControl){journey.clear();return null;}return journey.submission(window.location.href);}
