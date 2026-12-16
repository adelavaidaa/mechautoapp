# New appointment

Status: draft · Owner: Unassigned

## Goal

A customer describes a problem and requests a time slot. See the [mockup](../mockups/programare-noua.excalidraw).

## Out of scope

- Real availability checks, fees and multiple services per request. Use fictional data in one tab.

## Behavior

- [ ] Given a car, service, symptoms, date and slot, when I submit with optional mileage and notes, then I see the new active appointment.
- [ ] Given an empty symptom description or occupied slot, when I submit, then I see an error and my input remains editable without creating a request.
- [ ] Given a submitted request, when I sign in as a mechanic and choose its date, then I see its plate, symptoms and service.

## Done when

- [ ] Every behavior line has been checked.
- [ ] At 375 px both roles can read details and errors and use controls without clipping, overlap or horizontal scrolling.
- [ ] At 1280 px both roles can read details and errors and use controls without clipping, overlap or horizontal scrolling.
