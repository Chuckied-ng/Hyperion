import { useState } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const institutions = [
  { name: "V8 Capital", desc: "Private equity & venture capital firm" },
  { name: "Intel Capital Africa", desc: "Technology investment division" },
  { name: "Standard Chartered", desc: "Global financial services bank" },
  { name: "HSBC", desc: "Multinational universal bank" },
  { name: "Booz & Company", desc: "Global management consulting" },
];

export default function Founder() {
  const { ref, isVisible } = useScrollAnimation();
  const [hoveredPill, setHoveredPill] = useState<string | null>(null);

  return (
    <section
      id="founder"
      className="py-20 lg:py-28 relative overflow-hidden"
      style={{ backgroundColor: "#F5F6F2" }}
    >
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-6 lg:px-8 relative transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        {/* Section label */}
        <div className="text-center mb-14">
          <h2
            className="font-syne font-bold mb-3"
            style={{ fontSize: "clamp(24px, 3.5vw, 42px)", color: "#1B3A6B" }}
          >
            The{" "}
            <span className="italic" style={{ color: "#7A7A1E" }}>Leadership</span>
            {" "}Behind Hyperion BPO
          </h2>
          <div className="w-16 h-1 mx-auto rounded-full" style={{ backgroundColor: "#7A7A1E" }} />
        </div>

        {/* CEO Card + Image layout */}
        <div className="relative max-w-5xl mx-auto">
          {/* Background navy bar */}
          <div
            className="absolute top-0 left-0 right-0 h-40 rounded-t-3xl z-0"
            style={{ backgroundColor: "#1B3A6B" }}
          />

          <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl" style={{ boxShadow: "0 20px 60px rgba(27,58,107,0.25)" }}>
            <div className="grid lg:grid-cols-2">
              {/* Left: Quote */}
              <div
                className="p-10 lg:p-12 flex flex-col justify-between"
                style={{ backgroundColor: "#1B3A6B" }}
              >
                {/* CEO title + name */}
                <div className="mb-8">
                  <p className="font-jakarta text-xs uppercase tracking-widest mb-1" style={{ color: "rgba(245,246,242,0.50)" }}>
                    CEO
                  </p>
                  <h3 className="font-syne font-bold text-2xl mb-2" style={{ color: "#F5F6F2" }}>
                    Marcus T. Okafor
                  </h3>
                  <div className="w-8 h-0.5" style={{ backgroundColor: "#7A7A1E" }} />
                </div>

                {/* Quotation marks */}
                <div className="mb-4">
                  <svg width="50" height="38" viewBox="0 0 50 38" fill="none">
                    <path d="M0 38V20.5C0 9.2 6.3 2.8 19 0l2 4C14.3 5.8 11 10.2 10 17H20V38H0ZM30 38V20.5C30 9.2 36.3 2.8 49 0l2 4C44.3 5.8 41 10.2 40 17H50V38H30Z" fill="#7A7A1E" opacity="0.8"/>
                  </svg>
                </div>

                {/* Quote */}
                <div className="border-l-2 pl-5 mb-8" style={{ borderColor: "rgba(245,246,242,0.20)" }}>
                  <p className="font-jakarta text-base italic leading-relaxed" style={{ color: "rgba(245,246,242,0.85)" }}>
                    The team at Hyperion BPO is incredibly knowledgeable and proactive. Their guidance on
                    operational processes and compliance has given us peace of mind, knowing that our
                    business is in safe hands. Their expertise is truly invaluable.
                  </p>
                </div>

                {/* Dot grid decoration */}
                <div className="grid grid-cols-8 gap-1.5 opacity-20">
                  {Array.from({ length: 40 }).map((_, i) => (
                    <div key={i} className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: "#F5F6F2" }} />
                  ))}
                </div>

                {/* Institution pills */}
                <div className="flex flex-wrap gap-2 mt-8">
                  {institutions.map((inst) => (
                    <div key={inst.name} className="relative">
                      <div
                        onMouseEnter={() => setHoveredPill(inst.name)}
                        onMouseLeave={() => setHoveredPill(null)}
                        className="cursor-default px-3 py-1.5 rounded-full text-xs font-jakarta font-semibold transition-all duration-200"
                        style={{
                          backgroundColor: hoveredPill === inst.name ? "#7A7A1E" : "rgba(245,246,242,0.12)",
                          color: "#F5F6F2",
                          border: "1px solid rgba(245,246,242,0.18)",
                        }}
                      >
                        {inst.name}
                      </div>
                      {hoveredPill === inst.name && (
                        <div
                          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 rounded-lg text-xs font-jakarta font-medium whitespace-nowrap z-10"
                          style={{ backgroundColor: "#1A1A2E", color: "#F5F6F2", boxShadow: "0 4px 16px rgba(0,0,0,0.20)" }}
                        >
                          {inst.desc}
                          <div className="absolute top-full left-1/2 -translate-x-1/2 w-2 h-2 rotate-45" style={{ backgroundColor: "#1A1A2E", marginTop: "-4px" }} />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Image */}
              <div className="relative min-h-[400px]">
                <img
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80"
                  alt="Hyperion BPO Team"
                  className="w-full h-full object-cover"
                  style={{ minHeight: "400px" }}
                />
                {/* Stats badge */}
                <div
                  className="absolute bottom-6 right-6 rounded-2xl p-5 text-center shadow-xl"
                  style={{ backgroundColor: "rgba(245,246,242,0.95)", backdropFilter: "blur(12px)" }}
                >
                  <div className="font-syne font-extrabold text-3xl" style={{ color: "#1B3A6B" }}>500+</div>
                  <div className="font-jakarta text-sm font-medium mt-1" style={{ color: "rgba(26,26,46,0.65)" }}>Trusted<br/>Customers</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
