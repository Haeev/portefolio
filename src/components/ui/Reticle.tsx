type ReticleProps = {
  size?: 'sm' | 'md' | 'lg'
  color?: 'violet' | 'muted' | 'red'
  className?: string
}

const sizeMap = {
  sm: { outer: 20, tick: 5, offset: 14, inner: false },
  md: { outer: 30, tick: 6, offset: 20, inner: true },
  lg: { outer: 40, tick: 10, offset: 30, inner: true },
}

const colorMap = {
  violet: '#AB19F5',
  muted: '#8A8B94',
  red: '#F51934',
}

export const Reticle = ({ size = 'md', color = 'violet', className = '' }: ReticleProps) => {
  const s = sizeMap[size]
  const stroke = colorMap[color]
  const dim = s.outer * 2

  return (
    <svg
      width={dim}
      height={dim}
      viewBox={`0 0 ${dim} ${dim}`}
      className={className}
      aria-hidden="true"
    >
      <circle cx={s.outer} cy={s.outer} r={s.outer - 1} fill="none" stroke={stroke} strokeWidth="1" opacity={color === 'muted' ? 1 : 0.7} />
      {s.inner && (
        <circle cx={s.outer} cy={s.outer} r={s.outer * 0.55} fill="none" stroke={stroke} strokeWidth="1" opacity={0.5} />
      )}
      <line x1={s.outer} y1={s.outer - s.offset} x2={s.outer} y2={s.outer - s.offset + s.tick} stroke={stroke} strokeWidth="1" />
      <line x1={s.outer} y1={s.outer + s.offset - s.tick} x2={s.outer} y2={s.outer + s.offset} stroke={stroke} strokeWidth="1" />
      <line x1={s.outer - s.offset} y1={s.outer} x2={s.outer - s.offset + s.tick} y2={s.outer} stroke={stroke} strokeWidth="1" />
      <line x1={s.outer + s.offset - s.tick} y1={s.outer} x2={s.outer + s.offset} y2={s.outer} stroke={stroke} strokeWidth="1" />
    </svg>
  )
}
