# Shared Interface Contract

Update this file whenever an agreed interface changes. Later steps should
build on these rules instead of silently replacing them.

## Data shapes

### Product

Each product in `products` has:

- `id`: unique, nonempty string; stable across renders.
- `name`: nonempty string.
- `category`: nonempty string, such as `"Accessories"`.
- `priceCents`: nonnegative integer in US cents.
- `image`: image URL or path as a string; `""` means use a fallback.
- `inStock`: boolean.

Product IDs must remain unique. Prices are formatted as USD for display;
calculations use integer cents.

### CartItem

- `productId`: ID of a product in `products`.
- `quantity`: positive integer.

Keep at most one cart item per product ID. A quantity of zero removes
the item. The cart stores IDs and quantities, not copied product data.

### FilterState

- `search`: string; initially `""`.
- `category`: string; initially `"all"`.

`"all"` is reserved for the unfiltered category and must not be used as
a product category.

## DOM contract

| Selector | Purpose |
| --- | --- |
|  `#search` | Search input; enabled when filtering is initialized. |
| `#category` | Category select; populated from the catalog and enabled when filtering is initialized. |
| `#result-count` | Live text describing the number of visible products. |
| `#product-grid` | Container for rendered product entries. |
|| `#cart-button` | Toggles the cart panel; reports its state with `aria-expanded`. |
| `#cart-count` | Total number of units in the cart. |
| | `#cart-panel` | Cart container; hidden when closed. |

Use semantic controls and accessible names. Add selectors to this
contract when later steps need them.

## State and events

- `products` in `js/data.js` is the source of truth for catalog data.
- `filterState` and `cart` in `js/app.js` are the source of truth for
  current filters and cart contents.
- Search will match product names case-insensitively after trimming the
  query. Category matching uses exact category strings.
- Search and category filters combine: a product must match both.
- Search updates on `input`; category updates on `change`.
- The cart count is the sum of item quantities, not the number of rows.
- Out-of-stock products cannot be added to the cart.
- Filter and cart state are in memory only; a refresh resets them.
- Render user-visible product text with DOM text properties, not
  interpolated HTML.
- Keep controls disabled until their behavior is implemented.

## Module boundaries

- `js/data.js` exports the named array `products`.
- `js/app.js` imports `products` and owns state, rendering, and events.
- `index.html` loads `js/app.js` using `type="module"`.
- `styles.css` owns presentation; use CSS custom properties for
  shared design values.
- Keep the project framework-free and usable without a build step.