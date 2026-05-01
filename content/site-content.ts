/**
 * site-content.ts — single source of truth for ALL page copy.
 *
 * Rules:
 *  - SEO fields: title < 60 chars, description < 160 chars.
 *  - The brand-gradient headline rule: ONE h1 per page (hero), MAX one h2
 *    accent per page. Do not apply gradient text to body copy.
 *  - ogImage paths are relative to /public.
 */

// ─── Shared primitive types ────────────────────────────────────────────────

export interface NavItem {
  label: string;
  href: string;
}

export interface MetaTags {
  title: string; // < 60 chars
  description: string; // < 160 chars
  ogImage: string; // path under /public, e.g. "/images/og/home.jpg"
}

export interface CTABannerContent {
  headline: string;
  subheadline: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ValueProp {
  icon: string; // lucide-react icon name, e.g. "Coffee"
  title: string;
  description: string;
}

// ─── Nav ──────────────────────────────────────────────────────────────────

export interface NavContent {
  logo: string;
  items: NavItem[];
  ctaLabel: string;
  ctaHref: string;
}

// ─── Footer ───────────────────────────────────────────────────────────────

export interface SocialLink {
  platform: string;
  href: string;
  icon: string; // react-icons name
}

export interface FooterContent {
  tagline: string;
  servicesLinks: NavItem[];
  companyLinks: NavItem[];
  contactEmail: string;
  copyright: string;
  socialLinks: SocialLink[];
}

// ─── Home ─────────────────────────────────────────────────────────────────

export interface StatItem {
  value: string;
  label: string;
}

export interface ServiceCard {
  id: string;
  icon: string;
  title: string;
  description: string;
  href: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface HomePageContent {
  meta: MetaTags;
  hero: {
    headline: string;
    subheadline: string;
    primaryCta: NavItem;
    secondaryCta: NavItem;
    badgeText: string;
    socialProof: string;
  };
  stats: StatItem[];
  services: {
    headline: string;
    subheadline: string;
    cards: ServiceCard[];
  };
  whyUs: {
    headline: string;
    subheadline: string;
    items: ValueProp[];
  };
  process: {
    headline: string;
    subheadline?: string;
    steps: ProcessStep[];
  };
  faq: {
    headline: string;
    items: FAQItem[];
  };
  ctaBanner: CTABannerContent;
}

// ─── About ────────────────────────────────────────────────────────────────

export interface AboutPageContent {
  meta: MetaTags;
  hero: {
    headline: string;
    subheadline: string;
  };
  story: {
    headline: string;
    paragraphs: string[];
    image: string;
  };
  mission: {
    headline: string;
    body: string;
  };
  values: {
    headline: string;
    subheadline: string;
    items: ValueProp[];
  };
  ctaBanner: CTABannerContent;
}

// ─── Menu ─────────────────────────────────────────────────────────────────

export interface MenuItem {
  name: string;
  description?: string;
  price: string;
}

export interface MenuCategory {
  id: string;
  title: string;
  description?: string;
  items: MenuItem[];
}

export interface MenuPageContent {
  meta: MetaTags;
  hero: { headline: string; subheadline: string };
  categories: MenuCategory[];
  ctaBanner: CTABannerContent;
}

// ─── Contact ──────────────────────────────────────────────────────────────

export interface ContactPageContent {
  meta: MetaTags;
  hero: {
    headline: string;
    subheadline: string;
  };
  form: {
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    companyLabel: string;
    companyPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    serviceLabel: string;
    serviceOptions: string[];
    budgetLabel: string;
    budgetOptions: string[];
    messageLabel: string;
    messagePlaceholder: string;
    submitLabel: string;
    successMessage: string;
    errorMessage: string;
  };
  info: {
    email: string;
    bookCallLabel: string;
    bookCallSubtext: string;
    calendlyNote: string;
    locationLabel: string;
    locationValue: string;
  };
  faq: {
    headline: string;
    items: FAQItem[];
  };
}

// ─── Root export ──────────────────────────────────────────────────────────

export interface SiteContent {
  agencyName: string;
  tagline: string;
  siteUrl: string;
  nav: NavContent;
  footer: FooterContent;
  home: HomePageContent;
  about: AboutPageContent;
  menu: MenuPageContent;
  contact: ContactPageContent;
}

// ─── Content ──────────────────────────────────────────────────────────────

export const siteContent: SiteContent = {
  agencyName: "Roasted & Co",
  tagline: "Coffee Crafted with Care",
  siteUrl: "https://roasted-and-co-cafe.vercel.app",

  // ── Navigation ────────────────────────────────────────────────────────

  nav: {
    logo: "Roasted & Co",
    items: [
      { label: "Home", href: "/" },
      { label: "Menu", href: "/menu" },
      { label: "Story", href: "/about" },
      { label: "Visit", href: "/contact" },
    ],
    ctaLabel: "Visit Us",
    ctaHref: "/contact",
  },

  // ── Footer ────────────────────────────────────────────────────────────

  footer: {
    tagline: "Specialty coffee, brewed slow, served warm.",
    servicesLinks: [
      { label: "Our Menu", href: "/menu" },
      { label: "Coffee Beans", href: "/menu#beans" },
      { label: "Brewing Classes", href: "/about#events" },
      { label: "Gift Cards", href: "/contact" },
    ],
    companyLinks: [
      { label: "Our Story", href: "/about" },
      { label: "Visit Us", href: "/contact" },
      { label: "Events", href: "/about#events" },
      { label: "Wholesale", href: "/contact" },
    ],
    contactEmail: "hello@roastedandco.com",
    copyright: `© ${new Date().getFullYear()} Roasted & Co. All rights reserved.`,
    socialLinks: [
      { platform: "Instagram", href: "#", icon: "FaInstagram" },
      { platform: "Facebook", href: "#", icon: "FaFacebook" },
    ],
  },

  // ── Home ──────────────────────────────────────────────────────────────

  home: {
    meta: {
      title: "Roasted & Co — Coffee Crafted with Care",
      description:
        "Specialty coffee shop in [City], TX. Single-origin beans, slow-brewed methods, fresh baked goods, and community events. Open daily.",
      ogImage: "/images/og/home.svg",
    },

    hero: {
      headline: "Coffee Crafted with Care",
      subheadline:
        "Single-origin beans, slow-brewed methods, and a warm space to call your second home. Welcome to Roasted & Co.",
      primaryCta: { label: "View Our Menu", href: "/menu" },
      secondaryCta: { label: "Visit Us", href: "/contact" },
      badgeText: "Local Specialty Coffee",
      socialProof: "Open daily at 6 AM — neighborhood favorite since 2018",
    },

    stats: [
      { value: "5+", label: "Years Brewing" },
      { value: "12", label: "Single-Origin Beans" },
      { value: "4.8★", label: "Google Rating" },
      { value: "Daily", label: "Fresh Roast" },
    ],

    services: {
      headline: "More Than Just Coffee",
      subheadline:
        "From your morning espresso to weekend events, we craft experiences worth coming back for.",
      cards: [
        {
          id: "coffee",
          icon: "Coffee",
          title: "Specialty Coffee",
          description:
            "Hand-pulled espresso, pour-overs, cold brew, and seasonal specialties — all from beans we roast weekly.",
          href: "/menu#coffee",
        },
        {
          id: "food",
          icon: "Cookie",
          title: "Fresh Baked Goods",
          description:
            "Pastries baked fresh each morning. Sandwiches, salads, and seasonal treats from local bakeries.",
          href: "/menu#food",
        },
        {
          id: "beans",
          icon: "Package",
          title: "Take-Home Beans",
          description:
            "Whole bean and ground options from our weekly roast. Subscription bags available.",
          href: "/menu#beans",
        },
        {
          id: "events",
          icon: "Music",
          title: "Community Events",
          description:
            "Open mic nights, brewing workshops, latte art classes, and seasonal pop-ups.",
          href: "/about#events",
        },
      ],
    },

    whyUs: {
      headline: "What Makes Us Different",
      subheadline: "We're not the fastest coffee in town. We're the most thoughtful.",
      items: [
        {
          icon: "Leaf",
          title: "Direct-Trade Sourcing",
          description:
            "We buy beans directly from farmers we know by name — better coffee, better futures.",
        },
        {
          icon: "Coffee",
          title: "Roasted Weekly",
          description:
            "Every bean we serve was roasted within the last 7 days. No exceptions, ever.",
        },
        {
          icon: "Users",
          title: "Trained Baristas",
          description:
            "Every team member completes 80 hours of training before pulling shots. Quality is non-negotiable.",
        },
        {
          icon: "Heart",
          title: "Community First",
          description:
            "We host neighborhood events, support local artists, and donate 1% of sales to community causes.",
        },
      ],
    },

    process: {
      headline: "From Farm to Cup",
      steps: [
        {
          number: "01",
          title: "Source",
          description:
            "Direct relationships with farmers in Ethiopia, Colombia, Guatemala, and Kenya.",
        },
        {
          number: "02",
          title: "Roast",
          description:
            "Small-batch roasting weekly in our shop. You can watch us through the window.",
        },
        {
          number: "03",
          title: "Brew",
          description:
            "Pour-over, espresso, French press, AeroPress — we craft each cup to highlight the bean.",
        },
        {
          number: "04",
          title: "Share",
          description: "Served in a warm space designed for slowing down and connecting.",
        },
      ],
    },

    faq: {
      headline: "Common Questions",
      items: [
        {
          question: "Do you have WiFi?",
          answer:
            "Yes! Free fast WiFi for all guests. We do ask that laptops be limited to 2 hours during busy periods (weekends 10 AM - 2 PM) so everyone has a seat.",
        },
        {
          question: "Can I order coffee beans for delivery?",
          answer:
            "Absolutely. Visit our Menu page to see this week's roast. We ship within Texas (orders over $30 ship free) and offer monthly subscriptions.",
        },
        {
          question: "Do you cater events?",
          answer:
            "Yes — we cater meetings, weddings, and private events. Email hello@roastedandco.com with your date and group size for a quote.",
        },
        {
          question: "Are pets allowed?",
          answer:
            "Dogs are welcome on our outdoor patio! Please keep them leashed. Inside seating is for service animals only.",
        },
        {
          question: "What's your busiest time?",
          answer:
            "Weekday mornings 7-9 AM and weekend brunch 9-11 AM. For a quieter visit, try weekday afternoons or right when we open at 6 AM.",
        },
        {
          question: "Do you have non-coffee options?",
          answer:
            "Plenty. Loose-leaf teas (15+ varieties), matcha, hot chocolate, fresh juices, sparkling water, and seasonal lattes (lavender, chai, golden turmeric).",
        },
      ],
    },

    ctaBanner: {
      headline: "Stop By for a Cup",
      subheadline: "We're open daily. Come for the coffee, stay for the conversation.",
      ctaLabel: "Get Directions",
      ctaHref: "/contact",
    },
  },

  // ── About ─────────────────────────────────────────────────────────────

  about: {
    meta: {
      title: "Our Story — Roasted & Co",
      description:
        "How Roasted & Co became your neighborhood specialty coffee shop. Founded 2018 by Marcus Chen and Jamie Rivera in [City], TX.",
      ogImage: "/images/og/about.svg",
    },

    hero: {
      headline: "Our Story",
      subheadline: "How Roasted & Co became your neighborhood coffee shop.",
    },

    story: {
      headline: "Born from a Love of Coffee",
      paragraphs: [
        "Roasted & Co was founded in 2018 by Marcus Chen and Jamie Rivera — two friends who met at a Portland coffee shop and decided to bring proper specialty coffee to [City]. After two years of cupping, sourcing trips to Colombia and Ethiopia, and converting an old bakery into our current space, we opened our doors in spring 2018.",
        "We're independent and intend to stay that way. We don't have investors telling us to cut quality or expand to 50 locations. We have one shop, one mission: serve the best coffee we can, in a space that feels like home.",
        "Every bean is bought directly from farmers we visit. Every drink is made by a barista we trained. Every dollar stays in the community we love. That's the whole model.",
      ],
      image: "/images/about/story.svg",
    },

    mission: {
      headline: "Our Mission",
      body: "To serve exceptional coffee with integrity — direct-trade beans, expertly brewed, in a space that brings the community together.",
    },

    values: {
      headline: "What We Stand For",
      subheadline: "Four principles that guide every decision.",
      items: [
        {
          icon: "Leaf",
          title: "Sustainability",
          description:
            "Compostable cups, electric espresso machines, partnerships with farms practicing regenerative agriculture.",
        },
        {
          icon: "Users",
          title: "Community",
          description:
            "We host events, support local artists, and donate 1% of sales to neighborhood causes.",
        },
        {
          icon: "Award",
          title: "Quality",
          description:
            "Every bean is sourced direct, roasted weekly, brewed by trained baristas. Compromise isn't on the menu.",
        },
        {
          icon: "Heart",
          title: "Hospitality",
          description:
            "Coffee is the excuse. Connection is the reason. We make space for people to be present.",
        },
      ],
    },

    ctaBanner: {
      headline: "Come Brew with Us",
      subheadline: "First visit? Drinks are on us — just mention this page.",
      ctaLabel: "Visit Us",
      ctaHref: "/contact",
    },
  },

  // ── Menu ──────────────────────────────────────────────────────────────

  menu: {
    meta: {
      title: "Menu — Roasted & Co",
      description:
        "Specialty coffee drinks, single-origin beans, fresh pastries, and seasonal items at Roasted & Co.",
      ogImage: "/images/og/menu.svg",
    },
    hero: {
      headline: "Our Menu",
      subheadline: "Crafted slowly, served warm. Available daily until close.",
    },
    categories: [
      {
        id: "coffee",
        title: "Espresso & Coffee",
        description: "All drinks made from our weekly small-batch roast.",
        items: [
          { name: "Espresso", description: "Single shot of our seasonal blend", price: "$3.50" },
          { name: "Macchiato", description: "Espresso with a dollop of foamed milk", price: "$4.00" },
          { name: "Cappuccino", description: "Espresso with steamed milk and foam, 6 oz", price: "$4.50" },
          { name: "Latte", description: "Espresso with steamed milk, 12 oz", price: "$5.00" },
          { name: "Pour Over", description: "Single-origin beans, brewed slow, 12 oz", price: "$5.50" },
          { name: "Cold Brew", description: "12-hour slow steep, served over ice", price: "$5.00" },
          { name: "Iced Latte", description: "Espresso, milk, ice, 16 oz", price: "$5.50" },
        ],
      },
      {
        id: "specialty",
        title: "Seasonal & Specialty",
        description: "Rotating menu — ask your barista what's new this week.",
        items: [
          { name: "Lavender Honey Latte", description: "Espresso, lavender syrup, local honey, oat milk", price: "$6.00" },
          { name: "Spiced Chai", description: "House-made chai blend, steamed milk", price: "$5.50" },
          { name: "Golden Turmeric Latte", description: "Turmeric, ginger, cinnamon, oat milk (no caffeine)", price: "$5.50" },
          { name: "Dirty Chai", description: "Chai latte with a shot of espresso", price: "$6.00" },
          { name: "Affogato", description: "Vanilla bean ice cream, hot espresso poured on top", price: "$6.50" },
        ],
      },
      {
        id: "tea",
        title: "Tea & Other",
        items: [
          { name: "Loose-Leaf Tea", description: "Earl Grey, Jasmine Green, Chamomile, Peppermint, English Breakfast", price: "$4.00" },
          { name: "Matcha Latte", description: "Ceremonial-grade matcha, steamed milk", price: "$5.50" },
          { name: "Hot Chocolate", description: "Dark chocolate, steamed milk, whipped cream", price: "$5.00" },
          { name: "Fresh Juice", description: "Orange, grapefruit, or seasonal blend", price: "$5.00" },
        ],
      },
      {
        id: "food",
        title: "Fresh from the Pastry Case",
        description: "Baked daily by Sweetbird Bakery (3 blocks away).",
        items: [
          { name: "Croissant", description: "Butter, almond, or chocolate", price: "$4.00" },
          { name: "Avocado Toast", description: "Sourdough, avocado, chili flakes, lime", price: "$8.00" },
          { name: "Breakfast Sandwich", description: "Egg, cheese, your choice of bacon or veggie sausage", price: "$7.50" },
          { name: "Granola Bowl", description: "House granola, Greek yogurt, fresh berries, honey", price: "$8.00" },
          { name: "Quiche of the Day", description: "Ask your barista", price: "$6.50" },
        ],
      },
      {
        id: "beans",
        title: "Take-Home Beans",
        description: "Roasted this week. 12 oz bags. Whole bean or ground (specify your brewer).",
        items: [
          { name: "Ethiopia Yirgacheffe", description: "Floral, citrus, tea-like — pour-over favorite", price: "$22" },
          { name: "Colombia Huila", description: "Chocolate, caramel, balanced — espresso staple", price: "$20" },
          { name: "Guatemala Antigua", description: "Cocoa, spice, full-bodied — perfect for French press", price: "$21" },
          { name: "House Blend", description: "Our signature blend — chocolate, nuts, balanced", price: "$18" },
        ],
      },
    ],
    ctaBanner: {
      headline: "Hungry? Thirsty? Both?",
      subheadline: "Stop by — we're open until 8 PM weekdays, 9 PM weekends.",
      ctaLabel: "Get Directions",
      ctaHref: "/contact",
    },
  },

  // ── Contact ───────────────────────────────────────────────────────────

  contact: {
    meta: {
      title: "Visit Us — Roasted & Co",
      description:
        "Find Roasted & Co at 123 Brewery Lane, [City], TX. Open Mon-Fri 6 AM-8 PM, Sat-Sun 7 AM-9 PM. Email hello@roastedandco.com.",
      ogImage: "/images/og/contact.svg",
    },

    hero: {
      headline: "Visit Us",
      subheadline:
        "We're open early, stay late, and welcome everyone. Drop by or send a note.",
    },

    form: {
      nameLabel: "Your Name",
      namePlaceholder: "Jane Smith",
      emailLabel: "Email",
      emailPlaceholder: "jane@email.com",
      companyLabel: "Phone (optional)",
      companyPlaceholder: "(555) 000-0000",
      phoneLabel: "Topic",
      phonePlaceholder: "e.g. Catering, Wholesale…",
      serviceLabel: "What's this about?",
      serviceOptions: [
        "General question",
        "Catering inquiry",
        "Wholesale beans",
        "Event booking",
        "Wedding/private event",
        "Subscription order",
        "Feedback",
        "Other",
      ],
      budgetLabel: "Preferred Response",
      budgetOptions: ["Email", "Phone call", "Either is fine"],
      messageLabel: "Tell us more",
      messagePlaceholder: "Any details about your question or request — the more context the better.",
      submitLabel: "Send Message",
      successMessage: "Message received! We'll get back to you within 1 business day.",
      errorMessage: "Something went wrong. Please try again or email us at hello@roastedandco.com.",
    },

    info: {
      email: "hello@roastedandco.com",
      bookCallLabel: "Or Call Us",
      bookCallSubtext: "Mon-Fri 6 AM - 8 PM · Sat-Sun 7 AM - 9 PM · (555) 234-5678",
      calendlyNote: "Map embed",
      locationLabel: "Our Location",
      locationValue: "123 Brewery Lane, [City], TX 75001",
    },

    faq: {
      headline: "Quick Answers",
      items: [
        {
          question: "What are your hours?",
          answer:
            "Mon-Fri 6 AM - 8 PM, Sat-Sun 7 AM - 9 PM. We're closed Christmas Day and Thanksgiving.",
        },
        {
          question: "Is there parking?",
          answer:
            "Yes — 2-hour street parking on Brewery Lane and a public lot 1 block south. Bike racks out front.",
        },
        {
          question: "Are you wheelchair accessible?",
          answer:
            "Yes. Step-free entrance from the side door, accessible restroom, and adjustable-height tables.",
        },
        {
          question: "Can I rent the space for a private event?",
          answer:
            "Yes — we close for private events Sunday evenings. Capacity 40 people. Email hello@roastedandco.com to inquire.",
        },
      ],
    },
  },
};
