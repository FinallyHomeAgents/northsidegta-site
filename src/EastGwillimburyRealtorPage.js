import React from "react";
import RealtorTownPage from "./RealtorTownPage";

const eastGwillimbury = {
  slug: "east-gwillimbury",
  name: "East Gwillimbury",
  heroImage: "/uploads/insights/east-gwillimbury-queensville-aerial-2026.jpg",
  heroAlt: "Aerial view of homes and green space in Queensville, East Gwillimbury",
  intro: "Buy or sell with Matthew Mulhall and Landon Mulhall. Landon lives in East Gwillimbury and helps clients compare Holland Landing, Sharon, Queensville, Mount Albert and the surrounding area.",
  teamHeading: "East Gwillimbury is home for Landon Mulhall",
  teamCopy: "Landon lives in East Gwillimbury and has been licensed since 2022. Matthew has been licensed since 2009. Together, we help buyers and sellers evaluate the property, the neighbourhood and what the move would mean for their day-to-day lives.",
  meetingCopy: "We meet clients throughout East Gwillimbury and the NorthSide GTA, and by appointment at our Uxbridge office.",
  buyerCopy: "We’ll compare established streets, newer subdivisions and village homes around the routes you drive and the space you need. On a newer home, we’ll review the lot, lot grading, upgrades and recent resale comparisons before you decide what to offer.",
  sellerCopy: "We’ll compare your home with recent sales and the homes buyers can tour today. For a newer resale, we’ll look closely at the floor plan, finished space, lot and upgrades before planning photography, video, launch timing and showings.",
  buyerMarket: "For a Queensville or Sharon resale, we’d start with similar layouts and lot widths in the same neighbourhood. Then we’d compare finished space, parking and upgrades to see which price differences matter.",
  sellerMarket: "For an established Holland Landing or Mount Albert home, we’d weigh lot size, condition and major updates against nearby comparable sales and current competition.",
  neighbourhoods: [
    ["Holland Landing & River Drive Park", "Compare established streets and lot layouts. For properties near the river or on a private system, check the address-specific constraints, water and sewage arrangements early."],
    ["Sharon", "Compare the older village streets with newer subdivisions. Check the exact route to your station or highway access at the time you normally leave."],
    ["Queensville", "Compare floor plans, lot widths and finishes across resale homes. Walk the street and check which amenities are open today and which are planned."],
    ["Mount Albert & rural East Gwillimbury", "Compare village streets with properties outside the settlement. Review internet options, winter access and the upkeep of a larger lot or private services where applicable."],
  ],
  questions: [
    ["Who are your East Gwillimbury real estate agents?", "Matthew Mulhall and Landon Mulhall are real estate agents with Finally Home Agents at HomeLife Optimum Realty, Brokerage. Landon lives in East Gwillimbury. We meet clients throughout East Gwillimbury and the NorthSide GTA, and by appointment at our Uxbridge office."],
    ["Do you help buyers compare Sharon and Queensville?", "Yes. We compare the commute at your usual hour, nearby amenities, street and lot differences, and the floor plans available in your budget."],
    ["How do I find out what my East Gwillimbury home could sell for?", "Request a home value opinion. We review similar sales and current competition, then explain how layout, lot size, condition and upgrades affect the likely range."],
    ["What should I check before buying a rural property?", "Check how water and sewage are handled at the address, road access, internet options and any property restrictions. We help identify the questions early so you can get the right specialists involved."],
    ["How should I compare a newer resale with a builder home?", "Compare the total cost, included finishes, closing dates and what you know about the completed lot and neighbouring homes. Review the terms with your lawyer before committing."],
  ],
  story: {
    label: "East Gwillimbury buyer story",
    heading: "Choosing between Scugog and East Gwillimbury",
    paragraphs: [
      "First-time buyers came to Landon weighing two towns. He asked where they spent their time and what they needed nearby, then helped them focus on East Gwillimbury.",
      "They found a home within a few weeks and bought it below asking.",
    ],
    href: "/agents/landon-mulhall#east-gwillimbury-buyer-story",
    link: "Read Landon’s client story",
  },
  reviewNames: ["Susan Booth", "Logan Abernethy"],
};

export default function EastGwillimburyRealtorPage() {
  return <RealtorTownPage content={eastGwillimbury} />;
}
