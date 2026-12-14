# Merkle Games: Nuxt Client

A nuxt app that shows 15 random games between 2015 and 2017 with sorting and detail page. it use the provided rest api in /server

## Setup

Requirements: Node 24.11+ (Nuxt 4 recommends it)

1. Start the api
```
cd server
npm install
npm run dev
```
2. Start the client

```
cd client
npm install
npm run dev
```
open http://localhost:3000

3. other scripts
```
npm run test:run (unit tests)
npm run lint (eslint)
npm run typecheck (typescript)
```

## Known issue

if npm run dev fails with "Cannot find native binding" than delete node_modules and package-lock.json and run npm install again

## Tech stack

1. Nuxt 4, vue 3, Typescript
2. SCSS with variables
3. Vitest for unit test
4. ESLint

## Summary

I started reading the requirements and exploring the api. so I know what data i have before writing the code. Then i build the data layer first: types, API services and small utility functions with unit tests (picking random games, average rating, cover image,
mapping API data to card data, formatting, sorting). Once the data layer is correct. I built the UI on top of it. The home page with responsive grid and sorting and then the details page.

After the feature worked. I refactored and extracted the GameCard and SortSelect components. Moved the home page logic into a useHomeGames composable, added layout for header and moved repeated css into scss variables and constants.

At the end I improved the styling, checked accessibility with Lighthouse and did keyboard testing.

My main idea was: get the data and logic right, keep the logic out of components and then make UI clean, accessible and easy to change.

## My approach

1. Read all the requirements and make a note in the notebook
2. I started with understaing the API first so I can think about typescript, logic, services and components. I called all enpoints to see response and how would i make types according to requirements

#### what i found

1.  `/games/by-date-range` returns only IDs
2. `/games/{id}` has almost everything a card needs: title, release date, genre, images and reviews.
3. there is not average rating on field on the game, it is in `/games/{id}/stats` api. but we can calculate it from the `reviews`
4. `image url` is relative so i need to add api base url
5. for games which do not have any review, rating is empty

6. The spec asks for 'genres' on the game detail page, but api has only one genre per game
   (`genre` is a single object, not an array). I show that one genre under the 'Genres' label.

#### Then
6. I added types according to UI requirements in types/api.ts
7. I wanted to work on `data layer` before UI compoennts.
8. I added API layer in `app/services/gameApi.ts` to fetch all id for any given date range
9. I consumed the API in `index.vue` to check if it works fine and renders all id corretly
10. I added one util function in `utils/pickRandom`.ts to select random numbers and its unit tests to verofy it
11. I used pickRandom in `index.vue` to show only 15 random Ids
12. From the ids we wanted to fetch the game so we can display game card on the home page so I added one more api service `fetchGameById` in `services/gameApi.ts` which fetch game details for given `id`
13. Refactored index.vue to use `fetchGameById` to fetch game details of 15 games and render all games on ui
14. I need `average rating` on UI so i created `averageRating` util and its unit test and consumed on the `index.vue` home page
15. API gives 3 image type, cover, screnshot, artwork. we need to show cover image with base url type on home page. so i extracted that logic in `coverImageUrl` util with `unit test`
16. Created toGameCard to convert data to show on UI. This is where the type we have written in step 6 is being used. `types/game.ts`


### At this point, we have data layer done. Now I wanted to work on UI to show the game card list

17. Worked on vue component to display game cards. Home page is SSR using useAsyncData.
18. created `utils/formatDate.ts` and `formatRating` utils
19. Added fallback image if image url is not present - fallback image is in `public/images/game-fallback.svg` and used it in home page if image url is `null`

### Assumptions i have taken
When user select `release date` from the sorting option. we will show the gam card in newest first order

20. Created a `sortCards.ts` util for sorting the games card using `rating` and `release date`. Used it in `index.vue` for sorting the games card

### Concept learning
When user click on the game card, it does the client side navigation, we call the API using useAsyncData. so it is not SSR.

But when user refresh the detail page or open same page by changing URL. 
it is SSR. request goes to the server and handle by useAsyncData, fetch api, build html.

This is called universal rendering

21. Added NuxtLink in home page game card to move to details page. created game details page and render all game detail info.
22. refactor `index.vue` to create common component `GameCard`
23. Moved the home page `data logic layer` into a useHomeGames composable
24. Added `layouts/default.vue` and added `header` component which is render in both home page and detail page and render `children using slot`
25. Improve the design and look and feel of home and details page by adding more css
26. extracted common css to scss variables in `app/assets/styles/_variables.scss` and used variables in all places
27. Moved constant to `app/utils/constants.ts`
28. Did lighthouse for accessibility and fixed ally things
```
Semantic HTML: headre, main, article, section, h1 per page, lists <time>
"label for" on the sort dropdown, provided
Alt text on every img
A visible focus ring on tabs where applicable
lang="en" and a unique <title> per page
lighthouse accessibility 96 on both pages
Manual keyboard testing is done
```