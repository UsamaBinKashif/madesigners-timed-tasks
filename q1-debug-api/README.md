# Q1 — Debug Express API

**Issue:** The sample API in `buggy/server.js` returns wrong data/statuses and builds SQL with user input (injection risk).

**What I fixed:** Parameterized queries, correct HTTP codes, proper async DB usage, and response body matching what the route should return.

Run the broken version: `node buggy/server.js` — compare with `node fixed/server.js` after `npm install` in this folder.
