export function LoadingState() {
  return (
    <div className="loading-state" role="status">
      <span className="spinner" aria-hidden="true" />
      <p>Loading Pokémon…</p>
    </div>
  )
}