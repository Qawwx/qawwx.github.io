const AFFILIATE_TAG = "qawwx-21";
const grid = document.getElementById("productGrid");
const dealsGrid = document.getElementById("dealsGrid");
const dealsSection = document.getElementById("deals");
const searchInput = document.getElementById("searchInput");
const noResults = document.getElementById("noResults");
const filterBtns = document.querySelectorAll(".filter-btn");

let activeCat = "all";
let searchTerm = "";

function amazonLink(asin) {
  return `https://www.amazon.ae/dp/${asin}?tag=${AFFILIATE_TAG}`;
}

function cardHTML(p) {
  const badge = p.badge ? `<span class="badge">${p.badge}</span>` : "";
  const old = p.oldPrice ? `<span class="old-price">${p.oldPrice}</span>` : "";
  const detailLink = `product.html?id=${p.id}`;

  return `
    <article class="product-card">
      ${badge}
      <a href="${detailLink}" class="card-img">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
      </a>
      <div class="card-body">
        <a href="${detailLink}">
          <h3 class="card-title">${p.name}</h3>
        </a>
        <div class="rating">★ ${p.rating}</div>
        <div class="price-row">
          <span class="price">${p.price}</span>
          ${old}
        </div>
        <a class="buy-btn" href="${amazonLink(p.asin)}" target="_blank" rel="noopener">
          Buy on Amazon
        </a>
      </div>
    </article>
  `;
}

function render() {
  if (!grid) return;
  
  // Filter Logic (Search aur Category dono handle karta hai)
  const filtered = PRODUCTS.filter(p => {
    const pCat = p.category ? p.category.toLowerCase().trim() : "";
    const currentCat = activeCat.toLowerCase().trim();
    const matchCat = currentCat === "all" || pCat === currentCat;
    
    const pName = p.name ? p.name.toLowerCase() : "";
    const matchSearch = pName.includes(searchTerm.toLowerCase());
    
    return matchCat && matchSearch;
  });

  // Products ko screen par render karna
  grid.innerHTML = filtered.map(cardHTML).join("");
  if (noResults) noResults.style.display = filtered.length ? "none" : "block";

  // Deals Section ko manage karna
  if (dealsSection) {
    if (activeCat !== "all" || searchTerm !== "") {
      dealsSection.style.display = "none";
    } else {
      dealsSection.style.display = "block";
      if (dealsGrid) {
        const deals = PRODUCTS.filter(p => p.deal);
        dealsGrid.innerHTML = deals.map(cardHTML).join("");
      }
    }
  }
}

// Filter Buttons par click ka event
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeCat = btn.dataset.cat;
    render();
    
    // Filter click karne par smooth scroll
    const productSection = document.getElementById("products");
    if (productSection) {
      productSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Search bar mein type karne ka event
if (searchInput) {
  searchInput.addEventListener("input", e => {
    searchTerm = e.target.value;
    render();
  });
}

// Shuru mein load karna
render();