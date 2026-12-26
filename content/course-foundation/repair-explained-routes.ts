import type { BranchingTest } from "../tests";
import { browserLegacyRevision } from "../../lib/tests/savedAttempt";

const affected = new Set([4, 5, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25]);

// Keep all wording and scoring keys unchanged. Only the successful corrective edge changes.
export function repairExplainedRoutes(active: BranchingTest, moduleId: number): BranchingTest {
  if (!affected.has(moduleId)) return active;
  const previous = active.revisions?.current ?? browserLegacyRevision;
  const current = `route-complete-m${moduleId}-r1`;
  if (previous === current) return active;

  const corrective = active.nodes["justification:corrective"];
  const main = active.nodes["justification:main"];
  const index = active.mainIds.indexOf("justification:main");
  const next = active.mainIds[index + 1];
  const nextNode = active.nodes[next];
  if (
    !main || main.type !== "question" || main.level !== "main" || index < 0 ||
    !corrective || corrective.type !== "question" || corrective.level !== "corrective" ||
    corrective.competency !== main.competency || corrective.onCorrect !== "end" ||
    next !== "evidence:control:main" || !nextNode || nextNode.type !== "question" ||
    nextNode.level !== "main" || main.onCorrect !== next ||
    Object.hasOwn(active.revisions?.archived ?? {}, previous) ||
    Object.hasOwn(active.revisions?.archived ?? {}, current)
  ) {
    throw new Error(`Unrecognized explained-test source graph for module ${moduleId}`);
  }

  return {
    ...active,
    nodes: { ...active.nodes, [corrective.id]: { ...corrective, onCorrect: next } },
    revisions: {
      current,
      archived: { ...active.revisions?.archived, [previous]: active },
    },
  };
}
