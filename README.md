# Professional Portfolio

-  A highly responsive and optimised professional portfolio

## Design System Tokens

| Layer Element | Hex Token | Dark Mode | Light Mode |
| :--- | :--- | :--- | :--- |
| **Canvas Background** | `#030B00` | Deep Forest Slate (Base) | Contrast Typography Core |
| **Primary Typography** | `#FAFFF2` | Alabaster Off-White | Structural Base Canvas |
| **Structural Surfaces** | `#203B16` | Blended Card Fills & Borders | Muted Grid Lines & Outlines |
| **Action & Highlights** | `#BDE872` | High-Vibrancy Lime Focus Tint | Accent Interactive Nodes |

### Typography & Border Radii Guidelines

- **Headings:** Sans-serif, high-weight geometric structure with tracked letter spacing (`tracking-tight`).
- **Surface Shapes:** Soft, systematic edge configurations capped at a max radius of `12px` (`rounded-xl`).

---

## Tech Stack

- Vite
- React
- JavaScript
- TypeScript

### Architecture Rules

- All presentation copy **must** live isolated in `src/data/portfolioData.json`. Components must handleparsing dynamically.
- Custom state changes should utilize custom reactive hooks (e.g caching dark mode preferences natively to `localStorage` ).

## Project Architecture

```text

visual-portfolio/
├── public/
│   └── assets/                  # Static assets (e.g., PDFs, favicons)
├── src/
│   ├── assets/                  # Media assets imported directly into components
│   ├── components/              # Global UI elements
│   │   ├── Card.jsx             # Reusable bento-grid wrapper container
│   │   ├── Navbar.jsx           # Global navigation panel
│   │   └── ThemeToggle.jsx      # Light/Dark mode state switcher button
│   ├── context/                 # Application global state stores
│   │   ├── theme-context.js     # Low-level theme initialization context initialization
│   │   └── ThemeProvider.jsx    # DOM manipulator provider injecting dark utilities
│   ├── data/
│   │   └── portfolioData.json   # Content store separating text from layout copy
│   ├── hooks/                   # Self-contained logic machines
│   │   ├── useActiveSection.js  # Dynamic scroll viewport tracking link highlighter
│   │   ├── useLocalStorage.js   # Client persistence state caching engine
│   │   └── useTheme.js          # Direct context theme extraction tool
│   ├── sections/                # Independent, viewport-sized layout fragments
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Services.jsx
│   │   ├── Projects.jsx
│   │   ├── Testimonials.jsx
│   │   └── Contact.jsx
│   ├── App.jsx                  # Single-Page Application root layout orchestrator
│   ├── index.css                # Global styles file containing `@import "tailwindcss";`
│   └── main.jsx                 # Hydration engine pinning React into public index.html
├── oxlint.json                  # High-speed static syntax parsing definitions
├── jsconfig.json                # VS Code casing error resolution path controller
├── vite.config.js               # Multi-plugin compilation processing configuration
├── package.json                 # Dependency version locks and scripts tracking manifest
└── README.md                    # System documentation hub

```
