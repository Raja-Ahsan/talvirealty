interface TalviLogoProps {
  size?: number;
  className?: string;
}

export function TalviLogo({ size = 22, className = "" }: TalviLogoProps) {
  return (
    <svg
      role="img"
      aria-label="TALVI"
      width={size}
      height={size}
      viewBox="0 0 32 32"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <title>TALVI</title>
      <rect x="0" y="0" width="12" height="32" fill="#dc2826" />
      <rect x="15" y="0" width="17" height="13" fill="#dc2826" />
      <rect x="15" y="17" width="17" height="15" fill="#dc2826" />
    </svg>
  );
}
