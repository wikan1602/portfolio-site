// A synthetic pulse (PPG) recording and the filter that cleans it. Everything the
// hero shows, including the peak counts, is computed here. Nothing is patient data.

const RATE = 50; // samples per second
export const SECONDS = 12;
const N = RATE * SECONDS;

// Seeded so the server and every rebuild draw the same recording.
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const gauss = (x: number, mid: number, width: number) => Math.exp(-(((x - mid) / width) ** 2));

function record() {
  const rand = mulberry32(1602);
  const beats: number[] = [];
  for (let t = 0.1; t < SECONDS - 0.5; t += 0.8 + (rand() - 0.5) * 0.12) beats.push(t);

  const raw = Array.from({ length: N }, (_, i) => {
    const t = i / RATE;
    // Each beat is a systolic peak followed by the smaller dicrotic wave.
    const pulse = beats.reduce(
      (sum, b) => sum + gauss(t - b, 0.18, 0.09) + 0.38 * gauss(t - b, 0.44, 0.1),
      0,
    );
    const drift = 0.42 * Math.sin(2 * Math.PI * 0.13 * t + 0.6);
    const movement = 0.5 * gauss(t, 4.1, 0.35) - 0.45 * gauss(t, 8.7, 0.4);
    return pulse + drift + movement + (rand() - 0.5) * 0.85;
  });
  return { raw, beats: beats.length };
}

function smooth(signal: number[], seconds: number) {
  const sigma = seconds * RATE;
  const reach = Math.ceil(sigma * 3);
  return signal.map((_, i) => {
    let sum = 0;
    let weight = 0;
    for (let k = -reach; k <= reach; k++) {
      const v = signal[i + k];
      if (v === undefined) continue;
      const w = Math.exp(-(k * k) / (2 * sigma * sigma));
      sum += v * w;
      weight += w;
    }
    return sum / weight;
  });
}

// Band-pass: remove the slow drift, then the fast noise.
function filter(signal: number[]) {
  const drift = smooth(signal, 0.45);
  return smooth(signal.map((v, i) => v - drift[i]), 0.08);
}

// The same detector runs on both signals: any local maximum half a standard
// deviation above the mean counts as a beat.
function findPeaks(signal: number[]) {
  const mean = signal.reduce((a, b) => a + b, 0) / signal.length;
  const sd = Math.sqrt(signal.reduce((a, b) => a + (b - mean) ** 2, 0) / signal.length);
  const peaks: number[] = [];
  for (let i = 1; i < signal.length - 1; i++) {
    if (signal[i] > mean + sd / 2 && signal[i] > signal[i - 1] && signal[i] >= signal[i + 1]) peaks.push(i);
  }
  return peaks;
}

export const VIEW = { width: 1200, height: 260 };

function trace(signal: number[]) {
  const min = Math.min(...signal);
  const max = Math.max(...signal);
  const pad = 34;
  const x = (i: number) => (i / (N - 1)) * VIEW.width;
  const y = (v: number) => VIEW.height - pad - ((v - min) / (max - min)) * (VIEW.height - pad * 2);
  const peaks = findPeaks(signal);
  return {
    path: signal.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(0)} ${y(v).toFixed(0)}`).join(""),
    peaks: peaks.map((i) => ({ x: Math.round(x(i)), y: Math.round(y(signal[i])) })),
  };
}

const recording = record();

export const pulse = {
  beats: recording.beats,
  raw: trace(recording.raw),
  clean: trace(filter(recording.raw)),
};
