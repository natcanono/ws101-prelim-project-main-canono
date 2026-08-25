import type { PokemonDetails, PokemonListResponse } from '../types/pokemon'

const BASE_URL = 'https://pokeapi.co/api/v2'
const PAGE_SIZE = 20

export function fetchPokemonList(page: number): Promise<PokemonListResponse> {
  const offset = page * PAGE_SIZE
  return fetch(`${BASE_URL}/pokemon?limit=${PAGE_SIZE}&offset=${offset}`).then(
    (response) => handleResponse<PokemonListResponse>(response),
  )
}

export function fetchPokemonDetails(name: string): Promise<PokemonDetails> {
  return fetch(`${BASE_URL}/pokemon/${name}`).then((response) =>
    handleResponse<PokemonDetails>(response),
  )
}

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }
  const data: unknown = await response.json()
  return data as T
}