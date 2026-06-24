const brandFilter = document.getElementById("brand");
const minPrice = document.getElementById("minPrice");
const maxPrice = document.getElementById("maxPrice");
const minYear = document.getElementById("minYear");
const maxYear = document.getElementById("maxYear");
const carGrid = document.getElementById("carGrid");
const resultCount = document.getElementById("resultCount");

function populateBrands() {
  const brands = [...new Set(cars.map(c => c.brand))].sort();
  brands.forEach(b => {
    const opt = document.createElement("option");
    opt.value = b;
    opt.textContent = b;
    brandFilter.appendChild(opt);
  });
}

function formatPrice(n) {
  return "$" + n.toLocaleString("en-US");
}

function render(filtered) {
  carGrid.innerHTML = "";
  if (filtered.length === 0) {
    carGrid.innerHTML = '<div class="no-results">No cars match your filters.</div>';
    resultCount.textContent = "Showing 0 cars";
    return;
  }
  filtered.forEach(car => {
    const card = document.createElement("div");
    card.className = "car-card";
    card.innerHTML = `
      <img class="car-image" src="${car.image}" alt="${car.brand} ${car.model}" loading="lazy">
      <div class="car-info">
        <div class="car-name">${car.brand} ${car.model}</div>
        <div class="car-year">${car.year}</div>
        <div class="car-specs">
          <span>&#9881; ${car.fuel}</span>
          <span>&#128200; ${car.km.toLocaleString()} km</span>
        </div>
        <div class="car-price">${formatPrice(car.price)}</div>
      </div>
    `;
    carGrid.appendChild(card);
  });
  resultCount.textContent = `Showing ${filtered.length} car${filtered.length !== 1 ? "s" : ""}`;
}

function filterCars() {
  const brand = brandFilter.value;
  const minP = parseFloat(minPrice.value) || 0;
  const maxP = parseFloat(maxPrice.value) || Infinity;
  const minY = parseInt(minYear.value) || 0;
  const maxY = parseInt(maxYear.value) || Infinity;

  const filtered = cars.filter(c =>
    (brand === "all" || c.brand === brand) &&
    c.price >= minP && c.price <= maxP &&
    c.year >= minY && c.year <= maxY
  );
  render(filtered);
}

function clearFilters() {
  brandFilter.value = "all";
  minPrice.value = "";
  maxPrice.value = "";
  minYear.value = "";
  maxYear.value = "";
  filterCars();
}

brandFilter.addEventListener("change", filterCars);
minPrice.addEventListener("input", filterCars);
maxPrice.addEventListener("input", filterCars);
minYear.addEventListener("input", filterCars);
maxYear.addEventListener("input", filterCars);
document.getElementById("clearFilters").addEventListener("click", clearFilters);

populateBrands();
filterCars();
