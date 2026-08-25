import { useCallback, useMemo, useReducer } from 'react'
import { fetchPokemonList } from './api/pokemon'
import { ErrorState } from './components/ErrorState'
import { LoadingState } from './components/LoadingState'
import { PokemonList } from './components/PokemonList'
import { PokemonModal } from './components/PokemonModal'
import { SearchBar } from './components/SearchBar'
import { useFetch } from './hooks/useFetch'
import { useTheme } from './hooks/useTheme'
import {
  initialPokemonState,
  pokemonReducer,
} from './reducers/pokemonReducer'
import './App.css'

function App() {
  const [state, dispatch] = useReducer(pokemonReducer, initialPokemonState)
  const { theme, toggleTheme } = useTheme()

  const fetcher = useCallback(() => fetchPokemonList(state.page), [state.page])
  const { state: fetchState, refetch } = useFetch(fetcher)

  const filtered = useMemo(() => {
    if (fetchState.status !== 'success') return []
    const query = state.search.trim().toLowerCase()
    if (query === '') return fetchState.data.results
    return fetchState.data.results.filter((item) =>
      item.name.toLowerCase().includes(query),
    )
  }, [fetchState, state.search])

  const hasNext = fetchState.status === 'success' && fetchState.data.next !== null
  const hasPrevious = state.page > 0

  return (
    <div className="app">
      <div className="app__shell">
        <header className="app__hero">
          <div className="app__header">
            <div>
              <p className="app__eyebrow">Pocket monster archive</p>
              <h1 className="app__title">PokéExplorer</h1>
            </div>
            <button
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? 'Dark mode' : 'Light mode'}
            </button>
          </div>

          <p className="app__subtitle">
            Discover, collect, and browse your favorite creatures from every region.
          </p>

          <div className="app__summary" aria-label="Pokémon overview">
            <div className="summary-pill">
              <span>Visible</span>
              <strong>{fetchState.status === 'success' ? filtered.length : 0}</strong>
            </div>
            <div className="summary-pill">
              <span>Region</span>
              <strong>Kanto</strong>
            </div>
            <div className="summary-pill">
              <span>Page</span>
              <strong>{state.page + 1}</strong>
            </div>
          </div>
        </header>

        <main className="app__main">
          <SearchBar
            value={state.search}
            onChange={(value) => dispatch({ type: 'SET_SEARCH', payload: value })}
            onReset={() => dispatch({ type: 'RESET_SEARCH' })}
          />

          {fetchState.status === 'loading' && <LoadingState />}

          {fetchState.status === 'error' && (
            <ErrorState message={fetchState.error.message} onRetry={refetch} />
          )}

          {fetchState.status === 'success' && (
            <PokemonList
              pokemon={filtered}
              onSelect={(name) => dispatch({ type: 'SELECT_POKEMON', payload: name })}
            />
          )}

          {fetchState.status === 'success' && (
            <nav className="pagination" aria-label="Pokémon pages">
              <button
                type="button"
                className="btn btn--ghost"
                disabled={!hasPrevious}
                onClick={() => dispatch({ type: 'SET_PAGE', payload: state.page - 1 })}
              >
                Previous
              </button>
              <span>Page {state.page + 1}</span>
              <button
                type="button"
                className="btn btn--ghost"
                disabled={!hasNext}
                onClick={() => dispatch({ type: 'SET_PAGE', payload: state.page + 1 })}
              >
                Next
              </button>
            </nav>
          )}
        </main>
      </div>

      {state.selectedPokemon !== null && (
        <PokemonModal
          name={state.selectedPokemon}
          isOpen={true}
          onClose={() => dispatch({ type: 'CLOSE_MODAL' })}
        />
      )}
    </div>
  )
}

export default App