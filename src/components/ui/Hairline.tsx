type HairlineProps = {
  className?: string
}

export const Hairline = ({ className = '' }: HairlineProps) => (
  <div className={`h-px w-full bg-hairline ${className}`} aria-hidden="true" />
)
