import React from 'react';

interface SectionHeaderProps {
  number: string;
  title: string;
  subtitle?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  number,
  title,
  subtitle,
}) => {
  return (
    <div className="max-w-2xl mb-10 sm:mb-14 space-y-3">
      <div className="flex items-center gap-3 text-xs tracking-wider text-[#C88F88]">
        <span className="font-mono tabular-nums text-[#D8BE8D]">{number}</span>
        <span className="h-px w-8 bg-[#34262B]" aria-hidden="true" />
        <span>Section {number}</span>
      </div>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#F3EDE4] text-balance">
        {title}
      </h2>
      {subtitle && (
        <p className="text-sm sm:text-base text-[#A69994] leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};
