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

| Fråga                                      | Vem frågar | Vem frågar man         |
| ------------------------------------------ | ---------- | ---------------------- |
| Krav, prioriteringar, frågor till "kunden" | Alla       | Product Owner          |
| Mockups och sidstruktur                    | Utvecklare | Designer och UX        |
| Kodstruktur, bibliotek, bygge              | Utvecklare | Arkitekt               |
| Branches, pull requests, deploy            | Utvecklare | Git/GitHub-ansvarig    |
| Status i Jira, händelser, tidsplan         | Alla       | Scrum Master           |
| Kriterier för Done, buggar                 | Utvecklare | QA                     |
| Dataformat, README, protokoll              | Alla       | Data och dokumentation |

<details>
<summary>Responsibilities</summary>

### A. Produkt, design och UX

| Roll                                      | Vem    | Ansvar                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ----------------------------------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1. Product Owner**                      | Ludwig | • Äger Product Backlog och prioriteringar.<br>• Ansvarar för WBS och Epics (program, visningar, om biografen, kontakt, biljetter).<br>• Är enda kontaktpunkten mot "kunden" (läraren).<br>• Skriver user stories och acceptanskriterier tillsammans med designer och QA.<br>• Förklarar PBI:er vid Sprint Planning och godkänner resultatet vid Sprint Review.<br>• Samarbetar med Scrum Master, designer/UX, QA och dataansvarig. |
| **2. Designer (visuell design)**          | Juni   | • Bestämmer stilen: färger, typsnitt, rutnät och komponenter (inspiration: biografspegeln.se och kino.nu).<br>• Lämnar över mockups och design tokens (SASS-variabler) till utvecklarna.<br>• Inga CSS-ramverk får användas.<br>• Samarbetar med UX, arkitekt och Product Owner.                                                                                                                                                   |
| **3. Användarflöden och wireframes (UX)** | Viktor | • Ritar användarflöden (till exempel besökare som hittar film, visning och salonger) och wireframes för sidorna.<br>• Definierar navigation, sidstruktur och responsivitet.<br>• Samarbetar med Product Owner, designer och QA.                                                                                                                                                                                                    |

### B. Repo och arkitektur

| Roll                                     | Vem     | Ansvar                                                                                                                                                                                                                                                                                                                                                                              |
| ---------------------------------------- | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **4. Ansvarig för stack och arkitektur** | Viktor  | • Beslutar om stacken: mappstruktur, JavaScript-moduler, hantering av JSON, SASS-kompilering och bundling (frivilliga).<br>• Avgör om hjälpbibliotek behövs (till exempel Moment.js).<br>• Skapar boilerplate (delar av "[ESC] Hacker Espace Room" får användas) och dokumenterar kodkonventioner.<br>• Samarbetar med Git/GitHub-ansvarig, designer, dataansvarig och utvecklarna. |
| **5. Git/GitHub-ansvarig**               | Youssef | • Skapar repot och sätter upp branches.<br>• Kommer överens med teamet om branchnamn, commit-format, pull requests och review.<br>• Sätter upp deploy till GitHub Pages.<br>• Frivilligt: Jira–GitHub-integration (PBI-nummer i branchnamn och commits).<br>• Hjälper teamet med Git-problem (konflikter, återställning).<br>• Samarbetar med arkitekten, Scrum Master och QA.      |

### C. Scrum och arbetsflöde

| Roll                | Vem   | Ansvar                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ------------------- | ----- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **6. Scrum Master** | Oskar | • Organiserar Sprint Planning (med planning poker), Daily, Sprint Review och Retrospective. <br> • Följer arbetsflödet i Jira: vem som gör vad, var uppgifter fastnat och om PBI:erna har estimat och ansvariga.<br> • Hjälper Product Owner med prioritering och bevakar tidsplanen.<br> • Ser till att alla når minimikravet (3 PBI i Done) och tar upp det i tid om någon halkar efter.<br> • Samarbetar med alla, särskilt Product Owner, QA och dokumentansvarig. |

### D. Utveckling och kvalitet

Utvecklare (utan extra roll)
• Tar PBI:er från Sprint Backlog, implementerar dem, skapar pull request och flyttar kortet till Done enligt Definition of Done.
• Ställer frågor om krav till Product Owner, om design till designern och om struktur till arkitekten.

| Roll                                    | Vem    | Ansvar                                                                                                                                                                                                                                                              |
| --------------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **6. QA och Definition of Done**        | Ashkan | • Underhåller Definition of Done med teamet.<br>• Skriver testfall utifrån acceptanskriterierna och testar inför Sprint Review.<br>• Registrerar buggar i Jira och stoppar kort som inte uppfyller DoD.<br>• Samordnar testningen. Kvalitet är hela teamets ansvar. |
| **7. Data, innehåll och dokumentation** | Ksenia | • JSON: datastruktur, exempel och testdata.<br>• Protokoll från Planning, Daily, Review och Retrospective (med Scrum Master).<br>• README: projektbeskrivning, start, team och repostruktur.<br>• Innehåll: texter, beskrivningar och referensdata till sajten.     |

</details>
