
import React, { useState } from 'react';
import Header from './components/Header';
import PreferenceForm from './components/PreferenceForm';
import ResultCard from './components/ResultCard';
import LoadingScreen from './components/LoadingScreen';
import { UserPreferences, PerfumeRecommendation } from './types';
import { getPerfumeRecommendations } from './services/geminiService';
import { ICONS } from './constants';

const App: React.FC = () => {
  const [view, setView] = useState<'home' | 'form' | 'loading' | 'results'>('home');
  const [results, setResults] = useState<PerfumeRecommendation[]>([]);
  const [error, setError] = useState<string | null>(null);

  const startDiscovery = () => setView('form');

  const handleFormComplete = async (prefs: UserPreferences) => {
    setView('loading');
    setError(null);
    try {
      const recommendations = await getPerfumeRecommendations(prefs);
      setResults(recommendations);
      setView('results');
    } catch (err) {
      console.error(err);
      setError("We encountered an error while curating your selection. Please try again.");
      setView('form');
    }
  };

  const restart = () => {
    setResults([]);
    setView('home');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow">
        {view === 'home' && (
          <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
            {/* Background Image Placeholder */}
            <div className="absolute inset-0 z-0">
              <img 
                src="https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=1920&auto=format&fit=crop" 
                className="w-full h-full object-cover opacity-60"
                alt="Perfume bottle background"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#faf9f6]/40 via-transparent to-[#faf9f6]" />
            </div>

            <div className="relative z-10 text-center max-w-4xl px-6">
              <span className="inline-block text-xs font-bold tracking-[0.3em] uppercase mb-6 text-amber-900 border-b border-amber-900/30 pb-1">Essence & Identity</span>
              <h1 className="text-5xl md:text-8xl font-serif mb-8 leading-tight">
                Discover Your <br />
                <span className="italic">Signature Scent</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-700 mb-12 font-light leading-relaxed max-w-2xl mx-auto">
                Step into a world of curated fragrances. Our AI-driven engine pairs your unique style and preferences with the perfect olfactory experience.
              </p>
              <button 
                onClick={startDiscovery}
                className="group relative inline-flex items-center space-x-4 bg-black text-white px-10 py-5 rounded-sm hover:bg-neutral-800 transition-all duration-300"
              >
                <span className="text-sm uppercase tracking-[0.2em] font-medium">Begin Discovery</span>
                <ICONS.ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </button>
            </div>
          </section>
        )}

        {view === 'form' && (
          <div className="py-20">
            {error && (
              <div className="max-w-4xl mx-auto mb-8 p-4 bg-red-50 border-l-4 border-red-500 text-red-700">
                {error}
              </div>
            )}
            <PreferenceForm onComplete={handleFormComplete} />
          </div>
        )}

        {view === 'loading' && <LoadingScreen />}

        {view === 'results' && (
          <section className="max-w-7xl mx-auto py-20 px-6 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div className="text-center mb-16">
              <span className="text-xs uppercase tracking-[0.4em] text-amber-700 font-bold mb-4 block">Curated for You</span>
              <h2 className="text-4xl md:text-6xl font-serif mb-6">Your Olfactory Selection</h2>
              <div className="w-24 h-px bg-amber-300 mx-auto" />
            </div>

            <div className="max-w-7xl mx-auto mb-8 flex justify-center">
              <button
                onClick={restart}
                className="flex items-center space-x-2 text-sm uppercase tracking-widest px-8 py-4 border border-black hover:bg-black hover:text-white transition-all"
              >
                <span>Find Another Scent</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
              {results.map((perfume, idx) => (
                <div key={perfume.name} className="h-full">
                  <ResultCard perfume={perfume} rank={idx + 1} />
                </div>
              ))}
            </div>

            <div className="mt-20 text-center">
              <p className="text-gray-500 font-serif italic text-lg max-w-xl mx-auto">
                Fragrance is the most intense form of memory. We hope these selections help you create new ones.
              </p>
            </div>
          </section>
        )}
      </main>

      <footer className="bg-neutral-900 text-neutral-400 py-12 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex flex-col items-center gap-2">
            <div className="w-8 h-8 bg-white flex items-center justify-center rounded-sm">
              <span className="text-black font-serif font-bold text-sm">K</span>
            </div>
            <div className="font-serif text-lg tracking-widest font-semibold uppercase text-white">Know My Perfume</div>
            <div className="mt-4 text-[10px] text-neutral-400">© 2024 KNOW MY PERFUME. ALL RIGHTS RESERVED.</div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
