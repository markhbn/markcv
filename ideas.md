# Portfolio Design Direction

## Three stylistic approaches

### Approach 1 — Editorial Orbit

**Very Brief Intro:** Isang editorial-digital portfolio na gumagamit ng matapang na typography, warm graphite surfaces, at kinetic lime accents. Ang dating ay parang premium design journal na may spatial depth at maingat na motion.

**Probability:** 0.087

### Approach 2 — Quiet Atelier

**Very Brief Intro:** Isang light, tactile, at gallery-like portfolio na may ivory canvas, ink typography, muted clay accents, at malalaking negative spaces. Mas kalmado at reflective ang mood, na parang personal studio archive.

**Probability:** 0.061

### Approach 3 — Signal Bloom

**Very Brief Intro:** Isang dark, expressive interface na may cobalt fields, electric green highlights, translucent panels, at mas energetic na scroll choreography. Ang emphasis ay on-screen momentum at futuristic presence.

**Probability:** 0.034

## Chosen approach: Editorial Orbit

### Design Movement

Contemporary Swiss International Style blended with digital editorial art direction and subtle neo-brutalist material cues. The layout treats the page as a scrollable editorial sequence rather than a conventional centered landing page.

### Core Principles

1. **Typographic authority:** Oversized display type creates the primary visual structure; body copy stays compact and readable.
2. **Spatial choreography:** Sections enter, drift, pin, and layer as the user scrolls so movement feels intentional rather than decorative.
3. **Material contrast:** Warm graphite, off-white paper, lime signal color, and translucent glass create depth without relying on generic gradients.
4. **Asymmetric clarity:** Off-grid alignment, editorial rails, and staggered panels make the page feel designed and personal.

### Color Philosophy

The base is warm graphite instead of pure black so the interface feels tactile and less synthetic. A soft paper tone carries the readable content, while signal lime marks action, progress, and moments of energy. A restrained cobalt is used only as a spatial counterpoint for depth. Contrast must remain accessible, especially on motion-heavy surfaces.

### Layout Paradigm

Use a fixed editorial rail on desktop, with content blocks offset to create a reading rhythm. The hero uses a split composition: copy occupies the left reading column while a floating 3D orbit object and metadata occupy the right. Work cards alternate their visual weight instead of forming a repetitive equal grid. On mobile, the rail collapses into a compact top marker and all offsets resolve into a readable vertical flow.

### Signature Elements

- A lime vertical progress rail with numbered section markers.
- Floating glass cards with perspective tilt and a small cobalt depth shadow.
- A wireframe orbit / layered disc motif that reacts to scroll position and pointer movement.

### Interaction Philosophy

Interactions should feel direct and physical: buttons respond with a short press scale, project cards tilt subtly toward the pointer, and navigation anchors glide to sections. Motion supports orientation and hierarchy; it never blocks reading or traps focus.

### Animation

- Reveal section headings with a 0.95 scale and opacity transition, staggered by 60ms per line.
- Use scroll progress to rotate and translate the orbit motif, with a reduced-motion fallback that keeps it static.
- Apply a subtle pointer-based `rotateX/rotateY` tilt to project cards only while hovered; reset with the custom ease-out curve.
- Keep UI transitions between 160–280ms; reserve long looping motion for ambient orbit layers.
- Respect `prefers-reduced-motion` by disabling non-essential transforms and using opacity-only reveals.

### Typography System

- **Display:** Space Grotesk, 700–700; used for wordmark, hero statement, section numerals, and project titles.
- **Body:** DM Sans, 400–600; used for navigation, supporting copy, tags, and buttons.
- Hierarchy: eyebrow labels at 11–12px uppercase with tracking; section titles use clamp-based 48–88px sizing; body copy stays 16–18px with generous line-height.

### Brand Essence

**Positioning:** A personal portfolio for a digital maker who turns complex ideas into clear, memorable interfaces through motion and systems thinking.

**Personality:** Precise, kinetic, curious.

### Brand Voice

Headlines are concise and declarative. CTAs are active but not salesy. Microcopy feels like studio notes: specific, calm, and slightly editorial.

Example headline: “Interfaces with a pulse.”

Example CTA: “Enter the work →”

### Wordmark & Logo

The mark is a compact orbit symbol: a lime half-ring crossing a small cobalt disc, enclosed by a broken graphite square. It suggests a system in motion without spelling the name in a default font. The symbol appears in the navigation, favicon, and footer signature.

### Signature Brand Color

**Signal Lime — `#D7F24B`**. This is the ownable accent that identifies action, momentum, and the maker’s point of view across the portfolio.

## Resume-led refinement

The portfolio identity is now anchored to **Mark Hernan B. Nuñez**, an Information Technology student from Calamba City, Laguna, transitioning from academic training into real workplace operations. The page should no longer imply an established design studio or invented client work. Its voice becomes an honest, confident “building in public” portfolio: technical enough to show IT direction, human enough to show communication and professionalism, and specific enough to make the HR internship meaningful.

The signature visual direction is **Systems in Progress**: an editorial interface where lime marks learning momentum, cobalt marks systems and structure, and paper cards behave like organized records. The work section becomes a “practice log” rather than fabricated case studies, with truthful themes drawn from the resume: cybersecurity foundations, programming concepts, documentation and records, and workplace systems. The hero should state the transition clearly: “Information Technology student / building useful systems.”

The design language should use visible metadata, numbered learning modules, a timeline of education and training, and a scrolling “signal tape” that carries real skills from the resume. The interaction signature is a cursor-linked system map: as the user scrolls, nodes for IT, cybersecurity, operations, and communication connect and reposition while remaining readable. The page can feel modern and art-directed without pretending that unnamed practice projects are commercial work.

Privacy decision: show Calamba City, Laguna and the public email address; do not publish the full residential address. Keep the phone number out of the hero and only add it to the contact area after the owner confirms it should be public.

## Style Decisions

The portfolio now uses a disciplined mix of **premium dark mode**, **modern minimalism**, **Swiss/editorial typography**, **bento-grid content modules**, and restrained **glassmorphism**. Signal Lime owns momentum, progress, and actions; cobalt is reserved for system depth, orbit structure, and learning markers. Rounded translucent surfaces and soft shadows add depth without replacing the truthful student-record voice. The system spine, evidence overlays, dates, module labels, and training metadata should remain recurring motifs so the page reads as one mapped learning journey rather than a generic portfolio template.
