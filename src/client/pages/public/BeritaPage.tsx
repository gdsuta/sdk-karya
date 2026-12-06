import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { api } from '../../lib/api';
import { SCHOOL_INFO } from '../../data/schoolData';
import type { NewsPostItem } from '../../../shared/types';

const CATEGORIES = ['Semua', 'Berita', 'Prestasi', 'Kegiatan', 'Pengumuman'];

export function BeritaPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [posts, setPosts] = useState<NewsPostItem[]>([]);
  const [category, setCategory] = useState('Semua');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [activePost, setActivePost] = useState<NewsPostItem | null>(null);

  useEffect(() => {
    setLoading(true);
    const query = category !== 'Semua' ? `?category=${encodeURIComponent(category)}` : '';
    api
      .get<{ posts: NewsPostItem[] }>(`/api/public/news${query}`)
      .then((res) => {
        setPosts(res.posts);
        const slugParam = searchParams.get('artikel');
        if (slugParam) {
          const found = res.posts.find((p) => p.slug === slugParam);
          if (found) setActivePost(found);
        }
      })
      .finally(() => setLoading(false));
  }, [category]);

  const filtered = posts.filter((p) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q);
  });

  const openArticle = (post: NewsPostItem) => {
    setActivePost(post);
    setSearchParams({ artikel: post.slug });
  };

  const closeArticle = () => {
    setActivePost(null);
    setSearchParams({});
  };

  return (
    <div className="bg-surface text-ink min-h-[70vh]">
      <section className="bg-surface-muted border-b border-hairline py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <p className="sdk-eyebrow mb-2">04 / Kabar & Publikasi</p>
          <h1 className="font-serif-display text-4xl sm:text-5xl text-ink mb-4">
            Berita dan <span className="italic text-secondary">Kegiatan Sekolah</span>
          </h1>
          <p className="text-base text-ink-muted max-w-2xl">
            Informasi terkini seputar agenda akademik, prestasi siswa, pengumuman resmi, serta kegiatan edukatif SDK Karya Singaraja.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 mb-8 border-b border-hairline">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-sm font-mono-meta text-[11px] uppercase tracking-[0.12em] border transition-colors duration-fast ${
                  category === cat
                    ? 'bg-primary text-on-primary border-primary font-semibold'
                    : 'bg-surface-card border-hairline text-ink-muted hover:text-ink hover:border-primary'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari berita atau kegiatan..."
              className="w-full pl-10 pr-4 py-2.5 rounded-sm bg-surface-card border border-hairline text-sm focus:outline-none focus:border-primary"
            />
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-primary/15 border border-hairline">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-80 bg-surface-card animate-pulse" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16 bg-surface-card border border-hairline">
            <p className="text-sm text-ink-muted">Belum ada berita untuk kategori ini.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-primary/15 border border-hairline">
            {filtered.map((post) => (
              <article
                key={post.id}
                onClick={() => openArticle(post)}
                className="cursor-pointer group bg-surface-card p-6 sm:p-8 hover:bg-surface transition-colors duration-fast flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] bg-surface-muted overflow-hidden border border-hairline mb-5">
                    <img
                      src={post.imageUrl || SCHOOL_INFO.images.heroCourtyard}
                      alt={post.title}
                      className="w-full h-full object-cover grayscale-[10%] group-hover:grayscale-0 group-hover:scale-[1.03] transition-all duration-slow"
                    />
                    <span className="absolute top-3 right-3 w-9 h-9 bg-primary text-on-primary flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-fast">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                  <div className="pt-3 border-t border-hairline flex items-center justify-between font-mono-meta text-[11px] uppercase tracking-[0.12em] text-ink-muted mb-3">
                    <span className="text-secondary font-semibold">{post.category}</span>
                    <span>{post.publishedAt}</span>
                  </div>
                  <h2 className="font-serif-display text-2xl text-ink group-hover:text-secondary leading-snug mb-3 transition-colors duration-fast">
                    {post.title}
                  </h2>
                  <p className="text-sm text-ink-muted leading-relaxed mb-4">{post.excerpt}</p>
                </div>
                <div className="pt-4 border-t border-hairline flex items-center justify-between font-mono-meta text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                  <span>{post.authorName}</span>
                  <span className="text-ink font-semibold inline-flex items-center gap-1 group-hover:text-secondary">
                    Baca Selengkapnya <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {activePost && (
        <div
          className="fixed inset-0 z-50 bg-primary/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={closeArticle}
        >
          <div
            className="bg-surface-card border border-hairline max-w-3xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] bg-primary border-b border-hairline">
              <img
                src={activePost.imageUrl || SCHOOL_INFO.images.heroCourtyard}
                alt={activePost.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={closeArticle}
                className="absolute top-4 right-4 w-10 h-10 bg-primary text-on-primary flex items-center justify-center hover:bg-accent hover:text-on-accent transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 sm:p-10">
              <div className="flex flex-wrap items-center gap-3 font-mono-meta text-[11px] uppercase tracking-[0.14em] text-ink-muted mb-4">
                <span className="text-secondary font-semibold">{activePost.category}</span>
                <span>·</span>
                <span>{activePost.publishedAt}</span>
                <span>·</span>
                <span>Oleh {activePost.authorName}</span>
              </div>
              <h2 className="font-serif-display text-2xl sm:text-3xl text-ink mb-6 leading-snug">
                {activePost.title}
              </h2>
              <div className="space-y-4 text-ink/85 leading-relaxed whitespace-pre-line text-sm sm:text-base">
                {activePost.content}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
