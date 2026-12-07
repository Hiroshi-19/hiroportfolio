# Lowell Roldan Portfolio

A responsive one-page portfolio for Lowell Roldan, a BS Information Systems student and UI/UX designer focused on building technology with community impact.

## Overview

The portfolio presents selected UI/UX projects, design and editing skills, a professional certificate, personal background, and contact links. Its visual direction combines warm editorial typography with a minimalist cream, black, and burnt-orange color palette.

## Features

- Responsive sticky navigation
- Editorial hero section with a personal portrait
- Smooth scrolling and scroll-reveal animations
- Four project case-study cards, led by a featured TUKLAS card
- TUKLAS panel gallery with thumbnails, previous/next buttons and arrow-key navigation
- Project hover states and animated buttons
- Icon-based skills section
- Certificate preview with a link to the original PDF
- LinkedIn, GitHub, and email contact icons
- Link tooltips on hover and keyboard focus
- Mobile navigation menu
- Reduced-motion accessibility support

## Featured Projects

1. **TUKLAS — Interactive Filipino Story System** (latest, in development) — An interactive storytelling platform for Grade 4–6 learners at North Davao Colleges. It includes a guided five-step scene builder, a media library for music, sound effects and narration, quizzes with timing, attempts, paragraph rubrics, Aiken import and teacher-released review, plus school years, terms and a gradebook. The card shows a gallery of eight screens captured from the local build with demo accounts and sample data.
2. **eSerbisyo** — A citizen-first mobile platform for accessing government services.
3. **Recycling Management System** — A web platform for managing recyclable-material transactions.
4. **FairPath — JobMatch+** — An inclusive employment platform, especially for Persons with Disabilities.

## Project Structure

```text
portfolio/
├── assets/
│   ├── 472f6de3-49ce-4564-b489-d91bbd2e940b.jpg
│   ├── cybersecurity-certificate-preview.png
│   ├── eserbisyo-project.png
│   ├── junior-cybersecurity-analyst-certificate.pdf
│   ├── lowell-portrait.png
│   ├── recycling-project.png
│   ├── tuklas-media-library.webp             # TUKLAS gallery: full-size screens (1440 × 900)
│   ├── tuklas-media-library-thumb.webp       # …and 480 × 300 thumbnails
│   ├── tuklas-quiz-builder.webp
│   ├── tuklas-quiz-builder-thumb.webp
│   ├── tuklas-quiz-results.webp
│   ├── tuklas-quiz-results-thumb.webp
│   ├── tuklas-scene-builder.webp
│   ├── tuklas-scene-builder-thumb.webp
│   ├── tuklas-sound-step.webp
│   ├── tuklas-sound-step-thumb.webp
│   ├── tuklas-story-reader.webp
│   ├── tuklas-story-reader-thumb.webp
│   ├── tuklas-storytelling-system.png        # earlier TUKLAS login screen (not used on the page)
│   ├── tuklas-student-dashboard.webp
│   ├── tuklas-student-dashboard-thumb.webp
│   ├── tuklas-teacher-dashboard.webp
│   ├── tuklas-teacher-dashboard-thumb.webp
│   └── unnamed.png
├── index.html
├── script.js
├── styles.css
└── README.md
```

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- Inline SVG icons
- Google Fonts: DM Sans and Playfair Display

No framework, package installation, or build step is required.

## Run Locally

Open `index.html` directly in a browser, or run a small local web server from the project directory:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

Using a local server is recommended when testing browser behavior and asset loading.

## Main Files

- `index.html` contains the page structure and portfolio content.
- `styles.css` controls the visual design, responsive layout, animations, and tooltips.
- `script.js` controls the mobile menu, scroll-reveal behavior and the TUKLAS panel gallery.
- `assets/` stores project images, portraits, and certificate files.

## Customization

### Colors

Update the CSS variables at the top of `styles.css`:

```css
:root {
  --paper: #f1eee5;
  --ink: #151513;
  --rust: #a7481c;
  --line: #c8c2b5;
  --muted: #6e6b64;
  --white: #fbfaf6;
}
```

### Project Images

Place new images inside `assets/`, then update the corresponding `<img src="...">` path in `index.html`.

### TUKLAS Gallery

Each gallery screen is a `.tuklas-thumb` button in the TUKLAS card. Its `data-full`, `data-title`, `data-text` and `data-alt` attributes set the large image, caption and alternative text. To add a screen, save a full-size WebP and a 480 × 300 thumbnail in `assets/`, then copy one of the buttons. Use demo accounts and sample data only, so no real student names appear.

### Project Content

Each project uses a `.project` article in the `#work` section. Update its category, title, description, image, and accessible alternative text together.

### Contact Links

Contact information is stored near the bottom of `index.html`. The current links are:

- LinkedIn: [linkedin.com/in/lowell-roldan-749150368](https://www.linkedin.com/in/lowell-roldan-749150368)
- GitHub: [github.com/roldanlowell-afk](https://github.com/roldanlowell-afk)
- Email: [roldan.lowell@dnsc.edu.ph](mailto:roldan.lowell@dnsc.edu.ph)

## Deployment

Because this is a static website, it can be deployed to GitHub Pages, Netlify, Vercel, or any standard web host. Upload the complete `portfolio` folder so all relative asset paths remain intact.

## Certificate

The certification section includes a preview image and the original Cisco Networking Academy Cybersecurity Essentials PDF. Keep both files in `assets/` so the preview and “Open PDF” links continue to work.

## Accessibility Notes

- Images include descriptive alternative text where appropriate.
- Decorative images and SVGs are hidden from assistive technology.
- Interactive icons include accessible labels.
- Tooltips work with both pointer hover and keyboard focus.
- Motion is disabled when the user enables reduced-motion preferences.

## Author

**Lowell Roldan**  
BS Information Systems Student · UI/UX Designer  
Davao del Norte, Philippines
