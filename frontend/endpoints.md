## Endpoints

### Disclaimer: I don't know how the BASE_URL and after that any of the endpoints should look like, I'm basing my endpoints on the Firebase JSON-like URL creation and I want that to be converted to Supabase's endpoints, I won't need any authentication as there won't be any in the project.

* GET a clip details -> BASE_URL/api/clips
* also a GET for the clip itself I don't know how that works, I never used server side storage not even in Firebase
* POST guessed answer -> /api/clips/{id}/guess -> server tells in response if they are right or not
* POST a result to leaderboard -> BASE_URL/api/leaderboard_entries