import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { Send, Mail, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { toast } from "sonner";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import GlassCard from "@/components/ui/GlassCard";
import { profile, socials, type Social } from "@/data/portfolio";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";

const ICON_MAP: Record<string, React.ElementType> = {
  github: FiGithub,
  linkedin: FiLinkedin,
  mail: FiMail,
};

type FormState = "idle" | "loading" | "success" | "error";

const EMAILJS_SERVICE  = import.meta.env.VITE_EMAILJS_SERVICE  || "service_j496shp";
const EMAILJS_TEMPLATE = import.meta.env.VITE_EMAILJS_TEMPLATE || "template_b018mm7";
const EMAILJS_PUBLIC   = import.meta.env.VITE_EMAILJS_PUBLIC   || "GWv9kXOpOGm0LJWgR";

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [state, setState] = useState<FormState>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (form: HTMLFormElement) => {
    const errs: Record<string, string> = {};
    const name    = (form.elements.namedItem("name") as HTMLInputElement)?.value.trim();
    const email   = (form.elements.namedItem("email") as HTMLInputElement)?.value.trim();
    const message = (form.elements.namedItem("message") as HTMLTextAreaElement)?.value.trim();

    if (!name) errs.name = "Name is required.";
    if (!email) errs.email = "Email is required.";
    else if (!/\S+@\S+\.\S+/.test(email)) errs.email = "Enter a valid email address.";
    if (!message || message.length < 10) errs.message = "Message must be at least 10 characters.";

    return errs;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;

    const errs = validate(formRef.current);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setState("loading");

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE,
        EMAILJS_TEMPLATE,
        formRef.current,
        EMAILJS_PUBLIC
      );
      setState("success");
      formRef.current.reset();
      toast.success("Message sent! I'll get back to you soon.");
    } catch {
      setState("error");
      toast.error("Something went wrong. Try emailing me directly.");
    }
  };

  const inputClass = (field: string) =>
    `w-full bg-white/5 border rounded-xl px-4 py-3 text-sm text-white placeholder:text-[#475569] outline-none focus:ring-2 focus:ring-violet-500/50 transition-all ${
      errors[field]
        ? "border-red-500/50 bg-red-500/5"
        : "border-white/10 focus:border-violet-500/50"
    }`;

  return (
    <section id="contact" className="section">
      <div className="max-w-6xl mx-auto px-6">
        <RevealOnScroll>
          <p className="section-label">Let's Talk</p>
          <h2 className="section-title">
            Get in{" "}
            <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-[#94a3b8] text-base max-w-xl">
            Have a project in mind, a question, or just want to say hi? My inbox is always open.
          </p>
        </RevealOnScroll>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left panel */}
          <RevealOnScroll delay={0.05} className="lg:col-span-2 flex flex-col gap-5">
            <GlassCard className="flex flex-col gap-5">
              <div>
                <h3 className="font-display font-semibold text-base mb-1">Talk to me</h3>
                <p className="text-sm text-[#94a3b8]">
                  I'm currently at InstaGo, but always interested in hearing about interesting projects.
                </p>
              </div>

              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3 glass rounded-xl px-4 py-3 hover:border-violet-500/30 transition-colors group"
              >
                <div className="w-8 h-8 rounded-lg bg-violet-500/15 flex items-center justify-center flex-shrink-0">
                  <Mail size={15} className="text-violet-400" />
                </div>
                <div>
                  <p className="text-xs text-[#475569] mb-0.5">Email me at</p>
                  <p className="text-sm text-white group-hover:text-violet-300 transition-colors">
                    {profile.email}
                  </p>
                </div>
              </a>

              <div>
                <p className="text-xs text-[#475569] uppercase tracking-widest mb-3">
                  Find me on
                </p>
                <div className="flex gap-2">
                  {socials.map((s: Social) => {
                    const Icon = ICON_MAP[s.icon];
                    return (
                      <motion.a
                        key={s.id}
                        href={s.url}
                        target={s.id !== "email" ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        aria-label={s.label}
                        whileHover={{ scale: 1.1, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        className="glass rounded-xl p-2.5 text-[#94a3b8] hover:text-white transition-colors"
                      >
                        {Icon && <Icon size={18} />}
                      </motion.a>
                    );
                  })}
                </div>
              </div>
            </GlassCard>
          </RevealOnScroll>

          {/* Form */}
          <RevealOnScroll delay={0.1} className="lg:col-span-3">
            <GlassCard spotlight>
              {state === "success" ? (
                <div className="flex flex-col items-center justify-center gap-4 py-10 text-center">
                  <CheckCircle size={40} className="text-emerald-400" />
                  <h3 className="font-display font-semibold text-lg">Message Sent!</h3>
                  <p className="text-sm text-[#94a3b8]">
                    Thanks for reaching out. I'll get back to you soon.
                  </p>
                  <button
                    onClick={() => setState("idle")}
                    className="btn-ghost text-sm py-2 px-5"
                  >
                    Send another
                  </button>
                </div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-[#94a3b8] mb-1.5">
                      Name
                    </label>
                    <input
                      name="name"
                      type="text"
                      placeholder="Your name"
                      className={inputClass("name")}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-400 flex items-center gap-1">
                        <AlertCircle size={11} />
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#94a3b8] mb-1.5">
                      Email
                    </label>
                    <input
                      name="email"
                      type="email"
                      placeholder="your@email.com"
                      className={inputClass("email")}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-400 flex items-center gap-1">
                        <AlertCircle size={11} />
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#94a3b8] mb-1.5">
                      Message
                    </label>
                    <textarea
                      name="message"
                      rows={5}
                      placeholder="Tell me about your project or just say hi..."
                      className={inputClass("message")}
                      style={{ resize: "none" }}
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-400 flex items-center gap-1">
                        <AlertCircle size={11} />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <motion.button
                    type="submit"
                    disabled={state === "loading"}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="btn-accent w-full flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    {state === "loading" ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        Sending…
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        Send Message
                      </>
                    )}
                  </motion.button>

                  {state === "error" && (
                    <p className="text-sm text-red-400 text-center">
                      Something went wrong. Email me directly at{" "}
                      <a href={`mailto:${profile.email}`} className="underline">
                        {profile.email}
                      </a>
                    </p>
                  )}
                </form>
              )}
            </GlassCard>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
