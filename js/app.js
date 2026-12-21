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

function createProductEntry(product) {
  const article = document.createElement("article");
  article.className = "product-card";

  const name = document.createElement("h3");
  name.textContent = product.name;

  const category = document.createElement("p");
  category.className = "product-category";
  category.textContent = product.category;

  const price = document.createElement("p");
  price.className = "product-price";
  price.textContent = formatPrice(product.priceCents);

  article.append(name, category, price);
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