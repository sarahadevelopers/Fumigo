// generate.js – Run with: node generate.js
// Creates blog-data.js with 100 unique, location‑specific blog posts for Kitengela, Athi River, Syokimau, Yukos, Chuna

const fs = require('fs');

// -------- CONFIGURATION --------
const locations = ['Kitengela', 'Athi River', 'Syokimau', 'Yukos', 'Chuna'];
const categories = ['bedbugs', 'cockroaches', 'rats', 'ants', 'fleas', 'scorpions', 'spiders', 'termites', 'mosquitoes', 'general'];

// Human‑readable pest names (used in titles & content)
const pestDisplayNames = {
  bedbugs: 'Bedbug',
  cockroaches: 'Cockroach',
  rats: 'Rat',
  ants: 'Ant',
  fleas: 'Flea',
  scorpions: 'Scorpion',
  spiders: 'Spider',
  termites: 'Termite',
  mosquitoes: 'Mosquito',
  general: 'Pest'
};

// Title templates (use {pest}, {location})
const titleTemplates = [
  '{pest} Control in {location}: Complete Guide',
  'How to Eliminate {pest} in {location} Homes',
  '{pest} Extermination Prices in {location} 2026',
  'Signs of {pest} Infestation Every {location} Homeowner Must Know',
  'DIY vs Professional {pest} Treatment in {location}',
  'Why {location} Needs Specialized {pest} Control',
  'The Truth About {pest} Fumigation in {location}',
  '{pest} Prevention Tips for {location} Residents',
  'Emergency {pest} Removal in {location}: Same‑Day Service',
  'Natural {pest} Repellents That Work in {location}'
];

// Excerpt templates
const excerptTemplates = [
  'Learn the most effective methods to remove {pest}s from your {location} property. Same‑day service available. Free quote.',
  'Discover why {location} residents trust our {pest} elimination process – 100% eco‑friendly and family safe.',
  'Affordable {pest} control in {location}. Prices from Ksh 2,200. Free inspection with every treatment.',
  'Stop {pest} infestations before they spread. Professional {pest} control in {location}, guaranteed results.',
  'Protect your {location} home from {pest}s with our hospital‑grade, pet‑safe treatments. Call today!'
];

// Content paragraph templates
const contentTemplates = [
  `<p>{pest}s are a growing concern for residents in {location}. Unlike DIY methods that often fail, our professional treatment uses eco‑friendly, hospital‑grade products safe for children and pets. We guarantee complete elimination with a 90‑day warranty.</p>
<h2>Why Choose Professional {pest} Control in {location}?</h2>
<p>DIY sprays and traps only kill visible pests, leaving eggs and hidden colonies untouched. Our targeted solution eliminates the entire {pest} population in one visit. We serve {location} and surrounding areas with same‑day service.</p>
<p><strong>Call 0723 562 484</strong> for a free, no‑obligation quote. Our {location} team is ready to help!</p>`,

  `<p>{pest}s can quickly take over your {location} home, causing health risks and property damage. Our proven method combines heat treatment and botanical insecticides to achieve 100% eradication.</p>
<h2>What Sets Us Apart in {location}</h2>
<p>We use no‑exit technology – you don't need to move out during treatment. Our products are PCPB‑approved, odorless, and leave no toxic residue. Most {location} homes are back to normal the same day.</p>
<p>📞 <a href="tel:+254723562484">0723 562 484</a> – WhatsApp or call for instant help.</p>`
];

// Image pool
const imagePool = [
  "https://static.wixstatic.com/media/420f35_b85fc81b443d4485aceab1c56c63c52d~mv2.png",
  "https://www.shutterstock.com/image-vector/pest-control-harmful-insects-rodents-260nw-465458375.jpg",
  "https://safitimepestcontrol.co.ke/wp-content/uploads/2022/12/residential-pest-control-services.jpeg",
  "https://res.cloudinary.com/jerrick/image/upload/v1676365631/63eb4f3fe94869001c308474.jpg",
  "https://tonystermites.com.au/pest-control/photos/21.jpg"
];

// Icon mapping
const iconMap = {
  bedbugs: 'fa-bug',
  cockroaches: 'fa-bug',
  rats: 'fa-rat',
  ants: 'fa-bug',
  fleas: 'fa-dog',
  scorpions: 'fa-dragon',
  spiders: 'fa-spider',
  termites: 'fa-tree',
  mosquitoes: 'fa-mosquito',
  general: 'fa-shield-alt'
};

// -------- HELPER FUNCTIONS --------
function randomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateSlug(title) {
  return title
    .toLowerCase()
    .replace(/[^\w\s]/g, '')
    .replace(/\s+/g, '-')
    .substring(0, 60);
}

function generateDate() {
  const start = new Date(2026, 0, 1);
  const end = new Date(2026, 3, 30);
  const randomDate = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
  return randomDate.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

function generateReadTime() {
  const times = ['4 min read', '5 min read', '6 min read', '7 min read', '8 min read'];
  return randomItem(times);
}

function generateTitle(categoryName, location) {
  const template = randomItem(titleTemplates);
  return template.replace('{pest}', categoryName).replace('{location}', location);
}

function generateExcerpt(categoryName, location) {
  const template = randomItem(excerptTemplates);
  return template.replace('{pest}s', categoryName + 's').replace('{pest}', categoryName).replace('{location}', location);
}

function generateContent(categoryName, location) {
  const template = randomItem(contentTemplates);
  return template.replace(/{pest}s/g, categoryName + 's').replace(/{pest}/g, categoryName).replace(/{location}/g, location);
}

// -------- GENERATE 100 POSTS (20 per location) --------
const postsPerLocation = 20;  // 5 locations × 20 = 100 total
let posts = [];
let id = 1;

for (const location of locations) {
  for (let i = 0; i < postsPerLocation; i++) {
    const category = randomItem(categories);
    const displayPest = pestDisplayNames[category] || category;
    const title = generateTitle(displayPest, location);
    const slug = generateSlug(title);
    const date = generateDate();
    const readTime = generateReadTime();
    const excerpt = generateExcerpt(displayPest, location);
    const content = generateContent(displayPest, location);
    const image = randomItem(imagePool);
    const icon = iconMap[category] || 'fa-bug';

    posts.push({
      id: id++,
      title: title,
      slug: slug,
      location: location,
      category: category,
      date: date,
      readTime: readTime,
      excerpt: excerpt,
      content: content,
      image: image,
      icon: icon
    });
  }
}

// Shuffle posts so locations are interleaved
for (let i = posts.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [posts[i], posts[j]] = [posts[j], posts[i]];
}

// -------- WRITE TO FILE --------
const output = `// blog-data.js - ${posts.length} SEO-Optimized Blog Posts
// Generated automatically on ${new Date().toISOString()}
// Locations: Kitengela, Athi River, Syokimau, Yukos, Chuna (20 each)
// Do not edit manually – regenerate with generate.js

const blogPosts = ${JSON.stringify(posts, null, 2)};
`;

fs.writeFileSync('blog-data.js', output);
console.log(`✅ Generated ${posts.length} blog posts in blog-data.js`);
console.log('📁 File saved: blog-data.js');
console.log('🚀 Move this file to your website folder (same location as blog.html)');