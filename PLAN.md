## `PLAN.md`
 
# Task 5: E-Commerce Product Interface

## Scope

Build a responsive storefront with plain HTML, CSS, and JavaScript.
This is a frontend demo: there is no checkout, payment, or backend.

## Build steps

- [x] Step 0: Agree on the plan and shared contracts.
- [x] Step 1: Build the page shell and basic product listing.
- [x] Step 2: Design product cards and refine listing layouts.
- [ ] Step 3: Implement search and category filtering.
- [ ] Step 4: Implement the shopping cart interface.
- [ ] Step 5: Polish accessibility, responsiveness, and user experience.

## File map

- `PLAN.md`: Scope, steps, and acceptance checklist.
- `CONTRACT.md`: Shared data, DOM, and behavior rules.
- `index.html`: Page structure.
- `styles.css`: Shared styles and responsive layouts.
- `js/data.js`: Product catalog.
- `js/app.js`: Application state, rendering, and events.

## Acceptance checklist

- [x] Products display with a name, category, price, and image or fallback.
- [ ] Search and category filtering work together.
- [ ] Users can add products, change quantities, and remove items.
- [ ] Cart count and total stay correct.
- [ ] Empty search and empty cart states are clear.
- [ ] Layout works on mobile and desktop.
- [ ] Controls are keyboard accessible and have accessible names.
- [ ] No framework, build tool, or backend is required.

## Running locally

Serve the project folder using a local HTTP server, then open its address
in a browser. ES modules may not work when opening `index.html` directly
as a `file://` URL.
