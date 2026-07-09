import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Clock, User, ArrowRight } from 'lucide-react';
import Card from '../components/ui/Card';
import { Badge, SectionTitle } from '../components/ui/Badge';
import { blogPosts, blogCategories, getBlogPostsByCategory } from '../data/blogPosts';
import { useAdmin } from '../hooks/useAdmin';

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const { adminBlogs } = useAdmin();

  // Merge static posts with published admin posts
  const allPosts = [
    ...adminBlogs.filter(p => p.status === 'published'),
    ...blogPosts
  ];

  const filtered = allPosts
    .filter(p => activeCategory === 'All' || p.category === activeCategory)
    .filter(p =>
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    );

  const categoryColors = {
    Financial: 'text-primary-600 bg-primary-600/10',
    Business: 'text-purple-600 bg-purple-600/10',
    Health: 'text-emerald-500 bg-emerald-500/10',
  };

  return (
    <div>
      {/* Header */}
      <section className="relative pt-12 pb-10 bg-gradient-to-br from-primary-900 via-primary-800 to-gray-900 overflow-hidden">
        <div className="absolute bottom-[-10%] left-[-5%] w-80 h-80 rounded-full bg-purple-500/10 blur-[60px]" />
        <div className="container relative z-10">
          <h1 className="text-4xl md:text-5xl font-black text-white mb-3 tracking-tight">
            Blog & Guides
          </h1>
          <p className="text-lg text-white/60 mb-8 max-w-xl leading-relaxed">
            Tips, guides, and insights to help you make better financial and life decisions.
          </p>

          {/* Search */}
          <div className="flex items-center bg-white/10 backdrop-blur-md border border-white/20 rounded-xl px-4 max-w-md">
            <Search size={20} className="text-white/40 shrink-0" />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="flex-1 px-3 py-3 bg-transparent border-none outline-none text-white text-base placeholder:text-white/40"
            />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="border-b border-[var(--border-color)] bg-[var(--bg-primary)] sticky top-[52px] z-40">
        <div className="container flex gap-1.5 px-4 py-3 overflow-x-auto scrollbar-none">
          {blogCategories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-primary-600 text-white shadow-md shadow-primary-500/20'
                  : 'bg-transparent text-[var(--text-secondary)] border border-[var(--border-color)] hover:border-primary-300 hover:text-primary-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Posts Grid */}
      <section className="section">
        <div className="container">
          {filtered.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-xl text-[var(--text-secondary)]">
                No articles found.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map(post => (
                <Link to={`/blog/${post.slug}`} key={post.id} className="group">
                  <Card className="h-full flex flex-col p-0 overflow-hidden">
                    {/* Image */}
                    <div className="relative h-48 bg-gradient-to-br from-primary-500/5 to-purple-500/5 flex items-center justify-center text-5xl overflow-hidden">
                      {post.thumbnail ? (
                        <img src={post.thumbnail} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      ) : (
                        <span className="transition-transform duration-300 group-hover:scale-110">
                          {post.category === 'Financial' ? '💰' : post.category === 'Business' ? '📊' : '❤️'}
                        </span>
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-5 flex flex-col flex-1">
                      <Badge colorClass={categoryColors[post.category] || 'text-primary-600 bg-primary-600/10'} className="self-start mb-3">
                        {post.category}
                      </Badge>
                      <h2 className="text-lg font-bold text-[var(--text-primary)] leading-snug mb-2 group-hover:text-primary-600 transition-colors line-clamp-2">
                        {post.title}
                      </h2>
                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4 flex-1 line-clamp-3">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center justify-between pt-3 border-t border-[var(--border-color)] text-[13px] text-[var(--text-tertiary)]">
                        <div className="flex items-center gap-1.5">
                          <User size={13} />
                          <span>{post.author.name}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Clock size={13} />
                          <span>{post.readTime} min</span>
                        </div>
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
