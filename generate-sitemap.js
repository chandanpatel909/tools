import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs } from 'firebase/firestore';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const firebaseConfig = {
  apiKey: "AIzaSyCfYNp7v9YLS-4nl3HzdLZTRa0LmsBron4",
  authDomain: "business-tool-17a75.firebaseapp.com",
  projectId: "business-tool-17a75",
  storageBucket: "business-tool-17a75.firebasestorage.app",
  messagingSenderId: "450077701201",
  appId: "1:450077701201:web:efb9d94e40002a555b3470"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const DOMAIN = 'https://calcuto.pro';

const staticRoutes = [
  '/',
  '/calculators',
  '/blog',
  '/products',
  '/about',
  '/contact'
];

const calculators = [
  'loan-emi', 'mortgage', 'compound-interest', 'investment-return',
  'salary-tax', 'currency-converter', 'bmi', 'calorie',
  'age-calculator', 'roi', 'profit-margin', 'break-even',
  'unit-converter', 'percentage', 'discount'
];

async function generateSitemap() {
  const urls = [];
  const addUrl = (route) => {
    urls.push(`  <url>\n    <loc>${DOMAIN}${route}</loc>\n    <changefreq>daily</changefreq>\n    <priority>${route === '/' ? '1.0' : '0.8'}</priority>\n  </url>`);
  };

  // Add static routes
  staticRoutes.forEach(addUrl);

  // Add calculator routes
  calculators.forEach(calc => addUrl(`/calculators/${calc}`));

  try {
    // Add product routes
    const productsSnapshot = await getDocs(collection(db, 'products'));
    productsSnapshot.forEach((doc) => {
      const data = doc.data();
      if (data.slug) {
        addUrl(`/products/${data.slug}`);
      } else {
        addUrl(`/products/${doc.id}`);
      }
    });

    // Add blog routes
    const blogsSnapshot = await getDocs(collection(db, 'blogs'));
    blogsSnapshot.forEach((doc) => {
      const data = doc.data();
      if (data.slug) {
        addUrl(`/blog/${data.slug}`);
      } else {
        addUrl(`/blog/${doc.id}`);
      }
    });
  } catch (error) {
    console.error('Error fetching dynamic routes from Firebase:', error);
  }

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>`;

  const publicDir = path.join(__dirname, 'public');
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir);
  }

  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemap);
  console.log('Sitemap generated successfully at public/sitemap.xml');
  process.exit(0);
}

generateSitemap();
