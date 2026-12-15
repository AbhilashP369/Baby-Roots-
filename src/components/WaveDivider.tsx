interface WaveDividerProps {
  topColor?: string;
  bottomColor?: string;
  flip?: boolean;
}

/**
 * Simple soft wave SVG divider between sections using brand cream and light green.
 */
export function WaveDivider({
  topColor = '#EEF7F2',
  bottomColor = '#FBF8F3',
  flip = false,
}: WaveDividerProps) {
  return (
    <div
      aria-hidden="true"
      style={{ backgroundColor: topColor }}
      className="relative w-full overflow-hidden leading-none"
    >
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className={`block h-10 w-full sm:h-14 ${flip ? '-scale-x-100' : ''}`}
      >
        <path
          d="M0,36 C280,72 560,0 900,32 C1140,54 1310,48 1440,26 L1440,72 L0,72 Z"
          fill={bottomColor}
        />
      </svg>
    </div>
  );
}
