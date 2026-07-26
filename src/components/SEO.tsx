import { useEffect } from "react";
import { config } from "../config";

type SEOProps = {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  type?: "website" | "profile" | "article";
  noIndex?: boolean;
};

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  if (!content) return;
  let el = document.head.querySelector<HTMLMetaElement>(
    `meta[${attr}="${key}"]`
  );
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertLink(
  rel: string,
  href: string,
  extra?: Record<string, string>,
  selectorExtra = ""
) {
  let el = document.head.querySelector<HTMLLinkElement>(
    `link[rel="${rel}"]${selectorExtra}${extra?.type ? `[type="${extra.type}"]` : ""}`
  );
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
  if (extra) {
    Object.entries(extra).forEach(([k, v]) => el!.setAttribute(k, v));
  }
}

function formatTitle(title: string, template: string, defaultTitle: string) {
  if (!title || title === defaultTitle) return defaultTitle;
  if (title.includes("|")) return title;
  return template.replace("%s", title);
}

function upsertJsonLd(id: string, data: Record<string, unknown>) {
  let el = document.getElementById(id) as HTMLScriptElement | null;
  if (!el) {
    el = document.createElement("script");
    el.id = id;
    el.type = "application/ld+json";
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
}

/**
 * Per-route SEO head manager for the SPA.
 * Call once near the top of each page/route.
 */
export default function SEO({
  title,
  description,
  path = "/",
  image,
  type = "website",
  noIndex = false,
}: SEOProps) {
  useEffect(() => {
    const { seo, developer, contact, social, about, projects } = config;
    const siteUrl = (seo.siteUrl || "").replace(/\/$/, "");
    const pageTitle = formatTitle(
      title || seo.defaultTitle,
      seo.titleTemplate,
      seo.defaultTitle
    );
    const pageDescription = description || seo.defaultDescription;
    const pageUrl = `${siteUrl}${path === "/" ? "" : path}`;
    const ogImage = `${siteUrl}${image || seo.ogImage}`;

    document.title = pageTitle;
    document.documentElement.lang = "en";

    upsertMeta("name", "description", pageDescription);
    upsertMeta("name", "keywords", seo.keywords.join(", "));
    upsertMeta("name", "author", developer.fullName);
    upsertMeta("name", "creator", developer.fullName);
    upsertMeta("name", "publisher", developer.fullName);
    upsertMeta(
      "name",
      "robots",
      noIndex
        ? "noindex, nofollow"
        : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
    );
    upsertMeta(
      "name",
      "googlebot",
      noIndex ? "noindex, nofollow" : "index, follow"
    );
    upsertMeta("name", "theme-color", "#0b080c");
    upsertMeta("name", "color-scheme", "dark");
    upsertMeta("name", "application-name", seo.siteName);
    upsertMeta("name", "apple-mobile-web-app-title", developer.fullName);
    upsertMeta("name", "apple-mobile-web-app-capable", "yes");
    upsertMeta("name", "mobile-web-app-capable", "yes");
    upsertMeta("name", "format-detection", "telephone=no");
    upsertMeta("name", "geo.region", "PK-SD");
    upsertMeta("name", "geo.placename", social.location);
    upsertMeta("name", "ICBM", "24.8607, 67.0011");

    // Open Graph
    upsertMeta("property", "og:type", type === "profile" ? "profile" : type);
    upsertMeta("property", "og:site_name", seo.siteName);
    upsertMeta("property", "og:locale", seo.locale);
    upsertMeta("property", "og:title", pageTitle);
    upsertMeta("property", "og:description", pageDescription);
    upsertMeta("property", "og:url", pageUrl);
    upsertMeta("property", "og:image", ogImage);
    upsertMeta("property", "og:image:alt", `${developer.fullName} — ${developer.title}`);
    upsertMeta("property", "og:image:type", "image/jpeg");
    upsertMeta("property", "profile:first_name", developer.name);
    upsertMeta("property", "profile:last_name", "Imran");
    upsertMeta("property", "profile:username", social.github);

    // Twitter / X
    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", pageTitle);
    upsertMeta("name", "twitter:description", pageDescription);
    upsertMeta("name", "twitter:image", ogImage);
    upsertMeta("name", "twitter:image:alt", developer.fullName);
    if (seo.twitterHandle) {
      upsertMeta("name", "twitter:site", seo.twitterHandle);
      upsertMeta("name", "twitter:creator", seo.twitterHandle);
    }

    upsertLink("canonical", pageUrl);
    upsertLink("alternate", pageUrl, { hrefLang: "en" }, '[hreflang="en"]');
    upsertLink(
      "alternate",
      pageUrl,
      { hrefLang: "x-default" },
      '[hreflang="x-default"]'
    );
    upsertLink("manifest", "/site.webmanifest");

    // Person + WebSite + ProfessionalService structured data
    upsertJsonLd("ld-person", {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: developer.fullName,
      givenName: developer.name,
      familyName: "Imran",
      url: siteUrl,
      image: ogImage,
      email: contact.email,
      jobTitle: "Founder & Full-Stack (MERN) Developer",
      description: about.description,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Karachi",
        addressRegion: "Sindh",
        addressCountry: "PK",
      },
      worksFor: {
        "@type": "Organization",
        name: "Amtecz",
        url: "https://amtecz.co/",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Sindh Madressatul Islam University",
      },
      knowsAbout: [
        "Next.js",
        "React.js",
        "MERN Stack",
        "OpenAI",
        "LangChain",
        "RAG",
        "AI Agents",
        "Chatbots",
        "Full-Stack Development",
      ],
      sameAs: [
        contact.github,
        contact.linkedin,
        contact.instagram,
        contact.upwork,
        contact.website,
      ],
    });

    upsertJsonLd("ld-website", {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: seo.siteName,
      description: seo.defaultDescription,
      publisher: { "@id": `${siteUrl}/#person` },
      inLanguage: "en",
    });

    upsertJsonLd("ld-profile-page", {
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      "@id": `${pageUrl}#profilepage`,
      url: pageUrl,
      name: pageTitle,
      description: pageDescription,
      mainEntity: { "@id": `${siteUrl}/#person` },
      isPartOf: { "@id": `${siteUrl}/#website` },
    });

    upsertJsonLd("ld-itemlist", {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Featured Projects by Ahsan Imran",
      itemListElement: projects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: project.title,
        description: project.description,
        url: project.link,
      })),
    });
  }, [title, description, path, image, type, noIndex]);

  return null;
}
