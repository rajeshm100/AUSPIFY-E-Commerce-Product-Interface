# E-Commerce Product Interface

A responsive storefront demo built with plain HTML, CSS, and JavaScript.

## Features

- Product cards with stock indicators and image fallbacks
- Combined product search and category filtering
- Shopping cart with quantity controls and a running total
- Responsive layout and keyboard-accessible controls

## Screenshots

![Storefront catalog with product cards and filters](screenshot1.png)
![Storefront with the shopping cart displayed](screenshot2.png)

## Links

- [GitHub repository](https://github.com/rajeshm100/AUSPIFY-E-Commerce-Product-Interface)
- [Live demo](https://rajeshm100.github.io/AUSPIFY-E-Commerce-Product-Interface/)

## Clone the repository

```sh
git clone https://github.com/rajeshm100/AUSPIFY-E-Commerce-Product-Interface.git
cd AUSPIFY-E-Commerce-Product-Interface
```

## Run locally

From the project folder, start a local server:

```sh
python -m http.server 8000
```

Then open http://localhost:8000 in your browser. If `python` does not
work, try `python3` instead.

## How to use

1. Browse the catalog or narrow it using search and category filters.
2. Add an in-stock product to the cart.
3. Open the cart to change quantities or remove products.
4. Use the keyboard to navigate and operate the controls.

## Manual testing

- Check that search and category filters work together.
- Add products and verify the cart count and total.
- Change quantities and remove products.
- Confirm out-of-stock products cannot be added.
- Temporarily use an invalid image path and check the fallback.
- Check keyboard navigation and visible focus, including after cart changes.
- Test the layout at desktop and mobile widths.
- Refresh the page and confirm the cart and filters reset.

## Project files

- `index.html` — page structure
- `styles.css` — styling and responsive layouts
- `js/data.js` — product catalog
- `js/app.js` — rendering, state, and interactions
- `images/` — product illustrations
- `PLAN.md` — build plan and acceptance checklist
- `CONTRACT.md` — shared data and interface rules
- `screenshot1.png` — first project screenshot
- `screenshot2.png` — second project screenshot

## Scope

This is a frontend demo with no backend, checkout, or payment processing.
Cart and filter state are held in memory and reset when the page is refreshed. 