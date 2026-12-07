import React from "react";
import RealtorTownPage from "./RealtorTownPage";

const newmarket = {
  slug: "newmarket",
  name: "Newmarket",
  heroImage: "/assets/realtors/newmarket-fairy-lake-bridge.jpg",
  heroAlt: "Flower-lined bridge near Fairy Lake and Main Street in Newmarket",
  intro: "Buy or sell with Matthew Mulhall and Landon Mulhall. From the streets around Main Street to Stonehaven, Summerhill and Woodland Hill, we’ll help you compare what the property and neighbourhood offer.",
  teamHeading: "Local perspective from someone who lived in Newmarket",
  teamCopy: "Matthew lived in Newmarket and has been licensed since 2009. Landon has been licensed since 2022. Together, we help buyers and sellers compare the details that change from one neighbourhood to the next, from the walk to Main Street to how much space you get for your budget.",
  meetingCopy: "We meet clients throughout Newmarket and the NorthSide GTA, and by appointment at our Uxbridge office.",
  buyerCopy: "We’ll narrow the search around your commute, the streets you’d actually use and the home layout you need. If being near Main Street or GO matters, we’ll compare the door-to-door trip. For a home backing onto green space, we’ll help you find out who owns the land and what protects it.",
  sellerCopy: "We’ll compare your home with recent sales and the homes buyers can tour today. In a neighbourhood with similar floor plans, lot position, condition, parking and finished space can change the comparison. We’ll use those details to set a price range and plan the launch.",
  buyerMarket: "For an established home near Main Street, we’d look at similar age, condition, parking and walkability. For a newer subdivision home, we’d compare layout, lot position and upgrades within that immediate market.",
  sellerMarket: "We’ll separate genuinely comparable sales from homes that only look similar on paper. Then we’ll review active competition and explain how condition, outdoor space or a finished basement should inform the asking strategy.",
  neighbourhoods: [
    ["Main Street & Central Newmarket", "Walk from the address to the shops, trails or station you’ll use. With an older home, compare parking, lot access and the condition of systems as carefully as the layout."],
    ["Stonehaven–Wyndham", "Compare how similar-looking detached homes differ in lot width, garage space, floor plan and finished basement. Check your actual route east if Highway 404 matters to you."],
    ["Summerhill Estates & Armitage", "Compare established streets by lot, condition and the route to everyday errands. Check how often you’ll use Yonge Street and which trips you can make on foot."],
    ["Woodland Hill & Glenway", "Compare layouts, garage and driveway space, and the routes you’ll use to get to shops or transit. Walk the street at a time that reflects your routine."],
  ],
  questions: [
    ["Who are your Newmarket real estate agents?", "Matthew Mulhall and Landon Mulhall are real estate agents with Finally Home Agents at HomeLife Optimum Realty, Brokerage. Matthew previously lived in Newmarket. We meet clients in town and by appointment at our Uxbridge office."],
    ["How do you price a home in Newmarket?", "We compare recent sales with a similar location, layout, lot and condition, then look at the listings competing for buyers today. That gives us a range and a basis for discussing launch price."],
    ["Can you help me buy and sell in Newmarket at the same time?", "Yes. We’ll work through your timeline, what you need from the sale, when to start looking and how different closing dates could affect the move."],
    ["How do I compare homes near Main Street with newer neighbourhoods?", "Start with your daily routes and the space you need. Then compare parking, maintenance, lot size, layout and the actual trip to the station or highway you use."],
    ["What should I check if a Newmarket home backs onto green space?", "Confirm what the land is, who owns it and what rules or protections apply. Check the property boundaries and ask about any restrictions that matter to your planned use."],
  ],
  story: {
    label: "Newmarket client results",
    heading: "Two different moves in Newmarket",
    examples: [
      { title: "Bought a home backing onto forest", detail: "A buyer wanted a long-term home backing onto forest. They bought a detached Newmarket home backing onto protected forest." },
      { title: "Sold a detached home to move up", detail: "A seller wanted more space. We helped them sell their Newmarket detached home and position their move into a larger property." },
    ],
    href: "/#newmarket-client-moves",
    link: "See our recent client moves",
  },
  reviewNames: ["Susan Booth", "Logan Abernethy"],
};

export default function NewmarketRealtorPage() {
  return <RealtorTownPage content={newmarket} />;
}
