import elsonPic from "@/assets/elson_pic.png";
import chitchatImg from "@/assets/chitchat.png";
import ecommerceImg from "@/assets/ecommerce.png";
import flourneyImg from "@/assets/flourney.png";
import cvPdf from "@/assets/Elson Pais Resume.pdf";

// ─── Types ──────────────────────────────────────────────────────────────────

export interface Profile {
  name: string;
  roles: string[];
  heroIntro: string;
  bio: string[];
  location: string;
  email: string;
  githubUsername: string;
  cvUrl: string;
  photo: string;
  status: string;
  nowBuilding: string;
  currentlyLearning: string[];
}

export interface Stat {
  value: string;
  label: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  type: "Full-time" | "Freelance" | "Internship";
  startDate: string;
  endDate: string;
  location: string;
  summary: string;
  bullets: string[];
  tech: string[];
  current?: boolean;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
}

export type ProjectCategory = "android" | "web";

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: ProjectCategory;
  tech: string[];
  image?: string;
  liveUrl?: string;
  githubUrl?: string;
  year: string;
}

export interface SkillGroup {
  id: string;
  label: string;
  description: string;
  skills: string[];
}

export interface Social {
  id: "github" | "linkedin" | "email";
  label: string;
  url: string;
}

// ─── Data ────────────────────────────────────────────────────────────────────

export const profile: Profile = {
  name: "Elson Pais",
  roles: ["Android Developer", "Frontend Developer", "Automation Builder", "Software Engineer"],
  heroIntro:
    "Android developer at InstaGo. I build reliable, field-ready mobile apps and polished web experiences — and automate the boring parts in between.",
  bio: [
    "I'm a software engineer from Mumbai who enjoys turning messy, real-world workflows into products people actually like using.",
    "Today I build the InstaGo VRMS Android app used by operators and supervisors to run vending operations. Before that I spent two and a half years freelancing as a frontend developer, shipping websites, dashboards and n8n-powered automation for clients.",
  ],
  location: "Mumbai, India",
  email: "elsonpais22@gmail.com",
  githubUsername: "ElsonPais", // TODO: confirm GitHub username
  cvUrl: cvPdf,
  photo: elsonPic,
  status: "Android Developer at InstaGo · open to freelance work",
  nowBuilding: "InstaGo VRMS — vending operations app for field teams",
  currentlyLearning: ["Jetpack Compose", "Kotlin Coroutines & Flow", "AWS CDK"],
};

export const stats: Stat[] = [
  { value: "3+", label: "Years building" },
  { value: "10+", label: "Projects shipped" },
  { value: "2", label: "Platforms" },
  { value: "15+", label: "Technologies" },
];

export const experiences: Experience[] = [
  {
    id: "instago",
    role: "Android Developer",
    company: "InstaGo",
    type: "Full-time",
    startDate: "Feb 2026",
    endDate: "Present",
    location: "Mumbai, India",
    summary:
      "Building VRMS, the Android app InstaGo's operators, supervisors and operations managers use to run vending machines in the field.",
    bullets: [
      "Develop features across role-based flows for operators, supervisors and operations managers in Kotlin.",
      "Built tray refill, product expiry and monthly cupboard audit screens backed by Retrofit + RxJava APIs.",
      "Work on sales, cash-collection and machine analytics dashboards, plus operator route maps.",
      "Maintain an MVVM codebase with Koin dependency injection across staging and production flavors.",
    ],
    tech: ["Kotlin", "Android", "MVVM", "Koin", "Retrofit", "RxJava", "Google Maps"],
    current: true,
  },
  {
    id: "freelance",
    role: "Frontend Developer",
    company: "Freelance · Digitalentio IT Solutions",
    type: "Freelance",
    startDate: "Apr 2023",
    endDate: "Nov 2025",
    location: "Remote",
    summary:
      "Delivered websites, internal tools and workflow automation for clients across retail, logistics and operations.",
    bullets: [
      "Built Indent, a material-request system with multi-stage approvals, dispatch and returns on n8n + PostgreSQL.",
      "Designed and shipped responsive landing pages and dashboards with React, HTML, CSS and JavaScript.",
      "Automated approval and notification emails with n8n workflows, removing manual follow-ups.",
      "Deployed and maintained static sites on AWS S3 + CloudFront with CodeBuild pipelines.",
    ],
    tech: ["React", "JavaScript", "HTML", "CSS", "n8n", "PostgreSQL", "AWS"],
  },
];

export const education: Education[] = [
  {
    id: "bsc",
    degree: "BSc. Information Technology",
    institution: "St. Xavier's College, Mumbai (Autonomous)",
    period: "2020 – 2023",
  },
  {
    id: "hsc",
    degree: "HSC — Science",
    institution: "St. Francis D'Assisi Jr. College, Borivali",
    period: "2018 – 2020",
  },
  {
    id: "ssc",
    degree: "SSC",
    institution: "Holy Cross Convent School, Mira Road",
    period: "Until 2018",
  },
];

export const projects: Project[] = [
  {
    id: "vrms",
    title: "InstaGo VRMS",
    tagline: "Vending operations app for field teams",
    description:
      "Role-based Android app where operators refill trays, log expiring stock and collect cash, supervisors run audits, and operations managers track sales and machine health on charts and route maps.",
    category: "android",
    tech: ["Kotlin", "MVVM", "Koin", "Retrofit", "RxJava", "Google Maps"],
    year: "2026",
  },
  {
    id: "indent",
    title: "Indent",
    tagline: "Material request & approval system",
    description:
      "Field staff raise material requests that move through Business Head and approver stages, then dispatch and returns. Every transition is logged and triggers an email via n8n. Built with zero frameworks on top of n8n webhooks and PostgreSQL.",
    category: "web",
    tech: ["JavaScript", "HTML", "CSS", "n8n", "PostgreSQL", "JWT"],
    year: "2025",
  },
  {
    id: "shoppable",
    title: "Shoppable",
    tagline: "Full-stack e-commerce store",
    description:
      "E-commerce site with product discovery, filtering, cart management and checkout. React on the frontend with a Node.js + Express API and MongoDB.",
    category: "web",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    image: ecommerceImg,
    liveUrl: "https://shoppable.onrender.com/",
    year: "2023",
  },
  {
    id: "chitchat",
    title: "ChitChat",
    tagline: "Real-time messaging app",
    description:
      "Cross-platform chat app with authentication, one-to-one messaging, online presence and push notifications, built with Flutter and Firebase.",
    category: "android",
    tech: ["Flutter", "Dart", "Firebase"],
    image: chitchatImg,
    liveUrl: "https://sites.google.com/view/chitchat-project",
    year: "2023",
  },
  {
    id: "flourney",
    title: "Flourney",
    tagline: "Flight booking app",
    description:
      "Flutter flight booking prototype with filtered search, seat selection, booking confirmation and a trip dashboard.",
    category: "android",
    tech: ["Flutter", "Dart", "Firebase"],
    image: flourneyImg,
    liveUrl: "https://sites.google.com/view/flourney",
    year: "2023",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: "mobile",
    label: "Mobile",
    description: "Native Android and cross-platform apps.",
    skills: ["Kotlin", "Android", "Jetpack Compose", "Android Studio", "Flutter", "Dart", "Java", "Gradle"],
  },
  {
    id: "web",
    label: "Web",
    description: "Fast, responsive interfaces and APIs.",
    skills: ["React", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS", "Node.js", "Express", "Vite"],
  },
  {
    id: "data",
    label: "Data & Backend",
    description: "Databases, auth and integrations.",
    skills: ["PostgreSQL", "MongoDB", "MySQL", "SQLite", "Firebase", "REST APIs", "JWT"],
  },
  {
    id: "tools",
    label: "Cloud & Tooling",
    description: "Shipping, automating and collaborating.",
    skills: ["AWS", "n8n", "Git", "GitHub", "Postman", "Figma"],
  },
];

export const socials: Social[] = [
  { id: "github", label: "GitHub", url: "https://github.com/ElsonPais" }, // TODO: confirm URL
  { id: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/elsonpais" }, // TODO: confirm URL
  { id: "email", label: "Email", url: "mailto:elsonpais22@gmail.com" },
];
