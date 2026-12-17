import React from 'react';
import { ArrowUp } from 'lucide-react';
import { EditableText } from '../EditableText';

interface FinalSectionProps {
  mainGreeting: string;
  closingMessage: string;
  signature: string;
  onChangeMainGreeting: (val: string) => void;
  onChangeClosingMessage: (val: string) => void;
  onChangeSignature: (val: string) => void;
  onReturnToBeginning: () => void;
}

export const FinalSection: React.FC<FinalSectionProps> = ({
  mainGreeting,
  closingMessage,
  signature,
  onChangeMainGreeting,
  onChangeClosingMessage,
  onChangeSignature,
  onReturnToBeginning,
}) => {
  return (
    <section
      id="final-screen"
      className="py-24 sm:py-32 px-4 sm:px-6"
    >
      <div className="max-w-3xl mx-auto text-center space-y-10">
        <div className="space-y-4">
          <p className="text-xs tracking-widest text-[#C88F88]">
            11 · Final Screen
          </p>
          <div className="inline-flex items-center justify-center w-36 h-36 sm:w-44 sm:h-44 rounded-full border border-[#34262B] bg-[#110D11]">
            <span className="font-display text-7xl sm:text-8xl font-semibold text-[#E7D3AA] leading-none select-none tabular-nums">
              18
            </span>
          </div>
        </div>

        <div className="bg-[#110D11] border border-[#2A1F24] rounded-2xl p-6 sm:p-10 space-y-6 text-left">
          <div className="space-y-1.5">
            <label className="block text-xs text-[#A69994]">
              Main Birthday Greeting Placeholder
            </label>
            <EditableText
              value={mainGreeting}
              onChange={onChangeMainGreeting}
              placeholder="[ Main birthday greeting placeholder ]"
              ariaLabel="Final screen main birthday greeting placeholder"
              className="font-display text-2xl sm:text-3xl font-semibold text-[#F3EDE4]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs text-[#A69994]">
              Short Closing Message Placeholder
            </label>
            <EditableText
              value={closingMessage}
              onChange={onChangeClosingMessage}
              placeholder="[ Short closing message placeholder ]"
              multiline
              rows={3}
              ariaLabel="Final screen closing message placeholder"
              className="text-sm sm:text-base"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs text-[#A69994]">
              Sender / Signature Placeholder
            </label>
            <EditableText
              value={signature}
              onChange={onChangeSignature}
              placeholder="[ Sender / signature placeholder ]"
              ariaLabel="Final screen sender signature placeholder"
              className="font-display text-xl italic text-[#D8BE8D]"
            />
          </div>
        </div>

        <div>
          <button
            type="button"
            onClick={onReturnToBeginning}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg border border-[#D8BE8D]/50 bg-[#140F14] text-sm font-medium text-[#E7D3AA] hover:bg-[#6A1D30] hover:text-[#F3EDE4] transition-colors min-h-[44px] whitespace-nowrap shrink-0"
          >
            <ArrowUp className="w-4 h-4" />
            <span>Return to Beginning</span>
          </button>
        </div>
      </div>
    </section>
  );
};
