import { Reveal } from './MotionPrimitives';

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  subtitle,
  theme = 'dark',
  align = 'left',
}) {
  const isLight = theme === 'light';
  const alignClasses = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <Reveal className={`max-w-3xl mb-12 sm:mb-14 ${alignClasses}`}>
      <div
        className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase mb-4 border ${
          isLight
            ? 'bg-[#3B82F6]/10 text-[#2563EB] border-[#3B82F6]/20'
            : 'bg-[#101A2D]/90 text-[#22D3EE] border-[#3B82F6]/30'
        }`}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#22D3EE]" />
        {eyebrow}
      </div>

      <h2
        className={`text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight leading-tight ${
          isLight ? 'text-[#0F172A]' : 'text-[#F8FAFC]'
        }`}
      >
        {title}{' '}
        {highlight && (
          <span className="bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#22D3EE] bg-clip-text text-transparent">
            {highlight}
          </span>
        )}
      </h2>

      {subtitle && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            isLight ? 'text-[#475569]' : 'text-[#94A3B8]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
