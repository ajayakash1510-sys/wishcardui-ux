import React from 'react';
import { Lock, MailOpen } from 'lucide-react';
import { SectionHeader } from '../SectionHeader';
import { EditableText } from '../EditableText';

interface PrivateLetterSectionProps {
  isOpen: boolean;
  heading: string;
  content: string;
  closingSignature: string;
  onToggleOpen: () => void;
  onChangeHeading: (val: string) => void;
  onChangeContent: (val: string) => void;
  onChangeSignature: (val: string) => void;
}

export const PrivateLetterSection: React.FC<PrivateLetterSectionProps> = ({
  isOpen,
  heading,
  content,
  closingSignature,
  onToggleOpen,
  onChangeHeading,
  onChangeContent,
  onChangeSignature,
}) => {
  return (
    <section
      id="private-letter"
      className="py-20 sm:py-28 px-4 sm:px-6 border-b border-[#1E161A]"
    >
      <div className="max-w-4xl mx-auto">
        <SectionHeader
          number="10"
          title="Private Birthday Letter"
          subtitle="Interactive envelope interface. Open the envelope to reveal the editable letter heading, body, and signature."
        />

        <div className="bg-[#110D11] border border-[#2A1F24] rounded-2xl p-6 sm:p-10 space-y-8">
          {/* Envelope Illustration & Control */}
          <div className="flex flex-col items-center text-center gap-6">
            <div className="w-full max-w-sm">
              <svg
                viewBox="0 0 320 200"
                className="w-full h-auto"
                role="img"
                aria-label={isOpen ? 'Opened birthday envelope' : 'Sealed birthday envelope'}
              >
                {/* Envelope Back */}
                <rect
                  x="20"
                  y="44"
                  width="280"
                  height="140"
                  rx="10"
                  fill="#171217"
                  stroke="#D8BE8D"
                  strokeWidth="1.5"
                />

                {/* Letter Peek when Open */}
                {isOpen && (
                  <rect
                    x="38"
                    y="16"
                    width="244"
                    height="90"
                    rx="6"
                    fill="#1F181F"
                    stroke="#C88F88"
                    strokeWidth="1.2"
                  />
                )}

                {/* Envelope Top Flap */}
                {isOpen ? (
                  <path
                    d="M20 44 L160 4 L300 44 Z"
                    fill="#43131F"
                    stroke="#D8BE8D"
                    strokeWidth="1.5"
                  />
                ) : (
                  <path
                    d="M20 44 L160 124 L300 44 Z"
                    fill="#43131F"
                    stroke="#D8BE8D"
                    strokeWidth="1.5"
                  />
                )}

                {/* Side & Bottom Folds */}
                <path
                  d="M20 184 L130 112 M300 184 L190 112"
                  stroke="#34262B"
                  strokeWidth="1.4"
                />

                {/* Wax Seal */}
                <circle
                  cx="160"
                  cy={isOpen ? 148 : 118}
                  r="18"
                  fill="#6A1D30"
                  stroke="#E7D3AA"
                  strokeWidth="1.5"
                />
                <text
                  x="160"
                  y={isOpen ? 153 : 123}
                  textAnchor="middle"
                  fill="#E7D3AA"
                  fontFamily="Cormorant Garamond, Georgia, serif"
                  fontSize="14"
                  fontWeight="600"
                >
                  18
                </text>
              </svg>
            </div>

            <button
              type="button"
              onClick={onToggleOpen}
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-[#6A1D30] border border-[#D8BE8D]/50 text-sm font-medium text-[#F3EDE4] hover:bg-[#7D243A] hover:border-[#D8BE8D] transition-colors min-h-[44px] whitespace-nowrap shrink-0"
            >
              {isOpen ? (
                <>
                  <Lock className="w-4 h-4 text-[#D8BE8D]" />
                  <span>Close Envelope</span>
                </>
              ) : (
                <>
                  <MailOpen className="w-4 h-4 text-[#D8BE8D]" />
                  <span>Open Envelope</span>
                </>
              )}
            </button>
          </div>

          {/* Revealed Letter Display Area */}
          {isOpen && (
            <div className="pt-8 border-t border-[#241A1E] space-y-6">
              <div className="flex items-center justify-between text-xs text-[#C88F88]">
                <span>Letter Display Area</span>
                <span>Private Placeholder</span>
              </div>

              <div className="space-y-2">
                <label className="block text-xs text-[#A69994]">
                  Letter Heading Placeholder
                </label>
                <EditableText
                  value={heading}
                  onChange={onChangeHeading}
                  placeholder="[ Letter heading placeholder ]"
                  ariaLabel="Private letter heading placeholder"
                  className="font-display text-2xl sm:text-3xl font-semibold text-[#E7D3AA]"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-xs text-[#A69994]">
                  Empty Letter Content Area
                </label>
                <EditableText
                  value={content}
                  onChange={onChangeContent}
                  placeholder="[ Empty letter content area — insert your personal letter here later ]"
                  multiline
                  rows={10}
                  ariaLabel="Private letter content area"
                  className="text-sm sm:text-base"
                />
              </div>

              <div className="max-w-sm space-y-2 pt-2">
                <label className="block text-xs text-[#A69994]">
                  Closing / Signature Placeholder
                </label>
                <EditableText
                  value={closingSignature}
                  onChange={onChangeSignature}
                  placeholder="[ Closing / signature placeholder ]"
                  ariaLabel="Private letter closing and signature placeholder"
                  className="font-display text-xl italic text-[#D8BE8D]"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
