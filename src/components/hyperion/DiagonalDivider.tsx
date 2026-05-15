import { useScrollAnimation } from "@/hooks/useScrollAnimation";

interface DiagonalDividerProps {
  className?: string;
}

export default function DiagonalDivider({ className = "" }: DiagonalDividerProps) {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden transition-opacity duration-700 ${
        isVisible ? "opacity-100" : "opacity-0"
      } ${className}`}
      style={{ backgroundColor: "#1B3A6B", padding: "18px 0" }}
    >
      {/* Repeating slash rows */}
      <div className="space-y-1.5">
        {[0, 1, 2].map((row) => (
          <div key={row} className="flex items-center overflow-hidden" style={{ whiteSpace: "nowrap" }}>
            <div
              className="font-mono font-black select-none"
              style={{
                fontSize: "18px",
                letterSpacing: "0.5em",
                color: row === 1 ? "rgba(122,122,30,0.70)" : "rgba(245,246,242,0.10)",
                animation: `marquee ${14 + row * 2}s linear infinite${row % 2 === 1 ? " reverse" : ""}`,
                display: "inline-block",
                paddingRight: "2em",
              }}
              aria-hidden="true"
            >
              {"///// ///// ///// ///// ///// ///// ///// ///// ///// ///// ///// ///// ///// ///// /////"}
            </div>
          </div>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
