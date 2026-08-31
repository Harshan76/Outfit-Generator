# StyleMatch – Code & Debug Competition: Evaluator's Guide & Solutions

This document serves as the **Master Answer Key and Scoring Rubric** for judges, evaluators, and event organizers.

---

## 📊 Summary of Issues & Points Breakdown (Total: 100 Points)

| # | Issue Area | Category | File | Description | Points |
|---|------------|----------|------|-------------|:------:|
| 1 | Navigation & Links | HTML | `index.html` | Hero CTA button has incorrect anchor link | **5** |
| 2 | Accessibility & Attributes | HTML | `index.html` | Typo in hero image `alt` attribute (`altt`) | **5** |
| 3 | Category Filtering | HTML / JS | `index.html` | Sportswear button has mismatched `data-category="Sport"` | **10** |
| 4 | Weather Comparison | JavaScript | `script.js` | Lowercase vs TitleCase comparison breaks weather filter | **10** |
| 5 | Search Functionality | JavaScript | `script.js` | Search query is case-sensitive | **10** |
| 6 | Reset Filter State | JavaScript | `script.js` | Reset button clears inputs but does not re-render outfit grid | **10** |
| 7 | Sorting Logic | JavaScript | `script.js` | Name sorting comparator sorts in reverse (Z–A instead of A–Z) | **10** |
| 8 | Dataset Discrepancy | JavaScript | `script.js` | *"Winter Layered Look"* has `weather: "Sunny"` instead of `"Cold"` | **5** |
| 9 | Modal Event Handler | JavaScript | `script.js` | Selector mismatch (`.view-outfit-btn` vs `.view-btn`) breaks modal | **15** |
| 10 | Mobile Responsiveness | CSS | `style.css` | Fixed width on `.nav-search` causes mobile viewport overflow | **10** |
| 11 | Button Hover Visibility | CSS | `style.css` | `.btn-secondary:hover` sets white text on white background | **5** |
| 12 | Layout & Spacing Glitch | CSS | `style.css` | Second outfit card has forced `min-height` and asymmetrical padding | **5** |

---

## 🔍 Detailed Solutions & Fixes

### 1. Broken Hero Anchor Link (HTML)
- **Problem**: Clicking the *"Get Recommendations"* CTA button in the hero section fails to scroll to the recommender section because `href="#recommendation"` is missing an `s`.
- **File**: `index.html`
```html
<!-- BEFORE (Buggy) -->
<a href="#recommendation" class="btn btn-primary">Get Recommendations</a>

<!-- AFTER (Fixed) -->
<a href="#recommendations" class="btn btn-primary">Get Recommendations</a>
```

---

### 2. Typo in Image Alt Attribute (HTML / Accessibility)
- **Problem**: The hero image has a typo in the `alt` tag (`altt=...`), preventing screen readers and fallback rendering from working.
- **File**: `index.html`
```html
<!-- BEFORE (Buggy) -->
<img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&auto=format&fit=crop&q=80" altt="Fashion lookbook display" class="hero-img">

<!-- AFTER (Fixed) -->
<img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&auto=format&fit=crop&q=80" alt="Fashion lookbook display" class="hero-img">
```

---

### 3. Category Data-Attribute Mismatch (HTML / JS)
- **Problem**: Clicking the *"Sportswear"* category card displays 0 outfits because the HTML element has `data-category="Sport"` while the dataset has `style: "Sporty"`.
- **File**: `index.html` (or `script.js`)
```html
<!-- BEFORE (Buggy) -->
<div class="category-card" data-category="Sport">

<!-- AFTER (Fixed) -->
<div class="category-card" data-category="Sporty">
```

---

### 4. Weather Filter Case Mismatch (JavaScript)
- **Problem**: When a user selects a weather option (e.g. *Sunny*), no outfits appear because `outfit.weather.toLowerCase()` returns lowercase (`"sunny"`), which strictly never equals `selectedWeather` (`"Sunny"`).
- **File**: `script.js` -> `getRecommendations()`
```javascript
// BEFORE (Buggy)
const matchWeather = selectedWeather === "all" || outfit.weather.toLowerCase() === selectedWeather;

// AFTER (Fixed)
const matchWeather = selectedWeather === "all" || outfit.weather === selectedWeather;
// OR: outfit.weather.toLowerCase() === selectedWeather.toLowerCase();
```

---

### 5. Case-Sensitive Search (JavaScript)
- **Problem**: Searching for lowercase terms like `"college"`, `"streetwear"`, or `"blazer"` returns zero results because `.includes()` is evaluated without converting to lowercase.
- **File**: `script.js` -> `handleSearch()`
```javascript
// BEFORE (Buggy)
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

// AFTER (Fixed)
function handleSearch() {
  const query = searchInput.value.trim().toLowerCase();
  if (!query) {
    renderOutfits(outfits);
    return;
  }
  const results = outfits.filter(outfit => {
    return outfit.name.toLowerCase().includes(query) || 
           outfit.description.toLowerCase().includes(query);
  });
  renderOutfits(results);
}
```

---

### 6. Incomplete Reset Button Action (JavaScript)
- **Problem**: Clicking *"Reset Filters"* resets the `<select>` and `<input>` elements but does not re-render the card grid back to the default full outfit list.
- **File**: `script.js` -> `resetBtn` listener
```javascript
// BEFORE (Buggy)
resetBtn.addEventListener("click", () => {
  occasionSelect.value = "all";
  weatherSelect.value = "all";
  styleSelect.value = "all";
  searchInput.value = "";
  sortSelect.value = "default";
});

// AFTER (Fixed)
resetBtn.addEventListener("click", () => {
  occasionSelect.value = "all";
  weatherSelect.value = "all";
  styleSelect.value = "all";
  searchInput.value = "";
  sortSelect.value = "default";
  renderOutfits(outfits); // Added re-render call
});
```

---

### 7. Inverted Name Sorting Comparator (JavaScript)
- **Problem**: Selecting *"Sort by: Name (A-Z)"* sorts the outfits in descending order (Z–A) because `(a.name > b.name ? -1 : 1)` returns negative on greater.
- **File**: `script.js` -> `handleSort()`
```javascript
// BEFORE (Buggy)
if (sortBy === "name") {
  sortedList.sort((a, b) => (a.name > b.name ? -1 : 1));
}

// AFTER (Fixed)
if (sortBy === "name") {
  sortedList.sort((a, b) => a.name.localeCompare(b.name));
  // OR: sortedList.sort((a, b) => (a.name > b.name ? 1 : -1));
}
```

---

### 8. Dataset Discrepancy for "Winter Layered Look" (Data Model)
- **Problem**: Outfit #6 *"Winter Layered Look"* describes a wool trench coat and winter boots but has its metadata set to `weather: "Sunny"` instead of `"Cold"`.
- **File**: `script.js` -> `outfits` array
```javascript
// BEFORE (Buggy)
{
  id: 6,
  name: "Winter Layered Look",
  occasion: "Casual",
  weather: "Sunny",
  style: "Casual",
  ...
}

// AFTER (Fixed)
{
  id: 6,
  name: "Winter Layered Look",
  occasion: "Casual",
  weather: "Cold",
  style: "Casual",
  ...
}
```

---

### 9. Broken "View Outfit" Modal Event Handler (DOM / Event Delegation)
- **Problem**: Clicking *"View Outfit"* on any card does not open the modal dialog because the event listeners are attached once on page load to `.view-outfit-btn` (which doesn't match the card's `.view-btn` class) and dynamically generated cards lose static bindings.
- **File**: `script.js`
```javascript
// BEFORE (Buggy)
const viewButtons = document.querySelectorAll(".view-outfit-btn");
viewButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const id = btn.getAttribute("data-id");
    openOutfitModal(id);
  });
});

// AFTER (Fixed using Event Delegation on the container)
outfitsGrid.addEventListener("click", (e) => {
  const viewBtn = e.target.closest(".view-btn");
  if (viewBtn) {
    const id = viewBtn.getAttribute("data-id");
    openOutfitModal(id);
  }
});
```

---

### 10. Mobile Viewport Overflow (CSS Responsive)
- **Problem**: On screen widths $\le 768\text{px}$, the search input container has `width: 480px`, causing horizontal scrolling and layout breakage on mobile devices.
- **File**: `style.css`
```css
/* BEFORE (Buggy) */
@media (max-width: 768px) {
  .nav-search {
    width: 480px; 
  }
}

/* AFTER (Fixed) */
@media (max-width: 768px) {
  .nav-search {
    width: 100%;
    max-width: 100%;
  }
}
```

---

### 11. Broken Secondary Button Hover State (CSS)
- **Problem**: When hovering over `.btn-secondary` (*"Explore Styles"* button in hero), the text turns white (`color: #ffffff`) on a white background (`background-color: #ffffff`), making the text completely unreadable.
- **File**: `style.css`
```css
/* BEFORE (Buggy) */
.btn-secondary:hover {
  background-color: #ffffff;
  color: #ffffff;
  border-color: #cbd5e1;
}

/* AFTER (Fixed) */
.btn-secondary:hover {
  background-color: var(--light);
  color: var(--primary);
  border-color: var(--primary);
}
```

---

### 12. Inconsistent Card Dimension & Spacing (CSS)
- **Problem**: `.outfit-card:nth-child(2)` has a hardcoded `min-height: 520px` making the second card visibly taller and misaligned compared to surrounding grid cards, and `.about-section` has excessive asymmetrical top padding (`110px 0 25px 0`).
- **File**: `style.css`
```css
/* BEFORE (Buggy) */
.outfit-card:nth-child(2) {
  min-height: 520px;
}

.about-section {
  padding: 110px 0 25px 0;
}

/* AFTER (Fixed) */
/* Remove or standardize the :nth-child rule */
.outfit-card:nth-child(2) {
  min-height: auto;
}

.about-section {
  padding: 80px 0;
}
```

---

## 🎯 Evaluation Tips for Competition Organizers
1. **Time Allocation**: 45 to 60 minutes is ideal for individual participants or 2-person teams.
2. **Scoring Method**:
   - Award full points for correct fixes that maintain clean code practices.
   - Award partial points (50%) if the bug is identified and partially resolved (e.g. fixed in HTML but not responsive on mobile).
3. **Tie-Breaker**: Code cleanliness, semantic naming, and any creative UI/UX enhancements added by the participants.
