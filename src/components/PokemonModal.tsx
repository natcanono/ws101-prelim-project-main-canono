import { useCallback, useEffect, useRef } from 'react'
import { fetchPokemonDetails } from '../api/pokemon'
import { useFetch } from '../hooks/useFetch'
import { LoadingState } from './LoadingState'
import { ErrorState } from './ErrorState'

interface PokemonModalProps {
  name: string
  isOpen: boolean
  onClose: () => void
}

export function PokemonModal({ name, isOpen, onClose }: PokemonModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const fetcher = useCallback(() => fetchPokemonDetails(name), [name])
  const { state, refetch } = useFetch(fetcher)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (isOpen && !dialog.open) dialog.showModal()
    if (!isOpen && dialog.open) dialog.close()
  }, [isOpen])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    const handleClose = () => onClose()
    dialog.addEventListener('close', handleClose)
    return () => dialog.removeEventListener('close', handleClose)
  }, [onClose])

  const artwork =
    state.status === 'success'
      ? state.data.sprites.other['official-artwork'].front_default ??
        state.data.sprites.front_default
      : null

  return (
    <dialog ref={dialogRef} className="modal" aria-labelledby="modal-title">
      <div className="modal__header">
        <h2 id="modal-title">{name}</h2>
        <button
          type="button"
          className="modal__close"
          onClick={onClose}
          aria-label="Close modal"
        >
          ×
        </button>
      </div>

      {state.status === 'loading' && <LoadingState />}

      {state.status === 'error' && (
        <ErrorState message={state.error.message} onRetry={refetch} />
      )}

      {state.status === 'success' && (
        <div className="modal__body">
          {artwork ? (
            <img
              className="modal__artwork"
              src={artwork}
              alt={`${name} artwork`}
              width={475}
              height={475}
            />
          ) : (
            <p>No image available.</p>
          )}

          <ul className="modal__stats">
            <li>
              <strong>ID:</strong> #{String(state.data.id).padStart(3, '0')}
            </li>
            <li>
              <strong>Height:</strong> {(state.data.height / 10).toFixed(1)} m
            </li>
            <li>
              <strong>Weight:</strong> {(state.data.weight / 10).toFixed(1)} kg
            </li>
            <li>
              <strong>Base experience:</strong> {state.data.base_experience}
            </li>
          </ul>

          <div className="modal__types">
            {state.data.types.map((entry) => (
              <span key={entry.slot} className="modal__type">
                {entry.type.name}
              </span>
            ))}
          </div>
        </div>
      )}
    </dialog>
  )
}