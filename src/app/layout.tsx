import type { Metadata } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Inter, Marcellus, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import { SinglePageProvider } from "@/components/SinglePageContext";
import Navbar from "@/components/Navbar";
// Temporarily hidden for future integration
// import AIChat from "@/components/AIChat";
import Footer from "@/components/Footer";
import SignalAtmosphereLoader from "@/components/canvas/signal/SignalAtmosphereLoader";
import CursorFlowOverlay from "@/components/motion/CursorFlowOverlay";
import LandingIntroGate from "@/components/motion/LandingIntroGate";
import BrowserTabExperience from "@/components/BrowserTabExperience";
import AnalyticsConsent from "@/components/analytics/AnalyticsConsent";
import {
  CONSENT_STORAGE_KEY,
  GA_MEASUREMENT_ID,
} from "@/lib/analytics-config";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const marcellus = Marcellus({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

const SITE_URL = "https://www.amplifycodigital.online";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "AmplifyCO.digital",
      alternateName: ["AmplifyCO Digital", "AmplifyCO"],
      url: `${SITE_URL}/`,
      logo: {
        "@type": "ImageObject",
        "@id": `${SITE_URL}/#logo`,
        url: `${SITE_URL}/logo.png`,
        contentUrl: `${SITE_URL}/logo.png`,
        width: 1280,
        height: 851,
        caption: "AmplifyCO.digital",
      },
      image: `${SITE_URL}/artworks/hero-sculpture.jpg`,
      description:
        "AmplifyCO.digital is a website development, digital marketing, and business automation company serving businesses across Odisha, India, and internationally, and creator of AmplifyFlow.",
      email: "amplifycodigital@gmail.com",
      telephone: "+91-79786-64410",
      sameAs: ["https://www.instagram.com/amplifyco.digital/?hl=en"],
      areaServed: [
        { "@type": "City", name: "Jajpur Road" },
        { "@type": "City", name: "Cuttack" },
        { "@type": "City", name: "Bhubaneswar" },
        { "@type": "AdministrativeArea", name: "Odisha" },
        { "@type": "Country", name: "India" },
        { "@type": "Place", name: "Worldwide" },
      ],
      knowsAbout: [
        "Website Development",
        "Next.js Web Development",
        "Digital Marketing",
        "Search Engine Optimization",
        "Social Media Marketing",
        "Business Automation",
        "AmplifyFlow",
      ],
      founder: [
        { "@type": "Person", name: "Kumar Arav Routray" },
        { "@type": "Person", name: "Dhiroj Nayak" },
        { "@type": "Person", name: "Trinath Mohanty" },
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+91-79786-64410",
          email: "amplifycodigital@gmail.com",
          contactType: "customer service",
        },
        {
          "@type": "ContactPoint",
          telephone: "+91-78150-74265",
          email: "amplifycodigital@gmail.com",
          contactType: "sales",
        },
      ],
      owns: { "@id": `${SITE_URL}/amplifyflow#software` },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "AmplifyCO.digital",
      alternateName: ["AmplifyCO Digital", "AmplifyCO"],
      description:
        "Official website of AmplifyCO.digital — website development, digital marketing, and business automation agency serving Odisha, India, and international businesses.",
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en",
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/amplifyflow#software`,
      name: "AmplifyFlow",
      alternateName: "AmplifyFlow by AmplifyCO.digital",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url: `${SITE_URL}/amplifyflow`,
      sameAs: "https://flow.amplifycodigital.online/",
      description:
        "Online appointment booking, printable reception QR standee, and daily scheduling platform built by AmplifyCO.digital for workshops, salons, clinics, studios, and service businesses.",
      creator: { "@id": `${SITE_URL}/#organization` },
      publisher: { "@id": `${SITE_URL}/#organization` },
      brand: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  title: {
    default:
      "AmplifyCO.digital | Website Development, Digital Marketing & Business Automation",
    template: "%s | AmplifyCO.digital",
  },
  description:
    "AmplifyCO.digital is a website development, digital marketing, and business automation agency serving businesses across Odisha, India, and internationally.",
  applicationName: "AmplifyCO.digital",
  authors: [{ name: "AmplifyCO.digital", url: `${SITE_URL}/` }],
  creator: "AmplifyCO.digital",
  publisher: "AmplifyCO.digital",
  keywords: [
    "AmplifyCO.digital",
    "AmplifyCO Digital",
    "AmplifyCO",
    "AmplifyFlow",
    "website development company Odisha",
    "digital marketing agency India",
    "business automation",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${SITE_URL}/`,
    siteName: "AmplifyCO.digital",
    title:
      "AmplifyCO.digital | Website Development, Digital Marketing & Business Automation",
    description:
      "AmplifyCO.digital builds custom websites, digital marketing campaigns, and AmplifyFlow business automation for businesses across Odisha, India, and worldwide.",
    images: [
      {
        url: "/artworks/hero-sculpture.jpg",
        width: 1152,
        height: 864,
        alt: "AmplifyCO.digital — Website Development, Digital Marketing & Business Automation Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "AmplifyCO.digital | Website Development, Digital Marketing & Business Automation",
    description:
      "AmplifyCO.digital builds custom websites, digital marketing campaigns, and AmplifyFlow business automation for businesses across Odisha, India, and worldwide.",
    images: ["/artworks/hero-sculpture.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const isProdBuild = process.env.NODE_ENV === "production";
  const consentInitScript = `
    (function () {
      var h = window.location.hostname.toLowerCase();
      var isProdHost = h === 'www.amplifycodigital.online' || h === 'amplifycodigital.online';
      if (!isProdHost) {
        window['ga-disable-${GA_MEASUREMENT_ID}'] = true;
      }
      window.dataLayer = window.dataLayer || [];
      function gtag(){window.dataLayer.push(arguments);}
      gtag('consent', 'default', {
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
        analytics_storage: 'denied',
        functionality_storage: 'granted',
        security_storage: 'granted',
        wait_for_update: 500
      });
      try {
        if (window.localStorage.getItem('${CONSENT_STORAGE_KEY}') === 'granted') {
          gtag('consent', 'update', { analytics_storage: 'granted' });
        }
      } catch (e) {}
    })();
  `;

  return (
    <html lang="en" className="dark" style={{ colorScheme: "dark" }}>
      <head>
        <script
          id="_next-ga-consent"
          dangerouslySetInnerHTML={{ __html: consentInitScript }}
        />
      </head>
      <body
        className={`${inter.variable} ${marcellus.variable} ${jetbrainsMono.variable} font-sans antialiased overflow-x-clip bg-[#09090B] text-[#EDEBE6]`}
      >
        {isProdBuild && <GoogleAnalytics gaId={GA_MEASUREMENT_ID} />}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <SmoothScrollProvider>
          <SinglePageProvider>
            <BrowserTabExperience />
            <LandingIntroGate />
            <SignalAtmosphereLoader />
            <CursorFlowOverlay />
            <Navbar />
            {/* Temporarily hidden for future integration: <AIChat /> */}
            <main className="relative z-20">{children}</main>
            <Footer />
            <AnalyticsConsent />
          </SinglePageProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
