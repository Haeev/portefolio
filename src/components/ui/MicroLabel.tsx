type MicroLabelProps = {
  children: React.ReactNode
  className?: string
}

export const MicroLabel = ({ children, className = '' }: MicroLabelProps) => (
  <span className={`font-body text-[11px] font-medium uppercase tracking-label text-faint ${className}`}>
    {children}
  </span>
)
