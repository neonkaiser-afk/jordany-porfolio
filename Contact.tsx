import { useState, type ChangeEvent, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Github, Linkedin, Mail, Send } from "lucide-react";

import { SectionHeading } from "@/components/SectionHeading";
import { profile } from "@/data/profile";

const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;

const EMPTY_FORM = { name: "", email: "", subject: "", message: "" };

const socials = [
  { label: "GitHub", icon: Github, href: profile.github },
  { label: "LinkedIn", icon: Linkedin, href: profile.linkedin },
  { label: "Email", icon: Mail, href: `mailto:${profile.email}` },
];

const inputClass =
  "w-full rounded-xl border border-border bg-card/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 backdrop-blur transition-all focus:border-primary/60 focus:outline-none focus:ring-2 focus:ring-primary/30";

export function Contact() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const update =
    (field: keyof typeof form) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));

  /** Falls back to a mailto: link when no form endpoint is configured. */
  const openMailClient = () => {
    const subject = encodeURIComponent(form.subject || `New message from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!CONTACT_ENDPOINT) {
      openMailClient();
      setSent(true);
      setForm(EMPTY_FORM);
      return;
    }

    setSending(true);
    try {
      const res = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error(`Request failed with ${res.status}`);
      setSent(true);
      setForm(EMPTY_FORM);
    } catch {
      setError("That didn't send. Email me directly and I'll get back to you.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="relative py-24">
      <div className="absolute -top-10 left-1/2 -z-10 h-72 w-[42rem] max-w-full -translate-x-1/2 rounded-full bg-secondary/20 blur-[120px]" />

      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading
          tag="// contact"
          title="Let's build something together"
          desc="Got a project, a question, or just want to say hi? Send a message or reach out directly."
        />

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="flex flex-col gap-5 rounded-3xl border border-border glass-card p-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Direct</p>
              <h3 className="mt-2 text-2xl font-semibold">Reach me directly</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Fastest way to get a reply — straight to my inbox.
              </p>
            </div>

            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[0_8px_30px_-8px_oklch(0.62_0.22_300/0.6)] transition-transform hover:scale-[1.02]"
            >
              <Mail className="h-4 w-4" />
              {profile.email}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>

            <div className="mt-2">
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Socials
              </p>
              <div className="flex flex-wrap gap-3">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                    rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="group inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-2.5 text-sm font-medium backdrop-blur transition-all hover:-translate-y-0.5 hover:border-primary/60 hover:bg-card"
                  >
                    <social.icon className="h-4 w-4 text-primary transition-transform group-hover:scale-110" />
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <form onSubmit={onSubmit} className="rounded-3xl border border-border glass-card p-8">
            {sent && (
              <div className="mb-5 flex items-start gap-3 rounded-xl border border-primary/40 bg-primary/10 p-4 text-sm">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <p className="text-foreground">Thank you for your message. I will get back to you soon.</p>
              </div>
            )}

            {error && (
              <div className="mb-5 rounded-xl border border-destructive/40 bg-destructive/10 p-4 text-sm text-foreground">
                {error}
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-1.5 block font-mono text-xs text-muted-foreground">
                  Full name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  value={form.name}
                  onChange={update("name")}
                  placeholder="Jane Doe"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="email" className="mb-1.5 block font-mono text-xs text-muted-foreground">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={form.email}
                  onChange={update("email")}
                  placeholder="you@email.com"
                  className={inputClass}
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="subject" className="mb-1.5 block font-mono text-xs text-muted-foreground">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={update("subject")}
                  placeholder="Project inquiry"
                  className={inputClass}
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="message" className="mb-1.5 block font-mono text-xs text-muted-foreground">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={update("message")}
                  placeholder="Tell me about your project..."
                  className={`${inputClass} resize-none`}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={sending}
              className="group mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              {sending ? "Sending..." : "Send message"}
            </button>

            {!CONTACT_ENDPOINT && (
              <p className="mt-3 text-xs text-muted-foreground">
                Submitting opens your email app pre-filled. Set VITE_CONTACT_ENDPOINT to post the
                form to a backend instead.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
