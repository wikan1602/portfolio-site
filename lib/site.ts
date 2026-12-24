export const site = {
  url: "https://wikan-ai.my.id",
  name: "Wikan Priambudi",
  role: "AI and automation engineer",
  description:
    "Wikan Priambudi is a biomedical engineer in Bandung who builds AI, data pipelines and automation for data that has to stay in-house.",
  github: "https://github.com/wikan1602",
  linkedin: "https://linkedin.com/in/wikan-priambudi",
};

export const NAV = [
  { href: "/portfolio", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Writing" },
];

// Serialized for a <script> tag, with "<" escaped so content can't close it.
export const jsonLd = (data: object) => ({
  __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c"),
});

// Page metadata. A page's openGraph replaces the layout's, so the image is repeated.
export const pageMeta = (title: string, description: string, path: string) => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    title: `${title} | ${site.name}`,
    description,
    url: path,
    siteName: site.name,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `${site.name}, ${site.role}` }],
  },
});
