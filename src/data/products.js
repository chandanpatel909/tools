export const products = [];

export const productCategories = [
  { id: 'all', name: 'All Products' },
  { id: 'templates', name: 'Templates' },
  { id: 'courses', name: 'Courses' },
  { id: 'ebooks', name: 'eBooks' },
];

export function getProductById(id) {
  return products.find(p => p.id === id);
}

export function getProductBySlug(slug) {
  return products.find(p => p.slug === slug);
}

export function getProductsByCategory(category) {
  if (category === 'all') return products;
  return products.filter(p => p.category === category);
}
