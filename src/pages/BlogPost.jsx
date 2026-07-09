import { useParams, Link } from 'react-router-dom';
import { useEffect } from 'react';
import { ArrowLeft, Clock, User, Calendar, Tag, Share2, MessageCircle, ExternalLink } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { Badge, SectionTitle } from '../components/ui/Badge';
import { getBlogPostBySlug, getRelatedPosts, blogPosts } from '../data/blogPosts';
import { useAdmin } from '../hooks/useAdmin';

export default function BlogPost() {
  const { slug } = useParams();
  const { adminBlogs, blogsLoaded } = useAdmin();
  
  // Look in both static and admin posts
  const allPosts = [...adminBlogs, ...blogPosts];
  const post = allPosts.find(p => p.slug === slug);
  const relatedPosts = post ? getRelatedPosts(slug) : [];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  // Update page title and meta description for SEO
  useEffect(() => {
    if (post) {
      document.title = `${post.title} — Calcuto.pro`;
      let metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', post.excerpt);
      }
    }
    return () => {
      document.title = 'Calcuto.pro — Professional Calculator Tools | Free Financial & Business Calculators';
    };
  }, [post]);

  // Show loading state while Firestore data is still being fetched
  // This prevents Google from seeing "Article not found" and flagging as Soft 404
  if (!post && !blogsLoaded) {
    return (
      <div className="container section text-center py-24">
        <div className="inline-block w-8 h-8 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin mb-4"></div>
        <h1 className="text-xl font-bold text-[var(--text-secondary)]">Loading article...</h1>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="container section text-center py-24">
        <h1 className="text-2xl font-bold mb-4">Article not found</h1>
        <Link to="/blog">
          <Button>Back to Blog</Button>
        </Link>
      </div>
    );
  }

  // Simple markdown-to-HTML renderer
  const renderContent = (content) => {
    const lines = content.trim().split('\n');
    const html = [];
    let inTable = false;
    let tableRows = [];
    let inList = false;
    let listItems = [];

    const flushTable = () => {
      if (tableRows.length === 0) return;
      const headerRow = tableRows[0];
      const dataRows = tableRows.slice(2); // skip header separator
      const headers = headerRow.split('|').map(h => h.trim()).filter(Boolean);
      html.push(
        `<div className="overflow-x-auto my-6"><table className="w-full border-collapse text-[15px]">` +
        `<thead><tr>${headers.map(h => `<th className="p-3 text-left border-b-2 border-[var(--border-color)] font-bold text-[var(--text-primary)]">${h}</th>`).join('')}</tr></thead>` +
        `<tbody>${dataRows.map(row => {
          const cells = row.split('|').map(c => c.trim()).filter(Boolean);
          return `<tr>${cells.map(c => `<td className="p-3 border-b border-[var(--border-color)] text-[var(--text-secondary)] font-medium">${c}</td>`).join('')}</tr>`;
        }).join('')}</tbody></table></div>`
      );
      tableRows = [];
      inTable = false;
    };

    const flushList = () => {
      if (listItems.length === 0) return;
      html.push(`<ul className="pl-6 my-4 list-disc marker:text-primary-500">${listItems.map(li => {
        const text = li.replace(/^\d+\.\s*/, '').replace(/^[-*]\s*/, '');
        return `<li className="mb-2 text-[var(--text-secondary)] leading-relaxed font-medium">${formatInline(text)}</li>`;
      }).join('')}</ul>`);
      listItems = [];
      inList = false;
    };

    const formatInline = (text) => {
      return text
        .replace(/\*\*(.+?)\*\*/g, '<strong className="text-[var(--text-primary)] font-bold">$1</strong>')
        .replace(/\*(.+?)\*/g, '<em className="italic">$1</em>')
        .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" className="text-primary-500 hover:text-primary-600 underline font-medium transition-colors">$1</a>')
        .replace(/`(.+?)`/g, '<code className="bg-[var(--bg-tertiary)] px-1.5 py-0.5 rounded text-[14px] text-pink-500 font-mono">$1</code>');
    };

    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed) {
        if (inTable) flushTable();
        if (inList) flushList();
        continue;
      }

      if (trimmed.startsWith('|')) {
        if (inList) flushList();
        inTable = true;
        if (!trimmed.match(/^[\|\s\-:]+$/)) {
          tableRows.push(trimmed);
        } else {
          tableRows.push(trimmed);
        }
        continue;
      } else if (inTable) {
        flushTable();
      }

      if (trimmed.match(/^[-*]\s/) || trimmed.match(/^\d+\.\s/)) {
        if (inTable) flushTable();
        inList = true;
        listItems.push(trimmed);
        continue;
      } else if (inList) {
        flushList();
      }

      if (trimmed.startsWith('## ')) {
        html.push(`<h2 className="text-2xl md:text-3xl font-bold mt-10 mb-4 text-[var(--text-primary)]">${formatInline(trimmed.slice(3))}</h2>`);
      } else if (trimmed.startsWith('### ')) {
        html.push(`<h3 className="text-xl md:text-2xl font-bold mt-8 mb-3 text-[var(--text-primary)]">${formatInline(trimmed.slice(4))}</h3>`);
      } else if (trimmed.startsWith('---')) {
        html.push(`<hr className="border-0 border-t border-[var(--border-color)] my-8" />`);
      } else {
        html.push(`<p className="mb-4 leading-relaxed text-[var(--text-secondary)] text-[16px] font-medium">${formatInline(trimmed)}</p>`);
      }
    }
    if (inTable) flushTable();
    if (inList) flushList();

    return html.join('');
  };

  return (
    <div>
      {/* Header */}
      <section className="relative pt-12 pb-16 bg-gradient-to-br from-primary-900 via-primary-800 to-gray-900 overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent-500/10 rounded-full blur-[60px]" />
        <div className="container max-w-3xl relative z-10">
          <Link to="/blog" className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm transition-colors font-medium mb-6">
            <ArrowLeft size={16} /> All Articles
          </Link>

          <div className="mb-4">
            <Badge color="#f59e0b">{post.category}</Badge>
          </div>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-white leading-tight tracking-tight mb-5">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-white/60 text-sm font-medium">
            <div className="flex items-center gap-2">
              <User size={16} />
              <span>{post.author.name}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar size={16} />
              <span>{new Date(post.publishDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={16} />
              <span>{post.readTime} min read</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      {post.thumbnail && (
        <div className="container max-w-3xl -mt-8 relative z-20">
          <div className="rounded-2xl overflow-hidden border border-[var(--border-color)] shadow-xl shadow-black/10">
            <img
              src={post.thumbnail}
              alt={post.title}
              className="w-full h-64 md:h-80 lg:h-96 object-cover bg-gray-100"
            />
          </div>
        </div>
      )}

      {/* Content */}
      <section className={post.thumbnail ? 'pt-8 pb-12' : 'py-12'}>
        <div className="container max-w-3xl">
          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-8">
            {post.tags.map(tag => (
              <Badge key={tag} color="var(--gray-500)">
                <Tag size={12} className="mr-1 inline-block" /> {tag}
              </Badge>
            ))}
          </div>

          {/* Article Body */}
          <article
            className="prose prose-lg dark:prose-invert max-w-none"
            dangerouslySetInnerHTML={{ __html: renderContent(post.content) }}
          />

          {/* Share */}
          <div className="flex items-center gap-4 mt-12 pt-8 border-t border-[var(--border-color)]">
            <span className="font-bold text-[var(--text-secondary)]">Share this article:</span>
            <Button variant="ghost" size="sm" icon={MessageCircle} onClick={() => window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(window.location.href)}`)}>
              Twitter
            </Button>
            <Button variant="ghost" size="sm" icon={ExternalLink} onClick={() => window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`)}>
              LinkedIn
            </Button>
          </div>

          {/* Related Calculator */}
          {post.relatedCalculator && (
            <Card hover={false} padding="p-6 md:p-8" className="mt-8 bg-gradient-to-r from-primary-600/5 to-purple-600/5 border-primary-500/20">
              <h3 className="text-lg font-bold mb-2 text-[var(--text-primary)]">
                📊 Try the Related Calculator
              </h3>
              <p className="text-[15px] text-[var(--text-secondary)] mb-4 font-medium">
                Put what you learned into practice with our interactive calculator.
              </p>
              <Link to={`/calculators/${post.relatedCalculator}-calculator`}>
                <Button size="sm">Open Calculator →</Button>
              </Link>
            </Card>
          )}
        </div>
      </section>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="section-alt">
          <div className="container">
            <SectionTitle title="Related Articles" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedPosts.map(rp => (
                <Link to={`/blog/${rp.slug}`} key={rp.id} className="group">
                  <Card className="h-full border border-[var(--border-color)]">
                    {rp.thumbnail && (
                      <div className="h-48 -mt-6 -mx-6 mb-4 overflow-hidden rounded-t-xl border-b border-[var(--border-color)] bg-[var(--bg-secondary)]">
                        <img src={rp.thumbnail} alt={rp.title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                      </div>
                    )}
                    <Badge color="var(--primary-600)" className="mb-3">
                      {rp.category}
                    </Badge>
                    <h3 className="text-[17px] font-bold text-[var(--text-primary)] group-hover:text-primary-600 transition-colors mb-2">
                      {rp.title}
                    </h3>
                    <p className="text-[14px] text-[var(--text-secondary)] leading-relaxed font-medium line-clamp-2">
                      {rp.excerpt}
                    </p>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
