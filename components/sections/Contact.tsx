"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { contactContent, socialLinks } from "@/data/portfolio";

type CopiedField = "email" | "whatsapp" | null;

export function Contact() {
  const [copied, setCopied] = useState<CopiedField>(null);
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleCopy = async (field: "email" | "whatsapp", value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(field);
      window.setTimeout(() => {
        setCopied((current) => (current === field ? null : current));
      }, 2000);
    } catch {
      // Ignore clipboard permission errors in restricted contexts.
    }
  };

  const buildMessageBody = () => {
    const lines = [
      name ? `Name: ${name}` : null,
      senderEmail ? `Email: ${senderEmail}` : null,
      "",
      message || "Hi Hasmi, I'd like to connect regarding...",
    ].filter((line): line is string => line !== null);
    return lines.join("\n");
  };

  const handleEmailSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry${name ? ` from ${name}` : ""}`
    );
    const mailBody = encodeURIComponent(buildMessageBody());
    window.location.href = `mailto:${contactContent.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  const handleWhatsAppSend = () => {
    const text = encodeURIComponent(
      [
        subject ? `*${subject}*` : null,
        name ? `From: ${name}` : null,
        senderEmail ? `Email: ${senderEmail}` : null,
        message || "Hi Hasmi, I'd like to connect.",
      ]
        .filter(Boolean)
        .join("\n")
    );
    window.open(
      `https://wa.me/${contactContent.whatsappNumber}?text=${text}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden bg-bg-main"
    >
      <div
        aria-hidden="true"
        className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_15%,#000_35%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <SectionHeading
          id="contact-heading"
          eyebrow={contactContent.eyebrow}
          title={contactContent.title}
          description={contactContent.description}
        />

        <div className="grid items-stretch gap-6 lg:grid-cols-12">
          {/* Left column: Direct contact channels */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            {/* Email card */}
            <div className="rounded-xl border border-border-subtle/80 bg-bg-secondary/80 p-5 transition-colors duration-150 hover:border-accent-primary/45">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-text-muted">
                  <Mail className="h-3.5 w-3.5 text-accent-primary" aria-hidden="true" />
                  Email
                </span>

                <button
                  type="button"
                  onClick={() => handleCopy("email", contactContent.email)}
                  className="inline-flex h-7 items-center gap-1.5 rounded-md border border-border-subtle bg-bg-main/80 px-2.5 font-mono text-[11px] text-text-muted transition-colors hover:border-accent-primary/60 hover:text-text-main"
                >
                  {copied === "email" ? (
                    <>
                      <Check className="h-3 w-3 text-accent-primary" aria-hidden="true" />
                      <span className="text-accent-primary">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={`mailto:${contactContent.email}`}
                className="mt-3 block break-all font-mono text-sm font-medium text-text-main transition-colors hover:text-accent-primary sm:text-base"
              >
                {contactContent.email}
              </a>
            </div>

            {/* WhatsApp card */}
            <div className="rounded-xl border border-border-subtle/80 bg-bg-secondary/80 p-5 transition-colors duration-150 hover:border-accent-primary/45">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-text-muted">
                  <MessageCircle
                    className="h-3.5 w-3.5 text-accent-primary"
                    aria-hidden="true"
                  />
                  WhatsApp
                </span>

                <button
                  type="button"
                  onClick={() =>
                    handleCopy("whatsapp", contactContent.whatsappDisplay)
                  }
                  className="inline-flex h-7 items-center gap-1.5 rounded-md border border-border-subtle bg-bg-main/80 px-2.5 font-mono text-[11px] text-text-muted transition-colors hover:border-accent-primary/60 hover:text-text-main"
                >
                  {copied === "whatsapp" ? (
                    <>
                      <Check className="h-3 w-3 text-accent-primary" aria-hidden="true" />
                      <span className="text-accent-primary">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={`https://wa.me/${contactContent.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 font-mono text-sm font-medium text-text-main transition-colors hover:text-accent-primary sm:text-base"
              >
                <span>{contactContent.whatsappDisplay}</span>
                <ArrowUpRight className="h-4 w-4 text-text-muted" aria-hidden="true" />
              </a>
            </div>

            {/* Location & Social profiles */}
            <div className="mt-auto rounded-xl border border-border-subtle/80 bg-bg-secondary/80 p-5">
              <div className="flex items-center justify-between gap-3 border-b border-border-subtle/60 pb-4">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-text-muted">
                  <MapPin className="h-3.5 w-3.5 text-accent-primary" aria-hidden="true" />
                  Location
                </span>
                <span className="text-sm font-medium text-text-main">
                  {contactContent.location}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.platform}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-lg border border-border-subtle/80 bg-bg-main/75 px-3.5 py-2.5 text-xs font-medium text-text-main transition-colors hover:border-accent-primary/60 hover:text-accent-primary"
                  >
                    <span className="inline-flex items-center gap-2">
                      <SocialIcon platform={social.platform} className="h-4 w-4" />
                      <span>{social.label}</span>
                    </span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-text-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-primary"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right column: Interactive message composer */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleEmailSubmit}
              className="flex h-full flex-col rounded-xl border border-border-subtle/80 bg-bg-secondary/80 p-6"
            >
              <div className="mb-5 flex items-center justify-between border-b border-border-subtle/60 pb-4">
                <div>
                  <h3 className="text-base font-semibold text-text-main">
                    Send a Message
                  </h3>
                  <p className="mt-0.5 text-xs text-text-muted">
                    Compose a message and send directly via Email or WhatsApp.
                  </p>
                </div>
                <span className="rounded border border-border-subtle bg-bg-main/70 px-2 py-0.5 font-mono text-[11px] text-accent-primary">
                  Direct
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-xs text-text-muted"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Hasmi Patel"
                    className="h-10 w-full rounded-md border border-border-subtle bg-bg-main px-3 text-sm text-text-main placeholder:text-text-muted/50 focus:border-accent-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-xs text-text-muted"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="h-10 w-full rounded-md border border-border-subtle bg-bg-main px-3 text-sm text-text-main placeholder:text-text-muted/50 focus:border-accent-primary focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block font-mono text-xs text-text-muted"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Project inquiry / Role opportunity"
                  className="h-10 w-full rounded-md border border-border-subtle bg-bg-main px-3 text-sm text-text-main placeholder:text-text-muted/50 focus:border-accent-primary focus:outline-none"
                />
              </div>

              <div className="mt-4 flex flex-1 flex-col">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-xs text-text-muted"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message here..."
                  className="min-h-[112px] w-full flex-1 resize-y rounded-md border border-border-subtle bg-bg-main p-3 text-sm text-text-main placeholder:text-text-muted/50 focus:border-accent-primary focus:outline-none"
                />
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-border-subtle/60 pt-4">
                <button
                  type="submit"
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-accent-primary bg-accent-primary px-4 text-sm font-medium text-bg-main transition-colors duration-150 hover:bg-accent-primary/90 cursor-pointer"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Send via Email</span>
                </button>

                <button
                  type="button"
                  onClick={handleWhatsAppSend}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-border-subtle bg-bg-main/85 px-4 text-sm font-medium text-text-main transition-colors duration-150 hover:border-accent-primary/60 hover:text-accent-primary cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Send via WhatsApp</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
