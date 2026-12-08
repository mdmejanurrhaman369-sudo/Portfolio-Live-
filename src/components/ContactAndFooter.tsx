import { useState } from "react";
import {
  CheckCircle2,
  Clock,
  Mail,
  Phone,
  Send,
  Github,
  Linkedin,
  Dribbble,
  ArrowUpRight,
} from "lucide-react";
import { WhatsAppIcon } from "./BrandIcons";
import { CustomSelect } from "./CustomSelect";
import { BrandMark } from "./BrandMark";
import { BRAND_CONFIG, DICTIONARY, type Language } from "../data/portfolioData";
import {
  buildContactWhatsAppMessage,
  buildMailtoUrl,
  buildWhatsAppUrl,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from "../utils/portfolioLogic";

interface ContactAndFooterProps {
  lang: Language;
}

export function ContactAndFooter({ lang: _lang }: ContactAndFooterProps) {
  const dict = DICTIONARY.en;
  const c = dict.contact;
  const f = dict.footer;
  const nav = dict.nav;

  const [values, setValues] = useState<ContactFormValues>({
    name: "",
    phone: "",
    focus: c.focusOptions[0],
    message: "",
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field: keyof ContactFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateContactForm(values);
    if (!result.valid) {
      setErrors(result.errors);
      setSubmitted(false);
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
    } catch {
      // Non-blocking fallback so confirmation & direct email/WhatsApp links stay available
    } finally {
      setSubmitting(false);
      setSubmitted(true);
    }
  };

  const whatsappDirectUrl = buildWhatsAppUrl(
    BRAND_CONFIG.whatsappNumber,
    dict.hero.hireMessage
  );

  const whatsappFormUrl = buildWhatsAppUrl(
    BRAND_CONFIG.whatsappNumber,
    buildContactWhatsAppMessage(values)
  );

  const mailtoFormUrl = buildMailtoUrl(BRAND_CONFIG.email, values);

  const footerPages = [
    { label: nav.home, href: "#home" },
    { label: nav.about, href: "#about" },
    { label: nav.services, href: "#services" },
    { label: nav.work, href: "#work" },
    { label: nav.process, href: "#process" },
    { label: dict.hero.liveVoiceBtn, href: "#translator" },
    { label: nav.contact, href: "#contact" },
  ];

  return (
    <>
      {/* ================================================================
          CONTACT SECTION (Name, Phone, Focus & Idea — No Budget Field)
          ================================================================ */}
      <section id="contact" className="py-12 sm:py-16 lg:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10 reveal-item">
            <p className="text-sm font-semibold text-[var(--accent)] mb-2">
              {c.kicker}
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-none text-[var(--text)]">
              {c.heading}
            </h2>
          </div>

          <div className="grid grid-cols-1 min-[900px]:grid-cols-12 gap-8 items-start">
            {/* Form Column */}
            <div className="min-[900px]:col-span-7 glass-card p-6 sm:p-8">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[var(--text)] mb-1.5"
                    >
                      {c.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={values.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      placeholder={c.namePlaceholder}
                      aria-invalid={Boolean(errors.name)}
                      className="w-full min-h-[44px] px-4 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-sm text-[var(--text)] placeholder:text-[var(--muted)]/60"
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1.5 text-xs text-red-400 font-medium">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-medium text-[var(--text)] mb-1.5"
                    >
                      {c.phoneLabel}
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={values.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      placeholder={c.phonePlaceholder}
                      aria-invalid={Boolean(errors.phone)}
                      className="w-full min-h-[44px] px-4 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-sm text-[var(--text)] placeholder:text-[var(--muted)]/60"
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1.5 text-xs text-red-400 font-medium">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <span
                    id="contact-focus-label"
                    className="block text-sm font-medium text-[var(--text)] mb-1.5"
                  >
                    {c.focusLabel}
                  </span>
                  <CustomSelect
                    id="contact-focus"
                    labelId="contact-focus-label"
                    value={values.focus}
                    onChange={(val) => handleChange("focus", val)}
                    options={c.focusOptions.map((opt) => ({
                      value: opt,
                      label: opt,
                    }))}
                  />
                  {errors.focus && (
                    <p role="alert" className="mt-1.5 text-xs text-red-400 font-medium">
                      {errors.focus}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-[var(--text)] mb-1.5"
                  >
                    {c.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={values.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    placeholder={c.messagePlaceholder}
                    aria-invalid={Boolean(errors.message)}
                    className="w-full p-4 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-sm text-[var(--text)] placeholder:text-[var(--muted)]/60"
                  />
                  {errors.message && (
                    <p role="alert" className="mt-1.5 text-xs text-red-400 font-medium">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-mint min-h-[46px] px-7 py-3 inline-flex items-center gap-2 text-sm sm:text-base cursor-pointer disabled:opacity-60"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>{submitting ? c.sendingBtn : c.submitBtn}</span>
                </button>
              </form>

              {submitted && (
                <div
                  role="status"
                  className="mt-6 p-5 rounded-xl border border-[var(--accent)] bg-[var(--glow)] transition-all"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-[var(--accent)] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-sub text-lg text-[var(--text)]">
                        {c.successTitle}
                      </h3>
                      <p className="mt-1 text-sm text-[var(--muted)]">{c.successBody}</p>
                      <div className="mt-4 flex flex-wrap gap-3">
                        <a
                          href={mailtoFormUrl}
                          className="btn-mint min-h-[44px] px-5 py-2.5 inline-flex items-center gap-2 text-sm active:scale-95"
                        >
                          <Mail className="w-4 h-4" aria-hidden="true" />
                          <span>{c.sendEmailBtn}</span>
                        </a>
                        <a
                          href={whatsappFormUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-outline-mint min-h-[44px] px-5 py-2.5 inline-flex items-center gap-2 text-sm active:scale-95"
                        >
                          <WhatsAppIcon className="w-4 h-4 text-[var(--accent)]" />
                          <span>{c.sendWhatsappBtn}</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Side Panel */}
            <aside className="min-[900px]:col-span-5 glass-card p-6 sm:p-8 flex flex-col gap-6">
              <div>
                <h3 className="font-sub text-2xl text-[var(--text)]">{c.sideTitle}</h3>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  {BRAND_CONFIG.ownerFull.en}
                </p>
              </div>

              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-mint min-h-[46px] px-5 py-3 inline-flex items-center justify-center gap-2 text-sm sm:text-base active:scale-95"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>{nav.whatsapp} · +91 90468 78184</span>
              </a>

              <div className="space-y-4 pt-4 border-t border-[var(--border)] text-sm">
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[var(--accent)] shrink-0" aria-hidden="true" />
                  <a
                    href={`mailto:${BRAND_CONFIG.email}`}
                    className="text-[var(--text)] hover:text-[var(--accent)] transition-colors break-all"
                  >
                    {BRAND_CONFIG.emailDisplay.en}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[var(--accent)] shrink-0" aria-hidden="true" />
                  <a
                    href="tel:+919046878184"
                    className="text-[var(--text)] hover:text-[var(--accent)] transition-colors"
                  >
                    {BRAND_CONFIG.phoneDisplay.en}
                  </a>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[var(--muted)]">{c.hoursLabel}</p>
                    <p className="text-[var(--accent)] font-medium">{c.hoursValue}</p>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ================================================================
          ARCHITECTURAL EXECUTIVE FOOTER (Bold Typography & Motion Depth)
          ================================================================ */}
      <footer className="relative overflow-hidden border-t border-[var(--border)] bg-[var(--bg-deep)] footer-grid-bg pt-14 pb-10 sm:pt-20 sm:pb-12">
        {/* Top Emerald Accent Beam */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent opacity-70"
        />
        {/* Soft Ambient Bottom Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 w-[540px] h-[220px] rounded-full opacity-20"
          style={{
            background: "radial-gradient(ellipse at center, var(--accent) 0%, transparent 72%)",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Signature Banner */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[var(--border)]">
            <div>
              <p className="font-modern text-xs font-bold uppercase tracking-[0.28em] text-[var(--accent)] mb-2">
                {f.tagline}
              </p>
              <h2 className="font-editorial text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-none text-[var(--text)]">
                SK MD <span className="text-[var(--accent)]">MIZANUR</span> RAHAMAN
              </h2>
            </div>

            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-mint min-h-[48px] px-6 py-3 inline-flex items-center gap-2.5 text-sm sm:text-base self-start lg:self-auto whitespace-nowrap shrink-0 active:scale-95"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Start a Conversation</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 py-10 border-b border-[var(--border)]">
            {/* Left Side: Brand Identity & Direct Reach */}
            <div className="md:col-span-6 flex flex-col items-start gap-5">
              <div>
                <BrandMark lang="en" size={42} showWordmark />
                <p className="mt-3 font-modern text-sm sm:text-base text-[var(--muted)] max-w-md leading-relaxed">
                  Designing conversion-focused interfaces, AI web platforms &amp; scalable SaaS products built for velocity.
                </p>
              </div>

              <div className="flex flex-col gap-2.5 text-sm font-modern">
                <a
                  href="tel:+919046878184"
                  className="inline-flex items-center gap-2.5 text-[var(--text)] hover:text-[var(--accent)] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
                  <span className="font-semibold tabular-nums tracking-wide">+91 90468 78184</span>
                </a>
                <a
                  href={`mailto:${BRAND_CONFIG.email}`}
                  className="inline-flex items-center gap-2.5 text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
                  <span>{BRAND_CONFIG.emailDisplay.en}</span>
                </a>
                <div className="inline-flex items-center gap-2.5 text-[var(--accent)] text-sm font-semibold">
                  <Clock className="w-4 h-4" aria-hidden="true" />
                  <span>{f.hoursBadge}</span>
                </div>
              </div>

              {/* Social Icons Row */}
              <div className="flex items-center gap-2.5 pt-1">
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={nav.whatsapp}
                  className="w-10 h-10 rounded-xl border border-[var(--border)] bg-[var(--surface)]/75 inline-flex items-center justify-center text-[var(--accent)] hover:border-[var(--accent)] hover:-translate-y-1 transition-all active:scale-95"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                </a>
                <a
                  href={BRAND_CONFIG.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-10 h-10 rounded-xl border border-[var(--border)] bg-[var(--surface)]/75 inline-flex items-center justify-center text-[var(--muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] hover:-translate-y-1 transition-all active:scale-95"
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={BRAND_CONFIG.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-10 h-10 rounded-xl border border-[var(--border)] bg-[var(--surface)]/75 inline-flex items-center justify-center text-[var(--muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] hover:-translate-y-1 transition-all active:scale-95"
                >
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={BRAND_CONFIG.socials.dribbble}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Dribbble"
                  className="w-10 h-10 rounded-xl border border-[var(--border)] bg-[var(--surface)]/75 inline-flex items-center justify-center text-[var(--muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] hover:-translate-y-1 transition-all active:scale-95"
                >
                  <Dribbble className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Side: Structured Navigation & Connect */}
            <div className="md:col-span-6 grid grid-cols-2 gap-8 md:justify-items-end">
              <div>
                <h3 className="font-display text-xl tracking-wider text-[var(--accent)] mb-4">
                  {f.pagesHeading}
                </h3>
                <nav
                  aria-label={dict.footerNavAria}
                  className="flex flex-col gap-2.5 text-sm font-modern"
                >
                  {footerPages.map((page) => (
                    <a
                      key={page.href}
                      href={page.href}
                      className="text-[var(--muted)] hover:text-[var(--accent)] hover:translate-x-1.5 transition-all inline-flex items-center gap-1.5"
                    >
                      <span>{page.label}</span>
                    </a>
                  ))}
                </nav>
              </div>

              <div>
                <h3 className="font-display text-xl tracking-wider text-[var(--accent)] mb-4">
                  {f.connectHeading}
                </h3>
                <div className="flex flex-col gap-2.5 text-sm font-modern">
                  <a
                    href={whatsappDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--muted)] hover:text-[var(--accent)] hover:translate-x-1 transition-all inline-flex items-center gap-1.5"
                  >
                    <span>WhatsApp</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={`mailto:${BRAND_CONFIG.email}`}
                    className="text-[var(--muted)] hover:text-[var(--accent)] hover:translate-x-1 transition-all inline-flex items-center gap-1.5"
                  >
                    <span>Email</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={BRAND_CONFIG.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--muted)] hover:text-[var(--accent)] hover:translate-x-1 transition-all inline-flex items-center gap-1.5"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={BRAND_CONFIG.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--muted)] hover:text-[var(--accent)] hover:translate-x-1 transition-all inline-flex items-center gap-1.5"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-modern text-[var(--muted)]">
            <p className="tracking-wide">{f.copyright}</p>
            <p className="text-[var(--accent)] font-semibold tracking-wider uppercase">
              Founder · Fayex Digital Solutions · +91 90468 78184
            </p>
          </div>
        </div>
      </footer>

      {/* ================================================================
          FLOATING WHATSAPP BUTTON
          ================================================================ */}
      <div className="fixed bottom-5 right-5 z-40 group">
        <span
          role="tooltip"
          className="pointer-events-none absolute right-16 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-lg bg-[var(--surface)] border border-[var(--border)] text-xs font-medium text-[var(--text)] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
        >
          {f.tooltipWhatsapp}
        </span>

        <span
          aria-hidden="true"
          className="wa-pulse-ring absolute inset-0 rounded-full bg-[var(--accent)]"
        />

        <a
          href={whatsappDirectUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={f.tooltipWhatsapp}
          className="relative w-13 h-13 rounded-full btn-mint inline-flex items-center justify-center shadow-xl active:scale-95"
        >
          <WhatsAppIcon className="w-6 h-6" />
        </a>
      </div>
    </>
  );
}
