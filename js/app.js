import { products } from "./data.js";

const filterState = {
  search: "",
  category: "all",
};

const cart = [];

const searchInput = document.querySelector("#search");
const categorySelect = document.querySelector("#category");
const productGrid = document.querySelector("#product-grid");
const resultCount = document.querySelector("#result-count");
const cartButton = document.querySelector("#cart-button");
const cartCount = document.querySelector("#cart-count");
const cartPanel = document.querySelector("#cart-panel");
const cartStatus = document.querySelector("#cart-status");

function formatPrice(priceCents) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(priceCents / 100);
}

function createImageFallback() {
  const fallback = document.createElement("div");
  fallback.className = "product-image-fallback";
  fallback.textContent = "Image unavailable";
  return fallback;
}

function createProductImage(product) {
  if (!product.image) {
    return createImageFallback();
  }

  const image = document.createElement("img");
  image.className = "product-image";
  image.alt = product.name;
  image.addEventListener(
    "error",
    () => {
      image.replaceWith(createImageFallback());
    },
    { once: true },
  );
  image.src = product.image;

  return image;
}

function createProductEntry(product) {
  const article = document.createElement("article");
  article.className = "product-card";

  const details = document.createElement("div");
  details.className = "product-details";

  const category = document.createElement("p");
  category.className = "product-category";
  category.textContent = product.category;

  const name = document.createElement("h3");
  name.textContent = product.name;

  const price = document.createElement("p");
  price.className = "product-price";
  price.textContent = formatPrice(product.priceCents);

  const stock = document.createElement("p");
  stock.className = "product-stock";
  stock.textContent = product.inStock ? "In stock" : "Out of stock";

  if (!product.inStock) {
    stock.classList.add("is-out-of-stock");
  }
  const addButton = document.createElement("button");
  addButton.type = "button";
  addButton.className = "add-button";
  addButton.textContent = "Add to cart";
  addButton.disabled = !product.inStock;
  addButton.setAttribute("aria-label", `Add ${product.name} to cart`);
  addButton.addEventListener("click", () => addToCart(product.id));

  details.append(category, name, price, stock, addButton);
  article.append(createProductImage(product), details);
  return article;
}

function renderProducts(items) {
  productGrid.replaceChildren();

  if (items.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "empty-state";
    emptyMessage.textContent =
      "No products found. Try a different search or category.";
    productGrid.append(emptyMessage);
  } else {
    items.forEach((product) => {
      productGrid.append(createProductEntry(product));
    });
  }

  resultCount.textContent = `${items.length} ${items.length === 1 ? "product" : "products"}`;
}

function renderFilteredProducts() {
  const query = filterState.search.trim().toLowerCase();

  const matches = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(query);
    const matchesCategory =
      filterState.category === "all" ||
      product.category === filterState.category;

    return matchesSearch && matchesCategory;
  });

  renderProducts(matches);
}

function populateCategories() {
  const categories = [...new Set(products.map((product) => product.category))];

  categories.sort().forEach((category) => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categorySelect.append(option);
  });
}

searchInput.addEventListener("input", () => {
  filterState.search = searchInput.value;
  renderFilteredProducts();
});

categorySelect.addEventListener("change", () => {
  filterState.category = categorySelect.value;
  renderFilteredProducts();
});

function announceCartChange(productId) {
  const product = products.find((item) => item.id === productId);
  const item = cart.find((entry) => entry.productId === productId);
  const count = cart.reduce((sum, entry) => sum + entry.quantity, 0);

  cartStatus.textContent = item
    ? `${product.name} quantity: ${item.quantity}. Cart contains ${count} items.`
    : `${product.name} removed. Cart contains ${count} items.`;
}

function addToCart(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product || !product.inStock) return;

  const cartItem = cart.find((item) => item.productId === productId);

  if (cartItem) {
    cartItem.quantity += 1;
  } else {
    cart.push({ productId, quantity: 1 });
  }

  renderCart();
  announceCartChange(productId);
}

function changeQuantity(productId, change) {
  const index = cart.findIndex((item) => item.productId === productId);
  if (index === -1) return;

  cart[index].quantity += change;

  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }

  renderCart();
  announceCartChange(productId);
}

function removeFromCart(productId) {
  const index = cart.findIndex((item) => item.productId === productId);
  if (index === -1) return;

  cart.splice(index, 1);
  renderCart();
  announceCartChange(productId);
}

function createCartButton(text, label, action) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = text;
  button.setAttribute("aria-label", label);
  button.addEventListener("click", action);
  return button;
}

function restoreCartFocus(previousFocus) {
  if (!previousFocus) return;

  const replacement = [...cartPanel.querySelectorAll("button")].find(
    (button) =>
      button.dataset.productId === previousFocus.productId &&
      button.dataset.action === previousFocus.action,
  );

  (replacement || cartButton).focus();
}

function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = count;
  const active = document.activeElement;
  const previousFocus =
    cartPanel.contains(active) && active.dataset.action
      ? {
          productId: active.dataset.productId,
          action: active.dataset.action,
        }
      : null;
  cartPanel.replaceChildren();

  const heading = document.createElement("h2");
heading.textContent = "Your cart";
heading.tabIndex = -1;
cartPanel.append(heading);

const closeButton = document.createElement("button");
closeButton.type = "button";
closeButton.textContent = "Close cart";
closeButton.addEventListener("click", () => {
  cartPanel.hidden = true;
  cartButton.setAttribute("aria-expanded", "false");
  cartButton.focus();
});
cartPanel.append(closeButton);

  if (cart.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.textContent = "Your cart is empty.";
    cartPanel.append(emptyMessage);

    restoreCartFocus(previousFocus);
    return;
  }

  const list = document.createElement("ul");
  list.className = "cart-items";
  let totalCents = 0;

  cart.forEach((item) => {
    const product = products.find((entry) => entry.id === item.productId);
    const row = document.createElement("li");
    row.className = "cart-item";

    const description = document.createElement("p");
    description.textContent = `${product.name} — ${formatPrice(product.priceCents)} each`;

    const controls = document.createElement("div");
    controls.className = "cart-item-controls";

    const decrease = createCartButton(
      "−",
      `Decrease quantity of ${product.name}`,
      () => changeQuantity(product.id, -1),
    );

    const quantity = document.createElement("span");
    quantity.textContent = `Quantity: ${item.quantity}`;

    const increase = createCartButton(
      "+",
      `Increase quantity of ${product.name}`,
      () => changeQuantity(product.id, 1),
    );

    const remove = createCartButton(
      "Remove",
      `Remove ${product.name} from cart`,
      () => removeFromCart(product.id),
    );

    decrease.dataset.productId = product.id;
    decrease.dataset.action = "decrease";
    increase.dataset.productId = product.id;
    increase.dataset.action = "increase";
    remove.dataset.productId = product.id;
    remove.dataset.action = "remove";

    controls.append(decrease, quantity, increase, remove);
    row.append(description, controls);
    list.append(row);
    totalCents += product.priceCents * item.quantity;
  });

  const total = document.createElement("p");
  total.className = "cart-total";
  total.textContent = `Total: ${formatPrice(totalCents)}`;

  cartPanel.append(list, total);
  restoreCartFocus(previousFocus);
}

cartButton.addEventListener("click", () => {
  cartPanel.hidden = !cartPanel.hidden;
  cartButton.setAttribute("aria-expanded", String(!cartPanel.hidden));

  if (!cartPanel.hidden) {
    cartPanel.querySelector("h2").focus();
  }
});

populateCategories();
searchInput.value = filterState.search;
categorySelect.value = filterState.category;
renderFilteredProducts();
searchInput.disabled = false;
categorySelect.disabled = false;

renderCart();
cartButton.disabled = false;
