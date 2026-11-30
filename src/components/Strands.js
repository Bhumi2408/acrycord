// Brand accents taken from the Acrycord logo's woven strands.
const COLOURS = ["#f5cf1c", "#f28c22", "#e4157d", "#8b4c9e", "#1e98d5", "#3aa84a", "#9cc43b"];

/** Small slanted hatch of logo colours — used next to section eyebrows. */
export function StrandMark({ className = "" }) {
  return (
    <svg viewBox="0 0 62 14" className={className} aria-hidden>
      {COLOURS.map((c, i) => (
        <path
          key={c}
          d={`M${i * 8 + 5} 0h3.4l-5 14h-3.4z`}
          fill={c}
        />
      ))}
    </svg>
  );
}

/** Thin multicolour rule. */
export function StrandLine({ className = "" }) {
  return <span aria-hidden className={`block h-[2px] rounded-full bg-strands ${className}`} />;
}
