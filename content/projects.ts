/** A product screenshot exported from the Kapsys Figma file. */
export type Shot = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Block =
  | { type: "text"; body: string[] }
  | { type: "bullets"; items: string[] }
  | { type: "items"; items: { title: string; body: string }[] }
  | { type: "steps"; items: { title: string; body: string }[] }
  | {
      type: "visual";
      caption: string;
      /** Omit to fall back to the abstract placeholder. */
      shot?: Shot;
      shape?: "wide" | "split" | "tall";
    };

export type Section = {
  id: string;
  label: string;
  heading: string;
  blocks: Block[];
};

export type Project = {
  slug: string;
  title: string;
  /** One-line positioning statement used on cards and the case-study hero. */
  tagline: string;
  /** Short portfolio description shown on the work cards. */
  summary: string;
  category: string;
  year: string;
  accent: string;
  /** Card and case-study hero image. Omit for a placeholder. */
  cover?: Shot;
  meta: { label: string; value: string }[];
  intro: string[];
  sections: Section[];
};

export const projects: Project[] = [
  {
    slug: "parentpulse",
    title: "ParentPulse",
    tagline:
      "Designing a scalable feedback platform for schools and growing SaaS verticals.",
    summary:
      "I helped evolve ParentPulse across survey creation, analytics, comments, AI-assisted insights, and collaboration — while establishing more consistent UX patterns and a scalable design foundation for a rapidly growing product.",
    category: "SaaS Platform · Design System",
    year: "2024 — 2025",
    accent: "#6d28d9",
    cover: {
      src: "/work/parentpulse/word-clouds.png",
      alt: "ParentPulse comments page showing a word cloud of recurring themes in parent feedback",
      width: 1440,
      height: 977,
    },
    meta: [
      { label: "Role", value: "Product Designer" },
      { label: "Scope", value: "End-to-end product UX, design system" },
      { label: "Platform", value: "Web app (B2B SaaS)" },
      { label: "Year", value: "2024 — 2025" },
    ],
    intro: [
      "ParentPulse is a feedback and engagement platform built for schools, helping administrators create continuous feedback loops with parents, students, and employees through drip-based surveys.",
      "As the product expanded, it began supporting new use cases and verticals such as ChurchVoice while continuing to share the same underlying platform. This growth introduced increasing complexity across the product — from survey creation and analytics to comments, collaboration, and emerging AI-powered workflows.",
    ],
    sections: [
      {
        id: "role",
        label: "01",
        heading: "My role",
        blocks: [
          {
            type: "text",
            body: [
              "I worked across the product experience, improving existing workflows and designing new features while establishing a more consistent and scalable foundation for the platform.",
            ],
          },
        ],
      },
      {
        id: "challenge",
        label: "02",
        heading: "The challenge",
        blocks: [
          {
            type: "text",
            body: [
              "The product had grown faster than its UX foundations.",
              "The interface lacked visual consistency and modern polish, new features were becoming difficult to discover and understand, and feature creep was creating increasingly cluttered experiences. At the same time, the lack of a scalable design system and incomplete design specifications made it harder for developers to consistently translate designs into production.",
              "The goal wasn’t simply to redesign individual screens. It was to create a clearer product experience that could support the platform’s continued growth.",
            ],
          },
          {
            type: "visual",
            caption: "Survey builder — question library and drip configuration",
            shot: {
              src: "/work/parentpulse/survey-builder.png",
              alt: "ParentPulse survey builder with the default intro questions listed in the question canvas",
              width: 1440,
              height: 886,
            },
          },
        ],
      },
      {
        id: "work",
        label: "03",
        heading: "What I worked on",
        blocks: [
          {
            type: "items",
            items: [
              {
                title: "Survey builder",
                body: "Designed and refined the drip-based survey creation experience, including custom and templated questions.",
              },
              {
                title: "Insights & dashboards",
                body: "Improved the way administrators understand survey responses and key metrics.",
              },
              {
                title: "Comments & conversations",
                body: "Designed comment management and reply workflows, including interactions with anonymous respondents.",
              },
              {
                title: "AI-assisted insights",
                body: "Introduced AI-powered summaries to help administrators quickly understand large volumes of feedback.",
              },
              {
                title: "Multi-admin collaboration",
                body: "Designed experiences supporting multiple administrators working within the same platform.",
              },
              {
                title: "Future ticketing workflows",
                body: "Explored how ticketing could be layered onto the existing comment system to turn feedback into actionable work.",
              },
              {
                title: "Design system & product consistency",
                body: "Established reusable patterns and more complete design specifications to reduce ambiguity between design and development.",
              },
            ],
          },
          {
            type: "visual",
            caption: "AI-generated summary of a large volume of responses",
            shot: {
              src: "/work/parentpulse/ai-summary.png",
              alt: "ParentPulse comments page with an AI summary panel condensing survey responses",
              width: 1440,
              height: 977,
            },
          },
          {
            type: "visual",
            caption: "Reply workflow with AI assistant and saved responses",
            shot: {
              src: "/work/parentpulse/ai-assistant-reply.png",
              alt: "ParentPulse activities drawer with an AI-assisted reply being composed to a respondent",
              width: 1440,
              height: 977,
            },
          },
          {
            type: "visual",
            caption: "Multi-admin management and permissions",
            shot: {
              src: "/work/parentpulse/admins.png",
              alt: "ParentPulse admins page listing administrators with their roles and statuses",
              width: 1440,
              height: 900,
            },
          },
        ],
      },
      {
        id: "outcome",
        label: "04",
        heading: "The outcome",
        blocks: [
          {
            type: "text",
            body: [
              "The work helped move ParentPulse toward a more cohesive product experience — replacing isolated feature design with reusable patterns, clearer workflows, and a foundation that could scale across new features and verticals.",
              "The result is a platform designed not only for today’s feedback workflows, but for the broader ecosystem of products being built on the same SaaS foundation.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "sigiq-ai",
    title: "SigIQ.ai",
    tagline: "Improving the UX of an AI-powered personalized learning platform.",
    summary:
      "I helped bring greater structure and usability to an evolving AI learning product, focusing on information architecture, interaction design, UI consistency, and solving underlying UX problems across the application.",
    category: "AI Product · UX Architecture",
    year: "2024",
    accent: "#15803d",
    cover: {
      src: "/work/sigiq-ai/studio-horizontal.png",
      alt: "SigIQ.ai studio view with a lesson canvas and the AI tutor conversation alongside it",
      width: 1440,
      height: 900,
    },
    meta: [
      { label: "Role", value: "Product Designer (UX/UI)" },
      { label: "Scope", value: "IA, interaction design, UI consistency" },
      { label: "Platform", value: "Web application" },
      { label: "Year", value: "2024" },
    ],
    intro: [
      "SigIQ.ai builds generative AI solutions that make personalized, one-on-one style learning more accessible at scale.",
      "I joined the project to help improve the overall product experience as the platform evolved. The work focused on bringing greater structure, consistency, and usability to an AI-driven learning product with a relatively low UX maturity.",
    ],
    sections: [
      {
        id: "role",
        label: "01",
        heading: "My role",
        blocks: [
          {
            type: "text",
            body: [
              "I worked across the product experience, focusing on UX problem-solving, information architecture, interaction patterns, and UI consistency while collaborating closely with the existing design and development team.",
            ],
          },
        ],
      },
      {
        id: "challenge",
        label: "02",
        heading: "The challenge",
        blocks: [
          {
            type: "text",
            body: [
              "The product had grown without a strong UX foundation.",
              "Different areas of the application lacked consistency, navigation and information hierarchy needed refinement, and existing flows often required users to figure out how the product worked rather than being guided by the interface.",
              "The challenge was therefore broader than visual polish. The product needed a clearer underlying structure and a more intentional approach to solving user problems.",
            ],
          },
          {
            type: "visual",
            caption: "Restructured studio navigation and side menu",
            shot: {
              src: "/work/sigiq-ai/studio-side-menu.png",
              alt: "SigIQ.ai studio view with the side menu open, showing the lesson structure",
              width: 1440,
              height: 900,
            },
          },
        ],
      },
      {
        id: "focus",
        label: "03",
        heading: "What I focused on",
        blocks: [
          {
            type: "items",
            items: [
              {
                title: "Information architecture",
                body: "Restructured and clarified the organization of product content and functionality to make key experiences easier to understand and navigate.",
              },
              {
                title: "UX improvements",
                body: "Identified usability issues across existing flows and redesigned interactions to make the product more intuitive and predictable.",
              },
              {
                title: "Consistent UI patterns",
                body: "Established more cohesive interaction and visual patterns across the application, reducing inconsistencies between different product areas.",
              },
              {
                title: "Product problem-solving",
                body: "Worked beyond individual screens to identify underlying UX issues and translate ambiguous product requirements into clearer experiences.",
              },
              {
                title: "Close design collaboration",
                body: "Worked closely with the existing team to iterate quickly, resolve UX questions, and raise the overall quality and maturity of the product experience.",
              },
            ],
          },
          {
            type: "visual",
            caption: "AI tutor — guided practice with step-by-step prompting",
            shot: {
              src: "/work/sigiq-ai/ai-tutor.png",
              alt: "SigIQ.ai tutor walking a learner through a Pythagoras theorem refresher with a diagram and answer field",
              width: 1440,
              height: 900,
            },
          },
        ],
      },
      {
        id: "outcome",
        label: "04",
        heading: "The outcome",
        blocks: [
          {
            type: "text",
            body: [
              "The work established a clearer UX direction for SigIQ.ai and created a more consistent foundation for continued product development.",
              "Rather than treating each screen as an isolated design problem, the focus was on improving the underlying structure, usability, and consistency of the product as a whole.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "revvue",
    title: "RevVue",
    tagline:
      "Designing a scalable integrations experience for a complex restaurant SaaS platform.",
    summary:
      "I unified scattered integrations into a centralized experience, creating clearer discovery, connection states, categorization, and scalable integration patterns within an existing design system.",
    category: "B2B SaaS · Integrations",
    year: "2024",
    accent: "#7c3aed",
    cover: {
      src: "/work/revvue/inbox-ticket.png",
      alt: "RevVue's shared inbox with a conversation open beside suggested booking replies",
      width: 1734,
      height: 1086,
    },
    meta: [
      { label: "Role", value: "Product Designer" },
      { label: "Scope", value: "Integrations product area, IA, design system" },
      { label: "Platform", value: "Web app (B2B SaaS)" },
      { label: "Year", value: "2024" },
    ],
    intro: [
      "RevVue is a B2B SaaS platform for the restaurant industry, bringing together the full customer experience lifecycle — from reviews and feedback to conversations, ticketing, analytics, and AI-powered workflows.",
      "As the platform expanded, integrations had become distributed across different areas of the product. This made it difficult for users to understand what services were connected, manage multiple accounts, and discover the integrations available to them.",
    ],
    sections: [
      {
        id: "role",
        label: "01",
        heading: "My role",
        blocks: [
          {
            type: "text",
            body: [
              "I designed a unified Integrations experience that brought these disconnected entry points into a single, scalable system. I worked within the existing design system while identifying opportunities to improve its patterns where the new experience exposed gaps.",
            ],
          },
        ],
      },
      {
        id: "challenge",
        label: "02",
        heading: "The challenge",
        blocks: [
          {
            type: "text",
            body: [
              "RevVue was becoming increasingly complex, with integrations supporting multiple parts of the product.",
              "The existing experience treated integrations as individual feature dependencies rather than as a coherent product area. Users needed a clearer way to understand:",
            ],
          },
          {
            type: "bullets",
            items: [
              "Which integrations were available",
              "What was already connected",
              "How many accounts were connected",
              "What capabilities each integration provided",
              "Where to manage those connections",
            ],
          },
          {
            type: "text",
            body: [
              "The solution also needed to work within the technical constraints of an existing SaaS platform and remain flexible as new integrations were added.",
            ],
          },
        ],
      },
      {
        id: "approach",
        label: "03",
        heading: "The approach",
        blocks: [
          {
            type: "steps",
            items: [
              {
                title: "Centralized the integration experience",
                body: "Designed a unified Integrations overview to replace scattered integration entry points and establish a single place to discover and manage connected services.",
              },
              {
                title: "Created a scalable information architecture",
                body: "Grouped integrations into meaningful categories such as Google, Microsoft, Reviews, Email, and Booking systems, making a growing catalog easier to navigate.",
              },
              {
                title: "Made connection states visible",
                body: "Introduced clear states for connected and available integrations, including the number of accounts connected to each service.",
              },
              {
                title: "Designed integration details",
                body: "Created a flexible details-page pattern that could support integrations with multiple services and capabilities — for example, Google with Gmail, Drive, and Business Profile.",
              },
              {
                title: "Extended the design system",
                body: "Used existing components and interaction patterns wherever possible while identifying areas where the design system needed additional patterns to support the new integration architecture.",
              },
            ],
          },
          {
            type: "visual",
            caption: "Integrations overview and details pattern",
            shape: "wide",
          },
        ],
      },
      {
        id: "product",
        label: "04",
        heading: "Elsewhere in the product",
        blocks: [
          {
            type: "text",
            body: [
              "Integrations sit inside a wider platform, and the same patterns carry through it — including the shared inbox, where connected mail accounts arrive as tickets and replies can be drafted with AI in a chosen brand voice.",
            ],
          },
          {
            type: "visual",
            caption: "Brand voice selection for an AI-assisted reply",
            shape: "wide",
            shot: {
              src: "/work/revvue/brand-voice.png",
              alt: "The reply composer with the brand voice menu open, offering Playful, Informal, Formal and Friendly",
              width: 1732,
              height: 1088,
            },
          },
          {
            type: "visual",
            caption: "A reply being generated in the selected voice, with suggested next steps",
            shape: "wide",
            shot: {
              src: "/work/revvue/ai-reply.png",
              alt: "A booking conversation with an AI-assisted reply generating and suggested follow-up actions below it",
              width: 1740,
              height: 1088,
            },
          },
        ],
      },
      {
        id: "outcome",
        label: "05",
        heading: "The outcome",
        blocks: [
          {
            type: "text",
            body: [
              "The resulting experience established a clear foundation for integrations as a dedicated product area rather than a collection of disconnected settings.",
              "It made the current integration ecosystem easier to understand while creating a scalable pattern for adding new services, accounts, and capabilities as RevVue continues to expand.",
              "The work also demonstrated how the existing design system could evolve alongside a complex SaaS product instead of becoming a constraint on it.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "nick",
    title: "Nick",
    tagline: "Designing a conversational automation SaaS platform from scratch.",
    summary:
      "I designed Nick’s core product experience end-to-end — from the dashboard and unified chat to external platform connections, visual automation flows, and settings — establishing the UX architecture and UI foundation for the product.",
    category: "0 → 1 SaaS · Automation",
    year: "2023",
    accent: "#2563eb",
    cover: {
      src: "/work/nick/dashboard.png",
      alt: "Nick dashboard showing conversation activity metrics across connected channels",
      width: 1440,
      height: 1307,
    },
    meta: [
      { label: "Role", value: "End-to-end UX/UI Designer" },
      { label: "Scope", value: "Core product design from scratch" },
      { label: "Platform", value: "Web app (B2B SaaS)" },
      { label: "Year", value: "2023" },
    ],
    intro: [
      "Nick is a SaaS platform for connecting external communication channels and building automated conversational experiences. The product combines a centralized workspace with chat, integrations, automation flows, and configuration — creating a single place to manage and operate connected communication channels.",
      "I designed the core product experience from scratch, establishing the information architecture, navigation, and UX patterns across the main areas of the platform.",
    ],
    sections: [
      {
        id: "role",
        label: "01",
        heading: "My role",
        blocks: [
          {
            type: "text",
            body: [
              "I was responsible for the end-to-end UX/UI design of the core product, from defining the structure of the platform to designing the individual workflows and interfaces.",
            ],
          },
        ],
      },
      {
        id: "designed",
        label: "02",
        heading: "What I designed",
        blocks: [
          {
            type: "items",
            items: [
              {
                title: "Dashboard",
                body: "Created the central workspace for understanding activity and accessing the most important areas of the platform.",
              },
              {
                title: "Chat",
                body: "Designed the main conversation experience, including the ability to connect external platforms and manage conversations from a unified interface.",
              },
              {
                title: "Flows",
                body: "Designed a visual workflow builder for creating and managing automated conversational flows.",
              },
              {
                title: "Settings",
                body: "Established the configuration architecture for managing the platform and its connected services.",
              },
            ],
          },
          {
            type: "visual",
            caption: "Unified chat — conversations from connected external platforms",
            shot: {
              src: "/work/nick/chat.png",
              alt: "Nick chat page with a WhatsApp conversation thread and channel list",
              width: 1440,
              height: 881,
            },
          },
          {
            type: "visual",
            caption: "Flow templates — starting points for automated conversations",
            shot: {
              src: "/work/nick/flow-templates.png",
              alt: "Nick flow template library grouped by messenger, web, and email templates",
              width: 1440,
              height: 1368,
            },
          },
        ],
      },
      {
        id: "challenge",
        label: "03",
        heading: "The challenge",
        blocks: [
          {
            type: "text",
            body: [
              "The product brought together several technically complex concepts — external platform connections, conversations, automation logic, and configuration — within a single SaaS experience.",
              "The challenge was to make these capabilities feel like one coherent product rather than a collection of disconnected tools.",
              "I focused on creating a clear information architecture, establishing predictable navigation between core areas, and developing reusable interaction patterns that could support the product as it expanded.",
            ],
          },
          {
            type: "visual",
            caption: "Integrations — connecting external communication channels",
            shot: {
              src: "/work/nick/integrations.png",
              alt: "Nick integrations page showing connected external communication services",
              width: 1440,
              height: 826,
            },
          },
        ],
      },
      {
        id: "outcome",
        label: "04",
        heading: "The outcome",
        blocks: [
          {
            type: "text",
            body: [
              "The project established the core UX foundation for Nick from the ground up, defining how users navigate the platform, connect external services, manage conversations, and build automated flows.",
              "Rather than designing isolated screens, I created a cohesive product structure that could serve as a foundation for future features and integrations.",
            ],
          },
        ],
      },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacent(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  if (i === -1) return { prev: undefined, next: undefined };
  return {
    prev: projects[(i - 1 + projects.length) % projects.length],
    next: projects[(i + 1) % projects.length],
  };
}
