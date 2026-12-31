import { siteSEO } from "@/utils/seoConfig";
import { dmSerif, urbanist, poppins } from "./fonts";
import "./globals.css";
import ScrollToTop from "@/components/fixed/ScrollToTop";

export const metadata = {
  metadataBase: new URL(siteSEO.baseUrl),

  title: {
    template: `%s | ${siteSEO.siteName}`,
    default:  siteSEO.defaultTitle,
  },
  description: siteSEO.defaultDescription,

  keywords: [
    "free AI coaching sprint",
    "coaching blueprint AI",
    "6-figure coaching business India",
    "build coaching business online",
    "free coaching workshop India",
    "CoachEasily AI Sprint",
    "Purushottam Hambarde coaching",
    "coaching niche finder",
    "how to start coaching business India",
    "online coaching business plan",
    "coaching pricing strategy",
    "first 1 lakh coaching business",
    "AI coaching tools India",
    "AI personalized coaching blueprint",
    "free live Zoom coaching workshop",
    "coaching masterclass 2026",
    "life coach India",
    "business coach India",
    "start coaching career India",
    "coaching course curriculum",
    "ideal student profile coaching",
    "coaching revenue calculator",
    "online coaching event India",
    "free business blueprint session",
  ],

  authors:   [{ name: siteSEO.founder, url: siteSEO.baseUrl }],
  creator:   siteSEO.founder,
  publisher: siteSEO.siteName,

  formatDetection: {
    email:     false,
    address:   false,
    telephone: false,
  },

  openGraph: {
    title:       siteSEO.defaultTitle,
    description: siteSEO.defaultDescription,
    url:         siteSEO.baseUrl,
    siteName:    siteSEO.siteName,
    locale:      siteSEO.locale,
    type:        "website",
    images: [
      {
        url:    `${siteSEO.baseUrl}${siteSEO.defaultImage}`,
        width:  1200,
        height: 630,
        alt:    "CoachEasily Free AI Sprint — Build Your 6-Figure Coaching Blueprint",
      },
    ],
  },

  twitter: {
    card:        "summary_large_image",
    site:        siteSEO.twitterHandle,
    creator:     siteSEO.twitterHandle,
    title:       siteSEO.defaultTitle,
    description: siteSEO.defaultDescription,
    images:      [`${siteSEO.baseUrl}${siteSEO.defaultImage}`],
  },

  robots: {
    index:  true,
    follow: true,
    googleBot: {
      index:               true,
      follow:              true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet":       -1,
    },
  },

  icons: {
    icon: { url: "/logo/arnavpatil_logo.png", type: "image/png" },
    apple: { url: "/logo/arnavpatil_logo.png", type: "image/png" },
  },

  manifest: "/site.webmanifest",

  other: {
    "theme-color":                        "#0b1628",
    "msapplication-TileColor":            "#0b1628",
    "apple-mobile-web-app-title":         siteSEO.siteName,
    "apple-mobile-web-app-capable":       "yes",
    "apple-mobile-web-app-status-bar-style": "black-translucent",
    "application-name":                   siteSEO.siteName,
    "mobile-web-app-capable":             "yes",
  },

  // Uncomment and paste your verification code from Google Search Console
  // verification: { google: "PASTE_YOUR_CODE_HERE" },

  alternates: {
    canonical: siteSEO.baseUrl,
  },

  category:       "Education",
  classification: "Online Coaching & AI-Powered Business Planning",
};

export default function RootLayout({ children }) {
  /* ── Structured data (JSON-LD) ── */
  const jsonLd = [
    /* Event — the AI Sprint session itself */
    {
      "@context": "https://schema.org",
      "@type":    "Event",
      name:       "Free Live AI Sprint — Build Your 6-Figure Coaching Blueprint",
      description:
        "A free 30-minute live AI-powered session where you build your complete personalized coaching business blueprint — niche, pricing, curriculum and 8-week roadmap.",
      url:        siteSEO.baseUrl,
      image:      `${siteSEO.baseUrl}${siteSEO.defaultImage}`,
      eventStatus:    "https://schema.org/EventScheduled",
      eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
      isAccessibleForFree: true,
      location: {
        "@type": "VirtualLocation",
        url:     "https://zoom.us",
      },
      organizer: {
        "@type": "Organization",
        name:    siteSEO.siteName,
        url:     siteSEO.baseUrl,
        email:   siteSEO.email,
      },
      performer: {
        "@type": "Person",
        name:    siteSEO.founder,
        jobTitle: "Founder, CoachEasily",
        url:     siteSEO.baseUrl,
      },
      offers: {
        "@type":         "Offer",
        price:           "0",
        priceCurrency:   "INR",
        availability:    "https://schema.org/InStock",
        url:             siteSEO.baseUrl,
        validFrom:       "2026-01-01",
      },
    },

    /* Person — Purushottam Hambarde */
    {
      "@context": "https://schema.org",
      "@type":    "Person",
      name:       siteSEO.founder,
      jobTitle:   "Founder",
      worksFor: {
        "@type": "Organization",
        name:    siteSEO.siteName,
        url:     siteSEO.baseUrl,
      },
      knowsAbout: [
        "Online Coaching",
        "Coaching Business Blueprint",
        "AI Coaching Tools",
        "Course Creation",
        "Coaching Pricing Strategy",
      ],
    },

    /* Organization */
    {
      "@context":   "https://schema.org",
      "@type":      "Organization",
      name:         siteSEO.siteName,
      url:          siteSEO.baseUrl,
      logo:         `${siteSEO.baseUrl}/android-chrome-192x192.png`,
      image:        `${siteSEO.baseUrl}${siteSEO.defaultImage}`,
      description:  siteSEO.defaultDescription,
      email:        siteSEO.email,
      foundingDate: siteSEO.foundingYear,
      founder: { "@type": "Person", name: siteSEO.founder },
      knowsAbout: [
        "Coaching Business",
        "AI Sprint",
        "Online Education",
        "Course Creation",
        "Coaching Niche",
        "Coaching Pricing",
      ],
      sameAs: [
        "https://www.instagram.com/coacheasily",
        "https://www.youtube.com/@CoachEasily",
      ],
    },

    /* WebSite */
    {
      "@context": "https://schema.org",
      "@type":    "WebSite",
      name:       siteSEO.siteName,
      url:        siteSEO.baseUrl,
    },

    /* FAQPage — pulled from the page content */
    {
      "@context": "https://schema.org",
      "@type":    "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name:    "Is the AI Sprint really free?",
          acceptedAnswer: {
            "@type": "Answer",
            text:    "Yes, 100% free. No hidden charges, no surprise upsell during the session. Purushottam's philosophy is simple: deliver massive value first.",
          },
        },
        {
          "@type": "Question",
          name:    "How is this different from other webinars?",
          acceptedAnswer: {
            "@type": "Answer",
            text:    "This AI Sprint uses an actual AI tool — live, in real time — to build your personalized coaching blueprint. You leave with an executable plan, not just notes.",
          },
        },
        {
          "@type": "Question",
          name:    "How long is the session?",
          acceptedAnswer: {
            "@type": "Answer",
            text:    "Just 30 minutes. You'll get a complete personalized coaching blueprint including your niche, ideal student profile, course curriculum, pricing, and an 8-week roadmap.",
          },
        },
        {
          "@type": "Question",
          name:    "Do I need any technical knowledge?",
          acceptedAnswer: {
            "@type": "Answer",
            text:    "Absolutely not. This is designed for coaches, not tech experts. The AI does all the heavy lifting — you just answer a few simple questions and watch your blueprint get built live.",
          },
        },
      ],
    },
  ];

  return (
    <html
      lang="en"
      className={`${dmSerif.variable} ${urbanist.variable} ${poppins.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        {/* Preconnect for fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* Preload hero founder image (LCP) */}
        <link
          rel="preload"
          as="image"
          href="/image/userimg.png"
          fetchPriority="high"
        />

        {/* JSON-LD structured data */}
        {jsonLd.map((schema, i) => (
          <script
            key={i}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}
      </head>

      <body
        className="bg-[#0b1628] text-white font-sans antialiased min-h-screen"
        suppressHydrationWarning
      >
        <ScrollToTop />
        <main className="min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}
