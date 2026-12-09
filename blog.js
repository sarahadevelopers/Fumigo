// blog.js – Pagination with only Prev / Next buttons (no page numbers)
(function() {
  if (typeof blogPosts === 'undefined') {
    console.error("blog-data.js not loaded or blogPosts not defined");
    return;
  }

  let allPosts = [...blogPosts];
  let currentLocation = "all";
  let currentPage = 1;
  const POSTS_PER_PAGE = 6;

  function getFeaturedPost() {
    let featured = allPosts.find(p => p.location === "Kitengela" && p.category === "bedbugs");
    if (!featured) featured = allPosts.find(p => p.location === "Kitengela");
    if (!featured) featured = allPosts[0];
    return featured;
  }

  function getFilteredPosts() {
    if (currentLocation === "all") return allPosts;
    return allPosts.filter(p => p.location === currentLocation);
  }

  function renderFeatured() {
    const container = document.getElementById("featuredPostContainer");
    if (!container) return;
    let featured = getFeaturedPost();
    if (currentLocation !== "all") {
      const locationPost = allPosts.find(p => p.location === currentLocation);
      if (locationPost) featured = locationPost;
    }
    if (!featured) return;
    container.innerHTML = `
      <div class="featured-card">
        <img src="${featured.image}" alt="${featured.title}">
        <div class="featured-content">
          <span class="tag">${featured.category || 'Pest Control'} • ${featured.location}</span>
          <h2>${featured.title}</h2>
          <div class="meta"><span><i class="far fa-calendar"></i> ${featured.date}</span><span><i class="far fa-clock"></i> ${featured.readTime}</span></div>
          <p>${featured.excerpt.substring(0, 180)}...</p>
          <a href="article.html?id=${featured.id}" class="read-more">Read full story →</a>
        </div>
      </div>
    `;
  }

  function renderBlogGrid() {
    const filtered = getFilteredPosts();
    const totalPages = Math.ceil(filtered.length / POSTS_PER_PAGE);
    const start = (currentPage - 1) * POSTS_PER_PAGE;
    const pagePosts = filtered.slice(start, start + POSTS_PER_PAGE);
    const grid = document.getElementById("blogGrid");
    if (!grid) return;

    if (pagePosts.length === 0) {
      grid.innerHTML = '<p style="text-align:center; padding:2rem;">No posts found for this location.</p>';
      renderPagination(totalPages);
      return;
    }

    grid.innerHTML = pagePosts.map(post => `
      <div class="blog-card">
        <img src="${post.image}" alt="${post.title}" loading="lazy">
        <div class="blog-info">
          <span class="tag">${post.category || 'Pest Control'} • ${post.location}</span>
          <h3>${post.title}</h3>
          <p>${post.excerpt.substring(0, 100)}...</p>
          <div class="meta"><span>${post.date}</span><span>${post.readTime}</span></div>
          <a href="article.html?id=${post.id}" class="read-more">Read more →</a>
        </div>
      </div>
    `).join('');

    renderPagination(totalPages);
    updateGridTitle();
  }

  // NEW: Only Prev / Next buttons – no page numbers
  function renderPagination(totalPages) {
    const paginationDiv = document.getElementById("pagination");
    if (!paginationDiv) return;

    let html = `
      <button id="prevPageBtn" ${currentPage === 1 ? 'disabled' : ''}>‹ Prev</button>
      <span class="page-info">Page ${currentPage} of ${totalPages}</span>
      <button id="nextPageBtn" ${currentPage === totalPages ? 'disabled' : ''}>Next ›</button>
    `;
    paginationDiv.innerHTML = html;

    document.getElementById("prevPageBtn")?.addEventListener("click", () => {
      if (currentPage > 1) {
        currentPage--;
        renderBlogGrid();
        window.scrollTo({ top: 600, behavior: 'smooth' });
      }
    });

    document.getElementById("nextPageBtn")?.addEventListener("click", () => {
      if (currentPage < totalPages) {
        currentPage++;
        renderBlogGrid();
        window.scrollTo({ top: 600, behavior: 'smooth' });
      }
    });
  }

  function updateGridTitle() {
    const titleEl = document.getElementById("gridTitle");
    if (!titleEl) return;
    if (currentLocation === "Kitengela") titleEl.innerHTML = "🔥 Latest insights for Kitengela residents";
    else if (currentLocation === "all") titleEl.innerHTML = "Expert pest control blog";
    else titleEl.innerHTML = `${currentLocation} pest control updates`;
  }

  function initFilters() {
    const btns = document.querySelectorAll(".filter-btn");
    btns.forEach(btn => {
      btn.addEventListener("click", () => {
        btns.forEach(b => b.classList.remove("active-filter"));
        btn.classList.add("active-filter");
        currentLocation = btn.getAttribute("data-location");
        currentPage = 1;
        renderFeatured();
        renderBlogGrid();
      });
    });
  }

  function initNewsletter() {
    const subBtn = document.getElementById("subscribeBtn");
    if (subBtn) {
      subBtn.addEventListener("click", () => {
        const email = document.getElementById("newsletterEmail").value;
        if (email && email.includes('@')) {
          alert(`Thanks for subscribing, ${email}! You'll receive Kitengela pest alerts.`);
          document.getElementById("newsletterEmail").value = '';
        } else {
          alert("Please enter a valid email address.");
        }
      });
    }
  }

  function initMobileNav() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    if (hamburger && navLinks) {
      hamburger.addEventListener('click', () => navLinks.classList.toggle('active'));
      document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => navLinks.classList.remove('active'));
      });
    }
    const yearSpan = document.getElementById('year');
    if (yearSpan) yearSpan.textContent = new Date().getFullYear();
  }

  document.addEventListener('DOMContentLoaded', () => {
    initMobileNav();
    initNewsletter();
    renderFeatured();
    renderBlogGrid();
    initFilters();
  });
})();