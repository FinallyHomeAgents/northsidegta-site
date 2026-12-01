import React from 'react';
import './TorontoMoversGuide.css';
export default function TorontoMoversGuide({variant='featured'}){
 const featured=variant==='featured';
 const heading=featured?'Outgrown your Toronto home?':variant==='communities'?'Compare your next chapter north of Toronto.':'Ready to explore what your next chapter could look like?';
 const description=featured?'Explore seven NorthSide GTA communities, compare lifestyle priorities and discover what your next move could make possible—with Matthew and Landon of Finally Home Agents.':'Use our interactive Toronto movers guide to compare communities, choose what matters to you and request a personal NorthSide Move Analysis.';
 return React.createElement('section',{className:'tm-guide tm-guide--'+variant,'aria-label':featured?'Featured relocation guide':'Related relocation guide'},
 featured&&React.createElement('img',{src:'/toronto-movers/assets/photo-1.webp',alt:'Homes and green space from the NorthSide GTA photo archive',width:1200,height:800,loading:'lazy'}),
 React.createElement('div',{className:'tm-guide-copy'},React.createElement('p',{className:'tm-guide-kicker'},featured?'FEATURED GUIDE · TORONTO MOVERS':'EXPLORE YOUR NEXT MOVE'),React.createElement('h2',null,heading),React.createElement('p',null,description),React.createElement('a',{href:'/toronto-movers'},featured?'Explore the Toronto movers guide →':'Compare communities in our Toronto movers guide →')));
}
