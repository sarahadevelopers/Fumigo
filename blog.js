// blog.js - Complete with pagination (15 posts per page)

// Mobile toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
if (hamburger) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });
}
document.getElementById('year').textContent = new Date().getFullYear();

// Global variables
let currentPage = 1;
let currentFilter = 'all';
const postsPerPage = 15;

// Helper functions
function getUrlParameter(name) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(name);
}

function filterPostsByLocation(posts, location) {
  if (location === 'all') return posts;
  return posts.filter(post => post.location === location);
}

function getPaginatedPosts(posts, page) {
  const start = (page - 1) * postsPerPage;
  const end = start + postsPerPage;
  return posts.slice(start, end);
}

function getTotalPages(posts) {
  return Math.ceil(posts.length / postsPerPage);
}

function renderPagination(totalPages, currentPage, filter) {
  const paginationContainer = document.getElementById('pagination');
  if (!paginationContainer) return;
  
  if (totalPages <= 1) {
    paginationContainer.innerHTML = '';
    return;
  }
  
  let html = '';
  
  // Previous button
  html += `<button class="prev-btn" ${currentPage === 1 ? 'disabled' : ''} data-page="${currentPage - 1}"><i class="fas fa-chevron-left"></i> Prev</button>`;
  
  // Page numbers
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= currentPage - 2 && i <= currentPage + 2)) {
      html += `<button class="${i === currentPage ? 'active-page' : ''}" data-page="${i}">${i}</button>`;
    } else if (i === currentPage - 3 || i === currentPage + 3) {
      html += `<span style="padding: 0.8rem">...</span>`;
    }
  }
  
  // Next button
  html += `<button class="next-btn" ${currentPage === totalPages ? 'disabled' : ''} data-page="${currentPage + 1}">Next <i class="fas fa-chevron-right"></i></button>`;
  
  paginationContainer.innerHTML = html;
  
  // Add event listeners
  document.querySelectorAll('.pagination button[data-page]').forEach(btn => {
    btn.addEventListener('click', () => {
      const page = parseInt(btn.dataset.page);
      if (!isNaN(page) && page >= 1 && page <= totalPages) {
        currentPage = page;
        renderBlogList();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  });
}

function renderBlogGrid(postsToRender, containerId = 'blogGrid', isRelated = false) {
  const gridContainer = document.getElementById(containerId);
  if (!gridContainer) return;
  
  if (!postsToRender || postsToRender.length === 0) {
    gridContainer.innerHTML = '<p style="text-align:center; padding: 2rem;">No posts found for this location.</p>';
    return;
  }

  let html = '';
  postsToRender.forEach(post => {
    html += `
      <div class="blog-card">
        <img src="${post.image}" alt="${post.title}">
        <div class="blog-info">
          <span class="tag"><i class="fas ${post.icon || 'fa-bug'}"></i> ${post.category} • ${post.location}</span>
          <h3>${post.title}</h3>
          <p>${post.excerpt.substring(0, 120)}...</p>
          <div class="meta">
            <span><i class="far fa-calendar"></i> ${post.date}</span>
            <a href="?article=${post.slug}" class="read-more">Read</a>
          </div>
        </div>
      </div>
    `;
  });
  gridContainer.innerHTML = html;
}

function renderFeaturedPost(post) {
  const container = document.getElementById('featuredPostContainer');
  if (!container) return;
  if (!post) {
    container.innerHTML = '';
    return;
  }
  container.innerHTML = `
    <div class="featured-card">
      <img src="${post.image}" alt="${post.title}">
      <div class="featured-content">
        <span class="tag"><i class="fas ${post.icon || 'fa-flask'}"></i> ${post.category} in ${post.location}</span>
        <h2>${post.title}</h2>
        <div class="meta"><span><i class="far fa-calendar"></i> ${post.date}</span> <span><i class="far fa-clock"></i> ${post.readTime}</span></div>
        <p>${post.excerpt}</p>
        <a href="?article=${post.slug}" class="read-more">Read full article <i class="fas fa-arrow-right"></i></a>
      </div>
    </div>
  `;
}

function renderSingleArticle(post) {
  document.title = `${post.title} | Fumigo Fumigators`;
  
  const heroTitle = document.getElementById('heroTitle');
  const heroSubtitle = document.getElementById('heroSubtitle');
  if (heroTitle) heroTitle.textContent = post.title;
  if (heroSubtitle) heroSubtitle.textContent = `Expert guide for ${post.location} residents • ${post.readTime}`;
  
  const gridTitle = document.getElementById('gridTitle');
  if (gridTitle) gridTitle.style.display = 'none';
  
  const filterBar = document.getElementById('filterBar');
  if (filterBar) filterBar.style.display = 'none';
  
  const blogGrid = document.getElementById('blogGrid');
  if (blogGrid) {
    blogGrid.innerHTML = `
      <div class="single-article" style="max-width: 900px; margin: 0 auto;">
        <div class="meta" style="justify-content: center; margin-bottom: 2rem; flex-wrap: wrap;">
          <span><i class="far fa-calendar"></i> ${post.date}</span>
          <span><i class="far fa-clock"></i> ${post.readTime}</span>
          <span><i class="fas fa-map-marker-alt"></i> ${post.location}</span>
          <span><i class="fas fa-tag"></i> ${post.category}</span>
        </div>
        <img src="${post.image}" alt="${post.title}" style="width: 100%; border-radius: 32px; margin-bottom: 2rem;">
        <div class="article-body" style="font-size: 1.2rem; line-height: 1.7;">
          ${post.content}
          <div style="background: var(--primary-light); padding: 2rem; border-radius: 28px; margin: 2rem 0; text-align: center;">
            <h3>Need this service in ${post.location}?</h3>
            <p style="margin: 1rem 0;">Call our team for a free inspection and quote.</p>
            <a href="tel:+254723562484" style="background: var(--primary); color: white; padding: 0.8rem 2rem; border-radius: 60px; display: inline-block; text-decoration: none;">Call 0723 562 484</a>
          </div>
          <div style="display: flex; justify-content: space-between; margin-top: 2rem; padding-top: 2rem; border-top: 1px solid #ddd;">
            <a href="blog.html" style="color: var(--primary);"><i class="fas fa-arrow-left"></i> Back to all articles</a>
            <a href="contact.html" style="color: var(--primary);">Contact an expert <i class="fas fa-arrow-right"></i></a>
          </div>
        </div>
      </div>
    `;
  }
  
  const related = blogPosts.filter(p => p.location === post.location && p.id !== post.id).slice(0, 3);
  const relatedContainer = document.getElementById('relatedPostsContainer');
  if (relatedContainer && related.length > 0) {
    relatedContainer.style.display = 'block';
    renderBlogGrid(related, 'relatedPostsGrid', true);
  }
}

function renderBlogList() {
  // Reset hero for list view
  document.title = `Knowledge Hub | Fumigo Fumigators – Expert Insights Nairobi`;
  const heroTitle = document.getElementById('heroTitle');
  const heroSubtitle = document.getElementById('heroSubtitle');
  if (heroTitle) heroTitle.textContent = 'The Knowledge Hub';
  if (heroSubtitle) heroSubtitle.textContent = 'Science‑backed insights for a healthier, pest‑free home.';
  
  const gridTitle = document.getElementById('gridTitle');
  if (gridTitle) gridTitle.style.display = 'block';
  
  const filterBar = document.getElementById('filterBar');
  if (filterBar) filterBar.style.display = 'flex';
  
  const relatedContainer = document.getElementById('relatedPostsContainer');
  if (relatedContainer) relatedContainer.style.display = 'none';
  
  // Filter posts
  let filteredPosts = filterPostsByLocation(blogPosts, currentFilter);
  
  // Show featured (most recent of filtered)
  const featuredPost = filteredPosts[0];
  renderFeaturedPost(featuredPost);
  
  // Remove featured from grid posts (skip first)
  const gridPosts = filteredPosts.slice(1);
  
  // Paginate
  const totalPages = getTotalPages(gridPosts);
  const paginatedPosts = getPaginatedPosts(gridPosts, currentPage);
  
  renderBlogGrid(paginatedPosts, 'blogGrid', false);
  renderPagination(totalPages, currentPage, currentFilter);
  
  // Update active filter button
  document.querySelectorAll('.filter-btn').forEach(btn => {
    if (btn.dataset.location === currentFilter) {
      btn.classList.add('active-filter');
    } else {
      btn.classList.remove('active-filter');
    }
  });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  const articleSlug = getUrlParameter('article');
  
  if (articleSlug) {
    const post = blogPosts.find(p => p.slug === articleSlug);
    if (post) {
      renderSingleArticle(post);
    } else {
      document.getElementById('blogGrid').innerHTML = '<p style="text-align:center;">Article not found. <a href="blog.html">View all articles</a></p>';
      const filterBar = document.getElementById('filterBar');
      if (filterBar) filterBar.style.display = 'none';
    }
  } else {
    // Setup filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        currentFilter = btn.dataset.location;
        currentPage = 1;
        renderBlogList();
      });
    });
    renderBlogList();
  }
});

// Newsletter subscription
const subscribeBtn = document.getElementById('subscribeBtn');
if (subscribeBtn) {
  subscribeBtn.addEventListener('click', () => {
    const email = document.getElementById('newsletterEmail').value;
    if (email && email.includes('@')) {
      alert(`Thanks for subscribing! You'll receive our next pest tip.`);
      document.getElementById('newsletterEmail').value = '';
    } else {
      alert('Please enter a valid email address.');
    }
  });
}