export function GreekKeyDivider({
  className = "",
  color = "#16469A",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden flex items-center justify-center opacity-70 ${className}`}
    >
      <svg
        width="100%"
        height="14"
        viewBox="0 0 240 14"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-[14px]"
        fill="none"
      >
        <defs>
          <pattern
            id={`greek-key-${color.replace("#", "")}`}
            width="24"
            height="14"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 12 H18 V2 H6 V8 H12 V6 H9"
              stroke={color}
              strokeWidth="1.25"
              strokeLinecap="square"
              fill="none"
            />
            <path
              d="M18 12 H24"
              stroke={color}
              strokeWidth="1.25"
              strokeLinecap="square"
              fill="none"
            />
          </pattern>
        </defs>
        <rect
          width="240"
          height="14"
          fill={`url(#greek-key-${color.replace("#", "")})`}
        />
      </svg>
    </div>
  );
}
