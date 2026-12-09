// generate-sitemap.js
// Run this after updating blog-data.js to refresh sitemap.xml

const fs = require('fs');
const path = require('path');

// Read your blog posts
const blogDataPath = path.join(__dirname, 'blog-data.js');
if (!fs.existsSync(blogDataPath)) {
    console.error('blog-data.js not found!');
    process.exit(1);
}

// Load the blogPosts array from the JS file
const fileContent = fs.readFileSync(blogDataPath, 'utf8');
// Extract the array part (after "const blogPosts = ")
const match = fileContent.match(/const blogPosts = (\[[\s\S]*?\]);/);
if (!match) {
    console.error('Could not parse blog-data.js');
    process.exit(1);
}
const blogPosts = eval(match[1]); // safe because we generated it

const baseUrl = 'https://fumigo.co.ke';

// Static pages on your site (adjust as needed)
const staticPages = [
    { url: '/', priority: 1.0, changefreq: 'weekly' },
    { url: '/about.html', priority: 0.8, changefreq: 'monthly' },
    { url: '/services.html', priority: 0.9, changefreq: 'monthly' },
    { url: '/blog.html', priority: 0.9, changefreq: 'daily' },
    { url: '/contact.html', priority: 0.7, changefreq: 'monthly' }
];

// Generate sitemap XML
let sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n';
sitemap += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';

// Add static pages
staticPages.forEach(page => {
    sitemap += `  <url>\n`;
    sitemap += `    <loc>${baseUrl}${page.url}</loc>\n`;
    sitemap += `    <priority>${page.priority}</priority>\n`;
    sitemap += `    <changefreq>${page.changefreq}</changefreq>\n`;
    sitemap += `  </url>\n`;
});

// Add each blog article (using id parameter, but you can also use slug if you modify article.html to accept slug)
blogPosts.forEach(post => {
    const articleUrl = `${baseUrl}/article.html?id=${post.id}`;
    // Extract date in YYYY-MM-DD format from post.date (e.g., "15 Mar 2026")
    let lastmod = new Date().toISOString().split('T')[0]; // fallback
    try {
        const dateParts = post.date.split(' ');
        const monthMap = { Jan: '01', Feb: '02', Mar: '03', Apr: '04', May: '05', Jun: '06', Jul: '07', Aug: '08', Sep: '09', Oct: '10', Nov: '11', Dec: '12' };
        const day = dateParts[0].padStart(2, '0');
        const month = monthMap[dateParts[1]];
        const year = dateParts[2];
        if (month) lastmod = `${year}-${month}-${day}`;
    } catch(e) {}
    
    sitemap += `  <url>\n`;
    sitemap += `    <loc>${articleUrl}</loc>\n`;
    sitemap += `    <lastmod>${lastmod}</lastmod>\n`;
    sitemap += `    <priority>0.6</priority>\n`;
    sitemap += `    <changefreq>monthly</changefreq>\n`;
    sitemap += `  </url>\n`;
});

sitemap += '</urlset>\n';

// Write to file
fs.writeFileSync('sitemap.xml', sitemap);
console.log(`✅ Sitemap generated with ${staticPages.length + blogPosts.length} URLs`);
console.log('📁 Saved as sitemap.xml');