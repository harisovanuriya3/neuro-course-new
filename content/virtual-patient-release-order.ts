import type { VirtualPatientScenario, VirtualPatientStage } from "./virtual-patients";

// Apply once to new cases before first publication; saved attempts store indices.
export function orderFreshPatientChoices(scenario: VirtualPatientScenario): VirtualPatientScenario {
  let state = 0x62b17e21;
  for (const ch of scenario.id) state = Math.imul(state ^ ch.charCodeAt(0), 0x45d9f3b);
  if (!state) state = 1;
  const next = () => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    return state >>> 0;
  };
  let positions = [1, 0, 2, 2, 1, 0];
  for (let attempt = 0; attempt < 48; attempt++) {
    const trial = Array.from({ length: 6 }, () => next() % 3);
    if (new Set(trial).size !== 3 ||
        trial.slice(0, 3).every((value, index) => value === trial[index + 3]) ||
        trial.some((value, index) => index >= 2 && value === trial[index - 1] && value === trial[index - 2])) {
      continue;
    }
    positions = trial;
    break;
  }
  return {
    ...scenario,
    stages: scenario.stages.map((stage, index) => {
      const right = stage.options[stage.correctOption];
      const other = stage.options.filter((_, j) => j !== stage.correctOption);
      if ((next() & 1) === 1) other.reverse();
      const correctOption = positions[index];
      other.splice(correctOption, 0, right);
      return { ...stage, options: other as VirtualPatientStage["options"], correctOption };
    }),
  };
}
