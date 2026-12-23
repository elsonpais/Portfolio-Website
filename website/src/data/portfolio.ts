import elsonPic from "@/assets/elson_pic.png";
import chitchatImg from "@/assets/chitchat.png";
import ecommerceImg from "@/assets/ecommerce.png";
import flourneyImg from "@/assets/flourney.png";
import cvPdf from "@/assets/Elson Pais Resume.pdf";

// ─── Types ──────────────────────────────────────────────────────────────────

export interface Profile {
  name: string;
  roles: string[];
  headline: string;
  heroIntro: string;
  bio: string[];
  location: string;
  email: string;
  githubUsername: string;
  cvUrl: string;
  photo: string;
  status: string;
  nowBuilding: string;
  freelanceNote: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  type?: "Full-time" | "Freelance" | "Internship";
  startDate: string;
  endDate: string;
  location?: string;
  summary?: string;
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
  year?: string;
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
  roles: ["Android Developer", "React Native Developer", "Software Engineer"],
  headline: "I turn complicated into one tap.",
  heroIntro:
    "Fewer steps. Fewer clicks. More done. I write the code so people can skip the boring parts. I'm a software engineer, born and raised in Mumbai.",
  bio: [
    "Fewer steps. Fewer clicks. More done. I write the code so people can skip the boring parts. I'm a software engineer, born and raised in Mumbai.",
    "Android Developer at InstaGo · Instant Retail India Limited. Works from the office.",
  ],
  location: "Mumbai, India (born and raised)",
  email: "elsonpais22@gmail.com",
  githubUsername: "elsonpais",
  cvUrl: cvPdf,
  photo: elsonPic,
  status: "Open to freelance work",
  nowBuilding: "Android Developer, InstaGo · Instant Retail India Limited",
  freelanceNote: "Open to freelance work",
};

export const experiences: Experience[] = [
  {
    id: "instago",
    role: "Android Developer",
    company: "InstaGo · Instant Retail India Limited",
    startDate: "Feb 2026",
    endDate: "Present",
    location: "Mumbai, India. Works from the office.",
    bullets: [
      "Built the Indent system from scratch. It's the company's end-to-end material request platform. I designed and implemented its APIs and database. It handles requests, a multi-level approval chain with Business Head approval and Hold status, status for each part, dispatch, returns and an admin panel.",
      "Automated operations with n8n. Every stage sends an email, and the system runs SLA checks, overdue dispatch tracking, and overdue return reminders with account locks and warning emails.",
      "Made paperwork automatic. Delivery challans are generated as Excel files with one click. An Excel import file is created and sent to the accounts team, so they can raise a GST invoice in a few seconds instead of typing it by hand.",
      "Rebuilt Fast Refill. The old flow spread refill operations across slow, multi-step screens. I rebuilt it as a single screen where operators can do every operation in one place, which saves a lot of time and effort on every refill.",
      "Converted the InstaGoVRMS app from native Android to React Native.",
      "Helped design APIs and the database structure for InstaGoVRMS, the vending machine operations platform.",
    ],
    tech: ["React Native", "n8n"],
    current: true,
  },
  {
    id: "freelance",
    role: "React Native Developer",
    company: "Freelance / Digitalentio",
    type: "Freelance",
    startDate: "Apr 2023",
    endDate: "Nov 2025",
    bullets: [
      "Growmow and Growmower: I built two connected React Native apps for the US lawn care market. With Growmow, homeowners post mowing jobs. With Growmower, mowers pick up those jobs and get paid. Both include step-by-step job tracking and in-app money transfers.",
      "Admin panel: I built a React admin panel to run the Growmow platform.",
      "Tipsy: I started development on Tipsy, a React Native mobile app.",
      "I turned Figma designs into production apps, built features, integrated APIs and connected the apps to the database.",
    ],
    tech: ["React Native", "React", "Figma"],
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
    id: "shoppable",
    title: "Shoppable",
    tagline: "MERN stack (MongoDB, Express.js, React, Node.js)",
    description: "MERN stack (MongoDB, Express.js, React, Node.js). Every project uses Git and GitHub.",
    category: "web",
    tech: ["MongoDB", "Express.js", "React", "Node.js", "Git", "GitHub"],
    image: ecommerceImg,
    liveUrl: "https://shoppable.onrender.com/",
    year: "2022",
  },
  {
    id: "chitchat",
    title: "ChitChat",
    tagline: "Android, Java, Firebase, Firestore, Android Studio",
    description: "Android, Java, Firebase, Firestore, Android Studio. Every project uses Git and GitHub.",
    category: "android",
    tech: ["Android", "Java", "Firebase", "Firestore", "Android Studio", "Git", "GitHub"],
    image: chitchatImg,
    liveUrl: "https://sites.google.com/view/chitchat-project",
    year: "2021",
  },
  {
    id: "flourney",
    title: "Flourney",
    tagline: "Flutter, Dart, Firebase, Firestore, Android Studio",
    description: "Flutter, Dart, Firebase, Firestore, Android Studio. Every project uses Git and GitHub.",
    category: "android",
    tech: ["Flutter", "Dart", "Firebase", "Firestore", "Android Studio", "Git", "GitHub"],
    image: flourneyImg,
    liveUrl: "https://sites.google.com/view/flourney",
    year: "2023",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: "mobile",
    label: "Mobile",
    description: "",
    skills: ["Kotlin", "React Native", "Android Studio", "Java", "Flutter", "Dart"],
  },
  {
    id: "web",
    label: "Web",
    description: "",
    skills: ["React", "JavaScript", "HTML", "CSS", "Node.js", "Express"],
  },
  {
    id: "data",
    label: "Data",
    description: "",
    skills: ["PostgreSQL", "SQL", "MongoDB", "Firebase"],
  },
  {
    id: "tools",
    label: "Tools",
    description: "",
    skills: ["n8n", "AWS", "Git", "GitHub", "C++", "Figma"],
  },
];

export const socials: Social[] = [
  { id: "github", label: "GitHub", url: "https://github.com/elsonpais" },
  { id: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/elsonpais" },
  { id: "email", label: "Email", url: "mailto:elsonpais22@gmail.com" },
];
