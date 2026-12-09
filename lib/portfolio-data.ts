// Single source of truth for the portfolio's personal content.
// Everything marked "placeholder" is meant to be replaced with your real details.

export const profile = {
  name: "Abdo Rabe",
  fullName: "Abdelrahman Mohamed Rabie",
  fullNameAr: "عبدالرحمن محمد ربيع",
  roleAr: "مطور واجهات أمامية",
  // Other spellings people search for (Arabic, transliterations, nickname, site name).
  alternateNames: [
    "Abdelrahman Mohamed Rabie",
    "Abdelrahman Rabie",
    "Abdulrahman Mohamed Rabie",
    "Abdel Rahman Rabie",
    "Abdo Rabie",
    "Abdo Rabe",
    "abdorabe",
    "عبدالرحمن محمد ربيع",
    "عبد الرحمن محمد ربيع",
    "عبدالرحمن ربيع",
    "عبده ربيع",
  ],
  initials: "AR",
  role: "Front-End Developer",
  yearsOfExperience: 3,
  /** Full experience wording, matching the CV: Feb 2023 – Nov 2026, part-time. */
  experienceText: "3 years 9 months",
  location: "Egypt",
  locationAr: "مصر",
  countryCode: "EG",
  email: "abdorabe160@gmail.com",
  siteUrl: "https://abdorabe.vercel.app",
  github: "https://github.com/abdorabe160",
  availability: "Open to new opportunities",
  socials: [
    {
      label: "Facebook",
      href: "https://www.facebook.com/share/1Hked52YGr/",
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/abdo_rabe30_0",
    },
    {
      label: "WhatsApp",
      href: "https://wa.me/201030152633",
    },
  ],
  // Optional form backend (Formspree, Getform, Basin, ...). When unset, the
  // contact form opens the visitor's email app pre-filled instead.
  contactFormEndpoint: process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT,
} as const;

export const expertise = [
  {
    name: "AI-Assisted Front-End",
    description:
      "Steering AI coding tools with design languages and agent skills so generated interfaces stay on-brand, intentional, and free of generic defaults.",
  },
  {
    name: "Design Systems",
    description:
      "Token-driven systems, reusable components, and responsive layouts that stay consistent across themes, stores, and marketing pages.",
  },
  {
    name: "Testing & Automation",
    description:
      "Playwright scripts that audit my store themes at phone and desktop widths: axe accessibility checks, overflow and tap-target checks, and scripted shopping-flow runs.",
  },
] as const;

export const stack = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Framer Motion",
  "GSAP",
  "Three.js",
  "Playwright",
  "MCP",
  "AI Tooling",
] as const;

export type Project = {
  slug:
    | "dolab-streetwear"
    | "fashion-try-on"
    | "decafe-coffee-theme"
    | "velora-desserts"
    | "lamp-store"
    | "electronics-store-theme"
    | "sportswear-theme"
    | "mish-mavin-theme"
    | "qassa-theme"
    | "noir-theme"
    | "atelier-theme"
    | "aura-theme"
    | "element-theme"
    | "hasa-theme"
    | "satr-theme"
    | "mina-theme"
    | "eclat-theme"
    | "ranna-theme"
    | "talla-theme"
    | "noir-studio-store"
    | "atelier-womenswear-store"
    | "district-streetwear-store"
    | "casa-living-store"
    | "ore-jewellery-store"
    | "step-footwear-store";
  title: string;
  category: string;
  year: string;
  summary: string;
  description: string;
  tags: readonly string[];
  liveUrl?: string;
  /**
   * Set when the live demo was opened in a browser and confirmed down. The card
   * keeps its cover and write-up but drops the live-site link. Remove this field
   * (and re-check the URL) once the demo is back.
   */
  liveStatus?: { state: "unavailable"; checked: string };
  /** Merchant dashboard of a storefront project (opened from its own button on the card). */
  dashboardUrl?: string;
  /** Shown under a dashboard link: where the dashboard's figures come from. */
  dataNote?: string;
  sourceUrl?: string;
  /** Shown only for featured projects, see `featuredProjects` below. */
  details?: ProjectDetails;
};

// Every field here must be backed by the project's source or the live site.
// Notes on the evidence for each entry live in CHANGES-2026-11-23.md.
export type ProjectDetails = {
  role: string;
  stack: string;
  challenge: string;
  /** Demo vs client work. Nothing found so far supports a client claim. */
  kind: string;
};

const demoDashboardNote =
  "Sample catalogue. Dashboard figures are generated demo data, not real sales or customers.";

const frontEndRole = "Design and front-end build";

export const projects: readonly Project[] = [
  {
    slug: "noir-studio-store",
    title: "NOIR STUDIO Menswear Store",
    category: "E-commerce Storefront",
    year: "2026",
    summary: "An editorial menswear store with its own merchant dashboard.",
    description:
      "A premium contemporary menswear store in black and warm white: a cinematic hero, a monochrome collection, a filterable catalogue, quick view and cart, plus a full merchant dashboard with orders, customers, inventory, discounts and analytics, in Arabic and English.",
    tags: ["Next.js", "TypeScript", "Merchant Dashboard", "RTL", "Bilingual"],
    liveUrl: "https://noir-studio-store.vercel.app/",
    dashboardUrl: "https://noir-studio-store.vercel.app/admin",
    dataNote: demoDashboardNote,
    details: {
      role: frontEndRole,
      stack: "Next.js 16, React 19, TypeScript, Tailwind CSS 4, Recharts. Front end only: no backend or database.",
      challenge:
        "One codebase runs six separate brand stores (NOIR STUDIO, ATELIER, DISTRICT, CASA LIVING, ORÉ, STEP). A build-time setting picks the store, a request proxy maps clean URLs to it, and a seeded generator gives each dashboard consistent orders and customers.",
      kind: "Demo store with generated data. No real orders, customers or client.",
    },
  },
  {
    slug: "atelier-womenswear-store",
    title: "ATELIER Womenswear Store",
    category: "E-commerce Storefront",
    year: "2026",
    summary: "A soft, feminine fashion store with arched imagery and shoppable looks.",
    description:
      "Modern women's fashion in ivory, rose and cocoa: arch-framed product cards, staggered grids, shoppable featured looks and rotating testimonials, with a merchant dashboard for orders, customers, campaigns and analytics, in Arabic and English.",
    tags: ["Next.js", "TypeScript", "Merchant Dashboard", "RTL", "Bilingual"],
    liveUrl: "https://atelier-womenswear-store.vercel.app/",
    dashboardUrl: "https://atelier-womenswear-store.vercel.app/admin",
    dataNote: demoDashboardNote,
  },
  {
    slug: "district-streetwear-store",
    title: "DISTRICT Streetwear Store",
    category: "E-commerce Storefront",
    year: "2026",
    summary: "A loud streetwear store built around drops and limited runs.",
    description:
      "Black, off-white and acid lime: marquee tickers, a ranked best-seller rail, a lookbook, limited-stock progress bars and bold block cards, with a merchant dashboard for drops, discounts and analytics, in Arabic and English.",
    tags: ["Next.js", "TypeScript", "Merchant Dashboard", "RTL", "Bilingual"],
    liveUrl: "https://district-streetwear-store.vercel.app/",
    dashboardUrl: "https://district-streetwear-store.vercel.app/admin",
    dataNote: demoDashboardNote,
  },
  {
    slug: "casa-living-store",
    title: "CASA LIVING Furniture Store",
    category: "E-commerce Storefront",
    year: "2026",
    summary: "A furniture store where you shop the room straight from the photo.",
    description:
      "Premium furniture and interiors in ivory, sand and walnut: tap hotspots on the living-room photo to shop each piece, browse by room, compare finishes and configurations, and read dimensions, assembly and warranty, with a dashboard showing sales by room and material.",
    tags: ["Next.js", "Interactive UI", "Merchant Dashboard", "RTL", "Bilingual"],
    liveUrl: "https://casa-living-store.vercel.app/",
    dashboardUrl: "https://casa-living-store.vercel.app/admin",
    dataNote: demoDashboardNote,
  },
  {
    slug: "ore-jewellery-store",
    title: "ORÉ Jewellery Store",
    category: "E-commerce Storefront",
    year: "2026",
    summary: "A fine jewellery and accessories store with a gift guide.",
    description:
      "Soft ivory, champagne gold and espresso: an editorial hero, close-up galleries, ring and bracelet sizes, complimentary gift packaging, and a tabbed gift guide, with a dashboard tracking popular materials and gift purchases, in Arabic and English.",
    tags: ["Next.js", "Luxury UI", "Merchant Dashboard", "RTL", "Bilingual"],
    liveUrl: "https://ore-jewellery-store.vercel.app/",
    dashboardUrl: "https://ore-jewellery-store.vercel.app/admin",
    dataNote: demoDashboardNote,
  },
  {
    slug: "step-footwear-store",
    title: "STEP Footwear Store",
    category: "E-commerce Storefront",
    year: "2026",
    summary: "A sporty footwear store with live size availability.",
    description:
      "White, graphite and electric lime: a bold campaign hero, men's and women's edits, EU size chips that cross out sold-out sizes, and fit and comfort details, with a dashboard showing sales and inventory by size, gender and colour, in Arabic and English.",
    tags: ["Next.js", "TypeScript", "Merchant Dashboard", "RTL", "Bilingual"],
    liveUrl: "https://step-footwear-store.vercel.app/",
    dashboardUrl: "https://step-footwear-store.vercel.app/admin",
    dataNote: demoDashboardNote,
  },
  {
    slug: "dolab-streetwear",
    title: "DOLAB Streetwear Store",
    category: "E-commerce Storefront",
    year: "2026",
    summary: "A premium streetwear store where real garments hang on a clothes rail.",
    description:
      "A minimal streetwear store built with Next.js: real garments hang edge-on from a chrome rail, swing on their hooks and turn to face you on hover, and each one opens into a focused view with sizes, an add-to-bag flow, search, and a filterable catalogue.",
    tags: ["Next.js", "3D CSS", "Interactive UI", "Responsive UI", "E-commerce"],
    liveUrl: "https://dolab-store.vercel.app/",
    sourceUrl: "#", // placeholder: your repo link
    details: {
      role: frontEndRole,
      stack: "Next.js with CSS 3D transforms (no WebGL).",
      challenge:
        "Making a rail of garments that swing and turn on hover still usable from the keyboard: arrow keys move along the rail and Enter lifts a piece off it.",
      kind: "Demo store. No real orders or client.",
    },
  },
  {
    slug: "fashion-try-on",
    title: "Arabic 3D Try-On Store",
    category: "E-commerce Storefront",
    year: "2026",
    summary: "An Arabic fashion store where 3D characters try on every piece you pick.",
    description:
      "A Three.js storefront with realistic male and female characters: each garment is fitted on the body, layers over what's already worn, and moves with the character as it stands, walks and puts the clothes on.",
    tags: ["Three.js", "3D", "Next.js", "RTL", "E-commerce"],
    liveUrl: "https://fashion-try-on-eight.vercel.app/",
    sourceUrl: "#", // placeholder: your repo link
    details: {
      role: frontEndRole,
      stack: "Next.js, Three.js and glTF character models, with an Arabic RTL interface.",
      challenge:
        "Fitting each garment to the character's body and layering it over what's already worn, so the whole outfit keeps moving with the character as it stands, walks and dresses.",
      kind: "Demo store. No real orders or client.",
    },
  },
  {
    slug: "decafe-coffee-theme",
    title: "DECAFE Coffee Theme",
    category: "E-commerce Theme",
    year: "2026",
    summary: "A premium specialty coffee store theme with a dark, warm roastery feel.",
    description:
      "A specialty coffee storefront for Qumra Cloud: a cinematic pour-over hero, shop-by-category cards, a farm-to-cup coffee journey, product quick view, and a coffee journal, all in Arabic and English with full RTL support.",
    tags: ["Theme Development", "Tailwind CSS", "Alpine.js", "RTL", "Bilingual"],
    liveUrl: "https://coffee.qumra.store/",
    sourceUrl: "#", // placeholder: your repo link
  },
  {
    slug: "velora-desserts",
    title: "Velora Artisan Desserts",
    category: "E-commerce Storefront",
    year: "2026",
    summary: "A luxury dessert boutique where five desserts sit on one turning table.",
    description:
      "A dark, editorial patisserie store built with Next.js: scrolling turns a wooden table to bring each dessert forward, you can drag to look around it, and every dessert opens into its own story, ingredients, and order button.",
    tags: ["Next.js", "Scroll Animation", "Interactive UI", "Responsive UI", "E-commerce"],
    liveUrl: "https://velora-desserts.vercel.app/",
    sourceUrl: "#", // placeholder: your repo link
    details: {
      role: frontEndRole,
      stack: "Next.js, Three.js and five glTF dessert models.",
      challenge:
        "Driving one 3D table from two inputs: scrolling turns it to bring each dessert forward, while dragging lets you look around the one in front.",
      kind: "Demo store. No real orders or client.",
    },
  },
  {
    slug: "lamp-store",
    title: "Lamp Lighting Store",
    category: "E-commerce Storefront",
    year: "2026",
    summary: "A premium Arabic storefront for home LED lighting with a day/night mode.",
    description:
      "An RTL lighting store built with Next.js: a lights on/off toggle that swaps every scene from day to night, an ivory and champagne-gold palette, a filterable catalogue with search and sorting, and a slide-out cart.",
    tags: ["Next.js", "Day / Night Mode", "RTL", "Responsive UI", "E-commerce"],
    liveUrl: "https://lamp-store-one.vercel.app/",
    sourceUrl: "#", // placeholder: your repo link
  },
  {
    slug: "electronics-store-theme",
    title: "Electronics Store Theme",
    category: "E-commerce Theme",
    year: "2026",
    summary: "A liquid glass e-commerce theme for an electronics store.",
    description:
      "A full electronics store theme built with a liquid glass design: frosted translucent panels, soft blur layers, and vibrant gradients over an RTL storefront with category navigation, product listings, and offers.",
    tags: ["Liquid Glass", "Theme Development", "CSS Animations", "Responsive UI", "RTL"],
    liveUrl: "https://electronics-store.qumra.store/",
    // Opened in a browser on 2026-11-23: Qumra "This store isn't available right now" (HTTP 404).
    liveStatus: { state: "unavailable", checked: "November 2026" },
    sourceUrl: "#", // placeholder: your repo link
  },
  {
    slug: "sportswear-theme",
    title: "Sportswear Theme",
    category: "E-commerce Theme",
    year: "2026",
    summary: "A sportswear store theme built for apparel brands.",
    description:
      "A dedicated theme for a sportswear brand: bold product grids, filterable collections, and a streamlined checkout flow, all wrapped in a liquid glass interface that keeps the focus on the apparel.",
    tags: ["Theme Development", "Liquid Glass", "CSS Animations", "Responsive UI", "RTL"],
    liveUrl: "https://bulk.qumra.store/",
    sourceUrl: "#", // placeholder: your repo link
  },
  {
    slug: "mish-mavin-theme",
    title: "Mish-Mavin Apparel Theme",
    category: "E-commerce Theme",
    year: "2026",
    summary: "A clean, bilingual store theme for sportswear and casual wear.",
    description:
      "A minimal, editorial storefront for a men's and women's apparel brand: a promo hero slider, an announcement marquee, shop-by-category grids, and an Arabic/English interface with full RTL support.",
    tags: ["Theme Development", "Responsive UI", "RTL", "Bilingual", "E-commerce"],
    liveUrl: "https://mish-mavin.qumra.store/",
    sourceUrl: "#", // placeholder: your repo link
  },

  {
    slug: "qassa-theme",
    title: "QASSA Fashion Theme",
    category: "E-commerce Theme",
    year: "2026",
    summary: "A women's fashion theme for Qumra Cloud with live stock checks and quick view.",
    description:
      "A bright, editorial women's fashion storefront: a server-rendered product card with a matching Alpine.js twin, live stock checks, quick view, a slide-out cart, and an Arabic/English interface with full RTL support.",
    tags: ["Theme Development", "Nunjucks", "Tailwind CSS", "RTL", "Bilingual"],
    liveUrl: "https://qessa.qumra.store/",
    details: {
      role: frontEndRole,
      stack: "Qumra Cloud theme: Nunjucks templates, Alpine.js, Tailwind CSS and vanilla JavaScript.",
      challenge:
        "Product lists from the platform don't say whether an item is in stock or needs options. Cards near the viewport check each product lazily, two requests at a time, and add-to-cart falls back to a quick-view picker when a product needs a size or colour.",
      kind: "Store theme shown on a demo store.",
    },
  },
  {
    slug: "noir-theme",
    title: "NOIR Fragrance House Theme",
    category: "E-commerce Theme",
    year: "2026",
    summary: "A luxury perfume theme where one beam of light falls on every bottle.",
    description:
      "A night-time fragrance house in black, charcoal and ivory with a single champagne accent. A spotlight motif runs through the hero, cards and product page, and scent notes and families are read straight from product tags.",
    tags: ["Theme Development", "Luxury UI", "Tag-driven UI", "RTL", "Bilingual"],
    liveUrl: "https://noir.qumra.store/",
  },
  {
    slug: "atelier-theme",
    title: "ATELIER Perfumer Theme",
    category: "E-commerce Theme",
    year: "2026",
    summary: "An independent perfumer's theme styled like a printed magazine.",
    description:
      "Cream paper, warm brown type and a single olive accent. Its signature scent strip appears on every product card, splits the notes into three strips on the product page, and labels the samples in the lab section.",
    tags: ["Theme Development", "Editorial Design", "Design Tokens", "RTL", "Bilingual"],
    liveUrl: "https://atelier.qumra.store/",
  },
  {
    slug: "aura-theme",
    title: "AURA Beauty Theme",
    category: "E-commerce Theme",
    year: "2026",
    summary: "A soft, modern fragrance and beauty theme with a scent finder.",
    description:
      "An ivory and blush storefront built around a notes pyramid of three overlapping circles: tap a mood on the home page and the matching perfumes appear, and the same circles break down each scent on the product page.",
    tags: ["Theme Development", "Interactive UI", "Tailwind CSS", "RTL", "Bilingual"],
    liveUrl: "https://aura-store.qumra.store/",
  },
  {
    slug: "element-theme",
    title: "ELEMENT Oud Theme",
    category: "E-commerce Theme",
    year: "2026",
    summary: "An Arabic oud and incense theme built around a mashrabiya grid.",
    description:
      "A storefront for Gulf and Middle East shoppers: oud oils, incense and musk in familiar sizes like tola and gram. A carved mashrabiya grid of ingredients filters products live on the home page and reappears on cards and product pages.",
    tags: ["Theme Development", "Interactive Filters", "Arabic UX", "RTL", "Bilingual"],
    liveUrl: "https://element.qumra.store/",
    details: {
      role: frontEndRole,
      stack: "Qumra Cloud theme: Nunjucks templates, Alpine.js, Tailwind CSS and vanilla JavaScript.",
      challenge:
        "A live ingredient filter built from free-form Arabic and English product tags: it counts the notes on each product, filters as you tap, then hands off to the platform's own shop filters.",
      kind: "Store theme shown on a demo store.",
    },
  },
  {
    slug: "hasa-theme",
    title: "HASA Silver Jewellery Theme",
    category: "E-commerce Theme",
    year: "2026",
    summary: "A sculptural silver jewellery theme where everything is a river pebble.",
    description:
      "Pebble grey, wet charcoal and a single amber accent. Every product image sits in one of six pebble masks so no two neighbours match, a stack builder piles pieces like stones, and soft, rounded corners run through the whole theme.",
    tags: ["Theme Development", "CSS Masks", "Design System", "RTL", "Bilingual"],
    liveUrl: "https://hasa.qumra.store/",
  },
  {
    slug: "satr-theme",
    title: "SATR Gold Jewellery Theme",
    category: "E-commerce Theme",
    year: "2026",
    summary: "A fine gold name-jewellery theme drawn with a single golden thread.",
    description:
      "For everyday gold: initial and name necklaces, thin rings and engravable bracelets. One gold line underlines the headings, draws itself into a necklace in the hero, and hangs every product image from a small ring.",
    tags: ["Theme Development", "SVG Animation", "Typography", "RTL", "Bilingual"],
    liveUrl: "https://star.qumra.store/",
  },
  {
    slug: "mina-theme",
    title: "MINA Watch Theme",
    category: "E-commerce Theme",
    year: "2026",
    summary: "A tool-watch theme you can read at a glance, like a dial.",
    description:
      "Steel grey, white dial surfaces and one red seconds-hand accent. A 60-tick minute track rings the hero and a to-scale case drawing on each product page, fills up as the free-shipping meter in the cart, and spins as the loader, with Arabic-Indic numerals on the dials.",
    tags: ["Theme Development", "SVG", "Micro-interactions", "RTL", "Bilingual"],
    liveUrl: "https://mina-store.qumra.store/",
  },
  {
    slug: "eclat-theme",
    title: "ÉCLAT Jewellery Theme",
    category: "E-commerce Theme",
    year: "2026",
    summary: "A fine jewellery and accessories theme with soft ivory, champagne gold and espresso tones.",
    description:
      "Soft ivory, champagne gold and espresso: an editorial hero, close-up galleries, ring and bracelet sizes, complimentary gift packaging, and a tabbed gift guide, with a dashboard tracking popular materials and gift purchases, in Arabic and English.",
    tags: ["Theme Development", "Luxury UI", "Tailwind CSS", "RTL", "Bilingual"],
    liveUrl: "https://eclat.qumra.store/",
  },
  {
    slug: "ranna-theme",
    title: "RANNA Sunglasses Store",
    category: "E-commerce Storefront",
    year: "2026",
    summary: "A sunglasses storefront built on Qumra Cloud with clean product grids and quick view.",
    description:
      "A bright editorial storefront for sunglasses and accessories: category navigation, product listings with stock checks, quick view, slide-out cart, and an Arabic/English interface with full RTL support.",
    tags: ["Theme Development", "Nunjucks", "Tailwind CSS", "RTL", "Bilingual"],
    liveUrl: "https://ranna.qumra.store/",
  },
  {
    slug: "talla-theme",
    title: "TALLA Apparel Store",
    category: "E-commerce Storefront",
    year: "2026",
    summary: "An apparel store theme for casual wear and streetwear drops.",
    description:
      "A dedicated theme for an apparel brand: bold product grids, filterable collections, lookbook sections, and a streamlined checkout flow, all wrapped in a liquid glass interface that keeps the focus on the apparel.",
    tags: ["Theme Development", "Liquid Glass", "CSS Animations", "Responsive UI", "RTL"],
    liveUrl: "https://talla.qumra.store/",
  },
];

// Shown first, in this order, with role / stack / challenge / kind. Everything
// else sits behind "Show more". Chosen for distinct technical work that the
// source or the live site can back up (see CHANGES-2026-11-23.md).
export const featuredProjects: readonly Project["slug"][] = [
  "fashion-try-on",
  "velora-desserts",
  "noir-studio-store",
  "dolab-streetwear",
  "qassa-theme",
  "element-theme",
];

// Third-party tools I use. These are other people's products, so the cards
// say what each tool is and link to it; they make no claims about my work.
export type Skill = {
  slug: "impeccable" | "taste-skill" | "vercel" | "magic-mcp" | "playwright";
  title: string;
  category: string;
  /** What the tool is, in its own words. Not a claim about my work. */
  summary: string;
  repoUrl: string;
  liveUrl?: string;
};

export const skills: readonly Skill[] = [
  {
    slug: "impeccable",
    title: "Impeccable",
    category: "Design Systems",
    summary: "The design language that makes your AI harness better at design.",
    repoUrl: "https://github.com/pbakaus/impeccable",
    liveUrl: "https://impeccable.style",
  },
  {
    slug: "taste-skill",
    title: "Taste Skill",
    category: "AI Tooling",
    summary: "Gives your AI good taste, so it stops generating generic slop.",
    repoUrl: "https://github.com/Leonxlnx/taste-skill",
    liveUrl: "https://tasteskill.dev",
  },
  {
    slug: "vercel",
    title: "Vercel",
    category: "Deploy & Preview",
    summary: "Develop. Preview. Ship.",
    repoUrl: "https://github.com/vercel/vercel",
    liveUrl: "https://vercel.com",
  },
  {
    slug: "magic-mcp",
    title: "Magic MCP",
    category: "Developer Tooling",
    summary: "Like v0, but inside your editor.",
    repoUrl: "https://github.com/21st-dev/magic-mcp",
    liveUrl: "https://21st.dev/mcp",
  },
  {
    slug: "playwright",
    title: "Playwright",
    category: "Testing & Automation",
    summary: "A framework for web testing and automation.",
    repoUrl: "https://github.com/microsoft/playwright",
    liveUrl: "https://playwright.dev",
  },
];

// My own contributions to the tools above (merged PRs, published skills, etc.).
// Rendered only when non-empty. Add entries only with links you've confirmed.
export type ToolContribution = {
  tool: Skill["slug"];
  title: string;
  href: string;
};

export const toolContributions: readonly ToolContribution[] = [];
