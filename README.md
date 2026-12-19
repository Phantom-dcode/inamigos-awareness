# InAmigos Awareness Website

<p align="center">
  <strong>A modern, responsive awareness website for InAmigos Foundation.</strong>
</p>

<p align="center">
  <a href="https://inamigos-awareness-site.vercel.app">
    <img src="https://img.shields.io/badge/Live%20Demo-Visit%20Website-590907?style=for-the-badge" alt="Live demo">
  </a>
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
</p>

<p align="center">
  <a href="https://inamigos-awareness-site.vercel.app">View Live Website</a>
  ·
  <a href="#features">Features</a>
  ·
  <a href="#project-structure">Project Structure</a>
  ·
  <a href="#run-locally">Run Locally</a>
</p>

---

## About the Project

InAmigos Awareness is a single-page website that presents the foundation's mission, six initiatives, impact overview, gallery, and ways to get involved. The interface combines a warm editorial visual style with lightweight, accessible motion.

The project uses only HTML, CSS, and vanilla JavaScript, so it can be opened locally or deployed to any static hosting provider without a build step.

## Live Demo

**Website:** [inamigos-awareness-site.vercel.app](https://inamigos-awareness-site.vercel.app)

## Features

- **Premium photo motion** — layered 3D hero, About, and Prakriti photo stacks.
- **Consistent interactions** — subtle tilt, depth, hover, and scroll-reveal effects across photographs.
- **Responsive layouts** — optimized for desktop, tablet, and mobile screens.
- **Accessible motion** — continuous animations stop when `prefers-reduced-motion` is enabled.
- **Keyboard-friendly navigation** — semantic landmarks, visible focus states, skip link, and accessible gallery lightbox.
- **No framework required** — pure HTML, CSS, and JavaScript with no external runtime dependencies.
- **Local photographic assets** — all visible website images are bundled with the project.

## Photo Interactions

| Area | Interaction |
| --- | --- |
| Hero carousel | Seven-photo horizontal 3D stack with automatic movement |
| About collage | Three-photo horizontal stack with smooth position changes |
| Prakriti composition | Two-photo overlapping 3D stack |
| Initiative photographs | Cursor-based 3D tilt, lift, and depth |
| Gallery | Scroll reveal, hover depth, and lightbox |
| Vision box | Smooth cursor-following 3D tilt |

## Project Structure

```text
inamigos-awareness/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── icons/
│   ├── images/
│   │   └── field/
│   └── logo/
├── README.md
└── .gitignore
```

## Run Locally

No installation or build command is required.

```bash
# Clone the repository
git clone https://github.com/Phantom-dcode/inamigos-awareness.git
cd inamigos-awareness

# Start a local static server
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000) in your browser.

You can also open `index.html` directly or use the Live Server extension in VS Code.

## Deployment

The project is a static website and can be deployed to Vercel, Netlify, GitHub Pages, or any static host.

For Vercel:

```bash
vercel --prod
```

## Image and Content Accuracy

Photographs are stored in `assets/images/field/`. The website uses supplied local images rather than external stock-photo URLs.

The initiative summaries and contact details should be verified against the official InAmigos Foundation website before use for a formal public campaign. No numerical impact statistics are invented.

## Browser Support

The website is designed for modern desktop and mobile browsers. Motion effects gracefully degrade on touch devices and for users who prefer reduced motion.

## License

This project is provided for the InAmigos Foundation awareness website task. Verify image and content permissions before reuse outside the original assignment.
