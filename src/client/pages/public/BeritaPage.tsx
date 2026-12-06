import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Calendar, Search, User, X } from 'lucide-react';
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
    <div className="bg-[#fafcff] min-h-[70vh]">
      <section className="bg-[#e7e9ed] py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1e3a8a] mb-2">
            Kabar & Publikasi
          </p>
          <h1 className="font-serif-display text-4xl sm:text-5xl text-[#0f172a] mb-4">
            <span className="text-[#1e3a8a]">Berita dan Kegiatan</span> Sekolah
          </h1>
          <p className="text-base text-[#0f172a]/80 max-w-2xl">
            Temukan informasi terkini seputar agenda akademik, prestasi siswa, pengumuman resmi, serta beragam kegiatan edukatif SDK Karya Singaraja.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        {/* Filter & Search Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  category === cat
                    ? 'bg-[#0f172a] text-[#facc15]'
                    : 'bg-white border border-[#0f172a]/10 text-[#0f172a] hover:bg-[#e7e9ed]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#0f172a]/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari berita atau kegiatan..."
              className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-white border border-[#0f172a]/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]"
            />
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-80 rounded-2xl bg-[#e7e9ed] animate-pulse" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-[#0f172a]/10">
            <p className="text-sm text-[#0f172a]/60">Belum ada berita untuk kategori ini.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((post) => (
              <article
                key={post.id}
                onClick={() => openArticle(post)}
                className="cursor-pointer group bg-white rounded-2xl overflow-hidden border border-[#0f172a]/10 shadow-xs hover:shadow-md transition-all flex flex-col"
              >
                <div className="aspect-[16/10] bg-[#e7e9ed] overflow-hidden">
                  <img
                    src={post.imageUrl || SCHOOL_INFO.images.heroCourtyard}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center justify-between text-xs mb-3">
                    <span className="px-2.5 py-1 rounded-full bg-[#1e3a8a]/10 text-[#1e3a8a] font-semibold">
                      {post.category}
                    </span>
                    <span className="text-[#0f172a]/60 inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {post.publishedAt}
                    </span>
                  </div>
                  <h2 className="font-serif-display text-lg text-[#0f172a] group-hover:text-[#1e3a8a] leading-snug mb-3">
                    {post.title}
                  </h2>
                  <p className="text-sm text-[#0f172a]/75 leading-relaxed mb-4 flex-1">
                    {post.excerpt}
                  </p>
                  <div className="pt-3 border-t border-[#0f172a]/10 flex items-center justify-between text-xs text-[#0f172a]/60">
                    <span className="inline-flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5" /> {post.authorName}
                    </span>
                    <span className="text-[#1e3a8a] font-semibold">Baca Selengkapnya →</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Article Reader Modal */}
      {activePost && (
        <div
          className="fixed inset-0 z-50 bg-[#0f172a]/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={closeArticle}
        >
          <div
            className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] bg-[#0f172a]">
              <img
                src={activePost.imageUrl || SCHOOL_INFO.images.heroCourtyard}
                alt={activePost.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={closeArticle}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#0f172a]/80 text-white flex items-center justify-center hover:bg-[#0f172a]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3 text-xs mb-3">
                <span className="px-3 py-1 rounded-full bg-[#1e3a8a]/10 text-[#1e3a8a] font-semibold">
                  {activePost.category}
                </span>
                <span className="text-[#0f172a]/60">{activePost.publishedAt}</span>
                <span className="text-[#0f172a]/60">· Oleh {activePost.authorName}</span>
              </div>
              <h2 className="font-serif-display text-2xl sm:text-3xl text-[#0f172a] mb-6 leading-snug">
                {activePost.title}
              </h2>
              <div className="space-y-4 text-[#0f172a]/85 leading-relaxed whitespace-pre-line text-sm sm:text-base">
                {activePost.content}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
