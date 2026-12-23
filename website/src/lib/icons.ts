import type { IconType } from "react-icons";
import {
  SiAndroid, SiAndroidstudio, SiCplusplus, SiCss, SiDart, SiExpress, SiFirebase, SiFlutter,
  SiGit, SiGithub, SiHtml5, SiJavascript, SiKotlin, SiMongodb, SiNodedotjs, SiOpenjdk,
  SiPostgresql, SiReact, SiFigma,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { TbApi, TbWebhook } from "react-icons/tb";
import type { Social } from "@/data/portfolio";

export const techIcons: Record<string, { icon: IconType; color: string }> = {
  Kotlin: { icon: SiKotlin, color: "#a97bff" },
  "React Native": { icon: SiReact, color: "#61dafb" },
  Android: { icon: SiAndroid, color: "#3ddc84" },
  "Android Studio": { icon: SiAndroidstudio, color: "#3ddc84" },
  Flutter: { icon: SiFlutter, color: "#54c5f8" },
  Dart: { icon: SiDart, color: "#0dc4f2" },
  Java: { icon: SiOpenjdk, color: "#ed8b00" },
  React: { icon: SiReact, color: "#61dafb" },
  JavaScript: { icon: SiJavascript, color: "#f7df1e" },
  HTML: { icon: SiHtml5, color: "#e34f26" },
  CSS: { icon: SiCss, color: "#663399" },
  "Node.js": { icon: SiNodedotjs, color: "#5fa04e" },
  Express: { icon: SiExpress, color: "#9ca3af" },
  "Express.js": { icon: SiExpress, color: "#9ca3af" },
  Firestore: { icon: SiFirebase, color: "#ffca28" },
  PostgreSQL: { icon: SiPostgresql, color: "#4169e1" },
  MongoDB: { icon: SiMongodb, color: "#47a248" },
  Firebase: { icon: SiFirebase, color: "#ffca28" },
  SQL: { icon: TbApi, color: "#4169e1" },
  AWS: { icon: FaAws, color: "#ff9900" },
  n8n: { icon: TbWebhook, color: "#ea4b71" },
  Git: { icon: SiGit, color: "#f05032" },
  GitHub: { icon: SiGithub, color: "#9ca3af" },
  "C++": { icon: SiCplusplus, color: "#00599c" },
  Figma: { icon: SiFigma, color: "#f24e1e" },
};

export const socialIcons: Record<Social["id"], IconType> = {
  github: FiGithub,
  linkedin: FiLinkedin,
  email: FiMail,
};
