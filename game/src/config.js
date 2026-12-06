// Shared constants for Ada and the Bottled Weather: canvas size, clock,
// item catalogue, objectives and the true counts shown on the footer strip.
export const CANVAS_W = 1280;
export const CANVAS_H = 720;
export const DAWN_MINUTES = 360; // 06:00, in minutes after midnight
export const START_MINUTES = 230; // 03:50

export const SCENE_NAMES = {
  stall: "Gran's Floating Stall",
  dock: 'Canal Dock',
  lighthouse: 'Lighthouse Steps',
};

// Every distinct inventory item in the game. Eight in total: the footer
// strip, the inventory strip and this catalogue must always agree.
export const ITEMS = {
  'lantern-oil': { name: 'Lantern Oil', short: 'Oil', color: '#e8a33d', detail: 'Thick amber oil. Gran wrote: oil, never water.' },
  'empty-bottle': { name: 'Empty Bottle', short: 'Bottle', color: '#7fd4d8', detail: 'A clean glass bottle, waiting for weather.' },
  'brass-key': { name: 'Brass Key', short: 'Key', color: '#d9b45b', detail: 'A heavy brass key, warm from the crate.' },
  'tide-chart': { name: 'Tide Chart', short: 'Chart', color: '#e8e0c8', detail: "Brine's chart. Pencil note: storm first, then dawn." },
  'gull-feather': { name: 'Gull Feather', short: 'Feather', color: '#f2f2ea', detail: 'A white gull feather. Gran kept one in her apron.' },
  'sun-crystal': { name: 'Sun Crystal', short: 'Crystal', color: '#ffd94d', detail: 'A crystal that holds yesterday afternoon.' },
  'storm-bottle': { name: 'Storm Bottle', short: 'Storm', color: '#5b7fa6', detail: 'A bottle of bottled thunder, humming low.' },
  'bottled-sunlight': { name: 'Bottled Sunlight', short: 'Sunlight', color: '#ffe27a', detail: 'Sun crystal sealed in glass. It glows softly.' },
};

export const ITEM_ORDER = [
  'lantern-oil',
  'empty-bottle',
  'brass-key',
  'tide-chart',
  'gull-feather',
  'sun-crystal',
  'storm-bottle',
  'bottled-sunlight',
];

// Footer-strip counts: scenes x puzzles x items x characters x endings.
export const GAME_COUNTS = { scenes: 3, puzzles: 4, items: 8, characters: 2, endings: 2 };

export const OBJECTIVES = [
  { id: 'shutter', label: 'Oil the stall shutter open' },
  { id: 'gate', label: 'Unlock the canal gate' },
  { id: 'lantern', label: "Relight Brine's tide-lantern" },
  { id: 'lamp', label: 'Light the lighthouse lamp' },
  { id: 'open', label: 'Reopen the stall before dawn' },
];

export function formatClock(minutes) {
  const h = String(Math.floor(minutes / 60)).padStart(2, '0');
  const m = String(minutes % 60).padStart(2, '0');
  return `${h}:${m}`;
}
