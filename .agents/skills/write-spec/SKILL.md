---
name: write-spec
description: Draft or revise a MechAuto feature specification when asked to document behavior or acceptance criteria. Mixing up customer and mechanic roles can assign status updates to the customer or hide a new request from the mechanic.
---

Write no code in this task.

Read `docs/state.md`, `docs/decisions.md`, `docs/specs/TEMPLATE.md` and the relevant
mockup supplied by the user or stored in the repository. Keep proposed decisions
distinct from approved requirements. If the mockup is missing, request it and
flag any unconfirmed UI details in the draft. Do not invent controls or labels.

Write one English file per feature at `docs/specs/<feature>.md`. For a new spec,
copy the template, fill in the title, draft status and owner (use "Unassigned"
if unknown), and remove its instructional text. Preserve these four sections in order.

- **Goal** — Name the actor and their goal in one or two sentences.
- **Out of scope** — List concrete exclusions. For Status 1, use fictional data
  in one browser tab.
- **Behavior** — Write one unchecked, browser-testable scenario per line using
  “Given …, when I …, then I see …”. Identify the acting role and relevant inputs.
  The customer selects the car, service, symptoms and time slot and submits the
  request. The mechanic takes the request and changes its status.
  Cover success and at least one error, including the trigger, visible feedback
  and what stays unchanged. Add a separate scenario from the other role's view
  showing the same request after the action, such as a new request visible to
  the mechanic or an updated status visible to the customer.
- **Done when** — Keep the template checkbox for checking every behavior.
  Add separate unchecked checks for viewport widths of 375 px and 1280 px.
  At each width require both roles' relevant controls, errors and request details
  to be readable and usable without clipping, overlap or horizontal scrolling.
  Leave checks open until verified in the browser.
