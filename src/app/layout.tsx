import type { Metadata } from "next";
import { Sora, Caveat, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import CookieBanner from "@/components/ui/CookieBanner";
import ChatWidget from "@/components/ui/ChatWidget";
import Spotlight from "@/components/ui/Spotlight";
import ScrollProgress from "@/components/ui/ScrollProgress";
import { profile } from "@/data/profile";

const sans = Sora({ subsets: ["latin"], variable: "--font-sans" });
const script = Caveat({ subsets: ["latin"], variable: "--font-script" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: `${profile.name} | Portfolio`,
  description: `Portfolio of ${profile.name}, ${profile.year} ${profile.course} student at ${profile.school}.`,
};

// Sets the theme before the page paints, so there is no light/dark flash. Dark is the default.
const themeScript = `(function(){try{var t=localStorage.getItem('theme')||'dark';document.documentElement.setAttribute('data-theme',t)}catch(e){document.documentElement.setAttribute('data-theme','dark')}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${script.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <ScrollProgress />
        <Navbar />
        {children}
        <Spotlight />
        <CookieBanner />
        <ChatWidget />
      </body>
    </html>
  );
}