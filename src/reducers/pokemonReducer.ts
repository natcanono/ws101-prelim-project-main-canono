export type PokemonState = {
  search: string
  selectedPokemon: string | null
  page: number
}

export type PokemonAction =
  | { type: 'SET_SEARCH'; payload: string }
  | { type: 'RESET_SEARCH' }
  | { type: 'SELECT_POKEMON'; payload: string }
  | { type: 'CLOSE_MODAL' }
  | { type: 'SET_PAGE'; payload: number }

export const initialPokemonState: PokemonState = {
  search: '',
  selectedPokemon: null,
  page: 0,
}

export function pokemonReducer(state: PokemonState, action: PokemonAction): PokemonState {
  switch (action.type) {
    case 'SET_SEARCH':
      return { ...state, search: action.payload }
    case 'RESET_SEARCH':
      return { ...state, search: '' }
    case 'SELECT_POKEMON':
      return { ...state, selectedPokemon: action.payload }
    case 'CLOSE_MODAL':
      return { ...state, selectedPokemon: null }
    case 'SET_PAGE':
      return { ...state, page: action.payload }
    default:
      return state
  }
}