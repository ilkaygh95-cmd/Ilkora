interface IlkoraLogoProps {
  className?: string;
}

export function IlkoraLogo({ className = 'h-7' }: IlkoraLogoProps) {
  return (
    <span
      dir="ltr"
      className={`ilkora-wordmark inline-flex items-center select-none text-obsidian dark:text-warm-white transition-colors duration-200 whitespace-nowrap shrink-0 ${className}`}
      aria-label="ILKORA"
    >
      <svg
        viewBox="0 0 176 36"
        className="h-full w-auto"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="ILKORA"
        direction="ltr"
      >
        <text
          x="88"
          y="27"
          textAnchor="middle"
          direction="ltr"
          unicodeBidi="isolate"
          fill="currentColor"
          className="ilkora-wordmark-text"
          fontWeight="600"
          fontSize="30"
          letterSpacing="0.22em"
        >
          ILKORA
        </text>
      </svg>
    </span>
  );
}
