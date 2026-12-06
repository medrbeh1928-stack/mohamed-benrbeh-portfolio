# MOHAMED BENRBEH — NEXT-GENERATION 3D DEVELOPER PORTFOLIO

A premium, interactive, 3D personal developer portfolio website combining high-end Awwwards aesthetics, smooth scroll-driven 3D interactions, and authentic project showcases.

---

## 🎨 Visual Identity & Color Palette

- **Midnight Black (`#09090F`)** — Deep background tone
- **Electric Violet (`#8B5CF6`)** — Primary visual accent & highlights
- **Cyber Cyan (`#00E5FF`)** — Secondary interactive accent & neon glows
- **Pure White (`#FFFFFF`) & Slate Gray (`#A0A0B8`)** — Clean typography and readability

---

## 📁 Architecture & File Structure

```text
portfilio/
│
├── index.html                  # Semantic, fully structured HTML5 document
├── parcours.html                # Academic path and diplomas
├── competences.html             # Computing skills
├── experiences.html             # Internships and experience
├── evenements.html               # Student involvement and events
├── projets.html                  # Selected projects
├── passions.html                 # Interests and personal qualities
├── quiz.html                     # Interactive web and computing quiz
├── temoignage-iit.html           # Personal IIT testimony
├── contact.html                  # Contact form and social profiles
│
├── assets/
│   ├── images/
│   │   └── profile.jpg         # Authentic professional portrait (Mohamed Benrbeh)
│   ├── projects/               # Project screenshots / media directory
│   ├── models/                 # 3D assets directory
│   ├── icons/                  # Vector icons & symbols
│   └── fonts/                  # Custom typography
│
├── css/
│   ├── style.css               # Core styling, layout, typography, glassmorphism & components
│   ├── animations.css          # Keyframes, glow pulses, reveal states, tilt & hover micro-interactions
│   └── responsive.css          # Responsive design (desktop, tablet, mobile, reduced-motion)
│
├── js/
│   ├── three-scene.js          # Three.js avatar and ambient scene
│   ├── animations.js           # GSAP scroll animations and interactions
│   ├── navigation.js           # Active page, smooth scroll and mobile navigation
│   ├── projects.js             # Project modal controller
│   ├── quiz.js                 # Quiz rendering, validation, score and corrections
│   └── main.js                 # Contact form and performance utilities
│
└── README.md                   # Documentation & local setup guide
```

---

## 🚀 How to Run Locally

Because the project loads Three.js, GSAP, and modular local assets (textures/scripts), it is recommended to run it through a lightweight HTTP local server.

### Option 1: Python HTTP Server (Built-in)
Open a terminal in the project directory:
```bash
# Python 3
python -m http.server 8000
```
Then navigate to: `http://localhost:8000`

### Option 2: Node.js `npx serve` or `live-server`
```bash
npx serve .
```
Or:
```bash
npx live-server
```

### Option 3: VS Code Live Server Extension
1. Open the `portfilio` folder in Visual Studio Code.
2. Right-click on `index.html` and select **"Open with Live Server"**.

---

## 🌐 GitHub Pages

The portfolio is published from the `main` branch of [mohamed-benrbeh-portfolio](https://github.com/medrbeh1928-stack/mohamed-benrbeh-portfolio). The GitHub Actions workflow in `.github/workflows/pages.yml` deploys the static site to [GitHub Pages](https://medrbeh1928-stack.github.io/mohamed-benrbeh-portfolio/) whenever changes are pushed to `main`.

### Contact form delivery

The contact form uses FormSubmit to deliver submissions to `medrbeh1928@gmail.com`. Confirm the verification email sent by FormSubmit after the first submission before expecting future messages.

---

## 💼 Featured Projects Showcase

1. **MAS GROUP — Construction Tracking System**
   - *Category:* Web Application / Business Intelligence (Academic Final-Year Project)
   - *Tech:* HTML5, CSS3, JavaScript, Node.js, SQL
   - *Features:* Role-Based Access Control (RBAC), user management, production monitoring, construction site installation tracking, KPI indicators.

2. **Galerie Art Déco Tunisie**
   - *Category:* E-Commerce / Custom Product Configuration
   - *Tech:* HTML5, CSS3, JavaScript, LocalStorage
   - *Features:* Decorative artwork catalog, live custom framing & dimensions configurator, dynamic price calculation, interior wall simulator, shopping cart, checkout, admin interface.

3. **AI-Powered Fake News Detector**
   - *Category:* Artificial Intelligence / Natural Language Processing
   - *Tech:* Python, Hugging Face, DistilBERT, NLP
   - *Features:* News text analysis pipeline, pretrained transformer inference, classification output, confidence scoring visualization.

4. **SONOMAC — Corporate Website**
   - *Category:* Web Development / Responsive Design
   - *Tech:* HTML5, CSS3, JavaScript
   - *Features:* Modern corporate digital showcase, responsive navigation, multi-device layout.

5. **Info Shop — Computer Equipment E-Commerce**
   - *Category:* Web Development / Educational E-Commerce
   - *Tech:* HTML5, CSS3, JavaScript
   - *Features:* Educational catalog, computer hardware product classification.

---

## 🌟 Interactive Highlights

- **Scroll-Controlled 3D Avatar:** Powered by Three.js with realistic proportions, dark tailored suit, glasses, and dynamic lighting that reacts to mouse position and scroll stages.
- **Cinematic GSAP ScrollTrigger Sequences:** Coordinated reveals, text scrambles, timeline milestones, and card tilts.
- **Mobile Graceful Degradation:** High-performance fallback displaying your photo portrait with glowing backdrop while preserving performance on handheld devices.
- **Accessibility & Motion Safety:** Honors `prefers-reduced-motion` settings.
