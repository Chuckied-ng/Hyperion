import { useState } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

type FormState = "idle" | "loading" | "success" | "error";

const statsItems = [
  {
    icon: (
      <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
      </svg>
    ),
    value: "2+",
    label: "Years Proven Track Record",
  },
  {
    icon: (
      <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    value: "10+",
    label: "Satisfied Clients",
  },
  {
    icon: (
      <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2 20h20M6 20V10M10 20V4M14 20V14M18 20V8" />
      </svg>
    ),
    value: "7+",
    label: "Projects We Have Completed",
  },
  {
    icon: (
      <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    value: "3+",
    label: "Industry Awards",
  },
];

export default function Contact() {
  const { ref } = useScrollAnimation();
  const [formState, setFormState] = useState<FormState>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "Enter a valid email";
    if (!form.message.trim()) newErrors.message = "Message is required";
    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setErrors({});
    setFormState("loading");
    setTimeout(() => {
      setFormState("success");
      setForm({ name: "", email: "", phone: "", message: "" });
    }, 1800);
  };

  const inputStyle = (field: string) => ({
    backgroundColor: "#F5F6F2",
    border: `1.5px solid ${errors[field] ? "#ef4444" : "rgba(245,246,242,0.25)"}`,
    borderRadius: "10px",
    color: "#1A1A2E",
    outline: "none",
    width: "100%",
    padding: "12px 14px",
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    fontSize: "15px",
    transition: "border-color 0.2s",
  });

  return (
    <section
      id="contact"
      className="py-20 lg:py-28 relative overflow-hidden"
      style={{ backgroundColor: "#EEF1F7" }}
    >
      {/* Decorative accent square */}
      <div
        className="absolute top-8 right-8 w-14 h-14 rounded-xl opacity-70"
        style={{ backgroundColor: "#7A7A1E" }}
      />
      {/* Dot grid decoration */}
      <div className="absolute top-12 right-24 grid grid-cols-8 gap-1.5 opacity-10 pointer-events-none">
        {Array.from({ length: 48 }).map((_, i) => (
          <div key={i} className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: "#1B3A6B" }} />
        ))}
      </div>

      <div
        ref={ref}
        className="max-w-7xl mx-auto px-6 lg:px-8"
      >
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Stats */}
          <div>
            {/* Decorative pill background */}
            <div
              className="inline-block rounded-3xl px-6 py-4 mb-8 w-full"
              style={{ backgroundColor: "rgba(27,58,107,0.07)" }}
            >
              <p
                className="font-jakarta text-sm text-center leading-relaxed"
                style={{ color: "rgba(26,26,46,0.70)" }}
              >
                Outsource data management, financial operations, and HR support with expert support that scales with your team.
              </p>
            </div>

            {/* Section header */}
            <p className="font-jakarta text-sm font-semibold italic mb-2" style={{ color: "#7A7A1E" }}>
              Our Services Work!
            </p>
            <h2
              className="font-syne font-bold mb-3"
              style={{ fontSize: "clamp(24px, 3.5vw, 36px)", color: "#1B3A6B" }}
            >
              Helped{" "}
              <span className="italic" style={{ color: "#7A7A1E" }}>12+ Businesses</span>{" "}
              to Grow
            </h2>
            <div className="w-14 h-1 rounded-full mb-6" style={{ backgroundColor: "#1B3A6B" }} />
            <p
              className="font-jakarta text-sm mb-10 leading-relaxed"
              style={{ color: "rgba(26,26,46,0.60)" }}
            >
              Professional and Reliable BPO Support!
            </p>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4 mb-10">
              {statsItems.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl p-5 flex items-center gap-4 transition-all duration-300"
                  style={{
                    backgroundColor: "#ffffff",
                    boxShadow: "0 4px 16px rgba(27,58,107,0.08)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.transform = "translateY(-3px)";
                    (e.currentTarget as HTMLDivElement).style.boxShadow = "0 12px 32px rgba(27,58,107,0.14)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
                    (e.currentTarget as HTMLDivElement).style.boxShadow = "0 4px 16px rgba(27,58,107,0.08)";
                  }}
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: "#1B3A6B" }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <span className="font-syne font-extrabold text-lg block" style={{ color: "#1B3A6B" }}>
                      {item.value}
                    </span>
                    <span className="font-jakarta text-xs leading-tight block" style={{ color: "rgba(26,26,46,0.55)" }}>
                      {item.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <button
              className="font-jakarta font-semibold text-sm px-8 py-3.5 rounded-full flex items-center gap-2 transition-all duration-200 hover:scale-105"
              style={{ backgroundColor: "#1B3A6B", color: "#F5F6F2" }}
              onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })}
            >
              Get services to grow
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14M12 5l7 7-7 7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>

          {/* Right: Form */}
          <div
            className="rounded-2xl p-8 lg:p-10 relative overflow-hidden"
            style={{
              backgroundColor: "#1B3A6B",
              boxShadow: "0 20px 60px rgba(27,58,107,0.25)",
            }}
          >
            {/* Dot grid */}
            <div className="absolute top-4 right-4 grid grid-cols-6 gap-1 opacity-10 pointer-events-none">
              {Array.from({ length: 24 }).map((_, i) => (
                <div key={i} className="w-1.5 h-1.5 rounded-full bg-white" />
              ))}
            </div>

            {/* Section label */}
            <div className="inline-flex items-center gap-2 mb-4">
              <span
                className="font-jakarta text-xs font-semibold uppercase tracking-widest px-3 py-1.5 rounded-full"
                style={{ backgroundColor: "rgba(122,122,30,0.18)", color: "#B8B828" }}
              >
                Contact Us
              </span>
              <div className="w-6 h-px" style={{ backgroundColor: "rgba(122,122,30,0.45)" }} />
            </div>

            <h3
              className="font-syne font-bold text-2xl mb-2"
              style={{ color: "#F5F6F2" }}
            >
              Collaborate{" "}
              <span className="italic" style={{ color: "#7A7A1E" }}>With Us</span>
            </h3>

            {/* Contact info */}
            <div className="flex flex-wrap gap-4 mb-8 mt-3">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full border border-white/30 flex items-center justify-center">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8 19.79 19.79 0 01.01 2.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" stroke="white" strokeWidth="1.8"/>
                  </svg>
                </div>
                <span className="font-jakarta text-xs" style={{ color: "rgba(245,246,242,0.80)" }}>
                  +1 800 HYPERION
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full border border-white/30 flex items-center justify-center">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="white" strokeWidth="1.8"/>
                    <path d="M22 6l-10 7L2 6" stroke="white" strokeWidth="1.8"/>
                  </svg>
                </div>
                <span className="font-jakarta text-xs" style={{ color: "rgba(245,246,242,0.80)" }}>
                  sales@hyperionbpo.com
                </span>
              </div>
            </div>

            {formState === "success" ? (
              <div className="text-center py-10">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ backgroundColor: "rgba(122,122,30,0.20)" }}
                >
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                    <path d="M5 13l4 4L19 7" stroke="#7A7A1E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="font-syne font-bold text-xl mb-2" style={{ color: "#F5F6F2" }}>
                  Message Sent!
                </h3>
                <p className="font-jakarta text-sm mb-4" style={{ color: "rgba(245,246,242,0.65)" }}>
                  Thanks for reaching out. We'll get back to you within 24 hours.
                </p>
                <button
                  onClick={() => setFormState("idle")}
                  className="font-jakarta text-sm font-semibold px-6 py-2 rounded-lg transition-colors"
                  style={{ color: "#7A7A1E", border: "1.5px solid #7A7A1E", backgroundColor: "transparent" }}
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {/* Name + Email row */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your Name"
                      style={inputStyle("name")}
                      onFocus={(e) => { if (!errors.name) e.target.style.borderColor = "#7A7A1E"; }}
                      onBlur={(e) => { if (!errors.name) e.target.style.borderColor = "rgba(245,246,242,0.25)"; }}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs font-jakarta" style={{ color: "#ef4444" }}>{errors.name}</p>
                    )}
                  </div>
                  <div>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="Your Email"
                      style={inputStyle("email")}
                      onFocus={(e) => { if (!errors.email) e.target.style.borderColor = "#7A7A1E"; }}
                      onBlur={(e) => { if (!errors.email) e.target.style.borderColor = "rgba(245,246,242,0.25)"; }}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs font-jakarta" style={{ color: "#ef4444" }}>{errors.email}</p>
                    )}
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="Phone No"
                    style={inputStyle("phone")}
                    onFocus={(e) => (e.target.style.borderColor = "#7A7A1E")}
                    onBlur={(e) => (e.target.style.borderColor = "rgba(245,246,242,0.25)")}
                  />
                </div>

                {/* Message */}
                <div>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Message"
                    style={{ ...inputStyle("message"), resize: "vertical" }}
                    onFocus={(e) => { if (!errors.message) e.target.style.borderColor = "#7A7A1E"; }}
                    onBlur={(e) => { if (!errors.message) e.target.style.borderColor = "rgba(245,246,242,0.25)"; }}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs font-jakarta" style={{ color: "#ef4444" }}>{errors.message}</p>
                  )}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={formState === "loading"}
                  className="w-full font-jakarta font-semibold text-base py-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-3"
                  style={{
                    backgroundColor: formState === "loading" ? "rgba(245,246,242,0.50)" : "#F5F6F2",
                    color: "#1B3A6B",
                    cursor: formState === "loading" ? "not-allowed" : "pointer",
                  }}
                  onMouseEnter={(e) => {
                    if (formState !== "loading")
                      (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#e0e1dc";
                  }}
                  onMouseLeave={(e) => {
                    if (formState !== "loading")
                      (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#F5F6F2";
                  }}
                >
                  {formState === "loading" ? (
                    <>
                      <svg className="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="10" stroke="rgba(26,26,46,0.3)" strokeWidth="3" />
                        <path d="M12 2a10 10 0 0 1 10 10" stroke="#1B3A6B" strokeWidth="3" strokeLinecap="round" />
                      </svg>
                      Sending...
                    </>
                  ) : (
                    "Submit request"
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
