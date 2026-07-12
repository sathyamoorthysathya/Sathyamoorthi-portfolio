"use client";

import { FormEvent, useState } from "react";
import emailjs from "@emailjs/browser";
import { toast } from "sonner";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { SITE } from "@/data/site";
import { Reveal } from "@/components/ui/reveal";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";

export function ContactSection() {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    try {
      if (serviceId && templateId && publicKey) {
        await emailjs.send(
          serviceId,
          templateId,
          {
            from_name: form.name,
            from_email: form.email,
            subject: form.subject,
            message: form.message,
          },
          publicKey
        );
        toast.success("Message sent — I'll get back to you soon.");
        setForm({ name: "", email: "", subject: "", message: "" });
      } else {
        const mailto = `mailto:${SITE.email}?subject=${encodeURIComponent(
          form.subject || "Portfolio inquiry"
        )}&body=${encodeURIComponent(
          `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
        )}`;
        window.location.href = mailto;
        toast.message("Opening your email client (EmailJS not configured).");
      }
    } catch {
      toast.error("Could not send message. Please email me directly.");
    } finally {
      setLoading(false);
    }
  };

  const contactItems = [
    {
      icon: Mail,
      label: "Email",
      value: SITE.email,
      href: `mailto:${SITE.email}`,
    },
    {
      icon: Phone,
      label: "Phone",
      value: SITE.phone,
      href: `tel:${SITE.phone.replace(/\s/g, "")}`,
    },
    {
      icon: MapPin,
      label: "Location",
      value: SITE.location,
      href: "https://maps.google.com/?q=Chennai,Tamil+Nadu,India",
    },
    {
      icon: LinkedinIcon,
      label: "LinkedIn",
      value: "sathyamoorthi-v",
      href: SITE.linkedinUrl,
    },
    {
      icon: GithubIcon,
      label: "GitHub",
      value: SITE.githubUsername,
      href: SITE.githubUrl,
    },
  ];

  return (
    <section id="contact" className="section-pad relative">
      <div className="container-narrow">
        <Reveal>
          <p className="section-eyebrow">Contact</p>
          <h2 className="section-title">
            Let&apos;s build the next <span className="gradient-text">AI system</span>
          </h2>
          <p className="section-lead">
            Open to AI Engineer and Full Stack roles. Prefer email or LinkedIn
            for opportunities.
          </p>
        </Reveal>

        <div className="mt-12 grid items-start gap-6 lg:grid-cols-2">
          <Reveal className="h-full">
            <div className="flex h-full flex-col gap-4">
              {contactItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="block"
                >
                  <GlassCard className="hover:border-primary/40" tilt={false}>
                    <div className="flex items-center gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <item.icon className="h-4 w-4 shrink-0" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-muted">{item.label}</p>
                        <p className="truncate text-sm font-medium">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  </GlassCard>
                </a>
              ))}

              <div className="mt-auto overflow-hidden rounded-2xl border border-border">
                <iframe
                  title="Chennai map"
                  src="https://maps.google.com/maps?q=Chennai,Tamil%20Nadu,India&t=&z=11&ie=UTF8&iwloc=&output=embed"
                  className="h-52 w-full grayscale contrast-125 invert-[0.88]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="h-full">
            <GlassCard className="h-full">
              <form onSubmit={onSubmit} className="flex h-full flex-col gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block text-sm">
                    <span className="mb-1.5 block text-muted">Name</span>
                    <input
                      required
                      value={form.name}
                      placeholder="e.g. John Doe"
                      onChange={(e) =>
                        setForm((f) => ({ ...f, name: e.target.value }))
                      }
                      className="h-11 w-full rounded-xl border border-border bg-white/5 px-3 outline-none ring-primary placeholder:text-muted/50 focus:ring-1"
                    />
                  </label>
                  <label className="block text-sm">
                    <span className="mb-1.5 block text-muted">Email</span>
                    <input
                      required
                      type="email"
                      value={form.email}
                      placeholder="e.g. john@company.com"
                      onChange={(e) =>
                        setForm((f) => ({ ...f, email: e.target.value }))
                      }
                      className="h-11 w-full rounded-xl border border-border bg-white/5 px-3 outline-none ring-primary placeholder:text-muted/50 focus:ring-1"
                    />
                  </label>
                </div>
                <label className="block text-sm">
                  <span className="mb-1.5 block text-muted">Subject</span>
                  <input
                    required
                    value={form.subject}
                    placeholder="e.g. AI Engineer role opportunity"
                    onChange={(e) =>
                      setForm((f) => ({ ...f, subject: e.target.value }))
                    }
                    className="h-11 w-full rounded-xl border border-border bg-white/5 px-3 outline-none ring-primary placeholder:text-muted/50 focus:ring-1"
                  />
                </label>
                <label className="block flex-1 text-sm">
                  <span className="mb-1.5 block text-muted">Message</span>
                  <textarea
                    required
                    rows={8}
                    value={form.message}
                    placeholder="e.g. Hi Sathyamoorthi, I’d like to discuss an AI / Full Stack role at our company..."
                    onChange={(e) =>
                      setForm((f) => ({ ...f, message: e.target.value }))
                    }
                    className="min-h-[180px] w-full flex-1 rounded-xl border border-border bg-white/5 px-3 py-3 outline-none ring-primary placeholder:text-muted/50 focus:ring-1"
                  />
                </label>
                <Button type="submit" disabled={loading} className="w-full sm:w-auto">
                  <Send className="h-4 w-4" />
                  {loading ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </GlassCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
