import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const services = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M4 6h16M4 10h16M4 14h10M4 18h7" stroke="#7A7A1E" strokeWidth="2" strokeLinecap="round" />
        <rect x="15" y="12" width="6" height="6" rx="1" stroke="#7A7A1E" strokeWidth="1.5" />
      </svg>
    ),
    title: "Data Management & Analytics",
    description:
      "Comprehensive data entry, validation, cleansing, and business intelligence services that transform raw data into strategic assets.",
    benefits: [
      "Automated data validation & quality control",
      "Real-time dashboard & reporting",
      "Data migration & legacy modernization",
      "Compliance-ready data governance",
    ],
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" stroke="#7A7A1E" strokeWidth="2" strokeLinejoin="round" />
      </svg>
    ),
    title: "Financial Operations",
    description:
      "End-to-end financial back-office support including accounts payable/receivable, payroll processing, and financial reconciliation.",
    benefits: [
      "Accounts payable & receivable management",
      "Month-end close & reconciliation",
      "Payroll processing & compliance",
      "Financial reporting & KPI tracking",
    ],
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="8" r="4" stroke="#7A7A1E" strokeWidth="2" />
        <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="#7A7A1E" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    title: "Human Resources Support",
    description:
      "Scalable HR operations covering recruitment coordination, onboarding, employee lifecycle management, and benefits administration.",
    benefits: [
      "End-to-end recruitment coordination",
      "Onboarding & offboarding workflows",
      "Performance management support",
      "Benefits & compliance administration",
    ],
  },
];

export default function Services() {
  const { ref, isVisible } = useScrollAnimation();
  const { ref: communityRef, isVisible: communityVisible } = useScrollAnimation();

  return (
    <>
      {/* Services Section */}
      <section
        id="services"
        className="py-20 lg:py-28"
        style={{ backgroundColor: "#F5F6F2" }}
      >
        <div
          ref={ref}
          className={`max-w-7xl mx-auto px-6 lg:px-10 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Section header */}
          <div className="text-center mb-14">
            <p className="font-jakarta text-sm font-semibold italic mb-2" style={{ color: "#7A7A1E" }}>
              What We Do
            </p>
            <h2
              className="font-syne font-bold mb-3"
              style={{ fontSize: "clamp(26px, 4vw, 40px)", color: "#1B3A6B" }}
            >
              Our Core{" "}
              <span className="italic" style={{ color: "#7A7A1E" }}>
                Services
              </span>
            </h2>
            <div className="w-16 h-1 mx-auto rounded-full mb-4" style={{ backgroundColor: "#1B3A6B" }} />
            <p
              className="font-jakarta text-base max-w-2xl mx-auto"
              style={{ color: "rgba(26,26,46,0.60)" }}
            >
              Three core service pillars designed to handle the operational complexity
              so you can focus on what matters most.
            </p>
          </div>

          {/* Service cards */}
          <div className="grid lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <div
                key={service.title}
                className="rounded-2xl p-8 transition-all duration-300 cursor-default flex flex-col"
                style={{
                  backgroundColor: "#ffffff",
                  boxShadow: "0 4px 24px rgba(27,58,107,0.08)",
                  border: "1px solid rgba(27,58,107,0.06)",
                  transitionDelay: `${i * 80}ms`,
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? "translateY(0)" : "translateY(20px)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.transform = "translateY(-6px)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "0 20px 48px rgba(27,58,107,0.15)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "0 4px 24px rgba(27,58,107,0.08)";
                }}
              >
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-5"
                  style={{ backgroundColor: "rgba(122,122,30,0.10)" }}
                >
                  {service.icon}
                </div>

                <h3
                  className="font-syne font-bold text-xl mb-3"
                  style={{ color: "#1B3A6B" }}
                >
                  {service.title}
                </h3>
                <p
                  className="font-jakarta text-sm leading-relaxed mb-6"
                  style={{ color: "rgba(26,26,46,0.65)" }}
                >
                  {service.description}
                </p>

                {/* Key Benefits */}
                <div className="mt-auto">
                  <p
                    className="font-jakarta text-xs font-bold uppercase tracking-widest mb-4"
                    style={{ color: "#7A7A1E" }}
                  >
                    Key Benefits
                  </p>
                  <ul className="space-y-2.5">
                    {service.benefits.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-3 font-jakarta text-sm"
                        style={{ color: "rgba(26,26,46,0.72)" }}
                      >
                        <span
                          className="mt-0.5 shrink-0 w-5 h-5 rounded-full flex items-center justify-center"
                          style={{ backgroundColor: "#1B3A6B" }}
                        >
                          <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                            <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </span>
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>



      {/* Community photo collage section — reference bento style */}
      <section
        className="py-20 lg:py-28"
        style={{ backgroundColor: "#ffffff" }}
      >
        <div
          ref={communityRef}
          className={`max-w-7xl mx-auto px-6 lg:px-10 transition-all duration-700 ${
            communityVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Bento photo grid with dark card overlay */}
          <div className="relative">
            <div className="grid grid-cols-4 gap-4" style={{ gridTemplateRows: "240px 240px" }}>

              {/* Col 1: tall left card — spans 2 rows */}
              <div className="col-span-1 row-span-2 rounded-2xl overflow-hidden group cursor-pointer relative">
                <img
                  src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&q=80"
                  alt="data management"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(15,35,71,0.55) 0%, transparent 60%)" }} />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full font-jakarta text-xs font-semibold" style={{ backgroundColor: "rgba(122,122,30,0.88)", color: "#F5F6F2" }}>
                  Data Management
                </div>
              </div>

              {/* Col 2, Row 1 */}
              <div className="col-span-1 row-span-1 rounded-2xl overflow-hidden group cursor-pointer relative">
                <img
                  src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&q=80"
                  alt="team"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(15,35,71,0.50) 0%, transparent 60%)" }} />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full font-jakarta text-xs font-semibold" style={{ backgroundColor: "rgba(122,122,30,0.88)", color: "#F5F6F2" }}>
                  Finance
                </div>
              </div>

              {/* Col 3: dark CTA card — spans 2 rows */}
              <div
                className="col-span-1 row-span-2 rounded-2xl flex flex-col items-center justify-center p-7 text-center"
                style={{ backgroundColor: "#1B3A6B" }}
              >
                {/* Dot grid bg */}
                <div className="absolute grid grid-cols-6 gap-1.5 opacity-10 pointer-events-none" style={{ top: "20px", right: "16px" }}>
                  {Array.from({ length: 24 }).map((_, i) => (
                    <div key={i} className="w-1.5 h-1.5 rounded-full bg-white" />
                  ))}
                </div>
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-5"
                  style={{ backgroundColor: "#7A7A1E" }}
                >
                  <span className="font-syne font-bold text-white text-xl">H</span>
                </div>
                <h3 className="font-syne font-bold text-lg mb-3 leading-snug" style={{ color: "#F5F6F2" }}>
                  Join our community of global operators.
                </h3>
                <p className="font-jakarta text-xs mb-5" style={{ color: "rgba(245,246,242,0.55)" }}>
                  sales@hyperionbpo.com
                </p>
                <button
                  className="font-jakarta font-semibold text-xs px-6 py-3 rounded-full w-full transition-all duration-200 hover:scale-105"
                  style={{ backgroundColor: "#7A7A1E", color: "#F5F6F2" }}
                  onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                >
                  Join Now →
                </button>
              </div>

              {/* Col 4: tall right card — spans 2 rows */}
              <div className="col-span-1 row-span-2 rounded-2xl overflow-hidden group cursor-pointer relative">
                <img
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&q=80"
                  alt="analytics"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(15,35,71,0.55) 0%, transparent 60%)" }} />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full font-jakarta text-xs font-semibold" style={{ backgroundColor: "rgba(27,58,107,0.80)", color: "#F5F6F2" }}>
                  Analytics
                </div>
              </div>

              {/* Col 2, Row 2 */}
              <div className="col-span-1 row-span-1 rounded-2xl overflow-hidden group cursor-pointer relative">
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&q=80"
                  alt="team"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(15,35,71,0.50) 0%, transparent 60%)" }} />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full font-jakarta text-xs font-semibold" style={{ backgroundColor: "rgba(27,58,107,0.80)", color: "#F5F6F2" }}>
                  HR Support
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>
    </>
  );
}

