import React, { useEffect, useRef } from 'react';

interface EditableTextProps {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  multiline?: boolean;
  rows?: number;
  className?: string;
  ariaLabel: string;
}

export const EditableText: React.FC<EditableTextProps> = ({
  value,
  onChange,
  placeholder,
  multiline = false,
  rows = 3,
  className = '',
  ariaLabel,
}) => {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (multiline && textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.max(
        textareaRef.current.scrollHeight,
        rows * 24
      )}px`;
    }
  }, [value, multiline, rows]);

  const baseStyles =
    'w-full bg-transparent border border-dashed border-[#34262B] hover:border-[#C88F88]/60 focus:border-[#D8BE8D] focus:bg-[#161116]/70 focus:outline-none rounded-lg px-3.5 py-2.5 text-[#F3EDE4] placeholder:text-[#8E817C] transition-colors duration-150';

  if (multiline) {
    return (
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        aria-label={ariaLabel}
        className={`${baseStyles} resize-y leading-relaxed ${className}`}
      />
    );
  }

  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      aria-label={ariaLabel}
      className={`${baseStyles} ${className}`}
    />
  );
};
