import type { Metadata } from "next";
import { Inter, Encode_Sans_Expanded, JetBrains_Mono, Cinzel } from "next/font/google";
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
});

const encodeExpanded = Encode_Sans_Expanded({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["200", "300", "400", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

const cinzel = Cinzel({
  variable: "--font-casamomo",
  subsets: ["latin"],
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "AmplifyCO.digital | Turn Your Business Into a Brand",
    template: "%s | AmplifyCO.digital",
  },
  description:
    "Turn your business into a brand with AmplifyCO.digital. We build exceptional websites, create powerful marketing campaigns, and automate business operations.",
  keywords: [
    "AmplifyCO.digital",
    "AmplifyFlow",
    "website development",
    "digital marketing",
    "branding",
    "business automation",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" style={{ colorScheme: "dark" }}>
      <body
        className={`${inter.variable} ${encodeExpanded.variable} ${jetbrainsMono.variable} ${cinzel.variable} font-sans antialiased overflow-x-clip bg-[#09090B] text-[#EDEBE6]`}
      >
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
