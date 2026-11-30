import type { Metadata, Viewport } from "next"
import Script from "next/script"
import "@fontsource-variable/inter/wght.css"
import "@fontsource-variable/space-grotesk/wght.css"
import "@fontsource-variable/jetbrains-mono/wght.css"
import "highlight.js/styles/github-dark.css"
import "./globals.css"

import { config } from "@/src/data/config"
import CursorGlow from "@/src/components/CursorGlow"
import Footer from "@/src/components/Footer"
import Navbar from "@/src/components/Navbar"
import RobotWidget from "@/src/components/RobotWidget"

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.SITE_URL ||
  config.url
).replace(/\/$/, "")

const title =
  "Muhammad Fahad | AI/ML Engineer & Full-Stack AI Developer"
const description =
  "Microsoft & Huawei certified AI engineer building Python AI agents, RAG applications, FastAPI and Node.js APIs, React.js interfaces, and full-stack AI products."

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${siteUrl}/#person`,
  name: config.name,
  alternateName: "Muhammad Fahad",
  url: siteUrl,
  image: `${siteUrl}/profile-transparent.png`,
  jobTitle: "AI/ML Engineer & Full-Stack AI Developer",
  description: config.shortDescription,
  email: `mailto:${config.email}`,
  sameAs: config.socialProfiles,
  knowsAbout: config.knowsAbout,
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    name: config.certification,
    credentialCategory: "certification",
  },
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s | Muhammad Fahad",
  },
  description,
  applicationName: "Muhammad Fahad",
  authors: [{ name: "Muhammad Fahad", url: siteUrl }],
  creator: "Muhammad Fahad",
  keywords: [
    "Muhammad Fahad",
    "AI Engineer",
    "AI/ML Engineer",
    "Python AI Agents",
    "RAG",
    "FastAPI",
    "Node.js",
    "React.js",
    "TypeScript",
    "Full-Stack AI",
    "Generative AI",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    siteName: "Muhammad Fahad",
    title,
    description,
    url: siteUrl,
    locale: "en_US",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: `Portfolio of Muhammad Fahad, ${config.jobTitle}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google:
      process.env.GOOGLE_SITE_VERIFICATION ||
      process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080B12",
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const plausibleDomain =
    process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN || process.env.PLAUSIBLE_DOMAIN

  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <body className="bg-bg text-accent antialiased">
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var stored=localStorage.getItem('theme');var light=stored==='light';var root=document.documentElement;root.classList.toggle('dark',!light);root.classList.toggle('light',light);}catch(e){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <div className="pointer-events-none fixed inset-0 -z-10">
          <div className="absolute left-1/2 top-[-20%] h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute bottom-[-30%] right-[-10%] h-[520px] w-[520px] rounded-full bg-violet/10 blur-3xl" />
        </div>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <CursorGlow />
        <RobotWidget />
        <Navbar />
        <div className="relative z-10">
          <main id="main-content" tabIndex={-1}>
            {children}
          </main>
          <Footer />
        </div>
        {plausibleDomain && (
          <Script
            defer
            data-domain={plausibleDomain}
            src="https://plausible.io/js/script.js"
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  )
}
