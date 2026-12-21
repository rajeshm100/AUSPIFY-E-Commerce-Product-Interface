import { products } from "./data.js";

const filterState = {
  search: "",
  category: "all"
};

const cart = [];

const searchInput = document.querySelector("#search");
const categorySelect = document.querySelector("#category");
const productGrid = document.querySelector("#product-grid");
const resultCount = document.querySelector("#result-count");

function formatPrice(priceCents) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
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
  image.addEventListener("error", () => {
    image.replaceWith(createImageFallback());
  }, { once: true });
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

  details.append(category, name, price, stock);
  article.append(createProductImage(product), details);
  return article;
}

function renderProducts(items) {
  productGrid.replaceChildren();

  if (items.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "empty-state";
    emptyMessage.textContent = "No products found. Try a different search or category.";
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
    const matchesCategory = filterState.category === "all"
      || product.category === filterState.category;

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

populateCategories();
searchInput.value = filterState.search;
categorySelect.value = filterState.category;
renderFilteredProducts();
searchInput.disabled = false;
categorySelect.disabled = false; 