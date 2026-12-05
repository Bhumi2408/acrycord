/**
 * The company name set the way the logo writes it: lowercase "acrycord" in
 * the logo's humanist sans. Inherits colour and size from its surroundings.
 */
export function Brand({ className = "" }) {
  return (
    <span className={`font-brand font-medium normal-case not-italic tracking-[0.02em] ${className}`}>
      acrycord
    </span>
  );
}

/** Renders a plain string with every "Acrycord" set in the brand style. */
export function BrandText({ children }) {
  if (typeof children !== "string") return children;
  const parts = children.split(/(acrycord)/i);
  if (parts.length === 1) return children;
  return parts.map((p, i) => (/^acrycord$/i.test(p) ? <Brand key={i} /> : p));
}
