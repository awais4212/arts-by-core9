// hq: true marks the studio's home city (shown in red on the About page)
export const LOCATIONS = [
  {
    slug: "san-jose",
    name: "San José",
    area: "California, USA",
    hq: true,
    intro:
      "Our studio is based in San José, in the heart of Silicon Valley, where startups, creators and growing brands are always looking for a fresh look.",
    angle:
      "We design logos, stream banners and overlays, Twitch panels and book covers for San José businesses, streamers and authors. As a local studio we are easy to reach, and you can share ideas, review drafts and receive final files without any hassle.",
    audiences: [
      "Startups and tech companies",
      "Streamers and gaming communities",
      "Authors and local businesses",
    ],
  },
  {
    slug: "dallas",
    name: "Dallas",
    area: "Texas, USA",
    intro:
      "Dallas is one of the busiest business hubs in the United States, and brands here need a look that stands out in a crowded market.",
    angle:
      "We design logos, stream banners, Twitch panels and book covers for Dallas businesses, streamers and authors, with files ready for print, web and social media. Everything is handled online, so you can work with us from anywhere in the Dallas–Fort Worth area.",
    audiences: [
      "Local businesses and startups launching a brand",
      "Streamers and esports teams",
      "Independent authors and publishers",
    ],
  },
  {
    slug: "austin",
    name: "Austin",
    area: "Texas, USA",
    intro:
      "Austin mixes tech, music and gaming culture, which makes it a great place for bold, creative brands.",
    angle:
      "Whether you run a gaming channel, a local band, a startup or a small shop, we create logos, banners and Twitch panels with personality, and book covers for Austin authors.",
    audiences: [
      "Gaming creators and streamers",
      "Startups, music and event brands",
      "Authors and indie publishers",
    ],
  },
  {
    slug: "florida",
    name: "Florida",
    area: "USA",
    intro:
      "Florida has thousands of small businesses, creators and authors, and a strong identity helps each one get noticed, from Miami to Tampa to Orlando.",
    angle:
      "We design logos, banners, Twitch panels and book covers for clients across the state. Our work is delivered digitally, so location never slows a project down.",
    audiences: [
      "Small businesses and service companies",
      "Content creators and streamers",
      "Authors publishing on Amazon and beyond",
    ],
  },
  {
    slug: "los-angeles",
    name: "Los Angeles",
    area: "California, USA",
    intro:
      "Los Angeles runs on creativity, from film and music to gaming and social media, so standing out takes strong visuals.",
    angle:
      "We create logos, stream overlays, channel banners and book covers for LA creators, studios and brands that want artwork with a clear point of view.",
    audiences: [
      "Creators, streamers and influencers",
      "Entertainment and media projects",
      "Authors and story-driven brands",
    ],
  },
  {
    slug: "san-francisco",
    name: "San Francisco",
    area: "California, USA",
    intro:
      "San Francisco is home to startups and tech teams that need a clean, memorable brand from day one.",
    angle:
      "We design logos, brand marks, banners and supporting graphics for Bay Area founders and creators, and we can match the look across your website, app and social channels.",
    audiences: [
      "Startups and early-stage founders",
      "Tech and gaming communities",
      "Authors and creators in the Bay Area",
    ],
  },
  {
    slug: "delaware",
    name: "Delaware",
    area: "USA",
    intro:
      "Many companies are formed in Delaware, and every new company needs a brand that looks as professional as its paperwork.",
    angle:
      "We help new and growing businesses, online stores and creators in Delaware with logos, banners and digital graphics, so your brand is ready the day you launch.",
    audiences: [
      "New companies and online stores",
      "Freelancers and consultants",
      "Streamers and authors",
    ],
  },
  {
    slug: "saudi-arabia",
    name: "Saudi Arabia",
    area: "Middle East",
    intro:
      "Saudi Arabia has a fast-growing gaming, esports and creative scene, and brands there are looking for artwork that feels modern and confident.",
    angle:
      "We design mascot logos, banners, overlays and Twitch panels for Saudi streamers and esports teams, along with brand identities and book covers for businesses and authors.",
    audiences: [
      "Streamers and esports teams",
      "Businesses and startups",
      "Authors and publishers",
    ],
  },
  {
    slug: "dubai",
    name: "Dubai",
    area: "United Arab Emirates",
    intro:
      "Dubai is a global business hub where brands compete for attention across many cultures and languages.",
    angle:
      "We create logos, brand visuals, banners and digital graphics for Dubai businesses, creators and authors who want a polished, international look.",
    audiences: [
      "Businesses and startups",
      "Content creators and gaming communities",
      "Authors and publishers",
    ],
  },
  {
    slug: "norway",
    name: "Norway",
    area: "Europe",
    intro:
      "Norway is known for clean, thoughtful design, and its creators and businesses value work that is simple, sharp and well made.",
    angle:
      "We design logos, channel banners, Twitch panels and book covers for Norwegian businesses, streamers and authors, and we work online across time zones.",
    audiences: [
      "Small businesses and startups",
      "Streamers and gaming communities",
      "Authors and independent publishers",
    ],
  },
];

export const getLocation = (slug) => LOCATIONS.find((l) => l.slug === slug);