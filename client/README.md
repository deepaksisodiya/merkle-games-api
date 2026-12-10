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

