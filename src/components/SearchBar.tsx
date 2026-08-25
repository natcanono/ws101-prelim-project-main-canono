import type { ChangeEvent } from 'react'

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  onReset: () => void
}

export function SearchBar({ value, onChange, onReset }: SearchBarProps) {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.value)
  }

  return (
    <div className="search-bar">
      <label className="visually-hidden" htmlFor="pokemon-search">
        Search Pokémon
      </label>
      <input
        id="pokemon-search"
        type="search"
        placeholder="Search Pokémon…"
        value={value}
        onChange={handleChange}
        autoComplete="off"
      />
      {value !== '' && (
        <button type="button" className="btn btn--ghost" onClick={onReset}>
          Clear
        </button>
      )}
    </div>
  )
}