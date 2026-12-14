# NovaFit — redesign proposal

**Mode:** REDESIGN

**Project inspected:** `novafit-fitness-studio-main(1).zip`

**Implementation status:** not changed. This document is a creative and UX specification, not an implementation or technical approval.

## Direction in one sentence

**NovaFit becomes a training floor you can read at a glance: one continuous weekly rhythm where the visitor moves from intent, to session, to coach, to first step.**

The current site already communicates “Cinematic Tech” well. The proposed redesign keeps its strongest identity elements—Obsidian, Graphite, Electric Lime, condensed display type, athletic photography and precise utility labels—but changes the page from a long sequence of sections into a more tangible **training-floor narrative**.

It should feel like entering a real studio schedule, not browsing a generic fitness landing page.

## What stays from the current project

- NovaFit wordmark and current brand name.
- Obsidian, Graphite, Electric Lime and Ice White roles.
- Archivo display direction and Inter body text, subject to the build partner confirming the existing font setup.
- Existing program names: Strength Training, Functional Fitness, HIIT Conditioning and Personal Training.
- Existing fictional trainers, schedule, membership data and portfolio-demo notices.
- Existing honest form behavior: no real booking, payment, storage or contact should be implied.
- Existing mobile menu, keyboard-operable schedule selector, program filters, FAQ and predefined assistant flow unless the implementation review finds a regression.
- Existing Next.js, React, TypeScript and Tailwind stack.

## What changes

The current page places the visitor through Hero → Studio Intro → Programs → Trainers → Schedule → Membership → Trial → FAQ → CTA. The redesign makes the **weekly training decision** the spine:

1. What do you want to train?
2. What session fits that goal?
3. When can you train?
4. Which coach or membership path supports it?
5. What is the first step?

The page no longer gives every section the same editorial weight. The schedule and program choice become the main product. Trainers and membership support that decision instead of appearing as separate promotional chapters.

## Experience architecture

### 1. Header: “Find your session”

Keep the sticky header and skip link. Reduce the primary navigation to four labels:

- **Train** — programs and filters.
- **Week** — schedule selector.
- **Coaches** — coach profiles.
- **Membership** — plans and trial path.

Keep **Book a Trial** as the only persistent primary action. On mobile, the menu opens as a full-height list with the trial action at the bottom. The active section indicator remains text-based and is not color-only.

### 2. First screen: “Train beyond limits.”

Preserve the existing hero image and headline because they already establish the brand. Recompose the first screen around one decision rather than two equal buttons.

**Desktop reading order:**

- Small top rail: `NovaFit // Performance Studio` and the existing fictional-demo label.
- Large left lockup: `Train / Beyond / Limits.`
- One short supporting line using the current supplied copy.
- Primary action: **Find your session** — anchors to the session finder.
- Secondary text link: **See the week** — anchors to the schedule.
- Right side: athlete image with one precise caption or session marker, not a floating card stack.
- Bottom edge: a compact three-item “floor status” rail using existing content: programs, format and first step.

**Reason:** the visitor should understand the category, the attitude and the next action without first scanning the entire site.

### 3. Session finder: the new central interaction

Replace the current early studio-intro emphasis with a focused selection block titled **Find the work that fits today**.

Use a two-stage interaction:

- **Stage A — intention:** Strength, conditioning, movement quality or one-to-one coaching. These labels must map to the existing program categories rather than introduce unsupported offers.
- **Stage B — session:** show the matching existing programs with duration, level and focus.

The selected program should update the trial context already used by the current form. The interaction must work with keyboard, touch and without hover. On mobile, Stage B becomes a single-column result list with the selected item pinned above the others.

Do not present four equal cards as the first visual. The first matching program should have more visual weight, while the remaining options become a compact list. This makes the choice feel like a recommendation path instead of a catalog wall.

### 4. The week: schedule as the main proof of rhythm

Move the weekly schedule directly after the session finder. Rename the section label to **The week, in motion** while keeping the existing illustrative timetable notice.

Desktop composition:

- Left: large selected day and number of classes.
- Center: vertical timetable with class rows and clear time hierarchy.
- Right: small “session lens” panel showing the selected program, coach, level and duration.

The existing seven-day selector stays. The active day must be obvious through border, text and a non-color indicator. The selected class should be able to prefill the trial form with the program and plan context.

Mobile composition:

- A horizontally scrollable day selector with visible previous/next affordances, or a select control if the horizontal pattern becomes difficult to operate.
- Class rows first.
- Session lens below the selected class.
- No three-column desktop panel collapsed into tiny unreadable columns.

### 5. Coaches: introduce people at the moment of trust

Keep the fictional coach notice. Replace the four equal portrait cards with an editorial roster:

- One lead coach profile receives the large image and the most detail.
- The other profiles appear as a narrow list with name, focus and a short supplied bio.
- Selecting a coach filters or highlights relevant schedule entries only if that relationship exists in the data. Otherwise, keep the roster informational and do not imply availability.

The goal is to answer “who will guide me?” after the visitor has seen the type of session, not to present coaches as generic trust tiles.

### 6. Membership: frame plans around commitment, not price cards

Keep the explicit fictional-pricing notice. Present the three existing memberships on a horizontal commitment scale:

- **Starter:** first consistent step.
- **Performance:** structured weekly rhythm.
- **Unlimited:** highest access level.

These labels may be used only if they already exist in the data. If the data uses different names, preserve those names exactly.

Use one comparison rail with the recommended plan highlighted by a small `recommended` marker, not a large floating card or glow. The CTA on each plan should select the plan and move the visitor to the trial form. No payment language should appear.

### 7. Trial request: the first step, not a generic contact block

Keep the current form structure and its honest demo acknowledgment. Visually divide it into two columns on desktop:

- Left: selected session summary with program, membership and contact method.
- Right: form fields and validation.

Change the action label from **Send demo request** only if the user approves a copy update. The safest current behavior is to keep the label and make the demo state explicit near it: “No data is sent, stored or booked.”

The form should open with the selected session context already visible. If no selection exists, show a neutral empty state rather than a fake recommendation.

### 8. FAQ and footer: remove repetition

Keep FAQ only for questions that block the trial decision: level, session length, what to bring, contact method and demo limitations. Cut any FAQ item that repeats the schedule, program or membership sections.

The final CTA should be a single dark field with a large line of existing copy and one action. Avoid repeating the entire hero. Footer keeps the portfolio notice and legal links.

## Art direction

### Mood and personality

**Paced, exact, human.** The visual temperature stays cool and nocturnal, but the page should feel more like a real training floor than a futuristic interface.

It must never feel like a SaaS dashboard, esports product, supplement advertisement or generic “hustle” gym.

### Composition stance

**Controlled asymmetry with a timetable spine.**

- Large subject on one side.
- One strong vertical or horizontal rule connecting selection, schedule and trial.
- Unequal content weight based on decision importance.
- No repeated three-card section as a default layout.
- Section numbering remains as wayfinding, not decoration.

### Surface and graphic language

- Obsidian remains the ground.
- Graphite is reserved for real objects: session rows, selection panels and form surfaces.
- Electric Lime marks action, selected state and progress only.
- Hairline borders remain visible and quiet.
- Use a single technical rule system: 1px lines, compact uppercase labels and tabular numerals for time/duration.
- No glass cards, gradient washes, glows, random blobs or decorative dashboard chrome.

### Typography

- Display: existing condensed Archivo direction, uppercase only for headlines and section labels.
- Body: existing Inter direction, sentence case for descriptions and form copy.
- Utility: small uppercase labels with controlled tracking; never use tracking to compensate for weak hierarchy.
- Headline scale: one dominant step for the first screen, one section step for decision blocks, then readable body sizes.
- Keep text measure around 45–65 characters for descriptions.

### Imagery

Use the existing images first. Do not add new photography until the user provides or authorizes assets.

If more images are supplied later, direct them as follows:

- Athletic subject in real movement, not posed victory imagery.
- One consistent low-key studio light with visible texture on equipment and skin.
- Tight crops that show action, grip, breath, resistance or recovery.
- No anonymous “smiling gym member” stock images, no invented before/after bodies, no medical or performance claims.
- Preserve the face and the main movement on mobile crops.

## Interaction and motion

Motion personality: **quick, precise**.

Keep only three motion families:

1. **Hero reveal:** one controlled image scale settle and text entrance on first load.
2. **Selection response:** program, day and membership changes update with a short opacity/border transition.
3. **State continuity:** anchor navigation and form focus use smooth motion only when reduced motion is not enabled.

Do not animate every section on scroll. The content must remain fully readable with motion disabled. No autoplay video, cursor trails, parallax or scroll hijacking.

## Responsive composition

### Small mobile: 320–480 px

- Hero image first, then headline, then one primary action.
- Replace side-by-side hero actions with a primary button and a text link.
- Session finder is a vertical decision path.
- Day selector is touch-first and remains visible above the timetable.
- Coach roster becomes a single lead profile plus a compact list.
- Membership plans become a comparison list with one expanded plan at a time.
- Trial form remains one column, with selected context above the first field.
- Sticky trial action is allowed only when it does not cover the timetable or focused form fields.

### Tablet: 481–1023 px

- Keep the split hero, but reduce image dominance so the headline remains readable without an aggressive scrim.
- Use two-column program/session results.
- Schedule uses a two-region layout: selector/timetable and selected-session detail.

### Desktop: 1024 px and above

- Use the asymmetric editorial grid with a maximum reading width.
- Keep the timetable as the visual anchor of the middle page.
- Use larger whitespace around the session finder and trial form so the page has a slower decision rhythm.

## Accessibility and performance constraints for implementation

These are requirements for the build partner to verify, not completed test results.

- Preserve semantic headings and landmarks.
- Keep visible focus states with at least the existing lime ring treatment.
- All program, day and membership selection controls need an accessible name, selected state and keyboard operation.
- Do not use lime as the only signal for selection or errors.
- Maintain a minimum 44px touch target for primary controls.
- Keep the current reduced-motion media query and add a still layout for every state.
- Use `next/image` with explicit sizes and art-directed crops for hero and program images.
- Lazy-load below-the-fold images while keeping the hero image prioritized.
- Reserve media aspect ratios to prevent layout shift.
- Verify contrast for Ice White, muted text and Lime against Obsidian and Graphite at implementation time.
- Test at 320px, 390px, 768px and 1440px, including keyboard-only operation and large text settings.

## Anti-generic pattern gate

| Pattern | Decision | Reason |
|---|---|---|
| Large first screen with title and one action | **Appropriate** | The first job is to name the studio and route the visitor to a session. |
| Gradient field behind headline | **Absent** | The concept is built from floor lines, photography and typography, not a synthetic gradient. |
| Rounded cards | **Limited** | Real objects such as session rows and membership options may use restrained containers; the whole page does not become a card grid. |
| Three equal feature columns | **Generic default — replaced** | The redesign uses a weighted session finder and timetable spine. |
| Bento grid | **Absent** | Unequal layout is used only where content weight differs. |
| Glass, blur and glow | **Absent** | They would push the identity toward generic futuristic SaaS. |
| Stock photography | **Conditional** | Existing assets are retained; new assets require the directed subject, crop and light above. |
| Repeated scroll entrance motion | **Generic default — replaced** | Motion is limited to hero reveal and decision-state feedback. |
| Testimonials, statistics and awards | **Absent** | No supplied proof should be invented. |
| Floating assistant | **Appropriate but subordinated** | The predefined assistant is useful as an optional guide, but it must not compete with the session finder or trial action. |

## Content and assumptions

- NovaFit is a fictional portfolio project, as documented in the repository.
- Existing prices, trainers, schedules, programs, testimonials, policies and business details remain illustrative.
- No new testimonials, outcomes, certifications, performance numbers or real availability should be added.
- The current `Live Demo` and repository links are treated as existing project metadata, not as proof of a real fitness business.
- The current assistant remains a predefined decision flow, not a live AI product.
- The user has not requested new photography, a new logo or a production backend. Those items are out of scope for this proposal.

## Implementation handoff

The build partner should implement this as a focused composition and flow redesign within the existing Next.js architecture. Do not migrate the stack. Keep the current typed data model and trial-selection context, then add the session-finder state around them.

Priority order:

1. Recompose the page structure around session finder → schedule → trial.
2. Preserve and connect current selection state for programs and memberships.
3. Rework mobile order independently instead of stacking the desktop layout.
4. Consolidate visual tokens and remove generic card repetition.
5. Verify keyboard, reduced motion, touch targets, contrast, image loading and long-text behavior.

## Design evaluation

- **Brand specificity:** met at concept level. The training-floor and timetable spine are specific to a studio with schedule-led decisions.
- **Art direction coherence:** met at specification level. Type, lime signal, line system, photography and motion all serve the same concept.
- **Layout relevance:** met at specification level. The schedule and session choice carry more weight than generic promotional sections.
- **Typography quality:** met at specification level. Existing display/body split is retained with clearer role rules.
- **Image direction:** met at specification level for existing assets; new asset rights and final crops remain open.
- **Visual hierarchy:** met at concept level. One primary action and one central session decision replace competing section weights.
- **Composition and space:** met at specification level. Controlled asymmetry and a timetable spine define the rhythm.
- **Section continuity:** met at specification level through the Obsidian/Graphite/Lime rule system.
- **Responsive identity:** met at specification level; implementation verification is **NOT RUN**.
- **Motion restraint:** met at specification level; implementation verification is **NOT RUN**.
- **Accessibility and readability:** specified; measured contrast and behavior verification are **NOT RUN**.
- **Authenticity:** met at proposal level. The plan explicitly preserves fictional labels and forbids invented proof.

## Next step

Approve or adjust the concept **“NovaFit as a readable training floor”** before implementation. After approval, the implementation partner can convert this specification into a build plan and make the redesign in a separate working copy of the project.
