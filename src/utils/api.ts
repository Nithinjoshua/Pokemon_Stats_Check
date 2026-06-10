import type { Pokemon, TypeDetailResponse } from '../types/pokemon';

const PRIMARY_BASE_URL = 'https://pokeapi.co/api/v2';
const MIRROR_BASE_URL = 'https://raw.githubusercontent.com/PokeAPI/api-data/master/data/api/v2';

// Flag to remember if the primary API is blocked or offline
let isPrimaryApiBlocked = false;
let pokemonNameMap: Record<string, number> | null = null;

/**
 * Loads the name-to-ID lookup map from the GitHub mirror.
 */
async function loadPokemonNameMap(): Promise<Record<string, number>> {
  if (pokemonNameMap) return pokemonNameMap;

  const response = await fetch(`${MIRROR_BASE_URL}/pokemon/index.json`);
  if (!response.ok) {
    throw new Error('Failed to load Pokémon index from mirror.');
  }
  const data = await response.json();
  const map: Record<string, number> = {};

  for (const item of data.results) {
    // Extract ID from relative URL like "/api/v2/pokemon/25/"
    const parts = item.url.split('/');
    const id = parseInt(parts[parts.length - 2], 10);
    if (!isNaN(id)) {
      map[item.name.toLowerCase()] = id;
    }
  }

  pokemonNameMap = map;
  return map;
}

/**
 * Helper to extract the resource ID from a PokeAPI URL (e.g. /type/12/ or /pokemon/25/).
 */
function extractIdFromUrl(url: string): number | null {
  try {
    const cleanUrl = url.endsWith('/') ? url.slice(0, -1) : url;
    const parts = cleanUrl.split('/');
    const id = parseInt(parts[parts.length - 1], 10);
    return isNaN(id) ? null : id;
  } catch {
    return null;
  }
}

/**
 * Fetches Pokémon details by name or ID.
 * Automatically handles offline/blocked primary API and falls back to GitHub raw data mirror.
 */
export async function getPokemon(query: string): Promise<Pokemon> {
  const cleanQuery = query.trim().toLowerCase().replace(/\s+/g, '-');
  
  if (!isPrimaryApiBlocked) {
    try {
      const response = await fetch(`${PRIMARY_BASE_URL}/pokemon/${cleanQuery}`);
      if (response.status === 404) {
        throw new Error(`Pokémon "${query}" not found.`);
      }
      if (!response.ok) {
        throw new Error('Network response was not ok.');
      }
      return await response.json();
    } catch (err: any) {
      // If it's a 404, propagate the error immediately (don't fallback to mirror)
      if (err.message?.includes('not found')) {
        throw err;
      }
      // Otherwise, assume primary API is blocked or offline
      console.warn('Primary PokeAPI failed, falling back to GitHub mirror.', err);
      isPrimaryApiBlocked = true;
    }
  }

  // Fallback Mirror Logic
  const nameMap = await loadPokemonNameMap();
  let pokemonId: number | null = null;

  // Check if query is an ID
  const parsedId = parseInt(cleanQuery, 10);
  if (!isNaN(parsedId)) {
    pokemonId = parsedId;
  } else {
    // Search by name in map
    pokemonId = nameMap[cleanQuery] || null;
  }

  if (!pokemonId) {
    throw new Error(`Pokémon "${query}" not found in database.`);
  }

  const mirrorResponse = await fetch(`${MIRROR_BASE_URL}/pokemon/${pokemonId}/index.json`);
  if (!mirrorResponse.ok) {
    if (mirrorResponse.status === 404) {
      throw new Error(`Pokémon with ID ${pokemonId} not found.`);
    }
    throw new Error('Failed to fetch Pokémon data from mirror.');
  }

  return await mirrorResponse.json();
}

/**
 * Returns a sorted array of all Pokémon names for autocomplete suggestions.
 * Fetches the name map on first call, then returns from cache.
 */
export async function getAllPokemonNames(): Promise<string[]> {
  const map = await loadPokemonNameMap();
  return Object.keys(map).sort();
}

/**
 * Fetches type details (used for weaknesses) by type URL.
 * Automatically handles offline/blocked primary API and falls back to GitHub raw data mirror.
 */
export async function getTypeDetails(typeUrl: string): Promise<TypeDetailResponse> {
  if (!isPrimaryApiBlocked) {
    try {
      const response = await fetch(typeUrl);
      if (response.ok) {
        return await response.json();
      }
    } catch (err) {
      console.warn('Failed to fetch type details from primary API, trying mirror.', err);
      isPrimaryApiBlocked = true;
    }
  }

  // Fallback Mirror Logic
  const typeId = extractIdFromUrl(typeUrl);
  if (!typeId) {
    throw new Error(`Invalid type URL format: ${typeUrl}`);
  }

  const mirrorResponse = await fetch(`${MIRROR_BASE_URL}/type/${typeId}/index.json`);
  if (!mirrorResponse.ok) {
    throw new Error(`Failed to fetch type details from mirror for ID ${typeId}`);
  }

  return await mirrorResponse.json();
}
