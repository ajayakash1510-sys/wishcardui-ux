import React from 'react';
import { Crown, Feather, Flame, HeartHandshake, Sparkles, Sun } from 'lucide-react';
import { AppreciationCard } from '../../types/prototype';
import { SectionHeader } from '../SectionHeader';
import { EditableText } from '../EditableText';

interface AppreciationSectionProps {
  cards: AppreciationCard[];
  onUpdateCard: (
    id: string,
    patch: Partial<Pick<AppreciationCard, 'title' | 'description'>>
  ) => void;
}

const APPRECIATION_ICONS = [
  HeartHandshake,
  Sun,
  Feather,
  Sparkles,
  Crown,
  Flame,
];

export const AppreciationSection: React.FC<AppreciationSectionProps> = ({
  cards,
  onUpdateCard,
}) => {
  return (
    <section
      id="appreciation"
      className="py-20 sm:py-28 px-4 sm:px-6 border-b border-[#1E161A]"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          number="06"
          title="Things I Appreciate About You"
          subtitle="Six individual appreciation cards with editable titles and description placeholders."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card, index) => {
            const Icon = APPRECIATION_ICONS[index % APPRECIATION_ICONS.length];
            const cardNumber = String(index + 1).padStart(2, '0');

            return (
              <article
                key={card.id}
                className="bg-[#110D11] border border-[#2A1F24] rounded-2xl p-6 flex flex-col gap-5 hover:border-[#3D2D34] transition-colors duration-150"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-[#6A1D30]/40 border border-[#D8BE8D]/30 flex items-center justify-center text-[#E7D3AA]">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="font-mono text-xs tabular-nums text-[#C88F88]">
                    {cardNumber}
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="block text-xs text-[#A69994]">
                      Title Placeholder
                    </label>
                    <EditableText
                      value={card.title}
                      onChange={(val) =>
                        onUpdateCard(card.id, { title: val })
                      }
                      placeholder={`[ Appreciation title ${cardNumber} ]`}
                      ariaLabel={`Appreciation title ${cardNumber}`}
                      className="font-display text-xl font-semibold text-[#F3EDE4]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs text-[#A69994]">
                      Short Description Placeholder
                    </label>
                    <EditableText
                      value={card.description}
                      onChange={(val) =>
                        onUpdateCard(card.id, { description: val })
                      }
                      placeholder="[ Empty description placeholder ]"
                      multiline
                      rows={3}
                      ariaLabel={`Appreciation description ${cardNumber}`}
                      className="text-sm"
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
