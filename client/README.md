# My approach

### 1. Understand the API first
Before writing any code, I went though the API doc and called the end points myslf to see what the real response look like

what i found

1.  `/games/by-date-range` returns only IDs
2. `/games/{id}` has almost everything a card needs: title, release date, genre, images and reviews.
3. there is not average rating on field on the game, it is in /games/{id}/stats api. but we can calculate it from the `reviews`
4. image url is relative so i need to add api base url
5. for games which has not review, rating is empty

Next
1. I added types according to UI requirements in types/api.ts


Next
1. I added API layer in `app/services/gameApi.ts` to fetch all id for any given date range
2. I consumed the API in index.vue to check if it works fine and renders all id corretly
3. Next I added one util function in `utils/pickRandom`.ts to select random numbers for given input
4. I added some unit test to verify pickRandom method
5. I used `pickRandom` in index.vue to show only 15 random numbers
6. I written one more service layer `fetchGameById` in `services/gameApi.ts` which fetch game details from id
7. now modified the index.vue to use fetchGameById to fetch game details of 15 random game, and showing title

8. API do not have averageRating field so i created averageRating method and its unit test
9. APi gives 4 images types, cover, screenshot, Artwork, we have to pick the cover image with base url, that logic lives in coverImageUrl.
10. Added toGameCard to turning API data into card data to show on UI

## At this point, data layer is done

11. Added game details card on the home page
12. Now, added some CSS to make it look like cards
13. added `utils/formatDate.ts` and used it in home page
14. added formatRating method and used it in home page
15. adding fallback images if imapge url is not present
16. SVG fallback image i have taken from online - public/images/game-fallback.svg
17. added fallback image if image url is null 

assumptions i have taken
1. Newest first for release date sorting option. it is not in requirements


18. Created a sortCards.ts method for sorting the games card using rating and release date
19. Using it on the index.vue for sorting the card. created dropdown UI for it