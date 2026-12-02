// Bounded campaign labels only; never send arbitrary URL text into analytics.
export function attribution(input={}){
 const source=['instagram','facebook','google','direct','website'].includes(input.source)?input.source:'other';
 const content=['group-local-to-port-perry','group-newmarket-whats-happening','group-aurora-newmarket-small-businesses','group-connect-georgina','group-simcoe-landing-buddies','group-connecting-uxbridge','group-eg-whats-happening','group-stouffville-community-chat','group-aurora-community-connection','insights','community','bio','reel','page','group-golf-lovers-toronto-gta','group-fun-things-toronto','group-affordable-golf-ontario','group-small-business-toronto','group-gta-business-community','group-north-york','group-first-time-homebuyer-ontario','group-toronto-buy-sell-marketplace','group-real-estate-toronto-gta','group-local-business-toronto','group-gta-business-networking','toronto-regional-small-business','toronto-business-owners','group-toronto-deals-classifieds','group-toronto-gta-buy-sell','group-toronto-buy-sell-687726'].includes(input.content)?input.content:'unassigned';
 return {source,content,test:input.test===true};
}
