import React from "react";
import RealtorTownPage from "./RealtorTownPage";

const stouffville = {
  slug: "stouffville",
  name: "Stouffville",
  heroImage: "/assets/realtors/stouffville-main-street.jpg",
  heroAlt: "Main Street in downtown Stouffville, Ontario",
  photoCredit: {
    author: "Dillan Payne",
    source: "https://commons.wikimedia.org/wiki/File:Main_Street_in_Stouffville,_April_25_2026_(03).jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  intro: "Buy or sell with Matthew Mulhall and Landon Mulhall. We’ll help you weigh a home near Main Street and the GO station, a newer neighbourhood, or more space elsewhere in Whitchurch-Stouffville.",
  teamHeading: "Real estate guidance for the way you live",
  teamCopy: "Matthew Mulhall has been licensed since 2009 and Landon Mulhall since 2022. We help buyers compare homes and neighbourhoods, and help sellers decide how to prepare, price and market their property.",
  meetingCopy: "We meet clients throughout Stouffville and the NorthSide GTA, and by appointment at our Uxbridge office.",
  buyerCopy: "We’ll compare homes around the commute you actually make, the space you need and the upkeep you want to take on. Before an offer, we’ll walk through comparable sales and the questions each property raises.",
  sellerCopy: "We’ll show you which recent sales buyers are likely to compare with your home, where your property stands out, and what’s worth doing before it goes on the market.",
  buyerMarket: "Start with the home type and location you’re targeting. A townhouse near the station, an older detached home and a rural property each call for a different set of comparable sales.",
  sellerMarket: "We look at recent sales and current competition, then account for layout, condition, lot use, parking and the features buyers can see for themselves.",
  neighbourhoods: [
    ["Main Street & the GO station", "Walk the route from the address to the station and your regular errands. On older homes, compare parking, layout and the work the house may need."],
    ["Newer in-town neighbourhoods", "Tour homes with similar floor plans and compare usable interior space, lot depth, parking and the routes you’ll drive most."],
    ["Ballantrae & rural Whitchurch-Stouffville", "Check water and sewage service, internet availability and driveway upkeep at the address. For a larger lot, ask which parts you can use for your plans."],
  ],
  story: {
    label: "Our Stouffville connection",
    heading: "From the old Country Market to Cam Fella Boulevard",
    paragraphs: [
      "Matthew Mulhall and Landon Mulhall’s grandfather owned the Stouffville Country Market, the flea market on Tenth Line, until it closed. Cam Fella Boulevard was named for Cam Fella, their grandfather’s racehorse.",
    ],
    href: "/communities/stouffville",
    link: "Explore the Stouffville community guide",
  },
  questions: [
    ["Who are your Stouffville real estate agents?", "Matthew Mulhall and Landon Mulhall are real estate agents with Finally Home Agents at HomeLife Optimum Realty, Brokerage. We meet buyers and sellers throughout Stouffville and the NorthSide GTA."],
    ["What should I check when buying near Stouffville GO?", "Walk the route from the home to the station and check train or bus options at the times you travel. Compare parking, noise, layout and condition across the homes you’re considering."],
    ["How do you price a home in Stouffville?", "We compare recent sales and active listings by home type, location, layout, condition and lot. We’ll show you which properties buyers are likely to compare with yours and explain the price range they support."],
    ["What should I check before buying a rural Whitchurch-Stouffville property?", "Ask how the property is serviced, look for well and septic records where applicable, and check access and internet service. If you have plans for an addition or outbuilding, verify what is permitted for that address."],
    ["Can you help me buy and sell at the same time?", "Yes. We’ll talk through the timing of each move, the costs of carrying both homes and what happens if the closing dates don’t line up."],
  ],
  reviewNames: ["Susan Booth", "Logan Abernethy"],
};

export default function StouffvilleRealtorPage() {
  return <RealtorTownPage content={stouffville} />;
}
