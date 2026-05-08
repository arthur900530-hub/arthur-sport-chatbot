interface LogoProps {
  size?: number;
  className?: string;
}

export function Logo({ size = 32, className = '' }: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="28" fill="#F97316" />
      <path
        d="M32 4a28 28 0 0 0-28 28h56A28 28 0 0 0 32 4zm0 56a28 28 0 0 0 28-28H4a28 28 0 0 0 28 28zM4 32C4 16.536 16.536 4 32 4M60 32C60 47.464 47.464 60 32 60M32 4v56"
        fill="none"
        stroke="#0F172A"
        strokeWidth={2.5}
        strokeLinecap="round"
      />
    </svg>
  );
}
