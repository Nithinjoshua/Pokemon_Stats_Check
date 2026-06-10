export interface PokemonTypeInfo {
  name: string;
  url: string;
}

export interface PokemonTypeEntry {
  slot: number;
  type: PokemonTypeInfo;
}

export interface PokemonStatInfo {
  name: string;
  url: string;
}

export interface PokemonStatEntry {
  base_stat: number;
  effort: number;
  stat: PokemonStatInfo;
}

export interface PokemonSprites {
  other: {
    'official-artwork': {
      front_default: string | null;
    };
  };
}

export interface Pokemon {
  id: number;
  name: string;
  height: number;
  weight: number;
  types: PokemonTypeEntry[];
  stats: PokemonStatEntry[];
  sprites: PokemonSprites;
}

export interface DamageRelations {
  double_damage_from: PokemonTypeInfo[];
  half_damage_from: PokemonTypeInfo[];
  no_damage_from: PokemonTypeInfo[];
  double_damage_to: PokemonTypeInfo[];
  half_damage_to: PokemonTypeInfo[];
  no_damage_to: PokemonTypeInfo[];
}

export interface TypeDetailResponse {
  id: number;
  name: string;
  damage_relations: DamageRelations;
}

export interface WeaknessMultiplier {
  type: string;
  multiplier: number;
}

export interface TypeEffectivenessDetails {
  weaknesses: WeaknessMultiplier[];
  resistances: WeaknessMultiplier[];
  immunities: WeaknessMultiplier[];
}
