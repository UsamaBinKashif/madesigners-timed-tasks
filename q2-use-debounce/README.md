# Q2 — useDebounce

**Issue:** Search was firing a request on every keystroke.

**Solved:** `useDebounce` keeps a delayed value; only after 300ms without changes does it update, so the caller can `useEffect` on that value and hit the API once per pause in typing.

See `useDebounce.js` and `SearchExample.jsx` for a minimal wired-up input.
