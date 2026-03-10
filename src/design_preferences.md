# Design System: SkillSwap (Student Skill Exchange)
 
## Theme & Style
The aesthetic is **"Modern Academic Pulse"**—combining the reliability of educational institutions with the high-energy vibe of a tech startup. We use a **Dark Mode primary foundation** with "Glassmorphism" overlays to appeal to the Gen-Z student demographic. The design features soft glow effects (aurora backgrounds), high-contrast typography, and bento-box layouts for data-heavy sections.
 
## Color Palette
- **Primary:** Electric Indigo (`hsl(243, 75%, 59%)`) - Represents wisdom and technology.
- **Secondary:** Cyber Cyan (`hsl(186, 100%, 42%)`) - Used for success states and "Book" actions.
- **Background:** Deep Obsidian (`hsl(222, 47%, 11%)`) with surface layers at (`hsl(222, 47%, 15%)`).
- **Accent:** Sunset Orange (`hsl(24, 100%, 60%)`) - Used sparingly for high-priority CTAs and "Live" indicators.
 
## Typography
- **Headings:** *Bento Sans* or *Inter* (Bold/Extra Bold) with `-0.04em` letter spacing for a compact, modern feel.
- **Body:** *JetBrains Mono* for technical details (skills, stats) and *Inter* (Regular/Medium) for descriptive text.
- **Scale:** Hero H1 at 72px, Section Headers at 48px, Card Titles at 20px.
 
## Layout & Spacing
- **Grid:** 12-column functional grid with 24px gutters.
- **Container:** Max-width 1280px with generous 80px-120px vertical padding between sections to allow the design to breathe.
- **Bento Logic:** Peer mentor cards and tech stacks use a modular "Bento Box" layout with varying card heights.
 
## Components
- **Cards:** `bg-background/50` with `backdrop-blur-md`, 1px border-white/10, and 16px border-radius.
- **Buttons:** Primary buttons use a 45-degree linear gradient (Indigo to Cyan) with a subtle outer glow on hover.
- **Inputs:** Darker than the background, with a "focus-visible" ring in Electric Indigo.
 
## Motion & Animation
- **Philosophy:** Kinetic and responsive. 
- **Transitions:** Layout transitions use `spring(stiff: 300, damp: 30)`. 
- **Hover States:** Cards lift +2px with a brightening border color. 
- **Scroll:** Sticky headers transition from solid to blurred glass.
