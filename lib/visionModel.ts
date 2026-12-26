// This dimensionless teaching index is not a photoreceptor membrane voltage or a clinical measure.
export const visionParameters = ["luminance", "contrast"] as const;
export const visionDirections = ["up", "down", "same"] as const;
export type VisionParameter = typeof visionParameters[number];
export type VisionDirection = typeof visionDirections[number];
export type VisionInputs = Readonly<Record<VisionParameter, number>>;
export type VisionPrediction = Readonly<{ baseline: VisionInputs; target: VisionParameter; expected: VisionDirection }>;

function valid(inputs: VisionInputs) {
  return visionParameters.every(key => Number.isInteger(inputs[key]) && inputs[key] >= 0 && inputs[key] <= 100);
}
export function visualIndex({luminance,contrast}: VisionInputs) {
  return Math.max(0, Math.min(100, Math.round((Math.log10(luminance + 1) / 2.01) * 65 + contrast * .35)));
}
export function evaluateVisionTrial(prediction: VisionPrediction, trial: VisionInputs) {
  const { baseline, target, expected } = prediction;
  const fixed = target === "luminance" ? "contrast" : "luminance";
  if (!valid(baseline) || !valid(trial) || baseline[fixed] !== trial[fixed] || baseline[target] === trial[target]) return null;
  const from = visualIndex(baseline), to = visualIndex(trial);
  const actual: VisionDirection = to === from ? "same" : to > from ? "up" : "down";
  return { baseline:{...baseline}, trial:{...trial}, target, expected, from, to, actual, matched:actual === expected } as const;
}
