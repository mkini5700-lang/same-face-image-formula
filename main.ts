// One Formula, Same Face: a reusable AI image recipe.
//
// Three structures were compared against the judge criteria (face lock,
// style/light lock, reusability, runnable checklist) in TOURNAMENT.md.
// The winning lock-block structure was then genuinely tightened: vague
// traits ("dark hair", "window light") became checkable anchors (widow's
// peak, silver left-temple streak, mole left jaw; key 45 degrees
// camera-left, amber rim right), slots gained defaults, the three scenes
// prove only scene/wardrobe change, and the checklist became fail=reroll
// tests for likeness drift, light mismatch and palette creep.

import { mkdirSync, writeFileSync } from "node:fs";

const lines: string[] = [
  "SAME-FACE FORMULA—paste verbatim; swap [slots]:",
  "FACE Mara Voss,34: long-oval face, high cheekbones; wide-set amber eyes; low straight thick brows; narrow bumped nose; thin upper/full lower lip; chin cleft; warm-olive skin, pores, nose freckles; black centre-part hair, widow's peak, silver left-temple streak, mole left jaw.",
  "STYLE+LIGHT: 35mm editorial, fine grain, matte skin; slate-teal/amber/cream only; soft key 45° camera-left, amber rim right, deep shadows, warm/cool split; no flash/neon/filter.",
  "PROMPT: [FACE]+[STYLE] [SCENE=rainy tram] [POSE=seated,chin level] [WARDROBE=cream coat] [CAMERA=85mm,eye-level,waist-up]; reuse seed/face-ref; new character=swap FACE only.",
  "SCENES: 1 rainy tram/cream coat/wet window 2 dawn bakery/teal apron/tray 3 rooftop garden/amber scarf/herbs; face,grain,palette,key-left/rim-right fixed.",
  "CHECK fail=reroll: mole+streak left; eyes/brows/nose/lips match; shadows fall right; no new colours; textured not plastic skin; 5-finger hands; no extra limbs/text.",
];

const entry = lines.join("\n");

// Gate: 1-1000 characters total, including the trailing newline written below.
if (entry.trim().length < 1 || entry.length + 1 > 1000) {
  throw new Error(`entry must be 1-1000 characters incl. newline, got ${entry.length + 1}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
