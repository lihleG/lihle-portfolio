/**
 * ─────────────────────────────────────────────────────────────
 *  FEATURED PROJECTS  (single source of truth for the whole site)
 *
 *  Cards, case-study pages, the sitemap and the Skills section's
 *  "used in" links are all generated from this list. To add or edit
 *  a project you only ever touch this file.
 *
 *   • techStack / features / challenges  → empty arrays render a
 *     tidy "to be added" note on the project page.
 *   • techCandidates                     → technologies that MAY be used
 *     but are not confirmed. They are never displayed and never linked
 *     to skills. Move an item into `techStack` once you've confirmed it.
 *   • github / liveUrl                   → empty strings render a
 *     disabled "coming soon" button (no fake links).
 *   • image                              → web projects: a path inside
 *     /public (e.g. "/projects/stayeasy.png").
 *   • screens                            → mobile projects: up to a few
 *     screenshot paths inside /public. Until the files exist, illustrative
 *     phone screens are shown automatically.
 *
 *  ⚠ UNVERIFIED: the FinFlow, MediFlow, KasiConnect and KasiEats technology
 *  and feature lists below were taken from your brief and could not be
 *  checked against the source code. Delete anything that is not actually
 *  built — the site only shows what is in these arrays.
 * ─────────────────────────────────────────────────────────────
 */

export type PreviewVariant =
  | "listings"
  | "commerce"
  | "finance"
  | "clinic"
  | "service-app"
  | "food-app"
  | "sports-app";

export type Platform = "web" | "mobile";

export interface Project {
  slug: string;
  index: string;
  name: string;
  tagline: string;
  description: string;
  problem: string;
  /** e.g. "FinTech / Web Application" — rendered as small badges when present */
  category?: string;
  /** "mobile" projects are presented inside smartphone mockups. Defaults to "web". */
  platform?: Platform;
  techStack: string[];
  /** Possible but unconfirmed technologies. Never displayed or linked. */
  techCandidates?: string[];
  features: string[];
  challenges: string[];
  github: string;
  liveUrl: string;
  /** Path inside /public, e.g. "/projects/stayeasy.png" (web projects) */
  image?: string;
  /** Screenshot paths inside /public (mobile projects) */
  screens?: string[];
  /** Which illustrated placeholder to show until a screenshot exists */
  variant: PreviewVariant;
  /** Accent colour used for the glow behind the preview */
  accent: string;
}

export const projects: Project[] = [
  {
    slug: "stayeasy",
    index: "01",
    name: "StayEasy",
    tagline: "Property & accommodation",
    description: "A property and accommodation web application.",
    problem: "Making it easier to find and manage property and accommodation online.",
    techStack: [],
    features: [],
    challenges: [],
    github: "",
    liveUrl: "",
    image: "/projects/stayeasy.png",
    variant: "listings",
    accent: "#8B5CF6",
  },
  {
    slug: "nexus-gadgets",
    index: "02",
    name: "Nexus Gadgets",
    tagline: "Ecommerce with a social edge",
    description:
      "An ecommerce platform featuring group purchasing, interactive shopping experiences and gamification.",
    problem: "Making online shopping more social and engaging through group purchasing and gamification.",
    techStack: [],
    features: ["Group purchasing", "Interactive shopping experiences", "Gamification"],
    challenges: [],
    github: "",
    liveUrl: "",
    image: "/projects/nexus-gadgets.png",
    variant: "commerce",
    accent: "#3B82F6",
  },
  {
    slug: "finflow",
    index: "03",
    name: "FinFlow",
    tagline: "Personal finance management",
    category: "FinTech / Web Application",
    platform: "web",
    description:
      "A personal finance management application designed to help users monitor and manage their finances.",
    problem:
      "Bringing everyday money management — transactions, budgets and savings goals — into one place.",
    // UNVERIFIED — from your brief
    techStack: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
      "Recharts",
      "Motion",
    ],
    // UNVERIFIED — from your brief ("where implemented")
    features: [
      "Financial dashboard",
      "Income and expense tracking",
      "Transaction management",
      "Budget management",
      "Savings goals",
      "Financial analytics",
      "Data visualisation",
    ],
    challenges: [],
    github: "",
    liveUrl: "",
    image: "/projects/finflow.png",
    variant: "finance",
    accent: "#6D7CF9",
  },
  {
    slug: "mediflow",
    index: "04",
    name: "MediFlow",
    tagline: "Clinic management",
    category: "Healthcare Technology / Enterprise Software",
    platform: "web",
    description:
      "A clinic management system designed to streamline healthcare administration and clinic operations.",
    problem: "Streamlining healthcare administration and day-to-day clinic operations.",
    // UNVERIFIED — from your brief
    techStack: ["C#", "ASP.NET Core", "Entity Framework Core", "PostgreSQL", "REST APIs"],
    // Your brief said "TypeScript and React if used by the frontend" — not confirmed, so not shown.
    techCandidates: ["TypeScript", "React"],
    // UNVERIFIED — from your brief ("where implemented")
    features: [
      "Patient management",
      "Appointment scheduling",
      "Doctor and staff management",
      "Patient records",
      "Billing and invoicing",
      "Role-based access control",
      "Administrative dashboards",
      "Database management",
    ],
    challenges: [],
    github: "",
    liveUrl: "",
    image: "/projects/mediflow.png",
    variant: "clinic",
    accent: "#38BDF8",
  },
  {
    slug: "kasiconnect",
    index: "05",
    name: "KasiConnect",
    tagline: "Community services app",
    category: "Mobile Development / Community Technology",
    platform: "mobile",
    description:
      "A mobile application designed to connect communities with local service providers and opportunities.",
    problem: "Helping communities find and reach local service providers and opportunities.",
    // UNVERIFIED — from your brief
    techStack: ["React Native", "Expo", "Expo Router", "TypeScript", "Lucide React Native"],
    // UNVERIFIED — from your brief ("where implemented")
    features: [
      "Service discovery",
      "Local service categories",
      "Provider profiles",
      "Service details",
      "Booking and contact functionality",
      "Mobile-first user experience",
    ],
    challenges: [],
    github: "",
    liveUrl: "",
    screens: [
      "/projects/kasiconnect-1.png",
      "/projects/kasiconnect-2.png",
      "/projects/kasiconnect-3.png",
    ],
    variant: "service-app",
    accent: "#A78BFA",
  },
  {
    slug: "kasieats",
    index: "06",
    name: "KasiEats",
    tagline: "Food delivery marketplace",
    category: "Mobile Development / Food Delivery / Ecommerce",
    platform: "mobile",
    description:
      "A mobile food delivery and restaurant marketplace connecting customers with local restaurants and independent food businesses.",
    problem: "Connecting customers with local restaurants and independent food businesses.",
    // Your brief called this a "potential" stack, so nothing is shown until it is confirmed.
    techStack: [],
    techCandidates: [
      "React Native",
      "Expo",
      "TypeScript",
      "Expo Router",
      "Supabase",
      "PostgreSQL",
      "Zustand",
      "TanStack Query",
      "Expo Notifications",
    ],
    // UNVERIFIED — from your brief ("where implemented")
    features: [
      "Restaurant discovery",
      "Food catalogues",
      "Search and filtering",
      "Shopping cart",
      "Checkout",
      "Order management",
      "Order tracking",
      "Restaurant management",
    ],
    challenges: [],
    github: "",
    liveUrl: "",
    screens: ["/projects/kasieats-1.png", "/projects/kasieats-2.png", "/projects/kasieats-3.png"],
    variant: "food-app",
    accent: "#818CF8",
  },
    variant: "food-app",
    accent: "#818CF8",
  },
  {
    slug: "punchd",
    index: "07",
    name: "Punch'D",
    tagline: "Boxing predictions & fan marketplace",
    category: "Mobile Development / Sports Technology / Ecommerce",
    platform: "mobile",
    description:
      "A boxing app where fans predict upcoming fights and earn tokens, book tickets to live matches and shop boxing gear.",
    problem:
      "Giving boxing fans one place to engage with upcoming fights, attend live events and buy gear.",
    // Tech stack not provided yet — add confirmed technologies here and they will appear on the card and link up in Skills.
    techStack: [],
    // UNVERIFIED — from your description; delete anything that is not actually built
    features: [
      "Predict upcoming boxing matches",
      "Earn tokens for correct predictions",
      "Book tickets to live matches",
      "Boxing gear store (gloves, hoodies and more)",
    ],
    challenges: [],
    github: "",
    liveUrl: "",
    screens: ["/projects/punchd-1.png", "/projects/punchd-2.png", "/projects/punchd-3.png"],
    variant: "sports-app",
    accent: "#EF4444",
  },
];
