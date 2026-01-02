
import React from 'react';
import { PerfumeRecommendation } from '../types';

interface ResultCardProps {
  perfume: PerfumeRecommendation;
  rank: number;
}

const ResultCard: React.FC<ResultCardProps> = ({ perfume, rank }) => {
  return (
    <article className="relative bg-white border border-neutral-100 rounded-lg shadow-sm hover:shadow-lg transition p-6 flex flex-col h-full">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-amber-600 text-xs uppercase tracking-widest font-semibold">{perfume.brand}</div>
          <h3 className="text-2xl md:text-3xl font-serif font-medium mt-2">{perfume.name}</h3>
          <div className="mt-2 text-sm text-gray-500">{perfume.year ? perfume.year : ''}</div>
        </div>

        <div className="flex flex-col items-end">
          <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center font-bold text-amber-800">{rank}</div>
          <div className="mt-3 text-xs text-gray-400">Rating</div>
          <div className="mt-1 w-20 h-2 bg-gray-200 rounded overflow-hidden">
            <div className="h-full bg-amber-400" style={{ width: `${Math.min(Math.round((perfume.rating || 0) * 10), 100)}%` }} />
          </div>
        </div>
      </div>

      <div className="mt-6 flex-1">
        <p className="text-sm text-gray-600 leading-relaxed">{perfume.description}</p>

        <div className="mt-4">
          <h4 className="text-[10px] uppercase tracking-widest text-gray-400 mb-2 font-bold">Key Notes</h4>
          <div className="flex flex-wrap gap-2">
            {perfume.notes.map(note => (
              <span key={note} className="px-3 py-1 bg-neutral-100 border rounded-full text-xs text-neutral-700">{note}</span>
            ))}
          </div>
        </div>

        <div className="mt-4 p-3 bg-amber-50/50 border-l-2 border-amber-400 rounded text-sm text-gray-700 italic">
          <div className="font-semibold not-italic text-amber-900">Why it matches you</div>
          <div className="mt-1">{perfume.whyMatches}</div>
        </div>
      </div>

      {/* Explore button removed per design — cards are informational only */}
    </article>
  );
};

export default ResultCard;
