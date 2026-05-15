import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const iconCards = [
  {
    title: "Streamlined Data Management",
    desc: "Comprehensive data entry, validation, and analytics pipelines that turn raw information into business intelligence.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M4 6h16M4 10h16M4 14h10M4 18h7" stroke="#7A7A1E" strokeWidth="2" strokeLinecap="round" />
        <rect x="14" y="12" width="7" height="7" rx="1.5" stroke="#7A7A1E" strokeWidth="1.8" />
      </svg>
    ),
  },
  {
    title: "Scalable Financial Operations",
    desc: "End-to-end AP/AR, payroll, reconciliation, and reporting that scales with your business without adding headcount.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" stroke="#7A7A1E" strokeWidth="2" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Flexible HR Support",
    desc: "Recruitment coordination, onboarding, employee lifecycle management, and compliance — delivered remotely worldwide.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="8" r="4" stroke="#7A7A1E" strokeWidth="2" />
        <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="#7A7A1E" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function About() {
  const { ref, isVisible } = useScrollAnimation();
  const { ref: cardsRef, isVisible: cardsVisible } = useScrollAnimation();

  const imageCards = [
    {
      src: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=600&q=80",
      label: "Global Operations",
      tag: "Outdoor Area",
      location: "New York, United States",
    },
    {
      src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80",
      label: "A versatile facility offering a wide range of managed services",
      tag: "Featured",
      location: "NYC, United States",
    },
    {
      src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80",
      label: "Explore the Marketplace for growth and recovery",
      tag: "Premium",
      location: "London, United Kingdom",
    },
  ];

  return (
    <section
      id="about"
      className="py-20 lg:py-28"
      style={{ backgroundColor: "#F5F6F2" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Eyebrow */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-px h-6" style={{ backgroundColor: "#1B3A6B" }} />
          <p className="font-jakarta text-sm font-semibold uppercase tracking-widest" style={{ color: "#1B3A6B" }}>
            Let's know us
          </p>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M5 12h14M12 5l7 7-7 7" stroke="#7A7A1E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>

        {/* Two-column: left text + right image cards */}
        <div
          ref={ref}
          className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-start transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Left: heading + text + CTA */}
          <div className="lg:sticky lg:top-28">
            <h2
              className="font-syne font-bold mb-6 leading-tight"
              style={{ fontSize: "clamp(28px, 4vw, 46px)", color: "#1B3A6B" }}
            >
              Explore Options, About{" "}
              <span className="italic" style={{ color: "#7A7A1E" }}>Hyperion,</span>
              <br />Your Operations, Our{" "}
              <span style={{ color: "#7A7A1E" }}>Priority</span>
            </h2>

            {/* Left sub-card */}
            <div
              className="rounded-2xl p-6 mb-8"
              style={{
                backgroundColor: "#ffffff",
                boxShadow: "0 4px 24px rgba(27,58,107,0.08)",
                border: "1px solid rgba(27,58,107,0.06)",
              }}
            >
              <p
                className="font-jakarta text-xs uppercase tracking-widest font-semibold mb-2"
                style={{ color: "#7A7A1E" }}
              >
                About Us
              </p>
              <p
                className="font-jakarta text-base leading-relaxed"
                style={{ color: "rgba(26,26,46,0.70)" }}
              >
                Hyperion is a trusted platform connecting businesses with
                top back-office talent across the country — fully remote,
                globally scalable.
              </p>
              <button
                className="mt-4 font-jakarta font-semibold text-sm px-6 py-2.5 rounded-full flex items-center gap-2 transition-all duration-200 hover:scale-105"
                style={{ backgroundColor: "#1B3A6B", color: "#F5F6F2" }}
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              >
                Learn More
                <span className="w-6 h-6 rounded-full flex items-center justify-center" style={{ backgroundColor: "rgba(245,246,242,0.15)" }}>
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12h14M12 5l7 7-7 7" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              </button>
            </div>
          </div>

          {/* Right: image cards stacked */}
          <div className="space-y-5">
            {imageCards.map((card, i) => (
              <div
                key={i}
                className="relative rounded-2xl overflow-hidden group cursor-pointer transition-all duration-300"
                style={{
                  boxShadow: "0 4px 24px rgba(27,58,107,0.10)",
                  height: i === 1 ? "220px" : "180px",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.transform = "translateY(-3px)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "0 16px 40px rgba(27,58,107,0.18)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "0 4px 24px rgba(27,58,107,0.10)";
                }}
              >
                <img
                  src={card.src}
                  alt={card.label}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Overlay */}
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(to top, rgba(15,35,71,0.75) 0%, transparent 55%)" }}
                />
                {/* Tag pill top-left */}
                <div
                  className="absolute top-3 left-3 px-3 py-1 rounded-full font-jakarta text-xs font-semibold"
                  style={{ backgroundColor: "rgba(122,122,30,0.90)", color: "#F5F6F2" }}
                >
                  {card.tag}
                </div>
                {/* Arrow top-right */}
                <div
                  className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: "rgba(245,246,242,0.90)" }}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                    <path d="M7 17L17 7M17 7H7M17 7v10" stroke="#1B3A6B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                {/* Bottom info */}
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  {i === 1 && (
                    <p className="font-jakarta text-sm font-medium mb-1" style={{ color: "#F5F6F2" }}>
                      {card.label}
                    </p>
                  )}
                  <div className="flex items-center gap-1.5">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" fill="rgba(245,246,242,0.70)"/>
                    </svg>
                    <span className="font-jakarta text-xs" style={{ color: "rgba(245,246,242,0.70)" }}>
                      {card.location}
                    </span>
                  </div>
                </div>
              </div>
            ))}

            {/* Navigation arrows */}
            <div className="flex items-center gap-3 pt-2">
              <button
                className="w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-200 hover:scale-105"
                style={{ borderColor: "rgba(27,58,107,0.25)", backgroundColor: "#ffffff" }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M19 12H5M12 19l-7-7 7-7" stroke="#1B3A6B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <button
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105"
                style={{ backgroundColor: "#1B3A6B" }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12h14M12 5l7 7-7 7" stroke="#F5F6F2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Icon Cards Row */}
        <div
          ref={cardsRef}
          className={`grid sm:grid-cols-3 gap-5 mt-16 transition-all duration-700 ${
            cardsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {iconCards.map((card, i) => (
            <div
              key={card.title}
              className="rounded-2xl p-7 flex flex-col transition-all duration-300 cursor-default"
              style={{
                backgroundColor: "#ffffff",
                boxShadow: "0 4px 24px rgba(27,58,107,0.08)",
                border: "1px solid rgba(27,58,107,0.06)",
                transitionDelay: `${i * 80}ms`,
                opacity: cardsVisible ? 1 : 0,
                transform: cardsVisible ? "translateY(0)" : "translateY(20px)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(-5px)";
                (e.currentTarget as HTMLDivElement).style.boxShadow = "0 16px 40px rgba(27,58,107,0.14)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLDivElement).style.boxShadow = "0 4px 24px rgba(27,58,107,0.08)";
              }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 flex-shrink-0"
                style={{ backgroundColor: "rgba(122,122,30,0.10)" }}
              >
                {card.icon}
              </div>
              <h3 className="font-syne font-bold text-base mb-2" style={{ color: "#1B3A6B" }}>
                {card.title}
              </h3>
              <p className="font-jakarta text-sm leading-relaxed" style={{ color: "rgba(26,26,46,0.62)" }}>
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


