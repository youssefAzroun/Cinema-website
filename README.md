Roles
======

<details>
<summary>Gemensamma regler för alla</summary>
<li> Varje teammedlem tar minst 3 PBI till Done före Sprint Review (4–5 januari). Det är ett krav för betyget G. <br>
<li> En roll ersätter inte arbetet med PBI:er. Alla är fortfarande utvecklare.<br>
<li> Alla PBI:er och diskussioner hanteras i Jira (Scrum-mallen). Koden ligger i GitHub.<br>
<li> Projektets ramar: enbart statiskt frontend (GitHub Pages), HTML, CSS/SASS och JavaScript utan ramverk, och data som återanvänds ligger i JSON. Biljettbokning kan finnas som Epic utan detaljerad planering.<br>
<li> Förberedande arbete före sprinten (repo, boilerplate, best practices) planeras inte som PBI:er och bedöms inte, men påverkar hur smidigt arbetet går.<br>

</details>

## Vem samarbetar med vem
| Fråga | Vem frågar | Vem frågar man |
|---|---|---|
| Krav, prioriteringar, frågor till "kunden" | Alla | Product Owner |
| Mockups och sidstruktur | Utvecklare | Designer och UX |
| Kodstruktur, bibliotek, bygge | Utvecklare | Arkitekt |
| Branches, pull requests, deploy | Utvecklare | Git/GitHub-ansvarig |
| Status i Jira, händelser, tidsplan | Alla | Scrum Master |
| Kriterier för Done, buggar | Utvecklare | QA |
| Dataformat, README, protokoll | Alla | Data och dokumentation |

<details>
<summary>Responsibilities</summary>
  
### A. Produkt, design och UX

| Roll |  Vem |  Ansvar |
|---|---|---|
| **1. Product Owner** |  Ludwig |• Äger Product Backlog och prioriteringar.<br>• Ansvarar för WBS och Epics (program, visningar, om biografen, kontakt, biljetter).<br>• Är enda kontaktpunkten mot "kunden" (läraren).<br>• Skriver user stories och acceptanskriterier tillsammans med designer och QA.<br>• Förklarar PBI:er vid Sprint Planning och godkänner resultatet vid Sprint Review.<br>• Samarbetar med Scrum Master, designer/UX, QA och dataansvarig. |
| **2. Designer (visuell design)** | Juni | • Bestämmer stilen: färger, typsnitt, rutnät och komponenter (inspiration: biografspegeln.se och kino.nu).<br>• Lämnar över mockups och design tokens (SASS-variabler) till utvecklarna.<br>• Inga CSS-ramverk får användas.<br>• Samarbetar med UX, arkitekt och Product Owner. |
| **3. Användarflöden och wireframes (UX)** | Viktor | • Ritar användarflöden (till exempel besökare som hittar film, visning och salonger) och wireframes för sidorna.<br>• Definierar navigation, sidstruktur och responsivitet.<br>• Samarbetar med Product Owner, designer och QA. |

### B. Repo och arkitektur
| Roll | Vem | Ansvar |
|---|---|---|
| **4. Ansvarig för stack och arkitektur** | Viktor | • Beslutar om stacken: mappstruktur, JavaScript-moduler, hantering av JSON, SASS-kompilering och bundling (frivilliga).<br>• Avgör om hjälpbibliotek behövs (till exempel Moment.js).<br>• Skapar boilerplate (delar av "[ESC] Hacker Espace Room" får användas) och dokumenterar kodkonventioner.<br>• Samarbetar med Git/GitHub-ansvarig, designer, dataansvarig och utvecklarna. |
| **5. Git/GitHub-ansvarig** | Youssef | • Skapar repot och sätter upp branches.<br>• Kommer överens med teamet om branchnamn, commit-format, pull requests och review.<br>• Sätter upp deploy till GitHub Pages.<br>• Frivilligt: Jira–GitHub-integration (PBI-nummer i branchnamn och commits).<br>• Hjälper teamet med Git-problem (konflikter, återställning).<br>• Samarbetar med arkitekten, Scrum Master och QA. |

### C. Scrum och arbetsflöde
| Roll | Vem | Ansvar |
|---|---|---|
|**6. Scrum Master**|  Oskar| •  Organiserar Sprint Planning (med planning poker), Daily, Sprint Review och Retrospective. <br> •  Följer arbetsflödet i Jira: vem som gör vad, var uppgifter fastnat och om PBI:erna har estimat och ansvariga.<br> • Hjälper Product Owner med prioritering och bevakar tidsplanen.<br> • Ser till att alla når minimikravet (3 PBI i Done) och tar upp det i tid om någon halkar efter.<br> • Samarbetar med alla, särskilt Product Owner, QA och dokumentansvarig.|

### D. Utveckling och kvalitet
Utvecklare (utan extra roll)
•  Tar PBI:er från Sprint Backlog, implementerar dem, skapar pull request och flyttar kortet till Done enligt Definition of Done.
•  Ställer frågor om krav till Product Owner, om design till designern och om struktur till arkitekten.
| Roll | Vem | Ansvar |
|---|---|---|
| **6. QA och Definition of Done** |Ashkan | • Underhåller Definition of Done med teamet.<br>• Skriver testfall utifrån acceptanskriterierna och testar inför Sprint Review.<br>• Registrerar buggar i Jira och stoppar kort som inte uppfyller DoD.<br>• Samordnar testningen. Kvalitet är hela teamets ansvar. |
| **7. Data, innehåll och dokumentation** |Ksenia | • JSON: datastruktur, exempel och testdata.<br>• Protokoll från Planning, Daily, Review och Retrospective (med Scrum Master).<br>• README: projektbeskrivning, start, team och repostruktur.<br>• Innehåll: texter, beskrivningar och referensdata till sajten. |






</details>

Definition of Ready
===================

## Card template

- **Headline:** Short and clear.
- **Background/scenario:** Why does the card exist? User story (as a … I want … so that …).
- **Description:** What is the card supposed to do?
- **Scope:** What is included / what is not included?
- **Acceptance criteria:**
  - [ ] Criterion #1
  - [ ] Criterion #2
- **Test:** Given / When / Then
- **Other:** Other dependencies, limitations, or similar.

<details>
<summary>Example</summary>
  
### Movie search function

**Background/scenario:**
As a user, when I enter the page with all movies, I want to have the option to search by movie title so that I can more easily find what I'm looking for.

**Scope:**
It should only be possible to search by title.

**Acceptance criteria:**

- [ ] The page refreshes after users enter keywords
- [ ] All movie titles matching the keywords are displayed
- [ ] No movies that do not match the keywords are shown

**Test:**

- **Given** that the user is on the page with All Movies
- **When** the user types "dragon" in the search field
- **Then** the page updates with a list of all films that have "dragon" in the title.

**Other:**
This function can only be performed after the API with movies is loaded correctly and all HTML elements are in place.
</details>


## Story points

When the description of the PBI is done, the card needs a set story point (1–10).

## Blocker

Finally, the card needs to be free of blockers before it can be ready for sprint.


Kodstuktur
==========
## Dependencies
| Item | Purpose |
|---|---|
| Vite | Runs the local development server and creates an optimized production build. Supports built-in JS bundling and automatically processes Sass when Sass is installed together with Vite. Command: `npm run dev` |
| Sass (SCSS) | Allows variables, nesting, partials, and reusable styles with CSS-like syntax. Runs together with Vite. |
| Jest | Provides unit and integration tests for JavaScript and DOM behavior. Add `jest-environment-jsdom` and use it for tests that inspect or manipulate the DOM. |
| ESLint | Finds JavaScript errors and enforces consistent coding quality. |
| Prettier | Provides automatic, consistent formatting for JavaScript, SCSS, HTML, JSON, and Markdown.  |
| eslint-config-prettier | Disables ESLint formatting rules that conflict with Prettier. Prettier should own formatting, ESLint should own code quality. |

## Recommended npm scripts
| Script | Command purpose |
|---|---|
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Create a production build. |
| `npm run preview` | Preview the production build locally. |
| `npm run test` | Run all Jest tests. |
| `npm run lint` | Check JavaScript with ESLint. |
| `npm run lint:fix` | Apply ESLint fixes where possible. |
| `npm run format:check` | Check formatting without changing files. |
| `npm run format` | Format project files with Prettier. |

## ESLint standard rules

- Use ES modules (`import` / `export`).
- Use `const` by default and `let` only when reassignment is required. Never use `var`.
- Require semicolons and use single quotes for JavaScript strings.
- Use meaningful names: `movies`, `createMovieCard`, and `fetchMovies` are preferred over `arr`, `temp`, `x`.
- Avoid unused variables, duplicate keys, and `console.log` statements in committed code.
- Use camelCase for variables and functions.
- Keep browser-specific globals available, especially `document`, `window`, and `fetch`.

<details>
<summary>Example</summary>

```js
import { createMovieCard } from './dom.js';

const movies = await fetchMovies();
let selectedIndex = 0;

export async function fetchMovies() {
  const response = await fetch('/data/movies.json');
  return response.json();
}
```
</details>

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

| Area | Rule |
|---|---|
| HTML semantics | Use `header`, `main`, `section`, `article`, and `footer` where appropriate. Avoid replacing semantic elements with nested `div` elements unnecessarily. |
| Accessibility | Every content image needs meaningful `alt` text, or `alt=""` if it is decorative. Prefer native HTML semantics, and use ARIA attributes only where HTML alone is not sufficient. |
| Responsive layout | Use CSS Grid or Flexbox with a mobile-first layout (base styles for small screens, `min-width` media queries for larger ones). Size elements with relative units such as `rem`, `%`, `fr`, and `clamp()` instead of fixed pixel units. |
| Naming | Use consistent lower-case, hyphen-separated names for CSS classes and files, for example `movie-card` and `movie-card.test.js`. |
## Comment guidelines

- Keep comments short: Prefer comments that take one line and explain intent.
- Explain why, not what: Do not restate code that is already clear.
- Remove unnecessary comments: Delete comments that describe obvious assignments or operations.

**Good examples**
// Keep the original order for accessibility.
// Validate here because the JSON is user-editable.

**Avoid**
// Set title before: title.textContent = movie.title;


## File structure
<details>
<summary>Graph</summary>
  
```text
biograf-hemsida/
├── public/
│   ├── assets/
│   │   └── images/
│   └── data/
│       └── movies.json
├── src/
│   ├── scripts/
│   │   ├── main.js
│   │   ├── movie-data.js
│   │   └── dom.js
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
</details>

| Path or file | Responsibility |
|---|---|
| `index.html` | Contains the page shell and root mounting element. |
| `public/data/movies.json` | Stores the movie data used by the application. Files in `public/` are copied as-is by Vite. |
| `src/scripts/main.js` | Application entry point: imports modules and starts the page. |
| `src/scripts/movie-data.js` | Fetches and validates movie data. |
| `src/scripts/dom.js` | Creates and renders movie cards and handles DOM updates. |
| `src/styles/main.scss` | Imports all SCSS partials. |
| `src/styles/_variables.scss` | Contains shared SCSS colors, mixins, typography, and breakpoint values. |
| `src/styles/_base.scss` | Global element styles and layout foundations. |
| `src/styles/_cards.scss` | Contains styles for movie cards. |
| `src/test/` | Contains unit and integration Jest tests for logic and rendering. |

1. Алерты (цветные блоки)
Это цитата, у которой первая строка [!TYPE]. Доступны типы NOTE, TIP, IMPORTANT, WARNING и CAUTION.

text
> [!WARNING]
> Не пушьте напрямую в main.

<details>
<summary>Подробнее о запуске</summary>

1. `npm install`
2. `npm run dev`

</details>

```mermaid
flowchart LR
  A[Branch] --> B[PR] --> C[Review] --> D[Merge]
```


Блоки кода с подсветкой, например ```js .

Зачёркивание: ~~старое~~.
