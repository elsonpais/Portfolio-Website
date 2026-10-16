import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, Check, CheckCircle2, Copy, Loader2, Mail, Send } from "lucide-react";
import { toast } from "sonner";
import GlassCard from "@/components/ui/GlassCard";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import SectionHeading from "@/components/ui/SectionHeading";
import SocialLinks from "@/components/ui/SocialLinks";
import { profile } from "@/data/portfolio";

type Status = "idle" | "loading" | "success" | "error";
type Field = "name" | "email" | "message";

const EMAILJS_SERVICE = import.meta.env.VITE_EMAILJS_SERVICE || "service_j496shp";
const EMAILJS_TEMPLATE = import.meta.env.VITE_EMAILJS_TEMPLATE || "template_b018mm7";
const EMAILJS_PUBLIC = import.meta.env.VITE_EMAILJS_PUBLIC || "GWv9kXOpOGm0LJWgR";

function validate(form: HTMLFormElement) {
  const data = new FormData(form);
  const name = String(data.get("name") ?? "").trim();
  const email = String(data.get("email") ?? "").trim();
  const message = String(data.get("message") ?? "").trim();
  const errors: Partial<Record<Field, string>> = {};
  if (!name) errors.name = "Please tell me your name.";
  if (!email) errors.email = "I'll need an email to reply to.";
  else if (!/^\S+@\S+\.\S+$/.test(email)) errors.email = "That email doesn't look right.";
  if (message.length < 10) errors.message = "A little more detail, please (10+ characters).";
  return errors;
}

function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.p
          id={id}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="mt-2 flex items-center gap-1.5 text-xs text-red-400"
        >
          <AlertCircle size={12} /> {message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      toast.success("Email copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setStatus("loading");
    try {
      await emailjs.sendForm(EMAILJS_SERVICE, EMAILJS_TEMPLATE, form, { publicKey: EMAILJS_PUBLIC });
      form.reset();
      setStatus("success");
      toast.success("Message sent — I'll get back to you soon.");
    } catch {
      setStatus("error");
      toast.error("Couldn't send your message. Please email me directly.");
    }
  };

  const clearError = (field: Field) => errors[field] && setErrors((prev) => ({ ...prev, [field]: undefined }));

  return (
    <section id="contact" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Contact"
          title={
            <>
              Let's build something <span className="gradient-text">great</span>
            </>
          }
          description="Have a project, a role, or just want to say hi? My inbox is always open and I usually reply within a day."
        />

        <div className="grid gap-5 lg:grid-cols-12">
          <RevealOnScroll className="lg:col-span-5">
            <GlassCard spotlight padding="lg" className="flex h-full flex-col gap-8">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-subtle">Email</span>
                <div className="mt-3 flex items-center gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500 text-white">
                    <Mail size={18} />
                  </span>
                  <a
                    href={`mailto:${profile.email}`}
                    className="min-w-0 truncate font-display text-lg font-semibold transition-colors hover:text-accent-a"
                  >
                    {profile.email}
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="icon-btn ml-auto shrink-0"
                    aria-label="Copy email address"
                  >
                    {copied ? <Check size={16} className="text-emerald-500" /> : <Copy size={16} />}
                  </button>
                </div>
              </div>

              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-subtle">Elsewhere</span>
                <SocialLinks className="mt-3" />
              </div>

              <div className="mt-auto rounded-2xl border border-line bg-surface p-5">
                <p className="flex items-center gap-2 text-sm font-medium">
                  <span className="relative flex h-2 w-2">
                    <span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  Open to freelance projects
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Based in {profile.location} (IST) and happy to work with teams anywhere.
                </p>
              </div>
            </GlassCard>
          </RevealOnScroll>

          <RevealOnScroll delay={0.08} className="lg:col-span-7">
            <GlassCard padding="lg" className="h-full">
              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex h-full min-h-[22rem] flex-col items-center justify-center gap-4 text-center"
                  >
                    <CheckCircle2 size={48} className="text-emerald-500" />
                    <h3 className="font-display text-2xl font-semibold">Message sent!</h3>
                    <p className="max-w-sm text-muted">Thanks for reaching out. I'll get back to you as soon as I can.</p>
                    <button type="button" onClick={() => setStatus("idle")} className="btn btn-ghost mt-2">
                      Send another
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    ref={formRef}
                    onSubmit={onSubmit}
                    noValidate
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col gap-5"
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="name" className="mb-2 block text-sm font-medium">
                          Name
                        </label>
                        <input
                          id="name"
                          name="name"
                          autoComplete="name"
                          placeholder="Jane Doe"
                          className="field"
                          aria-invalid={!!errors.name}
                          aria-describedby="name-error"
                          onChange={() => clearError("name")}
                        />
                        <FieldError id="name-error" message={errors.name} />
                      </div>
                      <div>
                        <label htmlFor="email" className="mb-2 block text-sm font-medium">
                          Email
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          placeholder="jane@company.com"
                          className="field"
                          aria-invalid={!!errors.email}
                          aria-describedby="email-error"
                          onChange={() => clearError("email")}
                        />
                        <FieldError id="email-error" message={errors.email} />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="message" className="mb-2 block text-sm font-medium">
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={6}
                        placeholder="Tell me a bit about your project, timeline and budget…"
                        className="field resize-none"
                        aria-invalid={!!errors.message}
                        aria-describedby="message-error"
                        onChange={() => clearError("message")}
                      />
                      <FieldError id="message-error" message={errors.message} />
                    </div>

                    <div className="flex flex-col-reverse items-stretch justify-between gap-4 sm:flex-row sm:items-center">
                      <p className="text-xs text-subtle">
                        {status === "error" ? (
                          <span className="text-red-400">Something went wrong — try emailing me directly.</span>
                        ) : (
                          "I'll only use your email to reply."
                        )}
                      </p>
                      <button type="submit" disabled={status === "loading"} className="btn btn-accent disabled:opacity-60">
                        {status === "loading" ? (
                          <>
                            <Loader2 size={16} className="animate-spin" /> Sending…
                          </>
                        ) : (
                          <>
                            <Send size={16} /> Send message
                          </>
                        )}
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </GlassCard>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
