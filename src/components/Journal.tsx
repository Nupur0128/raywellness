import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ARTICLES } from '../data/articles';
import { ImageMaskReveal, Reveal } from './Reveal';

export function Journal() {
  const featured = ARTICLES[0];
  const secondary = ARTICLES.slice(1, 3);

  return (
    <section className="py-24 lg:py-32 bg-[#F1EEE4]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 xl:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <Reveal>
            <span className="text-[11px] uppercase tracking-[0.26em] text-[#A16D4C] block mb-3">
              The Ray Journal
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-[#292522] leading-[1.04]">
              Stories Worth{' '}
              <span className="italic text-[#343D2F]">Slowing Down For.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <Link
              to="/journal"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#292522] hover:text-[#A16D4C] border-b border-[#292522]/30 pb-1.5 transition-colors group"
            >
              <span>View All Essays</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Reveal>
        </div>

        {/* 1 Large Featured Article + 2 Editorial Side Stories */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Featured Article */}
          <div className="lg:col-span-7">
            <ImageMaskReveal>
              <Link to={`/journal/${featured.slug}`} className="group block">
                <div className="aspect-[16/10] bg-[#E8E4D8] overflow-hidden mb-6">
                  <img
                    src={featured.image}
                    alt={featured.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                  />
                </div>
                <div className="flex flex-wrap items-center gap-4 text-[11px] uppercase tracking-[0.2em] text-[#77766D] mb-3">
                  <span className="text-[#A16D4C]">{featured.category}</span>
                  <span>·</span>
                  <span>{featured.readTime}</span>
                  <span>·</span>
                  <span>{featured.publishedAt}</span>
                </div>
                <h3 className="font-serif text-3xl sm:text-4xl text-[#292522] group-hover:text-[#A16D4C] transition-colors leading-tight mb-3">
                  {featured.title}
                </h3>
                <p className="text-sm sm:text-base text-[#77766D] leading-relaxed max-w-2xl mb-5">
                  {featured.excerpt}
                </p>
                <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#343D2F] group-hover:text-[#A16D4C] transition-colors">
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </ImageMaskReveal>
          </div>

          {/* Two Stacked Secondary Articles */}
          <div className="lg:col-span-5 space-y-10 lg:border-l lg:border-[#292522]/10 lg:pl-10">
            {secondary.map((article, idx) => (
              <ImageMaskReveal key={article.id} delay={0.1 + idx * 0.1}>
                <Link
                  to={`/journal/${article.slug}`}
                  className="group grid grid-cols-1 sm:grid-cols-12 gap-5 items-center pb-10 border-b border-[#292522]/10 last:border-b-0 last:pb-0"
                >
                  <div className="sm:col-span-5 aspect-[4/3] bg-[#E8E4D8] overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="sm:col-span-7 space-y-2">
                    <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#77766D]">
                      <span className="text-[#A16D4C]">{article.category}</span>
                      <span>·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="font-serif text-2xl text-[#292522] group-hover:text-[#A16D4C] transition-colors leading-snug">
                      {article.title}
                    </h3>
                    <p className="text-xs text-[#77766D] line-clamp-2 leading-relaxed">
                      {article.excerpt}
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#343D2F] pt-1">
                      <span>Read Article</span>
                      <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              </ImageMaskReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
