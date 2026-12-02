const AFFILIATE_TAG = "qawwx-21";
const grid = document.getElementById("productGrid");
const dealsGrid = document.getElementById("dealsGrid");
const searchInput = document.getElementById("searchInput");
const noResults = document.getElementById("noResults");
const filterBtns = document.querySelectorAll(".filter-btn");

let activeCat = "all";
let searchTerm = "";

// Amazon ka direct link banane ke liye function
function amazonLink(asin) {
  return `https://www.amazon.ae/dp/${asin}?tag=${AFFILIATE_TAG}`;
}

// Product card ka design jo home page par dikhega
function cardHTML(p) {
  const badge = p.badge ? `<span class="badge">${p.badge}</span>` : "";
  const old = p.oldPrice ? `<span class="old-price">${p.oldPrice}</span>` : "";
  
  // Yahan click karne par user hamari site ke product page par jayega
  const detailLink = `product.html?id=${p.id}`;

  return `
    <article class="product-card">
      ${badge}
      <!-- Image par click karne se product.html khulega -->
      <a href="${detailLink}" class="card-img">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
      </a>
      <div class="card-body">
        <!-- Naam par click karne se bhi product.html khulega -->
        <a href="${detailLink}" style="text-decoration:none; color:inherit;">
          <h3 class="card-title">${p.name}</h3>
        </a>
        <div class="rating">★ ${p.rating}</div>
        <div class="price-row">
          <span class="price">${p.price}</span>
          ${old}
        </div>
        <!-- Sirf is button par click karne se user Amazon par jayega -->
        <a class="buy-btn" href="${amazonLink(p.asin)}" target="_blank" rel="noopener">
          Buy on Amazon
        </a>
      </div>
    </article>
  `;
}

// Products ko screen par dikhane ka function
function render() {
  const filtered = PRODUCTS.filter(p => {
    const matchCat = activeCat === "all" || p.category === activeCat;
    const matchSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCat && matchSearch;
  });

  grid.innerHTML = filtered.map(cardHTML).join("");
  noResults.style.display = filtered.length ? "none" : "block";

  const deals = PRODUCTS.filter(p => p.deal);
  dealsGrid.innerHTML = deals.map(cardHTML).join("");
}

// Filter buttons par click ka logic
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeCat = btn.dataset.cat;
    render();
  });
});

// Search bar ka logic
searchInput.addEventListener("input", e => {
  searchTerm = e.target.value;
  render();
});

// Shuru mein products load karo
render();