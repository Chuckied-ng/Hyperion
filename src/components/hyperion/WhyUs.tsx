import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const highlights = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" stroke="#7A7A1E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Proven Track Record",
    desc: "Over a decade of combined BPO experience across financial services, technology, and professional services sectors.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 004 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke="#7A7A1E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Global Talent, Local Insight",
    desc: "Our fully remote teams span multiple time zones, delivering 24/7 coverage with cultural fluency in your target markets.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M13 10V3L4 14h7v7l9-11h-7z" stroke="#7A7A1E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Rapid Onboarding",
    desc: "We get your operations running in days — not months. Our structured onboarding process ensures zero disruption to your business.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" stroke="#7A7A1E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Scalable on Demand",
    desc: "Ramp up or down instantly as your business evolves — no long-term contracts, no hiring overhead, no operational risk.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" stroke="#7A7A1E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Enterprise-Grade Security",
    desc: "ISO-aligned data handling, NDAs, role-based access controls, and encrypted communications protect your sensitive information.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" stroke="#7A7A1E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Dedicated Account Management",
    desc: "A named account manager oversees your engagement, ensuring SLA adherence, quality benchmarks, and continuous improvement.",
  },
];

const subCards = [
  {
    eyebrow: "Process Automation",
    title: "Streamline Your Operations with Intelligent Automation",
    desc: "Reduce manual workloads and errors across your back-office with our AI-powered process automation tools and expert teams. We integrate directly with your existing tech stack — zero friction, maximum efficiency.",
    cta: "Learn more",
    src: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=700&q=80",
    bullets: ["Workflow mapping & redesign", "RPA tool integration", "Error rate reduction up to 85%", "Real-time process dashboards"],
  },
  {
    eyebrow: "Finance & Accounting",
    title: "Scale Your Finance & Accounting Operations",
    desc: "Enjoy streamlined bookkeeping, payroll, reconciliation, and reporting — delivered by certified financial specialists. We operate as a seamless extension of your finance team across any time zone.",
    cta: "Learn more",
    src: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=700&q=80",
    bullets: ["Month-end close support", "Multi-currency reconciliation", "Payroll processing & compliance", "CFO-ready financial reporting"],
  },
  {
    eyebrow: "HR & Talent Support",
    title: "Flexible HR Support for Global Teams",
    desc: "From talent acquisition to compliance and onboarding — our HR experts scale with your workforce needs across time zones. We handle the complexity so your team can focus on growth.",
    cta: "Learn more",
    src: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=700&q=80",
    bullets: ["End-to-end recruitment support", "Onboarding & offboarding", "HR compliance & documentation", "Performance management frameworks"],
  },
];

export default function WhyUs() {
  const { ref, isVisible } = useScrollAnimation();
  const { ref: cardsRef, isVisible: cardsVisible } = useScrollAnimation();
  const { ref: highlightsRef, isVisible: highlightsVisible } = useScrollAnimation();

  return (
    <section
      id="why-us"
      className="py-20 lg:py-28"
      style={{ backgroundColor: "#EEF1F7" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Section label */}
        <div
          ref={ref}
          className={`mb-8 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
        >
          <p className="font-jakarta text-xs uppercase tracking-widest font-semibold mb-1" style={{ color: "#7A7A1E" }}>
            Next Steps
          </p>
        </div>

        {/* ── Top featured card ── */}
        <div
          className={`rounded-3xl overflow-hidden mb-5 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          style={{
            backgroundColor: "#ffffff",
            boxShadow: "0 4px 32px rgba(27,58,107,0.10)",
          }}
        >
          <div className="grid lg:grid-cols-2 min-h-[360px]">
            {/* Left: text content */}
            <div className="p-10 lg:p-14 flex flex-col justify-between">
              <div>
                <p className="font-jakarta text-xs font-semibold uppercase tracking-widest mb-5" style={{ color: "#7A7A1E" }}>
                  Why Choose Hyperion
                </p>
                <h2
                  className="font-syne font-bold leading-tight mb-4"
                  style={{ fontSize: "clamp(26px, 3.5vw, 40px)", color: "#1A1A2E" }}
                >
                  Get started with<br />Hyperion BPO
                </h2>
                <p className="font-jakarta text-base leading-relaxed mb-6" style={{ color: "rgba(26,26,46,0.60)", maxWidth: "420px" }}>
                  Scale your back-office operations with expert BPO support — data management, financial services, and HR solutions built for global enterprise teams. From day one, you get a dedicated team that operates as a seamless extension of your business.
                </p>
                {/* Quick-win stat pills */}
                <div className="flex flex-wrap gap-3">
                  {[
                    { val: "2+", lbl: "Years Experience" },
                    { val: "10", lbl: "Satisfied Clients" },
                    { val: "3", lbl: "Countries" },
                    { val: "48h", lbl: "Avg. Onboarding" },
                  ].map((s) => (
                    <div key={s.lbl} className="flex items-center gap-2 px-4 py-2 rounded-xl" style={{ backgroundColor: "#EEF1F7" }}>
                      <span className="font-syne font-bold text-base" style={{ color: "#1B3A6B" }}>{s.val}</span>
                      <span className="font-jakarta text-xs" style={{ color: "rgba(26,26,46,0.55)" }}>{s.lbl}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-8">
                <button
                  className="font-jakarta font-semibold text-sm px-7 py-3.5 rounded-xl flex items-center gap-2 transition-all duration-200 hover:scale-[1.03]"
                  style={{ backgroundColor: "#1A1A2E", color: "#F5F6F2" }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#1B3A6B")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#1A1A2E")}
                  onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                >
                  Talk to Sales
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12h14M12 5l7 7-7 7" stroke="#F5F6F2" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
            </div>

            {/* Right: image */}
            <div className="relative overflow-hidden" style={{ minHeight: "300px" }}>
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900&q=80"
                alt="Hyperion BPO team"
                className="w-full h-full object-cover"
                style={{ borderRadius: "0 24px 24px 0" }}
              />
            </div>
          </div>
        </div>

        {/* ── Why Hyperion Highlights Grid ── */}
        <div
          ref={highlightsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-5"
        >
          {highlights.map((item, i) => (
            <div
              key={i}
              className="rounded-2xl p-6 flex gap-4 items-start transition-all duration-300 cursor-default group"
              style={{
                backgroundColor: "#ffffff",
                boxShadow: "0 2px 16px rgba(27,58,107,0.07)",
                transitionDelay: `${i * 70}ms`,
                opacity: highlightsVisible ? 1 : 0,
                transform: highlightsVisible ? "translateY(0)" : "translateY(16px)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.boxShadow = "0 8px 32px rgba(27,58,107,0.14)";
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(-3px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.boxShadow = "0 2px 16px rgba(27,58,107,0.07)";
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
              }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                style={{ backgroundColor: "#EEF1F7" }}
              >
                {item.icon}
              </div>
              <div>
                <h4 className="font-syne font-bold text-base mb-1" style={{ color: "#1A1A2E" }}>
                  {item.title}
                </h4>
                <p className="font-jakarta text-sm leading-relaxed" style={{ color: "rgba(26,26,46,0.58)" }}>
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* ── Three sub-cards row ── */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
        >
          {subCards.map((card, i) => (
            <div
              key={i}
              className="rounded-3xl overflow-hidden flex flex-col cursor-pointer group transition-all duration-300"
              style={{
                backgroundColor: "#ffffff",
                boxShadow: "0 4px 24px rgba(27,58,107,0.08)",
                transitionDelay: `${i * 80}ms`,
                opacity: cardsVisible ? 1 : 0,
                transform: cardsVisible ? "translateY(0)" : "translateY(20px)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.boxShadow = "0 16px 48px rgba(27,58,107,0.16)";
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.boxShadow = "0 4px 24px rgba(27,58,107,0.08)";
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
              }}
            >
              {/* Image */}
              <div className="overflow-hidden" style={{ height: "180px" }}>
                <img
                  src={card.src}
                  alt={card.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                <p
                  className="font-jakarta text-xs font-semibold uppercase tracking-widest mb-3"
                  style={{ color: "#7A7A1E" }}
                >
                  {card.eyebrow}
                </p>
                <h3
                  className="font-syne font-bold text-lg leading-snug mb-3"
                  style={{ color: "#1A1A2E" }}
                >
                  {card.title}
                </h3>
                <p
                  className="font-jakarta text-sm leading-relaxed mb-4"
                  style={{ color: "rgba(26,26,46,0.60)" }}
                >
                  {card.desc}
                </p>
                {/* Bullet points */}
                <ul className="mb-5 flex flex-col gap-1.5 flex-1">
                  {card.bullets.map((b, bi) => (
                    <li key={bi} className="flex items-start gap-2">
                      <svg className="flex-shrink-0 mt-0.5" width="14" height="14" viewBox="0 0 24 24" fill="none">
                        <path d="M5 13l4 4L19 7" stroke="#7A7A1E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      <span className="font-jakarta text-xs leading-relaxed" style={{ color: "rgba(26,26,46,0.65)" }}>{b}</span>
                    </li>
                  ))}
                </ul>
                <button
                  className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-105 mt-auto"
                  style={{ backgroundColor: "#1A1A2E" }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#1B3A6B")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#1A1A2E")}
                  onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12h14M12 5l7 7-7 7" stroke="#F5F6F2" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

