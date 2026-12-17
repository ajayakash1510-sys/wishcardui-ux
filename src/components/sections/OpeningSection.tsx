import React from 'react';
import { ArrowDown } from 'lucide-react';
import { EditableText } from '../EditableText';

interface OpeningSectionProps {
  subtitle: string;
  greeting: string;
  onChangeSubtitle: (val: string) => void;
  onChangeGreeting: (val: string) => void;
  onEnter: () => void;
}

export const OpeningSection: React.FC<OpeningSectionProps> = ({
  subtitle,
  greeting,
  onChangeSubtitle,
  onChangeGreeting,
  onEnter,
}) => {
  return (
    <section
      id="opening"
      className="min-h-[calc(100vh-4rem)] flex items-center py-16 sm:py-24 px-4 sm:px-6 border-b border-[#1E161A]"
    >
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Editorial Title & Editable Placeholders */}
        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-4">
            <p className="text-xs tracking-widest text-[#C88F88]">
              01 · Opening Screen
            </p>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-[#F3EDE4] leading-[1.05] text-balance">
              CHAPTER 18
            </h1>
            <div className="max-w-lg pt-1">
              <EditableText
                value={subtitle}
                onChange={onChangeSubtitle}
                placeholder="[ Subtitle placeholder — add opening subtitle later ]"
                ariaLabel="Opening subtitle placeholder"
                className="text-base sm:text-lg text-[#D8BE8D]"
              />
            </div>
          </div>

          <div className="max-w-xl space-y-2">
            <label className="block text-xs text-[#A69994]">
              Birthday Greeting Placeholder
            </label>
            <EditableText
              value={greeting}
              onChange={onChangeGreeting}
              placeholder="[ Empty birthday greeting area — write opening greeting here later ]"
              multiline
              rows={3}
              ariaLabel="Opening birthday greeting placeholder"
              className="text-sm sm:text-base"
            />
          </div>

          <div>
            <button
              type="button"
              onClick={onEnter}
              className="inline-flex items-center gap-3 px-7 py-3.5 rounded-lg bg-[#6A1D30] border border-[#D8BE8D]/40 text-sm font-medium text-[#F3EDE4] hover:bg-[#7D243A] hover:border-[#D8BE8D] transition-colors duration-150 min-h-[44px] whitespace-nowrap shrink-0"
            >
              <span>Enter Chapter 18</span>
              <ArrowDown className="w-4 h-4 text-[#D8BE8D]" />
            </button>
          </div>
        </div>

        {/* Right: Large Decorative Number 18 Monogram Frame */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="w-full max-w-sm aspect-[4/5] rounded-2xl bg-[#110D11] border border-[#2A1F24] p-8 flex flex-col justify-between relative overflow-hidden">
            <div className="flex items-center justify-between text-xs text-[#A69994]">
              <span>Milestone Edition</span>
              <span className="font-mono tabular-nums text-[#D8BE8D]">18</span>
            </div>

            <div className="my-auto flex flex-col items-center justify-center py-6">
              <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-full border border-[#34262B] flex items-center justify-center relative">
                <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-full border border-[#6A1D30]/70 flex items-center justify-center bg-[#161116]">
                  <span className="font-display text-8xl sm:text-9xl font-semibold tracking-tight text-[#E7D3AA] leading-none select-none">
                    18
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#241A1E] flex items-center justify-between text-xs text-[#A69994]">
              <span>CHAPTER 18</span>
              <span className="text-[#C88F88]">Section 01 of 11</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
