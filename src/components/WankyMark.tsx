import { useId } from "react";

export function WankyMark({ size = 32, className = "" }: { size?: number; className?: string }) {
  const gradientId = `wanky-spectrum-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;

  return (
    <svg
      width={size}
      height={size * 0.6}
      viewBox="0 0 200 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <linearGradient
          id={gradientId}
          x1="18"
          y1="88"
          x2="182"
          y2="20"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#91E3C0" />
          <stop offset="0.25" stopColor="#A8BFFF" />
          <stop offset="0.5" stopColor="#C5A9F5" />
          <stop offset="0.75" stopColor="#F5A6C8" />
          <stop offset="1" stopColor="#F5B8AE" />
        </linearGradient>
      </defs>
      <path
        d="M30 20 V84 L100 34 L170 84 V20"
        stroke={`url(#${gradientId})`}
        strokeWidth="34"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}