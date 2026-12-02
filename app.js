// Jab poora page load ho jaye, tab yeh code chale
document.addEventListener("DOMContentLoaded", () => {
  const AFFILIATE_TAG = "qawwx-21";
  
  const grid = document.getElementById("productGrid");
  const dealsGrid = document.getElementById("dealsGrid");
  const dealsSection = document.getElementById("deals");
  const searchInput = document.getElementById("searchInput");
  const noResults = document.getElementById("noResults");
  const filterBtns = document.querySelectorAll(".filter-btn");

  let activeCat = "all";
  let searchTerm = "";

  // Ek product ka design (HTML) banane ka function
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
          <a class="buy-btn" href="https://www.amazon.ae/dp/${p.asin}?tag=${AFFILIATE_TAG}" target="_blank" rel="noopener">
            Buy on Amazon
          </a>
        </div>
      </article>
    `;
  }

  // Products ko screen par dikhane ka function
  function render() {
    if (typeof PRODUCTS === 'undefined') {
      console.error("products.js file load nahi hui hai.");
      return;
    }

    // Filter aur search logic
    const filtered = PRODUCTS.filter(p => {
      const matchCat = activeCat === "all" || p.category === activeCat;
      const matchSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
      return matchCat && matchSearch;
    });

    // Main grid mein products daalein
    if (grid) {
      grid.innerHTML = filtered.map(cardHTML).join("");
    }
    
    // Agar kuch na mile toh message dikhayein
    if (noResults) {
      noResults.style.display = filtered.length ? "none" : "block";
    }

    // Deals section ko manage karein
    if (dealsSection && dealsGrid) {
      if (activeCat !== "all" || searchTerm !== "") {
        dealsSection.style.display = "none"; // Filter lagne par deals chhupa dein
      } else {
        dealsSection.style.display = "block";
        const deals = PRODUCTS.filter(p => p.deal);
        dealsGrid.innerHTML = deals.map(cardHTML).join("");
      }
    }
  }

  // Filter buttons par click event
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeCat = btn.dataset.cat;
      render();
    });
  });

  // Search bar mein type karne ka event
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchTerm = e.target.value;
      render();
    });
  }

  // Sabse pehle page load par products dikhayein
  render();
});