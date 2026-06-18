import { useState, useEffect } from 'react';
import { SearchBar } from './components/SearchBar';
import { PokemonCard } from './components/PokemonCard';
import type { Pokemon, TypeEffectivenessDetails } from './types/pokemon';
import { calculateTypeEffectiveness } from './utils/weakness';
import { getPokemon } from './utils/api';
import { AlertCircle, RotateCcw } from 'lucide-react';

function App() {
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [effectiveness, setEffectiveness] = useState<TypeEffectivenessDetails | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isLoadingWeaknesses, setIsLoadingWeaknesses] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch Pokemon function
  const fetchPokemon = async (query: string) => {
    if (!query) return;
    setIsLoading(true);
    setError(null);

    try {
      const data = await getPokemon(query);
      setPokemon(data);
      
      // Perform secondary fetch to get type damage relations for weaknesses, resistances, immunities
      setIsLoadingWeaknesses(true);
      const types = data.types.map((t) => ({
        name: t.type.name,
        url: t.type.url,
      }));
      
      const calculated = await calculateTypeEffectiveness(types);
      setEffectiveness(calculated);
    } catch (err: any) {
      setPokemon(null);
      setEffectiveness(null);
      setError(err.message || 'Something went wrong.');
    } finally {
      setIsLoading(false);
      setIsLoadingWeaknesses(false);
    }
  };

  // Fetch a random Pokemon
  const handleRandomize = () => {
    // PokeAPI has Pokemon from ID 1 up to 1025 (Gen 9)
    const randomId = Math.floor(Math.random() * 1025) + 1;
    fetchPokemon(String(randomId));
  };

  // Load a default Pokemon on mount (Pikachu)
  useEffect(() => {
    const loadDefaultPokemon = async () => {
      await fetchPokemon('25');
    };

    void loadDefaultPokemon();
  }, []);

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-indigo-950 text-slate-100 flex flex-col justify-between selection:bg-indigo-500/30">
      
      {/* Header section */}
      <header className="w-full max-w-4xl mx-auto px-4 pt-12 pb-6 text-center animate-fade-in">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-4 shadow-lg shadow-indigo-500/5">
          Pokédex Database
        </div>
        <h1 className="text-4xl md:text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-indigo-200 via-indigo-400 to-indigo-200 tracking-tight drop-shadow-sm mb-3">
          PokéSearch
        </h1>
        <p className="text-sm md:text-base text-slate-400 max-w-lg mx-auto font-medium leading-relaxed">
          Search by name or ID to analyze types, stats, and calculated dual-type weaknesses.
        </p>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col justify-start py-4">
        
        {/* Search Bar */}
        <SearchBar
          onSearch={fetchPokemon}
          onRandom={handleRandomize}
          isLoading={isLoading}
          initialValue=""
        />

        {/* Loading State */}
        {isLoading && (
          <div className="w-full max-w-4xl mx-auto px-4 py-6">
            <div className="bg-slate-900/40 backdrop-blur-2xl rounded-3xl border border-slate-700/30 p-6 md:p-8 animate-pulse grid grid-cols-1 md:grid-cols-12 gap-8">
              {/* Left Skeleton */}
              <div className="md:col-span-5 flex flex-col items-center">
                <div className="h-6 w-20 bg-slate-800/60 rounded-full mb-4" />
                <div className="h-10 w-48 bg-slate-800/60 rounded-xl mb-4" />
                <div className="flex gap-2 mb-8">
                  <div className="h-7 w-20 bg-slate-800/60 rounded-lg" />
                  <div className="h-7 w-20 bg-slate-800/60 rounded-lg" />
                </div>
                <div className="w-48 h-48 rounded-full bg-slate-800/60 mb-6" />
                <div className="grid grid-cols-2 gap-4 w-full max-w-xs">
                  <div className="h-16 bg-slate-800/60 rounded-2xl" />
                  <div className="h-16 bg-slate-800/60 rounded-2xl" />
                </div>
              </div>
              
              {/* Right Skeleton */}
              <div className="md:col-span-7 flex flex-col justify-between gap-6">
                <div className="bg-slate-950/20 border border-slate-800/40 rounded-2xl p-5 md:p-6 space-y-4">
                  <div className="h-6 w-32 bg-slate-800/60 rounded-md mb-2" />
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="space-y-2">
                      <div className="flex justify-between">
                        <div className="h-4 w-16 bg-slate-800/60 rounded" />
                        <div className="h-4 w-8 bg-slate-800/60 rounded" />
                      </div>
                      <div className="h-2.5 w-full bg-slate-800/40 rounded-full" />
                    </div>
                  ))}
                </div>
                
                <div className="bg-slate-950/20 border border-slate-800/40 rounded-2xl p-5 md:p-6 space-y-4">
                  <div className="h-6 w-40 bg-slate-800/60 rounded-md mb-2" />
                  <div className="flex flex-wrap gap-2">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="h-7 w-16 bg-slate-800/60 rounded-lg" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Error State */}
        {error && !isLoading && (
          <div className="w-full max-w-2xl mx-auto px-4 py-8 animate-scale-in">
            <div className="bg-rose-500/10 border border-rose-500/30 rounded-3xl p-8 text-center shadow-xl shadow-rose-950/20 backdrop-blur-xl relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-rose-500 to-transparent" />
              <AlertCircle className="w-14 h-14 text-rose-500 mx-auto mb-4 drop-shadow-[0_0_8px_rgba(239,68,68,0.3)]" />
              <h2 className="text-xl font-bold text-slate-100 mb-2">Pokémon Not Found</h2>
              <p className="text-slate-400 text-sm max-w-md mx-auto
               mb-6">
                {error}
              </p>
              <button
                onClick={handleRandomize}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold rounded-2xl border border-slate-700/60 hover:border-slate-600 transition-all duration-200 shadow-md active:scale-[0.98]"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Try a Random Pokémon</span>
              </button>
            </div>
          </div>
        )}

        {/* Success Card State */}
        {pokemon && effectiveness && !isLoading && !error && (
          <PokemonCard
            pokemon={pokemon}
            weaknesses={effectiveness.weaknesses}
            resistances={effectiveness.resistances}
            immunities={effectiveness.immunities}
            isLoadingWeaknesses={isLoadingWeaknesses}
          />
        )}

      </main>

      {/* Footer section */}
      <footer className="w-full text-center py-8 text-xs text-slate-500 border-t border-slate-900 mt-12 bg-slate-950/20 backdrop-blur-md">
        <p className="mb-1 font-medium">
          Powered by{' '}
          <a
            href="https://pokeapi.co/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-indigo-400 underline decoration-indigo-500/30 hover:decoration-indigo-500 transition-all duration-200"
          >
            PokeAPI
          </a>
        </p>
        <p className="text-slate-600 font-mono">
          &copy; {new Date().getFullYear()} PokéSearch • Built with React & Tailwind v4
        </p>
      </footer>
    </div>
  );
}

export default App;
