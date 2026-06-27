type SectionShellProps = {
  id?: string
  variant?: 'deep' | 'raised'
  className?: string
  children: React.ReactNode
}

export const SectionShell = ({
  id,
  variant = 'deep',
  className = '',
  children,
}: SectionShellProps) => (
  <section
    id={id}
    className={`relative ${variant === 'raised' ? 'bg-raised' : 'bg-deep'} ${className}`}
  >
    {children}
  </section>
)
