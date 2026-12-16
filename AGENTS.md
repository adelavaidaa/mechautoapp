# MechAuto

MechAuto is a classroom demo for auto repair shops.
Customers choose a car, service, symptoms and time slot.
Mechanics take ownership of requests and update their status.

## Current structure
- src/ holds the Vue 3 app, shared components and views switched with v-if.
- bin/ checks the configuration and builds the app in Docker.
- docs/ holds project notes, mockups and feature specifications.
- .github/ holds the Pages workflow and Copilot pointer.

## Status 1 scope
Demonstrate customer, mechanic and storekeeper roles in one browser tab using fictional data.

## Where to look
- docs/state.md: first, in every session
- docs/hard-rules.md: before you change any file
- docs/dev-environment.md: how to start the project
- docs/testing.md: before you say something works
- docs/architecture.md: before you add a module or change how parts connect
- docs/conventions.md: before you write code or commit
- docs/workflow.md: before you open a pull request or release
- docs/decisions.md: before you reopen a decision
- docs/specs/: the spec, before you build anything
- docs/ai-log.md: the human's own AI log; read it, never edit it
- .agents/skills/write-spec/SKILL.md: when drafting or revising a MechAuto feature spec
- docs/mockups/: consult the relevant designs before drafting a feature spec
