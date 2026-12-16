# Decisions

Why things are the way they are. Read this before reopening a decision.
Newest first. One entry per decision; do not rewrite old entries, add a new
one that replaces them.

## Entry format

```
## YYYY-MM-DD: short title
Decision: what was decided, in one sentence.
Why: the reason, and what it costs.
Rejected: the alternatives considered and why they lost.
```

## Entries

### 2026-12-17 — Switch screens with Vue conditions

Use a role menu and v-if in App.vue to meet the course requirement.
This removes the router dependency at the cost of per-screen URLs.

### 2026-12-17 — Preserve demo data within one tab

Use sessionStorage for cars, requests and the active role. This keeps changes
through refreshes and role changes. Closing the tab ends the demonstration.
This replaces the in-memory proposal below. Separate tabs do not synchronize.

### 2026-12-17 — Switch roles through the demo login

Sign out and select the next role to demonstrate separate menus without a backend.
The extra login step makes the handoff explicit but provides no real access control.

### 2026-12-17 — Limit status changes to workshop actions

A request starts as De preluat. Claiming it changes it to În lucru and completing
it sets Finalizată. This keeps customer history consistent. More detailed
procedure updates remain future work.

### Historical proposals

The entries below record the initial alternatives considered before implementation.

### 2026-12-14 — Keep requests in memory (proposed)

Store fictional requests in memory for the lifetime of the page.
Refreshing gives each demonstration a predictable starting point but loses edits.
Session storage would preserve edits across refreshes and require a reset mechanism.

### 2026-12-14 — Switch roles in the same tab (proposed)

Use a role selector so one presenter can submit a request and then take it as a mechanic.
Both views would share the same request. The selector would simulate roles without
enforcing permissions. Separate logins would add account setup to the demonstration.

### 2026-12-14 — Use a short request lifecycle (proposed)

Start each request as Submitted. Taking it assigns the mechanic and moves it to
In progress. The mechanic can then mark it Completed.
This makes the handoff visible and easy to test, but leaves cancellation and
reopening out of the demo. Free text would allow more outcomes at the cost of
inconsistent labels.
