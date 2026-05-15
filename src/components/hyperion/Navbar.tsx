import { useState, useEffect } from "react";

interface NavbarProps {
  onScrollTo: (section: string) => void;
  onBookNow?: () => void;
}

export default function Navbar({ onScrollTo, onBookNow }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ["about", "vision", "services", "contact"];
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { rootMargin: "-40% 0px -55% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const navLinks = [
    { label: "About Us", id: "about" },
    { label: "Services", id: "services" },
    { label: "Facilities", id: "why-us" },
    { label: "Membership", id: "vision" },
  ];

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: scrolled ? "rgba(255,255,255,0.97)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(27,58,107,0.08)" : "none",
        boxShadow: scrolled ? "0 2px 20px rgba(27,58,107,0.08)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-16 lg:h-18">

          {/* Left nav links — pill group */}
          <div
            className="hidden lg:flex items-center gap-1 rounded-full px-2 py-1"
            style={{
              backgroundColor: scrolled ? "rgba(27,58,107,0.06)" : "rgba(245,246,242,0.12)",
              backdropFilter: !scrolled ? "blur(8px)" : "none",
            }}
          >
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => onScrollTo(link.id)}
                className="font-jakarta text-sm font-medium px-4 py-2 rounded-full transition-all duration-200"
                style={{
                  color: activeSection === link.id
                    ? "#7A7A1E"
                    : scrolled ? "#1B3A6B" : "rgba(245,246,242,0.90)",
                  backgroundColor: activeSection === link.id
                    ? scrolled ? "rgba(122,122,30,0.10)" : "rgba(122,122,30,0.20)"
                    : "transparent",
                }}
                onMouseEnter={(e) => {
                  if (activeSection !== link.id) {
                    (e.currentTarget as HTMLButtonElement).style.backgroundColor = scrolled
                      ? "rgba(27,58,107,0.06)"
                      : "rgba(245,246,242,0.12)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (activeSection !== link.id) {
                    (e.currentTarget as HTMLButtonElement).style.backgroundColor = "transparent";
                  }
                }}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Center Logo */}
          <div
            className="flex items-center cursor-pointer absolute left-1/2 -translate-x-1/2"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <img
              src="/hyperion-logo.png"
              alt="Hyperion"
              className="h-10 w-auto"
              style={{ filter: scrolled ? "none" : "brightness(0) invert(1)" }}
            />
          </div>

          {/* Right: Search icon + Book Now */}
          <div className="hidden lg:flex items-center gap-3 ml-auto">
            <button
              onClick={() => onBookNow ? onBookNow() : onScrollTo("contact")}
              className="font-jakarta font-semibold text-sm px-5 py-2.5 rounded-full flex items-center gap-2 transition-all duration-200 hover:scale-105"
              style={{ backgroundColor: "#7A7A1E", color: "#F5F6F2" }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#5e5e18")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#7A7A1E")}
            >
              Book Now
              <span
                className="w-6 h-6 rounded-full flex items-center justify-center"
                style={{ backgroundColor: "rgba(245,246,242,0.20)" }}
              >
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12h14M12 5l7 7-7 7" stroke="#F5F6F2" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
            </button>


          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden flex flex-col gap-1.5 p-2 ml-auto"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <span className={`block w-6 h-0.5 transition-all duration-200 ${mobileOpen ? "rotate-45 translate-y-2" : ""}`} style={{ backgroundColor: scrolled ? "#1B3A6B" : "#F5F6F2" }} />
            <span className={`block w-6 h-0.5 transition-all duration-200 ${mobileOpen ? "opacity-0" : ""}`} style={{ backgroundColor: scrolled ? "#1B3A6B" : "#F5F6F2" }} />
            <span className={`block w-6 h-0.5 transition-all duration-200 ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`} style={{ backgroundColor: scrolled ? "#1B3A6B" : "#F5F6F2" }} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden py-4 px-6" style={{ backgroundColor: "rgba(15,35,71,0.97)" }}>
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => { onScrollTo(link.id); setMobileOpen(false); }}
              className="block w-full text-left py-3 font-jakarta text-base border-b"
              style={{ color: "rgba(245,246,242,0.80)", borderColor: "rgba(245,246,242,0.06)" }}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => { onBookNow ? onBookNow() : onScrollTo("contact"); setMobileOpen(false); }}
            className="mt-4 w-full font-jakarta font-semibold text-sm px-5 py-3 rounded-full"
            style={{ backgroundColor: "#7A7A1E", color: "#F5F6F2" }}
          >
            Book Now →
          </button>
        </div>
      )}
    </nav>
  );
}
