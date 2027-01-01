import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, ChevronRight } from "lucide-react";
import { clientProjects } from "@/lib/studio-data";
import type { ServicePageConfig } from "@/lib/service-pages-data";
import {
  PortfolioExternalLink,
  ServiceBottomCta,
  ServiceFaqAccordion,
  ServiceHeroActions,
  ServicePricingSection,
} from "@/components/services/ServicePageActions";

const SITE_URL = "https://www.amplifycodigital.online";

export function buildServiceMetadata(config: ServicePageConfig): Metadata {
  const canonicalUrl = `${SITE_URL}${config.slug}`;
  return {
    title: config.seoTitle,
    description: config.seoDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: canonicalUrl,
      siteName: "AmplifyCO.digital",
      title: `${config.seoTitle} | AmplifyCO.digital`,
      description: config.seoDescription,
      images: [
        {
          url: config.ogImage,
          alt: config.ogAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${config.seoTitle} | AmplifyCO.digital`,
      description: config.seoDescription,
      images: [config.ogImage],
    },
  };
}

export default function ServiceLandingTemplate({
  config,
}: {
  config: ServicePageConfig;
}) {
  const pageUrl = `${SITE_URL}${config.slug}`;
  const isRootChild = config.slug === "/amplifyflow";

  const breadcrumbItems = isRootChild
    ? [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: config.breadcrumbLabel,
          item: pageUrl,
        },
      ]
    : [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: "Services",
          item: `${SITE_URL}/#our-services`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: config.breadcrumbLabel,
          item: pageUrl,
        },
      ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "AmplifyCO.digital",
        url: `${SITE_URL}/`,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/logo.png`,
          width: 1280,
          height: 851,
        },
        email: "amplifycodigital@gmail.com",
        telephone: "+91-79786-64410",
        sameAs: ["https://www.instagram.com/amplifyco.digital/?hl=en"],
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: config.breadcrumbLabel,
        serviceType: config.serviceType,
        description: config.seoDescription,
        url: pageUrl,
        provider: {
          "@id": `${SITE_URL}/#organization`,
        },
        areaServed: [
          { "@type": "City", name: "Jajpur Road" },
          { "@type": "City", name: "Cuttack" },
          { "@type": "City", name: "Bhubaneswar" },
          { "@type": "State", name: "Odisha" },
          { "@type": "Country", name: "India" },
        ],
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: breadcrumbItems,
      },
    ],
  };

  const matchedProjects = clientProjects.filter((p) =>
    config.featuredProjectIds.includes(p.id)
  );

  return (
    <article className="relative z-10 text-[#EDEBE6] pt-28 sm:pt-36 pb-24 px-5 sm:px-8 md:px-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-[1320px] mx-auto space-y-20 sm:space-y-24">
        {/* HERO SECTION */}
        <header className="space-y-8">
          {/* Visible Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-[#8C8B86]"
          >
            <Link href="/" className="hover:text-[#EDEBE6] transition-colors">
              Home
            </Link>
            {!isRootChild && (
              <>
                <ChevronRight className="w-3 h-3 text-[#8C8B86]/60" />
                <Link
                  href="/#our-services"
                  className="hover:text-[#EDEBE6] transition-colors"
                >
                  Services
                </Link>
              </>
            )}
            <ChevronRight className="w-3 h-3 text-[#8C8B86]/60" />
            <span className="text-[#60A5FA]">{config.breadcrumbLabel}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <p className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#3B82F6]">
                {config.badge}
              </p>

              <h1 className="font-display font-normal text-4xl sm:text-6xl lg:text-[4.5rem] leading-[0.98] tracking-[-0.015em] text-[#F4F4F5]">
                {config.headline}
                <span className="block text-[#A5B4FC] mt-1">
                  {config.headlineAccent}
                </span>
              </h1>

              <p className="text-base sm:text-xl text-[#D4D3CE]/90 font-light leading-relaxed max-w-2xl">
                {config.intro}
              </p>

              <p className="text-xs sm:text-sm font-mono text-[#8C8B86] leading-relaxed border-l-2 border-[#3B82F6]/60 pl-4 max-w-xl">
                {config.regionalNote}
              </p>

              <ServiceHeroActions
                slug={config.slug}
                primaryLabel={config.primaryCtaLabel}
                recommendedPackageId={config.recommendedPackageId}
                isAmplifyFlow={config.isAmplifyFlow}
              />
            </div>

            <div className="lg:col-span-5">
              <figure className="rounded-2xl overflow-hidden bg-[#111216] border border-[#EDEBE6]/14 p-2.5 shadow-[0_24px_70px_rgba(0,0,0,0.6)]">
                {config.isAmplifyFlow && (
                  <div className="flex items-center gap-2.5 px-2.5 py-2 mb-2 rounded-lg bg-[#09090B]">
                    <Image
                      src="/artworks/amplifyflow-transition.webp"
                      alt="AmplifyFlow Official Brand Mark"
                      width={28}
                      height={28}
                      className="w-7 h-7 rounded object-cover"
                    />
                    <span className="text-xs font-sans font-semibold text-[#F4F4F5]">
                      Amplify<span className="text-[#34D399]">Flow</span>
                    </span>
                    <span className="ml-auto text-[10px] font-mono uppercase tracking-[0.14em] text-[#34D399]">
                      flow.amplifycodigital.online
                    </span>
                  </div>
                )}
                <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#09090B]">
                  <Image
                    src={config.heroVisual.src}
                    alt={config.heroVisual.alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 95vw, 44vw"
                    className="object-cover object-top"
                  />
                </div>
                <figcaption className="px-2 pt-3 pb-1 text-[11px] font-mono text-[#8C8B86]">
                  {config.heroVisual.caption}
                </figcaption>
              </figure>
            </div>
          </div>
        </header>

        {/* OVERVIEW & DELIVERABLES */}
        <section aria-labelledby="overview-heading" className="space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#3B82F6]">
                Overview
              </p>
              <h2
                id="overview-heading"
                className="font-display text-3xl sm:text-4xl text-[#F4F4F5] font-normal leading-[1.06]"
              >
                {config.overviewHeading}
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {config.overviewParagraphs.map((para) => (
                <p
                  key={para}
                  className="text-sm sm:text-base text-[#D4D3CE]/88 font-light leading-relaxed"
                >
                  {para}
                </p>
              ))}
            </div>
          </div>

          <div className="space-y-6 pt-4">
            <h2 className="font-display text-2xl sm:text-3xl text-[#F4F4F5] font-normal">
              {config.deliverablesHeading}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {config.deliverables.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl bg-[#111216]/94 border border-[#EDEBE6]/12 p-6 space-y-2.5"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#3B82F6] shrink-0 mt-1" />
                    <h3 className="font-sans text-base font-semibold text-[#F4F4F5]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[#8C8B86] font-light leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECONDARY VISUAL (AmplifyFlow / Business Automation Live Workflow) */}
        {config.secondaryVisual && (
          <section className="rounded-3xl bg-[#111216]/95 border border-[#EDEBE6]/14 p-6 sm:p-10 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2">
                <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#34D399]">
                  Live Platform Workflow
                </p>
                <h2 className="font-display text-2xl sm:text-3xl text-[#F4F4F5] font-normal">
                  From Desk QR Scan to Confirmed Team Schedule
                </h2>
              </div>
              <a
                href="https://flow.amplifycodigital.online"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono uppercase tracking-[0.14em] text-[#34D399] hover:text-white transition-colors"
              >
                flow.amplifycodigital.online ↗
              </a>
            </div>
            <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden bg-[#09090B] border border-[#EDEBE6]/10">
              <Image
                src={config.secondaryVisual.src}
                alt={config.secondaryVisual.alt}
                fill
                loading="lazy"
                sizes="(max-width: 1280px) 94vw, 1180px"
                className="object-cover object-top"
              />
            </div>
            <p className="text-xs font-mono text-[#8C8B86]">
              {config.secondaryVisual.caption}
            </p>
          </section>
        )}

        {/* BENEFITS & INDUSTRIES */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl text-[#F4F4F5] font-normal">
              {config.benefitsHeading}
            </h2>
            <div className="space-y-4">
              {config.benefits.map((b) => (
                <div
                  key={b.title}
                  className="rounded-2xl bg-[#111216]/90 border border-[#EDEBE6]/10 p-6 space-y-2"
                >
                  <h3 className="font-sans text-base sm:text-lg font-semibold text-[#F4F4F5]">
                    {b.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#D4D3CE]/80 font-light leading-relaxed">
                    {b.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl text-[#F4F4F5] font-normal">
              {config.industriesHeading}
            </h2>
            <div className="rounded-2xl bg-[#111216]/90 border border-[#EDEBE6]/12 p-6 sm:p-7 space-y-4">
              <ul className="space-y-3">
                {config.industries.map((ind) => (
                  <li
                    key={ind}
                    className="flex items-center justify-between gap-3 py-2 border-b border-[#EDEBE6]/10 last:border-b-0 text-sm text-[#EDEBE6]/90"
                  >
                    <span>{ind}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] shrink-0" />
                  </li>
                ))}
              </ul>
              <p className="text-xs text-[#8C8B86] font-light leading-relaxed pt-2">
                Serving businesses across Jajpur Road, Cuttack, Bhubaneswar, Odisha, pan-India, and remote international partnerships.
              </p>
            </div>
          </div>
        </section>

        {/* 4-STEP DELIVERY PROCESS */}
        <section aria-labelledby="process-heading" className="space-y-8">
          <div className="space-y-2">
            <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#3B82F6]">
              Workflow
            </p>
            <h2
              id="process-heading"
              className="font-display text-3xl sm:text-4xl text-[#F4F4F5] font-normal"
            >
              How We Deliver
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {config.process.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl bg-[#111216]/94 border border-[#EDEBE6]/12 p-6 space-y-3"
              >
                <span className="text-xs font-mono text-[#60A5FA]">
                  STEP {item.step}
                </span>
                <h3 className="font-sans text-lg font-semibold text-[#F4F4F5]">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#8C8B86] font-light leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* GENUINE PORTFOLIO EXAMPLES */}
        {matchedProjects.length > 0 && (
          <section aria-labelledby="portfolio-heading" className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2">
                <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#3B82F6]">
                  Live Client Proof
                </p>
                <h2
                  id="portfolio-heading"
                  className="font-display text-3xl sm:text-4xl text-[#F4F4F5] font-normal"
                >
                  Recent Websites &amp; Delivered Work
                </h2>
              </div>
              <Link
                href="/#our-work"
                className="text-xs font-mono uppercase tracking-[0.14em] text-[#8C8B86] hover:text-[#EDEBE6] transition-colors"
              >
                View Full Showcase →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {matchedProjects.map((project) => (
                <div
                  key={project.id}
                  className="rounded-2xl bg-[#111216]/95 border border-[#EDEBE6]/12 overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full bg-[#09090B] overflow-hidden">
                      <Image
                        src={project.desktopImage}
                        alt={`${project.clientName} live website showcase`}
                        fill
                        loading="lazy"
                        sizes="(max-width: 768px) 95vw, 32vw"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="p-6 space-y-3">
                      <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#8C8B86]">
                        {project.industry}
                      </span>
                      <h3 className="font-display text-xl text-[#F4F4F5] font-normal">
                        {project.clientName}
                      </h3>
                      <p className="text-xs text-[#D4D3CE]/80 font-light leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6 pt-2">
                    <PortfolioExternalLink
                      href={project.websiteUrl}
                      projectId={project.id}
                      label="Visit Live Site"
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* TRANSPARENT PACKAGES */}
        {config.pricingCategory && (
          <section aria-labelledby="pricing-heading" className="space-y-8">
            <div className="space-y-2">
              <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#3B82F6]">
                Investment
              </p>
              <h2
                id="pricing-heading"
                className="font-display text-3xl sm:text-4xl text-[#F4F4F5] font-normal"
              >
                Transparent Starting Packages
              </h2>
            </div>

            <ServicePricingSection
              category={config.pricingCategory}
              sourceSlug={config.slug}
            />
          </section>
        )}

        {/* FAQs */}
        <section aria-labelledby="faq-heading" className="space-y-6">
          <div className="space-y-2">
            <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#3B82F6]">
              Common Questions
            </p>
            <h2
              id="faq-heading"
              className="font-display text-3xl sm:text-4xl text-[#F4F4F5] font-normal"
            >
              Frequently Asked Questions
            </h2>
          </div>

          <ServiceFaqAccordion faqs={config.faqs} />
        </section>

        {/* INTERNAL CROSS-LINKS TO RELATED SERVICES */}
        <section aria-labelledby="related-heading" className="space-y-6">
          <h2
            id="related-heading"
            className="font-display text-2xl sm:text-3xl text-[#F4F4F5] font-normal"
          >
            Related Studio Capabilities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {config.relatedRoutes.map((rel) => (
              <Link
                key={rel.href}
                href={rel.href}
                className="group rounded-2xl bg-[#111216]/90 border border-[#EDEBE6]/12 hover:border-[#3B82F6]/60 p-6 flex flex-col justify-between gap-4 transition-colors"
              >
                <div className="space-y-2">
                  <h3 className="font-sans text-base font-semibold text-[#F4F4F5] group-hover:text-[#93C5FD] transition-colors">
                    {rel.label}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#8C8B86] font-light leading-relaxed">
                    {rel.summary}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.14em] text-[#60A5FA]">
                  <span>Explore Page</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* BOTTOM CTA */}
        <ServiceBottomCta
          slug={config.slug}
          headline={`Ready to plan your ${config.breadcrumbLabel} project?`}
          recommendedPackageId={config.recommendedPackageId}
          isAmplifyFlow={config.isAmplifyFlow}
        />
      </div>
    </article>
  );
}
