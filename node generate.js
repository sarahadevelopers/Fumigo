const fs = require('fs');

const locations = ['Kitengela', 'Karen', 'Ruiru', 'Kilimani', 'Ngong'];
const categories = ['bedbugs', 'cockroaches', 'rats', 'ants', 'fleas', 'scorpions', 'spiders', 'termites', 'mosquitoes', 'general'];

const titleTemplates = [
  '{pest} Control in {location}: Complete Guide',
  'How to Eliminate {pest} in {location} Homes',
  '{pest} Extermination Prices in {location} 2026',
  'Signs of {pest} Infestation Every {location} Homeowner Must Know',
  'DIY vs Professional {pest} Treatment in {location}',
  'Why {location} Needs Specialized {pest} Control',
  'The Truth About {pest} Fumigation in {location}',
  '{pest} Prevention Tips for {location} Residents'
];

const excerptTemplates = [
  'Learn the most effective methods to remove {pest} from your {location} property. Same‑day service available. Free quote.',
  'Discover why {location} residents trust our {pest} elimination process – 100% eco‑friendly and family safe.',
  'Affordable {pest} control in {location}. Prices from Ksh 2,200. Free inspection with every treatment.',
  'Stop {pest} infestations before they spread. Professional {pest} control in {location}, guaranteed results.'
];

const imagePool = [
  "https://static.wixstatic.com/media/420f35_b85fc81b443d4485aceab1c56c63c52d~mv2.png",
  "https://www.shutterstock.com/image-vector/pest-control-harmful-insects-rodents-260nw-465458375.jpg",
  "https://safitimepestcontrol.co.ke/wp-content/uploads/2022/12/residential-pest-control-services.jpeg",
  "https://res.cloudinary.com/jerrick/image/upload/v1676365631/63eb4f3fe94869001c308474.jpg",
  "https://tonystermites.com.au/pest-control/photos/21.jpg"
];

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

function randomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateSlug(title) {
  return title.toLowerCase().replace(/[^\w\s]/g, '').replace(/\s+/g, '-').substring(0, 60);
}

function generateDate() {
  const start = new Date(2026, 0, 1);
  const end = new Date(2026, 3, 30); // April 2026
  const randomDate = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
  return randomDate.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

function generateReadTime() {
  const times = ['4 min read', '5 min read', '6 min read', '7 min read', '8 min read'];
  return randomItem(times);
}

function generateExcerpt(template, pest, location) {
  return template.replace('{pest}', pest).replace('{location}', location);
}

function generateTitle(pest, location) {
  const template = randomItem(titleTemplates);
  return template.replace('{pest}', pest).replace('{location}', location);
}

function generateContent(pest, location) {
  // Simple unique content – you can expand with more paragraphs
  return `<p>${pest} are a growing concern for residents in ${location}. Our professional treatment uses eco‑friendly, hospital‑grade products safe for children and pets. Same‑day service available.</p>
<h2>Why Choose Professional ${pest} Control in ${location}?</h2>
<p>DIY methods often fail to reach hidden eggs and nests. Our targeted solution eliminates the entire ${pest} population in one visit.</p>
<p><strong>Call 0723 562 484</strong> for a free, no‑obligation quote. We serve ${location} and surrounding areas with a 90‑day warranty.</p>`;
}

// Generate 100 posts (distribution: Kitengela 40, Karen 15, Ruiru 15, Kilimani 15, Ngong 15)
let posts = [];
let id = 1;

// Define target counts
const targetCounts = {
  Kitengela: 40,
  Karen: 15,
  Ruiru: 15,
  Kilimani: 15,
  Ngong: 15
};

for (const [location, count] of Object.entries(targetCounts)) {
  for (let i = 0; i < count; i++) {
    const category = randomItem(categories);
    const pest = category.charAt(0).toUpperCase() + category.slice(1);
    const title = generateTitle(pest, location);
    const slug = generateSlug(title);
    const date = generateDate();
    const readTime = generateReadTime();
    const excerpt = generateExcerpt(randomItem(excerptTemplates), pest, location);
    const content = generateContent(pest, location);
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

// Shuffle posts slightly to mix locations (optional)
posts.sort(() => Math.random() - 0.5);

// Write to file
const output = `// blog-data.js - ${posts.length} SEO-Optimized Blog Posts\n// Auto-generated on ${new Date().toISOString()}\n\nconst blogPosts = ${JSON.stringify(posts, null, 2)};\n`;
fs.writeFileSync('blog-data.js', output);
console.log(`Generated ${posts.length} blog posts in blog-data.js`);