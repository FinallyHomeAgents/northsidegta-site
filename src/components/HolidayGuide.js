import React from 'react';
import './HolidayGuide.css';
const towns=['Aurora','East Gwillimbury','Georgina','Newmarket','Scugog / Port Perry','Stouffville','Uxbridge'];
export default function HolidayGuide({placement="insights"}){return <section className="holiday-editorial" aria-label="December holiday guide">
  <figure className="holiday-editorial-art">
    <img src="/holiday-guide/2026/assets/winter-village.svg" alt="Illustrated winter village with holiday lights and snowy rooftops" width="900" height="760" loading="lazy"/>
    <figcaption>Seven communities. A season of local traditions.<span>Seasonal illustration</span></figcaption>
  </figure>
  <div className="holiday-editorial-copy">
    <p className="holiday-editorial-kicker">LOCAL GUIDE <span>DECEMBER 2026</span></p>
    <h2>Christmas &amp; New Year’s events in NorthSide GTA</h2>
    <p className="holiday-editorial-description">Find the lights, markets, Santa visits and family celebrations happening close to home. Browse by town and date, with links to the organizers.</p>
    <ul className="holiday-editorial-towns" aria-label="Communities in this guide">{towns.map(t=><li key={t}>{t}</li>)}</ul>
    <div className="holiday-editorial-byline"><img src="/holiday-guide/2026/assets/team.jpg" alt="Matthew Mulhall and Landon Mulhall" width="84" height="60" loading="lazy"/><p>Put together by your neighbours<strong>Matthew Mulhall &amp; Landon Mulhall</strong><span>Finally Home Agents · We live here too.</span></p></div>
    <a className="holiday-editorial-link" href={"/holiday-guide/2026/?utm_source=website&utm_content="+placement}>Explore the December event guide</a>
    <p className="holiday-editorial-note">No signup needed · Confirm details with each organizer</p>
  </div>
</section>}
