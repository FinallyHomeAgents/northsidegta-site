import React from "react";
import RealtorTownPage from "./RealtorTownPage";

const movingGuidePath = "/moving-to-port-perry-scugog-from-toronto";
const scugog = {
  slug: "scugog",
  name: "Scugog",
  heroHeading: "Port Perry & Scugog real estate agents",
  heroImage: "/assets/realtors/port-perry-grain-elevator.jpg",
  heroAlt: "Historic Port Perry grain elevator near Palmer Park on a winter day",
  photoCredit: {
    author: "Cantons-de-l’Est",
    source: "https://commons.wikimedia.org/wiki/File:Port_Perry,_Ontario_-_Grain_Elevator_-_01.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  movingGuidePath,
  movingGuideLabel: "Read the Port Perry and Scugog moving guide",
  intro: "Buy or sell with Matthew Mulhall and Landon Mulhall. We’ll help you compare an in-town Port Perry home, a property on Lake Scugog, and the space you can get in the surrounding hamlets and countryside.",
  teamHeading: "The property and the setting both matter",
  teamCopy: "Matthew Mulhall has been licensed since 2009 and Landon Mulhall since 2022. We help you compare what comes with the property, where you’ll spend your time, and what to check before deciding how to buy or sell.",
  meetingCopy: "We meet clients throughout Port Perry, Scugog and the NorthSide GTA, and by appointment at our Uxbridge office.",
  buyerCopy: "We’ll narrow your search around daily errands, travel time and what you want from the property. Near the lake, we’ll help you identify questions about access, shoreline, water and sewage before you decide how to structure an offer.",
  sellerCopy: "We’ll choose comparable sales based on what buyers can actually compare. For a lakeside property, we’ll document access and show how the house sits on the lot. For an in-town home or acreage, we’ll build the marketing around the details that help buyers understand its value.",
  buyerMarket: "For Port Perry, we’d compare homes with similar access to town, condition, layout and lot size. For a lakeside search, we’d check whether each comparable has direct frontage or another form of access.",
  sellerMarket: "An acreage, a waterfront home and an in-town detached may appeal to different buyers. We’d compare properties with similar usable land, services and setting, then weigh the listings buyers can tour today.",
  neighbourhoods: [
    ["In-town Port Perry", "Walk the route from the address to Queen Street, the waterfront or the errands you do most. Compare parking, maintenance and outdoor space alongside walkability."],
    ["Lake Scugog & Caesarea", "Ask what rights come with the property, how it’s serviced, and whether the road is maintained year-round. Verify shoreline and dock details for the specific address."],
    ["Blackstock & Nestleton", "Compare village streets and larger lots, and test the drive you’ll make most often. Check services and the condition and upkeep of any outbuildings."],
    ["Greenbank, Seagrave & rural Scugog", "Review usable land, driveway and road access, and available well and septic records. Check internet service at the address if you work from home."],
  ],
  comparison: {
    heading: "Deciding between Port Perry and Uxbridge?",
    intro: "Clients often come to us weighing both. We start with what you’d actually use in an ordinary week, then compare homes at the same budget.",
    options: [
      ["Port Perry & Scugog", "If you picture walking downtown or spending time near Lake Scugog, compare how easily you can do that from each address. If you want to get on the water, confirm the access that comes with the property."],
      ["Uxbridge", "If trails, an in-town home or more land are high on the list, compare the walk or drive you’d actually make. For a rural property, factor in driveway upkeep, water and septic."],
    ],
    href: "/realtors/uxbridge",
    link: "Explore buying and selling in Uxbridge",
  },
  questions: [
    ["Who are your Port Perry and Scugog real estate agents?", "Matthew Mulhall and Landon Mulhall are real estate agents with Finally Home Agents at HomeLife Optimum Realty, Brokerage. We meet clients throughout Scugog and by appointment at our Uxbridge office."],
    ["What should I check before buying a Lake Scugog waterfront home?", "Confirm the type of lake access and what comes with the property. Review water and sewage, winter road access, insurance and any shoreline rules that could affect your plans."],
    ["How do you price a home in Port Perry or elsewhere in Scugog?", "We look at recent sales and competing listings for properties with similar location, home type and condition. Then we factor in features such as lot use, services and lake access where relevant."],
    ["Do you help people compare Port Perry with the surrounding hamlets?", "Yes. We compare the routes you use, how close you want to be to everyday services and what the house, lot and property upkeep would mean for your budget."],
    ["Do you work with sellers of rural properties?", "Yes. We’ll review what is known about access, well and septic, usable land and outbuildings, then decide which details to document and show buyers."],
  ],
  story: {
    label: "What to check before an offer",
    heading: "A lake view can mean different things for a buyer",
    examples: [
      { title: "Start with access", detail: "Ask whether the property has direct frontage, deeded access or a view from across the road. The answer changes what comparable sales make sense." },
      { title: "Check how the property works year-round", detail: "Find out who maintains the road and how the home is serviced. If you’re planning a dock or renovation, confirm what approvals may apply before relying on it." },
    ],
    href: movingGuidePath,
    link: "Compare Port Perry and Scugog communities",
  },
  reviewNames: ["Susan Booth", "Logan Abernethy"],
};

export default function ScugogRealtorPage() {
  return <RealtorTownPage content={scugog} />;
}
