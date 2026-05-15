interface HeroProps {
  onScrollTo: (section: string) => void;
  onBookNow?: () => void;
}

export default function Hero({ onScrollTo, onBookNow }: HeroProps) {
  const socialLinks = ["Instagram", "Twitter", "Facebook"];

  return (
    <section id="hero" className="relative w-full overflow-hidden" style={{ minHeight: "100vh" }}>
      {/* Full-width background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1800&q=85"
          alt="Modern corporate building"
          className="w-full h-full object-cover"
        />
        {/* Dark gradient overlay - stronger on left/top for text legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(160deg, rgba(11,25,52,0.88) 0%, rgba(27,58,107,0.70) 40%, rgba(11,25,52,0.55) 100%)",
          }}
        />
      </div>

      {/* Left social rail */}
      <div className="hidden lg:flex absolute right-8 top-1/2 -translate-y-1/2 flex-col items-center gap-4 z-20">
        {socialLinks.map((s) => (
          <button
            key={s}
            className="font-jakarta text-xs font-medium tracking-widest transition-colors duration-200"
            style={{
              color: "rgba(245,246,242,0.55)",
              writingMode: "vertical-rl",
              textOrientation: "mixed",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#7A7A1E")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(245,246,242,0.55)")}
          >
            {s}
          </button>
        ))}
        <div className="w-px h-16 mt-2" style={{ backgroundColor: "rgba(245,246,242,0.20)" }} />
      </div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col justify-end" style={{ minHeight: "100vh", paddingBottom: "100px" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full">
          {/* Left side: small profile avatars + text */}
          <div className="mb-6 hidden lg:flex items-center gap-3">
            <div className="flex -space-x-2">
              {[
                "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&q=80",
                "https://images.unsplash.com/photo-1494790108755-2616b612b5bc?w=60&q=80",
                "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=60&q=80",
              ].map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt="client"
                  className="w-9 h-9 rounded-full object-cover border-2"
                  style={{ borderColor: "#F5F6F2" }}
                />
              ))}
            </div>
            <div>
              <p className="font-jakarta text-xs font-semibold" style={{ color: "#F5F6F2" }}>
                10 Satisfied Clients
              </p>
              <p className="font-jakarta text-xs" style={{ color: "rgba(245,246,242,0.55)" }}>
                We're committed to delivering a high-quality experience
              </p>
            </div>
          </div>

          {/* Eyebrow label */}
          <div className="mb-5">
            <span
              className="font-jakarta text-xs font-bold uppercase tracking-[0.25em] px-4 py-2 rounded-full"
              style={{
                backgroundColor: "rgba(122,122,30,0.20)",
                color: "#7A7A1E",
                border: "1px solid rgba(122,122,30,0.35)",
              }}
            >
              Fully Remote · Global BPO
            </span>
          </div>

          {/* Headline */}
          <h1
            className="font-syne font-bold leading-tight mb-6 max-w-4xl"
            style={{
              fontSize: "clamp(36px, 5.5vw, 72px)",
              color: "#F5F6F2",
              lineHeight: 1.08,
            }}
          >
            Your Remote{" "}
            <span style={{ color: "#7A7A1E" }}>BPO Partner</span>
            {" — "}Scalable Back‑Office
            <br />
            Solutions for{" "}
            <span className="italic" style={{ color: "#7A7A1E" }}>Global Business</span>
          </h1>

          {/* Subheading + CTA */}
          <div className="flex flex-col lg:flex-row lg:items-end gap-8">
            <div className="max-w-md">
              <p
                className="font-jakarta text-base leading-relaxed mb-6"
                style={{ color: "rgba(245,246,242,0.72)" }}
              >
                Search trusted BPO partners for top-notch operational excellence
                and find the best solutions near you to succeed.
              </p>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <button
                  onClick={() => onBookNow ? onBookNow() : onScrollTo("contact")}
                  className="font-jakarta font-semibold text-base px-8 py-4 rounded-full flex items-center gap-3 transition-all duration-200 hover:scale-105 active:scale-95"
                  style={{ backgroundColor: "#7A7A1E", color: "#F5F6F2" }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#5e5e18")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#7A7A1E")}
                >
                  Get Started
                  <span
                    className="w-8 h-8 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: "rgba(245,246,242,0.20)" }}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                      <path d="M5 12h14M12 5l7 7-7 7" stroke="#F5F6F2" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                </button>
                <button
                  onClick={() => onScrollTo("about")}
                  className="font-jakarta font-semibold text-base px-8 py-4 rounded-full flex items-center gap-3 transition-all duration-200 hover:scale-105 active:scale-95"
                  style={{
                    backgroundColor: "transparent",
                    color: "#F5F6F2",
                    border: "1.5px solid rgba(245,246,242,0.45)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.borderColor = "#F5F6F2";
                    (e.currentTarget as HTMLButtonElement).style.backgroundColor = "rgba(245,246,242,0.08)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(245,246,242,0.45)";
                    (e.currentTarget as HTMLButtonElement).style.backgroundColor = "transparent";
                  }}
                >
                  Learn More
                </button>
              </div>
            </div>

            {/* Stats bottom right */}
            <div className="lg:ml-auto flex items-center gap-8">
              {[
                { value: "98%", label: "Client Retention" },
                { value: "2+", label: "Years Experience" },
                { value: "10", label: "Satisfied Clients" },
              ].map((stat, i) => (
                <div key={stat.label} className="text-center">
                  {i > 0 && (
                    <div className="hidden lg:block absolute" />
                  )}
                  <div className="font-syne font-extrabold text-2xl lg:text-3xl" style={{ color: "#F5F6F2" }}>
                    {stat.value}
                  </div>
                  <div className="font-jakarta text-xs mt-0.5" style={{ color: "rgba(245,246,242,0.50)" }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom scroll hint */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer z-20"
        onClick={() => onScrollTo("about")}
      >
        <div
          className="w-6 h-10 rounded-full border flex items-start justify-center pt-1.5"
          style={{ borderColor: "rgba(245,246,242,0.25)" }}
        >
          <div className="w-1.5 h-2.5 rounded-full animate-bounce" style={{ backgroundColor: "#7A7A1E" }} />
        </div>
      </div>
    </section>
  );
}
