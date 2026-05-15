import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const stats = [
  { value: "98%", label: "Client Retention" },
  { value: "2+", label: "Years Experience" },
  { value: "10", label: "Satisfied Clients" },
];

const pillars = [
  {
    label: "Objective",
    heading: "Our Mission",
    body: "To drive business success by delivering exceptional BPO solutions tailored to each organization's unique needs — enhancing efficiency and supporting long-term growth.",
    dark: true,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#7A7A1E" strokeWidth="1.8"/>
        <path d="M12 8v4l3 3" stroke="#7A7A1E" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    label: "Aspiration",
    heading: "Our Vision",
    body: "To be the world's most trusted remote BPO partner — where geography is no barrier to operational excellence and every business accesses enterprise-grade talent.",
    dark: false,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" stroke="#1B3A6B" strokeWidth="1.8"/>
        <circle cx="12" cy="12" r="3" stroke="#1B3A6B" strokeWidth="1.8"/>
      </svg>
    ),
  },
];

export default function Vision() {
  const { ref, isVisible } = useScrollAnimation();
  const { ref: rightRef, isVisible: rightVisible } = useScrollAnimation();
  const { ref: bottomRef, isVisible: bottomVisible } = useScrollAnimation();

  return (
    <section
      id="vision"
      className="py-20 lg:py-28 relative overflow-hidden"
      style={{ backgroundColor: "#F5F6F2" }}
    >
      {/* Subtle slash watermark */}
      <div
        className="absolute inset-0 pointer-events-none select-none"
        style={{ opacity: 0.025, fontSize: "110px", lineHeight: "1.1", color: "#1B3A6B", overflow: "hidden", wordBreak: "break-all" }}
        aria-hidden="true"
      >{"/ ".repeat(400)}</div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">

        {/* Centered eyebrow + headline */}
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5" style={{ backgroundColor: "rgba(122,122,30,0.10)", border: "1px solid rgba(122,122,30,0.25)" }}>
            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: "#7A7A1E" }} />
            <p className="font-jakarta text-xs font-semibold uppercase tracking-widest" style={{ color: "#7A7A1E" }}>
              Flexible BPO Support That Grows With Your Business
            </p>
          </div>
          <h2
            className="font-syne font-bold leading-tight mb-4"
            style={{ fontSize: "clamp(30px, 4vw, 52px)", color: "#1A1A2E" }}
          >
            Discover{" "}
            <span className="italic" style={{ color: "#7A7A1E" }}>Excellence</span>
            {" "}—{" "}
            <span style={{ color: "#1B3A6B" }}>Partners You Can Trust.</span>
          </h2>
          <p className="font-jakarta text-base leading-relaxed mx-auto" style={{ color: "rgba(26,26,46,0.60)", maxWidth: "520px" }}>
            Whether you need data management, financial operations, or HR support — we deliver
            cost-effective, scalable solutions built for global enterprise teams.
          </p>
        </div>

        {/* Two-column: Mission/Vision cards left, Image + stats right */}
        <div
          ref={rightRef}
          className={`grid lg:grid-cols-2 gap-8 items-stretch transition-all duration-700 delay-100 ${rightVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          {/* Left: Mission + Vision stacked */}
          <div className="flex flex-col gap-5">
            {pillars.map((p, i) => (
              <div
                key={i}
                className="rounded-2xl p-7 flex-1 transition-all duration-300 cursor-default"
                style={{
                  backgroundColor: p.dark ? "#1B3A6B" : "#ffffff",
                  boxShadow: p.dark
                    ? "0 4px 24px rgba(27,58,107,0.22)"
                    : "0 4px 24px rgba(27,58,107,0.08)",
                  borderLeft: p.dark ? "4px solid #7A7A1E" : undefined,
                  borderTop: !p.dark ? "4px solid #7A7A1E" : undefined,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow = p.dark
                    ? "0 20px 60px rgba(27,58,107,0.35)"
                    : "0 20px 60px rgba(27,58,107,0.16)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow = p.dark
                    ? "0 4px 24px rgba(27,58,107,0.22)"
                    : "0 4px 24px rgba(27,58,107,0.08)";
                }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p
                      className="font-jakarta text-xs uppercase tracking-widest mb-1"
                      style={{ color: p.dark ? "rgba(245,246,242,0.45)" : "rgba(26,26,46,0.40)" }}
                    >
                      {p.label}
                    </p>
                    <h3 className="font-syne font-bold text-xl" style={{ color: p.dark ? "#F5F6F2" : "#1B3A6B" }}>
                      {p.heading.split(" ")[0]}{" "}
                      <span className="italic" style={{ color: "#7A7A1E" }}>{p.heading.split(" ")[1]}</span>
                    </h3>
                  </div>
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: p.dark ? "rgba(122,122,30,0.20)" : "rgba(27,58,107,0.08)" }}
                  >
                    {p.icon}
                  </div>
                </div>
                <p
                  className="font-jakarta text-sm leading-relaxed"
                  style={{ color: p.dark ? "rgba(245,246,242,0.72)" : "rgba(26,26,46,0.68)" }}
                >
                  {p.body}
                </p>
              </div>
            ))}
          </div>

          {/* Right: image card + stats */}
          <div className="flex flex-col gap-5">
            {/* Image */}
            <div
              className="relative rounded-2xl overflow-hidden group cursor-pointer flex-1"
              style={{ minHeight: "260px", boxShadow: "0 8px 40px rgba(27,58,107,0.18)" }}
            >
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80"
                alt="Global operations"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                style={{ minHeight: "260px" }}
              />
              <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(15,35,71,0.90) 0%, rgba(15,35,71,0.20) 55%, transparent 100%)" }} />
              <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full font-jakarta text-xs font-semibold" style={{ backgroundColor: "rgba(122,122,30,0.90)", color: "#F5F6F2" }}>
                Global Operations
              </div>
              <div className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: "rgba(245,246,242,0.90)" }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                  <path d="M7 17L17 7M17 7H7M17 7v10" stroke="#1B3A6B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <div className="rounded-xl p-4" style={{ backgroundColor: "rgba(27,58,107,0.80)", backdropFilter: "blur(10px)" }}>
                  <p className="font-jakarta font-semibold text-sm mb-2" style={{ color: "#F5F6F2" }}>
                    Streamlined back-office operations for global growth
                  </p>
                  <button
                    className="font-jakarta text-xs font-semibold px-4 py-1.5 rounded-full transition-all duration-200 hover:scale-105"
                    style={{ backgroundColor: "#7A7A1E", color: "#F5F6F2" }}
                    onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                  >
                    Get Started →
                  </button>
                </div>
              </div>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat, i) => (
                <div
                  key={i}
                  className="rounded-2xl p-4 text-center transition-all duration-300 cursor-default"
                  style={{ backgroundColor: "#EEF1F7", border: "1px solid rgba(27,58,107,0.08)" }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLDivElement;
                    el.style.backgroundColor = "#1B3A6B";
                    el.style.transform = "translateY(-3px)";
                    el.querySelectorAll("[data-val]").forEach((n) => ((n as HTMLElement).style.color = "#F5F6F2"));
                    el.querySelectorAll("[data-lbl]").forEach((n) => ((n as HTMLElement).style.color = "rgba(245,246,242,0.65)"));
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLDivElement;
                    el.style.backgroundColor = "#EEF1F7";
                    el.style.transform = "translateY(0)";
                    el.querySelectorAll("[data-val]").forEach((n) => ((n as HTMLElement).style.color = "#1B3A6B"));
                    el.querySelectorAll("[data-lbl]").forEach((n) => ((n as HTMLElement).style.color = "rgba(26,26,46,0.55)"));
                  }}
                >
                  <p data-val className="font-syne font-bold text-2xl mb-0.5 transition-colors duration-300" style={{ color: "#1B3A6B" }}>{stat.value}</p>
                  <p data-lbl className="font-jakarta text-xs transition-colors duration-300" style={{ color: "rgba(26,26,46,0.55)" }}>{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom navy feature strip */}
        <div
          ref={bottomRef}
          className={`mt-10 transition-all duration-700 delay-200 ${bottomVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div
            className="rounded-2xl px-8 py-6 flex flex-wrap items-center justify-between gap-6"
            style={{ backgroundColor: "#1B3A6B" }}
          >
            <p className="font-syne font-bold text-lg" style={{ color: "#F5F6F2" }}>
              Ready to scale your operations with Hyperion BPO?
            </p>
            <div className="flex flex-wrap gap-6">
              {["Reduce operational overhead", "Stay compliant globally", "Expert advice at your fingertips"].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "#7A7A1E" }}>
                    <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                      <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <span className="font-jakarta text-sm" style={{ color: "rgba(245,246,242,0.80)" }}>{item}</span>
                </div>
              ))}
            </div>
            <button
              className="font-jakarta text-sm font-semibold px-6 py-2.5 rounded-full transition-all duration-200 hover:scale-105 whitespace-nowrap"
              style={{ backgroundColor: "#7A7A1E", color: "#F5F6F2" }}
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              Get Started →
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}

