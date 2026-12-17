import React, { useState } from 'react';
import { Menu, RotateCcw, X } from 'lucide-react';
import { SECTIONS } from '../data/initialState';

interface HeaderNavProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onResetPrototype: () => void;
}

const PRIMARY_NAV_LINKS = [
  { id: 'our-story', label: 'Our Story' },
  { id: 'photo-memories', label: 'Memories' },
  { id: 'little-wishes', label: '18 Wishes' },
  { id: 'inside-world', label: 'Inside World' },
  { id: 'private-letter', label: 'Letter' },
];

export const HeaderNav: React.FC<HeaderNavProps> = ({
  activeSection,
  onNavigate,
  onResetPrototype,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleSelectSection = (id: string) => {
    setDrawerOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#080709]/90 backdrop-blur-md border-b border-[#241A1E]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#opening"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('opening');
            }}
            className="font-display text-xl sm:text-2xl font-semibold tracking-wider text-[#E7D3AA] whitespace-nowrap shrink-0 hover:text-[#F3EDE4] transition-colors"
          >
            CHAPTER 18
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary sections"
            className="hidden md:flex items-center gap-6 text-sm text-[#A69994]"
          >
            {PRIMARY_NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(link.id);
                  }}
                  className={`whitespace-nowrap shrink-0 py-1 border-b transition-colors duration-150 ${
                    isActive
                      ? 'text-[#E7D3AA] border-[#D8BE8D]'
                      : 'border-transparent hover:text-[#F3EDE4] hover:border-[#3A2B31]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg border border-[#34262B] bg-[#140F14] text-[#E7D3AA] hover:border-[#D8BE8D]/60 hover:bg-[#6A1D30]/40 transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
            >
              <Menu className="w-3.5 h-3.5" />
              <span>All Sections</span>
            </button>
          </div>
        </div>
      </header>

      {/* Slide-over Section Index Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#080709]/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Website Section Index"
        >
          <div
            className="flex-1"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <aside className="w-full max-w-sm bg-[#110D11] border-l border-[#2A1F24] h-full flex flex-col justify-between p-6 overflow-y-auto">
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-[#241A1E]">
                <div>
                  <p className="text-xs text-[#C88F88]">Prototype Navigation</p>
                  <h2 className="font-display text-2xl font-semibold text-[#F3EDE4]">
                    All 11 Sections
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close section menu"
                  className="p-2 rounded-lg border border-[#2B2024] text-[#A69994] hover:text-[#F3EDE4] hover:border-[#D8BE8D]/50 transition-colors min-w-[40px] min-h-[40px] flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <nav aria-label="All 11 sections" className="space-y-1.5">
                {SECTIONS.map((sec) => {
                  const isActive = activeSection === sec.id;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => handleSelectSection(sec.id)}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-left transition-colors min-h-[44px] ${
                        isActive
                          ? 'bg-[#6A1D30]/40 border border-[#D8BE8D]/40 text-[#F3EDE4]'
                          : 'border border-transparent text-[#A69994] hover:bg-[#171217] hover:text-[#F3EDE4]'
                      }`}
                    >
                      <span className="flex items-center gap-3 text-sm">
                        <span className="font-mono text-xs tabular-nums text-[#D8BE8D]">
                          {sec.number}
                        </span>
                        <span>{sec.title}</span>
                      </span>
                      {isActive && (
                        <span className="text-xs text-[#C88F88]">Current</span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="pt-6 mt-6 border-t border-[#241A1E] space-y-3">
              <p className="text-xs text-[#A69994] leading-relaxed">
                All edits made to placeholders and uploaded photos are saved locally in your browser.
              </p>
              <button
                type="button"
                onClick={() => {
                  onResetPrototype();
                  setDrawerOpen(false);
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-[#34262B] bg-[#171217] text-xs font-medium text-[#C88F88] hover:border-[#C88F88] hover:text-[#F3EDE4] transition-colors min-h-[44px]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset All Placeholders</span>
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
};
