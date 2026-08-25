import type { PokemonListItem } from '../types/pokemon'
import { PokemonCard } from './PokemonCard'

interface PokemonListProps {
  pokemon: PokemonListItem[]
  onSelect: (name: string) => void
}

export function PokemonList({ pokemon, onSelect }: PokemonListProps) {
  if (pokemon.length === 0) {
    return (
      <p className="empty-state" role="status">
        No Pokémon match your search.
      </p>
    )
  }

  return (
    <ul className="pokemon-list">
      {pokemon.map((item) => (
        <li key={item.name}>
          <PokemonCard pokemon={item} onSelect={onSelect} />
        </li>
      ))}
    </ul>
  )
}