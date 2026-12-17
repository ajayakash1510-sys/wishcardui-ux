export interface TimelineMilestone {
  id: string;
  dateOrYear: string;
  heading: string;
  description: string;
  imageDataUrl: string | null;
}

export interface PhotoMemoryCard {
  id: string;
  title: string;
  caption: string;
  imageDataUrl: string | null;
}

export interface WishItem {
  id: number;
  numberLabel: string;
  title: string;
  description: string;
  isOpen: boolean;
}

export interface AppreciationCard {
  id: string;
  title: string;
  description: string;
}

export interface InsideWorldItem {
  id: string;
  label: string;
  description: string;
}

export interface PrototypeState {
  opening: {
    subtitle: string;
    greeting: string;
  };
  timeline: TimelineMilestone[];
  photos: PhotoMemoryCard[];
  wishes: WishItem[];
  reflection: {
    message: string;
    imageDataUrl: string | null;
  };
  appreciations: AppreciationCard[];
  insideWorld: InsideWorldItem[];
  thankYou: {
    message: string;
    imageDataUrl: string | null;
  };
  celebration: {
    greeting: string;
  };
  letter: {
    isOpen: boolean;
    heading: string;
    content: string;
    closingSignature: string;
  };
  finalScreen: {
    mainGreeting: string;
    closingMessage: string;
    signature: string;
  };
}

export interface SectionLink {
  id: string;
  number: string;
  title: string;
}
