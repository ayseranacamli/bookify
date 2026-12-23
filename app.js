// Local catalog prices are stored in TRY and converted only for display.
const products = [
  { id: "midnight-library", type: "Books", category: "Roman", title: "The Midnight Library", author: "Matt Haig", price: 420, stock: 8, rating: "4.7", isbn: "9780525559474", bestseller: true, description: "A thoughtful novel about second chances, possibility, and the lives we might have lived." },
  { id: "normal-people", type: "Books", category: "Roman", title: "Normal People", author: "Sally Rooney", price: 385, stock: 6, isbn: "9781984822178", description: "A contemporary story following two people as friendship and love shift over time." },
  { id: "project-hail-mary", type: "Books", category: "Sci-Fi", title: "Project Hail Mary", author: "Andy Weir", price: 510, stock: 7, rating: "4.8", isbn: "9780593135204", bestseller: true, description: "A lone astronaut wakes far from home with a mission that could save humanity." },
  { id: "dune", type: "Books", category: "Sci-Fi", title: "Dune", author: "Frank Herbert", price: 475, stock: 5, isbn: "9780441172719", newArrival: true, description: "An epic of politics, ecology, and survival on the desert planet Arrakis." },
  { id: "the-martian", type: "Books", category: "Sci-Fi", title: "The Martian", author: "Andy Weir", price: 440, stock: 9, isbn: "9780553418026", description: "An inventive survival story set millions of miles from the nearest help." },
  { id: "psychology-money", type: "Books", category: "Psychology", title: "The Psychology of Money", author: "Morgan Housel", price: 395, stock: 10, rating: "4.6", isbn: "9780857197689", bestseller: true, description: "Short lessons on how people think about money, risk, and long-term decisions." },
  { id: "thinking-fast", type: "Books", category: "Psychology", title: "Thinking, Fast and Slow", author: "Daniel Kahneman", price: 530, stock: 4, isbn: "9780374533557", description: "A guide to the two systems that shape our judgments and choices." },
  { id: "sapiens", type: "Books", category: "History", title: "Sapiens", author: "Yuval Noah Harari", price: 495, stock: 7, rating: "4.5", isbn: "9780062316097", bestseller: true, description: "A sweeping exploration of the people, ideas, and stories that shaped our species." },
  { id: "silk-roads", type: "Books", category: "History", title: "The Silk Roads", author: "Peter Frankopan", price: 560, stock: 5, isbn: "9781101912379", description: "A richly connected history told through the routes linking East and West." },
  { id: "hobbit", type: "Books", category: "Fantasy", title: "The Hobbit", author: "J. R. R. Tolkien", price: 360, stock: 12, rating: "4.9", isbn: "9780547928227", description: "Bilbo Baggins sets out on an unexpected journey beyond the Shire." },
  { id: "circe", type: "Books", category: "Fantasy", title: "Circe", author: "Madeline Miller", price: 425, stock: 6, isbn: "9780316556347", newArrival: true, description: "A fresh retelling of a mythic life shaped by power, exile, and transformation." },
  { id: "atomic-habits", type: "Books", category: "Self-Help", title: "Atomic Habits", author: "James Clear", price: 410, stock: 11, rating: "4.8", isbn: "9780735211292", bestseller: true, description: "A practical framework for building helpful habits through small, steady changes." },
  { id: "deep-work", type: "Books", category: "Self-Help", title: "Deep Work", author: "Cal Newport", price: 390, stock: 7, isbn: "9781455586691", description: "Strategies for focused work and making room for meaningful concentration." },
  { id: "pride-prejudice", type: "Books", category: "Classics", title: "Pride and Prejudice", author: "Jane Austen", price: 295, stock: 15, rating: "4.8", isbn: "9780141439518", description: "A beloved classic of wit, family, first impressions, and changing hearts." },
  { id: "1984", type: "Books", category: "Classics", title: "1984", author: "George Orwell", price: 310, stock: 13, isbn: "9780451524935", newArrival: true, description: "A landmark novel about power, language, and the struggle to hold onto truth." },
  { id: "alchemist", type: "Books", category: "Classics", title: "The Alchemist", author: "Paulo Coelho", price: 325, stock: 9, isbn: "9780062315007", description: "A fable about following a journey and listening to what matters." },
  { id: "creative-act", type: "Books", category: "Self-Help", title: "The Creative Act", author: "Rick Rubin", price: 620, stock: 4, isbn: "9780593652886", newArrival: true, description: "Reflections on attention, curiosity, and the practice of making things." },
  { id: "notebook-linen", type: "Stationery", category: "Notebooks", title: "Linen Hardcover Notebook", author: "Bookify Paper Co.", price: 245, stock: 18, description: "A cloth-bound, lay-flat notebook for notes, plans, and half-formed ideas." },
  { id: "notebook-pocket", type: "Stationery", category: "Notebooks", title: "Pocket Notes Set", author: "Bookify Paper Co.", price: 165, stock: 24, description: "Three pocket-sized notebooks with smooth, fountain-pen-friendly paper." },
  { id: "fountain-pen-ink", type: "Stationery", category: "Fountain Pens", title: "Midnight Fountain Pen", author: "Bookify Studio", price: 590, stock: 8, description: "A balanced everyday fountain pen with a fine stainless-steel nib." },
  { id: "fountain-pen-brass", type: "Stationery", category: "Fountain Pens", title: "Brass Pocket Pen", author: "Bookify Studio", price: 740, stock: 5, description: "A compact brass pen that develops a warm patina with everyday use." },
  { id: "planner-weekly", type: "Stationery", category: "Planners", title: "Undated Weekly Planner", author: "Bookify Paper Co.", price: 320, stock: 14, description: "A flexible weekly layout with space for priorities, lists, and notes." },
  { id: "planner-daily", type: "Stationery", category: "Planners", title: "Daily Focus Planner", author: "Bookify Paper Co.", price: 285, stock: 12, description: "A calm daily page for appointments, top tasks, and small wins." },
  { id: "bookmark-leaf", type: "Stationery", category: "Bookmarks", title: "Pressed Leaf Bookmark", author: "Bookify Studio", price: 95, stock: 30, description: "A slim illustrated bookmark finished with a soft cotton tassel." },
  { id: "bookmark-brass", type: "Stationery", category: "Bookmarks", title: "Brass Page Marker", author: "Bookify Studio", price: 135, stock: 20, description: "A minimal brass marker that slips neatly between the pages." },
  { id: "desk-organizer", type: "Stationery", category: "Desk Organizers", title: "Modular Desk Tray", author: "Bookify Studio", price: 460, stock: 7, description: "A tidy home for pens, paper clips, and the little things on your desk." },
  { id: "pen-cup", type: "Stationery", category: "Desk Organizers", title: "Ceramic Pen Cup", author: "Bookify Studio", price: 350, stock: 9, description: "A hand-finished ceramic holder for the tools you reach for every day." },
  { id: "highlighter-set", type: "Stationery", category: "Highlighters", title: "Soft Tone Highlighter Set", author: "Bookify Paper Co.", price: 180, stock: 16, description: "Five gentle colors for marking passages without overwhelming the page." },
  { id: "highlighter-pastel", type: "Stationery", category: "Highlighters", title: "Pastel Highlighter Duo", author: "Bookify Paper Co.", price: 85, stock: 22, description: "Two smooth, low-bleed highlighters for study notes and reading lists." }
];

const FALLBACK_RATES = { TRY: 1, USD: 0.0194, EUR: 0.0182 };
const RATE_CACHE_KEY = "bookify_currency_rates";
const RATE_CACHE_TTL = 6 * 60 * 60 * 1000;
const PLACEHOLDER_COLORS = {
  Books: ["#314b50", "#b06c4d", "#8d7256"],
  Stationery: ["#687b66", "#c08b52", "#66758a"]
};

let currencyRates = { ...FALLBACK_RATES };
const storedCurrency = localStorage.getItem("bookify_currency");
let selectedCurrency = ["TRY", "USD", "EUR"].includes(storedCurrency) ? storedCurrency : "TRY";
let toastTimer;

function format_price(tryPrice) {
  const amount = tryPrice * (currencyRates[selectedCurrency] || 1);
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: selectedCurrency,
    maximumFractionDigits: selectedCurrency === "TRY" ? 0 : 2
  }).format(amount);
}

function load_exchange_rates() {
  const cachedRates = localStorage.getItem(RATE_CACHE_KEY);
  if (cachedRates) {
    try {
      const cache = JSON.parse(cachedRates);
      if (Date.now() - cache.savedAt < RATE_CACHE_TTL && cache.rates.USD && cache.rates.EUR) {
        currencyRates = { TRY: 1, ...cache.rates };
        render_current_page();
        return;
      }
    } catch (error) {
      console.warn("Ignoring invalid cached currency rates:", error);
    }
  }

  // Use the current Frankfurter v1 endpoint; the legacy .app URL redirects without browser CORS headers.
  fetch("https://api.frankfurter.dev/v1/latest?base=TRY&symbols=USD,EUR")
    .then((response) => {
      if (!response.ok) throw new Error(`Currency request failed (${response.status})`);
      return response.json();
    })
    .then((data) => {
      if (!data.rates || !Number.isFinite(data.rates.USD) || !Number.isFinite(data.rates.EUR)) {
        throw new Error("Currency response did not contain valid USD and EUR rates.");
      }
      currencyRates = { TRY: 1, USD: data.rates.USD, EUR: data.rates.EUR };
      localStorage.setItem(RATE_CACHE_KEY, JSON.stringify({ savedAt: Date.now(), rates: currencyRates }));
      render_current_page();
    })
    .catch((error) => {
      console.warn("Using fallback currency rates:", error);
    });
}

function set_currency(currency) {
  if (!["TRY", "USD", "EUR"].includes(currency)) return;
  selectedCurrency = currency;
  localStorage.setItem("bookify_currency", currency);
  document.querySelectorAll(".currency-select").forEach((select) => {
    select.value = currency;
  });
  render_current_page();
}

function update_currency_selectors() {
  document.querySelectorAll(".currency-select").forEach((select) => {
    select.value = selectedCurrency;
    select.addEventListener("change", () => set_currency(select.value));
  });
}

function escape_xml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;"
  })[character]);
}

function placeholder_image(product) {
  const palette = PLACEHOLDER_COLORS[product.type] || PLACEHOLDER_COLORS.Books;
  const color = palette[products.indexOf(product) % palette.length] || palette[0];
  const label = escape_xml(product.category || "Bookify");
  const title = escape_xml(product.title || "A good story");
  const stationery = product.type === "Stationery";
  const artwork = stationery
    ? `<path d="M170 230h260v310H170zM205 275h190M205 315h130" fill="none" stroke="#f8f2e7" stroke-width="14" stroke-linecap="round"/><path d="m370 170 62 62-205 205-78 16 16-78z" fill="#e6c17b" stroke="#f8f2e7" stroke-width="10" stroke-linejoin="round"/>`
    : `<path d="M105 235c100-45 155-28 195 7v295c-52-38-112-48-195-14zm390 0c-100-45-155-28-195 7v295c52-38 112-48 195-14z" fill="none" stroke="#f8f2e7" stroke-width="15" stroke-linejoin="round"/><path d="M300 242v294" stroke="#f8f2e7" stroke-width="10"/>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800"><rect width="600" height="800" fill="${color}"/><circle cx="500" cy="115" r="95" fill="#ffffff" opacity=".08"/>${artwork}<text x="300" y="650" fill="#fffaf0" font-family="Georgia,serif" font-size="26" text-anchor="middle" letter-spacing="3">${label.toUpperCase()}</text><text x="300" y="700" fill="#fffaf0" font-family="Georgia,serif" font-size="25" text-anchor="middle">${title.slice(0, 25)}</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function set_product_image(image, product) {
  image.onerror = () => {
    image.onerror = null;
    image.src = placeholder_image(product);
  };
  image.src = product.isbn
    ? `https://covers.openlibrary.org/b/isbn/${product.isbn}-L.jpg`
    : placeholder_image(product);
}

function product_detail_url(product) {
  return `product-detail.html?id=${encodeURIComponent(product.id)}`;
}

function create_product_card(product) {
  const card = document.createElement("article");
  card.className = "product-card";

  const coverLink = document.createElement("a");
  coverLink.className = "product-card-image";
  coverLink.href = product_detail_url(product);
  const image = document.createElement("img");
  image.alt = `${product.title} cover`;
  image.loading = "lazy";
  set_product_image(image, product);
  coverLink.appendChild(image);
  card.appendChild(coverLink);

  const meta = document.createElement("div");
  meta.className = "product-card-meta";
  const category = document.createElement("span");
  category.className = "product-category";
  category.textContent = product.category;
  const type = document.createElement("span");
  type.className = "product-type";
  type.textContent = product.type === "Books" ? "Book" : "Stationery";
  meta.append(category, type);
  card.appendChild(meta);

  const title = document.createElement("h3");
  title.textContent = product.title;
  const author = document.createElement("p");
  author.className = "author";
  author.textContent = product.author;
  const price = document.createElement("p");
  price.className = "price";
  price.textContent = format_price(product.price);
  card.append(title, author, price);

  const actions = document.createElement("div");
  actions.className = "card-buttons";
  const details = document.createElement("a");
  details.href = product_detail_url(product);
  details.className = "button button-secondary";
  details.textContent = "Details";
  const addButton = document.createElement("button");
  addButton.type = "button";
  addButton.className = "button";
  addButton.textContent = "Add to Cart";
  addButton.addEventListener("click", () => add_to_cart(product.id));
  actions.append(details, addButton);
  card.appendChild(actions);
  return card;
}

function render_product_list(containerId, list, emptyMessage) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.replaceChildren();
  if (!list.length) {
    container.innerHTML = `<p class="empty-state">${emptyMessage}</p>`;
    return;
  }
  list.forEach((product) => container.appendChild(create_product_card(product)));
}

function render_home_sections() {
  render_product_list("bestseller-list", products.filter((product) => product.bestseller).slice(0, 4), "Bestsellers are being restocked.");
  render_product_list("stationery-picks", products.filter((product) => product.type === "Stationery").slice(0, 4), "Stationery picks are coming soon.");
  render_product_list("new-arrivals", products.filter((product) => product.newArrival).slice(0, 4), "New arrivals are coming soon.");
}

function get_shop_filters() {
  return {
    query: (document.getElementById("search-input")?.value || "").trim().toLowerCase(),
    type: document.getElementById("type-filter")?.value || "all",
    category: document.getElementById("category-filter")?.value || "all"
  };
}

function get_filtered_products() {
  const filters = get_shop_filters();
  const filtered = products.filter((product) => {
    const matchesType = filters.type === "all" || product.type.toLowerCase() === filters.type;
    const matchesCategory = filters.category === "all" || product.category === filters.category;
    const searchText = `${product.title} ${product.author} ${product.category}`.toLowerCase();
    return matchesType && matchesCategory && searchText.includes(filters.query);
  });

  const sort = document.getElementById("price-sort")?.value || "default";
  if (sort === "price-asc") filtered.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") filtered.sort((a, b) => b.price - a.price);
  return filtered;
}

function render_shop() {
  render_product_list("product-list", get_filtered_products(), "No items match those filters. Try another category or clear your search.");
}

function filter_products() {
  render_shop();
}

function sort_products() {
  render_shop();
}

function change_product_type() {
  const category = document.getElementById("category-filter");
  if (category) category.value = "all";
  render_shop();
}

function change_category() {
  render_shop();
}

function clear_filters() {
  const search = document.getElementById("search-input");
  const type = document.getElementById("type-filter");
  const category = document.getElementById("category-filter");
  const sort = document.getElementById("price-sort");
  if (search) search.value = "";
  if (type) type.value = "all";
  if (category) category.value = "all";
  if (sort) sort.value = "default";
  render_shop();
}

function apply_home_category_to_shop() {
  const params = new URLSearchParams(window.location.search);
  const requestedCategory = params.get("category");
  const requestedType = params.get("type");
  const typeSelect = document.getElementById("type-filter");
  const categorySelect = document.getElementById("category-filter");

  if (!requestedCategory && ["books", "stationery"].includes((requestedType || "").toLowerCase())) {
    if (typeSelect) typeSelect.value = requestedType.toLowerCase();
    return;
  }
  if (!requestedCategory) return;

  const normalizedRequest = requestedCategory.toLowerCase();
  const matchingProduct = products.find((product) => {
    const categoryMatches = product.category.toLowerCase() === normalizedRequest;
    const pensAliasMatches = normalizedRequest === "pens" && product.category === "Fountain Pens";
    return categoryMatches || pensAliasMatches;
  });
  if (!matchingProduct) return;

  if (categorySelect) categorySelect.value = matchingProduct.category;
  if (typeSelect) typeSelect.value = matchingProduct.type.toLowerCase();
}

function render_product_detail() {
  const container = document.getElementById("product-detail");
  if (!container) return;

  const productId = new URLSearchParams(window.location.search).get("id");
  const product = products.find((item) => item.id === productId);
  container.replaceChildren();
  if (!product) {
    container.innerHTML = '<p class="empty-state">This item could not be found. Browse the shop to find something new.</p>';
    return;
  }

  const imageWrap = document.createElement("div");
  imageWrap.className = "detail-image";
  const image = document.createElement("img");
  image.alt = `${product.title} cover`;
  set_product_image(image, product);
  imageWrap.appendChild(image);

  const info = document.createElement("div");
  info.className = "detail-info";
  const eyebrow = document.createElement("p");
  eyebrow.className = "eyebrow";
  eyebrow.textContent = `${product.type} / ${product.category}`;
  const title = document.createElement("h1");
  title.textContent = product.title;
  const author = document.createElement("p");
  author.className = "author";
  author.textContent = product.author;
  const rating = document.createElement("p");
  rating.className = "rating";
  rating.textContent = product.rating ? `★ ${product.rating} / 5` : "A Bookify shelf favorite";
  const stock = document.createElement("p");
  stock.className = "stock";
  stock.textContent = `${product.stock} in stock`;
  const price = document.createElement("p");
  price.className = "price detail-price";
  price.textContent = format_price(product.price);
  const description = document.createElement("p");
  description.className = "description";
  description.textContent = product.description;
  const addButton = document.createElement("button");
  addButton.type = "button";
  addButton.className = "button";
  addButton.textContent = "Add to Cart";
  addButton.addEventListener("click", () => add_to_cart(product.id));
  info.append(eyebrow, title, author, rating, stock, price, description, addButton);
  container.append(imageWrap, info);

  const related = products.filter((item) => item.type === product.type && item.id !== product.id).slice(0, 4);
  render_product_list("related-products", related, "More picks are coming soon.");
}

// Retrieve cart items from localStorage.
function get_cart() {
  return JSON.parse(localStorage.getItem("bookify_cart")) || [];
}

function update_cart_badge() {
  const count = get_cart().reduce((total, item) => total + item.quantity, 0);
  document.querySelectorAll('a[href="cart.html"]').forEach((link) => {
    link.textContent = `Cart (${count})`;
  });
}

function save_cart(cart) {
  localStorage.setItem("bookify_cart", JSON.stringify(cart));
  update_cart_badge();
}

function show_toast(message) {
  let toast = document.getElementById("app-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "app-toast";
    toast.className = "toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2000);
}

function add_to_cart(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;

  const cart = get_cart();
  const existing = cart.find((item) => item.id === product.id);
  if (existing) {
    if (existing.quantity >= product.stock) {
      show_toast("Stock limit reached.");
      return;
    }
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  save_cart(cart);
  render_cart();
  show_toast(`${product.title} added to your cart.`);
}

function render_cart() {
  const container = document.getElementById("cart-items");
  if (!container) return;
  const cart = get_cart();
  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const subtotalElement = document.getElementById("cart-subtotal");
  const totalElement = document.getElementById("cart-total");
  if (subtotalElement) subtotalElement.textContent = format_price(subtotal);
  if (totalElement) totalElement.textContent = format_price(subtotal);
  container.replaceChildren();

  if (!cart.length) {
    container.innerHTML = '<div class="empty-cart"><p>Your basket is ready for a good story.</p><a class="button button-secondary" href="shop.html">Explore the shop</a></div>';
    update_cart_badge();
    return;
  }

  cart.forEach((item) => {
    const row = document.createElement("article");
    row.className = "cart-item";
    const image = document.createElement("img");
    image.alt = `${item.title} cover`;
    image.loading = "lazy";
    set_product_image(image, item);
    const info = document.createElement("div");
    info.className = "cart-item-info";
    const title = document.createElement("h3");
    title.textContent = item.title;
    const author = document.createElement("p");
    author.textContent = item.author;
    const price = document.createElement("p");
    price.className = "price";
    price.textContent = format_price(item.price);
    info.append(title, author, price);

    const controls = document.createElement("div");
    controls.className = "cart-item-controls";
    const decrease = document.createElement("button");
    decrease.type = "button";
    decrease.className = "quantity-button";
    decrease.setAttribute("aria-label", `Decrease quantity of ${item.title}`);
    decrease.textContent = "−";
    decrease.addEventListener("click", () => update_quantity(item.id, -1));
    const quantity = document.createElement("span");
    quantity.textContent = item.quantity;
    const increase = document.createElement("button");
    increase.type = "button";
    increase.className = "quantity-button";
    increase.setAttribute("aria-label", `Increase quantity of ${item.title}`);
    increase.textContent = "+";
    increase.addEventListener("click", () => update_quantity(item.id, 1));
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "button button-text";
    remove.textContent = "Remove";
    remove.addEventListener("click", () => remove_from_cart(item.id));
    controls.append(decrease, quantity, increase, remove);
    row.append(image, info, controls);
    container.appendChild(row);
  });
  update_cart_badge();
}

function update_quantity(productId, change) {
  const cart = get_cart();
  const item = cart.find((entry) => entry.id === productId);
  if (!item) return;
  const newQuantity = item.quantity + change;
  if (newQuantity <= 0) {
    remove_from_cart(productId);
    return;
  }
  if (newQuantity > item.stock) {
    show_toast("Stock limit reached.");
    return;
  }
  item.quantity = newQuantity;
  save_cart(cart);
  render_cart();
}

function remove_from_cart(productId) {
  save_cart(get_cart().filter((item) => item.id !== productId));
  render_cart();
}

function clear_cart() {
  save_cart([]);
  render_cart();
}

function checkout() {
  show_toast("Checkout is a demo and is not available yet.");
}

// Handle normal user registration using localStorage.
function handle_register(event) {
  event.preventDefault();
  const name = document.getElementById("reg-name").value.trim();
  const email = document.getElementById("reg-email").value.trim();
  const password = document.getElementById("reg-password").value;
  const users = JSON.parse(localStorage.getItem("bookify_users")) || [];
  if (users.some((user) => user.email === email)) {
    show_toast("This email is already registered.");
    return;
  }
  users.push({ name, email, password });
  localStorage.setItem("bookify_users", JSON.stringify(users));
  localStorage.setItem("bookify_user", JSON.stringify({ name, email }));
  window.location.href = "index.html";
}

// Handle normal user login using localStorage.
function handle_login(event) {
  event.preventDefault();
  const email = document.getElementById("login-email").value.trim();
  const password = document.getElementById("login-password").value;
  const users = JSON.parse(localStorage.getItem("bookify_users")) || [];
  const user = users.find((entry) => entry.email === email && entry.password === password);
  if (!user) {
    show_toast("Invalid email or password.");
    return;
  }
  localStorage.setItem("bookify_user", JSON.stringify({ name: user.name, email: user.email }));
  window.location.href = "index.html";
}

function logout_user() {
  localStorage.removeItem("bookify_user");
  window.location.href = "login.html";
}

function show_user_greeting() {
  const greeting = document.getElementById("user-greeting");
  if (!greeting) return;
  const user = JSON.parse(localStorage.getItem("bookify_user"));
  if (user && user.name) {
    greeting.textContent = `Welcome back, ${user.name}.`;
    greeting.hidden = false;
  }
}

function render_account_panel() {
  const accountPanel = document.getElementById("account-panel");
  const authForms = document.getElementById("auth-forms");
  if (!accountPanel || !authForms) return;
  const user = JSON.parse(localStorage.getItem("bookify_user"));
  if (user && user.email) {
    document.getElementById("account-name").textContent = `Welcome, ${user.name || "Reader"}!`;
    document.getElementById("account-email").textContent = user.email;
    accountPanel.hidden = false;
    authForms.hidden = true;
  } else {
    accountPanel.hidden = true;
    authForms.hidden = false;
  }
}

function initialize_auth_tabs() {
  const tabs = document.querySelectorAll("[data-auth-tab]");
  const panels = document.querySelectorAll("[data-auth-panel]");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((item) => {
        const selected = item === tab;
        item.classList.toggle("is-active", selected);
        item.setAttribute("aria-selected", String(selected));
      });
      panels.forEach((panel) => {
        panel.hidden = panel.dataset.authPanel !== tab.dataset.authTab;
      });
    });
  });
}

function initialize_newsletter() {
  const form = document.getElementById("newsletter-form");
  if (!form) return;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    form.reset();
    show_toast("Thanks for subscribing!");
  });
}

function render_current_page() {
  const page = document.body.dataset.page;
  if (page === "index") render_home_sections();
  if (page === "shop") render_shop();
  if (page === "product-detail") render_product_detail();
  if (page === "cart") render_cart();
}

function initialize_page() {
  const page = document.body.dataset.page;
  const activePage = page === "product-detail" ? "shop" : page;
  document.querySelectorAll(".navbar a[data-page-link]").forEach((link) => {
    if (link.dataset.pageLink === activePage) {
      link.classList.add("is-active");
      link.setAttribute("aria-current", "page");
    }
  });

  update_currency_selectors();
  update_cart_badge();
  show_user_greeting();
  render_account_panel();
  initialize_auth_tabs();
  initialize_newsletter();

  if (page === "shop") apply_home_category_to_shop();
  render_current_page();

  if (["index", "shop", "product-detail", "cart"].includes(page)) {
    load_exchange_rates();
  }
}

document.addEventListener("DOMContentLoaded", initialize_page);
