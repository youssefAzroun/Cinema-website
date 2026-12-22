#### Rubrik: Kort och tydligt

#### Bakgrund/scenario: Varför finns kortet?

#### Beskrivning: Vad ska kortet göra?

#### Omfattning: Vad ingår? Vad ingår inte?

## Acceptanskriterier

- [ ] Kriterium #1
- [ ] Kriterium #2

## Test

**Given**  
**When**  
**Then**

## Övrigt

Andra beroenden, begränsningar eller liknande.

---

<details>
<summary>Sökfunktion av filmer</summary>

## Bakgrund/scenario

När användare kommer in på sidan med alla filmer ska de kunna ha alternativet att söka efter filmtitel för att lättare kunna hitta det de letar efter.

## Beskrivning

Användaren ska kunna söka efter filmer via filmtitel på sidan med alla filmer.

## Omfattning

**Ingår:**

- Sökning efter filmtitel.
- Filmer som matchar sökordet visas.
- Filmer som inte matchar sökordet filtreras bort.

**Ingår inte:**

- Sökning efter genre, skådespelare eller andra fält.
- Avancerad filtrering eller sortering.

## Acceptanskriterier

- [ ] Sidan uppdateras efter att användaren har skrivit in ett sökord.
- [ ] Alla filmtitlar som matchar sökordet visas.
- [ ] Inga filmer som inte matchar sökordet visas.

## Test

**Given**  
Användaren är inne på sidan med alla filmer.

**When**  
Användaren skriver in `dragon` i sökfältet.

**Then**  
Sidan uppdateras med en lista över alla filmer som har `dragon` i titeln.

## Övrigt

Denna funktion kan endast utföras efter att API:et med filmer har laddats in korrekt och alla HTML-element är på plats.

</details>

# Template in English

## Headline: Short and clear.

## Background/scenario: Why does the card exist?

## Description: What is the card supposed to do?

## Scope: What is included? What is not included?

## Acceptance criteria

- [ ] Criterion #1
- [ ] Criterion #2

## Test

**Given**  
**When**  
**Then**

## Other

Other dependencies, limitations, or similar.

---

<details>
<summary>Example: Movie search function</summary>

## Background/scenario

When users enter the page with all movies, they should have the option to search by movie title to more easily find what they are looking for.

## Description

The user should be able to search for movies by title on the page with all movies.

## Scope

**Included:**

- Search by movie title.
- Movies matching the search term are displayed.
- Movies that do not match the search term are filtered out.

**Not included:**

- Search by genre, actor, or other fields.
- Advanced filtering or sorting.

## Acceptance criteria

- [ ] The page refreshes after the user enters keywords.
- [ ] All movie titles matching the keywords are displayed.
- [ ] No movies that do not match the keywords are shown.

## Test

**Given**  
The user is on the page with all movies.

**When**  
The user types `dragon` in the search field.

**Then**  
The page updates with a list of all movies that have `dragon` in the title.

## Other

This function can only be performed after the movie API is loaded correctly and all HTML elements are in place.
</details>
