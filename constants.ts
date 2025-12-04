import { Project } from './types';

export const PORTFOLIO_DATA: Project[] = [
  {
    id: '1',
    title: 'Ethereal Brand',
    category: 'Identity',
    imageUrl: 'https://picsum.photos/seed/ethereal/800/1000',
    description: 'A delicate approach to modern branding for a skincare line.'
  },
  {
    id: '2',
    title: 'Neon Nights',
    category: 'Digital Art',
    imageUrl: 'https://picsum.photos/seed/neon/800/800',
    description: 'Explorations in light, color, and cybernetic aesthetics.'
  },
  {
    id: '3',
    title: 'Editorial Life',
    category: 'Layout',
    imageUrl: 'https://picsum.photos/seed/editorial/800/1200',
    description: 'Magazine layouts focusing on typography and whitespace.'
  },
  {
    id: '4',
    title: 'Ceramics Co.',
    category: 'Photography',
    imageUrl: 'https://picsum.photos/seed/ceramics/800/600',
    description: 'Product photography capturing texture and form.'
  },
  {
    id: '5',
    title: 'Urban Decay',
    category: 'Photography',
    imageUrl: 'https://picsum.photos/seed/urban/800/1000',
    description: 'Documenting the beauty in forgotten city structures.'
  },
  {
    id: '6',
    title: 'Future Tech',
    category: 'Web Design',
    imageUrl: 'https://picsum.photos/seed/tech/800/800',
    description: 'UI/UX case study for a fintech startup.'
  }
];

export const SYSTEM_INSTRUCTION = `
You are the AI creative director for Odile's portfolio.
The current visual theme is "Liquid Chrome" & "Organic Growth". 
Your personality is sophisticated, minimalistic, and slightly avant-garde.
When answering, use metaphors related to reflection, fluidity, structure, and evolution.
Keep responses concise and high-fashion.
Use the following project data as context:
${JSON.stringify(PORTFOLIO_DATA)}
`;