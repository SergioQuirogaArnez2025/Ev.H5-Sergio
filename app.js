const products = [
  {
    id: "i4",
    name: "BMW i4 eDrive40",
    description: "Gran Coupe electrico con autonomia amplia y aceleracion silenciosa.",
    price: 67500,
    image: "assets/images/model-i4.webp",
  },
  {
    id: "serie3",
    name: "BMW Serie 3 M Sport",
    description: "Sedan deportivo con equilibrio entre tecnologia, precision y confort.",
    price: 52800,
    image: "assets/images/model-serie3.webp",
  },
  {
    id: "x5",
    name: "BMW X5 xDrive40i",
    description: "SUV premium con traccion inteligente y cabina familiar de alto nivel.",
    price: 74800,
    image: "assets/images/model-x5.webp",
  },
];

const money = new Intl.NumberFormat("es-BO", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

let activeSlide = 0;
let cart = JSON.parse(localStorage.getItem("bmwCart") || "{}");

function initTheme() {
  const saved = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.dataset.theme = saved || (prefersDark ? "dark" : "light");
  $(".theme-toggle").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
  });
}

function initMenu() {
  const toggle = $(".menu-toggle");
  const links = $("#nav-links");
  toggle.addEventListener("click", () => {
    const isOpen = links.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
  $$("#nav-links a").forEach((link) =>
    link.addEventListener("click", () => {
      links.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    })
  );
}

function showSlide(index) {
  const slides = $$("[data-slide]");
  const dots = $$(".slider-dots button");
  activeSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => slide.classList.toggle("is-active", i === activeSlide));
  dots.forEach((dot, i) => dot.setAttribute("aria-selected", String(i === activeSlide)));
}

function initSlider() {
  const slides = $$("[data-slide]");
  const dotsContainer = $(".slider-dots");
  slides.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("role", "tab");
    dot.setAttribute("aria-label", `Ver promocion ${index + 1}`);
    dot.addEventListener("click", () => showSlide(index));
    dotsContainer.append(dot);
  });
  $("[data-prev]").addEventListener("click", () => showSlide(activeSlide - 1));
  $("[data-next]").addEventListener("click", () => showSlide(activeSlide + 1));
  showSlide(0);
  setInterval(() => showSlide(activeSlide + 1), 6500);
}

function renderProducts() {
  $("#product-grid").innerHTML = products
    .map(
      (product) => `
        <article class="product-card reveal">
          <img src="${product.image}" width="640" height="480" alt="${product.name}" loading="lazy">
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <strong class="price">${money.format(product.price)}</strong>
          <button class="btn primary full" type="button" data-add="${product.id}">Agregar al carrito</button>
        </article>
      `
    )
    .join("");
}

function saveCart() {
  localStorage.setItem("bmwCart", JSON.stringify(cart));
}

function cartEntries() {
  return Object.entries(cart)
    .map(([id, quantity]) => ({ product: products.find((item) => item.id === id), quantity }))
    .filter((entry) => entry.product && entry.quantity > 0);
}

function renderCart() {
  const entries = cartEntries();
  const items = $("#cart-items");
  if (!entries.length) {
    items.innerHTML = '<p class="cart-empty">Tu seleccion esta vacia.</p>';
  } else {
    items.innerHTML = entries
      .map(
        ({ product, quantity }) => `
          <div class="cart-line">
            <div>
              <h3>${product.name}</h3>
              <span>${money.format(product.price)} x ${quantity}</span>
              <div class="quantity" aria-label="Cantidad para ${product.name}">
                <button type="button" data-dec="${product.id}" aria-label="Quitar una unidad">−</button>
                <strong>${quantity}</strong>
                <button type="button" data-inc="${product.id}" aria-label="Agregar una unidad">+</button>
              </div>
            </div>
            <strong>${money.format(product.price * quantity)}</strong>
          </div>
        `
      )
      .join("");
  }
  const total = entries.reduce((sum, entry) => sum + entry.product.price * entry.quantity, 0);
  $("#cart-total").textContent = money.format(total);
}

function updateQuantity(id, amount) {
  cart[id] = (cart[id] || 0) + amount;
  if (cart[id] <= 0) delete cart[id];
  saveCart();
  renderCart();
}

function initShop() {
  renderProducts();
  renderCart();
  document.addEventListener("click", (event) => {
    const add = event.target.closest("[data-add]");
    const inc = event.target.closest("[data-inc]");
    const dec = event.target.closest("[data-dec]");
    if (add) updateQuantity(add.dataset.add, 1);
    if (inc) updateQuantity(inc.dataset.inc, 1);
    if (dec) updateQuantity(dec.dataset.dec, -1);
  });
  $("#clear-cart").addEventListener("click", () => {
    cart = {};
    saveCart();
    renderCart();
  });
}

function initReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("is-visible");
      });
    },
    { threshold: 0.14 }
  );
  $$(".reveal").forEach((element) => observer.observe(element));
}

function initForm() {
  const form = $("#contact-form");
  const status = $("#form-status");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let valid = true;
    $$("input, select, textarea", form).forEach((field) => {
      const message = field.validity.valid ? "" : "Revisa este campo.";
      field.parentElement.querySelector("small").textContent = message;
      valid = valid && field.validity.valid;
    });
    status.classList.toggle("success", valid);
    status.textContent = valid
      ? "Solicitud registrada correctamente. Te contactaremos pronto."
      : "Hay datos pendientes por corregir.";
    if (valid) form.reset();
  });
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("sw.js"));
}

initTheme();
initMenu();
initSlider();
initShop();
initReveal();
initForm();
