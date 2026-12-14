import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function NotFound() {
  useDocumentTitle('Page Not Found — RAY WELLNESS');

  return (
    <main className="bg-[#F1EEE4] min-h-[80vh] flex items-center justify-center px-5 pt-28 pb-20">
      <div className="text-center max-w-lg space-y-6">
        <span className="font-mono text-xs uppercase tracking-[0.26em] text-[#A16D4C]">
          404 · Sanctuary Not Found
        </span>
        <h1 className="font-serif text-5xl sm:text-6xl font-light text-[#292522]">
          A Quiet Detour
        </h1>
        <p className="text-sm sm:text-base text-[#77766D] leading-relaxed">
          The page you were looking for could not be found. Return to the main collection to explore our botanical rituals.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#343D2F] text-[#FAF9F5] text-xs uppercase tracking-[0.2em] hover:bg-[#242B22] transition-colors"
        >
          <span>Return Home</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </main>
  );
}
