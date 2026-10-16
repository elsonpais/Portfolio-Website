import "./index.css";
import { Toaster } from "sonner";
import Navbar from "@/components/nav/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import ScrollProgress from "@/components/ui/ScrollProgress";
import CustomCursor from "@/components/ui/CustomCursor";

export default function App() {
  return (
    <>
      {/* Ambient effects */}
      <ScrollProgress />
      <CustomCursor />
      <div className="gradient-mesh" aria-hidden="true" />

      {/* Layout */}
      <Navbar />

      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>

      <Footer />

      {/* Toast notifications */}
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "rgba(15,15,24,0.95)",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "#f8fafc",
            backdropFilter: "blur(20px)",
          },
        }}
      />
    </>
  );
}
