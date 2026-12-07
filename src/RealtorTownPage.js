import React from "react";
import { Link } from "react-router-dom";
import Footer from "./Footer";
import HeaderShell from "./components/HeaderShell";
import { GOOGLE_REVIEWS } from "./components/reviews/GoogleGradientReviews";
import market from "./data/marketData.json";
import { trackEvent } from "./utils/analytics";
import volumeAwards from "./lib/matthewVolumeAwards";
import "./GeorginaRealtorPage.css";

const reviewsUrl = "https://share.google/GJz2QTQ8GqZIifaNH";

const neighbourhoods = [
  ["Simcoe Landing & South Keswick", "Compare layouts, lot sizes and streets, then drive your usual route to Highway 404 at the time you actually commute."],
  ["North Keswick", "Check how the property connects to the lake and your everyday errands. If lake access is advertised, ask what rights come with the property."],
  ["Sutton & Jackson’s Point", "Compare village streets with properties closer to the lake. Confirm parking, waterfront access and year-round use for the specific address."],
  ["Pefferlaw & rural Georgina", "Consider the upkeep of a larger lot and confirm water, septic, internet and road access early in your search."],
];

const questions = [
  ["Who are your Georgina real estate agents?", "Matthew Mulhall and Landon Mulhall are real estate agents with Finally Home Agents at HomeLife Optimum Realty, Brokerage. Matthew lives in Simcoe Landing in Keswick."],
  ["What should I ask a real estate agent before hiring them in Georgina?", "Ask which recent sales they would compare with your property and why. If you’re buying, ask how they check things like lake access or whether a property uses a well or septic system. If you’re selling, ask what they’d prepare before listing and how they’d respond if early buyer feedback is weak."],
  ["Do you work throughout Georgina?", "Yes. We help buyers and sellers across Georgina, including South and North Keswick, Simcoe Landing, Sutton, Jackson’s Point and Pefferlaw."],
  ["What should I check before buying near Lake Simcoe?", "Confirm whether lake access is public, deeded or through an association. For the specific property, review water, sewage, insurance and any restrictions that could affect your plans."],
  ["How do I find out what my Georgina home could sell for?", "Request a home value opinion. We review comparable sales, current competition, condition and property features to explain a likely price range and how we would position your home."],
  ["Do you help people moving to Georgina from Toronto?", "Yes. We help you compare neighbourhoods, check your commute and narrow your search before you start booking showings."],
];

const georgina = {
  slug: "georgina",
  name: "Georgina",
  heroImage: "/uploads/insights/georgina-keswick-lakefront-aerial-2026.jpg",
  heroAlt: "Aerial view of Keswick along the Lake Simcoe shoreline in Georgina",
  intro: "Buy or sell with Matthew Mulhall and Landon Mulhall. From Simcoe Landing in Keswick to Sutton, Jackson’s Point and Pefferlaw, we’ll help you make a plan around the property and your next move.",
  teamHeading: "Local knowledge from a Keswick neighbour",
  teamCopy: "Matthew lives in Simcoe Landing and has been licensed since 2009. Landon has been licensed since 2022. Together, we’ve helped buyers and sellers in Georgina and built NorthSideGTA.ca to share local guides, housing statistics and community events.",
  buyerCopy: "We’ll compare neighbourhoods around your commute, budget and day-to-day routine. When a home fits, we’ll review comparable sales, talk through due diligence and help you decide how to structure the offer.",
  sellerCopy: "We’ll look at comparable sales and active competition, agree on what to prepare and build a plan for photography, video, showings and launch timing. When offers arrive, we’ll walk through price, terms and conditions with you.",
  buyerMarket: "For a South Keswick detached search, we’d start with recent detached sales of similar size and condition in the same part of town, then account for lot and parking differences.",
  sellerMarket: "For a property near Lake Simcoe, we’d first establish what kind of lake access comes with the home. Then we’d compare similar recent sales and the listings buyers can tour today to explain the likely price range.",
  neighbourhoods,
  questions,
  story: {
    label: "Sold in Georgina",
    heading: "5670 Thomas Drive, Baldwin",
    paragraphs: [
      "For this Baldwin bungalow, the layout, lot and detached garage with workshop were important details buyers needed to understand before booking a showing.",
      "The Finally Home Agents listing paired professional photos and a walkthrough video with floor plans and property details, so buyers could see how the main floor worked and assess the outdoor space and garage.",
    ],
    href: "/listings/5670-thomas-drive-baldwin",
    link: "See the listing presentation",
  },
  reviewNames: ["Logan Abernethy", "Susan Booth"],
};

export default function RealtorTownPage({ content = georgina }) {
  const { slug, name, story } = content;
  const route = `/realtors/${slug}`;
  const buyerConsultation = `/contact?from=${slug}-realtor&intent=buy#contact-form`;
  const sellerConsultation = `/contact?from=${slug}-realtor&intent=sell#contact-form`;
  const homeValue = `/homeanalysis?from=${slug}-realtor`;
  const trackCta = (cta) => trackEvent(`${slug.replaceAll("-", "_")}_realtor_cta_click`, { route, cta });
  const townMarket = market.municipalities[slug];
  const buyAnchor = `buy-in-${slug}`;
  const sellAnchor = `sell-in-${slug}`;
  return (
    <>
      <HeaderShell />

      <main className="georgina-realtor">
        <section className="gr-hero">
          <img src={content.heroImage} alt={content.heroAlt} fetchPriority="high" />
          <div className="gr-wrap gr-hero-copy">
            <nav aria-label="Breadcrumb"><Link to="/">NorthSide GTA</Link><span aria-hidden="true"> / </span><span aria-current="page">{name} Realtors</span></nav>
            <p className="gr-label">Finally Home Agents · {name}, Ontario</p>
            <h1>{content.heroHeading || `Your ${name} real estate agents`}</h1>
            <p>{content.intro}</p>
            <div className="gr-actions">
              <a className="gr-button" href={`#${buyAnchor}`} onClick={() => trackCta("hero_buy")}>I’m buying</a>
              <a className="gr-button gr-button-outline" href={`#${sellAnchor}`} onClick={() => trackCta("hero_sell")}>I’m selling</a>
            </div>
            <a className="gr-review-link" href={reviewsUrl} target="_blank" rel="noreferrer" onClick={() => trackCta("google_reviews")}>
              Read our Google reviews <span aria-hidden="true">↗</span>
            </a>
            <aside className="gr-award" aria-label="Brokerage award">
              <strong>{volumeAwards.heading}</strong>
              <span>{volumeAwards.recipient} <span aria-hidden="true">|</span> {volumeAwards.yearsLabel}</span>
              <span>{volumeAwards.issuer}</span>
            </aside>
          </div>
        </section>

        {content.photoCredit && (
          <p className="gr-wrap gr-note" style={{ paddingTop: 12 }}>
            Photo: <a href={content.photoCredit.source}>{content.photoCredit.author}</a> ·{" "}
            <a href={content.photoCredit.licenseUrl}>{content.photoCredit.license}</a>
          </p>
        )}
        <section className="gr-wrap gr-section gr-grid gr-team">
          <img src="/assets/realtors/finally-home-agents-team-portrait.jpg" alt="Matthew Mulhall and Landon Mulhall of Finally Home Agents" loading="lazy" />
          <div>
            <p className="gr-label">Meet your team</p>
            <h2>{content.teamHeading}</h2>
            <p>{content.teamCopy}</p>
            <div className="gr-team-links">
              <Link to="/agents/matthew-mulhall">Matthew Mulhall · Real Estate Agent</Link>
              <Link to="/agents/landon-mulhall">Landon Mulhall · Real Estate Agent</Link>
            </div>
            <p className="gr-note">{content.meetingCopy || "Uxbridge office visits by appointment."}</p>
          </div>
        </section>

        <section className="gr-tint" aria-label={`Buying and selling in ${name}`}>
          <div className="gr-wrap gr-section gr-grid">
            <article className="gr-card" id={buyAnchor}>
              <p className="gr-label">For buyers</p>
              <h2>Buy a home in {name}</h2>
              <p>{content.buyerCopy}</p>
              <Link className="gr-button" to={buyerConsultation} onClick={() => trackCta("buyer_consultation")}>Request a buyer consultation</Link>
              <Link className="gr-text-link" to="/buyers">Explore our buyer services</Link>
            </article>
            <article className="gr-card" id={sellAnchor}>
              <p className="gr-label">For sellers</p>
              <h2>Sell your {name} home</h2>
              <p>{content.sellerCopy}</p>
              <Link className="gr-button" to={sellerConsultation} onClick={() => trackCta("seller_consultation")}>Request a seller consultation</Link>
              <Link className="gr-text-link" to={homeValue} onClick={() => trackCta("home_value")}>Get a home value opinion</Link>
              <Link className="gr-text-link" to="/sellers">Explore our seller services</Link>
            </article>
          </div>
        </section>

        <section className="gr-wrap gr-section">
          <p className="gr-label">{market.period} · {market.homeType}</p>
          <h2>{name} real estate market snapshot</h2>
          <dl className="gr-stats">
            <div><dt>Average sale price</dt><dd>{townMarket.averageSalePrice}</dd></div>
            <div><dt>Homes sold</dt><dd>{townMarket.salesCount}</dd></div>
            <div><dt>Average listing days on market</dt><dd>{townMarket.avgLdom}</dd></div>
          </dl>
          <p className="gr-note">{market.source}.</p>
          <div className="gr-grid gr-market-context">
            <article>
              <h3>What we’d compare for buyers</h3>
              <p>The {market.period} average combines all home types across {name}. {content.buyerMarket}</p>
            </article>
            <article>
              <h3>What we’d compare for sellers</h3>
              <p>{content.sellerMarket}</p>
            </article>
          </div>
          <Link className="gr-text-link" to={`/communities/${slug}`}>Explore the {name} community guide</Link>
        </section>

        <section className="gr-tint">
          <div className="gr-wrap gr-section">
            <h2>Where in {name} feels like home?</h2>
            <div className="gr-grid gr-neighbourhoods">
              {content.neighbourhoods.map(([name, detail]) => (
                <article key={name}><h3>{name}</h3><p>{detail}</p></article>
              ))}
            </div>
            <Link className="gr-text-link" to={content.movingGuidePath || `/moving-to-${slug}-from-toronto`}>
              {content.movingGuideLabel || `Read the Toronto-to-${name} moving guide`}
            </Link>
          </div>
        </section>

        {content.comparison && (
          <section className="gr-wrap gr-section">
            <h2>{content.comparison.heading}</h2>
            <p>{content.comparison.intro}</p>
            <div className="gr-grid gr-market-context">
              {content.comparison.options.map(([town, detail]) => (
                <article key={town}><h3>{town}</h3><p>{detail}</p></article>
              ))}
            </div>
            <Link className="gr-text-link" to={content.comparison.href}>{content.comparison.link}</Link>
          </section>
        )}

        <section className="gr-wrap gr-section gr-grid">
          <article>
            <p className="gr-label">{story.label}</p>
            <h2>{story.heading}</h2>
            {story.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {story.examples?.map(({ title, detail }) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{detail}</p>
              </div>
            ))}
            <Link className="gr-text-link" to={story.href}>{story.link}</Link>
          </article>
          <article>
            <p className="gr-label">Google reviews · Finally Home Agents</p>
            <h2>What clients say</h2>
            {[...(content.localReviews || []), ...GOOGLE_REVIEWS.filter(({ name }) => content.reviewNames.includes(name))]
              .map(({ name, quote, detail }) => (
                <figure key={name}>
                  <blockquote>{quote}</blockquote>
                  <figcaption>{name}{detail && ` · ${detail}`}</figcaption>
                </figure>
              ))}
          </article>
        </section>

        {content.localWork && (
          <section className="gr-wrap gr-section gr-grid gr-team" aria-label={`Our work in ${name}`}>
            <figure className="gr-local-photo">
              <img src={content.localWork.photo} alt={content.localWork.photoAlt} loading="lazy" />
              <figcaption>{content.localWork.photoCaption}</figcaption>
            </figure>
            <div>
              <h2>{content.localWork.eventHeading}</h2>
              <p>{content.localWork.eventCopy}</p>
              <h3>{content.localWork.propertyHeading}</h3>
              <p>{content.localWork.propertyCopy}</p>
              <a className="gr-text-link" href={content.localWork.propertyHref} target="_blank" rel="noreferrer">Watch the property tour</a>
            </div>
          </section>
        )}

        <section className="gr-tint">
          <div className="gr-wrap gr-section gr-faq">
            <h2>Questions about buying or selling in {name}</h2>
            {content.questions.map(([question, answer]) => (
              <details key={question}><summary>{question}</summary><p>{answer}</p></details>
            ))}
          </div>
        </section>

        <section className="gr-wrap gr-section gr-close">
          <h2>Let’s talk about your {name} move</h2>
          <p>Tell us where you’re looking or what you’re thinking of selling. We’ll help you work through your options and timing.</p>
          <div className="gr-actions">
            <Link className="gr-button" to={buyerConsultation} onClick={() => trackCta("buyer_consultation_bottom")}>Request a buyer consultation</Link>
            <Link className="gr-button" to={sellerConsultation} onClick={() => trackCta("seller_consultation_bottom")}>Request a seller consultation</Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
