import React from "react";
import RealtorTownPage from "./RealtorTownPage";
import propertyTourVideos from "./data/propertyTourVideos";

const wyndanceTour = propertyTourVideos.find(({ title }) => title.includes("42 Wyndance Way"));

const uxbridge = {
  slug: "uxbridge",
  name: "Uxbridge",
  heroImage: "/uploads/insights/uxbridge-aerial-neighbourhood-2026.jpg",
  heroAlt: "Aerial view of an Uxbridge neighbourhood bordered by woodland and fields",
  intro: "Buy or sell with Matthew Mulhall and Landon Mulhall. We grew up in Uxbridge and help clients evaluate homes in town, in the hamlets and on rural properties across the township.",
  teamHeading: "We grew up in Uxbridge",
  teamCopy: "Matthew Mulhall has been licensed since 2009 and Landon Mulhall since 2022. We know the differences a few streets can make in town and how quickly the questions change once you head out to a country property. We’re also members at Mill Run Golf Club, where we run our Thursday night league.",
  meetingCopy: "We meet clients throughout Uxbridge and the NorthSide GTA, and by appointment at our Uxbridge office.",
  buyerCopy: "We’ll compare the walk to downtown, the drive you’ll make every week and what the property will take to maintain. For a rural home, we’ll identify early questions about the well, septic system, driveway and internet so you can get the right records and specialists involved before you commit.",
  sellerCopy: "We’ll choose comparable sales based on the home and its setting. For acreage, we’ll distinguish usable land, access and outbuildings from the total lot size, then plan photos, video and showings around details buyers need to see and understand.",
  buyerMarket: "For an in-town home, we’d start with recent sales of a similar style and condition nearby. For a country property, we’d compare how the land can be used and the condition of the well, septic system and outbuildings.",
  sellerMarket: "For a home in Barton Farms, we’d look at the layout, garage, lot and recent neighbourhood sales. For an acreage, we’d widen the search where needed and explain which property features justify the differences between comparable sales.",
  neighbourhoods: [
    ["Downtown Uxbridge", "Walk the route to Brock Street from the actual address. On an older home, ask about major updates, driveway parking and how the layout works for your routine."],
    ["Barton Farms & Quaker Village", "Compare lot, garage and floor-plan differences across nearby sales. Walk the route to the parks or trails you expect to use and check what the street feels like at the times you’ll be home."],
    ["Goodwood, Sandford & Leaskdale", "Drive your normal route before deciding which hamlet fits. Check water and sewage arrangements, internet availability and snow clearing for the specific address."],
    ["Rural Uxbridge & acreage", "Walk the access route and the usable land. Ask about shared driveways, well and septic records, and any restrictions that could affect plans for an addition or outbuilding."],
  ],
  questions: [
    ["Who are your Uxbridge real estate agents?", "Matthew Mulhall and Landon Mulhall are real estate agents with Finally Home Agents at HomeLife Optimum Realty, Brokerage. We grew up in Uxbridge, meet clients across the NorthSide GTA and have an Uxbridge office for appointments."],
    ["What should I check before buying a rural home in Uxbridge?", "Confirm water and sewage arrangements, road and driveway access, internet availability and any restrictions relevant to your plans. Ask for records early and get qualified specialists involved where needed."],
    ["How do you price a home or acreage in Uxbridge?", "We start with the most relevant recent sales and active competition. For acreage we also consider usable land, access, outbuildings and services. We explain how those differences affect the likely price range."],
    ["Do you help buyers choose between in-town and rural Uxbridge?", "Yes. We compare the practical trade-offs around commute, walkability, yard space, property upkeep and services so you can narrow the search before booking showings."],
    ["What should I prepare before listing a rural property?", "Gather available well and septic records, surveys and details about access, major upgrades and outbuildings. We’ll review what buyers need to understand and plan the marketing around it."],
  ],
  story: {
    label: "Uxbridge buyer story",
    heading: "A move into the countryside",
    paragraphs: [
      "The buyers wanted to move into the country. Finally Home Agents helped them find a detached property outside town with the extra land and space they were looking for.",
    ],
    href: "/#uxbridge-client-move",
    link: "See our recent client moves",
  },
  localWork: {
    photo: "/uploads/finally-home-cup-team-finally-mill-run-uxbridge.webp",
    photoAlt: "Team Finally at the Finally Home Cup at Mill Run Golf Club in Uxbridge",
    photoCaption: "Team Finally at Mill Run Golf Club, Uxbridge",
    eventHeading: "The Finally Home Cup at Mill Run",
    eventCopy: "Mill Run is where we organize Thursday night league play and bring together clients, friends and neighbours for the Finally Home Cup.",
    propertyHeading: "42 Wyndance Way property tour",
    propertyCopy: "For this Uxbridge estate, the tour shows how the home, outdoor spaces and golf course setting fit together. It’s an example of how we present a property where the setting matters as much as the floor plan.",
    propertyHref: wyndanceTour.embed,
  },
  reviewNames: ["Susan Booth"],
  localReviews: [
    {
      name: "Devin Tappenden",
      detail: "Buyer · Uxbridge",
      quote: "“Matthew and the team really took the time and care to help us find the right place. He made the sometimes overwhelming burden of moving seem so smooth.”",
    },
  ],
};

export default function UxbridgeRealtorPage() {
  return <RealtorTownPage content={uxbridge} />;
}
