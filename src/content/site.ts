// All site copy lives here. Edit freely — components read from this file.
// Anything marked TODO is a placeholder for you to confirm or fill in.

export const site = {
  name: "nextTide Digital",
  owner: "Mitchell",
  email: "hello@nexttide.digital", // TODO: your real address
  location: "Gold Coast, Queensland",
  coords: "28°00′S 153°26′E",
  linkedin: "https://www.linkedin.com/in/TODO",
  github: "https://github.com/TODO",
  cvUrl: "/mitchell-cv.pdf", // TODO: drop your CV into /public
  availability: "Taking on new projects for early 2027", // TODO
};

export const hero = {
  headline: "Websites for Gold Coast businesses, built by the developer behind the theme park sites.",
  body:
    "I'm Mitchell, a web developer with 7+ years of experience. By day I build and maintain the Movie World, Sea World and Wet'n'Wild websites. Through nextTide I build fast, easy-to-run sites for local businesses.",
};

export const audiences = [
  {
    id: "business",
    title: "If you run a business",
    points: [
      "A site that loads fast and shows up when people search for you",
      "Content you can update yourself, without calling a developer",
      "One person from first call to launch, and after",
    ],
    cta: { label: "Start a project", href: "/?enquiry=project#contact" },
  },
  {
    id: "hiring",
    title: "If you're hiring",
    points: [
      "Next.js, React and React Native in production at scale",
      "Led a full Sitecore to Next.js migration",
      "Writes the documentation the next developer needs",
    ],
    cta: { label: "Download my CV", href: site.cvUrl },
  },
] as const;

export type Project = {
  slug: string;
  title: string;
  client: string;
  kind: "Work" | "Side project";
  summary: string;
  role: string;
  stack: string[];
  problem: string;
  approach: string[];
  outcome: string;
  // TODO: add images to /public/work/<slug>.jpg and set this
  image?: string;
};

// NOTE: these describe work done for your employer. Check what you're
// allowed to say publicly before going live, and add real outcomes
// (load times, launch dates, scale) where you can share them.
export const projects: Project[] = [
  {
    slug: "sea-world-foundation-donations",
    title: "In-park donation app",
    client: "Sea World Foundation",
    kind: "Work",
    summary: "A React Native app that takes card donations inside the park, built end to end.",
    role: "Sole developer",
    stack: ["React Native", "Adyen", "Android"],
    problem:
      "The Foundation needed a way for guests to donate on the spot, using card terminals inside the park.",
    approach: [
      "Learned React Native to deliver the app rather than hand it off",
      "Integrated Adyen's payments API for in-person card donations",
      "Worked through the Android build chain to produce a signed release",
      "Documented the build and release process in Confluence for the team",
    ],
    outcome: "Delivered a signed production release with full handover documentation.", // TODO: add launch/usage detail if shareable
  },
  {
    slug: "village-roadshow-studios-migration",
    title: "Sitecore to Next.js migration",
    client: "Village Roadshow Studios",
    kind: "Work",
    summary: "Led the move of the Studios website off Sitecore and onto a modern Next.js stack.",
    role: "Lead developer on the migration",
    stack: ["Next.js", "React", "Headless CMS"],
    problem: "The Studios site ran on Sitecore, which was costly to host and slow to change.",
    approach: [
      "Planned and led the migration from start to finish",
      "Rebuilt templates as reusable React components",
      "Moved content across and kept URLs intact",
    ],
    outcome: "The site now runs on Next.js and is faster for the team to update.", // TODO: real numbers if you have them
  },
  {
    slug: "theme-park-rebuild",
    title: "Theme park website rebuild",
    client: "Village Roadshow Theme Parks",
    kind: "Work",
    summary: "A complete rebuild of the layout and component library across the theme park sites.",
    role: "Frontend developer",
    stack: ["Next.js", "Contentful", "TypeScript"],
    problem: "Several park websites shared an ageing layout that was hard to extend.",
    approach: [
      "Rebuilt the shared layout and components from scratch",
      "Fixed a Next.js caching bug that kept deleted content visible",
      "Refactored and documented the Algolia search integration",
    ],
    outcome: "One component system now serves Movie World, Sea World and Wet'n'Wild.",
  },
  {
    slug: "fishtrack",
    title: "FishTrack",
    client: "Personal project",
    kind: "Side project",
    summary: "A fishing conditions app that scores the day for Queensland species.",
    role: "Designer and developer",
    stack: ["Next.js", "TypeScript"],
    problem: "Checking tides, wind and species info meant opening five different apps.",
    approach: [
      "Wrote a weighted scoring model for inshore and offshore species",
      "Added a tackle advisor and lure ratings per species",
      "Planning a scraping pipeline to cover more Australian species",
    ],
    outcome: "A single screen that answers 'is it worth going out today?'",
  },
  {
    slug: "4wd-price-tracker",
    title: "4WD gear price tracker",
    client: "Personal project",
    kind: "Side project",
    summary: "Watches 4WD Supercentre prices and records the history.",
    role: "Developer",
    stack: ["Next.js", "Playwright", "SQLite"],
    problem: "Gear prices move a lot, and it's hard to know when a sale is real.",
    approach: [
      "Scrapes product prices on a schedule with Playwright",
      "Stores price history in SQLite",
      "Shows trends so you can buy at the low point",
    ],
    outcome: "A working tool used for real purchases.",
  },
];

export const services = [
  {
    title: "New websites",
    body: "Designed and built from scratch on Next.js, so they're fast and rank well.",
  },
  {
    title: "Rebuilds and migrations",
    body: "Moving off WordPress, Wix or an old CMS without losing your search rankings.",
  },
  {
    title: "Editable content",
    body: "A CMS set up around how you work, so you can change text, photos and prices yourself.",
  },
  {
    title: "Ongoing care",
    body: "Updates, fixes and small changes on a simple monthly plan.",
  },
];

// A real sequence, so numbered on the page.
export const process = [
  { title: "Talk", body: "A free 30-minute call about what you need and what it should cost." },
  { title: "Plan", body: "A fixed quote and a page-by-page plan before any work starts." },
  { title: "Build", body: "You see progress every week on a private preview link." },
  { title: "Launch", body: "I handle the domain, hosting and go-live, then show you how to edit it." },
];

// TODO: fill in real dates
export const experience = [
  {
    role: "Mid Web Developer",
    org: "Village Roadshow Theme Parks",
    period: "20XX – now",
    body:
      "Build and maintain the Movie World, Sea World, Wet'n'Wild and Village Roadshow Studios websites. Led the Studios migration to Next.js and delivered the Sea World Foundation donation app.",
  },
  {
    role: "Full Stack → Lead Frontend Developer",
    org: "Boardcave / Cavewire",
    period: "20XX – 20XX",
    body:
      "Grew from full-stack developer to leading frontend work. Built e-commerce on Magento and PHP, including product import systems.",
  },
  {
    role: "Founder",
    org: "nextTide Digital",
    period: "2026 – now",
    body: "Building websites for Gold Coast and South East Queensland businesses.",
  },
];

export const stack = [
  "Next.js",
  "React",
  "JavaScript",
  "PHP",
  "HTML",
  "CSS",
  "SQL",
  "TypeScript",
  "React Native",
  "Tailwind CSS",
  "Contentful",
  "Algolia",
  "Node.js",
  "GraphQL",
  "Storyblok",
  "jest",
  "Playwright",
  "Magento",
  "Vercel",

];
