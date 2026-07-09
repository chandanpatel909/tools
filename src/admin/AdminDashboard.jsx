import { Link } from 'react-router-dom';
import { useAdmin } from '../hooks/useAdmin';
import { Package, FileText, Plus, TrendingUp, Eye, ArrowRight, BarChart3 } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function AdminDashboard() {
  const { adminProducts, adminBlogs } = useAdmin();

  // Mock data for analytics
  const analyticsData = [
    { name: 'Mon', views: 400, sales: 240 },
    { name: 'Tue', views: 300, sales: 139 },
    { name: 'Wed', views: 550, sales: 380 },
    { name: 'Thu', views: 278, sales: 190 },
    { name: 'Fri', views: 690, sales: 430 },
    { name: 'Sat', views: 890, sales: 580 },
    { name: 'Sun', views: 720, sales: 490 },
  ];

  const stats = [
    {
      label: 'Digital Products',
      value: adminProducts.length,
      icon: Package,
      colorClass: 'text-purple-600 dark:text-purple-500',
      bgClass: 'bg-purple-600/10',
      link: '/admin/products',
    },
    {
      label: 'Blog Posts',
      value: adminBlogs.length,
      icon: FileText,
      colorClass: 'text-blue-600 dark:text-blue-500',
      bgClass: 'bg-blue-600/10',
      link: '/admin/blogs',
    },
    {
      label: 'Published',
      value: adminBlogs.filter(b => b.status === 'published').length + adminProducts.filter(p => p.status === 'published').length,
      icon: Eye,
      colorClass: 'text-emerald-600 dark:text-emerald-500',
      bgClass: 'bg-emerald-600/10',
      link: '#',
    },
    {
      label: 'Total Revenue',
      value: '$1,240',
      icon: TrendingUp,
      colorClass: 'text-amber-500',
      bgClass: 'bg-amber-500/10',
      link: '#',
    },
  ];

  const recentProducts = adminProducts.slice(0, 5);
  const recentBlogs = adminBlogs.slice(0, 5);

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-[var(--text-primary)] mb-1 tracking-tight">
            Dashboard
          </h1>
          <p className="text-[var(--text-secondary)] text-[14px] font-medium">
            Welcome back! Manage your content from here.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link to="/admin/products/new">
            <Button size="sm" icon={Plus} className="shadow-lg shadow-primary-500/20">Add Product</Button>
          </Link>
          <Link to="/admin/blogs/new">
            <Button size="sm" variant="secondary" icon={Plus}>Add Post</Button>
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, i) => (
          <Card key={i} hover={false} padding="p-5" className="border border-[var(--border-color)]">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-[13px] font-semibold text-[var(--text-tertiary)] uppercase tracking-wider mb-1">
                  {stat.label}
                </p>
                <p className="text-3xl font-black font-heading text-[var(--text-primary)]">
                  {stat.value}
                </p>
              </div>
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.bgClass}`}>
                <stat.icon size={22} className={stat.colorClass} />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Analytics Chart */}
      <Card hover={false} className="border border-[var(--border-color)] mb-8">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-2">
            <BarChart3 className="text-primary-600 dark:text-primary-500" size={20} />
            <h2 className="text-[17px] font-bold text-[var(--text-primary)]">Performance Overview</h2>
          </div>
        </div>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={analyticsData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-tertiary)', fontSize: 12 }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-tertiary)', fontSize: 12 }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'var(--bg-secondary)', 
                  border: '1px solid var(--border-color)',
                  borderRadius: '0.75rem',
                  color: 'var(--text-primary)',
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                }}
                itemStyle={{ color: 'var(--text-primary)' }}
              />
              <Area type="monotone" dataKey="views" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorViews)" />
              <Area type="monotone" dataKey="sales" stroke="#8b5cf6" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Recent Items */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Products */}
        <Card hover={false} className="border border-[var(--border-color)] flex flex-col h-full">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-[17px] font-bold text-[var(--text-primary)]">Recent Products</h2>
            <Link to="/admin/products" className="text-[13px] font-semibold text-primary-600 hover:text-primary-700 dark:text-primary-500 transition-colors flex items-center gap-1">
              View all <ArrowRight size={14} />
            </Link>
          </div>
          {recentProducts.length === 0 ? (
            <div className="text-center py-12 flex-1 flex flex-col justify-center">
              <Package size={40} className="mx-auto mb-3 text-[var(--text-tertiary)] opacity-50" />
              <p className="text-[var(--text-secondary)] font-medium mb-4">No products yet</p>
              <div>
                <Link to="/admin/products/new">
                  <Button size="sm" variant="secondary">
                    Add your first product
                  </Button>
                </Link>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {recentProducts.map(product => (
                <Link
                  to={`/admin/products/edit/${product.id}`}
                  key={product.id}
                  className="group block"
                >
                  <div className="flex items-center justify-between p-3.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] group-hover:border-primary-500/30 group-hover:shadow-md transition-all">
                    <div className="flex items-center gap-4">
                      <span className="text-2xl">{product.emoji || '📦'}</span>
                      <div>
                        <p className="text-[14px] font-bold text-[var(--text-primary)] group-hover:text-primary-600 transition-colors">
                          {product.name}
                        </p>
                        <p className="text-[12px] font-medium text-[var(--text-tertiary)] mt-0.5">
                          ${product.price} • {product.status || 'draft'}
                        </p>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </Card>

        {/* Recent Blogs */}
        <Card hover={false} className="border border-[var(--border-color)] flex flex-col h-full">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-[17px] font-bold text-[var(--text-primary)]">Recent Posts</h2>
            <Link to="/admin/blogs" className="text-[13px] font-semibold text-primary-600 hover:text-primary-700 dark:text-primary-500 transition-colors flex items-center gap-1">
              View all <ArrowRight size={14} />
            </Link>
          </div>
          {recentBlogs.length === 0 ? (
            <div className="text-center py-12 flex-1 flex flex-col justify-center">
              <FileText size={40} className="mx-auto mb-3 text-[var(--text-tertiary)] opacity-50" />
              <p className="text-[var(--text-secondary)] font-medium mb-4">No blog posts yet</p>
              <div>
                <Link to="/admin/blogs/new">
                  <Button size="sm" variant="secondary">
                    Write your first post
                  </Button>
                </Link>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {recentBlogs.map(post => (
                <Link
                  to={`/admin/blogs/edit/${post.id}`}
                  key={post.id}
                  className="group block"
                >
                  <div className="flex items-center justify-between p-3.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-primary)] group-hover:border-primary-500/30 group-hover:shadow-md transition-all">
                    <div>
                      <p className="text-[14px] font-bold text-[var(--text-primary)] group-hover:text-primary-600 transition-colors line-clamp-1">
                        {post.title}
                      </p>
                      <p className="text-[12px] font-medium text-[var(--text-tertiary)] mt-0.5">
                        {post.category} • {post.status || 'draft'} • {post.publishDate}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
