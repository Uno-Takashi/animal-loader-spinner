---
name: add-animal
description: Use when one animal is to be investigated and brought into animal-loader-spinner, from only its name ("add an axolotl", "look into X as a spinner", "is X a good candidate", "〇〇を追加して", "〇〇を調べて入れて", "次の動物を入れて"). The flow from the name to a merged spinner - which species it is, what is really known about its behavior, morphology and morphs, whether a loop of it reads at small size and differs from what is there, drawn alternatives for the owner, then the build with the skill add-species and an independent review. When the spec is already written, or for a change to existing art, use add-species directly.
---

# Add an animal (animal-loader-spinner)

From a name to a merged spinner. This skill decides **what is true, what is worth drawing and how it is seen**; the
skill `add-species` holds the rules for building it. One animal per run, one PR.

| §   | Stage             | Ends with                                                               |
| --- | ----------------- | ----------------------------------------------------------------------- |
| 0   | Intake            | The owner asked for this animal, and it is not there yet                |
| 1   | Identity          | One species: accepted name, synonyms, group, names in every language    |
| 2   | Behavior          | An evidence table; a signature behavior that was read about in a source |
| 3   | Body and mistakes | What must be drawn, what must not                                       |
| 4   | Morphs            | Up to 6 that exist, or only `normal`                                    |
| 5   | Fit               | It loops, reads at 16–32 px and in mono, and differs from the others    |
| 6   | Decision          | Build, change the plan, or stop with the reason                         |
| 7   | View and pose     | The posture the animal really holds; drawn alternatives when unclear    |
| 8   | Build             | `add-species` §0–§7                                                     |
| 9   | Review            | Three independent reviews, findings fixed                               |
| 10  | Finish            | Registry, changelog, PR, merge, report                                  |

Keep the notes of §1–§6 in a working directory outside the repository. What lasts goes into the species' spec.

## 0. Intake

- **Add only an animal the owner named or picked, or one Claude picked because the owner left the choice to it.** Asked for ideas instead, research several with §1–§5, show them
  with moving sketches, and wait for the choice.
- Look for it in `src/core/groups.ts`, `src/<group>/` and the tables in `README.md`. A relative that is there already
  is not a reason to stop, but §5 has to tell the two apart.
- A name can mean several species ("horned frog", "axolotl" as a pet and in the wild, "clownfish"). Take the one
  most people mean, and say so in the report. If two are equally likely, ask.

## 1. Identity

```bash
node .claude/skills/add-animal/scripts/names.mjs "Correlophus ciliatus"
```

It prints the accepted name, the synonyms and the common names in the languages of the catalog, from iNaturalist and
Wikipedia. Check that the class it prints is the animal's: an old name can now belong to something else. It misses trade
names (ウーパールーパー for the axolotl): add by hand what people in Japan call it.

- Search under **every** synonym: much of the literature is under the former name (_Rhacodactylus_ → _Correlophus_,
  _Hyla_ → _Dryophytes_). "None listed" does not mean that there are none: look at the synonyms in the Wikipedia article.
- Check that the papers are about the species that was chosen. Two names can be split only
  recently (moon jelly _Aurelia coerulea_ / _A. aurita_, octopus _Octopus sinensis_ / _O. vulgaris_); a study under the
  other name is evidence for a relative, not for this species.
- The group is the class people look it up under (woodlice are not insects). A new group is opened in this PR
  (AGENTS.md, "Adding a species").
- The legal status plays no part. CITES and the rules on keeping or trading an animal are about specimens, not about
  drawings: a regulated species is as welcome as any other, and there is nothing to look up or to report.

## 2. Behavior

List every behavior that could become a motion, then find what supports it. One row per behavior:

| Behavior | What moves, in which order | Who (sex, age, season, wild or captive) | How often, how fast | Meaning | Source | Grade |
| -------- | -------------------------- | --------------------------------------- | ------------------- | ------- | ------ | ----- |

Grades, written next to every statement:

- **read**: the passage was read in the source itself, about this species.
- **footage**: seen in a video of this species. Note the URL, how many animals, from which side, and whether it runs in
  real time.
- **abstract**: only the abstract was read.
- **excerpt**: seen only in a search result or a summary by a tool. Those can say what the page does not: open it.
- **relative**: about another species of the genus or the family.
- **none**: general knowledge, or no source found.

Rules:

- **For the signature behavior, that it exists and what it means need "read".** Its order, direction and speed may rest on
  "footage", or be a stylization; the spec then lists them under "What could not be confirmed". With less, look further,
  take another behavior as the signature, or stop at §6. Never raise a grade because the statement sounds right.
- Prefer papers, then museum, university and zoo pages, then encyclopedias. A keeper's forum shows where to look; it
  proves nothing about the wild.
- Papers say that something happens and how often, and seldom what it looks like. **Look for footage too**: Wikimedia
  Commons (`Category:Videos of <species>`), the supplementary movies of papers, aquariums and zoos. Look at it as a strip
  of frames.
- Find papers, check one, and read it. The text of an open-access paper can be had from Europe PMC when the journal's
  page cannot be opened:

  ```bash
  node .claude/skills/add-animal/scripts/source.mjs --search '"Correlophus ciliatus" AND jumping'  # papers, with their DOIs
  node .claude/skills/add-animal/scripts/source.mjs 10.1038/s41598-021-02033-4             # does it exist, and is it what is cited?
  node .claude/skills/add-animal/scripts/source.mjs 10.1038/s41598-021-02033-4 --find "aerial|orientation"   # the passages
  ```

  Otherwise try the site of the journal or of its society. A PDF is read with
  `uvx --from pdfminer.six pdf2txt.py <file>`, or as pages; numbers are often only in a figure, which has to be looked at.

- **Read what speaks against the plan too.** The crested gecko was going to turn in mid-air until the full text said
  that it does not change its orientation in the air; the turn moved to the push-off.
- When sources disagree (which sex beats the foam nest of a tree frog), say so in the spec and draw what both allow.
- Ask what the motion **means**. Distress or illness is not a loading indicator, and two signals with opposite meanings are two behaviors.
- Take numbers (beats per minute, angle, order of the feet) where they are given. A loop may slow or shorten them; the
  spec then says that it does.

Research on one animal is one job; do not split it into agents per question. What may run beside it is a second,
independent search for the signature behavior when the first found nothing above "abstract".

## 3. Body and mistakes

Write two lists, each line with its source:

- **Must be drawn**: what makes it this species in outline first, then in pattern. Count what people miscount: toes on
  each foot, legs, gills on each side, fins, tail segments.
- **Must not be drawn**: what is often drawn wrong (eyelids on an animal without them, gills on top of the head, two
  vocal sacs instead of one), parts of the other sex or of a relative, and behavior the sources do not have.

Then answer: **where does it spend its time, in which posture, and from which side do people see it?** The view in §7
follows from the answer, not from what is easy to draw.

## 4. Morphs

- Only morphs that exist, each with a source; the wild type or the most common form first. Six at most, and `normal`
  alone is fine for a wild animal. When there are more, take the ones that are best known in Japan and easiest to tell
  apart at small size.
- A morph changes colors and pattern, not the shape. Sexes and life stages of the wild type are the exception
  (`add-species`, "Rules for morphs"). Breeds that differ in shape need the owner's decision.
- Write down the eye color of each morph: leucistic, albino and young animals differ there.
- Check what a trade name means in this species, in Japanese too: a yellow axolotl is a ゴールデンアルビノ, and the plain
  アルビノ is a white one.

## 5. Fit

Compare with the behaviors in the tables of `README.md` and answer each in a sentence:

1. **Loop**: does the motion come back to its first pose by itself? If it goes one way (running off, dropping the
   tail), how does it return without a jump or a visible reset?
2. **Small**: which outline and which motion are left at 16–32 px?
3. **Mono**: does it still read as a silhouette? A change of color alone does not.
4. **Different**: which spinner is closest, and what tells them apart? The same motion in a similar outline is a no.
5. **Calm**: no flashing. Something fast (a bee's waggle at 13 Hz) has to be slowed.
6. **Frame**: does it stay inside while it moves? A jump works when the view follows the animal.
7. **Pleasant**: self-injury, distress and prey being killed are out. Animals many people dislike are the owner's call.

## 6. Decision

- **Build** when the signature behavior has the evidence §2 asks for and every answer in §5 holds.
- **Change the plan** when another behavior of the same animal does better. Say what changed and why.
- **Stop** when neither exists. Report what was looked for, and offer the closest animal that would work.

Ask the owner only for what is theirs: which of two equal species, an animal many people dislike, breeds of
different shape, a new group whose name is not obvious. Give the finding and a recommendation, and put the question in
a paragraph of its own.

## 7. View and pose

Settle it before the spec is written: changing the view later means drawing everything again. The crested gecko was
first drawn on a horizontal branch, and was redrawn because it is an animal that clings to walls and trunks.

- There is one artwork for all behaviors, so one view. The signature behavior decides it; prefer a second behavior that
  reads from the same side to one that needs another.
- If §3 gives one clear answer, use it.
- If two views are defensible, **draw both and let the owner pick**: rough SVG with the signature motion, in color on
  light and in mono on dark, and at 32 px, side by side on one private page (an artifact), with one sentence each on
  what it shows best and what it costs. Offer 2–3, with a recommendation.
- **What footage shows from the chosen side decides how each part moves.** Look at the frames part by part before
  drawing: the axolotl's six gills were first all shortened alike, while on film the top pair stands up and stays long
  and only the lowest disappears behind the head.
- Look at the neighbors: 30 animals from above in the same pose are hard to tell apart.

## 8. Build

Follow `add-species` from §0 to §7. What the research adds to it:

- The spec takes over the lists of §3, the sources with what was read in each, and **"What could not be confirmed"**:
  every statement graded below "read" that the drawing relies on, and every stylization (order, timing, posture).
- The descriptions in the metadata claim only what is graded "read". So does the name of a behavior.
- The motion is looked at as a strip, not frame by frame from memory:

  ```bash
  pnpm run capture --story <group>-<name>--playground --args "behavior:<id>" --args "behavior:<id>;variant:mono" \
    --out .captures --name <id> --no-video --at 0,0.2,0.4,0.6,0.8,1 --sheet     # .captures/<id>-sheet.png
  ```

  A row for each `--args`; more rows with the dark page and small sizes are in `add-species` §6.

  Take steps of 0.05 s where something happens, and look for what the owner has sent back before:

  | Seen before                                                          | Look for                                                 |
  | -------------------------------------------------------------------- | -------------------------------------------------------- |
  | Feet that slide over the ground (Schlegel's Japanese gecko)          | A foot that carries weight keeps its place on the ground |
  | A run that starts over (Japanese five-lined skink)                   | The way back is part of the loop                         |
  | A body that bends like a bow while it rolls (crocodile)              | The body keeps the shape it has in the animal            |
  | A head that flips over (hognose snake)                               | A turn has in-between poses that are real                |
  | Dark rims around a closed eye (leopard gecko)                        | What lies under a moving part does not show at its edge  |
  | A silhouette that falls apart in mono (axolotl)                      | A paper-colored line ends inside the shape               |
  | Two mouths while one fades into the other (axolotl)                  | One shape turns into the other                           |
  | A tail that is still hooked after the feet have left (crested gecko) | Contacts end and begin in the order the spec gives       |

## 9. Review

Someone who did not draw it looks for what is wrong, in three separate reviews that do not see each other's findings or
your own opinion of the result:

1. **Biology**: the spec against its sources, opened again, and the drawing and the texts against the spec.
2. **Motion**: the rendered frames of every behavior, over the seam of the loop, in mono, and at 16–24 px
   (one sheet: `add-species` §6).
3. **Code and tests**: the rules of `add-species`, and whether the tests fail when a requirement is broken (try it in a
   copy).

Check each finding yourself before acting on it, fix what holds, and look at the frames again.

## 10. Finish

`add-species` §8 and §9: the registry with the translations of the catalog, the line in `CHANGELOG.md`, the PR with a
video. Merge when CI is green, if the owner allowed merging.

Report to the owner: the animal and its behaviors, a picture, what the sources do not confirm, what was stylized, and
what was not checked (Safari and Firefox).
