// hq: true marks the studio's home city (shown in red on the About page)
// cities: main cities for a country; cityImages: photo for each of those cities
export const LOCATIONS = [
  {
    slug: "san-jose",
    name: "San José",
    area: "California, USA",
    hq: true,
    image: "/images/locations/san-jose.webp",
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
    image: "/images/locations/dallas.webp",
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
    slug: "houston",
    name: "Houston",
    area: "Texas, USA",
    image: "/images/locations/houston.webp",
    intro:
      "Houston is a major hub for energy, healthcare, technology and a growing creator scene, and its brands need artwork that looks professional and memorable.",
    angle:
      "We design logos, brand visuals, stream banners, Twitch panels and book covers for Houston businesses, streamers and authors. Everything is delivered online, so you can review drafts and receive final files without leaving your desk.",
    audiences: [
      "Businesses and growing companies",
      "Streamers and esports teams",
      "Authors and independent publishers",
    ],
  },
  {
    slug: "austin",
    name: "Austin",
    area: "Texas, USA",
    image: "/images/locations/austin.webp",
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
    image: "/images/locations/florida.webp",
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
    slug: "miami",
    name: "Miami",
    area: "Florida, USA",
    image: "/images/locations/miami.webp",
    intro:
      "Miami blends international business, music, nightlife and a fast-growing creator and startup scene, so brands here need visuals with energy.",
    angle:
      "We create logos, brand visuals, banners, Twitch panels and book covers for Miami businesses, creators and authors who want a bold, colourful look that fits the city.",
    audiences: [
      "Businesses, restaurants and event brands",
      "Content creators and streamers",
      "Authors and independent publishers",
    ],
  },
  {
    slug: "los-angeles",
    name: "Los Angeles",
    area: "California, USA",
    image: "/images/locations/los-angeles.webp",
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
    image: "/images/locations/san-francisco.webp",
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
    slug: "new-york",
    name: "New York City",
    area: "New York, USA",
    image: "/images/locations/new-york.webp",
    intro:
      "New York City is where media, fashion, finance and startups all compete for attention, and a sharp visual identity helps a brand cut through.",
    angle:
      "We design logos, brand identities, banners, Twitch panels and book covers for New York businesses, creators and authors, with files ready for print, web and social media.",
    audiences: [
      "Startups, agencies and small businesses",
      "Creators, streamers and influencers",
      "Authors and publishers",
    ],
  },
  {
    slug: "chicago",
    name: "Chicago",
    area: "Illinois, USA",
    image: "/images/locations/chicago.webp",
    intro:
      "Chicago has a diverse mix of businesses, agencies, creators and storytellers, and each one benefits from artwork that feels distinctive.",
    angle:
      "We create logos, stream banners, overlays, Twitch panels and book covers for Chicago businesses, streamers and authors, all delivered online and ready to use.",
    audiences: [
      "Local businesses and startups",
      "Streamers and gaming communities",
      "Authors and independent publishers",
    ],
  },
  {
    slug: "delaware",
    name: "Delaware",
    area: "USA",
    image: "/images/locations/delaware.webp",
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
  // {
  //   slug: "dubai",
  //   name: "Dubai",
  //   area: "United Arab Emirates",
  //   image: "/images/locations/dubai.webp",
  //   intro:
  //     "Dubai is a global business hub where brands compete for attention across many cultures and languages.",
  //   angle:
  //     "We create logos, brand visuals, banners and digital graphics for Dubai businesses, creators and authors who want a polished, international look.",
  //   audiences: [
  //     "Businesses and startups",
  //     "Content creators and gaming communities",
  //     "Authors and publishers",
  //   ],
  // },
  // {
  //   slug: "qatar",
  //   name: "Qatar",
  //   area: "Middle East",
  //   image: "/images/locations/qatar.webp",
  //   intro:
  //     "Qatar is a fast-growing business and gaming market, and its brands and creators want artwork that looks modern, polished and ready for a global audience.",
  //   angle:
  //     "We design logos, brand identities, banners, Twitch panels and book covers for Qatar businesses, streamers and authors. Everything is delivered online, so you can work with us from Doha or anywhere in the country.",
  //   audiences: [
  //     "Businesses and startups",
  //     "Streamers, gamers and esports teams",
  //     "Authors and publishers",
  //   ],
  // },
  // {
  //   slug: "bahrain",
  //   name: "Bahrain",
  //   area: "Middle East",
  //   image: "/images/locations/bahrain.webp",
  //   intro:
  //     "Bahrain is a growing business and creative hub in the Gulf, with an active startup, gaming and content community.",
  //   angle:
  //     "We design logos, brand visuals, banners, Twitch panels and book covers for Bahrain businesses, creators and authors, with everything handled online and delivered ready to use.",
  //   audiences: [
  //     "Businesses and startups",
  //     "Streamers and gaming communities",
  //     "Authors and publishers",
  //   ],
  // },
  {
    slug: "norway",
    name: "Norway",
    area: "Europe",
    image: "/images/locations/norway.webp",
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
  {
    slug: "uk",
    name: "United Kingdom",
    area: "Europe",
    image: "/images/locations/uk.webp",
    intro:
      "The UK has a busy creative scene, from London startups to indie game studios, streamers and authors across England, Scotland, Wales and Northern Ireland.",
    angle:
      "We design logos, brand visuals, banners, Twitch panels and book covers for UK businesses, creators and authors. Work is handled online, with files ready for print, web and social media.",
    audiences: [
      "Businesses and startups",
      "Streamers and gaming communities",
      "Authors and independent publishers",
    ],
  },
  {
    slug: "australia",
    name: "Australia",
    area: "Oceania",
    cities: [
      "Sydney",
      "Melbourne",
      "Brisbane",
      "Perth",
      "Adelaide",
      "Canberra",
      "Hobart",
      "Darwin",
    ],
    cityImages: {
      Sydney: "/images/locations/sydney.webp",
      Melbourne: "/images/locations/melbourne.webp",
      Brisbane: "/images/locations/brisbane.webp",
      Perth: "/images/locations/perth.webp",
      Adelaide: "/images/locations/adelaide.webp",
      Canberra: "/images/locations/canberra.webp",
      Hobart: "/images/locations/hobart.webp",
      Darwin: "/images/locations/darwin.webp",
    },
    // No australia.webp in the folder, so the country page uses the Sydney photo
    image: "/images/locations/sydney.webp",
    intro:
      "Australia has a lively creative scene, from Sydney and Melbourne to Brisbane and Perth, with businesses, streamers and authors who want visuals that stand out.",
    angle:
      "We design logos, brand visuals, stream banners, Twitch panels and book covers for Australian businesses, creators and authors. Everything is handled online, so time zones never slow a project down.",
    audiences: [
      "Businesses and startups",
      "Streamers and gaming communities",
      "Authors and independent publishers",
    ],
  },
  {
    slug: "new-zealand",
    name: "New Zealand",
    area: "Oceania",
    cities: ["Auckland", "Hamilton", "Lower Hutt", "Dunedin"],
    cityImages: {
      Auckland: "/images/locations/auckland.webp",
      Hamilton: "/images/locations/hamilton.webp",
      "Lower Hutt": "/images/locations/lower_hutt.webp",
      Dunedin: "/images/locations/dunedin.webp",
    },
    // No new-zealand.webp in the folder, so the country page uses the Auckland photo
    image: "/images/locations/auckland.webp",
    intro:
      "New Zealand has a creative, close-knit community of small businesses, streamers and authors who value work that is original and well crafted.",
    angle:
      "We design logos, channel banners, Twitch panels and book covers for New Zealand businesses, creators and authors, delivered online with files ready for print, web and social media.",
    audiences: [
      "Small businesses and startups",
      "Streamers and gaming communities",
      "Authors and independent publishers",
    ],
  },
];

export const getLocation = (slug) => LOCATIONS.find((l) => l.slug === slug);