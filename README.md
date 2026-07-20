# Lowell Roldan Portfolio

A responsive one-page portfolio for Lowell Roldan, a BS Information Systems student and UI/UX designer focused on building technology with community impact.

## Overview

The portfolio presents selected UI/UX projects, design and editing skills, a professional certificate, personal background, and contact links. Its visual direction combines warm editorial typography with a minimalist cream, black, and burnt-orange color palette.

## Features

- Responsive sticky navigation
- Editorial hero section with a personal portrait
- Smooth scrolling and scroll-reveal animations
- Four project case-study cards
- Project hover states and animated buttons
- Icon-based skills section
- Certificate preview with a link to the original PDF
- LinkedIn, GitHub, and email contact icons
- Link tooltips on hover and keyboard focus
- Mobile navigation menu
- Reduced-motion accessibility support

## Featured Projects

1. **eSerbisyo** — A citizen-first mobile platform for accessing government services.
2. **Recycling Management System** — A web platform for managing recyclable-material transactions.
3. **FairPath — JobMatch+** — An inclusive employment platform, especially for Persons with Disabilities.
4. **TUKLAS — Interactive Storytelling** — An inclusive reading and writing platform for elementary students. This project is currently in development.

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
│   ├── tuklas-storytelling-system.png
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
- `script.js` controls the mobile menu and scroll-reveal behavior.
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
