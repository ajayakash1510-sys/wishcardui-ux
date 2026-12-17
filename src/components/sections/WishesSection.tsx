import React from 'react';
import {
  Bookmark,
  Compass,
  Feather,
  Flame,
  Flower2,
  Gift,
  Heart,
  KeyRound,
  Moon,
  Music,
  Shield,
  Sparkles,
  Star,
  Sun,
  Sunrise,
  Umbrella,
  Wand2,
  Award,
  ChevronDown,
  ChevronUp,
  RotateCcw,
} from 'lucide-react';
import { WishItem } from '../../types/prototype';
import { SectionHeader } from '../SectionHeader';
import { EditableText } from '../EditableText';

interface WishesSectionProps {
  wishes: WishItem[];
  onToggleWish: (id: number) => void;
  onUpdateWish: (
    id: number,
    patch: Partial<Pick<WishItem, 'title' | 'description'>>
  ) => void;
  onResetProgress: () => void;
}

const WISH_ICONS = [
  Star,
  Heart,
  Sun,
  Moon,
  Feather,
  Compass,
  Flower2,
  KeyRound,
  Gift,
  Music,
  Sunrise,
  Bookmark,
  Shield,
  Umbrella,
  Award,
  Flame,
  Wand2,
  Sparkles,
];

export const WishesSection: React.FC<WishesSectionProps> = ({
  wishes,
  onToggleWish,
  onUpdateWish,
  onResetProgress,
}) => {
  const openedCount = wishes.filter((w) => w.isOpen).length;
  const progressPercent = Math.round((openedCount / 18) * 100);

  return (
    <section
      id="little-wishes"
      className="py-20 sm:py-28 px-4 sm:px-6 border-b border-[#1E161A]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-3 text-xs tracking-wider text-[#C88F88]">
              <span className="font-mono tabular-nums text-[#D8BE8D]">04</span>
              <span className="h-px w-8 bg-[#34262B]" aria-hidden="true" />
              <span>Section 04</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#F3EDE4] text-balance">
              18 Little Wishes
            </h2>
            <p className="text-sm sm:text-base text-[#A69994] leading-relaxed">
              Click any card from 01 to 18 to open its editable wish title and description slots.
            </p>
          </div>

          {/* Progress Indicator */}
          <div className="w-full lg:w-80 bg-[#110D11] border border-[#2A1F24] rounded-xl p-4 space-y-2.5 shrink-0">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#A69994]">Opened Wishes</span>
              <span className="font-mono tabular-nums text-[#D8BE8D] font-medium">
                {openedCount} / 18 opened
              </span>
            </div>
            <div
              className="w-full h-1.5 rounded-full bg-[#1F171B] overflow-hidden"
              role="progressbar"
              aria-valuenow={openedCount}
              aria-valuemin={0}
              aria-valuemax={18}
              aria-label="Wish cards opened progress"
            >
              <div
                className="h-full bg-[#D8BE8D] transition-all duration-200"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            {openedCount > 0 && (
              <div className="flex justify-end pt-0.5">
                <button
                  type="button"
                  onClick={onResetProgress}
                  className="inline-flex items-center gap-1.5 text-xs text-[#C88F88] hover:text-[#F3EDE4] transition-colors"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Close all</span>
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {wishes.map((wish, index) => {
            const IconComponent = WISH_ICONS[index % WISH_ICONS.length];
            const isOpen = wish.isOpen;

            return (
              <div
                key={wish.id}
                className={`rounded-2xl border transition-colors duration-150 ${
                  isOpen
                    ? 'bg-[#161116] border-[#D8BE8D]/50'
                    : 'bg-[#110D11] border-[#2A1F24] hover:border-[#C88F88]/50'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onToggleWish(wish.id)}
                  aria-expanded={isOpen}
                  className="w-full p-5 flex items-center justify-between gap-4 text-left cursor-pointer min-h-[72px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8BE8D] rounded-2xl"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center border shrink-0 transition-colors ${
                        isOpen
                          ? 'bg-[#6A1D30] border-[#D8BE8D]/50 text-[#E7D3AA]'
                          : 'bg-[#171217] border-[#2B2024] text-[#C88F88]'
                      }`}
                    >
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="block font-mono text-xs tabular-nums text-[#D8BE8D]">
                        Wish {wish.numberLabel}
                      </span>
                      <span className="block text-sm text-[#F3EDE4] truncate">
                        {wish.title
                          ? wish.title
                          : isOpen
                          ? 'Open · Edit below'
                          : 'Click to open wish card'}
                      </span>
                    </div>
                  </div>

                  <span className="text-[#A69994] shrink-0">
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-[#D8BE8D]" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-2 border-t border-[#241A1E] space-y-3">
                    <div className="space-y-1">
                      <label className="block text-xs text-[#A69994]">
                        Wish Title Placeholder
                      </label>
                      <EditableText
                        value={wish.title}
                        onChange={(val) => onUpdateWish(wish.id, { title: val })}
                        placeholder="[ Empty wish title ]"
                        ariaLabel={`Title for wish ${wish.numberLabel}`}
                        className="text-sm font-medium"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-xs text-[#A69994]">
                        Wish Description Placeholder
                      </label>
                      <EditableText
                        value={wish.description}
                        onChange={(val) =>
                          onUpdateWish(wish.id, { description: val })
                        }
                        placeholder="[ Empty wish description ]"
                        multiline
                        rows={2}
                        ariaLabel={`Description for wish ${wish.numberLabel}`}
                        className="text-xs sm:text-sm"
                      />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
