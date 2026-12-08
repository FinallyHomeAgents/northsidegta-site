import {inquiryAttribution} from './lib/inquiry-attribution/runtime.mjs';
import React, { Suspense, lazy, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import DynamicMetaTags from "./components/seo/DynamicMetaTags";
import "./HomePage.css";
import HeaderShell from "./components/HeaderShell";

import { HOMEPAGE_MARKUP } from "./homepageMarkup";
import { mountHomepageBotCheck } from "./lib/homepageBotCheck";

const EditorialTerrainMap = lazy(() => import("./components/EditorialTerrainMap"));

const HOME_TITLE = "NorthSide GTA Real Estate | Buy & Sell North of Toronto | Finally Home Agents";
const HOME_DESCRIPTION = "Buy or sell north of Toronto with Finally Home Agents. Explore NorthSide GTA real estate, homes, market data, and community guidance across Aurora, Newmarket, Stouffville, Uxbridge, Georgina, East Gwillimbury, and Scugog.";
const HOME_URL = "https://northsidegta.ca/";
const ENTITY_URL = "https://northsidegta.ca";
const HOME_IMAGE = "https://northsidegta.ca/uploads/northside-gta-homepage-social-2026.jpg";
const HOME_IMAGE_ALT = "NorthSide GTA — Find your place north of Toronto. Finally Home Agents, your local real estate team for Aurora, Newmarket, East Gwillimbury, Georgina, Whitchurch-Stouffville, Uxbridge, and Scugog.";

const FAQS = [
  {
    question: "What is the NorthSide GTA?",
    answer: "The NorthSide GTA refers to communities north of Toronto including Aurora, Newmarket, Whitchurch-Stouffville, Uxbridge, Georgina, East Gwillimbury, and Scugog — areas where buyers often find more space, established communities, and lifestyle options while staying connected to the Greater Toronto Area.",
  },
  {
    question: "Who helps buyers and sellers in the NorthSide GTA?",
    answer: "Finally Home Agents — Matthew Mulhall and Landon Mulhall — provide buyer and seller representation across the NorthSide GTA, operating under HomeLife Optimum Realty, Brokerage, and regulated by RECO (Real Estate Council of Ontario).",
  },
  {
    question: "Is the NorthSide GTA a good area for families moving out of Toronto?",
    answer: "Many buyers consider the NorthSide GTA for more living space, established neighbourhoods, trail access, lakes, strong schools, and a quieter pace of life — while maintaining reasonable access to York Region, Durham Region, and Toronto via Hwy 404 and GO Transit.",
  },
  {
    question: "Can Finally Home Agents help me sell my home north of Toronto?",
    answer: "Yes. Finally Home Agents provides full seller representation across all seven NorthSide GTA communities — market-informed pricing strategy, professional photography, video, and marketing, and coordinated support through to closing.",
  },
  {
    question: "Can I compare NorthSide GTA communities before buying?",
    answer: "Yes. The NorthSide GTA platform helps buyers compare communities by lifestyle, price point, commute, and local character. Finally Home Agents provides town-by-town guidance before the search begins, so buyers understand the real differences between Aurora, Newmarket, Stouffville, Uxbridge, Georgina, East Gwillimbury, and Scugog.",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${HOME_URL}#organization`,
      name: "Finally Home Agents",
      alternateName: "NorthSide GTA",
      url: ENTITY_URL,
      logo: HOME_IMAGE,
      image: HOME_IMAGE,
      telephone: "+16476684646",
      foundingDate: "2017",
      parentOrganization: {
        "@type": "Organization",
        name: "HomeLife Optimum Realty, Brokerage",
      },
      sameAs: [
        "https://www.instagram.com/finallyhomeagents/",
        "https://www.facebook.com/finallyhomeagents/",
      ],
    },
    {
      "@type": ["RealEstateAgent", "LocalBusiness"],
      "@id": `${HOME_URL}#realestateagent`,
      name: "Finally Home Agents",
      alternateName: "NorthSide GTA",
      url: ENTITY_URL,
      image: HOME_IMAGE,
      telephone: "+16476684646",
      priceRange: "$$",
      parentOrganization: { "@id": `${HOME_URL}#organization` },
      address: {
        "@type": "PostalAddress",
        streetAddress: "10800 Concession Rd 5",
        addressLocality: "Uxbridge",
        addressRegion: "ON",
        postalCode: "L9P 1R1",
        addressCountry: "CA",
      },
      areaServed: ["Aurora", "Newmarket", "Whitchurch-Stouffville", "Uxbridge", "Georgina", "East Gwillimbury", "Scugog"].map((name) => ({
        "@type": "Place",
        name,
        containedInPlace: { "@type": "AdministrativeArea", name: "Greater Toronto Area" },
      })),
      employee: [
        { "@type": "Person", name: "Matthew Mulhall", telephone: "+16476684646", jobTitle: "Real Estate Agent" },
        { "@type": "Person", name: "Landon Mulhall", telephone: "+14164554594", jobTitle: "Real Estate Agent" },
      ],
      openingHoursSpecification: [
        { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "18:00" },
        { "@type": "OpeningHoursSpecification", dayOfWeek: ["Saturday", "Sunday"], opens: "10:00", closes: "17:00" },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "NorthSide GTA Real Estate Services",
        itemListElement: ["Buyer Representation", "Seller Representation", "Community Consultation", "Home Value Guidance", "Market Guidance"].map((name) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name, provider: { "@id": `${HOME_URL}#realestateagent` } },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${HOME_URL}#website`,
      url: HOME_URL,
      name: "NorthSide GTA",
      publisher: { "@id": `${HOME_URL}#organization` },
      potentialAction: {
        "@type": "SearchAction",
        target: "https://northsidegta.ca/search?q={search_term_string}",
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "WebPage",
      "@id": `${HOME_URL}#webpage`,
      url: HOME_URL,
      name: HOME_TITLE,
      description: HOME_DESCRIPTION,
      isPartOf: { "@id": `${HOME_URL}#website` },
      about: { "@id": `${HOME_URL}#realestateagent` },
      primaryImageOfPage: { "@type": "ImageObject", url: HOME_IMAGE, caption: HOME_IMAGE_ALT },
      datePublished: "2017-01-01",
      dateModified: "2026-06-03",
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [{ "@type": "ListItem", position: 1, name: "NorthSide GTA", item: HOME_URL }],
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${HOME_URL}#faq`,
      mainEntity: FAQS.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};

export default function HomePage() {
  const [mapTarget, setMapTarget] = useState(null);

  useEffect(() => {
    setMapTarget(document.getElementById("editorial-terrain-map-root"));
  }, []);

  useEffect(() => {
    function animateCounter(el) {
      const target = parseFloat(el.dataset.target);
      const decimals = parseInt(el.dataset.decimals || "0", 10);
      const duration = 900;
      let start = null;

      function step(timestamp) {
        if (!start) start = timestamp;
        const progress = Math.min((timestamp - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = eased * target;
        el.textContent = current.toFixed(decimals);
        if (progress < 1) requestAnimationFrame(step);
      }

      requestAnimationFrame(step);
    }

    const counters = document.querySelectorAll("[data-counter]");
    let observer = null;

    if (counters.length && "IntersectionObserver" in window) {
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.5 });

      counters.forEach((el) => observer.observe(el));
    }

    const form = document.querySelector('form[name="homepage-lead"]');
    const status = form?.querySelector("[data-inline-lead-status]");
    const sourceUrl = form?.querySelector('input[name="sourceUrl"]');
    const pageUrl = form?.querySelector('input[name="pageUrl"]');
    const submittedAt = form?.querySelector('input[name="submittedAt"]');
    const submitButton = form?.querySelector('button[type="submit"]');

    if (sourceUrl) {
      sourceUrl.value = window.location.href;
    }
    if (pageUrl) {
      pageUrl.value = window.location.href;
    }

    let disposed = false;
    let sending = false;
    const requestController = new AbortController();
    const botCheck = form && submitButton ? mountHomepageBotCheck({
      form, submitButton,
    }) : null;
    let submissionId = null;
    let submissionFields = null;
    async function handleLeadSubmit(event) {
      event.preventDefault();

      if (sending || disposed || !form.reportValidity()) return;
      const formToken = botCheck?.getToken();
      if (!formToken) {
        if (status) status.textContent = "Please wait for the form to get ready, or email contact@finallyhomeagents.com.";
        return;
      }

      if (submittedAt) {
        submittedAt.value = new Date().toISOString();
      }

      const formData = new FormData(form);
      if (formData.get("bot-field")) return;
      const fields = JSON.stringify(["name", "contact", "community"].map(key => formData.get(key)));
      if (!submissionId || fields !== submissionFields) {
        submissionId = window.crypto.randomUUID();
        submissionFields = fields;
      }
      formData.set("submissionId", submissionId);
      formData.set("formToken", formToken);
      sending = true;
      botCheck.setBusy(true);

      if (status) {
        status.textContent = "Sending...";
      }
      if (submitButton) {
        submitButton.disabled = true;
      }

      try {
        const response = await fetch(form.action, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({...Object.fromEntries(formData.entries()),inquiryAttribution:inquiryAttribution()}),
          credentials: "same-origin",
          signal: requestController.signal,
        });

        if (disposed) return;
        const result = await response.json().catch(() => ({}));
        if (!response.ok || result.ok !== true) {
          throw new Error(result.error || "Unable to send right now.");
        }

        botCheck.dispose();
        form.innerHTML = `
          <div class="inline-lead__success" role="status" aria-live="polite" tabindex="-1">
            ${result.preview === true
              ? "<p>Preview test passed. No inquiry was sent.</p>"
              : "<p>Thanks — we received your request.</p><p>We’ll reach out within 24 hours to learn more about what you’re looking for and help you compare your options in the NorthSide GTA.</p>"}
          </div>
        `;
        form.querySelector(".inline-lead__success")?.focus();
      } catch (error) {
        if (disposed) return;
        if (status) {
          status.textContent = error.message || "Sorry, something went wrong. Please try again.";
        }
        sending = false;
        botCheck.reset();
      }
    }

    form?.addEventListener("submit", handleLeadSubmit);

    return () => {
      disposed = true;
      requestController.abort();
      botCheck?.dispose();
      observer?.disconnect();
      form?.removeEventListener("submit", handleLeadSubmit);
    };
  }, []);

  return (
    <>
      <DynamicMetaTags
        route="/"
        documentTitle={HOME_TITLE}
        title={HOME_TITLE}
        description={HOME_DESCRIPTION}
        canonicalUrl={HOME_URL}
        ogType="website"
        ogImage={HOME_IMAGE}
        ogImageAlt={HOME_IMAGE_ALT}
        twitterCard="summary_large_image"
        twitterImage={HOME_IMAGE}
        twitterImageAlt={HOME_IMAGE_ALT}
        siteName="NorthSide GTA"
        additionalMeta={[
          { name: "robots", content: "index, follow" },
          { property: "og:locale", content: "en_CA" },
          { name: "twitter:site", content: "@northsidegta" },
          { name: "facebook-domain-verification", content: "1tfwypal0s72obxs9238figl03nk5i" },
          { name: "geo.region", content: "CA-ON" },
          { name: "geo.placename", content: "Newmarket, Ontario, Canada" },
          { name: "language", content: "en-CA" },
          { name: "referrer", content: "strict-origin-when-cross-origin" },
        ]}
      >
        <meta httpEquiv="content-language" content="en-CA" />
        <link rel="alternate" hrefLang="en-CA" href={HOME_URL} />
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      </DynamicMetaTags>
      <HeaderShell />
      <div className="homepage-v4" dangerouslySetInnerHTML={{ __html: HOMEPAGE_MARKUP }} />
      {mapTarget && createPortal(<Suspense fallback={<div className="terrain-loading" role="status">Preparing the NorthSide terrain…</div>}><EditorialTerrainMap /></Suspense>, mapTarget)}
    </>
  );
}
