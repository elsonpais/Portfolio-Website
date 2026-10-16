import type { IconType } from "react-icons";
import {
  SiAndroid, SiAndroidstudio, SiCss, SiDart, SiExpress, SiFigma, SiFirebase, SiFlutter,
  SiGit, SiGithub, SiGradle, SiHtml5, SiJavascript, SiJetpackcompose, SiJsonwebtokens,
  SiKotlin, SiMongodb, SiMysql, SiNodedotjs, SiOpenjdk, SiPostgresql, SiPostman, SiReact,
  SiSqlite, SiTailwindcss, SiTypescript, SiVite,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { TbApi, TbWebhook } from "react-icons/tb";
import type { Social } from "@/data/portfolio";

export const techIcons: Record<string, { icon: IconType; color: string }> = {
  Kotlin: { icon: SiKotlin, color: "#a97bff" },
  Android: { icon: SiAndroid, color: "#3ddc84" },
  "Jetpack Compose": { icon: SiJetpackcompose, color: "#4285f4" },
  "Android Studio": { icon: SiAndroidstudio, color: "#3ddc84" },
  Flutter: { icon: SiFlutter, color: "#54c5f8" },
  Dart: { icon: SiDart, color: "#0dc4f2" },
  Java: { icon: SiOpenjdk, color: "#ed8b00" },
  Gradle: { icon: SiGradle, color: "#5bb4c5" },
  React: { icon: SiReact, color: "#61dafb" },
  TypeScript: { icon: SiTypescript, color: "#3178c6" },
  JavaScript: { icon: SiJavascript, color: "#f7df1e" },
  HTML: { icon: SiHtml5, color: "#e34f26" },
  CSS: { icon: SiCss, color: "#663399" },
  "Tailwind CSS": { icon: SiTailwindcss, color: "#38bdf8" },
  "Node.js": { icon: SiNodedotjs, color: "#5fa04e" },
  Express: { icon: SiExpress, color: "#9ca3af" },
  Vite: { icon: SiVite, color: "#a855f7" },
  PostgreSQL: { icon: SiPostgresql, color: "#4169e1" },
  MongoDB: { icon: SiMongodb, color: "#47a248" },
  MySQL: { icon: SiMysql, color: "#4479a1" },
  SQLite: { icon: SiSqlite, color: "#0f80cc" },
  Firebase: { icon: SiFirebase, color: "#ffca28" },
  "REST APIs": { icon: TbApi, color: "#a78bfa" },
  JWT: { icon: SiJsonwebtokens, color: "#d63aff" },
  AWS: { icon: FaAws, color: "#ff9900" },
  n8n: { icon: TbWebhook, color: "#ea4b71" },
  Git: { icon: SiGit, color: "#f05032" },
  GitHub: { icon: SiGithub, color: "#9ca3af" },
  Postman: { icon: SiPostman, color: "#ff6c37" },
  Figma: { icon: SiFigma, color: "#f24e1e" },
};

export const socialIcons: Record<Social["id"], IconType> = {
  github: FiGithub,
  linkedin: FiLinkedin,
  email: FiMail,
};
