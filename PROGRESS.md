# v17 story films and vocabulary in Level 36

Both legacy bread/water/book sequences now have a film. The child reaches for
each item and uses it in the order given by the sentences. The two stories keep
their existing IDs, card order and optional narration. The card renderer selects
the corresponding film still only inside those stories. The same picture IDs in
other levels still refer to the regular exercise pictures.

Four new stories cover a bird building a nest, a mouse opening a door, a worm
crawling under a leaf and a hat blown into a puddle. They use 25 additional word
forms in context, bringing the alphabetic inventory to 175. Four complete
optional story recordings use the pinned Piper Thorsten High model and existing
settings (length scale 1.5, added 0.3-second sentence pause). 658 active clips,
including 76 previous human recordings and 557 optional readings. Atlas j adds
nine original picture book sprites. Source prompt and checksum are logged in
docs/illustration-sources.json. The 10 WebP atlases total 2,922,338 bytes.

Level 36 now has 15 stories, with nine short animated rewards. The three
answer cards use the film's exact scene poses and the same stills are shown in
reduced motion. Three stories still fill one round. New stories use the existing
practice selection, so later rounds vary. Curriculum 16 offers the addition to
completed readers and preserves earned rewards, ordering slots, existing story
IDs and the local profile storage key. New expressions count as contextual
exposure in the reading report. Contextual success does not award standalone
word recognition. Full texts: docs/curriculum/STORIES-V17.txt.

Prepared media with `python3 scripts/prepare_illustrations.py --only j` and
`/workspace/kalulu-tools/tts/bin/python scripts/prepare_reading_audio.py --utterances-only`.
The external Python environment uses piper-tts==1.4.2, and the downloaded model
and config matched scripts/tts-settings.json. Existing recorded audio bytes
were preserved. `python3 scripts/audit_audio.py` checked all 658 active MP3s.
`node --test tests/*.test.mjs` passed 113 tests. `python3 scripts/build.py`
validated assets and made a 712-file package under 14 MB. Visually reviewed all
six added films' cards at phone card size. Chromium uses a preview at port 8071
because the previous listener on 8070 returned an empty reply. A temporary copy
of the browser runners outside Git changes only the preview port. The story
checks inspect all stories at 320, 390 and 768 pixels, complete the six added
films and compare their matching poses. Older all-level test fixtures needed
more rounds to cover 15 stories. The story button test scrolls to the center
to avoid fractional clipping at the viewport edge.

All 16 Chromium suites passed. Commands: `node tests/<suite>.cjs` for the
suite list in docs/verification/v17-browser-matrix.json, using the port override
described above. The finished film suite replays the original dog, frog and cat
and verifies the two meal and four new films against the matching cards and
captions. It also checks optional playback of new narration. These are touch
and viewport browser tests. Testing on a physical phone remains useful.

Published on 2026-12-02 at https://patrickjendritza.com/phonics-lab/?v=17.0.0 .
Source commit 10af9cee80ee31a9af5e9dc186db4498c6dd6fd4 on main and
expand-story-vocabulary. Deployment commit 1e028a1955d3e2a667bc6a64af7e8fbd392f52ed.
Ran a clean build and `python3 scripts/publish.py --checkout
/workspace/kalulu-browser-build/publish-v17`. GitHub Pages queued the deployment
before the public build metadata switched to v17. `python3 scripts/verify_live.py`
then confirmed all 712 HTTPS files and 13,716,406 bytes match the tested build.
Evidence: docs/verification/2026-10-18/live.json. This documentation commit
does not require another deployment.

---

# v16.0.2 cat and crate story repair

In Level 36 the cat previously faded away by the end of the jump and only
reappeared after the crate had tipped. The old crate swung about a point in
the atlas padding and looked as if it floated. The revised animation shows
the cat land inside the crate. Her head stays visible behind its front rim
while the crate tips around its grounded corner. The crate rests on its side
before the cat leans farther out. Behind the crate, two curved marks make the
motion distinct on the middle card.

The same three poses appear on the ordering cards, in the film, and in
reduced-motion mode. The jump card shows the open crate below the airborne cat;
the tip card shows the tilted crate and its occupant; the last card focuses
on the cat peeking from the crate at rest. The existing atlas, sentences,
audio, frame keys and saved orders are retained. The renderer draws the crate
front as a clipped layer so it hides the cat's lower body at the correct depth.

`node --test tests/*.test.mjs` passed 112 tests. The cat regression covers
visible poses across the jump, tip and peek, and the corner stays grounded.
`python3 scripts/build.py` checked asset hashes and packaged the app. Compared
the actual rendered cards and film frames at phone size in Chromium.

`python3 scripts/audit_audio.py` passed for all 654 active clips. The packaged
browser matrix passed all 16 suites, run as `node tests/<suite>.cjs` for the
suite list in docs/verification/v16-cat-browser-matrix.json. The story film
suite solves both revised puzzles, observes the full movies and compares all
three cat card poses with the corresponding scene states painted by the movie
player. These are Chromium checks, including touch and phone-sized layouts.

Published on 2026-12-02 at https://patrickjendritza.com/phonics-lab/?v=16.0.2 .
Source commit adaca5c1018ec6735013fefb860dc78f7fe0043f on main and fix-cat-story.
Deployment commit 21e3ea3d5ed753284529ec44aa58d997754bf154 on gh-pages.
Ran a clean build and `python3 scripts/publish.py --checkout
/workspace/kalulu-browser-build/publish-v16-cat`. After propagation,
`python3 scripts/verify_live.py` confirmed all 705 HTTPS files and 13,190,917
bytes match the tested build. Evidence: docs/verification/2026-10-18/live.json.
The practical next check is sorting the cat cards on a physical phone.
This documentation-only commit leaves the deployed app unchanged.

---

# v16.0.1 frog story repair

In Level 36 the first two frog cards previously looked almost identical.
The final third of the film interpolated the frog's x coordinate from 161 to
106 while the ball moved right. The sprite padding also left a visible gap at
the top of the ball. A single forward trajectory now brings the frog onto
the ball, keeps his feet at the top as the ball starts rolling, and lets him
come down into grass while the ball rolls on. The stills frame different
events: the stretched airborne pose, the seated frog with motion lines behind
the spinning ball, and the frog at rest among two layers of grass.

The existing story sentences, frame keys, audio, illustrations and profile
format are retained. The corrected stills also appear in reduced-motion mode.
Compared the old and new artwork rendered at phone card size in Chromium.
`node --test tests/*.test.mjs` passed 111 tests. The frog regression checks
three distinct poses, ground contact and 300 non-decreasing x positions.
`node tests/story-drag-film.cjs` exercises the Level 36 puzzle and observes
the actual rendered movie from the first to the last caption.

`python3 scripts/audit_audio.py` passed for all 654 active clips.
`python3 scripts/build.py` validated asset hashes and packaged 705 files under
14 MB. The packaged browser matrix passed all 16 suites, including the updated
story-drag-film, story ordering, navigation and the real-media browser check.
Command: `node tests/<suite>.cjs` for each suite in
docs/verification/v16-frog-browser-matrix.json. The matrix is bound to the
tested app hash. Phone-size layout was verified in Chromium.

Published on 2026-12-02 at https://patrickjendritza.com/phonics-lab/?v=16.0.1 .
Source commit 936068d25c41af2a2edead2147d9612519e853ef on main and fix-frog-story.
Deployment commit 565704747772ea2f3007f31021c5d12ce6cd95bc on gh-pages.
Ran a clean build and `python3 scripts/publish.py --checkout
/workspace/kalulu-browser-build/publish-v16-frog`. Confirmed the live build
metadata, then ran `python3 scripts/verify_live.py`. The first full request
batch included a transient 503. Repeating verification with bounded retries
confirmed all 705 HTTPS files and 13,189,663 bytes match the tested build.
Evidence: docs/verification/2026-10-18/live.json. The next practical check is
to open Level 36 on the phone and try ordering all three frog cards. This
documentation-only commit does not change the deployed app.

---

# v16 exercise navigation and fresh Etappe selection

User approved arrows above the progress bar and a fresh selection from the
existing bank. Branch exercise-navigation. App version 16.0.0, story curriculum
version 15 and profile storage v3. Level 35 has 102 distinct presets in four
overlapping Etappen, from Buch und Apfel to Essen, trinken und lesen. No content
or media changes in this update.

Every open round now has a separate positional counter and progress meter. The
arrows save exact skipped, partial and solved questions. Future slots are
selected when first opened. On revisiting a solved slot, the original exercise
can be practised without credit, first-try evidence, spaced-practice entries or
word exposure counters. Automatic progression picks the next unsolved slot and
returns to earlier skipped work when necessary. A round only finishes after all
required work is solved. Existing autosave, audio, help and story behavior apply.
Old saves retain the exact saved exercise and earned count. Earlier exercises
before that saved point were not stored and cannot be reconstructed.

Neue Aufgaben is available in Eltern when a regular Etappe is open (Levels 33–35).
After confirmation it replaces the open round in that Etappe while retaining
completed learning evidence, flowers, other paused rounds and spacing. Selection
favours unseen prompts and due errors. It uses prepared tasks, so a different
selection is possible without introducing new vocabulary. The first task differs
from the previous active task when the Etappe has another option.

Checks run from /workspace/Kalulu-DE:

- `node --test tests/*.test.mjs` passed 110 tests, including backwards-compatible
  saves, partial words and replay/backup and unseen-selection behavior.
- `python3 scripts/audit_audio.py` passed the decode and audio-level audit of 654 clips.
- `python3 scripts/build.py` packaged the app at 705 files below the 14 MB budget.
- `node tests/exercise-navigation.cjs` passed real Chromium keyboard and touch,
  exact skip/redo/reload, parent confirmation, and partial story navigation.
- Built preview served from /workspace/kalulu-browser-build with
  `python3 -m http.server 8070 --bind 127.0.0.1 --directory /workspace/kalulu-browser-build`
  and preview/phonics-lab pointing to ../site. Initial short-phone regressions
  from adding a row were fixed by placing the arrows beside the flower, above
  the track. Chromium checks are not a physical device test.

All 16 Chromium suites passed on app hash 1577fd98b0b2279623187549e52f681399f5bf45f81f98e8b17404c2e77dc134.
Commands: `node tests/<suite>.cjs` for browser, exercise-navigation, reading,
close-reading, spacing, mixed-reading, child-guidance, word-list, reading-path,
story-order, story-drag-film, level-navigation, mobile-smoke, profiles, word-hints
and choice-help. See docs/verification/v16-browser-matrix.json. The new suite
also returns to a skipped task after interrupting its hint timer. A learning-state
smoke check skipped to the end and completed all 36 levels out of order, validating
each JSON restore and confirming exact awards. The archived MP3s in the sound
review also decode in Chromium (657 media elements, including three comparisons).

Published on 2026-11-25 at https://patrickjendritza.com/phonics-lab/?v=16.0.0 .
Source commit 100e50d5a60ab6899d0bc26ba2de847ebd1959d4, deployed via gh-pages
d39273849c2a92112ea9d32144eeb42099b507ad. Ran `python3 scripts/build.py` from
the clean source commit and `python3 scripts/publish.py --checkout
/workspace/kalulu-browser-build/publish-v16`. After propagation, public build
metadata matched and `python3 scripts/verify_live.py` verified all 705 files
(13,188,607 bytes) against the tested build over certificate-verified HTTPS.
Evidence: docs/verification/2026-10-18/live.json. A separate direct cloud Chromium
visit stopped at a certificate-authority error. The Chromium flow tests passed
against the matching local build. The remaining practical check is touch on a
physical phone. This documentation-only commit does not change the deployed source.

---

# v15: drag pictures and three animated story rewards

Working branch story-drag-and-animations, canonical PJendritza/phonics-lab,
checkout /workspace/Kalulu-DE. User authorised a few animations plus smaller
triangular picture pool, larger placed cards, real dragging and more playful
stories. Existing public demo updates remain authorised. No new hosting, paid
service, video model, microphone, dependencies or scheduling.

Implemented Level 36 extension: Der Hund und der Hut, Der Frosch auf dem Ball,
Die Katze und die Kiste. Eleven total stories; three correct sequences per round.
Smaller stationary pool cards sit in a triangle, away from numbered columns.
Mouse/pen/touch dragging enlarges a ghost, supports empty-slot placement, occupied
swap/replacement, pool return and safe cancellation; tap/keyboard remain. Reset
preserves attempts/help. Explicit null holes retain their actual numbered slots
through backup/reload. Legacy compact orders and earned v14 awards survive.
Current eleven-story mastery is separate from historical completion flags.

Each new story offers an 8.4-second, three-phase 2D illustrated movie after its
complete correct order. Same sprites/keyframes connect cards and film. Pause,
replay, optional narrator and Weiter/skip; reward once only, including solved
resume. Reduced motion shows three stills and live preference change stops RAF.
Original eight stories retain fast auto-advance. No moving answer targets.
Architecture/state/limits: docs/STORY-DRAG-ANIMATION.md. Full eleven-story text:
docs/curriculum/STORIES-V15.txt. Nine AI sprite sheets/92 named sprites, 2,598,912
WebP bytes. New sheet i prompt, source SHA and conversion provenance recorded
in docs/illustration-sources.json; source PNG/builds/screenshots stay outside Git.
Inventory 150 actual forms. Three optional complete story recordings and a shorter
neutral guide, using existing local Thorsten High length_scale 1.5 and 0.3-second
added sentence pause. 654 total clips: 76 human, 24 guides, 553 optional readings,
one chime. Existing human bytes retained. No French consonants reinstated.

Executed in this update:
```sh
python3 scripts/prepare_illustrations.py --only i
python3 scripts/prepare_guides.py
/workspace/kalulu-tools/tts/bin/python scripts/prepare_reading_audio.py --utterances-only
node --test --test-reporter=tap tests/*.test.mjs
python3 scripts/audit_audio.py
python3 scripts/build.py
# Existing preview server serves /workspace/kalulu-browser-build on port 8070;
# preview/phonics-lab points to ../site.
node tests/story-drag-film.cjs
node tests/story-order.cjs
node tests/browser.cjs
node tests/reading.cjs
node tests/close-reading.cjs
node tests/spacing.cjs
node tests/mixed-reading.cjs
node tests/child-guidance.cjs
node tests/profiles.cjs
node tests/level-navigation.cjs
node tests/mobile-smoke.cjs
node tests/word-list.cjs
node tests/word-hints.cjs
node tests/choice-help.cjs
node tests/reading-path.cjs
git diff --check
```
107 unit/content tests and all 15 Chromium suites pass. Actual CDP touch, mouse
and keyboard checks cover drag/cancel/swap/pool/reset, exact holes through confirmed
backup, movie time/end/pause/replay/narration/skip, solved resume and live reduced
motion. All eleven stories at 320x568, 390x844, 768x1024 decode with reachable
controls, readable targets and no horizontal overflow. Final screenshots visually
inspected. Audio audit decodes all 654 clips with headroom and quiet endings;
this does not certify pronunciation. App hash 45f8c9e435d7751391a94e1598b2427600ca4ba8ea48f3c247d35ddbd3c60168.
Current-hash evidence: docs/verification/v15-browser-matrix.json,
v15-story-drag-film.json and the ten publisher browser gates.

A real touch regression was found/fixed: after a drag and reset Chromium could
omit the next compatibility click. Physical taps now use the same pointerup
controller, with native keyboard/assistive detail-0 clicks retained; no duplicate
placements. The old stationary-position test used exact transformed floats and
failed on a 0.000061 CSS-pixel difference. Its check now allows strictly less than
half a CSS pixel (no app/layout workaround); the full story suite rerun passed.

Published and verified 2026-11-10. Source/feature+main commit:
9837810e7fa38f3ed45c1e4d4e6e74831b47214e
https://github.com/PJendritza/phonics-lab/commit/9837810e7fa38f3ed45c1e4d4e6e74831b47214e
Existing gh-pages commit: 0784efff434eb3ff6f5a67863887ea79a94cdde8.
Executed clean build, scripts/publish.py --checkout
/workspace/kalulu-browser-build/publish-v15, then scripts/verify_live.py after
public BUILD_INFO propagation. All 705 live files match SHA256 over verified
HTTPS; 13,179,501 bytes total. Live evidence:
docs/verification/2026-10-18/live.json. URL:
https://patrickjendritza.com/phonics-lab/?v=15.0.0
This final evidence/docs commit does not redeploy app bytes; BUILD_INFO correctly
continues to identify source 9837810e7fa3. Feature and main retain the full history.
No known blocked access. Remaining uncertainty: physical-phone interaction,
child/educator review and new story pronunciation; Chromium touch emulation and
byte verification do not certify those. Smallest next user check: open v15,
Level 36 via the parent preview if needed; drag/tap/reset a new story, solve it,
then try pause/replay/Weiter on the phone. Existing rewards should remain.

---

# v14: tested mini-story picture-ordering level

Branch short-stories-in-order, checkout /workspace/Kalulu-DE, canonical
https://github.com/PJendritza/phonics-lab. Latest user explicitly authorises a
new short-story reading level with ordered pictures and reset. Existing demo
publication remains authorised. Scope: one new level, no new hosting/accounts,
microphone, model installation or scheduling.

Implemented appended Level 36 story_order (sixth chapter). Eight three-sentence
mini-stories use existing consistent child/cat/dog art. Some share the same cards
in a different order, requiring text order rather than only a plausible routine.
Story stays visible. Tap cards into three slots, remove/reinsert, explicit Prüfen,
and reset to the exact initial shuffled tray. Wrong full orders stay editable;
partial placements/errors score nothing. Full correct sequence earns one unit
and advances; three stories complete a round/flower. Reset preserves errors/help.
Two wrong full checks unlock opt-in whole-story speech, without automatic speech,
one-choice answer or per-position correctness. Info plays only the short guide.

Exact partial/wrong/solved state survives reload, navigation and backup. New
curriculum 14 preserves all v3 profiles, old 35 levels/Etappen and pending goals;
old course-end/review cursors continue to 36. Story sequence evidence is separate
from word recognition. Five new context forms es/er/sie/dann/danach bring actual
inventory to 136; no invented per-word mastery. Nine complete local Thorsten
recordings added with approved unchanged settings (651 active clips total).
No new image files: reuse verified existing eight atlases/83 named sprites.
Detailed rules and limits: docs/STORY-ORDERING.md. Text bank:
docs/curriculum/STORIES-V14.txt.

Executed:
```sh
python3 scripts/prepare_guides.py
/workspace/kalulu-tools/tts/bin/python scripts/prepare_reading_audio.py --utterances-only
node --test --test-reporter=tap tests/*.test.mjs
python3 scripts/audit_audio.py
python3 scripts/build.py
node tests/story-order.cjs
node tests/browser.cjs
node tests/reading.cjs
node tests/close-reading.cjs
node tests/spacing.cjs
node tests/mixed-reading.cjs
node tests/child-guidance.cjs
node tests/profiles.cjs
node tests/level-navigation.cjs
node tests/mobile-smoke.cjs
node tests/word-list.cjs
node tests/word-hints.cjs
node tests/choice-help.cjs
node tests/reading-path.cjs
git diff --check
```
96 unit/content tests pass; all 651 MP3s pass decode/headroom/end-padding checks.
Dedicated story browser suite passes actual touch ordering, incorrect checks,
remove/reset, keyboard reset, gated full-story playback, backup/partial/wrong/
solved resume, one-time rewards, fixed three-story goal, v13 forward migration
and optional instruction failure recovery. All eight stories checked at
320x568, 390x844 and 768x1024: readable text/cards, reachable controls, no horizontal
overflow. Short phones may scroll naturally. Initial/placed story screenshots
inspected externally. Media/guide browser tests are real Chromium, not a physical
phone or a general reading-comprehension/pronunciation validation.

Build: 696 files / 12,665,378 bytes clean, within
unchanged 14 MB cap. All fourteen browser suites pass against final app hash
07c9eb6dc793; all nine release gates are bound to that hash. Evidence:
docs/verification/v14-browser-matrix.json and v14-stories.json. No app changes
during the final matrix. Existing whole-course fixtures explicitly arrange the
new mode; 36-level/six-chapter/current-word-count assertions were updated without
skipping older behavior. Vocabulary validation caught the new pronouns/connectors;
these are now explicitly declared as contextual words in the new level rather
than falsely claimed previously taught phonics.

Published and independently verified over certificate-verified HTTPS:
- Source/main: 1677bcfa640b49d5853687f8eb6e631bc7ee44ec; also pushed on feature
  branch short-stories-in-order.
- Deployment/gh-pages: ecf56538dfee0f2c8c1c72a08843145259106dfb; fresh checkout
  /workspace/kalulu-browser-build/publish-v14. No Pages settings changed.
- python3 scripts/verify_live.py passed: all 696 public files exactly match the
  clean locally browser-tested v14 build (12,665,378 bytes; asset 07c9eb6dc793).
  Evidence: docs/verification/2026-10-18/live.json.
- Demo: https://patrickjendritza.com/phonics-lab/?v=14.0.0
The final verification/docs-only commit follows the deployed source and changes
no app bytes. No redeployment needed for that documentation commit.
Physical-device and educator/pronunciation review remain separate.

Next user check: Level -> 36, Kleine Geschichten ordnen. If still working in
an earlier level, enable the existing parent preview checkbox to select 36.
Check story clarity, picture legibility and tap/remove/reset with Oliver. The
current text stays visible; future longer stories/new art await feedback rather
than being silently added. No recurring runs or new services configured.

---

# v13: tested reading Etappen, useful words and attached apple art

Branch reading-etappen-and-useful-words, checkout /workspace/Kalulu-DE, canonical
repo https://github.com/PJendritza/phonics-lab. User explicitly authorises the
previous Etappen plan and additional researched vocabulary. Earlier planning-only
holds below are historical. No scheduling/accounts/paid API added.

Implemented four named Etappen each in existing levels 33–35, direct navigation,
short fixed 8–12-answer new rounds, multi-round completion, contextual-word vs
independent recognition vs later retrieval evidence, sentence-pattern counters,
within-level earlier-Etappe due review every fourth answer when available.
Same-level paused questions, old pending goals, profile backups and previous
awards persist. Completed v12 courses get new people/food extension units, never
invented word knowledge. Details and migration rules: docs/READING-ETAPPEN.md.

Research downloaded/read LISUM 100 frequent words, LIBRA 2026 grades list,
QUA-LiS NRW and adult Goethe A1 (supplement only); PDF hashes and interpretation
at docs/curriculum/USEFUL-WORDS-V13.md and useful-words-v13.json. Verified exact
membership with python3 scripts/research_vocabulary.py. Added twelve forms from
eleven lemmas: Kind/Kinder, Frau, Mann, Brot, Wasser, Milch, und, nicht, liest,
isst, trinkt. No false frequency rankings. 51 tasks added (banks 80/105/102),
inventory 119 -> 131 forms. 82 complete optional Thorsten clips generated with
unchanged approved local settings; all 76 existing human hashes preserved.

Generated atlas H through image_gen; exact prompt/hash in illustration provenance.
Dedicated apple/tree illustration hangs exactly one apple from a visible branch;
shared correct/distractor renderer uses it. New people/food/actions are consistent
painted illustrations. Original PNG external; eight WebP sheets total 2,243,570
bytes / 83 named sprite keys. No generated engine/build/model files committed.

Executed:
```sh
python3 scripts/research_vocabulary.py --cache /workspace/phonics-research
python3 scripts/prepare_illustrations.py --only h
/workspace/kalulu-tools/tts/bin/python scripts/prepare_reading_audio.py --utterances-only
node --test --test-reporter=tap tests/*.test.mjs
python3 scripts/audit_audio.py
python3 scripts/build.py
node tests/reading-path.cjs
node tests/browser.cjs
node tests/reading.cjs
node tests/close-reading.cjs
node tests/spacing.cjs
node tests/mixed-reading.cjs
node tests/child-guidance.cjs
node tests/profiles.cjs
node tests/level-navigation.cjs
node tests/mobile-smoke.cjs
node tests/word-list.cjs
node tests/word-hints.cjs
node tests/choice-help.cjs
git diff --check
```
86 unit/content tests pass; all 642 MP3s decode/headroom/padding pass. All thirteen
browser suites pass against final app hash c3c1c2789c9a. Eight publication gates
are bound to that same hash. Matrix evidence: docs/verification/v13-browser-matrix.json.
The new browser path test covers real progression, same-level resume after a
lower-level visit, v12 migration, actual speech help and nine representative
scenes at 320/390/768px. Separate unit checks cover old active/paused review return.
An extensively practised eight-profile
backup exceeding one MB restores through the actual confirmed import UI. The
input cap is now four MB with strict schema validation. All existing rewards,
old goals and human recordings stay intact. Apple and drink/hold screenshots
inspected. Older test expectations were updated for finite Etappe pools/goals;
legacy eighteen-question behavior remains explicitly tested. The added Level-1
visit intentionally plays a; its test playback baseline was corrected and the
whole path suite rerun successfully, with no app change or skipped assertion.

Build: 685 files / 12,259,447 bytes clean, under unchanged 14 MB cap.
No source changes during the final verification matrix;
only the path test fixture expectation was corrected afterward.

Published and independently verified over certificate-verified HTTPS:
- Source/main: 796d9e1ba0ebfb8c130b676ee6fadffa60db899e; also pushed on feature
  branch reading-etappen-and-useful-words.
- Deployment/gh-pages: 6d0148733db447bd733808d28c019d4f6c0d7286; fresh checkout
  /workspace/kalulu-browser-build/publish-v13. No Pages settings changed.
- python3 scripts/verify_live.py passed: all 685 public files exactly match the
  clean locally tested v13 build (12,259,447 bytes, asset c3c1c2789c9a).
  Evidence: docs/verification/2026-10-18/live.json.
- Demo: https://patrickjendritza.com/phonics-lab/?v=13.0.0
- Inventory: https://patrickjendritza.com/phonics-lab/words.html?v=13.0.0
The final evidence/docs-only commit follows the deployed source without changing
app bytes; no redeployment is needed for it. Physical phone, educator/native
pronunciation and independent reading ability validation remain distinct.

Next user check: select Level 34 -> Etappe 4 (Menschen im Alltag) and Level 35 ->
Etappe 4 (Essen, trinken und lesen), plus apple am Baum in Level 35 Etappe 1.
Review whether the new picture/verb/negation contrasts and finite Etappe pacing
are clear for the child. Further word candidates and phonics caveats are recorded
in the vocabulary research doc; no automatic further expansion/scheduling added.

---

# Planning after v12: reading Etappen and apple/tree semantics

User requests consideration only, plus recording the apple image issue. Open
fix: an apple "am Baum" must hang attached to a branch, not sit beside the tree;
audit all correct/distractor variants using the shared scene renderer.
Detailed proposal at the top of docs/NEXT-VERSION.md: keep numbered levels,
add finite named Etappen, bounded vocabulary with mixed task types, separate
practice/coverage/independent evidence, and integrate spaced review without
moving the forward cursor backwards. This is a recommendation, not an approved
app redesign. Preserve task IDs, profiles and old completion on later migration.

Read AGENTS.md, Git history, level-catalog.mjs, mixed-reading.mjs, pictures.mjs
and spacing.mjs to ground the proposal. Documentation only: git diff --check;
no app tests/build needed or executed, no art/audio generated, no deployment.
Public application remains the verified v12 release documented below.

---

# v12: articles, recognizable pictures and alphabetic word inventory

Latest request implemented on articles-clear-images-and-word-list; canonical repo
https://github.com/PJendritza/phonics-lab, checkout /workspace/Kalulu-DE.

Short singular place phrases now include Ein/Eine; possession phrases use articles
and dative after mit (Eine Katze mit einem Buch / einem Ballon). Proper names
remain natural (Oma mit einem Schuh); numbered plurals retain Zwei/Drei rather
than adding an ungrammatical indefinite article. Full sentences remain grammatical.
Matching full/short recordings regenerated with the approved local Thorsten setup.

Becher replaced visibly/audibly by der Ballon. Internal becher IDs remain for saved
question/choice compatibility. Migration keeps historical seen/first counters,
awards and questions; clears affected recent certainty/review dates and reopens
Level 34 so old cup answers do not certify the replacement meaning. Duck awake/
asleep art is now a short-necked brown female mallard with blue wing patch, clearly
different from the old white goose-like bird. Atlas G provenance/PNG hash recorded;
old cells remain in the historical atlas but are no longer used for these answers.

words.html derives 119 current words/forms from actual task targets, short/full
texts and heard word cues, sorted with German collation. Articles, inflections,
plural forms and levels are included. Letter/syllable-only targets, invented
choices, unused legacy text and future drafts are excluded. Lemma/article shown
where explicitly mapped; not every entry is claimed previously taught/learned by
a child. Parent and About links, search and UTF-8 CSV export are included.

Executed:
```sh
python3 scripts/prepare_illustrations.py --only g
/workspace/kalulu-tools/tts/bin/python scripts/prepare_reading_audio.py --utterances-only
node --test tests/*.test.mjs
python3 scripts/build.py
python3 scripts/audit_audio.py
node tests/browser.cjs
node tests/reading.cjs
node tests/close-reading.cjs
node tests/spacing.cjs
node tests/mixed-reading.cjs
node tests/mobile-smoke.cjs
node tests/profiles.cjs
node tests/word-hints.cjs
node tests/level-navigation.cjs
node tests/choice-help.cjs
node tests/child-guidance.cjs
node tests/word-list.cjs
git diff --check
```
74 unit/content tests pass; all 560 audio clips decode and match their hashes.
Twelve browser suites pass including search/export/parent links, all reading/help
and profile behaviors and 320/390/768px touch layouts. The profiles UI fixture was
made deterministic (same seeded sampler as pure tests) after its random eight-
round preparation failed to reach representative mastery; no UI assertion skipped.
All seven release-gate records match app hash 46d41681aedb. Screenshots of mallard,
Ballon and article-bearing text inspected externally. Physical-device, native
pronunciation and educator review remain distinct from these technical checks.

Build: 600 files, 10,549,981 bytes dirty (clean metadata adds one byte), under the
14 MB cap. Seven atlas sheets / 71 named sprite entries; generation files external.
35 levels and existing profiles retained; prior foreign-consonant removal and
opt-in reading speech after two errors remain unchanged. No accounts or paid API.

Published and independently verified over certificate-verified HTTPS:
- Source/main: 83dbb50ecb1274e7593f622badcc1641528d2a7b, also on feature branch
  articles-clear-images-and-word-list.
- Deployment/gh-pages: b4f25cc8a01a714642e79e467914ee8379455e3b.
- Clean build: 600 files, 10,549,982 bytes, asset version 46d41681aedb.
- python3 scripts/verify_live.py passed: all 600 public files exactly match the
  locally browser-tested build. Evidence: docs/verification/2026-10-18/live.json.
- Demo: https://patrickjendritza.com/phonics-lab/?v=12.0.0
- Word inventory: https://patrickjendritza.com/phonics-lab/words.html?v=12.0.0
No Pages configuration changed. The final verification/docs commit follows the
deployed source; no application bytes change in that documentation commit.
Next user check: Level 34 article/duck/Ballon tasks, then Für Eltern -> Alle Wörter
alphabetisch ansehen (also linked from About). Further development should follow
feedback on these actual phone tasks; no physical-device test is claimed here.

---

# Phonics Lab v11: two new reading packs and child guidance — verified release

Canonical repo: https://github.com/PJendritza/phonics-lab . Feature branch:
two-reading-packs-and-child-guidance. Checkout /workspace/Kalulu-DE. Read AGENTS.md
and recent Git history first. User authorised implementation and existing-site
publication; all earlier directions/phoneme/help policies are superseded below.

## Implemented

- 35 levels: original 33 IDs/numbers unchanged. Level 34 adds 80 mixed tasks with
  Katze, Hund, Ente, Frosch, Buch and Becher; Level 35 adds 76 with Buch, Apfel,
  Schuh, Puppe, Tasche and familiar Mama/Oma. Six task families, similar text
  length/difficulty, independent word/target IDs, whole-sentence audio and new
  matching art. All active new texts: docs/curriculum/RELEASE-V11.txt.
- All 23 instructions rewritten as one short child-facing action, without vowel/
  consonant jargon or phonetic explanations. Directions do not autoplay. A small
  12px adult hint ends in a 44px info target; explicit info plays the generic task
  guide only. The reading word/sentence remains the visual focus.
- Reading solution speaker absent initially and after one error. Two wrong
  attempts unlock optional speech; no automatic solution reading even in the
  one-choice teaching step. Info never reveals the answer or marks assistance.
  Unlocked help/errors/assistance survive reload/navigation/backup. Guided taps
  still give no progress, requested models cannot create first-try mastery, and
  the next question relocks. Visual syllable help remains separately assisted.
- Fixed help space keeps choice positions stable when the button appears. Small
  phone layout was corrected after actual 320x568 checks; original large flower,
  quiet chime, reduced motion and stationary targets remain.
- All eleven foreign Kalulu clips removed from app/audio, manifest and review
  filter; obsolete generator removed to prevent restoring them. Source/license
  attribution retained in docs/archive/rejected-kalulu-phonemes.json. No source
  was mislabelled German. Unsupported consonant errors are now silent visual
  retries; original complete German words still model listening/build tasks after
  errors. Six retained German letter/hum models and all 76 human hashes
  are byte-identical to v10. No letter-name, unrelated word or synthetic-phone
  substitution. See the explicit remaining native-audio gap below.
- One new generated transparent atlas: paired animals, everyday objects and book/
  bag open/closed states. Six atlases / 70 sprites / 1,630,408 WebP bytes. Original
  PNG external; exact prompt, hashes and source rectangles committed. Partial
  --only f generation retains only checksum-verified older committed atlases.
- 560 active clips: 76 human + 23 guides + 460 full/short sentence/phrase models
  + one effect. 292 new full/short utterances; 23 existing directions regenerated;
  eleven old phonics files removed. Free local pinned Thorsten High, length_scale
  1.5, added 0.3-second sentence pause; no runtime TTS or API fee.
- CurriculumVersion 11 retains v3 storage and exact pending old questions/goals,
  history/rewards/paused tasks. Completed v10 courses continue at 34. Success
  advances forward; no implicit backward review. New groups keep prior adaptive
  family confidence, error retrieval, im/am balance and representative mastery.
- No engine, accounts, tracking, cloud sync, microphone or scheduling. Optional
  media remain on demand. New static cap 14 MB; clean published package 596 files /
  10,116,909 bytes, app hash 93978435d111.

## Executed setup and verification

This run began with a refreshed workspace missing the prior checkout/tool caches.
Cloned the canonical repo to its established path, inspected AGENTS/PROGRESS/history
and current enforced unrestricted environment network status. Node, Chromium,
Playwright and ffmpeg were already installed. Created a user-owned Piper venv;
installed piper-tts (resolved version 1.8.0). Downloaded the pinned model/config
from the existing revision and verified both SHA256 values before use. External
models/caches and raw PNGs are not committed. Future regeneration should pin
piper-tts==1.8.0; ordinary builds need none of the audio generation dependencies.

```sh
git clone https://github.com/PJendritza/phonics-lab.git /workspace/Kalulu-DE
python3 -m venv /workspace/kalulu-tools/tts
/workspace/kalulu-tools/tts/bin/pip install piper-tts
# Download model/config from scripts/tts-settings.json source /resolve/ URLs;
# require modelSha256 and configSha256 before generation.
python3 scripts/prepare_guides.py
python3 scripts/prepare_illustrations.py --only f
/workspace/kalulu-tools/tts/bin/python scripts/prepare_audio.py --instructions-only
/workspace/kalulu-tools/tts/bin/python scripts/prepare_reading_audio.py --utterances-only
node --test tests/*.test.mjs
python3 scripts/audit_audio.py
python3 scripts/build.py
python3 -m http.server 8070 --bind 0.0.0.0 --directory /workspace/kalulu-browser-build
# preview/phonics-lab -> ../site
node tests/browser.cjs
node tests/reading.cjs
node tests/close-reading.cjs
node tests/spacing.cjs
node tests/mobile-smoke.cjs
node tests/profiles.cjs
node tests/word-hints.cjs
node tests/level-navigation.cjs
node tests/choice-help.cjs
node tests/mixed-reading.cjs
node tests/child-guidance.cjs
git diff --check
```

71 unit/content tests pass. All 560 MP3s decode with headroom and quiet padding.
Eleven browser suites pass with real image/audio decoding, 320/390/768px touch
layouts, all new families/states/counts, info-only playback, audio hidden until two
errors, no autoplay on teaching/reload, next-task relocking, exact migration,
assistance/scoring, failed optional-guide recovery, failure of required German
word models, fixed choice positions, font/keyboard, profiles/backup and spaced
practice. Old tests were updated for the intentional no-auto-guide/no-foreign-
phone/gated-model policies, not skipped. An old flower-size assertion measured
an animated bounding box; it now checks the actual CSS size to avoid a transient
scale causing a false failure. Phone and scene screenshots inspected externally.

All six current app-hash browser gates pass: browser, reading, spacing, close-
reading, mixed-reading and v11-child-guidance. Historical evidence directory names
remain but contain current results. This is Chromium phone emulation, not actual
physical-device or native pronunciation/educational certification.

## Native isolated-consonant audio remains missing

A Commons metadata search for suitable German isolated f returned HTTP 403. No
appropriate licensed native German replacement was confirmed. The rejected French/
Portuguese clips were removed rather than retained or rebranded. That removal is
complete; new native isolated consonant audio is not. Unsupported wrong letters
stay silent for now, while real German task words remain available. No request
for credentials or paid API was made. Further native phonics recording/sourcing
and adult listening review are the next audio step. Speech recognition stays out
of scope. Parent/native review is also needed for new vocabulary/plurals and art.

## Publication and next step

Published and verified 2026-11-07:

- App source [3ae03c380bf97e337988747014e0d6273dd58df4](https://github.com/PJendritza/phonics-lab/commit/3ae03c380bf97e337988747014e0d6273dd58df4), pushed to main and two-reading-packs-and-child-guidance.
- Generated gh-pages [fe71cbeb962c897c9dec9efb40fa9a2adf491f16](https://github.com/PJendritza/phonics-lab/commit/fe71cbeb962c897c9dec9efb40fa9a2adf491f16).
- Live https://patrickjendritza.com/phonics-lab/?v=11.0.0 ; audio review:
  https://patrickjendritza.com/phonics-lab/audio-review.html?v=11.0.0 .
- Public BUILD_INFO reports clean v11.0.0 source 3ae03c380bf9, asset 93978435d111.
  All 596 public files / 10,116,909 bytes matched the tested build over verified
  HTTPS at 2026-11-07T09:45:57.148053+00:00. No Pages settings changed.
- Browser evidence comes from real Chromium 154.0.8037.57 / Playwright 1.62.1
  using local packaged-site phone/tablet emulation. No physical-phone or native
  phonetic approval claimed. This run does not claim an extra public Chrome UI
  smoke test; the independent public HTTPS byte check succeeded with TLS enabled.

```sh
git push -u origin two-reading-packs-and-child-guidance
git switch main
git merge --ff-only --no-stat two-reading-packs-and-child-guidance
git push origin main
python3 scripts/build.py
python3 scripts/publish.py --checkout /workspace/kalulu-browser-build/publish-v11-3ae03c3
python3 scripts/verify_live.py
```

All six current app-hash release gates passed, including v11 child-guidance.
Later documentation-only commits contain final evidence and do not change the
app source identified by BUILD_INFO; no extra app deployment is needed.

User check: open v11 and try Levels 34 and 35. At a new reading question there
should be only the small info control, not a solution speaker. After two errors
optional speech appears. Existing profiles should resume without erasing progress.

---

# Phonics Lab v10: varied mixed reading — verified release

Canonical repository: https://github.com/PJendritza/phonics-lab . Feature branch:
expanded-mixed-reading-v10. Checkout: /workspace/Kalulu-DE. Read AGENTS.md and Git
history first. The user's latest request authorises implementation and demo
publication; earlier planning-only holds below are superseded.

## Implemented

- Still 33 numbered levels with stable IDs. Level 18/19 now contain nine human-
  recorded words instead of three. Level 17/32 each have fourteen place tasks.
  Level 33 expands from sixteen to eighty targets: 44 places, 12 quantities,
  eight sizes, four possession scenes, eight animal actions and four paired
  statements. Every active full/short text is listed in curriculum/RELEASE-V10.txt.
- Real mixed rounds balance six meaning families, cover im/am despite legacy
  secure-im history and bring in other relations. Error retrieval takes priority
  over untouched words after two intervening completions. This avoids exhausting
  a huge unseen pool before a recent mistake returns. Existing date reviews,
  silent picture errors, original-model teaching and automatic chime flow remain.
- Family confidence chooses short phrases or full sentences with matching saved
  audio cues; errors ease subsequent tasks. Two-clause targets keep both clauses.
  Exact old questions, attempts/assistance, goals, partial words and scores survive.
- All four full mouse sentences and their speech say Eine Maus. Number-word
  sieben displays digit 7 and numeric alternatives; quantity+noun tasks display
  the exact stated number of objects. They are different learning tasks.
- New on/under table/chair and in/beside box scenes reuse familiar objects. Am
  Baum is not contrasted with unter dem Baum, since both can be true. New paired
  awake/asleep animals use consistent artwork. Visual inspection corrected a
  neighboring bed-leg leak in the chair crop and floating on-table placement.
- CurriculumVersion 10 reassesses expanded pass flags, preserves history/rewards,
  and resumes old completed courses at the final mixed level. Mixed completion
  uses representative independent family/quantity/relation evidence and recent
  accuracy, not a claim that all eighty possible texts have been mastered.
- Five AI atlases / 54 sprites total 1,232,726 WebP bytes. Raw generation PNG stays
  external; exact prompt/hash/rects are in illustration-sources.json. The unused
  bed sprite is not used in unclear under-bed tasks.
- 279 finished audio clips: 76 human, 11 isolated phonics, 23 guides, 168 full/short
  sentence/phrase models including legacy tasks, one chime. All human and isolated
  bytes unchanged. Four old mouse files and long_words/phrase_read guides change;
  143 clips added. Free local Thorsten High 1.5 / 0.3-second extra pause retained.
- Added 244 creative future text candidates beyond the original 635, covering
  everyday actions, clothes, food/drink, states, giving/roles and sentence openings.
  These draft banks are not all integrated or falsely described as released tasks.
  See docs/MIXED-READING.md and docs/curriculum/CREATIVE-EXTENSIONS-DE.txt.
- No new engine, runtime dependency, tracking, accounts, cloud sync, paid API,
  scheduling or speech recognition. The media-rich static cap is now 10 MB; actual
  clean published package is 313 files / 5,920,163 bytes, asset hash 5a2760f53294.
  All media remain on demand; exact deployment below.

## Executed validation

```sh
python3 scripts/prepare_illustrations.py
/workspace/kalulu-tools/tts/bin/python scripts/prepare_reading_audio.py
node --test tests/*.test.mjs
python3 scripts/audit_audio.py
python3 scripts/build.py
python3 -m http.server 8070 --bind 0.0.0.0 --directory /workspace/kalulu-browser-build
# preview/phonics-lab -> ../site; generated files stay external.
node tests/browser.cjs
node tests/reading.cjs
node tests/close-reading.cjs
node tests/spacing.cjs
node tests/mobile-smoke.cjs
node tests/profiles.cjs
node tests/word-hints.cjs
node tests/level-navigation.cjs
node tests/choice-help.cjs
node tests/mixed-reading.cjs
git diff --check
```

64 unit/content tests pass; all 279 audio files decode with headroom/quiet padding.
Ten browser suites pass, including real MP3 playback, WebP decoding, six-family
contrast choices, exact numbers, mobile touch layouts at 320/390/768px, old save
migration, short/full cue resume, quiet wrong pictures, two-error teaching, correct
scoring, backups/profiles, failed audio recovery, font and navigation behavior.
All five release-gate records match asset hash 5a2760f53294: full browser, reading,
spacing, close-reading and v10-mixed-reading. Record directory dates are historical;
contents are current. Remaining five support suites also passed after the final
app changes. A managed-environment reattachment lost tool session handles while
some jobs were running; the interrupted main/reading chain was rerun to exit 0
and current-hash evidence. No aborted run is counted as a successful check.

New tests specifically reproduce secure-im/unseen-am history, require genuine
mixed-round coverage, exercise all eighty targets' answer semantics, exact pending
v9 mouse question at 14/18, delayed actual-error retrieval and bounded saved round
history. New content words are explicitly declared rather than pretending their
phonics were previously taught. Automated tests cannot certify pronunciation,
image recognition or educational efficacy. Physical-phone/child/native review is
still needed, especially for new spellings/plurals such as zwei/unter/Mäuse.

## Publication and next step

Published and verified 2026-10-28:

- App source [1fc7d0d0b39ffa295681a79b9310a938ea256217](https://github.com/PJendritza/phonics-lab/commit/1fc7d0d0b39ffa295681a79b9310a938ea256217), pushed to main and expanded-mixed-reading-v10.
- Generated gh-pages [2301fb32c5a10ca3a2241ee2d90f4fe887ae0c15](https://github.com/PJendritza/phonics-lab/commit/2301fb32c5a10ca3a2241ee2d90f4fe887ae0c15).
- Live https://patrickjendritza.com/phonics-lab/?v=10.0.0 ; audio review
  https://patrickjendritza.com/phonics-lab/audio-review.html?v=10.0.0 .
- Public BUILD_INFO matches clean v10.0.0 source 1fc7d0d0b39f and asset
  5a2760f53294. Certificate-verified HTTPS comparison matched all 313 files /
  5,920,163 bytes at 2026-10-28T18:38:53.148345+00:00.

```sh
git push -u origin expanded-mixed-reading-v10
git switch main
git merge --ff-only expanded-mixed-reading-v10
git push origin main
python3 scripts/build.py
python3 scripts/publish.py --checkout /workspace/kalulu-browser-build/publish-v10-1fc7d0d
python3 scripts/verify_live.py
```

No Pages settings changed. All five app-hash release gates passed. The additional
public Chromium smoke test is not claimed for v10: prior release documented the
cloud Chromium proxy-CA limitation. Current real-browser tests used the packaged
local site with phone/tablet emulation; public HTTPS bytes were independently
verified without disabling TLS checks. No physical-phone validation is claimed.
Later documentation-only commits are distinct from the deployed app source; no
redeployment is necessary for this release-evidence follow-up.

Next user check: Level 33 (Lesemix), Levels 17/32 for shorter places and 18/19 for
larger word banks. Resume existing profiles; a partly completed old round keeps
its exact remaining goal, and the next full round gives the complete new mix.
Further content should add reviewed phonics preparation and clearly illustrated
families from the new draft, not blindly ship every text or add many tiny levels.

---

# Latest work: expanded German sentence-bank draft — no app changes

2026-10-28: User requested a long, thoughtful word/sentence collection as a text
file, with shorter phrases, quantities, auf/unter and many meaningful combinations;
fewer broad adaptive exercise areas rather than many small fixed-word levels.
Created docs/curriculum/SENTENCE-BANK-DE-DRAFT.txt: 635 unique numbered reading
entries (10 number words, 64 quantity phrases, 48 property phrases, 168 location
phrases, 168 full location sentences, 55 action/state sentences, 50 possession/role
sentences, 44 quantity/location sentences, 12 coordinated sentences, 8 optional
negations, 8 short texts), 39 article/plural noun entries and 13 picture-choice
specifications. Short/full location forms deliberately share meanings. This is
candidate content, not 635 released exercises or independently validated lessons.

The draft distinguishes single number-word-to-digit matching from quantity+noun
scene comprehension. It flags new graphemes/letters/plurals (including äu in
Mäuse), gender/case/verb agreement, visual ambiguity, relation balance, known-word
transfer and assistance. Suggested first slice: repair im/am, add auf/unter with
familiar nouns, then quantities 1–3 and clear actions. No giant new level chain.
No new speech recognition, artwork, audio, app integration, builds or deployment.
All earlier bug fixes remain pending; current public app is still v9.

Validation performed: checked 635 unique IDs and unique reading strings, section
counts, article prefixes of all full Maus location sentences and absence of Ein
Maus in data entries; reviewed authored grammar templates and scene contrasts.
These checks are document/content sanity checks, not a native educator review or
proof of image/audio quality. git diff --check; confirmed app/ unchanged. No
runtime tests/build needed for planning-only files. Preparation script is external
at /tmp/prepare_sentence_bank_draft.py; the actual readable text is committed.

---

# Latest feedback: number-word answers — planning only

2026-10-28: For sieben show the numeral 7, not seven balls. Apply numeral
answers to other number words when added. Recorded in docs/NEXT-VERSION.md for
the next implementation; no app, artwork, audio, build or deployment changes.
This supersedes the earlier seven-ball illustration requirement.

---

# Latest feedback: sentence grammar and relation mixing — planning only

The user also supplied a screenshot confirming “Ein Maus ist im Haus.” The
correct form is “Eine Maus ist im Haus.” All four mouse sentences inherit a
hard-coded Ein prefix; fix their text and matching full-sentence audio together,
review all noun/article agreement and preserve IDs/progress. Added to the pending
checklist; this is not corrected in the published app yet.

The user reports prompts all using am in Level 33 and asks to record a plan,
without implementation. Add real within-round im/am variety so repeated outside
picture matching cannot replace reading. Both relations are defined already;
actual adaptive selection needs investigation, particularly old profiles with
secure im history and unseen new am targets. Check fresh/migrated/paused states,
avoid predictable alternation and review Levels 17/32 too. Detailed checklist:
docs/NEXT-VERSION.md. Only planning documentation changed; no app/audio/test/build
or deployment changes. The verified v9 release below remains current.

---

# Phonics Lab v9: close word recognition and meaningful pictures

Canonical repository: https://github.com/PJendritza/phonics-lab .
Implementation branch: close-reading-and-illustrations. Checkout: /workspace/Kalulu-DE.
Read AGENTS.md and recent Git history before continuing. The v8 checkpoint below
is historical; its earlier planning-only holds are superseded by this release.

## Authorised and implemented

The latest request asks for harder word recognition with close spellings and all
previously discussed improvements. This includes the deferred instruction,
picture-feedback, AI-illustration and sentence-comprehension work.

- Confident whole-word listeners get one, then all, same-initial one-letter
  alternatives. Examples: Sofa/Sofe/Sofu/Sufa, Hase/Hose/Hame/Hafe. Only successful
  word history raises the challenge; phoneme success alone does not. Recent errors
  ease the next question. Authored forms preserve length, first letter, taught
  multi-letter units and doubling. See/Tee keep ordinary recorded-word choices
  rather than breaking ee. Forms are silent comparison choices, never targets,
  new speech, skill/mastery keys or spaced-review entries. Some spellings may
  coincide with rare words/names; no dictionary classification is claimed.
- Existing numbered groups, anti-repetition and saved spaced practice continue.
  Strong words are not immediately repeated; mistakes return after other work.
  The optional due-review route preserves the child's forward cursor.
- Wrong picture selections stay silent. Wrong real written-word selections with
  recordings retain their own sound; wrong letters still play only their isolated
  sound. After two errors only the original correct task is modelled with one
  choice; guided taps neither score again nor count as independent mastery.
- The weak-e instruction uses concrete Tomate/Banane examples rather than a bare
  E/I name. Three complete instructions regenerated; human words/phonemes unchanged.
- Four AI-generated picture-book atlases replace the old hand-drawn icons. Forty
  object sprites plus two backgrounds serve 41 word pictures (seven uses exactly
  seven generated balls) and consistent im/am scenes. Image source prompts/hashes,
  conversion commands and licensing context are recorded. Four WebPs: 879,262 bytes.
- 33 levels, first fourteen numbers/IDs unchanged. Common sentence words move to
  15, familiar word-to-picture reading to 16, new short phrases to 17; word pairs
  continue at 18–31. Level 32 now contrasts full subject/relation sentences, and
  33 expands to sixteen subject/relation/location combinations. Three basic or
  four advanced choices ensure a single keyword cannot uniquely solve a question.
- Stable IDs, all earned flowers/scores/history, pending question choices/errors,
  goal totals, partial words and backups survive. Six old noun-only sentences and
  their recordings remain for exact saved-question/review resume. Expanded
  comprehension needs new evidence; old pass flags do not fabricate mastery.
  Old completed courses enter new phrases, skip already-passed intervening lessons
  and reach the new sentences. Other current cursors remain at their saved IDs;
  newly earlier material is selectable in the map. v6 completion begins at Level 15.
- app/ remains the complete dependency-free static website. No microphone,
  speech recognition, account, paid API, new hosting, scheduling or engine added.
  Full illustrated-site cap is now 4 MB; media load on demand. The clean published
  package has 168 files / 3,387,716 bytes, app asset hash f5464eac2222.

Implementation rules: docs/CLOSE-READING.md, docs/READING-CURRICULUM.md and
provenance in docs/ILLUSTRATIONS.md / docs/illustration-sources.json.

## Executed commands and verification

```sh
# Already-installed free local model/cache; no external paid generation.
/workspace/kalulu-tools/tts/bin/python scripts/prepare_reading_audio.py
python3 scripts/prepare_illustrations.py
node --test tests/learning.test.mjs tests/content.test.mjs tests/reading.test.mjs tests/spacing.test.mjs tests/close-reading.test.mjs
python3 scripts/audit_audio.py
python3 scripts/build.py
# Existing preview/phonics-lab -> ../site symlink; server remains external to Git.
python3 -m http.server 8070 --bind 0.0.0.0 --directory /workspace/kalulu-browser-build
node tests/browser.cjs
node tests/reading.cjs
node tests/close-reading.cjs
node tests/spacing.cjs
node tests/mobile-smoke.cjs
node tests/profiles.cjs
node tests/word-hints.cjs
node tests/level-navigation.cjs
node tests/choice-help.cjs
git diff --check
```

55 unit/content tests pass, including all-stage forward progression, exact close
forms, phoneme-vs-word adaptation, error easing, quiet feedback, target-only
review records, every active sentence contrast and real v7/v8 legacy migrations.
Audio audit: all 136 clips decode and match pinned hashes (76 human, 11 isolated
phones, one effect, 22 instructions, 26 sentence/phrase recordings including six
legacy clips). Only soft_words, sentence_words and sentence_where changed among
existing audio files; thirteen clips were added. Human/isolated clips are identical.

The nine Playwright suites exercise real MP3/WebP decoding, keyboard operation,
automatic advance, failure/replay recovery, profiles/backup, exact saved choices,
teaching/assistance/scoring, forward continuation, spacing/review return paths,
font loading, stable tiles/reduced motion and 320/390/768px mobile/tablet layouts.
All nine suites pass. Core browser, reading, spacing and close-reading checks were
refreshed after the final See/Tee content edit and match app hash f5464eac2222.
JSON evidence: docs/verification/v9-close-reading.json, v8-spacing.json (updated
for current v9 content) and docs/verification/2026-10-18/ (directory date is legacy).
Contact sheets and actual phone-sized previews were visually inspected outside Git;
an atlas letterbox leak found during inspection was corrected before final checks.

These are executed Chromium emulation/media tests, not a physical-phone test or
native German/educational validation. Parent review of the generated artwork,
word alternatives, relation pictures and instruction speech remains useful.

## Publication / next step

Published and verified 2026-10-25:

- App source: [ab59be5fa62466c32fac746fc3f119ba7c475cce](https://github.com/PJendritza/phonics-lab/commit/ab59be5fa62466c32fac746fc3f119ba7c475cce), pushed to main and close-reading-and-illustrations.
- Generated gh-pages: [b992eb97dbcf8ac7046ce1d2d6fbfa9035c50daf](https://github.com/PJendritza/phonics-lab/commit/b992eb97dbcf8ac7046ce1d2d6fbfa9035c50daf).
- Public: https://patrickjendritza.com/phonics-lab/?v=9.0.0 ; sound review:
  https://patrickjendritza.com/phonics-lab/audio-review.html?v=9.0.0 .
- Live BUILD_INFO reports v9.0.0, clean source ab59be5fa624, asset f5464eac2222.
  scripts/verify_live.py matched all 168 HTTPS files, 3,387,716 bytes with TLS
  verification enabled. Evidence timestamp: 2026-10-25T20:15:52.945725+00:00.

```sh
git push -u origin close-reading-and-illustrations
git switch main
git merge --ff-only close-reading-and-illustrations
git push origin main
python3 scripts/build.py
python3 scripts/publish.py --checkout /workspace/kalulu-browser-build/publish-v9-ab59be5
python3 scripts/verify_live.py
```

No Pages settings changed. This documentation/evidence follow-up is separate
from the deployed app source; it does not require another app build/deployment.

An additional ad hoc public-URL Playwright smoke check failed at page.goto with
net::ERR_CERT_AUTHORITY_INVALID before loading any app code. Diagnosis: the cloud
HTTPS proxy presents a certificate issued by OpenAI, LLC/openai.com, trusted by
the system Python CA bundle but not this Chromium instance. Runtime status is
connected with enforced unrestricted HTTP policy. No certificate checks were
disabled, proxies bypassed or unrelated browser settings changed. This blocks
only that extra live Chromium check; all nine local packaged browser suites and
all public certificate-verified byte checks pass. No physical-device/browser
playability claim is made. The short blocker record is v9-live-browser.json;
the failed ad hoc script/log remains external, not a maintained app test.

Next: try Level 17 and Levels 32–33 plus a repeated successful word-listening round
(e.g. Level 18) using the parent's level preview. Check whether close choices and
im/am pictures are fair and recognizable before expanding new reading content.
A future separate content step can add action/role contrasts and short connected
texts; do not automatically add speech recognition or claim a validated course.

---

# Phonics Lab v8: grouped levels and spaced practice

Canonical repository: https://github.com/PJendritza/phonics-lab .
Implementation branch: grouped-levels-spaced-review. Checkout: /workspace/Kalulu-DE.
Read AGENTS.md and recent Git history first.

## Latest authorised work

The user asked for reasonable level names/groups, retained numbering, fewer
unnecessary repeats and spaced retrieval of mistakes. This release is scoped to
that request. Earlier voice/picture-feedback/AI-art changes remain deferred, as do
moving sentence words earlier and adding more sentence-comprehension content.
The new Level 31 name honestly describes word reading in sentences; its content
and last-noun shortcut are not fixed by a naming change.

## Implemented

- Five contiguous map groups; all 32 numbers and persistent IDs retained. Names
  and activity labels distinguish listening, word building, independent reading
  and sentence understanding. Titles appear in the exercise's level selector too.
- The weak-item selector's old 0.08 last-item penalty could cause back-to-back
  questions. New selection excludes the previous two completed skill targets
  when the pool has at least three, then prioritises unseen/weak/due work.
- Successful independent retrieval expands preferred question gaps and saved
  review intervals (1/3/7/14/30 days). Mistakes or assistance reset the streak;
  they can return after intervening lesson questions and become due again after
  ten minutes. Teaching taps and duplicate solved taps cannot advance the clock.
- New fixed-at-start goals adapt to target count/knowledge, 3–18 questions, to avoid
  padding secure sets. A new three-word practice set has six questions. All saved
  unfinished goals remain exact; no mid-round goal changes or early completion.
- ↻ Wiederholen offers due work explicitly. Due skill keys are counted once across
  overlapping levels; hearing/reading remain distinct. Short review queues test
  each due target once and preserve the latest course cursor and paused question.
  A paused review refreshes its return path if the child moved forward meanwhile.
- Missing spacing metadata migrates without resetting version-3 profiles, old
  scores, pending choices or backups. Existing curriculumVersion 7 remains because
  no content IDs/order changed. The home screen refreshes dues on foregrounding.
- No new audio or image assets, models, packages, accounts or paid API. All 123
  active clips and the full audio manifest remain byte-identical to v7.
  Detailed rules/limits: docs/SPACED-PRACTICE.md.

## Executed checks

```sh
node --test tests/learning.test.mjs tests/content.test.mjs tests/reading.test.mjs tests/spacing.test.mjs
python3 scripts/audit_audio.py
python3 scripts/build.py
python3 -m http.server 8070 --bind 0.0.0.0 --directory /workspace/kalulu-browser-build
# Existing preview/phonics-lab -> ../site symlink exercises the hosted path.
node tests/browser.cjs
node tests/reading.cjs
node tests/spacing.cjs
node tests/mobile-smoke.cjs
node tests/profiles.cjs
node tests/word-hints.cjs
node tests/level-navigation.cjs
node tests/choice-help.cjs
```

45 pure/content tests passed: every stage interleaves a very weak target; error
retrieval waits for intervening questions; intervals grow across days; assistance
cannot become independent mastery; legacy known words get delayed reviews; one
isolated due word is tested once; review restores/upgrades the forward cursor;
malformed spacing/queue imports reject safely. Full 32-level progression passes.
All 123 active MP3s decode with headroom/quiet endings; old bytes are unchanged.

New actual-playback browser checks passed for grouping, a wrong-picture question
returning after two other questions, exact resume, old-profile migration into due
review, no duplicate awards after reload, next-day review scheduling, preserved
higher questions, unchanged saved 18-question goals and all three mobile sizes.
All eight browser suites pass after the review-cursor correction, including full
app flow, reading, grouping/spacing, mobile, profiles, word hints, level navigation
and choice help. Full MP3 decode/playback coverage includes the three retained
adult comparisons. All page-error checks are empty; runtime requests stay local
to the static app. Exact app SHA256:
543ef560c6d8d6c023dd3933e50c334190a426782a311f881db68d64f11343af.
An initial run exposed old hard-coded goal expectations; assertions were updated
to check adaptive goals while explicitly preserving old saved totals. A review
return-cursor edge case was fixed and all affected checks rerun successfully.

## Verified publication

- App source b17b2177700f0cc7ab226c8935509ad3dbf100b4 is pushed to main and
  grouped-levels-spaced-review through normal commits/pushes.
- Clean `python3 scripts/build.py`: 148 files, 2,267,021 bytes, sourceDirty false;
  asset version 543ef560c6d8. No generated builds/models/source caches in Git.
- Executed `python3 scripts/publish.py --checkout
  /workspace/kalulu-browser-build/publish-v8-b17b217` successfully, including current
  full-browser, reading and spacing evidence gates.
- Deployment bb5b1d133ad20f2cdf7f4ede3f1035a318afa77a on existing gh-pages.
- Public BUILD_INFO reports 8.0.0 and source b17b217. Executed
  `python3 scripts/verify_live.py`: all 148 certificate-verified HTTPS files exactly
  hash-match the tested package (2,267,021 bytes). Evidence remains at
  docs/verification/2026-10-18/live.json; new spacing evidence is v8-spacing.json.
- Play: https://patrickjendritza.com/phonics-lab/?v=8.0.0
- Source: https://github.com/PJendritza/phonics-lab/tree/grouped-levels-spaced-review
- Subsequent documentation-only commit records publication; the deployed app
  source remains b17b217. No hosting settings, new secrets, paid APIs, external
  scheduler or microphone feature were introduced. No unresolved build/Git/hosting
  blocker remains. Physical-phone and educational validation are not newly claimed.

Next: try the grouped map and a three-word level, then review an
existing learner's ↻ button. This is a heuristic prototype, not a validated memory
model or physical-phone test. Small pools cannot meet arbitrarily long preferred
question gaps; fixed goals fall back to less-recent targets, while strict immediate
repeat prevention holds. New shorter rounds and calendar review address the excess
padding. Next substantive work remains the pending voice/art/reading-comprehension
plan; do not treat it as implemented or start generation without authorisation.

---
Historical v7 and older context follows.

# Phonics Lab v7 status

Updated 2026-10-19 (Europe/Berlin). Canonical repository:
https://github.com/PJendritza/phonics-lab . Feature branch: reading-comprehension.
Read AGENTS.md and recent Git history. Source checkout: /workspace/Kalulu-DE.

## Latest feedback: plan saved, implementation explicitly deferred

On 2026-10-19 the user requested a written plan only, with no work on the app yet.
Planning branch: plan-reading-polish. Full checklist: docs/NEXT-VERSION.md.

1. Review the confusing E/I/weak-e explanation and actual speech in Level 18
   (Tomate/Banane); distinguish the written letter e from its weak ending sound.
   Checked the source instruction text only; no listening diagnosis or fix made.
2. Remove automatic wrong-picture word/sentence playback from picture-matching
   tasks (user thinks approximately Level 17). Keep visual retry, explicit help
   and appropriate two-error teaching; retain the earlier isolated-letter
   feedback rule for sound tasks.
3. Replace the unattractive/unclear SVG drawings with a consistent set of simple,
   appealing AI-generated illustrations, optimised for recognition on phones.
   No photorealism or written answer labels. Maintain clear sentence contrasts.

This checkpoint changes documentation only. No app code/assets, generation,
tests, build, hosting or deployment changed. The verified public v7 release and
its source/deployment commits below remain current. Next action is to wait for
the user's implementation request, then follow the new checklist before adding
further curriculum content.

## Implemented from the reading-comprehension request

The user set speech detection aside and authorised expanded vocabulary, independent
word reading, optional syllable support and the first sentence comprehension tasks.
Levels 1–14 retain their IDs and content. Levels 15–32 append human-word listening,
word-to-picture reading, longer words/spelling patterns and short sentence-to-picture
comprehension. See docs/READING-CURRICULUM.md for the exact sequence and limits.

- 35 additional complete human word recordings; 58 word/numeral/function-word entries
  in total. 41 picture-word targets, with original local SVG drawings. New patterns
  include voiced s, weak endings, doubled consonants, ei, au, ie, ee and oo.
- Independent reading never automatically plays the answer. Generic entry guidance
  explains the task. Optional read-aloud or syllable/pattern help persists assisted
  state and disqualifies first-try mastery. Reading/meaning skills are separate
  from the previous sound-to-print skills.
- Fourteen controlled sentences. The final level varies both subject and location,
  including same-subject/different-place and same-place/different-subject choices.
  All written sentence tokens have appeared earlier. This is narrow sentence
  comprehension, not stories or a validated reading-comprehension assessment.
- Later levels start with choices. Two mistakes still trigger teaching and restore
  the original choices without extra rewards. New goals remain 18 complete questions;
  existing chime, flower, sparkles and automatic advance are retained. No microphone.
- Original version-3 storage key/schema retained, with curriculumVersion 7. Existing
  14-level finishers continue at Level 15; paused questions, goals, choices, errors,
  help states and rewards survive. No accounts, uploads, paid APIs or scheduling.
- 76 human clips, 11 isolated Kalulu phones, 21 full-sentence instructions, 14 optional
  sentence readings and one nonverbal effect. All 62 old active MP3s stay byte-identical.
  New sentence speech uses unchanged local Thorsten High 1.5 / added 0.3 s pause.
- The complete on-demand-audio package cap is now 3 MB. The current test build is
  about 2.25 MB. Source recordings, voice model, dependencies, generated builds and
  screenshots stay outside Git. New provenance and per-clip hashes are retained.

## Executed verification

```sh
# Discovery metadata and originals were cached externally. Reproduction:
/workspace/kalulu-tools/tts/bin/python scripts/prepare_reading_audio.py
node --test tests/learning.test.mjs tests/content.test.mjs tests/reading.test.mjs
python3 scripts/audit_audio.py
python3 scripts/build.py
# Existing server: /workspace/kalulu-browser-build on port 8070,
# preview/phonics-lab -> ../site
node tests/browser.cjs
node tests/reading.cjs
node tests/mobile-smoke.cjs
node tests/profiles.cjs
node tests/word-hints.cjs
node tests/level-navigation.cjs
node tests/choice-help.cjs
```

34 pure/content tests pass, including complete 32-level state progression,
separate reading mastery, assistance/no false first success, exact resumed help,
sentence distractor contrasts, old-course migration and sentence vocabulary checks.
All 123 active MP3s decode with headroom/quiet endings. Existing 62 output hashes
are unchanged against the v6 baseline. New 35 human originals have pinned source
hashes and explicit Commons author/license attribution.

The new reading browser suite passes with actual playback: all 18 appended levels
execute a response and automatic transition; words are silent until help; syllable
help preserves spelling/choices through reload; wrong-picture audio corresponds to
that choice; two-error teaching gives no extra progress; full 18-question sentence
practice earns one flower. Four picture choices fit at 320×568, 390×844 and
768×1024. Adult sound review exposes all 14 sentence clips. Zero app errors or
third-party runtime requests in those checks. Profile, word-hint, mobile,
level-navigation and choice-help regressions also pass. Final full-browser suite
passes too, including all 126 active/comparison MP3 decodes, actual navigation,
profiles/imports, keyboard, blocked-media recovery and automatic flow. Exact app
SHA256: c4a39a6756b6f0f167e3fe248e44184eca285de44e452a1b30a929e67dac9771.

Diagnosis: a preliminary reading run stopped on not-yet-downloaded Biene audio;
it was rerun successfully after all words arrived. Initial compact reading layouts
put the last picture below a 320×568 viewport; corrected, then real-browser checks
passed at all three sizes. Wikimedia temporarily returned HTTP 429. Retained caches,
respected the initial 600-second pause, reduced request pace and used properly
attributed alternative recordings. Final sources are all present, including
Jeuwre's Sonne2/Leim2/See2/Tee2/das2/ist2 variants. No synthetic-word substitution.
No TLS or hash checks were disabled. All new audio/illustrations still require
native-speaker/educator review; technical checks do not establish learning efficacy.

## Verified publication

- Tested app source: 8f8c124142811593b7c509c3d4796535d6f6b6e1, pushed to
  reading-comprehension and main with normal pushes.
- Clean `python3 scripts/build.py`: 146 files, 2,254,626 bytes, sourceDirty false;
  asset version c4a39a6756b6. No generated build/model/source-cache files in Git.
- Executed `python3 scripts/publish.py --checkout
  /workspace/kalulu-browser-build/publish-v7-8f8c124` successfully.
- Deployment commit: e59c2952a6b4aee6d831a908a6f998495e754aae on gh-pages.
  Existing hosting/settings remain unchanged; no new hosting or account.
- Waited for public BUILD_INFO to report 7.0.0 and source 8f8c124, then executed
  `python3 scripts/verify_live.py`: all 146 public HTTPS files exactly hash-match
  the tested package, 2,254,626 bytes. Evidence: docs/verification/2026-10-18/live.json.
- Play: https://patrickjendritza.com/phonics-lab/?v=7.0.0
- Sound review: https://patrickjendritza.com/phonics-lab/audio-review.html?v=7.0.0
- Source branch: https://github.com/PJendritza/phonics-lab/tree/reading-comprehension
- Later documentation-only commit records publication; the deployed app source
  remains 8f8c124. Browser evidence is tied to the unchanged app hash, not docs.

No unresolved build, Git or hosting blocker remains. The environment already had
all required Python/Node/ffmpeg/Piper/Playwright/Chromium tools; no new secret,
cloud configuration, paid service or scheduler was needed.

Next: test Levels 15, 17, 19, 23, 31 and 32 through Level → parent
preview checkbox. Review picture recognisability as well as new word/sentence audio.
Physical-phone playback and native pronunciation are not newly certified by cloud
Chromium. Next teaching work: explicit final-devoicing transfer (Laub/Sieb currently
have whole-word models), ch/sp/st, consonant clusters, actions/role reversals, then
connected short texts after actual child/educator feedback.

---
Historical v6 and earlier release context follows; v7 above supersedes its active status.

# Phonics Lab v6 status

Updated 2026-10-18 (Europe/Berlin). Repository:
https://github.com/PJendritza/phonics-lab . Branch: choice-first-sound-feedback.
Read AGENTS.md and recent Git history. Checkout stays /workspace/Kalulu-DE.

## Implemented from the latest phone feedback

- Later levels (2–14) start immediately with multiple choices, including word
  building without a copied model. Level 1 retains first-sound introductions.
- After two mistakes per question/current block, the selected wrong sound finishes,
  then the original task cue plays with only the correct answer interactive.
  Invisible placeholders preserve that answer's old location. A teaching tap gives
  the normal small confirmation but no extra progress/point or independent mastery;
  the original choices return for another try. Error history makes first-try false.
- help=pending/show/ack and misses are saved per round. Pause, level switches and
  reload preserve teaching/partial states without duplicate rewards. Old untouched
  later introductions upgrade to choices; attempted/solved work keeps its meaning.
  Old non-building questions with two recorded mistakes resume with help.
- Wrong letters now route through PHONEMES to one isolated sound, with no unrelated
  word or prefixed whole beginning/ending instruction. ll shares l. A selected
  whole word in a word-reading task still plays that exact word. Original whole
  German task cues, all 41 human targets and all nine Thorsten High instructions
  remain unchanged byte for byte.
- Eleven CC BY-SA 4.0 extracts from pinned original Kalulu language assets. Ten
  complete first standalone French phones before a long pause; h is the breath
  portion of a dedicated Portuguese /h/ sound asset, excluding its voiced release.
  No word was cropped. Source hashes, intervals, attribution and processing are
  explicit; sources are not certified native-German recordings. See PHONEMES.md.
  New clips are easy to audition via Töne prüfen → Einzellaute; stops/h especially
  need listening review. No new synthesis engine or paid generation.
- Flower width increased to 62–76px, stronger petals/center contrast. The same seven
  particles are larger (9×12px), darker and move inward from a wider radius. No
  answer-target movement, longer success delay or added particle count. Reduced
  motion retains the static check/meter. Four word choices still fit at 320×568.
- Generated JSON is minified without removing provenance/license fields. Readable
  source manifests remain; build stays below the existing 1 MB budget.

## Executed checks

```sh
python3 scripts/prepare_phonemes.py
node --test tests/learning.test.mjs tests/content.test.mjs
python3 scripts/audit_audio.py
python3 scripts/build.py
# Existing local server: /workspace/kalulu-browser-build, port 8070,
# preview/phonics-lab -> ../site
node tests/browser.cjs
node tests/mobile-smoke.cjs
node tests/profiles.cjs
node tests/word-hints.cjs
node tests/level-navigation.cjs
node tests/choice-help.cjs
```

27 pure/content tests passed, covering choice-first stages, assisted states, old
save migration, no guided scoring/mastery, source hashes and sound-only routing.
Audio audit checks all 62 active files; original three adult comparisons are also
browser-decoded. Mobile checks at 320×568/390×844/768×1024 cover the larger flower,
fixed feedback layout, visible four-word choices and reduced motion. Profiles,
word-hint and level-navigation regressions passed. Dedicated actual-playback tests
verify the exact Fisch end-sound/wrong-f case, one-choice fallback and pause/reload.
The final full-browser regression passed, including all 65 MP3 decodes, full
levels, profiles/imports, keyboard, retry and automatic progression. Exact app hash:
1d1af35b9128081edc001e641ce3f8fa77bf627ecf644e71957eb9d26964c7fb.
Publication is verified: all 83 public files match the tested package exactly.
The final clean package is 993,427 bytes, below 1 MB.

Research/diagnosis: several Commons IPA demos explicitly include surrounding
vowels ([afa]/[asa]/[aha]) and were rejected as direct feedback. Kalulu Look & Learn
has a separate first isolated sound before a pause; spectrograms/source segmentation
were inspected, and all original MP3s match the pinned LFS hashes. h is a short
breath extract from a sound asset, not from a word. Added gentle trailing fades to
avoid a hard noise boundary; final audit/browser checks are repeated on that audio.
One new browser fixture initially omitted re-enabling parent preview after reload;
corrected the test to use the UI checkbox rather than weakening level availability.
Full runs were repeated after final media/page/migration changes. The browser
runner now verifies that the served asset hash matches source at the start and that
source remains unchanged through the run, preventing stale-package evidence.
Final reliability corrections cover replay recovery when second-error phoneme
playback fails and removing assisted highlights when returning to choices/next
blocks. Dedicated browser regressions exercise both cases.

## Verified release and next useful step

- App source: 6509d5dae7e561fe80d6bb8b96b10b5a935fb187, pushed to
  choice-first-sound-feedback and main.
- Clean python3 scripts/build.py: 83 files, 993,427 bytes, sourceDirty false.
- python3 scripts/publish.py --checkout /workspace/kalulu-browser-build/publish-v6
  pushed deployment 7eb3d003dbd50a0c5b6abc4e2a7d8d3b8fa569e2 normally to gh-pages.
- Public BUILD_INFO reports 6.0.0 and source 6509d5d. Executed
  python3 scripts/verify_live.py: all 83 certificate-verified HTTPS files exactly
  match the tested package. Evidence: docs/verification/2026-10-18/live.json.
- Play: https://patrickjendritza.com/phonics-lab/?v=6.0.0
- Review: https://patrickjendritza.com/phonics-lab/audio-review.html?v=6.0.0
  Select Einzellaute for the 11 new clips.
- Subsequent documentation-only commit records publication. Deployed app source
  remains 6509d5d; no hosting/domain/settings changes or new service.

Next: user tests the v6 link, later-level choice-first flow, two-error support and
isolated wrong-letter feedback. Listen especially to the new stops/h clips.
Technical audio checks are not a native-speaker/educator listening approval. No
physical-phone v6 playback test is claimed. Preserve the approved instruction voice
(Thorsten High 1.5, added 0.3-second sentence pause) and existing local learners.

---
Historical v5 status below; current v6 notes supersede its context-word feedback.

# Phonics Lab v5 status

Updated 2026-10-18 (Europe/Berlin). Repository:
https://github.com/PJendritza/phonics-lab . Feature branch: numbered-levels-update.
Read AGENTS.md and recent Git history. Local checkout remains /workspace/Kalulu-DE.

## Implemented from the agreed update

- Thorsten High instructions: length_scale=1.5, 0.3 seconds added between separately
  generated sentences. Nine instructions regenerated, all 41 human targets unchanged
  byte for byte. Pinned model/config hashes and settings in scripts/tts-settings.json
  and each instruction's manifest entry. No paid API or heavier model installation.
- Local regular/bold Andika 7.000 subsets, default single-storey a and cv39 curved l.
  Internal family renamed Phonics Lesson for OFL reserved names. Original font
  source/license metadata retained. Reproduction generates stable hashes and
  content-hashed filenames. German characters and l/I/1 displayed on About.
- Levels approximately 50% longer: original 9→14; new 8→12, 10→15, 12→18. Added
  questions provide choices after the existing introductions. No extra repeated
  one-choice introduction phase; no timing-based scores. Existing pending totals
  keep their exact original goals on resume.
- Header Level link, exercise Level N dropdown-style button, numbered quick grid
  and descriptive map. Parent preview checkbox still allows later-level testing.
- Wrong taps play the selected option's human recording, not automatically the
  requested target. Context exercises use complete example words; unavailable pure
  consonants in word-building use an explicitly announced onset/ending example.
  Controls wait for speech; replay returns to the requested target. No wrong-score
  reward, target motion or spoken success praise.
- Each correct tap/block gets a restrained seven-particle sparkle, small check,
  existing success tune and animated growing stem/leaves/petals. Cumulative progress
  remains visible; automatic next-question delay remains 340 ms. Reduced-motion
  preference removes decorative animations. Fixed feedback height keeps choices
  stationary even while a two-line word-context label is shown.
- Successful current levels continue to the next numbered level even with earlier
  unfinished stages. No automatic weak-stage fallback. Final success offers explicit
  review selection. Profiles store a continuation cursor and per-level paused
  questions, preserving partial/solved/wrong answers across navigation/reload.
  Mastery still requires independent accuracy; jumps never mark skipped levels passed.
  Data version/key remain v3; old v3 saves infer the cursor from pending/highest
  completed stage. v2 migration/backups and up to eight local profiles are retained.

## Executed validation

```sh
/workspace/phonics-fonts/venv/bin/pip install 'Brotli==1.1.0'
/workspace/phonics-fonts/venv/bin/python scripts/prepare_fonts.py
# Repeated generation produced identical font hashes.
/workspace/kalulu-tools/tts/bin/python scripts/prepare_audio.py --instructions-only
node --test tests/learning.test.mjs tests/content.test.mjs
python3 scripts/audit_audio.py
python3 scripts/build.py
# Existing server serves /workspace/kalulu-browser-build at port 8070,
# preview/phonics-lab -> ../site exercises the Pages prefix.
node tests/browser.cjs
node tests/mobile-smoke.cjs
node tests/profiles.cjs
node tests/word-hints.cjs
node tests/level-navigation.cjs
```

Passed: 22 Node tests; all 51 current audio decode/headroom/quiet-ending
checks; profile and word-hint browser regressions; actual-playback numbered-level
navigation tests; reduced-motion mobile checks at 320x568, 390x844 and 768x1024.
Navigation suite checks real selected-option source files, preserved partial/solved
rounds and legacy goals, no double rewards, forward continuation despite skipped
lower stages, final review choice and actual Andika loading with cv39. No page errors.
Screenshots outside Git: v5-letterforms.png, v5-font-sample.png, v5-graphemes-*.png.
The full browser regression also passed, including real MP3 playback/decode, complete
14/12/15/18-question goals, error recovery, success-effect failure, migration,
profile import/export and keyboard interaction. Exact app SHA256:
fe987b493899f447d07e29386db37d50aad6459df1ea459a786ff0dde3bb5bbf.
The final clean build and publication are complete. All 72 live HTTPS files match
the tested package exactly: 910,105 bytes, below the 1 MB budget. See live.json.

Development dependencies: external Piper 1.4.2, pinned Thorsten High ONNX;
fontTools with Brotli 1.1.0. Normal app/build require no synthesis/font tools.
Font generator's first attempt lacked Brotli; installed it in an external venv and
regenerated successfully. New navigation test initially assumed CSS serialization
would retain an explicit feature value 1; Chromium serializes enabled cv39 without
it. Corrected the assertion to accept both equivalent forms. Its test-only media
hook also needed a null guard on About, which has no lesson element. The old browser
suite's final keyboard check assumed post-final automatic review; updated it to
explicitly choose a numbered review level as now intended. These checks were rerun.

## Release and next step

Publication verified:
- App source 7fc8c23c786219f0cf75d14a95154744cb0658fc, pushed to numbered-levels-update
  and main. Clean python3 scripts/build.py: 72 files, 910,105 bytes, sourceDirty false.
- python3 scripts/publish.py --checkout /workspace/kalulu-browser-build/publish-v5
  pushed normal deployment f3b8e1a9ea420c579bb5f55c4d86d002df62c3a2 to gh-pages.
- Initial BUILD_INFO check returned v4 during Pages propagation. After it reported
  v5.0.0 and source 7fc8c23, python3 scripts/verify_live.py passed all 72 files over
  certificate-verified HTTPS. Evidence: docs/verification/2026-10-18/live.json.
- Play: https://patrickjendritza.com/phonics-lab/?v=5.0.0
- Sound review: https://patrickjendritza.com/phonics-lab/audio-review.html?v=5.0.0
- Subsequent documentation-only commit records the audit; deployed app source is
  7fc8c23, distinct from that documentation commit. Source/main and generated
  deployment branches remain separate; no hosting/domain/settings changes.
Next user check after release: open the v5 link, resume an existing profile, jump
between levels without losing a partial word, hear selected wrong options and try
higher-level success. Listen to the regenerated instructions on phone speakers.
No physical-device v5 test or native/educator approval of every clip is claimed.
Cloud public Chromium previously had a proxy-CA issue; local real-playback checks
and HTTPS byte verification are separate evidence and preserve TLS verification.

---
Historical v4 status below; current behavior and pending release supersede its
old next-version plans. Earlier verification revisions remain in Git history.

# Phonics Lab v4 status

Updated 2026-10-18 (Europe/Berlin). Repository:
https://github.com/PJendritza/phonics-lab . Read AGENTS.md and recent Git history.
Feature branch: fluent-progress. Local checkout stays /workspace/Kalulu-DE.

## Latest feedback recorded for the next version

Latest additions: successful higher levels must continue forward to the next
numbered level, never silently send the learner back to a weaker/unfinished lower
level. Earlier review should be explicit. Update continuation state independently
of weakest-skill selection while preserving independent mastery and existing saves.

Voice decision from listening samples: regular Thorsten High at length_scale=1.35
with 0.2 seconds added between sentences is approved for the next update. Generated
sample duration 3.866 seconds; earlier High samples at 1.8 + 0.4-second pause were
too slow, and 1.25 without extra pause was faster. High model source SHA256:
9df1c43c61149ef9b39e618e2b861fbe41e1fcea9390b2dac62e8761573ea4f1.
All samples/models remain outside source; no app audio replaced yet.

Assessed user's free-model list against official sources: Qwen3-TTS 0.6B/1.7B
explicit German support, Apache 2.0; Chatterbox Multilingual V3 exists, 0.5B,
German support, MIT, documented CPU option; XTTS-v2 CPML non-commercial;
OpenAudio S1-mini redirects to fishaudio/s1-mini, gated and CC BY-NC-SA 4.0.
No empirical quality ranking or successful local inference is claimed. Current
environment: five reported CPUs, ~33 GiB RAM, no nvidia-smi or /dev/nvidia* device.
Heavy free models need a bounded CPU trial before promising autonomous generation.
Official demos exist but queues/quotas/access are not verified. See updated
docs/VOICE-OPTIONS.md. No installation, heavy download or model execution for this
assessment. Budget: no paid API/GPU recommendations or assumed subscription credits.

Further phone feedback: make flower growth clearer and add a restrained local
sparkle/confetti on each correct press, preserving stationary choices, the tune,
automatic flow and reduced-motion accessibility. Synthetic instructions sound too
fast and insufficiently natural; human vowel/word recordings are liked and should
stay. Added docs/VOICE-OPTIONS.md with current Piper settings, slower local option,
OpenAI/ElevenLabs/Azure alternatives and official documentation links. This is
documentation research, not a synthesis/listening benchmark or API-access test.
No new audio, application changes or publication in this task.

The user is testing v4 on their phone, reports it is pretty good and likes the
current success feedback. Requested planning notes (no implementation this turn):
number the exercise stages as levels and add an easily accessible numbered selector
for jumping between them, especially during testing; wrong answers should play the
selected option's audio rather than only replay the requested target. Correct
answers retain the current short tune/check, visible progress and automatic advance.
Details and consonant-audio constraints are in docs/NEXT-VERSION.md.

Additional agreed plan: bundle Andika with its single-storey a and curved-tail l
(`cv39=1`); increase level question counts by roughly 50% (8→12, 9→14, 10→15,
12→18). Extra questions should give independent choices after the introductions,
not lengthen the one-choice introduction phase. Preserve existing pending-level
goals on resume and extend validation/tests for the new totals when implemented.

Documentation-only updates on next-version-feedback-notes and font-and-length-plan. No app, audio, storage,
build or deployment changes; v4.0.0 remains the verified live release below.
Validation: git diff --check. Next development task: implement the recorded plan
and verify font shapes, longer goals, navigation/resume, selected-option playback
and unchanged mastery rules.

## Current work: automatic practice, cumulative goals and consonants

Implemented user-requested v4.0.0: minimal profile/play entrance, automatic advance
about 340 ms after each complete answer, quiet nonverbal chime/check and no spoken
success messages. Wrong answers stay with stationary choices and replay/time.
Every correct choice advances a visible fixed level meter/flower, including partial
grapheme blocks. Goals are 8–12 questions, never early completion. Each finished
level adds a flower to the field; practice rewards are separate from accuracy mastery.
One play button remains at the level boundary. Parent later-stage checkbox retained.

Expanded eight to fourteen stages and 20 to 41 complete human target recordings.
New initial f/n/l/sch and b/d/g/h; final f/s/sch/t/k; more monosyllabic words; reading
and block-building Fisch/Schaf/Hut/Ball with sch/ll. These are natural whole-word
context exercises, not unverified isolated consonant samples or letter names.
Nine full-sentence Piper instructions and one own nonverbal effect; 51 active clips
plus three historical adult comparisons. Individual sources/licenses/hashes retained.
Five optional words hit Commons HTTP 429 after bounded retries and were omitted;
all current references resolve. Full pronunciation/listening approval remains pending.

Existing v3 storage schema/keys, v2 migration, exact solved/partial resume and eight
profiles remain. Saved learners stay accessible on the same HTTPS origin after
renaming the path. Navigation cancels timers/audio; paused solved answers cannot
score twice. Optional feedback failure does not block progression.

Repository rename verified: new Git origin/read access works; new Pages base
https://patrickjendritza.com/phonics-lab/ responds HTTP 200; old /Kalulu-DE/ is 404.
Updated source links/test prefix/verifier default; no Pages settings or new hosting.

## Executed checks on this version

```sh
/workspace/kalulu-tools/tts/bin/python scripts/prepare_audio.py --instructions-only
python3 scripts/make_feedback.py
node --test tests/learning.test.mjs tests/content.test.mjs
python3 scripts/audit_audio.py
python3 scripts/build.py
# Existing server, with preview/phonics-lab -> ../site:
python3 -m http.server 8070 --directory /workspace/kalulu-browser-build
node tests/browser.cjs
node tests/mobile-smoke.cjs
node tests/profiles.cjs
node tests/word-hints.cjs
```

All passed. 16 Node learning/content tests cover all 14 stages, exact level goals,
fractional blocks, demonstration/mastery separation, accuracy adaptation, validation,
profile migration/resume and pinned human cue provenance. All 51 current MP3s pass
nonzero/headroom/quiet-ending audit. Full browser suite uses real MP3 playback
(initial natural speed, later accelerated media), not mocked success. It verifies
automatic advancement, cumulative progress, wrong-answer stability, pause/resume
without duplicate reward, every new exercise type/goal, sch blocks, profiles and
backup/import, retries, optional effect failure, 54 MP3 decodes, review filters,
legacy migration, keyboard and cache queries. No page errors/external runtime requests.

Mobile emulation at 320x568, 390x844 and 768x1024 passes: start above fold, visible
progress, sch bank accessibility, no horizontal overflow and reduced-motion handling.
Additional 320x568 four-word-choice check: all choices visible, final row ends at
462.55 px. Profile suite verifies all 14 earned stages remain selectable, independent
review, name escaping, confirmed reset/deletion, eight-profile cap and v2 backup.
Word-hint regression confirms correct partial blocks do not count as mistakes.

Evidence in docs/verification/2026-10-18: browser.json, mobile.json, profiles.json,
audio-audit.json, word-hints.json. Browser evidence binds exact app SHA256
93c3228db761c9aafda96cd27721154651ee985fd629df0040faad8135231bbd.
Screenshots/builds outside Git. Tools: Python 3.12.14, Playwright 1.62.1, Chromium154.

Publication complete and independently byte-verified:
- Source: f1d732832c1c7870539e8aa7ed1c0af4a3ad1777, pushed to fluent-progress and main.
- Deployment: 6cbb59e24da75dc08f09c500103e751ae7485e5d, normal push to gh-pages.
- Clean python3 scripts/build.py: 68 files, 812,444 bytes, sourceDirty false.
- python3 scripts/publish.py --checkout /workspace/kalulu-browser-build/publish-v4 passed.
- Initial metadata check still returned 3.0.1 during Pages propagation. After
  BUILD_INFO reported 4.0.0/source f1d7328, python3 scripts/verify_live.py passed:
  every one of 68 public HTTPS files exactly matches the tested package.
  Evidence: docs/verification/2026-10-18/live.json.
- Play: https://patrickjendritza.com/phonics-lab/?v=4.0.0
- Review: https://patrickjendritza.com/phonics-lab/audio-review.html?v=4.0.0
- A later documentation-only commit records publication; the deployed source is
  f1d7328, not that later commit. No Pages settings/domain changes.

## Next action and limits

Next: user tests new link, existing profile resume, automatic answers and stage-preview
consonants on their phone, and reviews new words via Töne prüfen. Refine recordings/
context instructions from native/educator feedback before expanding the curriculum.
No new physical-phone test or native pronunciation certification is claimed.
Public Chromium previously failed on cloud proxy CA; keep TLS verified. Local real
browser checks plus all-live-byte HTTPS audit are separate from hardware playability.
No accounts/sync/scheduling, paid dependencies, new hosting or bulk engine assets.

---

The following is historical v3 release context; its old paths/feature descriptions
are superseded above. Earlier verification JSON revisions remain in Git history.

# Phonics Lab status

Updated 2026-10-18 (Europe/Berlin). Read AGENTS.md and recent Git history first.
Project: https://github.com/PJendritza/Kalulu-DE. Implemented on guided-learning; main now contains the released app and verification.

## Latest task: Phonics Lab branding (3.0.1)

The user chose **Phonics Lab**, independent of garden/space or other activity themes.
Updated the app/header/home title, all three page titles and descriptions, About,
README, project copyright label and backup download names. Kalulu remains credited
as inspiration and historical source. Legacy storage keys and existing learner
names/backups are preserved; changing branding must not reset saved progress.

The GitHub repository is still **PJendritza/Kalulu-DE** until the user renames it.
Recommended slug: **phonics-lab**. No repository rename or Pages setting was performed.
Current external links deliberately retain the working old path. docs/RENAME.md
contains precise UI steps, expected new project Pages path and the required checks.
The publisher now uses origin instead of a hard-coded repository URL.

The previous feedback's interaction changes are recorded in docs/NEXT-VERSION.md:
minimal entrance, auto-advance, no spoken success praise, tiny nonverbal feedback,
per-level visual progress and retained parent stage-preview access. They are not
implemented by this branding change.

Verification: 10 learning tests passed; 320x568, 390x844 and 768x1024 layout/reduced-
motion checks passed; all three branded headers/titles/meta descriptions pass at
320px. Full existing browser suite also passed, including profile migration, resume,
renamed backup export, audio and later exercises. Evidence:
branding.json, browser.json and mobile.json under docs/verification/2026-10-18.

Branding publication completed and verified:
- App source: 618a3e5800a478772774caf30418e5d1791138d4 (main / phonics-lab-brand).
- Deployment: acfb05f4e73cc757e3b25a20085238fc75476690 (gh-pages).
- Clean build and scripts/publish.py --checkout
  /workspace/kalulu-browser-build/publish-phonics-lab completed successfully.
- First live audit caught the previous metadata during Pages propagation. After
  BUILD_INFO changed to 3.0.1, scripts/verify_live.py passed: all 52 HTTPS files,
  769,197 bytes match the tested build. Evidence: live.json.
- Open https://patrickjendritza.com/Kalulu-DE/?v=3.0.1 while the repository keeps
  its old slug. The actual GitHub rename and new Pages URL verification are pending
  the user's rename action. Later source commits record verification only.

## User feedback and new goal

The user confirmed that v2 opened immediately on their phone, worked very well and
sounded much better. They requested expanded content, small rewards, automatic
challenge, an entrance a nonreader can use, individual profiles, resume and a stage map.
This supersedes the earlier three-demo limit. Preserve calm stationary interactions;
no moving targets, engine, countdown, speed scoring or lost lives.

## Implemented in v3

- One large play button starts/resumes the appropriate lesson. Spoken guidance,
  speaker replay, animal profile pictures and a large explicit next arrow; no need
  for a child to read a menu. Parent controls remain separate.
- Eight stages: a/m/i; o/u/e; am/im/um short-vowel contexts; ma/mi with reversed
  combinations; final-sound m/n/l identification; an/in/man/nun/mal; recognition of
  Oma/Omi/Mama/Mami; building ten short words/units. Details: docs/GOALS.md.
- 20 human target recordings (12 added) + 15 full-sentence Piper instructions.
  No new isolated synthetic phonemes, no letter-name consonant substitutions and
  no vowels cropped out of words. n/l use last sounds of complete natural words.
  All individual sources, licenses and hashes are retained; new clips need listening
  review. Sound review adds category filters and retains three old comparisons.
- Independent first-try accuracy controls two/three/four choices, weak-target
  repetition and automatic stage progression. Demonstrations do not count toward
  mastery. Minimum two recent independent successes plus >=75% across the last up
  to four; every stage target must qualify. Sessions cap at nine questions and may
  finish early when secure. No speed metric. Parent preview opens later exercises.
- A completed question earns one seed exactly once; a passed stage earns a flower.
  Garden/sprout feedback does not move targets, removes no earned rewards and
  respects reduced-motion settings.
- Up to eight separate local learner profiles, optional nicknames, animal avatars,
  rename/switch, confirmed reset/deletion, all-profile JSON backup/confirmed restore.
  Resume exact question, answer order, errors, partial word and already-awarded
  result. Existing v2 history/backups migrate; the old local key is not deleted.
  Historical completions alone cannot confer new independent mastery.
- Lowercase word-building tiles accept the same phoneme for a capitalized noun;
  the finished slots show canonical capitalization. No spelling-case penalty.
- The source remains plain HTML/CSS/modules. Build versions entrypoints, nested
  modules, audio and manifest requests using an app-content hash, so returning
  phone browsers cannot mix old v2 exports with new v3 scripts. Budget <1 MB.
  The verified clean package is 768,713 bytes (52 files), including all
  audio, adult review, notices, source metadata pointer and checksums.

## Executed and passed

```sh
/workspace/kalulu-tools/tts/bin/python scripts/prepare_audio.py --instructions-only
node --test tests/learning.test.mjs
python3 scripts/audit_audio.py
python3 scripts/build.py
# Existing server, started in the previous task, remained available:
python3 -m http.server 8070 --bind 0.0.0.0 --directory /workspace/kalulu-browser-build
# Existing preview/Kalulu-DE -> ../site symlink exercises the Pages subpath:
node tests/browser.cjs
node tests/profiles.cjs
node tests/mobile-smoke.cjs
node tests/word-hints.cjs
```

- 10 Node tests pass: no mastery/repeated rewards from demos/taps; accuracy makes
  choices harder/unlocks stages; errors ease next questions; immutable state and
  profile isolation; exact partial/solved resume; v2 migration; invalid data/audio
  rejection; unavailable storage; the entire eight-stage progression; lowercase
  noun-building choices. The full-path test actually completes every stage via the
  learning transitions, without setting passed flags by hand.
- Full Chromium flow passes: natural-speed first cue, then actual MP3 playback may
  be accelerated in the runner (no mocked media success); guided start, audio gating,
  wrong-answer stationary positions, exact reload resume, one-time rewards, stage
  unlock/automatic next stage, two profiles, exports and confirmed valid restore,
  invalid restore preservation, all later exercise types, partial-word resume,
  final-sound word contexts, 35 current/38 total MP3 decodes, filters and ratings,
  old local-history migration, blocked-sound retry, stale-callback cancellation,
  storage-quota in-memory fallback, desktop keyboard operation and cache queries.
  No app page errors, external runtime requests or engine downloads.
- Separate profile browser checks pass: all eight earned stages remain selectable;
  automatic review after the last stage; isolated partial-word resume; names display
  as text; explicit reset/delete confirmation preserves the other learner; cap of
  eight disables additional creation; confirmed import of a v2 backup.
- Final word-hint browser regression passes: two correctly placed letters do not
  reveal the next letter; two actual mistakes do. Assisted completion earns its
  seed once but cannot become first-try mastery. Full browser checks were repeated
  successfully after this correction.
- Viewports 320x568, 390x844 and 768x1024 pass: play above fold, next arrow visible,
  home/map/parents without horizontal overflow and reduced-motion animation off.
- All 35 current MP3s decode to nonzero PCM, have peak headroom and quiet last 50 ms.
  Source downloads/voice model use verified TLS and pinned checksums. ONNX’s telemetry
  ID warning uses an in-memory fallback; synthesis completed successfully.

Evidence: docs/verification/2026-10-18/browser.json, profiles.json, mobile.json,
audio-audit.json, word-hints.json. Screenshots remain outside Git under /workspace/kalulu-browser-build/.
Tools: Python 3.12.14, Playwright 1.62.1, Chromium 154.0.8037.57.

## Previous release checkpoint (3.0.0)

Open the released app: https://patrickjendritza.com/Kalulu-DE/?v=3.0.0
Tones: https://patrickjendritza.com/Kalulu-DE/audio-review.html?v=3.0.0

**Publication complete; live version 3.0.0 is verified.**

- Final app source: 953495d67bb96aec34653cf8958c4148267176dd, pushed to
  guided-learning and main. Main subsequently receives verification-only documentation.
- Final deployment: 72acbb727dda416255af3dc86868ddc501497808 on gh-pages.
- Executed clean python3 scripts/build.py, then
  python3 scripts/publish.py --checkout /workspace/kalulu-browser-build/publish-v3-final.
- Executed python3 scripts/verify_live.py after live BUILD_INFO reported the final
  source. All **52 HTTPS files / 768,713 bytes** hash-match the browser-tested build,
  including the new hint fix, content, audio, profiles and versioned module references.
  Full evidence: docs/verification/2026-10-18/live.json.
- The earlier expanded v3 source fb117e4 / deployment ca15e4a was also published and
  HTTPS-verified before the final word-hint correction. The final source supersedes it.
- Content asset version: 3b581d7042f2. Use the fresh ?v=3.0.0 link above to obtain a
  new entry page on returning phones; nested scripts/styles/media have their own
  content-derived queries. No service worker, Pages settings write or new hosting.

The publisher required clean pushed source, passing app-hash-bound browser evidence
and checksums, then made normal non-force pushes. Live-byte verification is distinct
from a new physical-phone or cloud-public-browser test; those are not claimed.

The v2 release remains in Git history: source 79621ff92ecf90a44878e7c2e5c4f06849acd57c,
deployment 06922a634ebf6634c6cc2bc8b8b0c5c6ab8317f2; old results are in the corresponding
source snapshot. A direct public Chromium check previously failed on the cloud proxy
CA (ERR_CERT_AUTHORITY_INVALID), while certificate-verified HTTPS file audits passed.
Do not disable TLS or imply that this is a new physical-device test.

## Limits and next useful step

Profiles are local to one browser/device, with backup/import for transfer. No account,
server sync, tracking, recurring schedule or production identity service. Concurrent
cloud accounts are outside scope. Source and deployment branches remain separate.

The user’s positive phone report is evidence for v2, not an exhaustive v3 phone or
native-speaker review. The added recordings have different voices; Ma, Mama/Mami,
vowel lengths, final-sound instructions and child use need focused adult/educator
review. This is an expanded usable prototype, not a complete curriculum or validated
intervention. See goals for the phonetic distinctions; do not silently equate long
isolated vowels with their short/unstressed word forms.

Smallest next step after release: user tries their existing phone progress, adds a
second learner, checks automatic continue and later stages via the parent map, and
reviews the new recordings in Töne prüfen. Then refine voice consistency, final-l
examples, capital/lowercase recognition and blending based on actual child feedback.

## History and environment

Godot source/deployment are retained in archive/godot-prototype-2026-10-18 and
archive/godot-deployment-2026-10-18, plus earlier archive/tmp/* tags. No old engine
code/assets are active. The old tmp project was not recreated or changed. No force
push, repository visibility change, new hosting, schedule or Git history rewrite.
The current cloud environment already has the Python/Node/browser tools; this task
requires no new secret, paid dependency or environment configuration to run.
