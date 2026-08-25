export interface PokemonListResponse {
  count: number
  next: string | null
  previous: string | null
  results: PokemonListItem[]
}

export interface PokemonListItem {
  name: string
  url: string
}

export interface PokemonDetails {
  name: string
  id: number
  height: number
  weight: number
  base_experience: number
  sprites: PokemonSprites
  types: PokemonType[]
}

export interface PokemonSprites {
  front_default: string | null
  other: PokemonOtherSprites
}

export interface PokemonOtherSprites {
  'official-artwork': {
    front_default: string | null
  }
}

export interface PokemonType {
  slot: number
  type: {
    name: string
  }
}