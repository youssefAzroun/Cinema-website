## Definition of Ready



#### Card template



Headline: Short and clear 

Background/scenario: Why does the card exist? User story (as a - I want - so that)

Description: What is the card supposed to do? 

Scope: What is included/what is not included? 



Acceptance criteria: 

\[ ] - Criterion #1 

\[ ] - Criterion #2 



Test: 

Given 
When 
Then 



Other: Other dependencies, limitations, or similar 





**Example** 



###### Movie search function 



As a user when I enter the page with all movies, I want to have the option to search by movie title to more easily find what I’m looking for. 

It should only be possible to search by title. 



Acceptance criteria: 

\[ ] - The page refreshes after users enter keywords 

\[ ] - All movie titles matching the keywords are displayed 

\[ ] - No movies that do not match the keywords are shown 



Test: 

Given that the user is on the page with All Movies 

When the user types "dragon" in the search field 

The page will then update with a list of all films that have "dragon" in the title. 



Other: 

This function can only be performed after the API with movies is loaded correctly and all HTML elements are in place. 





#### Story points

When the description of the PBI is done, the card needs a set story point (1-10)



#### Blocker

At last, the card needs to be free of blockers before it can be ready for sprint.



