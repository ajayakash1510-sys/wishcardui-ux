import { PrototypeState, SectionLink } from '../types/prototype';

export const SECTIONS: SectionLink[] = [
  { id: 'opening', number: '01', title: 'Opening Screen' },
  { id: 'our-story', number: '02', title: 'Our Story' },
  { id: 'photo-memories', number: '03', title: 'Photo Memories' },
  { id: 'little-wishes', number: '04', title: '18 Little Wishes' },
  { id: 'chapter-18', number: '05', title: 'A New Beginning' },
  { id: 'appreciation', number: '06', title: 'Things I Appreciate' },
  { id: 'inside-world', number: '07', title: 'Our Little Inside World' },
  { id: 'thank-you', number: '08', title: 'A Little Thank You' },
  { id: 'celebration', number: '09', title: 'Birthday Celebration' },
  { id: 'private-letter', number: '10', title: 'Private Birthday Letter' },
  { id: 'final-screen', number: '11', title: 'Final Screen' },
];

export function createInitialPrototypeState(): PrototypeState {
  return {
    opening: {
      subtitle: '',
      greeting: '',
    },
    timeline: [
      {
        id: 'milestone-1',
        dateOrYear: 'Since 3rd Standard',
        heading: 'Since 3rd Standard',
        description: '',
        imageDataUrl: null,
      },
      {
        id: 'milestone-2',
        dateOrYear: '9 April 2023',
        heading: 'Reconnection',
        description: '',
        imageDataUrl: null,
      },
      {
        id: 'milestone-3',
        dateOrYear: '8 May 2025',
        heading: 'Friendship Soft Launch',
        description: '',
        imageDataUrl: null,
      },
      {
        id: 'milestone-4',
        dateOrYear: '9 April 2026',
        heading: 'First Meet',
        description: '',
        imageDataUrl: null,
      },
      {
        id: 'milestone-5',
        dateOrYear: '18th Birthday',
        heading: '18th Birthday',
        description: '',
        imageDataUrl: null,
      },
    ],
    photos: [
      {
        id: 'photo-1',
        title: 'First Meet – 9 April 2026',
        caption: '',
        imageDataUrl: null,
      },
      {
        id: 'photo-2',
        title: 'Friendship Soft Launch – 8 May 2025',
        caption: '',
        imageDataUrl: null,
      },
      {
        id: 'photo-3',
        title: 'The Handwritten Letter',
        caption: '',
        imageDataUrl: null,
      },
      {
        id: 'photo-4',
        title: 'Cheta & His Chechiiiii',
        caption: '',
        imageDataUrl: null,
      },
    ],
    wishes: Array.from({ length: 18 }, (_, index) => {
      const num = index + 1;
      return {
        id: num,
        numberLabel: String(num).padStart(2, '0'),
        title: '',
        description: '',
        isOpen: false,
      };
    }),
    reflection: {
      message: '',
      imageDataUrl: null,
    },
    appreciations: Array.from({ length: 6 }, (_, index) => ({
      id: `appreciation-${index + 1}`,
      title: '',
      description: '',
    })),
    insideWorld: [
      { id: 'ref-1', label: 'Chechiiiii', description: '' },
      { id: 'ref-2', label: 'Winnieee', description: '' },
      { id: 'ref-3', label: 'Cheta', description: '' },
      { id: 'ref-4', label: 'Ms. Kindness', description: '' },
      { id: 'ref-5', label: 'Green Forest', description: '' },
      { id: 'ref-6', label: 'Random Conversations', description: '' },
      { id: 'ref-7', label: 'Little Memories', description: '' },
    ],
    thankYou: {
      message: '',
      imageDataUrl: null,
    },
    celebration: {
      greeting: '',
    },
    letter: {
      isOpen: false,
      heading: '',
      content: '',
      closingSignature: '',
    },
    finalScreen: {
      mainGreeting: '',
      closingMessage: '',
      signature: '',
    },
  };
}
