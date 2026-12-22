# World Capitals

> An interactive front-end web application for exploring **13 world capitals**, their landmarks, and dynamic visual themes — built with **HTML5**, **CSS3**, and **JavaScript**, and **fully responsive** across mobile, tablet, and desktop screens.

---

## Overview

**World Capitals** lets users pick a capital from a dropdown menu and view its core details alongside a themed background, matching text color, and smooth transition effects. It also includes multi-page navigation (`About`, `Contact`, `Sign In`) with client-side validation and feedback.

---

## Key Features

| Area | What It Does | Key Files |
| :--- | :--- | :--- |
| **Capital Explorer** | Updates city title, country, population, language, climate, landmark, description, image, and body theme colors across 13 capitals | `index.html`, `script.js` |
| **Smooth Transitions** | Uses `.fade-out` CSS transitions paired with `setTimeout` and `onload` / `onerror` image guards | `style.css`, `script.js` |
| **Multi-Page Nav** | Shared header with brand title and links stacked on the left (`flex-direction: column; align-items: flex-start`) | `index.html`, `about.html`, `contact.html`, `signin.html` |
| **Form UX** | Live `focus` / `blur` validation (`#hint`) on Sign In; `preventDefault()`, empty-field check, `#form-note`, and `reset()` on Contact | `signin.html`, `contact.html` |
| **Atlas Styling** | `#eaf0f6` base, translucent white surfaces (`rgba(255, 255, 255, 0.75)`), `#1f2d3d` text, `#c9963b` accents, and `imgg/world1.jpg` backdrop (`opacity: 0.18`) | `style.css`, `styleothers.css` |

---

## Mobile & Responsive Design

The layout adapts cleanly to phones and tablets without horizontal clutter:

* **Fluid & Wrapped Containers:** Uses `%`, `max-width`, and `flex-wrap` so headers and cards reflow naturally.
* **Breakpoint Adjustments (`@media (max-width: 768px)` & `600px`):**
  * Stacks `.content` vertically and disables desktop `sticky` image positioning.
  * Expands the capital image across the available width.
  * Scales down `#cityname` so longer names stay readable on small screens.
* **Sticky Footer Pattern:** Uses `min-height: 100vh` with a flex column so the footer stays grounded.

---

## Concepts Applied

* **HTML5 & Multi-Page Structure:** Semantic sections (`header`, `nav`, `main`, `footer`), form controls, and consistent cross-page navigation.
* **CSS Layout & Visual Craft:** Box model (`box-sizing: border-box`), Flexbox, `aspect-ratio`, `object-fit`, shadows, `::before` backdrop layering, and `::after` heading accents.
* **Motion & State Styling:** Class-driven transitions on `opacity`, `transform`, `background-color`, and `color`.
* **JavaScript DOM & Data Design:** Event listeners (`click`, `submit`, `focus`, `blur`), centralized `citiesdata` objects (replacing repetitive `if/else` branches), and synchronized async image loading.

---

## Project Structure

```text
.
├── index.html          # Main capital explorer
├── about.html          # Project background
├── contact.html        # Contact form with inline confirmation note
├── signin.html         # Sign-in form with focus/blur validation
├── style.css           # Home layout, transitions, and responsive rules
├── styleothers.css     # Shared styles for secondary pages
├── script.js           # Capital dataset, dynamic theming, and fade logic
└── imgg/               # Capital images and world1.jpg backdrop

Running Locally
Keep all HTML, CSS, JS files, and the imgg/ folder in the same directory so relative paths (imgg/..., style.css, styleothers.css, script.js) resolve properly.

Open index.html in a browser (or serve the folder with a local static server / VS Code Live Server).

Use Chrome DevTools Device Toolbar (Ctrl + Shift + M / F12) to test phone (375px), tablet (768px), and desktop breakpoints.

Notes
HTML/CSS cleanup: In index.html, the first info block uses id="details" while the rest use class="details" (both are styled in style.css), and the placeholder text has a minor typo (Cabital).

Assets: Verify that all filenames in citiesdata (including spaces/spellings like imgg/buenos aires.jpg, imgg/ryad.jpg, and imgg/moscco.jpg) match the files inside imgg/.
