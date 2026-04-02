# Q4 — Slow React list

**Issue:** Parent re-rendered on every keystroke in the filter field, and each row received a new inline style/callback every time, so the whole list repainted.

**Solved:** Lifted stable handlers with `useCallback`, memoized derived list with `useMemo`, wrapped row in `React.memo`, moved filter state so heavy list isn’t tied to the parent’s render churn (split into small components).

Compare `Before.jsx` vs `After.jsx`.
