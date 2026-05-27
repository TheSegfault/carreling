export default function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g transform="translate(24 24) rotate(45)">
        <rect x="-15" y="-15" width="14" height="14" fill="#B8553A" rx="1.5" />
        <rect x="1"   y="-15" width="14" height="14" fill="#6B5F52" rx="1.5" />
        <rect x="-15" y="1"   width="14" height="14" fill="#5A6450" rx="1.5" />
        <rect x="1"   y="1"   width="14" height="14" fill="#1F1A15" rx="1.5" />
      </g>
    </svg>
  );
}
