export function HeroCorner({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 180"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M18 170V44c0-8 3-15 9-21l18-18c6-6 13-9 21-9h154c8 0 14 6 14 14v18c0 8-6 14-14 14H78c-10 0-19 4-26 11L38 67c-5 5-8 12-8 19v84c0 8-6 14-14 14H32c-8 0-14-6-14-14Z"
        fill="#FBF7F2"
      />
      <path
        d="M40 160V86c0-12 5-23 14-32l10-10c9-9 20-14 32-14h122"
        fill="none"
        stroke="#E7DDCF"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M78 28c14-8 30-12 48-12 18 0 34 4 48 12"
        fill="none"
        stroke="#C9B08A"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M78 54c8-10 18-16 30-16 12 0 22 6 30 16"
        fill="none"
        stroke="#D6B36A"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M18 170V44c0-8 3-15 9-21l18-18c6-6 13-9 21-9h154"
        fill="none"
        stroke="rgba(0,0,0,0.08)"
        strokeWidth="2"
      />
    </svg>
  );
}
