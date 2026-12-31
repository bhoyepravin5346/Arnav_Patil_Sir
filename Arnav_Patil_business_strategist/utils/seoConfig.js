// utils/seoConfig.js — CoachEasily AI Sprint landing page SEO config

// ─── Site-wide settings ──────────────────────────────────────────────────────
export const siteSEO = {
  siteName:           "CoachEasily",
  defaultTitle:       "Free Live AI Sprint — Build Your 6-Figure Coaching Blueprint in 30 Minutes | CoachEasily",
  defaultDescription: "Join 12,000+ coaches in a free 30-minute live AI Sprint. An AI tool builds your personalized coaching blueprint — niche, pricing, curriculum & 8-week roadmap — live, for free.",
  baseUrl:            "https://aisprint.coacheasily.com",
  defaultImage:       "/og-coacheasily.jpg",
  locale:             "en_IN",
  email:              "support@coacheasily.com",
  phone:              "+91 00000 00000",
  founder:            "Purushottam Hambarde",
  foundingYear:       "2020",
  twitterHandle:      "@CoachEasily",
};

// ─── Keywords ────────────────────────────────────────────────────────────────
export const seoKeywords = {
  core: [
    "free AI coaching sprint",
    "coaching blueprint AI",
    "6-figure coaching business",
    "build coaching business online",
    "free coaching webinar India",
    "CoachEasily AI Sprint",
    "Purushottam Hambarde coaching",
    "coaching niche finder AI",
  ],
  coaching: [
    "how to start coaching business India",
    "online coaching business plan",
    "coaching niche selection",
    "coaching pricing strategy",
    "first 1 lakh coaching business",
    "coaching course curriculum builder",
    "ideal student profile coaching",
    "coaching revenue calculator",
  ],
  ai: [
    "AI coaching tools India",
    "AI business plan coach",
    "AI personalized coaching blueprint",
    "AI live session coaching",
    "ChatGPT for coaches",
    "coaching automation AI",
  ],
  audience: [
    "online coaching India",
    "life coach India",
    "business coach India",
    "health wellness coach India",
    "relationship coach India",
    "spirituality coach India",
    "fitness coach India",
    "start coaching career India",
    "coach training program India",
  ],
  event: [
    "free live coaching workshop",
    "free Zoom workshop India",
    "live AI sprint coaching",
    "free coaching masterclass 2026",
    "online coaching event India",
    "free business blueprint session",
  ],
};

// ─── Page-level SEO (single-page landing, kept for extensibility) ─────────────
export const pageSEO = {
  home: {
    title:       "Free Live AI Sprint — Build Your 6-Figure Coaching Blueprint in 30 Minutes | CoachEasily",
    description: "Join 12,000+ coaches in a 100% free 30-minute live AI Sprint. Watch AI build your personalized coaching niche, pricing & 8-week roadmap — live on Zoom. Register now!",
    keywords:    "free AI coaching sprint, coaching blueprint AI, 6-figure coaching business, CoachEasily, Purushottam Hambarde, free coaching workshop India, online coaching business plan, coaching niche AI, start coaching business India",
    canonical:   "/",
    ogImage:     "/og-coacheasily.jpg",
    h1:          "Build Your 6-Figure Coaching Blueprint in 30 Minutes",
  },
};

// ─── Helper: build Next.js metadata object for any page ──────────────────────
export function buildMetadata(pageKey) {
  const seo = pageSEO[pageKey] || pageSEO.home;
  return {
    title:       seo.title,
    description: seo.description,
    keywords:    seo.keywords,
    alternates:  { canonical: `${siteSEO.baseUrl}${seo.canonical}` },
    openGraph: {
      title:       seo.title,
      description: seo.description,
      url:         `${siteSEO.baseUrl}${seo.canonical}`,
      siteName:    siteSEO.siteName,
      locale:      siteSEO.locale,
      type:        "website",
      images: [
        {
          url:    `${siteSEO.baseUrl}${seo.ogImage || siteSEO.defaultImage}`,
          width:  1200,
          height: 630,
          alt:    seo.title,
        },
      ],
    },
    twitter: {
      card:        "summary_large_image",
      title:       seo.title,
      description: seo.description,
      images:      [`${siteSEO.baseUrl}${seo.ogImage || siteSEO.defaultImage}`],
    },
    robots: {
      index:     true,
      follow:    true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
  };
}

// ─── BreadcrumbList JSON-LD helper ───────────────────────────────────────────
export function getBreadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type":    "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type":    "ListItem",
      position:   i + 1,
      name:       item.name,
      item:       `${siteSEO.baseUrl}${item.href}`,
    })),
  };
}

// ─── Service JSON-LD helper ───────────────────────────────────────────────────
export function getServiceSchema(seoData, category, slug) {
  return {
    "@context": "https://schema.org",
    "@type":    "Service",
    name:        seoData.h1,
    description: seoData.description,
    url:         `${siteSEO.baseUrl}/${category}/${slug}`,
    provider: {
      "@type": "Organization",
      name:    siteSEO.siteName,
      url:     siteSEO.baseUrl,
    },
  };
}

// ─── Article JSON-LD helper ───────────────────────────────────────────────────
export function getArticleSchema(blog) {
  return {
    "@context": "https://schema.org",
    "@type":    "Article",
    headline:   blog.title,
    description: blog.excerpt,
    image:      `${siteSEO.baseUrl}${blog.image}`,
    author: {
      "@type":    "Person",
      name:       blog.author,
      jobTitle:   blog.authorRole,
    },
    publisher: {
      "@type": "Organization",
      name:    siteSEO.siteName,
    },
    datePublished:     blog.date,
    dateModified:      blog.date,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id":   `${siteSEO.baseUrl}/blog/${blog.slug}`,
    },
    keywords: blog.tags ? blog.tags.join(", ") : "",
  };
}

// ─── FAQ JSON-LD helper ───────────────────────────────────────────────────────
export function getFAQSchema(faqs) {
  return {
    "@context": "https://schema.org",
    "@type":    "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name:    faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}
