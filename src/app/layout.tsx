import type { Metadata } from "next";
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
      alternateName: "AmplifyCO Digital",
      url: `${SITE_URL}/`,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo.png`,
        width: 1280,
        height: 851,
      },
      image: `${SITE_URL}/artworks/hero-sculpture.jpg`,
      description:
        "Digital agency building custom websites, marketing campaigns, brand systems, and AmplifyFlow appointment & workflow automation for ambitious businesses.",
      email: "amplifycodigital@gmail.com",
      telephone: "+91-79786-64410",
      sameAs: ["https://www.instagram.com/amplifyco.digital/?hl=en"],
      founders: [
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
      owns: {
        "@type": "SoftwareApplication",
        name: "AmplifyFlow",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        url: "https://flow.amplifycodigital.online",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "AmplifyCO.digital",
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en",
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  title: {
    default: "AmplifyCO.digital | Turn Your Business Into a Brand",
    template: "%s | AmplifyCO.digital",
  },
  description:
    "Turn your business into a brand with AmplifyCO.digital. We build custom websites, results-driven digital marketing campaigns, and AmplifyFlow appointment automation.",
  applicationName: "AmplifyCO.digital",
  authors: [{ name: "AmplifyCO.digital", url: `${SITE_URL}/` }],
  creator: "AmplifyCO.digital",
  publisher: "AmplifyCO.digital",
  keywords: [
    "AmplifyCO.digital",
    "AmplifyFlow",
    "custom website development",
    "digital marketing agency",
    "brand design",
    "business automation",
    "online appointment booking software",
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
    title: "AmplifyCO.digital | Turn Your Business Into a Brand",
    description:
      "Custom websites, digital marketing campaigns, and AmplifyFlow business automation engineered to turn visitors into loyal customers.",
    images: [
      {
        url: "/artworks/hero-sculpture.jpg",
        width: 1152,
        height: 864,
        alt: "AmplifyCO.digital — Custom Websites, Marketing & Business Automation Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AmplifyCO.digital | Turn Your Business Into a Brand",
    description:
      "Custom websites, digital marketing campaigns, and AmplifyFlow business automation engineered to grow ambitious brands.",
    images: ["/artworks/hero-sculpture.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" style={{ colorScheme: "dark" }}>
      <body
        className={`${inter.variable} ${marcellus.variable} ${jetbrainsMono.variable} font-sans antialiased overflow-x-clip bg-[#09090B] text-[#EDEBE6]`}
      >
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
          </SinglePageProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
