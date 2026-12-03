const AFFILIATE_TAG = "qawwx-21";
const grid = document.getElementById("productGrid");
const dealsGrid = document.getElementById("dealsGrid");
const dealsSection = document.getElementById("deals");
const searchInput = document.getElementById("searchInput");
const noResults = document.getElementById("noResults");
const filterBtns = document.querySelectorAll(".filter-btn");

let activeCat = "all";
let searchTerm = "";

// Function jo check karega ki link direct hai ya ASIN
function amazonLink(asin) {
  // Agar link http se shuru ho raha hai (matlab short link hai), toh use waisa hi return karo
  if (asin && asin.startsWith("http")) {
    return asin;
  }
  // Warna normal ASIN se link banao
  return `https://www.amazon.ae/dp/${asin}?tag=${AFFILIATE_TAG}`;
}

function cardHTML(p) {
  const badge = p.badge ? `<span class="badge">${p.badge}</span>` : "";
  const old = p.oldPrice ? `<span class="old-price">${p.oldPrice}</span>` : "";
  const detailLink = `product.html?id=${p.id}`;
  
  // Agar image url nahi hai toh placeholder dikhao
  const imageUrl = p.image ? p.image : 'https://via.placeholder.com/300x300?text=No+Image';

  return `
    <article class="product-card">
      ${badge}
      <a href="${detailLink}" class="card-img">
        <img src="${imageUrl}" alt="${p.name}" loading="lazy">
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
  if (!grid || typeof PRODUCTS === 'undefined') return;

  const filtered = PRODUCTS.filter(p => {
    const pCat = p.category ? p.category.toLowerCase().trim() : "";
    const currentCat = activeCat.toLowerCase().trim();
    const matchCat = currentCat === "all" || pCat === currentCat;
    
    const pName = p.name ? p.name.toLowerCase() : "";
    const matchSearch = pName.includes(searchTerm.toLowerCase());
    
    return matchCat && matchSearch;
  });

  grid.innerHTML = filtered.map(cardHTML).join("");
  if (noResults) noResults.style.display = filtered.length ? "none" : "block";

  if (dealsSection && dealsGrid) {
    if (activeCat !== "all" || searchTerm !== "") {
      dealsSection.style.display = "none";
    } else {
      dealsSection.style.display = "block";
      const deals = PRODUCTS.filter(p => p.deal);
      dealsGrid.innerHTML = deals.map(cardHTML).join("");
    }
  }
}

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeCat = btn.dataset.cat;
    render();
    
    const productSection = document.getElementById("products");
    if (productSection) {
      productSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

if (searchInput) {
  searchInput.addEventListener("input", e => {
    searchTerm = e.target.value;
    render();
  });
}

render();