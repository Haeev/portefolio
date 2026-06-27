type SectionKickerProps = {
  children: React.ReactNode
  className?: string
}

export const SectionKicker = ({ children, className = '' }: SectionKickerProps) => (
  <p className={`font-body text-[13px] font-medium uppercase tracking-kicker text-violet ${className}`}>
    {children}
  </p>
)
