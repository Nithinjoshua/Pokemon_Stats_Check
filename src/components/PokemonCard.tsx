import React from 'react';
import type { Pokemon, WeaknessMultiplier } from '../types/pokemon';
import { Heart, Shield, Zap, Scale, Ruler, AlertCircle } from 'lucide-react';

interface PokemonCardProps {
  pokemon: Pokemon;
  weaknesses: WeaknessMultiplier[];
  resistances: WeaknessMultiplier[];
  immunities: WeaknessMultiplier[];
  isLoadingWeaknesses: boolean;
}

export const typeColorMap: Record<string, { bg: string; text: string; border: string; glow: string; textGlow: string }> = {
  normal: { bg: 'bg-slate-400/20', text: 'text-slate-300', border: 'border-slate-400/30', glow: 'shadow-slate-400/20', textGlow: 'drop-shadow-[0_0_8px_rgba(148,163,184,0.5)]' },
  fire: { bg: 'bg-rose-500/20', text: 'text-rose-400', border: 'border-rose-500/30', glow: 'shadow-rose-500/30', textGlow: 'drop-shadow-[0_0_8px_rgba(244,63,94,0.5)]' },
  water: { bg: 'bg-blue-500/20', text: 'text-blue-400', border: 'border-blue-500/30', glow: 'shadow-blue-500/30', textGlow: 'drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]' },
  electric: { bg: 'bg-amber-400/20', text: 'text-amber-400', border: 'border-amber-400/30', glow: 'shadow-amber-400/35', textGlow: 'drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]' },
  grass: { bg: 'bg-emerald-500/20', text: 'text-emerald-400', border: 'border-emerald-500/30', glow: 'shadow-emerald-500/30', textGlow: 'drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]' },
  ice: { bg: 'bg-cyan-400/20', text: 'text-cyan-400', border: 'border-cyan-400/30', glow: 'shadow-cyan-400/35', textGlow: 'drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]' },
  fighting: { bg: 'bg-red-500/20', text: 'text-red-400', border: 'border-red-500/30', glow: 'shadow-red-500/35', textGlow: 'drop-shadow-[0_0_8px_rgba(239,68,68,0.5)]' },
  poison: { bg: 'bg-purple-500/20', text: 'text-purple-400', border: 'border-purple-500/30', glow: 'shadow-purple-500/30', textGlow: 'drop-shadow-[0_0_8px_rgba(168,85,247,0.5)]' },
  ground: { bg: 'bg-amber-600/20', text: 'text-amber-500', border: 'border-amber-600/30', glow: 'shadow-amber-600/20', textGlow: 'drop-shadow-[0_0_8px_rgba(217,119,6,0.5)]' },
  flying: { bg: 'bg-indigo-400/20', text: 'text-indigo-400', border: 'border-indigo-400/30', glow: 'shadow-indigo-400/35', textGlow: 'drop-shadow-[0_0_8px_rgba(129,140,248,0.5)]' },
  psychic: { bg: 'bg-pink-500/20', text: 'text-pink-400', border: 'border-pink-500/30', glow: 'shadow-pink-500/35', textGlow: 'drop-shadow-[0_0_8px_rgba(236,72,153,0.5)]' },
  bug: { bg: 'bg-lime-500/20', text: 'text-lime-400', border: 'border-lime-500/30', glow: 'shadow-lime-500/35', textGlow: 'drop-shadow-[0_0_8px_rgba(132,204,22,0.5)]' },
  rock: { bg: 'bg-yellow-600/20', text: 'text-yellow-500', border: 'border-yellow-600/30', glow: 'shadow-yellow-600/20', textGlow: 'drop-shadow-[0_0_8px_rgba(202,138,4,0.5)]' },
  ghost: { bg: 'bg-violet-600/20', text: 'text-violet-400', border: 'border-violet-600/30', glow: 'shadow-violet-600/35', textGlow: 'drop-shadow-[0_0_8px_rgba(124,58,237,0.5)]' },
  dragon: { bg: 'bg-violet-500/25', text: 'text-violet-400', border: 'border-violet-500/35', glow: 'shadow-violet-500/40', textGlow: 'drop-shadow-[0_0_8px_rgba(139,92,246,0.5)]' },
  dark: { bg: 'bg-zinc-700/30', text: 'text-zinc-300', border: 'border-zinc-700/40', glow: 'shadow-zinc-700/25', textGlow: 'drop-shadow-[0_0_8px_rgba(63,63,70,0.5)]' },
  steel: { bg: 'bg-zinc-400/20', text: 'text-zinc-300', border: 'border-zinc-400/30', glow: 'shadow-zinc-400/20', textGlow: 'drop-shadow-[0_0_8px_rgba(161,161,170,0.5)]' },
  fairy: { bg: 'bg-pink-400/20', text: 'text-pink-400', border: 'border-pink-400/30', glow: 'shadow-pink-400/35', textGlow: 'drop-shadow-[0_0_8px_rgba(244,114,182,0.5)]' }
};

export const PokemonCard: React.FC<PokemonCardProps> = ({
  pokemon,
  weaknesses,
  resistances,
  immunities,
  isLoadingWeaknesses,
}) => {

  // Format ID to e.g., #0025
  const formatId = (id: number) => {
    return `#${String(id).padStart(4, '0')}`;
  };

  // Capitalize string helper
  const capitalize = (str: string) => {
    return str.charAt(0).toUpperCase() + str.slice(1);
  };

  // Helper for stats rendering
  const statConfig: Record<string, { label: string; icon: React.ReactNode; color: string }> = {
    hp: { label: 'HP', icon: <Heart className="w-4 h-4 text-emerald-400" />, color: 'bg-gradient-to-r from-emerald-500 to-green-400 shadow-[0_0_8px_rgba(52,211,153,0.4)]' },
    attack: { label: 'Attack', icon: <svg className="w-4 h-4 text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>, color: 'bg-gradient-to-r from-rose-500 to-red-400 shadow-[0_0_8px_rgba(248,113,113,0.4)]' },
    defense: { label: 'Defense', icon: <Shield className="w-4 h-4 text-sky-400" />, color: 'bg-gradient-to-r from-sky-500 to-blue-400 shadow-[0_0_8px_rgba(56,189,248,0.4)]' },
    'special-attack': { label: 'Sp. Attack', icon: <svg className="w-4 h-4 text-pink-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>, color: 'bg-gradient-to-r from-pink-500 to-purple-400 shadow-[0_0_8px_rgba(244,114,182,0.4)]' },
    'special-defense': { label: 'Sp. Defense', icon: <svg className="w-4 h-4 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>, color: 'bg-gradient-to-r from-indigo-500 to-sky-400 shadow-[0_0_8px_rgba(99,102,241,0.4)]' },
    speed: { label: 'Speed', icon: <Zap className="w-4 h-4 text-amber-400" />, color: 'bg-gradient-to-r from-amber-500 to-yellow-400 shadow-[0_0_8px_rgba(251,191,36,0.4)]' },
  };

  // Separate weaknesses, resistances, and immunities
  const weaknesses4x = weaknesses.filter(w => w.multiplier === 4);
  const weaknesses2x = weaknesses.filter(w => w.multiplier === 2);
  const resistances025x = resistances.filter(w => w.multiplier === 0.25);
  const resistances05x = resistances.filter(w => w.multiplier === 0.5);

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-6 animate-scale-in">
      <div className="relative bg-slate-900/40 backdrop-blur-2xl rounded-3xl border border-slate-700/40 shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12 gap-8 p-6 md:p-8">
        
        {/* Glow effect matching primary type */}
        <div className={`absolute -top-40 -left-40 w-96 h-96 rounded-full bg-gradient-to-br from-indigo-500/10 to-purple-500/0 blur-3xl pointer-events-none`} />
        
        {/* Left Column: Image and basic details (Types, ID, Name) */}
        <div className="md:col-span-5 flex flex-col items-center text-center">
          {/* Official ID */}
          <span className="text-sm font-bold text-slate-500 tracking-wider mb-1 font-mono uppercase bg-slate-950/40 px-3 py-1 rounded-full border border-slate-800/60">
            {formatId(pokemon.id)}
          </span>

          {/* Name */}
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-100 tracking-tight mb-4 drop-shadow-md">
            {capitalize(pokemon.name)}
          </h1>

          {/* Types Badges */}
          <div className="flex gap-2.5 mb-6">
            {pokemon.types.map((t) => {
              const tName = t.type.name;
              const config = typeColorMap[tName] || typeColorMap.normal;
              return (
                <span
                  key={tName}
                  className={`px-4 py-1.5 rounded-xl border text-sm font-bold tracking-wide uppercase ${config.bg} ${config.text} ${config.border} shadow-lg ${config.glow} transition-transform hover:scale-105 duration-200`}
                >
                  {tName}
                </span>
              );
            })}
          </div>

          {/* High-quality artwork with decorative background circles */}
          <div className="relative w-64 h-64 flex items-center justify-center mb-6 group/img">
            {/* Background glowing rings */}
            <div className={`absolute inset-4 rounded-full border border-dashed border-slate-700/30 group-hover/img:border-indigo-500/25 transition-colors duration-500 animate-spin-slow`} />
            <div className={`absolute inset-8 rounded-full bg-gradient-to-tr from-slate-800/40 to-slate-950/20 group-hover/img:scale-105 transition-transform duration-500`} />
            
            {/* Main artwork image */}
            {pokemon.sprites.other['official-artwork'].front_default ? (
              <img
                src={pokemon.sprites.other['official-artwork'].front_default}
                alt={pokemon.name}
                className="relative z-10 w-52 h-52 object-contain filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.5)] group-hover/img:scale-110 group-hover/img:-translate-y-2 group-hover/img:drop-shadow-[0_15px_25px_rgba(99,102,241,0.25)] transition-all duration-500 ease-out"
                loading="eager"
              />
            ) : (
              <div className="text-slate-500 font-medium z-10 text-center">
                <AlertCircle className="w-12 h-12 mx-auto mb-2 text-slate-600" />
                No Artwork Available
              </div>
            )}
          </div>

          {/* Height and Weight Info Cards */}
          <div className="grid grid-cols-2 gap-4 w-full max-w-xs mt-auto">
            <div className="bg-slate-950/30 border border-slate-800/60 rounded-2xl p-3 flex flex-col items-center">
              <Ruler className="w-5 h-5 text-indigo-400 mb-1" />
              <span className="text-xs text-slate-500 font-medium">Height</span>
              <span className="text-sm font-bold text-slate-200 font-mono mt-0.5">
                {(pokemon.height / 10).toFixed(1)} m
              </span>
            </div>
            <div className="bg-slate-950/30 border border-slate-800/60 rounded-2xl p-3 flex flex-col items-center">
              <Scale className="w-5 h-5 text-indigo-400 mb-1" />
              <span className="text-xs text-slate-500 font-medium">Weight</span>
              <span className="text-sm font-bold text-slate-200 font-mono mt-0.5">
                {(pokemon.weight / 10).toFixed(1)} kg
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Stats and Weaknesses */}
        <div className="md:col-span-7 flex flex-col justify-between gap-6">
          {/* Base Stats Section */}
          <div className="bg-slate-950/20 border border-slate-800/40 rounded-2xl p-5 md:p-6 shadow-inner">
            <h2 className="text-lg font-bold text-slate-200 mb-4 flex items-center gap-2">
              <span className="w-1.5 h-4 bg-indigo-500 rounded-full" />
              Base Stats
            </h2>

            <div className="space-y-4">
              {pokemon.stats.map((statEntry) => {
                const sName = statEntry.stat.name;
                // Only render HP, Attack, Defense, Sp. Attack, Sp. Defense, Speed
                const normalizedKey = sName === 'hp' ? 'hp' : sName === 'attack' ? 'attack' : sName === 'defense' ? 'defense' : sName === 'special-attack' ? 'special-attack' : sName === 'special-defense' ? 'special-defense' : sName === 'speed' ? 'speed' : null;
                if (!normalizedKey) return null;

                const config = statConfig[normalizedKey];
                const value = statEntry.base_stat;
                // Stat maximum is set to 150 for bar styling (capped at 100%)
                const percentage = Math.min((value / 150) * 100, 100);

                return (
                  <div key={sName} className="flex flex-col gap-1.5">
                    <div className="flex justify-between items-center text-sm">
                      <span className="font-semibold text-slate-300 flex items-center gap-2">
                        {config.icon}
                        {config.label}
                      </span>
                      <span className="font-bold text-slate-200 font-mono">{value}</span>
                    </div>
                    <div className="h-2.5 w-full bg-slate-950 rounded-full overflow-hidden border border-slate-800/40">
                      <div
                        className={`h-full rounded-full ${config.color} transition-all duration-1000 ease-out`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Defensive Relations Section */}
          <div className="bg-slate-950/20 border border-slate-800/40 rounded-2xl p-5 md:p-6 shadow-inner flex-1">
            <h2 className="text-lg font-bold text-slate-200 mb-4 flex items-center gap-2">
              <span className="w-1.5 h-4 bg-indigo-500 rounded-full" />
              Defensive Relations
            </h2>

            {isLoadingWeaknesses ? (
              <div className="flex flex-col items-center justify-center py-6 text-slate-400 gap-2">
                <div className="w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
                <span className="text-xs font-semibold">Calculating effectiveness...</span>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Weaknesses */}
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Weaknesses</h3>
                  {weaknesses.length === 0 ? (
                    <p className="text-xs text-slate-500 italic py-1">None</p>
                  ) : (
                    <div className="space-y-2">
                      {weaknesses4x.length > 0 && (
                        <div className="flex items-center gap-3">
                          <span className="w-12 text-[10px] font-extrabold text-center uppercase tracking-wider text-rose-400 bg-rose-500/10 px-1.5 py-0.5 rounded border border-rose-500/20">4x</span>
                          <div className="flex flex-wrap gap-1.5">
                            {weaknesses4x.map((w) => {
                              const config = typeColorMap[w.type] || typeColorMap.normal;
                              return (
                                <span
                                  key={w.type}
                                  className={`px-2.5 py-0.5 rounded-lg border text-[11px] font-bold uppercase ${config.bg} ${config.text} ${config.border} shadow ${config.glow} transition-transform hover:scale-105 duration-200`}
                                >
                                  {w.type}
                                </span>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {weaknesses2x.length > 0 && (
                        <div className="flex items-center gap-3">
                          <span className="w-12 text-[10px] font-extrabold text-center uppercase tracking-wider text-amber-400 bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20">2x</span>
                          <div className="flex flex-wrap gap-1.5">
                            {weaknesses2x.map((w) => {
                              const config = typeColorMap[w.type] || typeColorMap.normal;
                              return (
                                <span
                                  key={w.type}
                                  className={`px-2.5 py-0.5 rounded-lg border text-[11px] font-bold uppercase ${config.bg} ${config.text} ${config.border} shadow ${config.glow} transition-transform hover:scale-105 duration-200`}
                                >
                                  {w.type}
                                </span>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="h-px bg-slate-800/40 my-3" />

                {/* Resistances */}
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Resistances</h3>
                  {resistances.length === 0 ? (
                    <p className="text-xs text-slate-500 italic py-1">None</p>
                  ) : (
                    <div className="space-y-2">
                      {resistances025x.length > 0 && (
                        <div className="flex items-center gap-3">
                          <span className="w-12 text-[10px] font-extrabold text-center uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">0.25x</span>
                          <div className="flex flex-wrap gap-1.5">
                            {resistances025x.map((w) => {
                              const config = typeColorMap[w.type] || typeColorMap.normal;
                              return (
                                <span
                                  key={w.type}
                                  className={`px-2.5 py-0.5 rounded-lg border text-[11px] font-bold uppercase ${config.bg} ${config.text} ${config.border} shadow ${config.glow} transition-transform hover:scale-105 duration-200`}
                                >
                                  {w.type}
                                </span>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {resistances05x.length > 0 && (
                        <div className="flex items-center gap-3">
                          <span className="w-12 text-[10px] font-extrabold text-center uppercase tracking-wider text-teal-400 bg-teal-500/10 px-1.5 py-0.5 rounded border border-teal-500/20">0.5x</span>
                          <div className="flex flex-wrap gap-1.5">
                            {resistances05x.map((w) => {
                              const config = typeColorMap[w.type] || typeColorMap.normal;
                              return (
                                <span
                                  key={w.type}
                                  className={`px-2.5 py-0.5 rounded-lg border text-[11px] font-bold uppercase ${config.bg} ${config.text} ${config.border} shadow ${config.glow} transition-transform hover:scale-105 duration-200`}
                                >
                                  {w.type}
                                </span>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="h-px bg-slate-800/40 my-3" />

                {/* Immunities */}
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Immunities</h3>
                  {immunities.length === 0 ? (
                    <p className="text-xs text-slate-500 italic py-1">None</p>
                  ) : (
                    <div className="flex items-center gap-3">
                      <span className="w-12 text-[10px] font-extrabold text-center uppercase tracking-wider text-sky-400 bg-sky-500/10 px-1.5 py-0.5 rounded border border-sky-500/20">0x</span>
                      <div className="flex flex-wrap gap-1.5">
                        {immunities.map((w) => {
                          const config = typeColorMap[w.type] || typeColorMap.normal;
                          return (
                            <span
                              key={w.type}
                              className={`px-2.5 py-0.5 rounded-lg border text-[11px] font-bold uppercase ${config.bg} ${config.text} ${config.border} shadow ${config.glow} transition-transform hover:scale-105 duration-200`}
                            >
                              {w.type}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
