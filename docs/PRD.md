# PRD: Malay Kucing Storybook Site

**Version:** 1.0
**Date:** 2026-07-01
**Status:** Draft
**Author:** Product Team

---

## 1. Problem Statement

The current Malay Kucing story exists as text only. It does not yet deliver the premium, memorable, visually controlled presentation needed to impress a conservative business-minded reviewer or stand on its own as a public-facing interactive mini-product.

The product must turn the story into an interactive storybook website that communicates the narrative clearly without external explanation, feels polished within the first 30 seconds, and demonstrates strong judgment in motion, pacing, and presentation.

## 2. Overview

Malay Kucing Storybook Site is a desktop-first interactive narrative experience based on the Malay Kucing story. Users move page by page through a mythic, witty, premium visual narrative with slightly more comedy than a strictly serious treatment. The experience should feel cinematic and intentional without turning into a game.

The first release targets two audiences in priority order:
1. The boss, as the primary evaluator
2. The general public, as secondary audience

## 3. Goals & Objectives

### User Goals

- Understand the full Malay Kucing story without explanation
- Enjoy a premium, visually memorable interactive reading experience
- Experience narration, motion, and interaction as enhancements, not obstacles

### Business / Presentation Goals

- Impress a conservative, business-minded reviewer within 30 seconds
- Demonstrate high craft in storytelling, UI, motion, and pacing
- Create a public mini-product that can be shared beyond the original presentation context

## 4. Target Users / Personas

### Primary Persona: Conservative Reviewer

- Wants polish, clarity, and taste
- Responds better to coherence and execution than random experimentation
- Evaluates the work partly as a proxy for judgment and craft

### Secondary Persona: Curious Public Reader

- Discovers the site without context
- Needs the story to be understandable on first pass
- Appreciates visual delight and light interactivity

## 5. Scope

Priority framework: **MoSCoW**

Reason: this is an MVP-style creative product where scope clarity matters more than feature comparison.

### In Scope

- Desktop-first storybook website
- Mobile-supported responsive reading experience
- Story split into discrete narrative pages/scenes
- Premium typography, layout, and visual atmosphere
- Page transitions and motion that support narrative pacing
- Small clickable details or scene-specific micro-interactions
- Optional pre-generated voice narration using Kokoro
- Reduced-motion treatment
- Mute/no-audio readable experience

### Out of Scope

- User accounts
- Save/progress systems
- Multiplayer or social systems
- CMS/admin tools
- Localization
- Voice acting pipeline beyond optional Kokoro narration
- Full game mechanics
- Complex branching story paths
- Heavy 3D
- Offline support
- Old-browser perfection
- Karaoke-style word-by-word narration sync

## 6. Functional Requirements

### Must Have

- A landing/entry scene that establishes tone within 30 seconds
- A complete readable story flow from beginning to end
- Page-by-page navigation with clear forward/back affordances
- Scene presentation for all core story beats
- Motion that enhances reading without blocking it
- Mobile-readable fallback layout
- Optional narration toggle if audio is included
- Reduced-motion support

### Should Have

- Scene-specific interaction cues
- Lightweight ambient audio treatment
- Strong closing scene / ending payoff
- Visual distinction between pages so the experience feels authored, not templated

### Could Have

- Progress indicator
- Scene map or chapter selector
- Optional replay / restart affordance

## 7. Non-Functional Requirements

- Fast initial load for a media-forward experience
- Accessible contrast and readable typography
- Reduced-motion compatibility
- Touch support on mobile
- Stable desktop experience on modern browsers
- Audio must never be required to understand the story

## 8. User Journeys

### Journey 1: Boss Review

1. User opens the site
2. User immediately sees a premium, intentional opening scene
3. User advances through pages with light interaction
4. User understands the story without outside explanation
5. User finishes with a strong final impression of craft and control

### Journey 2: Public Reader

1. User lands with no prior context
2. User understands that this is an interactive storybook
3. User reads through scenes in under 5 minutes
4. User optionally enables narration
5. User leaves remembering Malay Kucing as a distinct character/story

## 9. Success Metrics

- A first-time visitor can understand the full story without explanation and complete it in under 5 minutes
- The first 30 seconds clearly communicate premium craft through motion, typography, sound, and transitions
- The experience works cleanly on desktop and remains usable on mobile
- Narration and interactions enhance the story rather than blocking it

## 10. Timeline & Milestones

### Milestone 1

- Project scaffold created
- Story source locked
- Visual direction established

### Milestone 2

- Core page structure implemented
- Story scenes wired into UI
- Base motion system added

### Milestone 3

- Visual polish pass
- Optional narration integrated
- Responsive and reduced-motion passes complete

### Milestone 4

- Build, smoke-test, and presentation-ready review

## 11. Dependencies & Risks

### Dependencies

- Final story text
- Frontend stack scaffold
- Motion implementation approach
- Optional narration asset generation

### Risks

- Overweight animation can undermine clarity
- Story may still feel too inside-joke-heavy if not staged carefully
- Audio can add complexity without proportional value if implemented live instead of pre-generated
- Mobile may lose too much atmosphere if desktop composition is too rigid

## 12. Open Questions & Assumptions

### Assumptions

- Desktop-first is the right tradeoff for wow factor
- The boss values polish and coherence over chaos
- Pre-generated Kokoro narration is preferable to runtime synthesis

### Open Questions

- Should the site open directly into the story or through a cover / intro scene?
- Should narration default to off or on?
- How much ambient sound is helpful before it becomes distracting?

---

*This PRD is a living document. Updates should be tracked through version increments and change notes.*
