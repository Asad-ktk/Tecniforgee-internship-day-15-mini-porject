# TechNova — Responsive React Website

A beginner-friendly, responsive multi-section website built with **React** and **Vite**. This is the polished Day 15 submission of the TechNova mini-project developed during the Techniforge Web Development internship.

## Features

- Responsive navigation with a mobile menu
- Hero section with a call-to-action
- Services section rendered from a JavaScript array
- About section
- Featured project cards rendered with `map()`
- Contact form with required-field and email validation
- Clear demo success message after form submission
- Responsive layout for mobile and desktop screens
- Accessible navigation labels, form labels, status message and keyboard focus styles

## Technologies

- React 19
- Vite 7
- JavaScript (ES modules)
- HTML5
- CSS3

## Project structure

```text
Day14_TechNova_Mini_Project/
├── index.html
├── package.json
├── vite.config.js
├── .gitignore
├── README.md
└── src/
    ├── App.jsx
    ├── main.jsx
    └── style.css
```

## Requirements

- Node.js (LTS version recommended)
- npm (included with Node.js)

## Run locally

1. Download or clone this repository.
2. Open the project folder in VS Code or a terminal.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL printed in the terminal (Vite normally uses `http://localhost:5173`).

## Production build

Create an optimized production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

The generated website is placed in the `dist/` folder. The `dist/` folder and `node_modules/` are excluded from Git by `.gitignore`.

## React concepts demonstrated

- **Components and JSX:** the page is composed in the `App` component.
- **State (`useState`):** controls the mobile navigation and contact-form feedback.
- **Event handling:** responds to menu clicks and form submission.
- **Array rendering (`map()`):** generates service and featured-project cards.
- **Conditional rendering:** displays the mobile menu and form confirmation when needed.

## Contact form note

The contact form is a front-end demonstration. It validates the required fields and displays a confirmation message, but it does **not** send or store messages because no backend or email service is connected.

## Author

**Asad Bashir**  
Techniforge Web Development Internship — Day 15 Review & Submission

## Submission

Repository: https://github.com/Asad-ktk/Tecniforgee-internship-day-15-mini-porject/edit/main/README.md
