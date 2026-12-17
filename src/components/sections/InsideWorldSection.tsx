import React from 'react';
import { InsideWorldItem } from '../../types/prototype';
import { SectionHeader } from '../SectionHeader';
import { EditableText } from '../EditableText';

interface InsideWorldSectionProps {
  items: InsideWorldItem[];
  onUpdateItem: (id: string, description: string) => void;
}

export const InsideWorldSection: React.FC<InsideWorldSectionProps> = ({
  items,
  onUpdateItem,
}) => {
  return (
    <section
      id="inside-world"
      className="py-20 sm:py-28 px-4 sm:px-6 border-b border-[#1E161A]"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          number="07"
          title="Our Little Inside World"
          subtitle="Seven personal reference cards. Descriptions are left empty for you to fill in later."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item, index) => (
            <article
              key={item.id}
              className={`bg-[#110D11] border border-[#2A1F24] rounded-2xl p-6 flex flex-col justify-between gap-4 hover:border-[#C88F88]/50 transition-colors duration-150 ${
                index === items.length - 1 && items.length % 3 === 1
                  ? 'sm:col-span-2 lg:col-span-3'
                  : ''
              }`}
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-2xl font-semibold text-[#E7D3AA]">
                  {item.label}
                </h3>
                <span className="font-mono text-xs tabular-nums text-[#A69994]">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>

              <div className="space-y-1">
                <label className="block text-xs text-[#A69994]">
                  Empty Note Area
                </label>
                <EditableText
                  value={item.description}
                  onChange={(val) => onUpdateItem(item.id, val)}
                  placeholder={`[ Empty note for ${item.label} ]`}
                  multiline
                  rows={2}
                  ariaLabel={`Note for ${item.label}`}
                  className="text-sm"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
