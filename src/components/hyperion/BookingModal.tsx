import { useState, useEffect } from "react";

type FormState = "idle" | "loading" | "success" | "error";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const [formState, setFormState] = useState<FormState>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({ name: "", email: "", phone: "", company: "", message: "" });

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      // Reset form when closed
      setTimeout(() => {
        setFormState("idle");
        setErrors({});
        setForm({ name: "", email: "", phone: "", company: "", message: "" });
      }, 300);
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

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

    // Build mailto link and open it
    const subject = encodeURIComponent(`BPO Inquiry from ${form.name}${form.company ? ` – ${form.company}` : ""}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone || "N/A"}\nCompany: ${form.company || "N/A"}\n\nMessage:\n${form.message}`
    );
    window.open(`mailto:sales@hyperionbpo.com?subject=${subject}&body=${body}`);

    setTimeout(() => {
      setFormState("success");
      setForm({ name: "", email: "", phone: "", company: "", message: "" });
    }, 1000);
  };

  const inputStyle = (field: string) => ({
    backgroundColor: "#F5F6F2",
    border: `1.5px solid ${errors[field] ? "#ef4444" : "rgba(27,58,107,0.18)"}`,
    borderRadius: "10px",
    color: "#1A1A2E",
    outline: "none",
    width: "100%",
    padding: "12px 14px",
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    fontSize: "15px",
    transition: "border-color 0.2s",
  });

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center px-4"
      style={{ backgroundColor: "rgba(15,35,71,0.75)", backdropFilter: "blur(6px)" }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      {/* Modal Card */}
      <div
        className="relative w-full max-w-xl rounded-2xl overflow-hidden"
        style={{
          backgroundColor: "#1B3A6B",
          boxShadow: "0 32px 80px rgba(15,35,71,0.55)",
          maxHeight: "90vh",
          overflowY: "auto",
          animation: "modalIn 0.28s cubic-bezier(0.34,1.56,0.64,1)",
        }}
      >
        {/* Dot grid decoration */}
        <div className="absolute top-4 right-4 grid grid-cols-6 gap-1 opacity-10 pointer-events-none">
          {Array.from({ length: 24 }).map((_, i) => (
            <div key={i} className="w-1.5 h-1.5 rounded-full bg-white" />
          ))}
        </div>

        {/* Diagonal stripe watermark */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.04] overflow-hidden"
          aria-hidden
          style={{
            backgroundImage: "repeating-linear-gradient(45deg, #F5F6F2 0px, #F5F6F2 2px, transparent 2px, transparent 18px)",
          }}
        />

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200"
          style={{ backgroundColor: "rgba(245,246,242,0.12)", color: "#F5F6F2" }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "rgba(245,246,242,0.22)")}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "rgba(245,246,242,0.12)")}
          aria-label="Close modal"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path d="M18 6 6 18M6 6l12 12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/>
          </svg>
        </button>

        <div className="p-8 lg:p-10">
          {/* Header */}
          <div className="inline-flex items-center gap-2 mb-5">
            <span
              className="font-jakarta text-xs font-semibold uppercase tracking-widest px-3 py-1.5 rounded-full"
              style={{ backgroundColor: "rgba(122,122,30,0.18)", color: "#B8B828" }}
            >
              Book Now
            </span>
            <div className="w-6 h-px" style={{ backgroundColor: "rgba(122,122,30,0.45)" }} />
          </div>

          <h2 className="font-syne font-bold text-2xl mb-1" style={{ color: "#F5F6F2" }}>
            Let's{" "}
            <span className="italic" style={{ color: "#7A7A1E" }}>Work Together</span>
          </h2>
          <p className="font-jakarta text-sm mb-7" style={{ color: "rgba(245,246,242,0.60)" }}>
            Fill in your details and we'll reach out within 24 hours.
          </p>

          {/* Contact links */}
          <div className="flex flex-wrap gap-4 mb-7">
            <a
              href="mailto:sales@hyperionbpo.com"
              className="flex items-center gap-2 transition-opacity hover:opacity-80"
            >
              <div className="w-7 h-7 rounded-full border border-white/30 flex items-center justify-center">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="white" strokeWidth="1.8"/>
                  <path d="M22 6l-10 7L2 6" stroke="white" strokeWidth="1.8"/>
                </svg>
              </div>
              <span className="font-jakarta text-xs" style={{ color: "rgba(245,246,242,0.80)" }}>
                sales@hyperionbpo.com
              </span>
            </a>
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
                Email Client Opened!
              </h3>
              <p className="font-jakarta text-sm mb-6" style={{ color: "rgba(245,246,242,0.65)" }}>
                Your pre-filled email is ready to send to{" "}
                <span style={{ color: "#7A7A1E" }}>sales@hyperionbpo.com</span>.
                We'll get back to you within 24 hours.
              </p>
              <div className="flex gap-3 justify-center">
                <button
                  onClick={() => setFormState("idle")}
                  className="font-jakarta text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
                  style={{ color: "#7A7A1E", border: "1.5px solid #7A7A1E", backgroundColor: "transparent" }}
                >
                  Send another
                </button>
                <button
                  onClick={onClose}
                  className="font-jakarta text-sm font-semibold px-5 py-2.5 rounded-lg transition-all duration-200"
                  style={{ backgroundColor: "#7A7A1E", color: "#F5F6F2" }}
                >
                  Close
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Name + Email */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your Name *"
                    style={inputStyle("name")}
                    onFocus={(e) => { if (!errors.name) e.target.style.borderColor = "#7A7A1E"; }}
                    onBlur={(e) => { if (!errors.name) e.target.style.borderColor = "rgba(27,58,107,0.18)"; }}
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
                    placeholder="Your Email *"
                    style={inputStyle("email")}
                    onFocus={(e) => { if (!errors.email) e.target.style.borderColor = "#7A7A1E"; }}
                    onBlur={(e) => { if (!errors.email) e.target.style.borderColor = "rgba(27,58,107,0.18)"; }}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs font-jakarta" style={{ color: "#ef4444" }}>{errors.email}</p>
                  )}
                </div>
              </div>

              {/* Phone + Company */}
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="Phone Number"
                  style={inputStyle("phone")}
                  onFocus={(e) => (e.target.style.borderColor = "#7A7A1E")}
                  onBlur={(e) => (e.target.style.borderColor = "rgba(27,58,107,0.18)")}
                />
                <input
                  type="text"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  placeholder="Company Name"
                  style={inputStyle("company")}
                  onFocus={(e) => (e.target.style.borderColor = "#7A7A1E")}
                  onBlur={(e) => (e.target.style.borderColor = "rgba(27,58,107,0.18)")}
                />
              </div>

              {/* Message */}
              <div>
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us about your BPO needs *"
                  style={{ ...inputStyle("message"), resize: "vertical" }}
                  onFocus={(e) => { if (!errors.message) e.target.style.borderColor = "#7A7A1E"; }}
                  onBlur={(e) => { if (!errors.message) e.target.style.borderColor = "rgba(27,58,107,0.18)"; }}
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
                  backgroundColor: formState === "loading" ? "rgba(122,122,30,0.50)" : "#7A7A1E",
                  color: "#F5F6F2",
                  cursor: formState === "loading" ? "not-allowed" : "pointer",
                }}
                onMouseEnter={(e) => {
                  if (formState !== "loading")
                    (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#5e5e18";
                }}
                onMouseLeave={(e) => {
                  if (formState !== "loading")
                    (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#7A7A1E";
                }}
              >
                {formState === "loading" ? (
                  <>
                    <svg className="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="rgba(245,246,242,0.3)" strokeWidth="3" />
                      <path d="M12 2a10 10 0 0 1 10 10" stroke="#F5F6F2" strokeWidth="3" strokeLinecap="round" />
                    </svg>
                    Opening email client...
                  </>
                ) : (
                  <>
                    Send via Email
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="currentColor" strokeWidth="2"/>
                      <path d="M22 6l-10 7L2 6" stroke="currentColor" strokeWidth="2"/>
                    </svg>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>

      <style>{`
        @keyframes modalIn {
          from { opacity: 0; transform: scale(0.92) translateY(20px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </div>
  );
}
