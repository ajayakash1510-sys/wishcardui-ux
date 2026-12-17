import React, { useRef } from 'react';
import { ImagePlus, Replace, X } from 'lucide-react';

interface ImagePlaceholderProps {
  imageDataUrl: string | null;
  onChange: (dataUrl: string | null) => void;
  label: string;
  aspectClass?: string;
  compact?: boolean;
}

export const ImagePlaceholder: React.FC<ImagePlaceholderProps> = ({
  imageDataUrl,
  onChange,
  label,
  aspectClass = 'aspect-[4/3]',
  compact = false,
}) => {
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChange(reader.result);
      }
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  return (
    <div
      className={`relative w-full ${aspectClass} rounded-xl border border-dashed border-[#34262B] bg-[#110D11] overflow-hidden group transition-colors duration-150 hover:border-[#D8BE8D]/60`}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="sr-only"
        aria-label={`Upload image for ${label}`}
      />

      {imageDataUrl ? (
        <>
          <img
            src={imageDataUrl}
            alt={label}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-[#080709]/60 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity duration-150 flex items-center justify-center gap-3 p-4">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#171217] border border-[#D8BE8D]/50 text-xs font-medium text-[#F3EDE4] hover:bg-[#6A1D30] transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
            >
              <Replace className="w-3.5 h-3.5 text-[#D8BE8D]" />
              <span>Replace Photo</span>
            </button>
            <button
              type="button"
              onClick={() => onChange(null)}
              aria-label={`Remove image for ${label}`}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#171217] border border-[#34262B] text-xs font-medium text-[#C88F88] hover:border-[#C88F88] transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
            >
              <X className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
          </div>
        </>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="w-full h-full flex flex-col items-center justify-center gap-2.5 p-4 text-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8BE8D]"
        >
          <div
            className={`rounded-full border border-[#2B2024] bg-[#171217] flex items-center justify-center text-[#D8BE8D] group-hover:border-[#D8BE8D]/50 transition-colors ${
              compact ? 'w-9 h-9' : 'w-12 h-12'
            }`}
          >
            <ImagePlus className={compact ? 'w-4 h-4' : 'w-5 h-5'} />
          </div>
          <div className="space-y-1 max-w-[220px]">
            <p className="text-xs font-medium text-[#D8BE8D] tracking-wide">
              {compact ? 'Optional Image Placeholder' : 'Replaceable Photo Placeholder'}
            </p>
            <p className="text-xs text-[#A69994] leading-snug">
              {label} · Click to choose image
            </p>
          </div>
        </button>
      )}
    </div>
  );
};
