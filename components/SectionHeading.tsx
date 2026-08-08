interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export default function SectionHeading({ title, subtitle, centered = true }: SectionHeadingProps) {
  return (
    <div className={`mb-12 md:mb-16 ${centered ? 'text-center' : ''}`}>
      {subtitle && (
        <p className="text-sm font-semibold text-gold uppercase tracking-wider mb-3">
          {subtitle}
        </p>
      )}
      <h2
        className={`text-3xl md:text-4xl font-bold text-text ${
          centered ? 'heading-accent-center' : 'heading-accent'
        }`}
      >
        {title}
      </h2>
    </div>
  );
}
