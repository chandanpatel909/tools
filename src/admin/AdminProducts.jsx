import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAdmin } from '../hooks/useAdmin';
import { Plus, Trash2, Edit3, Package, Search } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';

export default function AdminProducts() {
  const { adminProducts, deleteProduct } = useAdmin();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);

  const filtered = adminProducts.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (id) => {
    deleteProduct(id);
    setShowDeleteConfirm(null);
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-black text-[var(--text-primary)] mb-1">
            Digital Products
          </h1>
          <p className="text-[14px] text-[var(--text-secondary)] font-medium">
            {adminProducts.length} product{adminProducts.length !== 1 ? 's' : ''} total
          </p>
        </div>
        <Link to="/admin/products/new">
          <Button icon={Plus} className="shadow-lg shadow-primary-500/20">Add Product</Button>
        </Link>
      </div>

      {/* Search */}
      <div className="flex items-center gap-3 bg-[var(--bg-input)] border border-[var(--border-color)] rounded-xl px-4 py-2.5 mb-8 max-w-md focus-within:ring-2 focus-within:ring-primary-500/20 focus-within:border-primary-500 transition-all shadow-sm">
        <Search size={18} className="text-[var(--text-tertiary)] shrink-0" />
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="flex-1 bg-transparent border-none outline-none text-[15px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]"
        />
      </div>

      {/* Products List */}
      {filtered.length === 0 ? (
        <Card hover={false} className="text-center py-16 border border-[var(--border-color)]">
          <Package size={56} className="mx-auto mb-4 text-[var(--text-tertiary)] opacity-30" />
          <h3 className="text-lg font-bold mb-2 text-[var(--text-secondary)]">
            {search ? 'No products match your search' : 'No products yet'}
          </h3>
          <p className="text-[14px] text-[var(--text-tertiary)] font-medium mb-6 max-w-sm mx-auto">
            {search ? 'Try a different search term.' : 'Create your first digital product to start selling.'}
          </p>
          {!search && (
            <Link to="/admin/products/new">
              <Button icon={Plus}>Create First Product</Button>
            </Link>
          )}
        </Card>
      ) : (
        <div className="flex flex-col gap-3">
          {filtered.map(product => (
            <Card key={product.id} hover={false} padding="p-4" className="border border-[var(--border-color)]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  <div className="w-14 h-14 rounded-xl bg-[var(--bg-tertiary)] border border-[var(--border-color)] flex items-center justify-center text-2xl shrink-0">
                    {product.thumbnail ? (
                      <img src={product.thumbnail} alt={product.name} className="w-full h-full object-cover rounded-xl" />
                    ) : (
                      product.emoji || '📦'
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-3 mb-1.5">
                      <h3 className="text-[15px] font-bold text-[var(--text-primary)] truncate">
                        {product.name}
                      </h3>
                      <Badge color={product.status === 'published' ? '#10b981' : '#f59e0b'}>
                        {product.status === 'published' ? 'Published' : 'Draft'}
                      </Badge>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-[13px] text-[var(--text-tertiary)] font-medium">
                      <span className="font-bold text-primary-600 dark:text-primary-500">
                        ${product.price}
                      </span>
                      <span className="w-1 h-1 rounded-full bg-[var(--border-color)]" />
                      <span>{product.category}</span>
                      <span className="w-1 h-1 rounded-full bg-[var(--border-color)]" />
                      <span>Updated {new Date(product.updatedAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto border-t sm:border-0 border-[var(--border-color)] pt-3 sm:pt-0 w-full sm:w-auto justify-end">
                  <Button
                    variant="ghost"
                    size="sm"
                    icon={Edit3}
                    onClick={() => navigate(`/admin/products/edit/${product.id}`)}
                  >
                    Edit
                  </Button>
                  {showDeleteConfirm === product.id ? (
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(product.id)}
                        className="text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10"
                      >
                        Confirm
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowDeleteConfirm(null)}
                      >
                        Cancel
                      </Button>
                    </div>
                  ) : (
                    <Button
                      variant="ghost"
                      size="sm"
                      icon={Trash2}
                      onClick={() => setShowDeleteConfirm(product.id)}
                      className="text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10"
                    />
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
