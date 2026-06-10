import type { TypeDetailResponse, TypeEffectivenessDetails } from '../types/pokemon';
import { getTypeDetails } from './api';

// In-memory cache for type details to avoid duplicate fetches
const typeCache: Record<string, TypeDetailResponse> = {};

export const POKEMON_TYPES = [
  'normal',
  'fire',
  'water',
  'electric',
  'grass',
  'ice',
  'fighting',
  'poison',
  'ground',
  'flying',
  'psychic',
  'bug',
  'rock',
  'ghost',
  'dragon',
  'dark',
  'steel',
  'fairy'
];

/**
 * Fetches type details from PokeAPI, using cache if available.
 */
export async function fetchTypeDetails(typeNameOrUrl: string): Promise<TypeDetailResponse> {
  const cacheKey = typeNameOrUrl.toLowerCase();
  if (typeCache[cacheKey]) {
    return typeCache[cacheKey];
  }

  const url = typeNameOrUrl.startsWith('http')
    ? typeNameOrUrl
    : `https://pokeapi.co/api/v2/type/${cacheKey}`;

  const data = await getTypeDetails(url);
  typeCache[cacheKey] = data;
  return data;
}

/**
 * Calculates complete type effectiveness (weaknesses, resistances, immunities) for a list of Pokemon types.
 */
export async function calculateTypeEffectiveness(
  types: { name: string; url: string }[]
): Promise<TypeEffectivenessDetails> {
  // Fetch details for all types the Pokemon possesses
  const typeDetailsList = await Promise.all(
    types.map((t) => fetchTypeDetails(t.url))
  );

  // Initialize multiplier map with 1.0 for all standard types
  const multipliers: Record<string, number> = {};
  for (const type of POKEMON_TYPES) {
    multipliers[type] = 1.0;
  }

  // Calculate effectiveness product
  for (const typeDetail of typeDetailsList) {
    const relations = typeDetail.damage_relations;

    // Double damage: multiply by 2
    for (const relType of relations.double_damage_from) {
      if (multipliers[relType.name] !== undefined) {
        multipliers[relType.name] *= 2.0;
      }
    }

    // Half damage: multiply by 0.5
    for (const relType of relations.half_damage_from) {
      if (multipliers[relType.name] !== undefined) {
        multipliers[relType.name] *= 0.5;
      }
    }

    // No damage: multiply by 0.0
    for (const relType of relations.no_damage_from) {
      if (multipliers[relType.name] !== undefined) {
        multipliers[relType.name] *= 0.0;
      }
    }
  }

  // Map to details structure
  const allTypes = Object.entries(multipliers).map(([type, multiplier]) => ({
    type,
    multiplier,
  }));

  // Weaknesses: multiplier > 1.0 (2x or 4x)
  const weaknesses = allTypes
    .filter((w) => w.multiplier > 1.0)
    .sort((a, b) => b.multiplier - a.multiplier);

  // Resistances: multiplier < 1.0 and > 0.0 (0.5x or 0.25x)
  const resistances = allTypes
    .filter((w) => w.multiplier < 1.0 && w.multiplier > 0.0)
    .sort((a, b) => a.multiplier - b.multiplier);

  // Immunities: multiplier === 0.0 (0x)
  const immunities = allTypes
    .filter((w) => w.multiplier === 0.0);

  return {
    weaknesses,
    resistances,
    immunities,
  };
}
