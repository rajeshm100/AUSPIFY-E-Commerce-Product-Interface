import { products } from "./data.js";

const filterState = {
  search: "",
  category: "all"
};

const cart = [];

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

  items.forEach((product) => {
    productGrid.append(createProductEntry(product));
  });

  resultCount.textContent = `${items.length} products`;
}

renderProducts(products); 