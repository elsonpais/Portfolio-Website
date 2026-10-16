// ─── Types ──────────────────────────────────────────────────────────────────

export interface Profile {
  name: string;
  roles: string[];
  tagline: string;
  bio: string;
  location: string;
  email: string;
  available: boolean;
  githubUsername: string;
  cvUrl: string;
  photo: string;
  nowBuilding: string;
  currentlyLearning: string[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  type: "full-time" | "freelance" | "internship";
  startDate: string;
  endDate: string | "Present";
  location: string;
  description: string;
  bullets: string[];
  tech: string[];
  current?: boolean;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
  grade?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  category: "android" | "web" | "fullstack";
  tech: string[];
  image: string;
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  year: string;
}

export interface SkillGroup {
  id: string;
  label: string;
  icon: string;
  skills: Skill[];
}

export interface Skill {
  name: string;
  icon?: string;
  level: "expert" | "proficient" | "learning";
}

export interface Social {
  id: string;
  label: string;
  url: string;
  icon: string;
}

// ─── Data ────────────────────────────────────────────────────────────────────

// ── Importing images ──
import elsonPic from "@/assets/elson_pic.png";
import chitchatImg from "@/assets/chitchat.png";
import ecommerceImg from "@/assets/ecommerce.png";
import flourney from "@/assets/flourney.png";
import cvPdf from "@/assets/Elson Pais Resume.pdf";

export const profile: Profile = {
  name: "Elson Pais",
  roles: [
    "Android Developer",
    "Frontend Developer",
    "Software Engineer",
    "Cloud Enthusiast",
  ],
  tagline: "Building sleek mobile & web experiences.",
  bio: "I'm a software engineer based in Mumbai, India, passionate about building polished, user-first products. Currently developing Android apps at InstaGo, and I love working across the stack — from Kotlin and Jetpack Compose on mobile to React and n8n automation on the web.",
  location: "Mumbai, India",
  email: "elsonpais22@gmail.com",
  available: true,
  githubUsername: "ElsonPais", // TODO: update with your actual GitHub username
  cvUrl: cvPdf,
  photo: elsonPic,
  nowBuilding: "VRMS – Vehicle Registration Management System (Android)",
  currentlyLearning: ["Jetpack Compose", "Kotlin Coroutines", "AWS CDK"],
};

export const experiences: Experience[] = [
  {
    id: "instago",
    role: "Android Developer",
    company: "InstaGo",
    type: "full-time",
    startDate: "Feb 2026",
    endDate: "Present",
    location: "Mumbai, India (Hybrid)",
    description:
      "Building and maintaining the VRMS (Vehicle Registration Management System) Android app used by field agents and admin staff across multiple regions.",
    bullets: [
      "Developing the InstaGo VRMS Android app in Kotlin with MVVM architecture and Room database for offline-first data persistence.",
      "Implemented dynamic form flows and real-time sync with REST APIs, reducing field agent data entry errors.",
      "Integrated camera, QR scanning and document upload pipelines for seamless vehicle registration workflows.",
      "Collaborated with backend and design teams to define API contracts and UI specifications.",
    ],
    tech: ["Kotlin", "Android", "MVVM", "Room", "Retrofit", "Jetpack", "REST APIs"],
    current: true,
  },
  {
    id: "freelance",
    role: "Frontend Developer",
    company: "Freelance / Digitalentio IT Solutions",
    type: "freelance",
    startDate: "Apr 2023",
    endDate: "Nov 2025",
    location: "Remote",
    description:
      "Delivered web and automation solutions for multiple clients across e-commerce, logistics and internal tooling verticals.",
    bullets: [
      "Built an internal material-request management system (Indent) with n8n workflows and PostgreSQL, serving approval and dispatch workflows for field teams.",
      "Designed and shipped multiple client landing pages and dashboards using React, HTML/CSS and vanilla JS.",
      "Automated multi-step email and approval workflows using n8n, reducing manual follow-up time significantly.",
      "Maintained AWS CloudFront + S3 deployments and coordinated releases with clients.",
    ],
    tech: ["React", "JavaScript", "HTML/CSS", "n8n", "PostgreSQL", "AWS S3", "CloudFront"],
    current: false,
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
    degree: "HSC – Science",
    institution: "St. Francis D'Assisi Jr. College, Borivali (W), Mumbai",
    period: "2018 – 2020",
  },
  {
    id: "ssc",
    degree: "Secondary School Certificate (SSC)",
    institution: "Holy Cross Convent School, Mira Road (E), Thane",
    period: "2005 – 2018",
  },
];

export const projects: Project[] = [
  {
    id: "indent",
    title: "Indent – Material Request System",
    description:
      "Web-based indent management system with multi-stage approval workflows, dispatch tracking, and return handling.",
    longDescription:
      "A full-featured material request system for field teams. Requesters raise indents that flow through Business Head and Approver stages before being dispatched. n8n automation handles email notifications at every stage, and all data is persisted in PostgreSQL. Built with zero frameworks – pure HTML, JS and CSS backed by n8n webhooks.",
    category: "web",
    tech: ["Vanilla JS", "HTML/CSS", "n8n", "PostgreSQL", "JWT Auth", "AWS"],
    image: ecommerceImg, // TODO: replace with Indent screenshot
    liveUrl: undefined,
    featured: true,
    year: "2024",
  },
  {
    id: "shoppable",
    title: "Shoppable – E-commerce Website",
    description:
      "Full-stack e-commerce platform with product listings, cart, and checkout flow.",
    longDescription:
      "A complete e-commerce experience with product discovery, filtering, cart management and a checkout flow. Built with React on the frontend and Node.js/Express on the backend.",
    category: "web",
    tech: ["React", "Node.js", "Express", "MongoDB", "JavaScript"],
    image: ecommerceImg,
    liveUrl: "https://shoppable.onrender.com/",
    featured: true,
    year: "2023",
  },
  {
    id: "chitchat",
    title: "ChitChat – Messaging App",
    description:
      "Real-time chat application built with Flutter and Firebase for cross-platform messaging.",
    longDescription:
      "ChitChat is a real-time messaging app built in Flutter with Firebase as the backend. Features include user authentication, 1:1 messaging, online status and push notifications.",
    category: "android",
    tech: ["Flutter", "Dart", "Firebase", "Firestore"],
    image: chitchatImg,
    liveUrl: "https://sites.google.com/view/chitchat-project",
    featured: true,
    year: "2023",
  },
  {
    id: "flourney",
    title: "Flourney – Flight Booking App",
    description:
      "A Flutter-based flight booking app with search, seat selection and booking management.",
    longDescription:
      "Flourney is a flight booking app prototype built in Flutter. It features flight search with filters, seat selection UI, booking confirmation, and a dashboard for managing trips.",
    category: "android",
    tech: ["Flutter", "Dart", "Firebase"],
    image: flourney,
    liveUrl: "https://sites.google.com/view/flourney",
    featured: false,
    year: "2023",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: "mobile",
    label: "Mobile Development",
    icon: "📱",
    skills: [
      { name: "Android / Kotlin", level: "expert" },
      { name: "Jetpack Compose", level: "proficient" },
      { name: "MVVM / Clean Arch", level: "proficient" },
      { name: "Flutter", level: "proficient" },
      { name: "Dart", level: "proficient" },
      { name: "Room / SQLite", level: "proficient" },
    ],
  },
  {
    id: "web",
    label: "Web Development",
    icon: "🌐",
    skills: [
      { name: "React", level: "proficient" },
      { name: "JavaScript (ES6+)", level: "expert" },
      { name: "TypeScript", level: "proficient" },
      { name: "HTML / CSS", level: "expert" },
      { name: "Node.js", level: "proficient" },
      { name: "Express", level: "proficient" },
    ],
  },
  {
    id: "cloud",
    label: "Cloud & DevOps",
    icon: "☁️",
    skills: [
      { name: "AWS (S3, CloudFront, CodeBuild)", level: "proficient" },
      { name: "Firebase", level: "proficient" },
      { name: "n8n Automation", level: "expert" },
      { name: "Git / GitHub", level: "expert" },
      { name: "REST APIs", level: "expert" },
    ],
  },
  {
    id: "data",
    label: "Databases",
    icon: "🗄️",
    skills: [
      { name: "PostgreSQL", level: "proficient" },
      { name: "MongoDB", level: "proficient" },
      { name: "MySQL / SQLite", level: "proficient" },
      { name: "Firebase Firestore", level: "proficient" },
    ],
  },
  {
    id: "lang",
    label: "Languages",
    icon: "💻",
    skills: [
      { name: "Kotlin", level: "expert" },
      { name: "JavaScript", level: "expert" },
      { name: "Dart", level: "proficient" },
      { name: "Java", level: "proficient" },
      { name: "Python", level: "learning" },
      { name: "C++", level: "proficient" },
    ],
  },
];

// Tech icon slugs for the marquee (react-icons / devicons names)
export const techMarquee = [
  "Kotlin", "Android", "Jetpack", "Flutter", "Dart", "React",
  "TypeScript", "JavaScript", "Node.js", "PostgreSQL", "Firebase",
  "AWS", "n8n", "Git", "MongoDB", "REST APIs", "Tailwind",
];

export const socials: Social[] = [
  {
    id: "github",
    label: "GitHub",
    url: "https://github.com/ElsonPais", // TODO: update
    icon: "github",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    url: "https://linkedin.com/in/elsonpais", // TODO: update
    icon: "linkedin",
  },
  {
    id: "email",
    label: "Email",
    url: "mailto:elsonpais22@gmail.com",
    icon: "mail",
  },
];
