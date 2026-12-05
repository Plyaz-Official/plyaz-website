export function Arrow({ direction = "right", size = 18 }: { direction?: "left" | "right"; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true" style={{transform: direction === "left" ? "rotate(180deg)" : undefined}}>
    <path d="M3 10h13m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.6"/>
  </svg>;
}
