import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { ARTICLES, getArticleBySlug } from '../data/articles';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function BlogDetails() {
  const { slug } = useParams<{ slug: string }>();
  const article = getArticleBySlug(slug) ?? ARTICLES[0];
  const [progress, setProgress] = useState(0);

  useDocumentTitle(`${article.title} — The Ray Journal`, article.excerpt);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateProgress);
  }, [slug]);

  const related = ARTICLES.filter((a) => a.id !== article.id);

  return (
    <main className="bg-[#FAF9F5] pt-32 pb-24">
      {/* Reading Progress Bar */}
      <div
        aria-hidden="true"
        className="fixed top-[116px] left-0 right-0 h-[2px] bg-[#E8E4D8] z-30"
      >
        <div
          className="h-full bg-[#A16D4C] transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      <article className="max-w-4xl mx-auto px-5 sm:px-8">
        <Link
          to="/journal"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#77766D] hover:text-[#292522] mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Journal</span>
        </Link>

        <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-[#77766D] mb-4">
          <span className="text-[#A16D4C]">{article.category}</span>
          <span>·</span>
          <span>{article.readTime}</span>
          <span>·</span>
          <span>{article.publishedAt}</span>
          <span>·</span>
          <span>By {article.author}</span>
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-[#292522] leading-[1.05] mb-6">
          {article.title}
        </h1>

        <p className="text-lg sm:text-xl text-[#77766D] font-light leading-relaxed mb-10">
          {article.excerpt}
        </p>

        <div className="aspect-[16/10] bg-[#E8E4D8] overflow-hidden mb-12">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="space-y-10 max-w-2xl mx-auto">
          {article.sections.map((section, idx) => (
            <section key={idx} className="space-y-5">
              {section.heading && (
                <h2 className="font-serif text-3xl text-[#292522] pt-2">
                  {section.heading}
                </h2>
              )}
              {section.paragraphs.map((p, pIdx) => (
                <p
                  key={pIdx}
                  className="text-base sm:text-[17px] text-[#292522]/85 leading-[1.8]"
                >
                  {p}
                </p>
              ))}
              {section.pullQuote && (
                <blockquote className="my-8 py-6 px-8 bg-[#F1EEE4] border-l-2 border-[#343D2F] font-serif italic text-2xl sm:text-3xl text-[#292522] leading-snug">
                  “{section.pullQuote}”
                </blockquote>
              )}
            </section>
          ))}
        </div>
      </article>

      {/* Related Stories */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 xl:px-12 mt-24 pt-16 border-t border-[#292522]/15">
        <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#292522] mb-10">
          Continue Reading
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {related.map((item) => (
            <Link
              key={item.id}
              to={`/journal/${item.slug}`}
              className="group grid grid-cols-1 sm:grid-cols-12 gap-5 items-center bg-[#F1EEE4] p-5 border border-[#D5B99A]/40"
            >
              <div className="sm:col-span-5 aspect-[4/3] bg-[#E8E4D8] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="sm:col-span-7 space-y-2">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#A16D4C]">
                  {item.category} · {item.readTime}
                </span>
                <h3 className="font-serif text-2xl text-[#292522] group-hover:text-[#A16D4C] transition-colors">
                  {item.title}
                </h3>
                <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#343D2F]">
                  <span>Read Essay</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
