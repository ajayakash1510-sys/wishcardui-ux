import React from 'react';
import { SectionHeader } from '../SectionHeader';
import { EditableText } from '../EditableText';
import { ImagePlaceholder } from '../ImagePlaceholder';

interface ChapterReflectionSectionProps {
  message: string;
  imageDataUrl: string | null;
  onChangeMessage: (val: string) => void;
  onChangeImage: (dataUrl: string | null) => void;
}

export const ChapterReflectionSection: React.FC<ChapterReflectionSectionProps> = ({
  message,
  imageDataUrl,
  onChangeMessage,
  onChangeImage,
}) => {
  return (
    <section
      id="chapter-18"
      className="py-20 sm:py-28 px-4 sm:px-6 border-b border-[#1E161A]"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          number="05"
          title="Chapter 18 – A New Beginning"
          subtitle="Dedicated reflection section with an editable message area and optional supporting image frame."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Large Decorative 18 + Reflection Message Area */}
          <div className="lg:col-span-7 bg-[#110D11] border border-[#2A1F24] rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="flex items-baseline justify-between border-b border-[#241A1E] pb-5">
              <div className="space-y-1">
                <span className="block text-xs text-[#C88F88]">
                  Reflection Frame
                </span>
                <span className="font-display text-2xl font-semibold text-[#F3EDE4]">
                  Chapter 18
                </span>
              </div>
              <span
                className="font-display text-6xl sm:text-7xl font-semibold text-[#E7D3AA] leading-none select-none tabular-nums"
                aria-hidden="true"
              >
                18
              </span>
            </div>

            <div className="space-y-2 flex-1 flex flex-col">
              <label className="block text-xs text-[#A69994]">
                Reflection Message Area
              </label>
              <EditableText
                value={message}
                onChange={onChangeMessage}
                placeholder="[ Empty reflection message area — add Chapter 18 reflection here later ]"
                multiline
                rows={7}
                ariaLabel="Chapter 18 reflection message area"
                className="text-sm sm:text-base flex-1"
              />
            </div>
          </div>

          {/* Right: Optional Supporting Image Placeholder */}
          <div className="lg:col-span-5 bg-[#110D11] border border-[#2A1F24] rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-4">
            <div className="space-y-1">
              <span className="block text-xs text-[#C88F88]">
                Supporting Visual
              </span>
              <h3 className="font-display text-xl font-semibold text-[#F3EDE4]">
                Optional Image Placeholder
              </h3>
            </div>

            <ImagePlaceholder
              imageDataUrl={imageDataUrl}
              onChange={onChangeImage}
              label="Chapter 18 Supporting Image"
              aspectClass="aspect-[4/3] lg:aspect-auto lg:flex-1 min-h-[240px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
