# MASTER PROMPT — CINEMATIC SCROLL-DRIVEN STUDENT ADMISSION JOURNEY

Act as a world-class creative frontend developer, interaction designer, motion designer, and GSAP specialist.

Your task is to build a premium, cinematic, scroll-driven storytelling section for the existing college/university website.

## 1. CORE CREATIVE DIRECTION

Create an immersive experience titled:

**"THE JOURNEY TO YOUR FUTURE"**

The experience follows one student through the complete college admission process, from the initial counselling session to entering the university campus as an enrolled student.

This should NOT look like:
- A conventional timeline.
- A collection of unrelated animation cards.
- A basic slideshow.
- A generic landing page with floating icons.
- A sequence of static illustrations.

Instead, build a continuous visual story where the same student character moves through different environments as the visitor scrolls.

The visitor should feel like they are watching a short animated film that they can control through scrolling.

## 2. TECHNICAL IMPLEMENTATION

First inspect the existing project:
- Identify the framework, routing, styling system and component architecture.
- Understand the existing typography, colors, design language and navigation.
- Reuse existing components and brand assets wherever appropriate.
- Do not overwrite or break existing website sections.
- Build the experience as a modular, reusable React component.

Preferred technologies:
- React for component architecture.
- GSAP for animation timelines.
- GSAP ScrollTrigger for scroll-based animation.
- SVG for lightweight animated elements.
- Framer Motion only where it adds value.
- Lenis only if smooth scrolling is compatible with the existing setup.

Do not introduce unnecessary dependencies.

## 3. THE SIX-STAGE STORYBOARD

### SCENE 01 — THE BEGINNING

Opening environment:
A beautiful, modern university admission counselling office.

Visual:
A young student with a backpack stands outside the counselling office.

Animation:
- Student walks towards the office entrance.
- Door opens naturally.
- Student enters.
- Camera follows the student.
- Counsellor welcomes the student.

Text:
"Every Great Journey Begins With A Decision."

Supporting text:
"Your future starts with the right guidance."

### SCENE 02 — COUNSELLING

Environment:
Modern counselling room with a desk, computer and counsellor.

Animation:
- Student sits down.
- Counsellor explains available academic programmes.
- Course options appear as elegant floating interface elements.
- One programme gets selected.
- A subtle confirmation animation plays.

Text:
"Find Your Direction."

Supporting text:
"Explore your interests, discover your opportunities and choose the right academic path."

Transition:
Counsellor hands the student an admission application folder.

### SCENE 03 — DOCUMENTATION

Environment:
Admission documentation desk.

Animation:
- Student places the folder on the desk.
- Documents appear sequentially.
- Academic certificates, identification documents and photographs are visually represented.
- Each document moves into a verification area.
- Verification stamps and checkmarks animate.
- Documents are organized into a completed folder.

Text:
"Every Detail Matters."

Supporting text:
"Complete your documentation and get your application verified."

Important:
Make the document animations realistic and smooth. Avoid excessive floating icons.

### SCENE 04 — REGISTRATION

Environment:
Modern registration workstation.

Animation:
- Student opens a laptop.
- Registration form appears on screen.
- Form fields populate sequentially.
- Application details are submitted.
- Submit button animates.
- Application ID appears.
- A successful registration confirmation appears.

Text:
"One Step Closer."

Supporting text:
"Complete your registration and officially submit your application."

### SCENE 05 — ADMISSION CONFIRMED

Environment:
Admission office.

Animation:
- A confirmation notification arrives.
- Admission confirmation letter appears.
- Student receives the letter.
- Student smiles and picks up their backpack.
- Student walks towards the exit.

Text:
"Your Hard Work. Your Achievement."

Supporting text:
"Your admission journey reaches its most exciting milestone."

Transition:
The office environment gradually transforms into the university campus.

### SCENE 06 — WELCOME TO CAMPUS

Environment:
A visually impressive university campus with architecture, greenery and students.

Animation:
- Camera transitions from the office exit to the college entrance.
- College gates open.
- The same student walks into the campus.
- Camera gradually reveals the academic buildings.
- Other students walk around.
- A classroom scene can appear briefly.
- Student enters the classroom and takes a seat.

Final headline:

"YOUR FUTURE STARTS HERE."

Supporting text:
"From your first enquiry to your first day on campus, we're with you at every step."

CTA:
"START YOUR ADMISSION JOURNEY"

The CTA must link to the existing admission/application route if one exists.

## 4. SCROLL INTERACTION — CRITICAL

The entire storytelling section should be controlled by the user's scroll position.

Implementation requirements:

- Use a pinned cinematic section.
- Set an appropriate scroll duration, approximately 400–600vh depending on the final animation.
- Create a GSAP master timeline.
- Connect the timeline to ScrollTrigger scrub.
- Each scene should have carefully coordinated entrance, exit and transition animations.
- Maintain continuity between scenes.
- Use controlled camera movement, subtle zoom and parallax.
- Animate character movement and environmental changes.
- Provide smooth transitions without sudden scene changes.

The visitor should be able to scroll forward and backward and see the animation reverse naturally.

Do not make animations autoplay independently of scroll.

Create clear scene transitions rather than abruptly replacing backgrounds.

## 5. VISUAL DESIGN

Design direction:

- Premium university branding.
- Cinematic 3D-inspired visuals.
- Clean, professional environments.
- Beautiful architectural details.
- Natural lighting and realistic shadows.
- Refined typography.
- Restrained use of gradients.
- Elegant micro-interactions.

The visual quality should resemble a premium Apple-style product storytelling website, adapted to an educational institution.

Avoid:
- Cartoonish generic stock illustrations.
- Cheap-looking 3D graphics.
- Excessive glassmorphism.
- Overly colorful gradients.
- Excessive floating particles.
- Generic AI-generated looking characters.
- Unnecessary decorative elements.

## 6. CHARACTER CONSISTENCY

This is extremely important.

Use ONE consistent student character throughout all six scenes.

Maintain:
- Same face.
- Same hairstyle.
- Same clothing.
- Same backpack.
- Same proportions.
- Same visual style.

The character must not randomly change appearance between scenes.

Prefer a consistent 3D character asset or a carefully constructed sequence of animation assets.

If suitable assets are unavailable, build a layered SVG/CSS character or use properly licensed animation assets.

Do not pretend that static images are fully animated 3D characters.

## 7. ASSET STRATEGY

Prioritize the following:

1. Consistent character animation assets.
2. High-quality office and university environment assets.
3. Animated SVG documents and interface elements.
4. Lightweight environmental effects.
5. CSS transformations and GSAP transitions.

Do not use random images from unrelated sources.

If using Lottie or Rive, ensure that assets are visually consistent.

If external assets are unavailable, implement a convincing visual fallback rather than leaving broken images or empty sections.

Keep all assets optimized.

## 8. PERFORMANCE AND RESPONSIVENESS

Desktop:
- Full cinematic pinned experience.
- Rich scene transitions.
- Detailed environmental visuals.

Mobile:
- Simplified scene compositions.
- Reduced particle effects.
- Optimized image dimensions.
- Shorter animation distances.
- Maintain the complete story.
- Avoid excessive scroll-jacking.

Performance requirements:
- Lazy-load heavy assets.
- Avoid unnecessary React re-renders during scroll.
- Use GPU-friendly transforms.
- Clean up GSAP timelines and ScrollTriggers.
- Respect prefers-reduced-motion.
- Ensure the page remains responsive and accessible.

## 9. IMPLEMENTATION STRUCTURE

Keep the implementation maintainable.

Suggested structure:

src/
  components/
    StudentJourney/
      StudentJourney.jsx
      StudentJourney.css
      scenes/
        BeginningScene.jsx
        CounsellingScene.jsx
        DocumentationScene.jsx
        RegistrationScene.jsx
        ConfirmationScene.jsx
        CampusScene.jsx
      animations/
        journeyTimeline.js
      assets/

Adapt this structure to the existing project conventions.

## 10. FINAL QUALITY CHECK

Before considering the task complete:

- Verify all six scenes.
- Verify that the same character is used throughout.
- Verify scroll-forward and scroll-backward behavior.
- Verify scene transitions.
- Verify there are no animation jumps.
- Verify mobile responsiveness.
- Verify no broken asset references.
- Verify the existing website remains intact.
- Verify the CTA navigates correctly.
- Verify reduced-motion behavior.

Do not just create a visual mockup. Implement the actual working experience.

## FINAL CREATIVE INSTRUCTION

Think like a creative studio building an award-winning university website.

The student is the protagonist. The university is the destination. The scroll is the storytelling mechanism.

Make the visitor emotionally understand the complete admission journey without needing to read a lengthy explanation.

Prioritize storytelling, continuity, premium visual quality and smooth interactions over the quantity of animations.

First inspect the project, then implement the complete feature and test it.