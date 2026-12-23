export const site = {
  name: "Anastasiia Bodashko",
  role: "Product Designer",
  tagline: "Designing clear, scalable product experiences for complex software.",
  location: "Remote — Europe",
  email: "hello@example.com",
  // Placeholder links — swap these for your real profiles.
  socials: [
    { label: "LinkedIn", href: "https://linkedin.com/in/your-handle" },
    { label: "Dribbble", href: "https://dribbble.com/your-handle" },
    { label: "Read.cv", href: "https://read.cv/your-handle" },
  ],
  resumeHref: "/resume.pdf",
  // Scrolling marquee under the hero.
  disciplines: [
    "Product Strategy",
    "UX Design",
    "Design Systems",
    "SaaS Platforms",
    "AI Experiences",
    "Information Architecture",
  ],
} as const;

export const about = {
  // Placeholder copy — replace with your own story.
  lead:
    "I’m a product designer focused on SaaS platforms — the kind of products that start simple and grow complicated. My work is usually about restoring clarity: finding the underlying structure, naming the patterns, and turning a pile of features back into a product that makes sense.",
  paragraphs: [
    "Placeholder text. I’ve spent the last several years working inside growing product teams, designing end-to-end experiences across survey tooling, analytics, conversational automation, and AI-assisted workflows. I tend to join when a product has outgrown its first set of UX decisions and needs a foundation that can carry the next three years.",
    "Placeholder text. I like working close to engineering, writing specifications that remove ambiguity, and building design systems that stay useful under pressure. Before product design I studied [field] and worked in [discipline], which is where I picked up the habit of starting with structure before surface.",
    "Placeholder text. Outside of work you’ll find me [interest], [interest], and collecting far too many references I’ll never use.",
  ],
  facts: [
    { label: "Based in", value: "City, Country" },
    { label: "Focus", value: "B2B SaaS, platforms, AI tooling" },
    { label: "Experience", value: "6+ years" },
    { label: "Availability", value: "Open to select projects" },
  ],
} as const;

export const experience = [
  {
    company: "Company Name",
    role: "Senior Product Designer",
    period: "2023 — Present",
    description:
      "Placeholder. Leading end-to-end product design across a multi-vertical SaaS platform, from discovery through design-system work and developer handoff.",
  },
  {
    company: "Company Name",
    role: "Product Designer",
    period: "2021 — 2023",
    description:
      "Placeholder. Designed core product experiences for a growing B2B tool, with a focus on information architecture, workflow design, and UI consistency.",
  },
  {
    company: "Company Name",
    role: "UX/UI Designer",
    period: "2019 — 2021",
    description:
      "Placeholder. Worked across web and mobile products, partnering with engineering teams to ship features and establish reusable interface patterns.",
  },
] as const;

export const testimonials = [
  {
    quote:
      "Placeholder testimonial. She has a rare ability to take a messy, half-defined problem and return with a structure everyone immediately understands.",
    name: "Full Name",
    title: "Head of Product, Company",
  },
  {
    quote:
      "Placeholder testimonial. The design specifications were the clearest I’ve worked with — the handoff conversations basically disappeared.",
    name: "Full Name",
    title: "Engineering Lead, Company",
  },
  {
    quote:
      "Placeholder testimonial. She raised the quality bar for the whole team and left behind patterns we still build on today.",
    name: "Full Name",
    title: "Founder, Company",
  },
] as const;
