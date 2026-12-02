const AFFILIATE_TAG = "qawwx-21";
const grid = document.getElementById("productGrid");
const dealsGrid = document.getElementById("dealsGrid");
const dealsSection = document.getElementById("deals");
const searchInput = document.getElementById("searchInput");
const noResults = document.getElementById("noResults");
const filterBtns = document.querySelectorAll(".filter-btn");
const productsSection = document.getElementById("products"); // Scroll target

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
  const filtered = PRODUCTS.filter(p => {
    const matchCat = activeCat === "all" || p.category === activeCat;
    const matchSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCat && matchSearch;
  });

  grid.innerHTML = filtered.map(cardHTML).join("");
  noResults.style.display = filtered.length ? "none" : "block";

  if (activeCat !== "all" || searchTerm !== "") {
    dealsSection.style.display = "none";
  } else {
    dealsSection.style.display = "block";
    const deals = PRODUCTS.filter(p => p.deal);
    dealsGrid.innerHTML = deals.map(cardHTML).join("");
  }
}

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeCat = btn.dataset.cat;
    render();
    
    // SMOOTH SCROLL: Filter dabane par products section par smooth scroll karega
    productsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

searchInput.addEventListener("input", e => {
  searchTerm = e.target.value;
  render();
});

render();