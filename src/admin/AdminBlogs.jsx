import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAdmin } from '../hooks/useAdmin';
import { Plus, Trash2, Edit3, FileText, Search } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';

export default function AdminBlogs() {
  const { adminBlogs, deleteBlogPost } = useAdmin();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);

  const filtered = adminBlogs.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (id) => {
    deleteBlogPost(id);
    setShowDeleteConfirm(null);
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-black text-[var(--text-primary)] mb-1">
            Blog Posts
          </h1>
          <p className="text-[14px] text-[var(--text-secondary)] font-medium">
            {adminBlogs.length} post{adminBlogs.length !== 1 ? 's' : ''} total
          </p>
        </div>
        <Link to="/admin/blogs/new">
          <Button icon={Plus} className="shadow-lg shadow-primary-500/20">Add Post</Button>
        </Link>
      </div>

      {/* Search */}
      <div className="flex items-center gap-3 bg-[var(--bg-input)] border border-[var(--border-color)] rounded-xl px-4 py-2.5 mb-8 max-w-md focus-within:ring-2 focus-within:ring-primary-500/20 focus-within:border-primary-500 transition-all shadow-sm">
        <Search size={18} className="text-[var(--text-tertiary)] shrink-0" />
        <input
          type="text"
          placeholder="Search blog posts..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="flex-1 bg-transparent border-none outline-none text-[15px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]"
        />
      </div>

      {/* Posts List */}
      {filtered.length === 0 ? (
        <Card hover={false} className="text-center py-16 border border-[var(--border-color)]">
          <FileText size={56} className="mx-auto mb-4 text-[var(--text-tertiary)] opacity-30" />
          <h3 className="text-lg font-bold mb-2 text-[var(--text-secondary)]">
            {search ? 'No posts match your search' : 'No posts yet'}
          </h3>
          <p className="text-[14px] text-[var(--text-tertiary)] font-medium mb-6 max-w-sm mx-auto">
            {search ? 'Try a different search term.' : 'Write your first blog post.'}
          </p>
          {!search && (
            <Link to="/admin/blogs/new">
              <Button icon={Plus}>Create First Post</Button>
            </Link>
          )}
        </Card>
      ) : (
        <div className="flex flex-col gap-3">
          {filtered.map(post => (
            <Card key={post.id} hover={false} padding="p-4" className="border border-[var(--border-color)]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  {post.thumbnail && (
                    <div className="w-16 h-12 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border-color)] overflow-hidden shrink-0">
                      <img src={post.thumbnail} alt={post.title} className="w-full h-full object-cover" />
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-3 mb-1.5">
                      <h3 className="text-[15px] font-bold text-[var(--text-primary)] truncate">
                        {post.title}
                      </h3>
                      <Badge color={post.status === 'published' ? '#10b981' : '#f59e0b'}>
                        {post.status === 'published' ? 'Published' : 'Draft'}
                      </Badge>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-[13px] text-[var(--text-tertiary)] font-medium">
                      <span>{post.category}</span>
                      <span className="w-1 h-1 rounded-full bg-[var(--border-color)]" />
                      <span>{post.readTime} min read</span>
                      <span className="w-1 h-1 rounded-full bg-[var(--border-color)]" />
                      <span>Published: {post.publishDate}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto border-t sm:border-0 border-[var(--border-color)] pt-3 sm:pt-0 w-full sm:w-auto justify-end">
                  <Button
                    variant="ghost"
                    size="sm"
                    icon={Edit3}
                    onClick={() => navigate(`/admin/blogs/edit/${post.id}`)}
                  >
                    Edit
                  </Button>
                  {showDeleteConfirm === post.id ? (
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(post.id)}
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
                      onClick={() => setShowDeleteConfirm(post.id)}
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
