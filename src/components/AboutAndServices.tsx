import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { WhatsAppIcon } from "./BrandIcons";
import { BRAND_CONFIG, BRAND_LOGO_ASSETS, DICTIONARY, type Language } from "../data/portfolioData";
import { buildWhatsAppUrl } from "../utils/portfolioLogic";

interface AboutAndServicesProps {
  lang: Language;
  reducedMotion: boolean;
}

function AnimatedCounter({
  target,
  suffix,
  reducedMotion,
}: {
  target: number;
  suffix: string;
  reducedMotion: boolean;
}) {
  const [value, setValue] = useState(reducedMotion ? target : 0);
  const elRef = useRef<HTMLSpanElement>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    if (reducedMotion) {
      setValue(target);
      return;
    }

    const node = elRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !startedRef.current) {
          startedRef.current = true;
          const duration = 1100;
          const start = performance.now();
          const step = (now: number) => {
            const progress = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(Math.round(eased * target));
            if (progress < 1) {
              requestAnimationFrame(step);
            }
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [target, reducedMotion]);

  return (
    <span ref={elRef} className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}

type AssetLogoKey = keyof typeof BRAND_LOGO_ASSETS;

function MarqueeLogo({ id, label }: { id: string; label: string }) {
  const assetSrc = BRAND_LOGO_ASSETS[id as AssetLogoKey];
  if (!assetSrc) return null;

  return (
    <span
      className={`w-8 h-8 rounded-lg bg-white overflow-hidden inline-flex items-center justify-center shrink-0 shadow-sm ${
        id === "ai-web" ? "p-0.5" : "p-1.5"
      }`}
    >
      <img
        src={assetSrc}
        alt={label}
        decoding="async"
        className={`w-full h-full object-contain ${id === "gemini" ? "scale-[1.48]" : ""}`}
      />
    </span>
  );
}

export function AboutAndServices({ lang: _lang, reducedMotion }: AboutAndServicesProps) {
  const about = DICTIONARY.en.about;
  const services = DICTIONARY.en.services;

  return (
    <>
      {/* ================================================================
          ABOUT SECTION (Editorial Bold Stepped Statements + Fayex)
          ================================================================ */}
      <section id="about" className="pt-6 pb-10 sm:pt-8 sm:pb-12 lg:pt-10 lg:pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 min-[900px]:grid-cols-12 gap-6 lg:gap-10 items-start">
            <div className="min-[900px]:col-span-5 reveal-item">
              <p className="text-sm font-modern font-semibold text-[var(--accent)] mb-1.5 tracking-wide">
                {about.kicker}
              </p>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-none text-[var(--text)] text-balance">
                {about.heading}
              </h2>
            </div>

            <div className="min-[900px]:col-span-7 flex flex-col gap-3">
              {/* Concise Editorial Rising Statements */}
              <div className="flex flex-col gap-3">
                <p
                  style={{ transitionDelay: "80ms" }}
                  className="reveal-line font-modern text-2xl sm:text-3xl lg:text-[2rem] font-bold leading-snug tracking-[-0.02em] text-[var(--text)] transition-transform duration-300 hover:translate-x-2"
                >
                  {about.lines[0]}
                </p>
                <p
                  style={{ transitionDelay: "200ms" }}
                  className="reveal-line sm:pl-5 sm:border-l-2 sm:border-[var(--accent)]/60 font-modern text-base sm:text-lg font-medium leading-relaxed text-[var(--muted)] transition-transform duration-300 hover:translate-x-2"
                >
                  {about.lines[1]}
                </p>
              </div>

              {/* Tight Experience Counters */}
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {about.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="glass-card slice-card px-5 py-4 hover:-translate-y-1 transition-transform duration-300"
                  >
                    <div className="font-display text-4xl sm:text-5xl text-[var(--accent)] leading-none">
                      <AnimatedCounter
                        target={stat.target}
                        suffix={stat.suffix}
                        reducedMotion={reducedMotion}
                      />
                    </div>
                    <p className="mt-1 text-sm font-modern text-[var(--muted)] font-medium">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          SERVICES & PRICING SECTION
          ================================================================ */}
      <section id="services" className="py-10 sm:py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8 reveal-item">
            <p className="text-sm font-modern font-semibold text-[var(--accent)] mb-1.5 tracking-wide">
              {services.kicker}
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-none text-[var(--text)] text-balance">
              {services.heading}
            </h2>
          </div>

          {/* 01 / 02 / 03 Outlined Numbered Cards */}
          <div className="grid grid-cols-1 min-[900px]:grid-cols-3 gap-5">
            {services.cards.map((card, idx) => (
              <article
                key={card.num}
                style={{ transitionDelay: `${idx * 80}ms` }}
                className="reveal-item glass-card p-6 flex items-start gap-4"
              >
                <span className="outlined-num text-5xl sm:text-6xl shrink-0">
                  {card.num}
                </span>
                <div>
                  <h3 className="font-modern font-bold text-lg sm:text-xl text-[var(--text)] tracking-tight">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[var(--muted)] leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Infinite Horizontal AI + Social Brand Logo Marquee (Using All Uploaded Brand PNGs) */}
        <div
          className="marquee-container mt-10 py-4 border-y border-[var(--border)] bg-[var(--surface-glass)] overflow-hidden"
          aria-label={services.marqueeAria}
        >
          <div className="marquee-track items-center">
            {[...services.marqueeItems, ...services.marqueeItems].map((item, idx) => (
              <span
                key={`${item.id}-${idx}`}
                className="inline-flex items-center gap-3 px-4 py-2 mx-2 rounded-xl border border-[var(--border)] bg-[var(--bg)]/85 text-[var(--text)] whitespace-nowrap shadow-sm"
              >
                <MarqueeLogo id={item.id} label={item.label} />
                <span className="font-modern font-semibold text-sm sm:text-base tracking-tight">
                  {item.label}
                </span>
              </span>
            ))}
          </div>
        </div>

        {/* Pricing Tiers */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 sm:mt-12">
          <h3 className="font-display text-3xl sm:text-4xl text-[var(--text)] mb-6 reveal-item">
            {services.pricingTitle}
          </h3>

          <div className="grid grid-cols-1 min-[900px]:grid-cols-3 gap-5 items-stretch">
            {services.tiers.map((tier) => {
              const tierWhatsapp = buildWhatsAppUrl(
                BRAND_CONFIG.whatsappNumber,
                `${services.chooseMessagePrefix} ${tier.name} (${tier.price}).`
              );

              return (
                <article
                  key={tier.name}
                  className={`reveal-item glass-card p-6 sm:p-7 flex flex-col justify-between ${
                    tier.featured
                      ? "border-[var(--accent)] ring-1 ring-[var(--accent)]/40"
                      : ""
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-modern font-bold text-2xl text-[var(--text)]">
                        {tier.name}
                      </h4>
                      {tier.featured && (
                        <span className="text-xs font-modern font-bold uppercase tracking-wider text-[var(--accent)]">
                          {services.popularBadge}
                        </span>
                      )}
                    </div>

                    <div className="mt-3 flex items-baseline gap-2">
                      <span className="font-display text-4xl sm:text-5xl text-[var(--text)] tabular-nums">
                        {tier.price}
                      </span>
                      <span className="text-sm text-[var(--muted)]">{tier.period}</span>
                    </div>

                    <p className="mt-2.5 text-sm text-[var(--muted)]">{tier.desc}</p>

                    <ul className="mt-5 flex flex-col gap-2.5 border-t border-[var(--border)] pt-4">
                      {tier.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-sm text-[var(--text)]"
                        >
                          <Check
                            className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={tierWhatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-6 min-h-[44px] px-5 py-3 inline-flex items-center justify-center gap-2 text-sm whitespace-nowrap ${
                      tier.featured ? "btn-mint" : "btn-outline-mint"
                    }`}
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>
                      {services.chooseBtn} · {tier.name}
                    </span>
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
