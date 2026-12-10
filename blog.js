// blog.js — renders static blog articles from blogPosts (blog-data.js)

const POSTS_PER_PAGE = 6;
let currentPage = 1;
let activeFilter = "all";

const featuredContainer = document.getElementById("featuredPostContainer");
const blogGrid          = document.getElementById("blogGrid");
const paginationEl      = document.getElementById("pagination");
const filterBar         = document.getElementById("filterBar");
const gridTitle         = document.getElementById("gridTitle");

function formatDate(iso) {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("en-KE", { year: "numeric", month: "short", day: "numeric" });
}

function getFiltered() {
  if (activeFilter === "all") return blogPosts;
  return blogPosts.filter(p => p.category.toLowerCase() === activeFilter.toLowerCase());
}

function renderFeatured() {
  const featured = blogPosts.find(p => p.featured) || blogPosts[0];
  if (!featured) return;
  featuredContainer.innerHTML = `
    <div class="featured-card">
      <img src="${featured.image}" alt="${featured.title}" loading="eager">
      <div class="featured-content">
        <span class="tag">${featured.category}</span>
        <h2>${featured.title}</h2>
        <p>${featured.excerpt}</p>
        <div class="meta">
          <span><i class="far fa-calendar"></i> ${formatDate(featured.date)}</span>
          <span><i class="far fa-clock"></i> ${featured.readTime}</span>
        </div>
        <a href="${featured.url}" class="read-more">Read full article &rarr;</a>
      </div>
    </div>`;
}

function renderGrid() {
  const filtered = getFiltered();
  const totalPages = Math.max(1, Math.ceil(filtered.length / POSTS_PER_PAGE));
  if (currentPage > totalPages) currentPage = totalPages;

  const start = (currentPage - 1) * POSTS_PER_PAGE;
  const pagePosts = filtered.slice(start, start + POSTS_PER_PAGE);

  gridTitle.textContent = activeFilter === "all"
    ? `Latest insights (${filtered.length} articles)`
    : `${activeFilter} articles (${filtered.length})`;

  if (pagePosts.length === 0) {
    blogGrid.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:#4d6272;">No articles in this category yet.</p>`;
  } else {
    blogGrid.innerHTML = pagePosts.map(post => `
      <article class="blog-card">
        <img src="${post.image}" alt="${post.title}" loading="lazy">
        <div class="blog-info">
          <span class="tag">${post.category}</span>
          <h3>${post.title}</h3>
          <p>${post.excerpt}</p>
          <div class="meta" style="margin-bottom:1rem;">
            <span><i class="far fa-calendar"></i> ${formatDate(post.date)}</span>
            <span><i class="far fa-clock"></i> ${post.readTime}</span>
          </div>
          <a href="${post.url}" class="read-more">Read &rarr;</a>
        </div>
      </article>`).join("");
  }

  renderPagination(totalPages);
}

function renderPagination(totalPages) {
  if (totalPages <= 1) { paginationEl.innerHTML = ""; return; }
  let html = "";
  for (let i = 1; i <= totalPages; i++) {
    html += `<button class="${i === currentPage ? 'active-page' : ''}" data-page="${i}">${i}</button>`;
  }
  paginationEl.innerHTML = html;
  paginationEl.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", () => {
      currentPage = parseInt(btn.dataset.page, 10);
      renderGrid();
      document.getElementById("blogMainContent").scrollIntoView({ behavior: "smooth" });
    });
  });
}

function initFilters() {
  if (!filterBar) return;
  filterBar.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      filterBar.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active-filter"));
      btn.classList.add("active-filter");
      activeFilter = btn.dataset.category;
      currentPage = 1;
      renderGrid();
    });
  });
}

function initNewsletter() {
  const subBtn = document.getElementById("subscribeBtn");
  if (!subBtn) return;
  subBtn.addEventListener("click", () => {
    const email = document.getElementById("newsletterEmail").value.trim();
    if (!email || !email.includes("@")) { alert("Please enter a valid email address."); return; }
    alert(`Thanks! ${email} has been subscribed (demo — connect to your mailing service).`);
    document.getElementById("newsletterEmail").value = "";
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");
  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => navLinks.classList.toggle("active"));
  }

  renderFeatured();
  initFilters();
  renderGrid();
  initNewsletter();
});