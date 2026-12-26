export const NET_EASE = 0.14;
export const OUTER_RANGE = { lo: 0.06, hi: 0.94 };
export const INNER_CROSS_AMPLITUDE = 0.22;
export const TOP_BOTTOM_AMPLIFY = 1.35;
export const INNER_V_MAIN_AMPLITUDE = 0.55;

export function clamp(value, low, high) {
  return Math.max(low, Math.min(high, value));
}

export function lerp(start, end, progress) {
  return start + (end - start) * progress;
}
