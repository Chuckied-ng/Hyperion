interface FooterProps {
  onScrollTo: (section: string) => void;
}

export default function Footer({ onScrollTo }: FooterProps) {
  const serviceLinks = [
    { label: "Data Management & Analytics", id: "services" },
    { label: "Financial Operations Support", id: "services" },
    { label: "Human Resources Management", id: "services" },
    { label: "Process Optimization", id: "services" },
    { label: "Workforce Planning & Strategy", id: "services" },
  ];

  const navLinks = [
    { label: "About", id: "about" },
    { label: "Vision", id: "vision" },
    { label: "Services", id: "services" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <footer style={{ backgroundColor: "#0F2347", position: "relative", overflow: "hidden" }}>
      <div className="flex justify-center py-6 px-6">
        <div
          className="flex items-center gap-3 rounded-full px-4 py-2.5 shadow-lg"
          style={{ backgroundColor: "#F5F6F2" }}
        >
          <input
            type="email"
            placeholder="Subscribe Newsletter"
            className="font-jakarta text-sm outline-none bg-transparent w-44"
            style={{ color: "#1A1A2E" }}
          />
          <button
            className="font-jakarta font-semibold text-sm px-5 py-2 rounded-full transition-all duration-200 hover:scale-105"
            style={{ backgroundColor: "#1B3A6B", color: "#F5F6F2" }}
          >
            Subscribe
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16">
          <div>
            <div
              className="cursor-pointer flex items-center mb-4"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <img
                src="/hyperion-logo.png"
                alt="Hyperion"
                className="h-10 w-auto"
                style={{ filter: "brightness(0) invert(1)" }}
              />
            </div>
            <p className="font-jakarta text-sm leading-relaxed mb-6" style={{ color: "rgba(245,246,242,0.55)" }}>
              Unlock the full potential of your business with our tailored BPO solutions. From
              streamlined back-office operations to financial management and HR support, we
              provide expert guidance to help you achieve lasting success.
            </p>
            <div className="flex items-center gap-3">
              {[
                { label: "Facebook", path: "M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" },
                { label: "Twitter", path: "M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" },
                { label: "Instagram", path: "M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z M17.5 6.5h.01 M7.5 2h9A5.5 5.5 0 0122 7.5v9a5.5 5.5 0 01-5.5 5.5h-9A5.5 5.5 0 012 16.5v-9A5.5 5.5 0 017.5 2z" },
                { label: "LinkedIn", path: "M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z M2 9h4v12H2z M4 6a2 2 0 100-4 2 2 0 000 4z" },
              ].map((social) => (
                <div
                  key={social.label}
                  className="w-9 h-9 rounded-full border flex items-center justify-center cursor-pointer transition-all duration-200 hover:scale-110"
                  style={{ borderColor: "rgba(245,246,242,0.20)", backgroundColor: "rgba(245,246,242,0.06)" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.backgroundColor = "#7A7A1E";
                    (e.currentTarget as HTMLDivElement).style.borderColor = "#7A7A1E";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.backgroundColor = "rgba(245,246,242,0.06)";
                    (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(245,246,242,0.20)";
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d={social.path} />
                  </svg>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-syne font-bold text-base mb-5" style={{ color: "#F5F6F2" }}>Services Quick Links</h4>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => onScrollTo(link.id)}
                    className="font-jakarta text-sm transition-colors duration-200 flex items-center gap-2"
                    style={{ color: "rgba(245,246,242,0.60)" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#7A7A1E")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(245,246,242,0.60)")}
                  >
                    <span>•</span>{link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-syne font-bold text-base mb-5" style={{ color: "#F5F6F2" }}>Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="mt-0.5 flex-shrink-0">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="rgba(245,246,242,0.55)" strokeWidth="1.8"/>
                  <path d="M22 6l-10 7L2 6" stroke="rgba(245,246,242,0.55)" strokeWidth="1.8"/>
                </svg>
                <span className="font-jakarta text-sm" style={{ color: "rgba(245,246,242,0.60)" }}>sales@hyperionbpo.com</span>
              </li>
              <li className="flex items-start gap-3">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="mt-0.5 flex-shrink-0">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8 19.79 19.79 0 01.01 2.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" stroke="rgba(245,246,242,0.55)" strokeWidth="1.8"/>
                </svg>
                <span className="font-jakarta text-sm" style={{ color: "rgba(245,246,242,0.60)" }}>+1 800 HYPERION</span>
              </li>
              <li className="flex items-start gap-3">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="mt-0.5 flex-shrink-0">
                  <circle cx="12" cy="12" r="10" stroke="rgba(245,246,242,0.55)" strokeWidth="1.8"/>
                  <path d="M12 6v6l4 2" stroke="rgba(245,246,242,0.55)" strokeWidth="1.8" strokeLinecap="round"/>
                </svg>
                <span className="font-jakarta text-sm" style={{ color: "rgba(245,246,242,0.60)" }}>Mon – Sat: 8.00am – 18.00pm</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div
        className="border-t px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 max-w-7xl mx-auto"
        style={{ borderColor: "rgba(245,246,242,0.10)" }}
      >
        <p className="font-jakarta text-xs" style={{ color: "rgba(245,246,242,0.35)" }}>
          Copyright © {new Date().getFullYear()} All Rights Reserved By Hyperion BPO Solutions
        </p>
        <div className="flex items-center gap-5">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => onScrollTo(link.id)}
              className="font-jakarta text-xs transition-colors duration-200"
              style={{ color: "rgba(245,246,242,0.45)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#7A7A1E")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(245,246,242,0.45)")}
            >
              {link.label}
            </button>
          ))}
        </div>
      </div>

      <div className="relative overflow-hidden" style={{ marginTop: "-20px" }}>
        <div className="flex items-end justify-between px-4 lg:px-8 overflow-hidden" style={{ lineHeight: 0.85 }}>
          <h2
            className="font-syne font-black select-none leading-none"
            style={{ fontSize: "clamp(60px, 12vw, 160px)", color: "rgba(245,246,242,0.06)", letterSpacing: "-0.02em", whiteSpace: "nowrap" }}
          >
            HYPERION
          </h2>
          <h2
            className="font-syne font-black select-none leading-none"
            style={{ fontSize: "clamp(60px, 12vw, 160px)", color: "rgba(122,122,30,0.09)", letterSpacing: "-0.02em", whiteSpace: "nowrap" }}
          >
            BPO
          </h2>
        </div>
      </div>
    </footer>
  );
}
