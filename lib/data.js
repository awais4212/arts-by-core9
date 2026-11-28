export const NAV = [
  { label: "Home", href: "/" },
  { label: "What We Do", href: "/services" },
  { label: "Our Portfolio", href: "/our-work" },
  // { label: "Clients", href: "/clients" },
  { label: "About us", href: "/about" },
  { label: "Team", href: "/team" },
  { label: "Contact us", href: "/contact" },
];

export const SERVICES = [
  { n: "01", title: "Branding & Identity", desc: "Strategy, naming, visual systems and guidelines.", image: "/images/services/branding-identity.webp" },
  { n: "02", title: "UI/UX Design", desc: "Research-led websites, apps and product experiences.", image: "/images/services/ui-ux-design.webp" },
  { n: "03", title: "Product Design", desc: "Concept, prototyping and polished products.", image: "/images/services/product-design.webp" },
  { n: "04", title: "Illustration", desc: "Custom characters, editorial art and visual worlds.", image: "/images/services/illustration.webp" },
  { n: "05", title: "Comic & Graphic Novels", desc: "Story development, sequential art and publishing.", image: "/images/services/comic-graphic-novels.webp" },
  { n: "06", title: "Book Cover Design", desc: "Distinctive covers that earn a second look.", image: "/images/services/book-cover-design.webp" },
  { n: "07", title: "Digital Graphics", desc: "Campaign assets, social content and key visuals.", image: "/images/services/digital-graphics.webp" },
  { n: "08", title: "Motion Design", desc: "Animated identities, explainers and transitions.", image: "/images/services/motion-design.webp" },
];

export const HOME_WORK = [
  { title: "Character worlds", sub: "Selected project", image: "/images/work/character.png" },
  { title: "The Last Horizon", sub: "Selected project", image: "/images/work/last-horizon.png" },
  { title: "Core9 Identity", sub: "Selected project", image: "/images/work/brand-cards.png" },
  { title: "Comic Stories", sub: "Selected project", image: "/images/work/comic-stories.png" },
];

export const WORK = [
  { title: "Core9 Identity", sub: "Branding", image: "/images/work/core9-identity.jpg" },
  { title: "The Last Horizon", sub: "Book cover", image: "/images/work/last-horizon.jpg" },
  { title: "Character Universe", sub: "Illustration", image: "/images/work/character-worlds.jpg" },
  { title: "Comic Stories", sub: "Graphic novels", image: "/images/work/comic-stories.jpg" },
  { title: "Digital Product", sub: "UI/UX", image: "" },
  { title: "Motion Experiments", sub: "Motion design", image: "" },
];

export const PRODUCTS = [
  { title: "Brand starter kit", sub: "Identity essentials for new ventures" },
  { title: "Digital launch pack", sub: "A complete campaign-ready toolkit" },
  { title: "Illustration library", sub: "Distinctive visual assets" },
];

export const PHILOSOPHY = [
  { title: "Think boldly", sub: "Curiosity leads every brief." },
  { title: "Make with purpose", sub: "Every detail earns its place." },
  { title: "Build together", sub: "The best work is collaborative." },
];

export const CLIENTS = ["GOOGLE", "Microsoft", "Meta", "Adobe", "amazon", "intel"];

export const STATS = [
  { value: "200+", label: "Projects delivered" },
  { value: "100+", label: "Happy clients" },
  { value: "20+", label: "Countries served" },
];

export const LOCATIONS = [
  "Dallas", "Austin", "Florida", "Los Angeles", "San Francisco",
  "Delaware", "Saudi Arabia", "Dubai", "Norway",
];

export const FOOTER_COLS = [
  {
    title: "Company",
    links: [
      { label: "Home", href: "/" },
      { label: "About us", href: "/about" },
      { label: "Oue Team", href: "/team" },
      { label: "What We Do", href: "/services" },
      // { label: "Clients", href: "/clients" },
      { label: "Contact us", href: "/contact" },
    ],
  },
  {
    title: "What We Do",
    links: [
      "Branding & Identity", "UI/UX Design", "Product Design", "Illustration",
      "Comic & Graphic Novels", "Book Cover Design", "Digital Graphics", "Motion Design",
    ].map((label) => ({ label, href: "/services" })),
  },
  {
    title: "Products",
    links: [
      { label: "Brand starter kit", href: "/products" },
      { label: "Digital launch pack", href: "/products" },
      { label: "Illustration library", href: "/products" },
    ],
  },
  {
    title: "Portfolio",
    links: [
      { label: "Logo Design", href: "/our-work/artworks#logos" },
      { label: "Banners", href: "/our-work/twitch#banners" },
      { label: "Twitch Panels", href: "/our-work/twitch#panels" },
      { label: "Book Covers", href: "/our-work/artworks#book-covers" },
    ],
  },
];

export const EMAIL = "sales@artsbycore9.com";