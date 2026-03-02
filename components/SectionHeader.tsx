interface SectionHeaderProps {
  tag: string
  title: string
  titleHighlight?: string
  subtitle?: string
  center?: boolean
  light?: boolean
}

export default function SectionHeader({
  tag,
  title,
  titleHighlight,
  subtitle,
  center = false,
  light = false,
}: SectionHeaderProps) {
  return (
    <div className={`reveal ${center ? 'text-center' : ''} mb-12 lg:mb-16`}>
      <div
        className={`inline-flex items-center gap-2 text-xs font-semibold tracking-[2px] uppercase mb-4 ${
          light ? 'text-gold-400' : 'text-gold-500'
        }`}
      >
        <span className={`w-7 h-px ${light ? 'bg-gold-400' : 'bg-gold-500'}`} />
        {tag}
      </div>
      <h2
        className={`font-display font-light leading-[1.1] ${
          light ? 'text-cream-100' : 'text-deep'
        }`}
        style={{ fontSize: 'clamp(32px, 4vw, 52px)' }}
      >
        {title}{' '}
        {titleHighlight && (
          <em className="italic text-teal-500">{titleHighlight}</em>
        )}
      </h2>
      {subtitle && (
        <p
          className={`mt-3 text-base leading-relaxed max-w-xl ${center ? 'mx-auto' : ''} ${
            light ? 'text-cream-100/55' : 'text-muted'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
