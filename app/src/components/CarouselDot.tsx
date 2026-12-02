type CarouselDotProps = {
  active: boolean
  'aria-label': string
  onClick: () => void
  activeClass?: string
  inactiveClass?: string
}

export function CarouselDot({
  active,
  'aria-label': ariaLabel,
  onClick,
  activeClass = 'bg-primary',
  inactiveClass = 'bg-panel-2',
}: CarouselDotProps) {
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      onClick={onClick}
      className="flex h-6 w-6 items-center justify-center rounded-full focus-visible:outline-none focus-visible:[box-shadow:0_0_0_3px_rgba(49,125,245,0.4)]"
    >
      <span
        aria-hidden
        className={`h-2 w-2 rounded-full transition-opacity ${active ? activeClass : inactiveClass}`}
      />
    </button>
  )
}