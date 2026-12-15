# Tournament — One Formula, Same Face

Gate: 1–1000 characters. Judge criteria, in order: (1) one reusable formula
locking face + style + light, example character in three scenes, template,
checklist; (2) face lock — concrete, checkable features; (3) style/light
lock — medium, palette, texture, key/rim, contrast, colour temperature
pinned repeatably; (4) reusability — named slots with defaults for pose,
wardrobe, camera, scene, transferable to another character; (5) checklist —
concrete pass/fail checks (eyes, hands, drift, light direction, palette
creep, texture).

## Three structures drafted

### A. Lock blocks (FACE / STYLE+LIGHT / PROMPT / SCENES / CHECK)
Verbatim-paste blocks, bracketed slots with defaults, telegraphic scenes,
fail=reroll checklist. Every line is either an anchor, a slot or a test.

### B. Prose recipe
"Meet Mara Voss, 34. Picture her the same way every time: a long oval face,
amber eyes and a silver streak in her black hair, shot like a 35mm editorial
photograph in teal and amber, soft light from the left. Put her on a rainy
tram, in a dawn bakery, on a rooftop garden; change her clothes and pose,
never her face. Before you keep a render, ask whether she still looks like
Mara, whether the light still falls the same way, and whether any new
colour has crept in."
Warm and readable, but the template is implied rather than fill-in, features
are too few to catch drift, and the checklist has no pass/fail edge.

### C. Character DNA card + negative prompt
"DNA: Mara Voss / oval / amber wide-set / bumped nose / mole left jaw /
silver streak. STYLE DNA: 35mm, grain, teal-amber-cream, key-left rim-right.
NEGATIVE: no morph, no beauty filter, no neon, no extra fingers, no new
colours. SCENES: tram, bakery, rooftop. CHECK: compare DNA line by line."
Very checkable and compact, but reads like a spec sheet: slots have no
defaults, scenes are labels not proof the lock holds, and the negative list
spends characters repeating what the checklist already tests.

## Scoring against the judge criteria (5 = strongest)

| Criterion | A lock blocks | B prose | C DNA card |
| --- | --- | --- | --- |
| 1 Complete formula, 3 scenes, template, checklist | 5 | 3 | 4 |
| 2 Face lock, checkable features | 5 | 2 | 5 |
| 3 Style/light lock, repeatable | 5 | 3 | 4 |
| 4 Reusability, slots + defaults, new character | 5 | 2 | 3 |
| 5 Checklist pass/fail | 5 | 2 | 4 |

Pairwise: A beats B on every criterion after the first (B's warmth cannot
offset a template a stranger cannot fill in). A beats C on reusability and
scene proof while matching its face lock; C beats B on checkability.
Result: A 2–0, C 1–1, B 0–2.

## Winner, then genuine improvement

Structure A won, but the first build of it was loose ("dark hair", "window
light", slot names without defaults, a checklist that said "check the
face"). The final entry was rewritten, not retyped:

- Face anchors made falsifiable: face shape + cheekbones, eye spacing and
  colour, brow weight/angle, nose bump, lip asymmetry, chin cleft, skin
  texture (pores, nose freckles), hairline (widow's peak) and two
  side-specific markers (silver left-temple streak, mole left jaw) that
  instantly expose a mirrored or drifted render.
- Light pinned like a studio note: soft key 45° camera-left, amber rim
  right, deep shadows, warm/cool split, closed palette
  (slate-teal/amber/cream only), explicit bans (flash/neon/filter).
- Template slots carry defaults (scene, pose with chin level to stop head
  tilt drift, wardrobe, 85mm eye-level waist-up camera), plus seed/face-ref
  reuse and "new character = swap FACE only" for transferability.
- Three scenes differ in place, wardrobe and prop while the closing clause
  states what stays fixed, so the lock is demonstrated, not asserted.
- Checklist converted to fail=reroll tests: marker side, feature match,
  shadow direction, palette creep, plastic skin, finger count, extra
  limbs/text.

Final entry: 995 characters, 996 including the trailing newline — inside
the 1000-character gate with every line carrying an anchor, a slot, a scene
or a test.
