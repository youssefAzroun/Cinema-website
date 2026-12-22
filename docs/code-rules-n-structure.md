## Dependencies

| Item                   | Purpose                                                                                                                                                                                            |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Vite                   | Runs the local development server and creates an optimized production build. Vite supports Vite's built-in JS bundling and automatically processes Sass when Sass is installed togheter with Vite. |
| Sass (SCSS)            | Allows variables, nesting, partials, and reusable styles with css similar syntax. runs togheter with vite `npm run dev`                                                                            |
| Jest                   | Provides unit and integration tests for JavaScript logic and DOM behavior. Add `jest-environment-jsdom` and use it for tests that inspect or manipulate the DOM.                                   |
| ESLint                 | Finds JavaScript errors and enforces consistent coding quality.                                                                                                                                    |
| Prettier               | Provides automatic, consistent formatting for JavaScript, SCSS, HTML, JSON, and Markdown.                                                                                                          |
| eslint-config-prettier | Disables ESLint formatting rules that conflict with Prettier. Prettier should own formatting, ESLint should own code quality.                                                                      |

## Recommended npm scripts

| Script                 | Command purpose                          |
| ---------------------- | ---------------------------------------- |
| `npm run dev`          | Start the Vite development server.       |
| `npm run build`        | Create a production build.               |
| `npm run preview`      | Preview the production build locally.    |
| `npm run test`         | Run all Jest tests.                      |
| `npm run lint:check`   | Check JavaScript with ESLint.            |
| `npm run lint`         | Apply ESLint fixes where possible.       |
| `npm run format:check` | Check formatting without changing files. |
| `npm run format`       | Format project files with Prettier.      |

## ESLint standard rules

- Use ES modules (`import`/`export`).
- Use `const` by default and `let` only when reassignment is required.
- Never use `var`.
- Require semicolons and use single quotes for JavaScript strings.
- Use meaningful names: `movies`, `createMovieCard`, and `fetchMovies` are preferred over `arr`, `temp`, or `x`.
- Avoid unused variables, duplicate keys, and `console.log` statements in committed code.
- Use camelCase for variables and functions.
- Keep browser-specific globals available, especially `document`, `window`, and `fetch`.

## Prettier standard rules

`.prettierrc`:

```json
{
  "semi": true,
  "singleQuote": true,
  "tabWidth": 2,
  "useTabs": false,
  "trailingComma": "es5",
  "printWidth": 100
}
```

## General rules

| Area              | Rule                                                                                                                                                                                                                      |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| HTML semantics    | Use `header`, `main`, `section`, `article`, and `footer` where appropriate. Avoid replacing semantic elements with nested `div` elements unnecessarily.                                                                   |
| Accessibility     | Every content image needs meaningful `alt` text or `alt=""` if it is decorative. Prefer native HTML semantics, use ARIA attributes only where HTML alone is not sufficient.                                               |
| Responsive layout | Use CSS Grid or Flexbox with a mobile-first layout(base styles for small screens, min-width media queries for larger ones). Size elements with relative units such as rem, %, fr and clamp() instead of fixed pixel unit. |
| Naming            | Use consistent lower-case, hyphen-separated names for CSS classes and files, for example `movie-card` and `movie-card.test.js`.                                                                                           |

## Comments

| Rule                        | Description                                                      | Example                                                         |
| --------------------------- | ---------------------------------------------------------------- | --------------------------------------------------------------- |
| Keep comments short         | Prefer comments that take one line and explain intent.           | `// Keep the original order for accessibility.`                 |
| Explain why, not what       | Do not restate code that is already clear.                       | `// Validate here because the JSON is user-editable.`           |
| Remove unnecessary comments | Delete comments that describe obvious assignments or operations. | Avoid `// Set title` before `title.textContent = movie.title;`. |

## File structure

```text
biograf-hemsida/
├── public/
    ├── Definition-of-Ready.md
    ├── QA.md
    ├── code-rules-n-structure.md
    ├── roles.md
    └── user-stories.md
├── public/
│   ├── assets/
│   │   └── images/
│   └── data/
│       └── movies.json
├── src/
│   ├── scripts/
│   │   ├── main.js
│   │   ├── movie-data.js
│   ├── components/
│   │   ├── movie-card.js
│   │   └── search-filter.js
│   ├── styles/
│   │   ├── _variables.scss
│   │   ├── _base.scss
│   │   ├── _now_showing.scss
│   │   ├── _coming-soon.scss
│   │   ├── _bistro.scss
│   │   ├── _events.scss
│   │   └── main.scss
│   └── test/
│       └── main.test.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── eslint.config.js
├── .prettierrc
├── .gitignore
└── README.md
```

| Path or file                   | Responsibility                                                                                                        |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------- |
| `index.html`                   | Contains the page shell and root mounting element.                                                                    |
| `public/data/movies.json`      | Stores the movie data used by the application. Files in `public/` are copied as-is by Vite.                           |
| `src/scripts/main.js`          | Application entry point: imports modules and starts the page.                                                         |
| `src/scripts/movie-data.js`    | Fetches and validates movie data.                                                                                     |
| `src/components/movie-card.js` | Creates and renders movie cards.                                                                                      |
| `src/components/movie-card.js` | filter movie cards by title                                                                                           |
| `src/styles/main.scss`         | Imports all SCSS partials.                                                                                            |
| `src/styles/_variables.scss`   | Contains shared SCSS colors, mixins, typography, and breakpoint values.                                               |
| `src/styles/_base.scss`        | Global element styles, and layout foundations.                                                                        |
| `src/styles/_cards.scss`       | Contains styles for movie cards.                                                                                      |
| `src/test/`                    | Contains unit and integration Jest tests for logic and rendering.                                                     |
| `.gitignore`                   | Excludes node_modules/, build output (css, dist), test coverage, local environment files, and editor/system metadata. |
