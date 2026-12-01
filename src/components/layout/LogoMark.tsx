export function LogoMark({ className = 'size-10' }: { className?: string }) {
  // Placeholder mark: replace with the store's real logo.
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <circle cx="32" cy="32" r="30" fill="#7a1f3d" />
      <g fill="#e0b44c">
        {[0, 60, 120, 180, 240, 300].map((angle) => (
          <ellipse key={angle} cx="32" cy="18" rx="6" ry="11" transform={`rotate(${angle} 32 32)`} />
        ))}
      </g>
      <circle cx="32" cy="32" r="6" fill="#7a1f3d" />
    </svg>
  )
}
