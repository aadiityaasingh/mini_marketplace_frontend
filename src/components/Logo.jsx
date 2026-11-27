import { Link } from "react-router-dom";
import { INSTITUTION } from "../config/institution";

export function LogoMark({ className = "h-9 w-9" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="risuGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#06b6d4" />
          <stop offset="50%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#1e3a8a" />
        </linearGradient>
        <linearGradient id="risuGrad2" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0a0f1d" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
        <linearGradient id="risuGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#06b6d4" />
        </linearGradient>
      </defs>

      {/* Hexagonal Academic & Skills Shield */}
      <polygon
        points="24,3 43,12 43,36 24,45 5,36 5,12"
        fill="url(#risuGrad2)"
        stroke="url(#risuGrad1)"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Inner Precision Grid */}
      <polygon
        points="24,8 38,16 38,32 24,40 10,32 10,16"
        fill="none"
        stroke="#22d3ee"
        strokeOpacity="0.4"
        strokeWidth="1"
        strokeDasharray="2 2"
      />

      {/* Stylized Modern "R" / Academic Skills Monogram */}
      <path
        d="M17 14H26C29.3 14 31.5 16 31.5 19C31.5 21.5 29.8 23.3 27.2 23.8L32 34H26.8L22.6 24.5H21.2V34H17V14ZM21.2 21H25.5C26.8 21 27.5 20.3 27.5 19C27.5 17.7 26.8 17 25.5 17H21.2V21Z"
        fill="url(#risuGold)"
      />

      {/* Skill Spark / Innovation Star */}
      <circle cx="34" cy="14" r="2.2" fill="#38bdf8" />
      <circle cx="34" cy="14" r="3.5" stroke="#22d3ee" strokeWidth="0.8" fill="none" opacity="0.8" />

      {/* Corner Nodes */}
      <circle cx="24" cy="3" r="1.8" fill="#38bdf8" />
      <circle cx="43" cy="12" r="1.8" fill="#0ea5e9" />
      <circle cx="43" cy="36" r="1.8" fill="#06b6d4" />
      <circle cx="5" cy="12" r="1.8" fill="#0ea5e9" />
      <circle cx="5" cy="36" r="1.8" fill="#06b6d4" />
    </svg>
  );
}

export function Logo({
  size = "md",
  showText = true,
  theme = "light",
  className = "",
  link = true,
}) {
  const sizeClasses = {
    sm: "h-7 w-7",
    md: "h-9 w-9",
    lg: "h-11 w-11",
  };

  const titleSizes = {
    sm: "text-base font-bold",
    md: "text-lg sm:text-xl font-extrabold",
    lg: "text-2xl font-black",
  };

  const textStyle = theme === "dark" ? "text-white" : "text-slate-900";

  const content = (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <div className="relative flex shrink-0 items-center justify-center rounded-xl bg-slate-900/5 p-1 transition-transform group-hover:scale-105">
        <LogoMark className={sizeClasses[size] || sizeClasses.md} />
      </div>

      {showText && (
        <div className="flex flex-col leading-tight">
          <span className={`${titleSizes[size] || titleSizes.md} tracking-tight ${textStyle}`}>
            <span className="font-black text-slate-900">{INSTITUTION.acronym}</span>{" "}
            <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
              Market
            </span>
          </span>
          {size !== "sm" && (
            <span className="text-[10px] font-semibold tracking-wider uppercase text-slate-500">
              Rungta University, CG
            </span>
          )}
        </div>
      )}
    </div>
  );

  if (!link) {
    return <div className="group inline-flex items-center">{content}</div>;
  }

  return (
    <Link
      to="/"
      title={`${INSTITUTION.name} Campus Marketplace`}
      className="group inline-flex items-center outline-none transition"
    >
      {content}
    </Link>
  );
}

export default Logo;
