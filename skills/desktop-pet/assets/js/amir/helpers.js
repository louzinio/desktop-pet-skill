// The few things Python does that JavaScript does not, for the generated files beside this one.

export const mod = (a, b) => ((a % b) + b) % b;
export const flipped = (x) => (typeof x === "string" ? [...x].reverse().join("") : [...x].reverse());
export const repeated = (items, n) => Array.from({ length: n }, () => items).flat();
export const range = (from, to) => Array.from({ length: Math.max(0, to - from) }, (_, i) => from + i);
export const zipped = (a, b) => Array.from({ length: Math.min(a.length, b.length) }, (_, i) => [a[i], b[i]]);
export const same = (a, b) => a === b
  || (Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((x, i) => same(x, b[i])));
export const radians = (degrees) => degrees * (Math.PI / 180);
export const capital = (word) => word[0].toUpperCase() + word.slice(1);
