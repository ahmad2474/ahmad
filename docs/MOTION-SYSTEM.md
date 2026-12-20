# Portfolio V2 — Motion system

## December 20: lead workflow form

`createProjectDestinations("leadflow")` draws form → check → CRM → Slack, with rejected leads leaving below the check. The matching SVG fallback is `LeadFlow`, and both read the same node and route constants. Project keys live in `PROJECT_KEYS`.

## September 23 WebGL startup resilience

The homepage now releases its WebGL context on `pagehide`, reconstructs after a back/forward-cache restore, and makes two bounded recovery attempts after a transient startup or runtime context failure. The static portrait remains visible during recovery. Desktop backing buffers keep the approved 1440px composition at 2x while tapering DPR on wider viewports to a six-million-pixel ceiling; compact viewports use a two-million-pixel ceiling. Existing frame-time quality reduction remains active after startup. Reduced motion still stays static and never retries WebGL.

The portrait's idle sway, breathing and background drift are now perceptible at normal viewing distance, while remaining slower and smaller than deliberate cursor movement. A lightweight 1.5-second heartbeat restarts a visible scene if the browser drops its animation callback. Pointer activity also wakes the scene, including desktop browsers that report an empty pointer type. The heartbeat is cleared with the renderer and does not override hidden-tab, reduced-motion or failure states.

The authoritative 44,000-point portrait payload is served as the versioned `public/portraits/ahmad-particles-v1.bin` asset instead of a deployment-specific 688 KB JavaScript module. The renderer remains part of the homepage bundle. This prevents stale route/chunk state after adding or navigating between inner pages from permanently selecting the static fallback. The 528,000-byte binary is validated before use; failed requests show the fallback and retry with cache reload. The original `myhologram/portraitParticles.js` remains unchanged as the source artifact.

## September 18 atmosphere

`scene-atmosphere.ts` adds a soft interpolated violet light field and fading line tails to the existing renderer. Light follows the same anchors and eased cursor; a bounded pulse accompanies scroll gathering and project selection. Trails reuse 18 existing ambient points on desktop / 6 on compact devices. Ambient points remain subdued throughout the page instead of disappearing after the hero. No new canvas, animation loop, texture assets or dependencies. Field/trails share the renderer clock, pause, visibility suspension, reduced-motion disposal and WebGL failure lifecycle. Economy quality removes trails and replaces animated lighting with static CSS illumination; reduced motion/WebGL failure also uses that static field. A frame window above 45ms can go straight to economy without an intermediate window. These decorations do not carry factual content.

## Current compact sequence

Latest three-form revision supersedes bot/bar-chart/cylinder destinations below: agent sigil breathes with bounded yaw and a slow light sweep; InsightLoop is a continuous 3D feedback ribbon; planned CloudOps comprises three evidence pages, trails and an octahedral core. Project forms have bounded sway and a decorative light wave, not execution activity. Same buffers, canvas, 0.9-second project interpolation, adaptive budgets and lifecycle remain. No extra vertex attributes or render passes; one scalar project-kind uniform selects motion. Static SVG outlines match revised forms.

Latest user direction supersedes the visible pause control described below: Pause/Resume is removed from the interface. OS reduced-motion still disables animated WebGL and scroll easing. Desktop stepped wheel input receives 160ms cubic easing through real document scrolling, preserving existing particle/GSAP scroll measurements. No transformed scroll container or extra dependency. Small precision deltas, touch, keyboard, modifier/horizontal input and scrollable panels bypass it. Keyboard/pointer input, resize, hash navigation, reduced-motion changes and unmount cancel pending easing. Back-to-top uses native smooth anchor navigation (instant under reduced motion) after the hero leaves the viewport.

Latest density refinement supersedes the historical 9,832 desktop baseline below: retain 75% of desktop spatial samples (7,374), distributed across the complete source; compact remains 3,022. Desktop glyph/material settings are preserved by applying density after spatial sampling, rather than using the compact request threshold. The same reduced source forms every subsequent destination, with existing adaptive budgets, pointer response and reversible scatter.

One Three.js canvas and one authoritative portrait point cloud carries Hero → abstract bot glyph → Infrastructure topology → Reason/Act/Verify network → selected project → quiet contact scatter. Scroll progress is reversible; returning to the top reconstructs the same original portrait positions. Independent seeded destinations are decorative system geometry, never new facial anatomy. Project tabs interpolate the existing destination buffer over 0.9 seconds using smoothstep; rapid selection starts from its current intermediate state. Pending selections wait while paused. No canvas swap or identity data regeneration.

Portrait weight/intensity/fade share a packed vec3 attribute to respect GPU attribute limits; there are 13 application attributes. The bot and infrastructure forms use seeded random grouping to avoid adaptive draw-budget aliasing. Original 9,832 / 3,022 sampling and adaptive DPR/draw budgets remain. Morph anchors follow the actual HTML visuals, including mobile and text zoom. No pinned sections or 75svh environmental spacer. The contact transition ends at reachable document scroll bounds, without adding blank height. GSAP provides restrained text reveals and scroll value interpolation; per-frame project morphing stays in the renderer. Pause stops frames, ambient motion and material updates; content and controls remain usable. Reduced motion, no JavaScript, context loss and failed initialization preserve static portrait/diagrams and semantic copy. Resize handling is frame-coalesced. All triggers, events, observers, buffers, materials and renderers are cleaned up.

Status: behavior requirements locked; timings and choreography proposed.

## Purpose and ownership
Motion explains transitions from identity to agents, context and infrastructure; case studies provide evidence. Avoid spectacle that competes with reading.
- GSAP: future section/scroll choreography.
- CSS: Phase 01 interface feedback and field entrance.
- Framer Motion / Motion: future interface feedback when state/gesture complexity warrants it.
- React Three Fiber/Three.js: hologram rendering.
Never have multiple animation systems own the same property on the same element. Clean up timelines, listeners, render loops and GPU resources on unmount.

## Proposed motion vocabulary
UI feedback: 120–200ms. Small reveals: 300–500ms. Hero introduction: 600–900ms, without delaying access to text or controls. These are prototype starting points, not approved choreography. Favor transform/opacity and restrained easing. Avoid long staggers and scroll hijacking.

## Future hero behavior — Phase 02 onward
1. Render usable HTML and a verified static portrait first; reserve portrait space to prevent layout shifts.
2. Load WebGL lazily when appropriate. Keep the fallback visible until the scene is ready.
3. Reveal holographic material subtly; preserve recognizable identity and readable text.
4. Proposed fine-pointer interaction: small bounded lighting/parallax response. Touch does not require hover or device orientation.
5. Pause rendering while offscreen or the document is hidden. Bound pixel density, particles and post-processing according to measured device capability.
6. Handle load failure, unsupported WebGL and context loss by restoring the static portrait without hiding page content.

## Reduced motion
Respect prefers-reduced-motion on first render and changes during the session. Disable continuous parallax, scroll scrubbing, camera travel and particle drift. Present a static verified portrait, immediate content and simple state changes. No essential information may exist only in animation. Provide a pause option if continuous decorative motion is retained in the final experience.

## Performance validation
Target 60fps on documented representative hardware; measure frame time during actual interaction. Lower scene complexity or use the static mode when needed. Profile CPU/GPU work, memory, asset loading and scene cleanup. Do not treat the target as a guarantee across devices. No flashing or rapid scan effects.

## Later narrative choreography

Latest chapter revision: the overview and three-card rows now use normal document flow. Removed the 260svh sticky span and phase-driven hiding/reveal of individual explanations. Scroll still gathers the portrait into the same agent network and advances its signal; phase links select the relevant node/card and focus its text, with every card retained. Selection clears on returning to the portrait or entering context. Cards reveal independently with 24px translation, a 3° initial tilt and restrained GSAP scrubbing. Context uses the same violet particle palette.

CloudOps extends the same renderer with a second non-identity procedural destination attribute (14 active attributes total, below the WebGL2 minimum of 16). Source-document particles gather into a slowly rotating evidence lattice, four architecture nodes and their routes. GSAP supplies a separate project interpolation with 0.8-second smoothing; pointer depth is bounded and SVG evidence signals move slowly. All added triggers/uniforms/observers clean up alongside the existing renderer; failure/reduced motion/no JS show static diagrams and complete prose. These descriptions supersede the sticky/one-card and RAG-only descriptions below. The architecture is planned, never a live backend trace.

Latest September 17 authorization adds RAG/context after the agent chapter and removes redundant approach text. Live cinematic desktop retains a 75svh environmental interval before the sticky 260svh agent span (335svh total chapter), letting the portrait disperse before gathering. The active Intent / Plan / Evidence panel reveals with 24px translation, 5° initial tilt and 650ms `power3.out` easing. Static/mobile retain every panel; short/tablet layouts use readable normal flow.

The same point geometry gains one procedural document-destination attribute. GSAP drives a separate context interpolation from the chapter entering at 65% of the viewport to its top passing -15%, with 0.8-second smoothing. Three source-document layers gather with seeded stagger and bounded pointer depth. SVG paper outlines use their original transforms; GSAP reveals stroke opacity, avoiding mismatches with particle coordinates. Context heading/pipeline/project reveals use transform/opacity. All added timelines/triggers are scoped, paused with the scene and reverted on failure/preference change/disposal; reduced motion/no JS keep the static SVG and all text. The chapter illustrates a planned evidence workflow, not live retrieval. Infrastructure and later scenes remain deferred. This paragraph supersedes the earlier RAG-deferred and 260svh-total descriptions below.

September 17 authorized slice: Agentic AI is now implemented. After portrait dispersion, a separate gather value interpolates the same point positions into a rotating orchestration sphere, three satellite nodes and connecting routes. GSAP uses 0.7-second gather smoothing and 0.5-second loop smoothing. A 260svh desktop chapter holds its stage with CSS sticky (available height ≥760px and width >850px), tracing Reason → Act → Verify and revealing the corresponding explanation. Native scroll remains reversible. Phase links advance to the matching scroll position; paused mode permits reading a selected explanation while particle uniforms stay frozen. Narrow/zoomed layouts use normal document flow and retain all explanations. SVG remains available without WebGL/JavaScript. Scene disposal restores hidden stories and navigation attributes, and releases new scroll triggers and GPU attributes. Later RAG/infrastructure/case studies remain deferred.

Current adaptive tiers: after a 100-frame mean >30ms, reduce to 1.5× drawing resolution and 65% of the actual point count, sampled evenly. After one second of settling, a second 100-frame mean >26ms reduces to 1.25× and 45%. This protects weak/software renderers while preserving the source proportions and native SVG labels/routes. DOM diagnostic attributes and route offsets update only when their values change. These tiers supersede historical single-tier descriptions below; physical GPU/device validation remains outstanding.
Agentic AI → RAG/Context → Infrastructure should convey meaningful relationships using verified content. Keep OpsPilot and InsightLoop readable as case studies. Define later sequences only after the hero baseline passes review; no full-page choreography is authorized in the foundation milestone.

## Active portrait motion — September 16

Latest coverage/color revision: 160 desktop / 72 compact ambient triangles now cover all viewport cells, including the central portrait region. Drift, pointer parallax, dispersion fade, pause and disposal are unchanged. Violet side-light and stronger lilac accents change the portrait palette without new animation or facial geometry. Current fallback: `public/portraits/ahmad-particle-violet.png`; preceding captures/counts below are historical.

Latest September 17 adjustment: portrait glyphs doubled; opacity compensated. A separate sparse ambient point layer (54 desktop / 20 compact) uses 3×/4×/5× the earlier base size, slow sinusoidal drift and bounded pointer parallax. It fades between scroll progress 0.1 and 0.8, sharing the renderer's pause, visibility, reduced-motion and cleanup lifecycle. Current static capture: `public/portraits/ahmad-particle-large.png`; the following refined capture is historical.

September 17 superseding material/sampling revision: evenly distributed original positions yield 9,832 desktop / 3,022 compact particles. Cell-averaged brightness suppresses local texture noise without changing geometry. Triangular glyphs use normal alpha blending and derivative antialiasing; desktop renders at 2× pixel ratio, compact at 1.5–2×, with runtime adaptation to 1.5× and 65% of the actual point count. Cursor repulsion, limited rotation, scroll interpolation and lifecycle behavior below remain active. Previous diamond/count descriptions below are historical. Current static capture: `public/portraits/ahmad-particle-refined.png`.

Latest user-directed adjustment: sample 24,000 points on desktop and 12,000 on compact/coarse-pointer devices from the unchanged 44,000-point source. Large diamond sizes remain, leaving more space through reduced density. Cursor repulsion is restored with an 85px influence radius, at most 16px displacement, eased pointer following and eased release on pointer leave. It fades out during scroll dispersion. Small head-turn limits remain. This supersedes the earlier removal of repulsion and render counts below.

- Source: user-supplied `myhologram/portraitParticles.js`; 44,000 points desktop, 22,000 on narrow/coarse-pointer devices. Decoded positions, neck weights, intensity and fade are preserved. No new facial geometry is inferred.
- Three.js owns GPU particle position/color/opacity. Following feedback about empty sides, cursor response is bounded to approximately 5.4 degrees yaw and 2.6 degrees pitch, plus 7px/4px lateral movement at full head weight; shoulders follow the supplied weaker weights. Pointer repulsion is removed so it cannot push holes into the face. Slow low-amplitude breathing remains. This mitigates the incomplete side surface; it does not reconstruct unseen anatomy.
- GSAP ScrollTrigger drives one progress value with 0.55-second scrub smoothing. Each particle interpolates from its source position to a deterministic dispersed position with staggered release and curved travel. Scrolling back reconstructs the same point cloud. A fixed full-viewport canvas allows the cloud to become the background.
- GSAP also owns the introductory text reveal and minimal transition text reveal; CSS owns button/link feedback. No shared animated properties.
- Visible pause/resume control freezes the particle scene. Reduced motion renders a captured static particle portrait and does not import the WebGL scene or particle data. Live preference changes dispose/reinitialize the scene.
- Hidden documents and offscreen main content suspend rendering. Pixel density is capped; sustained slow frame intervals trigger a lower density and point draw budget. This is adaptive protection, not a 60fps guarantee.
- WebGL initialization, chunk-load or context-loss failure preserves readable HTML and the static portrait. Listeners, observers, ScrollTriggers, animation frames and GPU resources are cleaned up.
- Deliberately omitted: the supplied glitch slices, rapid shimmer, bright scan sweep and projector effects. Agent-graph reassembly and further narrative chapters are not implemented in this slice.

## Previous still checkpoint — historical

No portrait animation is implemented at this visual review gate. CSS owns only 220ms interface transitions and native smooth anchor scrolling. Reduced motion removes both. The portrait, text and navigation render without JavaScript; no WebGL dependency exists yet.

Agreed next motion direction: small cursor-driven head turn/tilt and lighting response, retaining Ahmad's likeness; scroll progressively separates outer/shoulder particles before dissolving the face; the same particles become an agent graph. Reverse scroll reconstructs the identity. This describes future behavior, not current capability. A single photograph cannot supply verified unseen facial geometry; evaluate depth/reconstruction against the other supplied views before claiming true 3D rotation.

## Original Phase 01 motion implementation — historical, removed
- CSS owns 180ms control transitions and an 800ms one-time field entrance with `cubic-bezier(.22, 1, .36, 1)` easing. Main content is immediately visible; no loader, scroll hijacking or entrance delay.
- Fine pointers can offset the decorative field by at most 12px horizontally and 8px vertically. Event-driven requestAnimationFrame batches style writes; React does not rerender per pointer movement. There is no idle/continuous rendering loop.
- The field resets on pointer leave, visibility changes and motion/input preference changes. Listeners and pending frame are removed on unmount.
- Reduced motion disables entrance, pointer offset, smooth scrolling and animated UI transitions, including changes during the session. Touch uses the static composition.
- With JavaScript disabled, the server-rendered CSS field, text and anchor navigation remain useful. There is no WebGL dependency or context to fail in Phase 01.
- Future connected transformation direction: likeness → agent graph → retrieval/context → infrastructure → case-study systems → identity. These are concepts, not implemented sequences.
- Any future opening identity sequence should be skippable, repeat-visit aware and roughly 2–3 seconds maximum.

Phase 01 lab observation: 120 requestAnimationFrame intervals under synthetic pointer input, median/p95 16.7ms on the documented Intel Mac/headless Chromium environment. This is not GPU presentation or real-device validation; see [Phase 01 review](PHASE-01-REVIEW.md) for conditions and limitations.


## September 18 — refresh handoff

The portrait fallback is a transparent capture from the actual live particle canvas, rather than an opaque screenshot. Keep it and CSS illumination visible throughout chunk loading and scene initialization. The renderer signals readiness only after its first successful draw; only then reveal the canvas and hide static fallbacks in the same browser paint. Failure, reduced-motion changes and disposal retain the existing static recovery. This prevents the dark portrait rectangle and an empty frame during refresh.

Validation: production build/TypeScript and lint pass. All 22 hero/loading checks passed, including reduced motion, no JavaScript, context loss and mobile budgets. After refining the capture to exclude environmental glow, both delayed-loading/repeated-refresh checks were rerun at 1440px/390px and screenshots inspected. Browser diagnostics verify readiness is never published before a WebGL draw. This is Chromium coverage; physical Safari/iOS behavior remains a device check.
