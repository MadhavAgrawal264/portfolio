export type PlaygroundTag = 'Interactive' | 'Shaders' | 'Type' | 'Ambient';

export interface PlaygroundSketch {
  id: string;
  title: string;
  subtitle: string;
  hint: string;
  tags: PlaygroundTag[];
  featured?: boolean;
}

export const PLAYGROUND_SKETCHES: PlaygroundSketch[] = [
  {
    id: 'ink-fluid',
    title: 'Ink Eddy Field',
    subtitle: 'Curl-driven ink filaments dispersing across cold-press paper.',
    hint: 'Move pointer to stir • Click to drop',
    tags: ['Interactive', 'Shaders'],
    featured: true,
  },
  {
    id: 'sliced-type',
    title: 'Sliced Type',
    subtitle: 'Horizontal typographic bands displaced by spring pointer velocity.',
    hint: 'Sweep horizontally across letters',
    tags: ['Interactive', 'Type'],
  },
  {
    id: 'monsoon-ripples',
    title: 'Monsoon Ripples',
    subtitle: 'Overlapping wave interference rings in Rajasthani indigo.',
    hint: 'Click anywhere to trigger concentric drops',
    tags: ['Interactive', 'Shaders'],
  },
  {
    id: 'orbital-flock',
    title: 'Orbital Constellation',
    subtitle: 'Particle swarm orbiting a damped cursor attractor in depth.',
    hint: 'Move pointer to shift orbital gravity',
    tags: ['Interactive', 'Ambient'],
  },
  {
    id: 'block-loom',
    title: 'Block-Print Loom',
    subtitle: 'Generative quarter-circle geometric tiles rotating in quiet cadence.',
    hint: 'Click a tile to flip rotation phase',
    tags: ['Ambient', 'Interactive'],
  },
  {
    id: 'split-flap',
    title: 'Split-Flap Board',
    subtitle: 'Mechanical departure board cycling Rajasthan routes and studio notes.',
    hint: 'Click board to cycle next destination',
    tags: ['Type', 'Ambient'],
  },
];
