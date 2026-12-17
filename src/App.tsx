import { useEffect, useState } from 'react';
import { PrototypeState } from './types/prototype';
import { SECTIONS, createInitialPrototypeState } from './data/initialState';
import { HeaderNav } from './components/HeaderNav';
import { OpeningSection } from './components/sections/OpeningSection';
import { StoryTimelineSection } from './components/sections/StoryTimelineSection';
import { PhotoMemoriesSection } from './components/sections/PhotoMemoriesSection';
import { WishesSection } from './components/sections/WishesSection';
import { ChapterReflectionSection } from './components/sections/ChapterReflectionSection';
import { AppreciationSection } from './components/sections/AppreciationSection';
import { InsideWorldSection } from './components/sections/InsideWorldSection';
import { ThankYouSection } from './components/sections/ThankYouSection';
import { CelebrationSection } from './components/sections/CelebrationSection';
import { PrivateLetterSection } from './components/sections/PrivateLetterSection';
import { FinalSection } from './components/sections/FinalSection';

const STORAGE_KEY = 'chapter_18_prototype_state_v1';

function loadInitialState(): PrototypeState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialPrototypeState();
    const parsed = JSON.parse(raw) as Partial<PrototypeState>;
    const defaults = createInitialPrototypeState();
    return {
      ...defaults,
      ...parsed,
      opening: { ...defaults.opening, ...parsed.opening },
      reflection: { ...defaults.reflection, ...parsed.reflection },
      thankYou: { ...defaults.thankYou, ...parsed.thankYou },
      celebration: { ...defaults.celebration, ...parsed.celebration },
      letter: { ...defaults.letter, ...parsed.letter },
      finalScreen: { ...defaults.finalScreen, ...parsed.finalScreen },
      timeline: parsed.timeline?.length === 5 ? parsed.timeline : defaults.timeline,
      photos: parsed.photos?.length === 4 ? parsed.photos : defaults.photos,
      wishes: parsed.wishes?.length === 18 ? parsed.wishes : defaults.wishes,
      appreciations:
        parsed.appreciations?.length === 6
          ? parsed.appreciations
          : defaults.appreciations,
      insideWorld:
        parsed.insideWorld?.length === 7
          ? parsed.insideWorld
          : defaults.insideWorld,
    };
  } catch {
    return createInitialPrototypeState();
  }
}

export default function App() {
  const [state, setState] = useState<PrototypeState>(() => loadInitialState());
  const [activeSection, setActiveSection] = useState<string>('opening');

  // Persist prototype edits locally
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors if large images are uploaded
    }
  }, [state]);

  // Track active section on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    for (const sec of SECTIONS) {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const navigateToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(sectionId);
    }
  };

  const handleResetPrototype = () => {
    const fresh = createInitialPrototypeState();
    setState(fresh);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <div className="min-h-screen bg-[#080709] text-[#F3EDE4]">
      <HeaderNav
        activeSection={activeSection}
        onNavigate={navigateToSection}
        onResetPrototype={handleResetPrototype}
      />

      <main>
        {/* 1. Opening Screen */}
        <OpeningSection
          subtitle={state.opening.subtitle}
          greeting={state.opening.greeting}
          onChangeSubtitle={(subtitle) =>
            setState((prev) => ({
              ...prev,
              opening: { ...prev.opening, subtitle },
            }))
          }
          onChangeGreeting={(greeting) =>
            setState((prev) => ({
              ...prev,
              opening: { ...prev.opening, greeting },
            }))
          }
          onEnter={() => navigateToSection('our-story')}
        />

        {/* 2. Our Story – Timeline */}
        <StoryTimelineSection
          milestones={state.timeline}
          onUpdateMilestone={(id, patch) =>
            setState((prev) => ({
              ...prev,
              timeline: prev.timeline.map((item) =>
                item.id === id ? { ...item, ...patch } : item
              ),
            }))
          }
        />

        {/* 3. Photo Memories */}
        <PhotoMemoriesSection
          photos={state.photos}
          onUpdatePhoto={(id, patch) =>
            setState((prev) => ({
              ...prev,
              photos: prev.photos.map((photo) =>
                photo.id === id ? { ...photo, ...patch } : photo
              ),
            }))
          }
        />

        {/* 4. 18 Little Wishes */}
        <WishesSection
          wishes={state.wishes}
          onToggleWish={(id) =>
            setState((prev) => ({
              ...prev,
              wishes: prev.wishes.map((wish) =>
                wish.id === id ? { ...wish, isOpen: !wish.isOpen } : wish
              ),
            }))
          }
          onUpdateWish={(id, patch) =>
            setState((prev) => ({
              ...prev,
              wishes: prev.wishes.map((wish) =>
                wish.id === id ? { ...wish, ...patch } : wish
              ),
            }))
          }
          onResetProgress={() =>
            setState((prev) => ({
              ...prev,
              wishes: prev.wishes.map((wish) => ({ ...wish, isOpen: false })),
            }))
          }
        />

        {/* 5. Chapter 18 – A New Beginning */}
        <ChapterReflectionSection
          message={state.reflection.message}
          imageDataUrl={state.reflection.imageDataUrl}
          onChangeMessage={(message) =>
            setState((prev) => ({
              ...prev,
              reflection: { ...prev.reflection, message },
            }))
          }
          onChangeImage={(imageDataUrl) =>
            setState((prev) => ({
              ...prev,
              reflection: { ...prev.reflection, imageDataUrl },
            }))
          }
        />

        {/* 6. Things I Appreciate About You */}
        <AppreciationSection
          cards={state.appreciations}
          onUpdateCard={(id, patch) =>
            setState((prev) => ({
              ...prev,
              appreciations: prev.appreciations.map((card) =>
                card.id === id ? { ...card, ...patch } : card
              ),
            }))
          }
        />

        {/* 7. Our Little Inside World */}
        <InsideWorldSection
          items={state.insideWorld}
          onUpdateItem={(id, description) =>
            setState((prev) => ({
              ...prev,
              insideWorld: prev.insideWorld.map((item) =>
                item.id === id ? { ...item, description } : item
              ),
            }))
          }
        />

        {/* 8. A Little Thank You */}
        <ThankYouSection
          message={state.thankYou.message}
          imageDataUrl={state.thankYou.imageDataUrl}
          onChangeMessage={(message) =>
            setState((prev) => ({
              ...prev,
              thankYou: { ...prev.thankYou, message },
            }))
          }
          onChangeImage={(imageDataUrl) =>
            setState((prev) => ({
              ...prev,
              thankYou: { ...prev.thankYou, imageDataUrl },
            }))
          }
        />

        {/* 9. Birthday Celebration */}
        <CelebrationSection
          greeting={state.celebration.greeting}
          onChangeGreeting={(greeting) =>
            setState((prev) => ({
              ...prev,
              celebration: { ...prev.celebration, greeting },
            }))
          }
        />

        {/* 10. Private Birthday Letter */}
        <PrivateLetterSection
          isOpen={state.letter.isOpen}
          heading={state.letter.heading}
          content={state.letter.content}
          closingSignature={state.letter.closingSignature}
          onToggleOpen={() =>
            setState((prev) => ({
              ...prev,
              letter: { ...prev.letter, isOpen: !prev.letter.isOpen },
            }))
          }
          onChangeHeading={(heading) =>
            setState((prev) => ({
              ...prev,
              letter: { ...prev.letter, heading },
            }))
          }
          onChangeContent={(content) =>
            setState((prev) => ({
              ...prev,
              letter: { ...prev.letter, content },
            }))
          }
          onChangeSignature={(closingSignature) =>
            setState((prev) => ({
              ...prev,
              letter: { ...prev.letter, closingSignature },
            }))
          }
        />

        {/* 11. Final Screen */}
        <FinalSection
          mainGreeting={state.finalScreen.mainGreeting}
          closingMessage={state.finalScreen.closingMessage}
          signature={state.finalScreen.signature}
          onChangeMainGreeting={(mainGreeting) =>
            setState((prev) => ({
              ...prev,
              finalScreen: { ...prev.finalScreen, mainGreeting },
            }))
          }
          onChangeClosingMessage={(closingMessage) =>
            setState((prev) => ({
              ...prev,
              finalScreen: { ...prev.finalScreen, closingMessage },
            }))
          }
          onChangeSignature={(signature) =>
            setState((prev) => ({
              ...prev,
              finalScreen: { ...prev.finalScreen, signature },
            }))
          }
          onReturnToBeginning={() => navigateToSection('opening')}
        />
      </main>

      <footer className="border-t border-[#1E161A] py-8 px-4 sm:px-6 text-center text-xs text-[#A69994]">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-display text-base text-[#E7D3AA]">CHAPTER 18</span>
          <span>UI/UX Structure Prototype · 11 Sections</span>
        </div>
      </footer>
    </div>
  );
}
