type TagChipProps = {
  label: string
  className?: string
}

export const TagChip = ({ label, className = '' }: TagChipProps) => (
  <span
    className={`inline-flex items-center justify-center rounded-sharp border border-hairline px-3.5 py-2 font-body text-[13px] font-medium tracking-nav text-primary ${className}`}
  >
    {label}
  </span>
)
