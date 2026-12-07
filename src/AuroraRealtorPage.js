import React from "react";
import RealtorTownPage from "./RealtorTownPage";

const aurora = {
  slug: "aurora",
  name: "Aurora",
  heroImage: "/assets/realtors/aurora-hillary-house.jpg",
  heroAlt: "Hillary House and its grounds on Yonge Street in Aurora, Ontario",
  photoCredit: {
    author: "Mykola Swarnyk",
    source: "https://commons.wikimedia.org/wiki/File:HillaryHouseAurora_Lot.jpg",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
  },
  intro: "Buy or sell in Aurora with Matthew Mulhall and Landon Mulhall. Compare homes near Aurora GO, established streets with mature lots, and newer neighbourhoods east of Bayview.",
  teamHeading: "Make your next move in Aurora with a clear plan",
  teamCopy: "Matthew Mulhall has been licensed since 2009 and Landon Mulhall since 2022. We help buyers compare homes at the same budget and help sellers decide what to prepare, how to price and when to list.",
  meetingCopy: "We meet clients throughout Aurora and the NorthSide GTA, and by appointment at our Uxbridge office.",
  buyerCopy: "We’ll start with what your week looks like. Walk the route to Aurora GO if you commute, compare the space you get on either side of Bayview, and budget for work the home needs before you decide on an offer.",
  sellerCopy: "We’ll review recent comparable sales and active competition, then identify the features that could change what buyers pay for your home, from a renovated layout to a wider lot or a walk to the station.",
  buyerMarket: "Compare your shortlist by home type and neighbourhood. The town-wide figure blends properties as different as a condo near GO and a detached home on a larger lot.",
  sellerMarket: "We’ll narrow the comparison by layout, condition, lot and setting, then look at what buyers can tour today. That gives us a basis for both your price range and launch strategy.",
  neighbourhoods: [
    ["Aurora Village", "Walk from the property to Yonge Street, Aurora Town Square and the GO station. In an older home, check the age of major systems and verify any heritage designation before planning exterior work."],
    ["Aurora Heights & Aurora Highlands", "Compare lot depth, garage access and renovation work street by street. A similar floor area can come with a different layout or amount of usable yard."],
    ["Bayview Wellington & Bayview Northeast", "Compare townhomes and detached homes by floor plan, parking and the routes you’ll use for errands. Check whether any common-area fees apply."],
    ["Hills of St. Andrew & Aurora Estates", "Look beyond lot size to grading, usable outdoor space and upkeep. For a pool or major addition, confirm what the specific property can accommodate."],
  ],
  story: {
    label: "Buying in Aurora",
    heading: "What changes when you move farther from Aurora GO?",
    paragraphs: [
      "Start with two homes at the same budget, then walk the station route from the first and drive your usual commute from the second. Check the schedule for your actual travel times. Compare the difference alongside parking, finished space and what each property needs over the next few years.",
    ],
    href: "/moving-to-aurora-from-toronto",
    link: "Read the Aurora moving guide",
  },
  questions: [
    ["Who are your Aurora real estate agents?", "Matthew Mulhall and Landon Mulhall are real estate agents with Finally Home Agents at HomeLife Optimum Realty, Brokerage. We meet buyers and sellers throughout Aurora and the NorthSide GTA."],
    ["What should I compare when buying near Aurora GO?", "Walk the route from the property, check the service at your travel times, and compare parking, noise, home condition and space with other homes in your price range."],
    ["How do I find out what my Aurora home could sell for?", "Request a home value opinion. We’ll review similar recent sales, current competition, condition, layout and lot features and show you how they inform the likely sale range."],
    ["What should I check before buying an older home in Aurora Village?", "Review the age and condition of major systems, look into past renovations, and check with the Town about the property's heritage status if you plan substantial exterior changes."],
    ["Can you help plan the sale of my current home and a purchase in Aurora?", "Yes. We’ll work through timing, financing and closing dates with you, then help you decide which steps to take first for your situation."],
  ],
  reviewNames: ["Susan Booth", "Logan Abernethy"],
};

export default function AuroraRealtorPage() {
  return <RealtorTownPage content={aurora} />;
}
