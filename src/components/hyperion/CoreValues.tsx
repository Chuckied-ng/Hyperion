import { useState } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
// FAQ and Testimonials moved to FaqTestimonials.tsx

const values = [
  {
    name: "Integrity",
    desc: "We operate with radical transparency in everything we do",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="#7A7A1E" strokeWidth="1.8" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    name: "Precision",
    desc: "Excellence in every deliverable, no exceptions",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke="#7A7A1E" strokeWidth="1.8"/>
        <circle cx="12" cy="12" r="4" stroke="#7A7A1E" strokeWidth="1.8"/>
        <path d="M12 2v2M12 20v2M2 12h2M20 12h2" stroke="#7A7A1E" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    name: "Agility",
    desc: "Adapting at the speed of business to serve you better",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke="#7A7A1E" strokeWidth="1.8" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    name: "Global Mindset",
    desc: "Borderless talent, unified culture across continents",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke="#7A7A1E" strokeWidth="1.8"/>
        <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" stroke="#7A7A1E" strokeWidth="1.8"/>
      </svg>
    ),
  },
  {
    name: "Accountability",
    desc: "We own our outcomes fully — the good and the challenging",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M9 11l3 3L22 4" stroke="#7A7A1E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" stroke="#7A7A1E" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    name: "Innovation",
    desc: "Constantly evolving our methods and improving our craft",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M9 18h6M12 2a7 7 0 0 1 7 7c0 2.5-1.5 4.7-3.5 6l-.5.5V17H9v-1.5L8.5 15A7 7 0 0 1 12 2z" stroke="#7A7A1E" strokeWidth="1.8" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    name: "Client Focus",
    desc: "Your success is our north star — always",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" stroke="#7A7A1E" strokeWidth="1.8" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

export default function CoreValues() {
  const { ref, isVisible } = useScrollAnimation();
  const { ref: gridRef, isVisible: gridVisible } = useScrollAnimation();
  const [activeValue, setActiveValue] = useState<number | null>(null);

  return (
    <>
      {/* Core Values Section */}
      <section
        id="values"
        className="py-20 lg:py-28 relative overflow-hidden"
        style={{ backgroundColor: "#0F2347" }}
      >
        {/* Radial glow */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(ellipse, rgba(122,122,30,0.12) 0%, transparent 70%)" }}
        />

        <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">

          {/* Header: two-column — left title, right description + CTA */}
          <div
            ref={ref}
            className={`flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-px" style={{ backgroundColor: "#7A7A1E" }} />
                <p className="font-jakarta text-xs font-semibold uppercase tracking-widest" style={{ color: "#7A7A1E" }}>
                  What Drives Us
                </p>
              </div>
              <h2
                className="font-syne font-bold leading-tight"
                style={{ fontSize: "clamp(32px, 4.5vw, 56px)", color: "#F5F6F2", maxWidth: "480px" }}
              >
                Our Core{" "}
                <span className="italic" style={{ color: "#7A7A1E" }}>Values</span>
              </h2>
            </div>
            <div style={{ maxWidth: "380px" }}>
              <p className="font-jakarta text-base leading-relaxed mb-5" style={{ color: "rgba(245,246,242,0.55)" }}>
                Seven principles that define how we operate, deliver, and grow — together with every client, every day.
              </p>
              <button
                className="font-jakarta text-sm font-semibold px-6 py-2.5 rounded-full transition-all duration-200 hover:scale-105"
                style={{ backgroundColor: "#7A7A1E", color: "#F5F6F2" }}
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              >
                Partner With Us →
              </button>
            </div>
          </div>

          {/* Values: large horizontal featured row + compact grid */}
          <div
            ref={gridRef}
            className={`transition-all duration-700 delay-100 ${gridVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            {/* Top: first 3 featured cards — larger */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
              {values.slice(0, 3).map((value, i) => (
                <div
                  key={value.name}
                  className="rounded-2xl p-7 cursor-default group relative overflow-hidden transition-all duration-300"
                  style={{
                    backgroundColor: activeValue === i ? "#1B3A6B" : "rgba(245,246,242,0.05)",
                    border: "1px solid rgba(245,246,242,0.08)",
                    transitionDelay: `${i * 80}ms`,
                    opacity: gridVisible ? 1 : 0,
                    transform: gridVisible ? "translateY(0)" : "translateY(20px)",
                    boxShadow: activeValue === i ? "0 20px 60px rgba(0,0,0,0.35)" : "none",
                  }}
                  onMouseEnter={() => setActiveValue(i)}
                  onMouseLeave={() => setActiveValue(null)}
                >
                  {/* Number watermark */}
                  <div
                    className="absolute top-4 right-5 font-syne font-black transition-all duration-300"
                    style={{ fontSize: "72px", lineHeight: "1", color: activeValue === i ? "rgba(122,122,30,0.15)" : "rgba(245,246,242,0.04)" }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  {/* Olive top bar */}
                  <div
                    className="w-10 h-0.5 mb-5 transition-all duration-300"
                    style={{ backgroundColor: "#7A7A1E", width: activeValue === i ? "60px" : "40px" }}
                  />
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                    style={{ backgroundColor: "rgba(122,122,30,0.18)" }}
                  >
                    {value.icon}
                  </div>
                  <h3 className="font-syne font-bold text-xl mb-2" style={{ color: "#F5F6F2" }}>
                    {value.name}
                  </h3>
                  <p className="font-jakarta text-sm leading-relaxed" style={{ color: "rgba(245,246,242,0.55)" }}>
                    {value.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Bottom: remaining 4 compact cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {values.slice(3).map((value, i) => (
                <div
                  key={value.name}
                  className="rounded-2xl p-5 cursor-default relative overflow-hidden transition-all duration-300"
                  style={{
                    backgroundColor: activeValue === i + 3 ? "#1B3A6B" : "rgba(245,246,242,0.05)",
                    border: "1px solid rgba(245,246,242,0.08)",
                    transitionDelay: `${(i + 3) * 80}ms`,
                    opacity: gridVisible ? 1 : 0,
                    transform: gridVisible ? "translateY(0)" : "translateY(20px)",
                    boxShadow: activeValue === i + 3 ? "0 16px 40px rgba(0,0,0,0.30)" : "none",
                  }}
                  onMouseEnter={() => setActiveValue(i + 3)}
                  onMouseLeave={() => setActiveValue(null)}
                >
                  <div
                    className="h-0.5 mb-4 transition-all duration-300"
                    style={{ backgroundColor: "#7A7A1E", width: activeValue === i + 3 ? "48px" : "28px" }}
                  />
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center mb-4"
                    style={{ backgroundColor: "rgba(122,122,30,0.18)" }}
                  >
                    {value.icon}
                  </div>
                  <h3 className="font-syne font-bold text-base mb-1.5" style={{ color: "#F5F6F2" }}>
                    {value.name}
                  </h3>
                  <p className="font-jakarta text-xs leading-relaxed" style={{ color: "rgba(245,246,242,0.50)" }}>
                    {value.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom counter strip */}
          <div
            className="mt-12 pt-10 flex flex-wrap items-center justify-between gap-6"
            style={{ borderTop: "1px solid rgba(245,246,242,0.08)" }}
          >
            {[
              { num: "7", label: "Core Values" },
              { num: "2+", label: "Years in Business" },
              { num: "10", label: "Satisfied Clients" },
              { num: "3", label: "Countries Served" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-3">
                <span className="font-syne font-bold text-3xl" style={{ color: "#7A7A1E" }}>{item.num}</span>
                <span className="font-jakarta text-sm" style={{ color: "rgba(245,246,242,0.45)" }}>{item.label}</span>
              </div>
            ))}
          </div>

        </div>
      </section>
    </>
  );
}
