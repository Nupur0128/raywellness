import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ARTICLES } from '../data/articles';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { ImageMaskReveal, Reveal } from '../components/Reveal';

export function Blog() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  useDocumentTitle(
    'The Ray Journal — RAY WELLNESS',
    'Stories on slow botanical skincare, herbal hair rituals, and unhurried evening wellness.'
  );

  const categories = ['All', ...Array.from(new Set(ARTICLES.map((a) => a.category)))];
  const filtered =
    selectedCategory === 'All'
      ? ARTICLES
      : ARTICLES.filter((a) => a.category === selectedCategory);

  return (
    <main className="bg-[#F1EEE4] pt-36 pb-24 min-h-screen">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 xl:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#292522]/15">
          <Reveal>
            <span className="text-[11px] uppercase tracking-[0.26em] text-[#A16D4C] block mb-3">
              Editorial Magazine
            </span>
            <h1 className="font-serif text-5xl sm:text-6xl font-light text-[#292522] leading-[1.02]">
              The Ray Journal
            </h1>
          </Reveal>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-[11px] uppercase tracking-[0.18em] border transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[#343D2F] text-[#FAF9F5] border-[#343D2F]'
                    : 'bg-transparent text-[#292522] border-[#D5B99A]/60 hover:border-[#292522]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 pt-14">
          {filtered.map((article, idx) => (
            <ImageMaskReveal key={article.id} delay={idx * 0.08}>
              <article className="group flex flex-col h-full bg-[#FAF9F5] border border-[#D5B99A]/40">
                <Link to={`/journal/${article.slug}`} className="block aspect-[4/3] overflow-hidden bg-[#E8E4D8]">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </Link>
                <div className="p-7 flex-1 flex flex-col justify-between space-y-5">
                  <div>
                    <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#77766D] mb-3">
                      <span className="text-[#A16D4C]">{article.category}</span>
                      <span>·</span>
                      <span>{article.readTime}</span>
                      <span>·</span>
                      <span>{article.publishedAt}</span>
                    </div>
                    <Link to={`/journal/${article.slug}`}>
                      <h2 className="font-serif text-3xl text-[#292522] group-hover:text-[#A16D4C] transition-colors leading-snug mb-3">
                        {article.title}
                      </h2>
                    </Link>
                    <p className="text-sm text-[#77766D] leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>

                  <Link
                    to={`/journal/${article.slug}`}
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#343D2F] hover:text-[#A16D4C] pt-2"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </article>
            </ImageMaskReveal>
          ))}
        </div>
      </div>
    </main>
  );
}
