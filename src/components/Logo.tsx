type Variant = "mint" | "navy" | "white";

const palette: Record<Variant, { bg: string; bar: string; arrow: string }> = {
  mint: { bg: "#8ED8B4", bar: "#171A7C", arrow: "#FFFFFF" },
  navy: { bg: "#171A7C", bar: "#FFFFFF", arrow: "#8ED8B4" },
  white: { bg: "#FFFFFF", bar: "#171A7C", arrow: "#0B7A57" },
};

export default function Logo({ size = 46, variant = "mint" }: { size?: number; variant?: Variant }) {
  const c = palette[variant];
  return (
    <svg role="img" aria-label="NKM Associates logo" width={size} height={size} viewBox="0 0 48 48" style={{ flex: "none" }}>
      <rect width="48" height="48" rx="11" fill={c.bg} />
      <rect x="10" y="26" width="6" height="12" rx="2" fill={c.bar} />
      <rect x="20" y="20" width="6" height="18" rx="2" fill={c.bar} />
      <rect x="30" y="14" width="6" height="24" rx="2" fill={c.bar} />
      <path d="M8 22l10-8 8 4 13-10" fill="none" stroke={c.arrow} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M31 8h8v8" fill="none" stroke={c.arrow} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
