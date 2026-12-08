import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Languages } from "lucide-react";
import { BRAND_CONFIG, BRAND_LOGO_ASSETS, DICTIONARY, type Language } from "../data/portfolioData";
import { calculateTiltAngles, lerp } from "../utils/portfolioLogic";

interface HeroSectionProps {
  lang: Language;
  reducedMotion: boolean;
}

type AiLogoId = "openai" | "claude" | "gemini" | "deepseek" | "grok" | "meta";

// Equal 60-degree spacing centered on exact 50% circumference radius
const ORBIT_BADGES: Array<{
  id: AiLogoId;
  angleDeg: number;
}> = [
  { id: "openai", angleDeg: -115 },
  { id: "claude", angleDeg: -22 },
  { id: "gemini", angleDeg: 28 },
  { id: "meta", angleDeg: 145 },
  { id: "deepseek", angleDeg: 192 },
  { id: "grok", angleDeg: 245 },
];

export function HeroSection({ lang, reducedMotion }: HeroSectionProps) {
  const t = DICTIONARY.en.hero;
  const roles = BRAND_CONFIG.roles.en;
  const [typedText, setTypedText] = useState(
    reducedMotion ? roles.join(" • ") : roles[0]
  );
  const [activeAi, setActiveAi] = useState<AiLogoId>("gemini");

  // Typing cycle animation for Entrepreneur / Startup Builder roles
  useEffect(() => {
    const activeRoles = BRAND_CONFIG.roles.en;
    if (reducedMotion) {
      setTypedText(activeRoles.join(" • "));
      return;
    }

    setTypedText(activeRoles[0]);
    let roleIndex = 0;
    let charIndex = activeRoles[0].length;
    let deleting = false;
    let timerId: number;

    const tick = () => {
      const currentRole = activeRoles[roleIndex];
      if (!deleting) {
        charIndex++;
        setTypedText(currentRole.slice(0, charIndex));
        if (charIndex >= currentRole.length) {
          deleting = true;
          timerId = window.setTimeout(tick, 1800);
          return;
        }
        timerId = window.setTimeout(tick, 65);
      } else {
        charIndex--;
        setTypedText(currentRole.slice(0, Math.max(0, charIndex)));
        if (charIndex <= 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % activeRoles.length;
          timerId = window.setTimeout(tick, 320);
          return;
        }
        timerId = window.setTimeout(tick, 38);
      }
    };

    timerId = window.setTimeout(() => {
      deleting = true;
      tick();
    }, 2400);

    return () => window.clearTimeout(timerId);
  }, [lang, reducedMotion]);

  // Subtle focus highlight across orbit badges
  useEffect(() => {
    if (reducedMotion) return;
    const order: AiLogoId[] = ["gemini", "openai", "claude", "deepseek", "grok", "meta"];
    const id = window.setInterval(() => {
      setActiveAi((prev) => order[(order.indexOf(prev) + 1) % order.length]);
    }, 3200);
    return () => window.clearInterval(id);
  }, [reducedMotion]);

  // 3D Head-Tilt Effect with on-demand requestAnimationFrame + lerp easing
  const frameRef = useRef<HTMLDivElement>(null);
  const tiltTarget = useRef({ rx: 0, ry: 0 });
  const tiltCurrent = useRef({ rx: 0, ry: 0 });
  const rafRef = useRef<number | null>(null);

  const scheduleTiltLoop = () => {
    if (reducedMotion || rafRef.current !== null) return;
    const step = () => {
      tiltCurrent.current.rx = lerp(tiltCurrent.current.rx, tiltTarget.current.rx, 0.14);
      tiltCurrent.current.ry = lerp(tiltCurrent.current.ry, tiltTarget.current.ry, 0.14);

      if (frameRef.current) {
        frameRef.current.style.transform = `perspective(950px) rotateX(${tiltCurrent.current.rx.toFixed(2)}deg) rotateY(${tiltCurrent.current.ry.toFixed(2)}deg)`;
      }

      const settled =
        Math.abs(tiltTarget.current.rx - tiltCurrent.current.rx) < 0.02 &&
        Math.abs(tiltTarget.current.ry - tiltCurrent.current.ry) < 0.02;

      if (settled) {
        tiltCurrent.current = { ...tiltTarget.current };
        if (frameRef.current) {
          const atRest =
            Math.abs(tiltCurrent.current.rx) < 0.01 &&
            Math.abs(tiltCurrent.current.ry) < 0.01;
          frameRef.current.style.transform = atRest
            ? ""
            : `perspective(950px) rotateX(${tiltCurrent.current.rx.toFixed(2)}deg) rotateY(${tiltCurrent.current.ry.toFixed(2)}deg)`;
        }
        rafRef.current = null;
        return;
      }

      rafRef.current = window.requestAnimationFrame(step);
    };
    rafRef.current = window.requestAnimationFrame(step);
  };

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, []);

  const handlePointerMove = (clientX: number, clientY: number) => {
    if (reducedMotion || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const { rotateX, rotateY } = calculateTiltAngles(clientX, clientY, rect, 10);
    tiltTarget.current = { rx: rotateX, ry: rotateY };
    scheduleTiltLoop();
  };

  const resetTilt = () => {
    tiltTarget.current = { rx: 0, ry: 0 };
    scheduleTiltLoop();
  };

  return (
    <section
      id="home"
      className="relative pt-24 pb-6 sm:pt-28 sm:pb-8 lg:pt-28 lg:pb-10 overflow-x-clip"
    >
      {/* Subtle lower-left ambient emerald glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 left-[2%] w-72 h-72 rounded-full opacity-20"
        style={{
          background: "radial-gradient(circle, var(--accent-2) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 min-[900px]:grid-cols-12 gap-8 lg:gap-8 items-center">
          {/* Left Column: Stacked MD / MIZANUR / Outlined RAHAMAN + Typing Role + View Work CTA */}
          <div className="min-[900px]:col-span-6 flex flex-col items-start">
            <h1 className="flex flex-col items-start select-none">
              <span className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] leading-[0.88] tracking-wide text-[var(--accent)]">
                MD
              </span>
              <span className="font-display text-6xl sm:text-7xl lg:text-[6.25rem] leading-[0.85] tracking-wide text-[var(--text)]">
                MIZANUR
              </span>
              <span
                className="font-display text-6xl sm:text-7xl lg:text-[6.25rem] leading-[0.85] tracking-wide"
                style={{
                  WebkitTextStroke: "1.75px var(--accent)",
                  color: "transparent",
                }}
              >
                RAHAMAN
              </span>
            </h1>

            {/* Typing role line */}
            <div className="mt-4 min-h-[32px] flex items-center">
              <p className="text-lg sm:text-xl lg:text-2xl text-[var(--accent)] font-modern font-semibold tracking-wide">
                <span>{typedText}</span>
                {!reducedMotion && (
                  <span aria-hidden="true" className="typing-caret ml-0.5 text-[var(--text)]">
                    |
                  </span>
                )}
              </p>
            </div>

            {/* Clean Action Row matching reference */}
            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <a
                href="#work"
                className="btn-mint min-h-[48px] px-7 py-3 inline-flex items-center gap-2 text-sm sm:text-base font-bold whitespace-nowrap active:scale-95"
              >
                <span>{t.viewWork}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#translator"
                className="btn-outline-mint min-h-[48px] px-5 py-3 inline-flex items-center gap-2 text-sm sm:text-base whitespace-nowrap active:scale-95"
              >
                <Languages className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
                <span>{t.liveVoiceBtn}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Circular Orbit Ring STRICTLY BEHIND Transparent Cutout Portrait (Desktop & Mobile) */}
          <div
            onMouseMove={(e) => handlePointerMove(e.clientX, e.clientY)}
            onMouseLeave={resetTilt}
            onTouchMove={(e) => {
              const touch = e.touches[0];
              if (touch) handlePointerMove(touch.clientX, touch.clientY);
            }}
            onTouchEnd={resetTilt}
            className="min-[900px]:col-span-6 flex flex-col items-center justify-center relative py-2 sm:py-3"
          >
            <div className="relative flex items-center justify-center w-[328px] h-[340px] sm:w-[440px] sm:h-[430px] lg:w-[490px] lg:h-[465px] group/orbit">
              {/* Layer 1 (z-10, STRICTLY BEHIND Portrait & Hair): Dual Concentric Circular Orbit + Uniform AI Medallions */}
              <div
                aria-label={t.orbitAria}
                className="pointer-events-none absolute inset-0 -translate-y-2 sm:-translate-y-3 flex items-center justify-center z-10"
              >
                <div className="relative w-[274px] h-[274px] sm:w-[376px] sm:h-[376px] lg:w-[414px] lg:h-[414px]">
                  {/* Inner subtle concentric ring */}
                  <div className="orbit-ring-reverse absolute inset-7 sm:inset-10 rounded-full border border-[var(--accent)]/20" />

                  {/* Main rotating centerline circle with 6 uniform-size original PNG badges */}
                  <div className="orbit-ring group-hover/orbit:[animation-play-state:paused] absolute inset-0 rounded-full border border-[var(--accent)]/35">
                    {ORBIT_BADGES.map((badge) => {
                      const info = t.aiStack.find((s) => s.id === badge.id);
                      const isActive = activeAi === badge.id;
                      const src = BRAND_LOGO_ASSETS[badge.id];
                      const rad = (badge.angleDeg * Math.PI) / 180;
                      const leftPct = 50 + 50 * Math.cos(rad);
                      const topPct = 50 + 50 * Math.sin(rad);

                      return (
                        <div
                          key={badge.id}
                          style={{
                            left: `${leftPct.toFixed(3)}%`,
                            top: `${topPct.toFixed(3)}%`,
                          }}
                          className="absolute -translate-x-1/2 -translate-y-1/2"
                        >
                          <button
                            type="button"
                            aria-label={info?.name ?? badge.id}
                            onClick={() => setActiveAi(badge.id)}
                            className={`orbit-ring-reverse group-hover/orbit:[animation-play-state:paused] pointer-events-auto w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white p-2 overflow-hidden flex items-center justify-center shadow-lg transition-all duration-300 cursor-pointer ${
                              isActive
                                ? "scale-110 ring-3 ring-[var(--accent)] shadow-[0_0_22px_rgba(47,214,161,0.55)]"
                                : "ring-2 ring-[var(--accent)]/45 hover:scale-110"
                            }`}
                          >
                            <img
                              src={src}
                              alt={info?.name ?? badge.id}
                              className={`w-full h-full object-contain select-none ${
                                badge.id === "gemini" ? "scale-[1.45]" : ""
                              }`}
                            />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Layer 2 (z-[14]): Soft Emerald Radial Portal Glow Behind Portrait Silhouette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute z-[14] w-[240px] h-[250px] sm:w-[340px] sm:h-[340px] lg:w-[380px] lg:h-[380px] translate-y-4 sm:translate-y-5 rounded-full"
                style={{
                  background:
                    "radial-gradient(ellipse 56% 58% at 50% 52%, rgba(47, 214, 161, 0.24) 0%, rgba(15, 122, 92, 0.18) 42%, transparent 76%)",
                }}
              />

              {/* Layer 3 (z-20, IN FRONT of Rotating Orbit Rings & Hair Pass-Behind): Full Cutout Portrait */}
              <div
                ref={frameRef}
                data-testid="hero-tilt-frame"
                className="relative z-20 w-[235px] h-[305px] sm:w-[330px] sm:h-[405px] lg:w-[370px] lg:h-[440px] translate-y-5 sm:translate-y-4 select-none pointer-events-none flex items-end justify-center"
              >
                <img
                  src={BRAND_CONFIG.photoPath}
                  alt={t.portraitAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain object-bottom"
                  style={{
                    WebkitMaskImage:
                      "linear-gradient(to bottom, #000 0%, #000 72%, rgba(0,0,0,0.52) 88%, transparent 100%)",
                    maskImage:
                      "linear-gradient(to bottom, #000 0%, #000 72%, rgba(0,0,0,0.52) 88%, transparent 100%)",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
