import { useState } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const faqs = [
  {
    q: "What services does Hyperion BPO provide?",
    a: "Hyperion BPO offers comprehensive back-office outsourcing solutions including data management & analytics, financial operations (AP/AR, payroll, reconciliation), and human resources support (recruitment, onboarding, compliance) — all fully remote and tailored to your business.",
  },
  {
    q: "How quickly can Hyperion BPO onboard my team?",
    a: "We pride ourselves on a 72-hour onboarding turnaround. From contract signing to live operations, our structured onboarding process ensures your team is up and running within 3 business days.",
  },
  {
    q: "What makes Hyperion BPO different from other providers?",
    a: "We combine enterprise-grade security, transparent reporting, 24/7 global coverage, and proven ROI frameworks — with a genuinely client-first culture. Our 98% retention rate speaks to the quality and consistency of our delivery.",
  },
  {
    q: "How does Hyperion BPO handle data security and compliance?",
    a: "We use ISO-aligned data handling protocols, NDA-backed team agreements, and role-based access controls to ensure your sensitive operations remain fully protected at every layer of engagement.",
  },
  {
    q: "Can I scale my engagement up or down based on business needs?",
    a: "Absolutely. Our elastic talent model allows you to ramp up or down within days — not months. You only pay for exactly what you need, when you need it, with no long-term lock-ins.",
  },
];

export default function FaqTestimonials() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* FAQ Section */}
      <section
        className="py-20 lg:py-28 relative overflow-hidden"
        style={{ backgroundColor: "#F5F6F2" }}
      >
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          {/* Header row */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6 mb-14">
            <h2
              className="font-syne font-bold leading-tight"
              style={{ fontSize: "clamp(28px, 4vw, 48px)", color: "#1A1A2E", maxWidth: "520px" }}
            >
              Frequently asked{" "}
              <span className="italic" style={{ color: "#1B3A6B" }}>questions</span>
            </h2>

            {/* Expand / Collapse all buttons */}
            <div className="flex items-center gap-3 flex-shrink-0 mt-1">
              <button
                className="font-jakarta font-semibold text-sm px-5 py-2.5 rounded-xl border transition-all duration-200 hover:scale-[1.02]"
                style={{
                  borderColor: "#1A1A2E",
                  color: "#1A1A2E",
                  backgroundColor: "transparent",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.backgroundColor = "rgba(27,58,107,0.06)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.backgroundColor = "transparent";
                }}
                onClick={() => setOpenFaq(0)}
              >
                Expand all
              </button>
              <button
                className="font-jakarta font-semibold text-sm px-5 py-2.5 rounded-xl border transition-all duration-200 hover:scale-[1.02]"
                style={{
                  borderColor: "rgba(26,26,46,0.20)",
                  color: "rgba(26,26,46,0.45)",
                  backgroundColor: "transparent",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.backgroundColor = "rgba(27,58,107,0.04)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.backgroundColor = "transparent";
                }}
                onClick={() => setOpenFaq(null)}
              >
                Collapse all
              </button>
            </div>
          </div>

          {/* FAQ list */}
          <div>
            {faqs.map((faq, i) => (
              <div key={i}>
                {/* Divider */}
                <div className="h-px" style={{ backgroundColor: "rgba(26,26,46,0.12)" }} />

                <button
                  className="w-full text-left py-7 flex items-center gap-6 lg:gap-10 group"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  {/* Number */}
                  <span
                    className="font-jakarta text-sm font-semibold flex-shrink-0 w-10"
                    style={{ color: "rgba(26,26,46,0.38)" }}
                  >
                    {String(i + 1).padStart(2, "0")}/
                  </span>

                  {/* Question */}
                  <span
                    className="font-jakarta font-semibold text-base lg:text-lg flex-1 leading-snug"
                    style={{ color: openFaq === i ? "#1B3A6B" : "#1A1A2E" }}
                  >
                    {faq.q}
                  </span>

                  {/* +/− button */}
                  <span
                    className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-lg font-bold transition-all duration-200"
                    style={{
                      backgroundColor: openFaq === i ? "#7A7A1E" : "#1A1A2E",
                      color: "#F5F6F2",
                    }}
                  >
                    {openFaq === i ? "−" : "+"}
                  </span>
                </button>

                {/* Answer */}
                {openFaq === i && (
                  <div className="pb-7 pl-16 lg:pl-20 pr-16">
                    <p
                      className="font-jakarta text-base leading-relaxed"
                      style={{ color: "rgba(26,26,46,0.65)" }}
                    >
                      {faq.a}
                    </p>
                  </div>
                )}
              </div>
            ))}
            {/* Bottom divider */}
            <div className="h-px" style={{ backgroundColor: "rgba(26,26,46,0.12)" }} />
          </div>
        </div>
      </section>

      {/* Testimonials Section — editorial style */}
      <section
        className="py-20 lg:py-28"
        style={{ backgroundColor: "#F5F6F2" }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Section header */}
          <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-6 mb-14">
            <div>
              <p className="font-jakarta text-sm font-semibold italic mb-2" style={{ color: "#7A7A1E" }}>
                Testimonials
              </p>
              <h2
                className="font-syne font-bold leading-tight"
                style={{ fontSize: "clamp(26px, 4vw, 40px)", color: "#1B3A6B" }}
              >
                What Our{" "}
                <span className="italic" style={{ color: "#7A7A1E" }}>Customers Say?</span>
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: "rgba(27,58,107,0.25)" }} />
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "#7A7A1E" }} />
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: "rgba(27,58,107,0.25)" }} />
            </div>
          </div>

          {/* Testimonial card with background image — editorial split */}
          <div
            className="relative rounded-3xl overflow-hidden"
            style={{ boxShadow: "0 20px 60px rgba(27,58,107,0.18)", minHeight: "360px" }}
          >
            <img
              src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1400&q=80"
              alt="Office background"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div
              className="absolute inset-0"
              style={{ background: "linear-gradient(135deg, rgba(15,35,71,0.92) 0%, rgba(27,58,107,0.75) 50%, rgba(27,58,107,0.45) 100%)" }}
            />

            {/* Dot grid decoration */}
            <div className="absolute bottom-6 right-8 grid grid-cols-6 gap-1.5 opacity-15">
              {Array.from({ length: 30 }).map((_, i) => (
                <div key={i} className="w-1.5 h-1.5 rounded-full bg-white" />
              ))}
            </div>

            <div className="relative z-10 grid lg:grid-cols-2 items-center min-h-[360px]">
              {/* Left: testimonial number + label */}
              <div className="p-10 lg:p-14 border-b lg:border-b-0 lg:border-r" style={{ borderColor: "rgba(245,246,242,0.10)" }}>
                <div className="font-syne font-black text-7xl leading-none mb-4" style={{ color: "rgba(122,122,30,0.25)" }}>
                  "
                </div>
                <p
                  className="font-jakarta text-lg italic leading-relaxed mb-8"
                  style={{ color: "rgba(245,246,242,0.88)" }}
                >
                  Hyperion BPO has been instrumental in streamlining our back-office operations.
                  Their expert guidance on compliance, financial processes, and operational efficiency
                  has made a significant impact on our business.
                </p>
                <div className="flex items-center gap-1 mb-6">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <svg key={s} width="16" height="16" viewBox="0 0 24 24" fill={s <= 4 ? "#F59E0B" : "rgba(245,246,242,0.25)"}>
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  ))}
                </div>
                <div className="flex items-center gap-3">
                  <div
                    className="w-12 h-12 rounded-full overflow-hidden border-2"
                    style={{ borderColor: "#7A7A1E", boxShadow: "0 4px 16px rgba(0,0,0,0.30)" }}
                  >
                    <img
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80"
                      alt="Client"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-syne font-bold text-sm" style={{ color: "#F5F6F2" }}>James Whitfield</p>
                    <p className="font-jakarta text-xs" style={{ color: "rgba(245,246,242,0.55)" }}>COO, Meridian Group</p>
                  </div>
                </div>
              </div>

              {/* Right: stat highlights */}
              <div className="p-10 lg:p-14 grid grid-cols-2 gap-6">
                {[
                  { value: "98%", label: "Client Retention" },
                  { value: "2+", label: "Years Experience" },
                  { value: "10", label: "Satisfied Clients" },
                  { value: "3", label: "Countries Served" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div
                      className="font-syne font-extrabold mb-1"
                      style={{ fontSize: "clamp(28px, 3vw, 40px)", color: "#F5F6F2" }}
                    >
                      {stat.value}
                    </div>
                    <div className="font-jakarta text-xs" style={{ color: "rgba(245,246,242,0.55)" }}>
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
