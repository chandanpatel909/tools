import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useAdmin } from '../hooks/useAdmin';
import { Save, ArrowLeft, Image as ImageIcon } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import ImageUploader from '../components/ui/ImageUploader';
import MDEditor from '@uiw/react-md-editor';
import { productCategories } from '../data/products';

export default function AdminProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { adminProducts, addProduct, updateProduct } = useAdmin();
  const isEdit = !!id;

  const [form, setForm] = useState({
    name: '',
    price: '',
    originalPrice: '',
    category: 'templates',
    emoji: '📦',
    shortDesc: '',
    description: '',
    features: '',
    deliveryMethod: 'Instant download',
    fileFormat: '',
    fileSize: '',
    downloadLink: '',
    thumbnail: '',
    status: 'draft',
    badge: '',
    badgeColor: '#3b82f6',
  });

  useEffect(() => {
    if (isEdit) {
      const product = adminProducts.find(p => p.id === id);
      if (product) {
        setForm({
          ...product,
          features: Array.isArray(product.features) ? product.features.join('\n') : product.features,
        });
      } else {
        navigate('/admin/products');
      }
    }
  }, [id, isEdit, adminProducts, navigate]);

  const handleChange = (name, value) => {
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const productData = {
      ...form,
      price: parseFloat(form.price) || 0,
      originalPrice: parseFloat(form.originalPrice) || 0,
      features: form.features.split('\n').filter(f => f.trim() !== ''),
      rating: form.rating || 5, // Default rating for new products
      reviewCount: form.reviewCount || 0,
      reviews: form.reviews || [],
    };

    if (isEdit) {
      updateProduct(id, productData);
    } else {
      addProduct(productData);
    }

    navigate('/admin/products');
  };

  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <Button
          variant="ghost"
          size="sm"
          icon={ArrowLeft}
          onClick={() => navigate('/admin/products')}
          className="p-2 w-10 h-10 flex items-center justify-center rounded-xl bg-[var(--bg-tertiary)] border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--text-tertiary)] transition-all"
        />
        <h1 className="text-2xl font-black text-[var(--text-primary)] tracking-tight">
          {isEdit ? 'Edit Product' : 'Add New Product'}
        </h1>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          
          {/* Main Info */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <Card hover={false} padding="p-6" className="border border-[var(--border-color)]">
              <h2 className="text-lg font-bold text-[var(--text-primary)] mb-5">Basic Information</h2>
              <div className="flex flex-col gap-5">
                <Input
                  name="name"
                  label="Product Name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="w-full sm:w-24 shrink-0">
                    <Input
                      name="emoji"
                      label="Emoji Icon"
                      value={form.emoji}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="flex-1">
                    <Input
                      name="category"
                      label="Category"
                      type="select"
                      value={form.category}
                      onChange={handleChange}
                      options={productCategories.filter(c => c.id !== 'all').map(c => ({ value: c.id, label: c.name }))}
                    />
                  </div>
                </div>

                <Input
                  name="shortDesc"
                  label="Short Description"
                  value={form.shortDesc}
                  onChange={handleChange}
                  required
                />

                <div className="flex flex-col gap-1.5">
                  <label className="text-[14px] font-semibold text-[var(--text-secondary)]">
                    Full Description (Markdown supported)
                  </label>
                  <div data-color-mode="light" className="dark:hidden">
                    <MDEditor
                      value={form.description}
                      onChange={(val) => handleChange('description', val || '')}
                      height={300}
                      className="!rounded-xl !border-2 !border-[var(--border-color)] overflow-hidden"
                    />
                  </div>
                  <div data-color-mode="dark" className="hidden dark:block">
                    <MDEditor
                      value={form.description}
                      onChange={(val) => handleChange('description', val || '')}
                      height={300}
                      className="!rounded-xl !border-2 !border-[var(--border-color)] overflow-hidden"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[14px] font-semibold text-[var(--text-secondary)]">
                    Features (One per line)
                  </label>
                  <textarea
                    value={form.features}
                    onChange={e => handleChange('features', e.target.value)}
                    rows={5}
                    className="w-full bg-[var(--bg-input)] border-2 border-[var(--border-color)] rounded-xl px-4 py-3 text-[15px] text-[var(--text-primary)] font-sans focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 transition-all outline-none resize-y min-h-[120px]"
                  />
                </div>
              </div>
            </Card>

            <Card hover={false} padding="p-6" className="border border-[var(--border-color)]">
              <h2 className="text-lg font-bold text-[var(--text-primary)] mb-5">Cover Image</h2>
              <ImageUploader
                label="Product Thumbnail"
                value={form.thumbnail}
                onChange={(url) => handleChange('thumbnail', url)}
                folder="products"
              />
            </Card>
          </div>

          {/* Sidebar */}
          <div className="flex flex-col gap-6">
            
            <Card hover={false} padding="p-6" className="border border-[var(--border-color)]">
              <h2 className="text-lg font-bold text-[var(--text-primary)] mb-5">Publishing</h2>
              <div className="flex flex-col gap-5">
                <Input
                  name="status"
                  label="Status"
                  type="select"
                  value={form.status}
                  onChange={handleChange}
                  options={[
                    { value: 'draft', label: 'Draft' },
                    { value: 'published', label: 'Published' }
                  ]}
                />
                
                <Button type="submit" size="lg" icon={Save} fullWidth className="shadow-lg shadow-primary-500/20">
                  {isEdit ? 'Save Changes' : 'Create Product'}
                </Button>
              </div>
            </Card>

            <Card hover={false} padding="p-6" className="border border-[var(--border-color)]">
              <h2 className="text-lg font-bold text-[var(--text-primary)] mb-5">Pricing</h2>
              <div className="flex flex-col gap-5">
                <Input
                  name="price"
                  label="Sale Price"
                  type="number"
                  prefix="$"
                  step="0.01"
                  value={form.price}
                  onChange={handleChange}
                  required
                />
                <Input
                  name="originalPrice"
                  label="Original Price (for discount strikethrough)"
                  type="number"
                  prefix="$"
                  step="0.01"
                  value={form.originalPrice}
                  onChange={handleChange}
                />
              </div>
            </Card>

            <Card hover={false} padding="p-6" className="border border-[var(--border-color)]">
              <h2 className="text-lg font-bold text-[var(--text-primary)] mb-5">Marketing & Delivery</h2>
              <div className="flex flex-col gap-5">
                <Input
                  name="badge"
                  label="Badge Text (e.g., Best Seller)"
                  value={form.badge}
                  onChange={handleChange}
                />
                <Input
                  name="badgeColor"
                  label="Badge Color"
                  type="color"
                  value={form.badgeColor}
                  onChange={handleChange}
                  className="h-12 p-1"
                />
                <Input
                  name="downloadLink"
                  label="Product File / Google Drive Link"
                  value={form.downloadLink}
                  onChange={handleChange}
                  placeholder="https://drive.google.com/..."
                />
                <Input
                  name="deliveryMethod"
                  label="Delivery Method"
                  value={form.deliveryMethod}
                  onChange={handleChange}
                />
                <Input
                  name="fileFormat"
                  label="File Format (e.g., PDF, ZIP)"
                  value={form.fileFormat}
                  onChange={handleChange}
                />
                <Input
                  name="fileSize"
                  label="File Size (e.g., 5 MB)"
                  value={form.fileSize}
                  onChange={handleChange}
                />
              </div>
            </Card>

          </div>
        </div>
      </form>
    </div>
  );
}
