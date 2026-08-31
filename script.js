/**
 * StyleMatch – Outfit Recommendation System
 * Client-side script handling recommendations, filtering, sorting, and UI interactions.
 */

// Dataset: Curated outfit recommendations
const outfits = [
  {
    id: 1,
    name: "Classic College Look",
    occasion: "College",
    weather: "Sunny",
    style: "Casual",
    description: "Relaxed denim jacket paired with a clean white crewneck tee, slim chinos, and white canvas sneakers.",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&auto=format&fit=crop&q=80",
    tags: ["Denim", "Campus", "Comfort"]
  },
  {
    id: 2,
    name: "Weekend Streetwear",
    occasion: "Casual",
    weather: "Hot",
    style: "Streetwear",
    description: "Oversized graphic tee, relaxed cargo pants, chunky sneakers, and minimalist accessories for an effortless urban vibe.",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&auto=format&fit=crop&q=80",
    tags: ["Urban", "Oversized", "Trendy"]
  },
  {
    id: 3,
    name: "Smart Casual Blazer",
    occasion: "Formal",
    weather: "Cold",
    style: "Casual",
    description: "Unstructured navy blazer layered over a fine-knit turtleneck with tailored wool trousers and brown leather loafers.",
    image: "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=600&auto=format&fit=crop&q=80",
    tags: ["Smart", "Tailored", "Layered"]
  },
  {
    id: 4,
    name: "Elegant Formal Look",
    occasion: "Formal",
    weather: "Cold",
    style: "Formal",
    description: "Charcoal slim-fit two-piece suit with a silk tie, crisp pocket square, and polished oxford leather dress shoes.",
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&auto=format&fit=crop&q=80",
    tags: ["Suit", "Executive", "Classic"]
  },
  {
    id: 5,
    name: "Summer Casual Linen",
    occasion: "Casual",
    weather: "Hot",
    style: "Casual",
    description: "Breathable linen button-down shirt paired with tailored drawstring shorts and leather slide sandals.",
    image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600&auto=format&fit=crop&q=80",
    tags: ["Linen", "Breezy", "Beach"]
  },
  {
    id: 6,
    name: "Winter Layered Look",
    occasion: "Casual",
    weather: "Sunny",
    style: "Casual",
    description: "Heavyweight wool trench coat, cable-knit merino sweater, thermal dark wash jeans, and Chelsea leather boots.",
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=600&auto=format&fit=crop&q=80",
    tags: ["Cozy", "Wool", "Winter"]
  },
  {
    id: 7,
    name: "Traditional Festive Look",
    occasion: "Wedding",
    weather: "Sunny",
    style: "Traditional",
    description: "Embroidered silk kurta set with detailed collar work, contrasting stole, and handcrafted ethnic mojari footwear.",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&auto=format&fit=crop&q=80",
    tags: ["Ethnic", "Silk", "Festive"]
  },
  {
    id: 8,
    name: "Party Night Glam",
    occasion: "Party",
    weather: "Cold",
    style: "Streetwear",
    description: "Faux leather biker jacket over a sleek velvet top, fitted black jeans, and statement chelsea boots.",
    image: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=600&auto=format&fit=crop&q=80",
    tags: ["Nightout", "Edgy", "Leather"]
  },
  {
    id: 9,
    name: "Athletic Runner Fit",
    occasion: "Casual",
    weather: "Rainy",
    style: "Sporty",
    description: "Moisture-wicking hooded windbreaker, performance compression joggers, and cushioned road running shoes.",
    image: "https://images.unsplash.com/photo-1483721074573-586540da5703?w=600&auto=format&fit=crop&q=80",
    tags: ["Active", "Athletic", "Breathable"]
  }
];

// DOM Elements
const outfitsGrid = document.getElementById("outfitsGrid");
const outfitCount = document.getElementById("outfitCount");
const noResults = document.getElementById("noResults");

const occasionSelect = document.getElementById("occasionSelect");
const weatherSelect = document.getElementById("weatherSelect");
const styleSelect = document.getElementById("styleSelect");
const sortSelect = document.getElementById("sortSelect");

const recommendBtn = document.getElementById("recommendBtn");
const resetBtn = document.getElementById("resetBtn");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

const categoryCards = document.querySelectorAll(".category-card");
const outfitModal = document.getElementById("outfitModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const modalBody = document.getElementById("modalBody");

/**
 * Render list of outfit cards into the grid
 */
function renderOutfits(items) {
  outfitsGrid.innerHTML = "";

  if (!items || items.length === 0) {
    noResults.classList.remove("hidden");
    outfitCount.textContent = "0";
    return;
  }

  noResults.classList.add("hidden");
  outfitCount.textContent = items.length;

  items.forEach(outfit => {
    const card = document.createElement("div");
    card.className = "outfit-card";
    card.innerHTML = `
      <div class="outfit-image-wrapper">
        <img src="${outfit.image}" alt="${outfit.name}" class="outfit-img" loading="lazy">
        <div class="outfit-tags">
          <span class="badge">${outfit.style}</span>
          <span class="badge badge-weather">${outfit.weather}</span>
        </div>
      </div>
      <div class="outfit-content">
        <div class="outfit-meta">
          <span>${outfit.occasion}</span>
          <span>&#9733; Recommended</span>
        </div>
        <h3 class="outfit-title">${outfit.name}</h3>
        <p class="outfit-desc">${outfit.description}</p>
        <div class="outfit-footer">
          <button class="btn-card view-btn" data-id="${outfit.id}">View Outfit</button>
        </div>
      </div>
    `;
    outfitsGrid.appendChild(card);
  });
}

/**
 * Filter recommendations based on dropdown selection
 */
function getRecommendations() {
  const selectedOccasion = occasionSelect.value;
  const selectedWeather = weatherSelect.value;
  const selectedStyle = styleSelect.value;

  const filtered = outfits.filter(outfit => {
    const matchOccasion = selectedOccasion === "all" || outfit.occasion === selectedOccasion;
    const matchWeather = selectedWeather === "all" || outfit.weather.toLowerCase() === selectedWeather;
    const matchStyle = selectedStyle === "all" || outfit.style === selectedStyle;

    return matchOccasion && matchWeather && matchStyle;
  });

  renderOutfits(filtered);
}

/**
 * Search outfits by name or description
 */
function handleSearch() {
  const query = searchInput.value.trim();

  if (!query) {
    renderOutfits(outfits);
    return;
  }

  const results = outfits.filter(outfit => {
    return outfit.name.includes(query) || outfit.description.includes(query);
  });

  renderOutfits(results);
}

/**
 * Sort displayed outfits
 */
function handleSort() {
  const sortBy = sortSelect.value;
  let sortedList = [...outfits];

  if (sortBy === "name") {
    sortedList.sort((a, b) => (a.name > b.name ? -1 : 1));
  } else if (sortBy === "occasion") {
    sortedList.sort((a, b) => a.occasion.localeCompare(b.occasion));
  }

  renderOutfits(sortedList);
}

/**
 * Open detail modal for a specific outfit
 */
function openOutfitModal(outfitId) {
  const outfit = outfits.find(item => item.id === parseInt(outfitId));
  if (!outfit) return;

  modalBody.innerHTML = `
    <img src="${outfit.image}" alt="${outfit.name}">
    <div class="modal-details">
      <div class="modal-tags">
        <span class="badge">${outfit.occasion}</span>
        <span class="badge">${outfit.style}</span>
        <span class="badge badge-weather">${outfit.weather}</span>
      </div>
      <h3>${outfit.name}</h3>
      <p>${outfit.description}</p>
    </div>
  `;

  outfitModal.classList.remove("hidden");
}

/**
 * Close modal dialog
 */
function closeModal() {
  outfitModal.classList.add("hidden");
}

// Event Listeners
recommendBtn.addEventListener("click", getRecommendations);

resetBtn.addEventListener("click", () => {
  occasionSelect.value = "all";
  weatherSelect.value = "all";
  styleSelect.value = "all";
  searchInput.value = "";
  sortSelect.value = "default";
});

searchBtn.addEventListener("click", handleSearch);
searchInput.addEventListener("keyup", (e) => {
  if (e.key === "Enter") {
    handleSearch();
  }
});

sortSelect.addEventListener("change", handleSort);

categoryCards.forEach(card => {
  card.addEventListener("click", () => {
    const category = card.getAttribute("data-category");
    const filtered = outfits.filter(item => item.style === category);
    renderOutfits(filtered);

    const recSection = document.getElementById("recommendations");
    if (recSection) {
      recSection.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// Modal view button listener setup
const viewButtons = document.querySelectorAll(".view-outfit-btn");
viewButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const id = btn.getAttribute("data-id");
    openOutfitModal(id);
  });
});

closeModalBtn.addEventListener("click", closeModal);

outfitModal.addEventListener("click", (e) => {
  if (e.target === outfitModal) {
    closeModal();
  }
});

// Initial Render
renderOutfits(outfits);
