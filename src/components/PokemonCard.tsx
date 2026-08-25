import type { PokemonListItem } from '../types/pokemon'

interface PokemonCardProps {
  pokemon: PokemonListItem
  onSelect: (name: string) => void
}

const SPRITE_BASE =
  'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon'

function getIdFromUrl(url: string): string | undefined {
  return url.split('/').filter(Boolean).pop()
}

export function PokemonCard({ pokemon, onSelect }: PokemonCardProps) {
  const id = getIdFromUrl(pokemon.url)

  return (
    <button
      type="button"
      className="pokemon-card"
      onClick={() => onSelect(pokemon.name)}
    >
      {id ? (
        <img
          className="pokemon-card__image"
          src={`${SPRITE_BASE}/${id}.png`}
          alt={`${pokemon.name} sprite`}
          width={96}
          height={96}
          loading="lazy"
        />
      ) : (
        <span className="pokemon-card__placeholder" aria-hidden="true" />
      )}
      <span className="pokemon-card__name">{pokemon.name}</span>
      {id && <span className="pokemon-card__id">#{id.padStart(3, '0')}</span>}
    </button>
  )
}