// Compound: every tuning number and word list in one place. Four rounds, each a theme with
// eight tiles that hide four real compound words. A compound is two tiles joined, first then
// second, and its meaning is shown when it is found.

export const SPARKS_PER_ROUND = 3;
export const POINTS_PER_COMPOUND = 100;
export const BONUS_PER_SPARK = 50;

export const ROUNDS = [
  {
    theme: 'Sky',
    tiles: ['SUN', 'FLOWER', 'MOON', 'LIGHT', 'STAR', 'FISH', 'FIRE', 'FLY'],
    compounds: [
      { parts: ['SUN', 'FLOWER'], word: 'SUNFLOWER', meaning: 'a tall flower that turns to face the sun' },
      { parts: ['MOON', 'LIGHT'], word: 'MOONLIGHT', meaning: 'the light of the moon at night' },
      { parts: ['STAR', 'FISH'], word: 'STARFISH', meaning: 'a sea animal shaped like a star' },
      { parts: ['FIRE', 'FLY'], word: 'FIREFLY', meaning: 'a beetle that glows in the dark' },
    ],
  },
  {
    theme: 'Home',
    tiles: ['KEY', 'BOARD', 'BOOK', 'SHELF', 'DOOR', 'BELL', 'BED', 'ROOM'],
    compounds: [
      { parts: ['KEY', 'BOARD'], word: 'KEYBOARD', meaning: 'the keys you type on' },
      { parts: ['BOOK', 'SHELF'], word: 'BOOKSHELF', meaning: 'a shelf that holds books' },
      { parts: ['DOOR', 'BELL'], word: 'DOORBELL', meaning: 'a bell you ring at the door' },
      { parts: ['BED', 'ROOM'], word: 'BEDROOM', meaning: 'the room you sleep in' },
    ],
  },
  {
    theme: 'Nature',
    tiles: ['BUTTER', 'FLY', 'RAIN', 'BOW', 'SNOW', 'MAN', 'GRASS', 'HOPPER'],
    compounds: [
      { parts: ['BUTTER', 'FLY'], word: 'BUTTERFLY', meaning: 'a flying insect with bright wings' },
      { parts: ['RAIN', 'BOW'], word: 'RAINBOW', meaning: 'colours in the sky after rain' },
      { parts: ['SNOW', 'MAN'], word: 'SNOWMAN', meaning: 'a man made of snow' },
      { parts: ['GRASS', 'HOPPER'], word: 'GRASSHOPPER', meaning: 'an insect that hops through grass' },
    ],
  },
  {
    theme: 'Sea & Sky',
    tiles: ['SEA', 'SHELL', 'JELLY', 'FISH', 'SAND', 'CASTLE', 'DRAGON', 'FLY'],
    compounds: [
      { parts: ['SEA', 'SHELL'], word: 'SEASHELL', meaning: 'the hard shell of a sea animal' },
      { parts: ['JELLY', 'FISH'], word: 'JELLYFISH', meaning: 'a soft sea animal that stings' },
      { parts: ['SAND', 'CASTLE'], word: 'SANDCASTLE', meaning: 'a castle built from sand' },
      { parts: ['DRAGON', 'FLY'], word: 'DRAGONFLY', meaning: 'a long thin insect with four wings' },
    ],
  },
];

export const PALETTE = {
  backdrop: '#141a2e',
  panel: '#1e2740',
  tile: '#2b3a5e',
  tileHot: '#f2c94c',
  tileFound: '#2e7d4f',
  tileWrong: '#c0392b',
  text: '#eef1f5',
  muted: '#93a0bd',
  accent: '#f2c94c',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

/** Where the best score is kept between visits (this browser only). */
export const BEST_KEY = 'compound.best';
