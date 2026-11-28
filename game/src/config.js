// Dappled Light: a slow forest-firefly bedtime puzzle. One session, one puzzle:
// turn the rings, settle them, watch the wood grow darker and quieter,
// and close with a short breathing cue. No score, no timer, no fail state.
export const TITLE = 'Dappled Light';
export const TAGLINE = 'Turn the canopy rings until the pools of evening light settle over the leaves.';
export const MECHANIC = 'light-patches';
export const RING_COUNT = 3;
export const MARKS_PER_RING = [8, 8, 12];
export const TOLERANCE = 0.09;
export const PALETTE = {
  skyTop: '#1d3320', skyBot: '#08130a', ring: '#4d7a45',
  mark: '#ffe9a8', glow: '#fff0b0', text: '#e4f2d8', leaf: '#6fa055',
};
export const PAD_BASE = [130.81, 196.0];
export const BREATH = { inhale: 4, exhale: 7, cycles: 3 };
export const STEP = 1 / 60;
