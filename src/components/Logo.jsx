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
        <linearGradient id="apexGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#06b6d4" />
          <stop offset="50%" stopColor="#0ea5e9" />
          <stop offset="100%" stopColor="#2563eb" />
        </linearGradient>
        <linearGradient id="apexGrad2" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
        <linearGradient id="apexGlow" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.2" />
        </linearGradient>
      </defs>

      {/* Hexagonal Shield Background */}
      <polygon
        points="24,3 43,13 43,35 24,45 5,35 5,13"
        fill="url(#apexGrad2)"
        stroke="url(#apexGrad1)"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Inner Tech Ring & Grid */}
      <polygon
        points="24,9 37,17 37,31 24,39 11,31 11,17"
        fill="none"
        stroke="url(#apexGlow)"
        strokeWidth="1.2"
        strokeDasharray="2 2"
        strokeLinejoin="round"
      />

      {/* Futuristic Stylized "A" / Apex Chevron */}
      <path
        d="M24 13L34 32H28L24 24L20 32H14L24 13Z"
        fill="url(#apexGrad1)"
      />

      {/* Central Tech Spark / Node */}
      <circle cx="24" cy="24" r="2.8" fill="#ffffff" />
      <circle cx="24" cy="24" r="4.2" stroke="#22d3ee" strokeWidth="1" fill="none" opacity="0.8" />

      {/* Circuit Nodes on vertices */}
      <circle cx="24" cy="3" r="1.8" fill="#22d3ee" />
      <circle cx="43" cy="13" r="1.8" fill="#0ea5e9" />
      <circle cx="43" cy="35" r="1.8" fill="#38bdf8" />
      <circle cx="5" cy="13" r="1.8" fill="#0ea5e9" />
      <circle cx="5" cy="35" r="1.8" fill="#38bdf8" />
    </svg>
  );
}

export function Logo({
  size = "md",
  showText = true,
  theme = "light", // 'light' (dark text) or 'dark' (light text)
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

  const textStyle =
    theme === "dark"
      ? "text-white"
      : "text-slate-900";

  const content = (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <div className="relative flex shrink-0 items-center justify-center rounded-xl bg-slate-900/5 p-1 transition-transform group-hover:scale-105">
        <LogoMark className={sizeClasses[size] || sizeClasses.md} />
      </div>

      {showText && (
        <div className="flex flex-col leading-tight">
          <span className={`${titleSizes[size] || titleSizes.md} tracking-tight ${textStyle}`}>
            {INSTITUTION.shortName}{" "}
            <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
              Market
            </span>
          </span>
          {size !== "sm" && (
            <span className="text-[10px] font-semibold tracking-wider uppercase text-slate-600">
              Campus Student Exchange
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
      title={`${INSTITUTION.name} Marketplace`}
      className="group inline-flex items-center outline-none transition"
    >
      {content}
    </Link>
  );
}

export default Logo;
