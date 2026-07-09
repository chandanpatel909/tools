import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAdmin } from '../hooks/useAdmin';
import { Save, ArrowLeft } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import ImageUploader from '../components/ui/ImageUploader';
import MDEditor from '@uiw/react-md-editor';
import { blogCategories } from '../data/blogPosts';
import { calculators } from '../data/calculators';

export default function AdminBlogForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { adminBlogs, addBlogPost, updateBlogPost } = useAdmin();
  const isEdit = !!id;

  const [form, setForm] = useState({
    title: '',
    category: 'Financial',
    publishDate: new Date().toISOString().split('T')[0],
    readTime: 5,
    tags: '',
    relatedCalculator: '',
    excerpt: '',
    content: '',
    thumbnail: '',
    status: 'draft',
  });

  useEffect(() => {
    if (isEdit) {
      const post = adminBlogs.find(p => p.id === id);
      if (post) {
        setForm({
          ...post,
          tags: Array.isArray(post.tags) ? post.tags.join(', ') : post.tags,
        });
      } else {
        navigate('/admin/blogs');
      }
    }
  }, [id, isEdit, adminBlogs, navigate]);

  const handleChange = (name, value) => {
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const postData = {
      ...form,
      readTime: parseInt(form.readTime) || 5,
      tags: form.tags.split(',').map(t => t.trim()).filter(t => t !== ''),
    };

    if (isEdit) {
      updateBlogPost(id, postData);
    } else {
      addBlogPost(postData);
    }

    navigate('/admin/blogs');
  };

  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <Button
          variant="ghost"
          size="sm"
          icon={ArrowLeft}
          onClick={() => navigate('/admin/blogs')}
          className="p-2 w-10 h-10 flex items-center justify-center rounded-xl bg-[var(--bg-tertiary)] border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--text-tertiary)] transition-all"
        />
        <h1 className="text-2xl font-black text-[var(--text-primary)] tracking-tight">
          {isEdit ? 'Edit Blog Post' : 'Write New Post'}
        </h1>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          
          {/* Main Info */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <Card hover={false} padding="p-6" className="border border-[var(--border-color)]">
              <h2 className="text-lg font-bold text-[var(--text-primary)] mb-5">Content</h2>
              <div className="flex flex-col gap-5">
                <Input
                  name="title"
                  label="Post Title"
                  value={form.title}
                  onChange={handleChange}
                  required
                />
                
                <Input
                  name="excerpt"
                  label="Excerpt (Short Summary)"
                  value={form.excerpt}
                  onChange={handleChange}
                  required
                />

                <div className="flex flex-col gap-1.5">
                  <label className="text-[14px] font-semibold text-[var(--text-secondary)]">
                    Content (Markdown)
                  </label>
                  <div data-color-mode="light" className="dark:hidden">
                    <MDEditor
                      value={form.content}
                      onChange={(val) => handleChange('content', val || '')}
                      height={400}
                      className="!rounded-xl !border-2 !border-[var(--border-color)] overflow-hidden"
                    />
                  </div>
                  <div data-color-mode="dark" className="hidden dark:block">
                    <MDEditor
                      value={form.content}
                      onChange={(val) => handleChange('content', val || '')}
                      height={400}
                      className="!rounded-xl !border-2 !border-[var(--border-color)] overflow-hidden"
                    />
                  </div>
                </div>
              </div>
            </Card>

            <Card hover={false} padding="p-6" className="border border-[var(--border-color)]">
              <h2 className="text-lg font-bold text-[var(--text-primary)] mb-5">Featured Image</h2>
              <ImageUploader
                label="Blog Cover Photo"
                value={form.thumbnail}
                onChange={(url) => handleChange('thumbnail', url)}
                folder="blogs"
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
                  {isEdit ? 'Save Changes' : 'Publish Post'}
                </Button>
              </div>
            </Card>

            <Card hover={false} padding="p-6" className="border border-[var(--border-color)]">
              <h2 className="text-lg font-bold text-[var(--text-primary)] mb-5">Metadata</h2>
              <div className="flex flex-col gap-5">
                <Input
                  name="category"
                  label="Category"
                  type="select"
                  value={form.category}
                  onChange={handleChange}
                  options={blogCategories.filter(c => c !== 'All').map(c => ({ value: c, label: c }))}
                />
                
                <Input
                  name="publishDate"
                  label="Publish Date"
                  type="date"
                  value={form.publishDate}
                  onChange={handleChange}
                />

                <Input
                  name="readTime"
                  label="Read Time (minutes)"
                  type="number"
                  value={form.readTime}
                  onChange={handleChange}
                />

                <Input
                  name="tags"
                  label="Tags (comma separated)"
                  value={form.tags}
                  onChange={handleChange}
                  placeholder="Finance, Planning, Tips"
                />

                <Input
                  name="relatedCalculator"
                  label="Related Calculator"
                  type="select"
                  value={form.relatedCalculator}
                  onChange={handleChange}
                  options={[
                    { value: '', label: 'None' },
                    ...calculators.map(c => ({ value: c.id, label: c.name }))
                  ]}
                />
              </div>
            </Card>

          </div>
        </div>
      </form>
    </div>
  );
}
