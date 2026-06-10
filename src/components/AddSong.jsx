import { useState } from 'react'
import { usePlaylist } from '../contexts/PlaylistContext'
import './AddSong.css'

export default function AddSong() {
  const { addSong } = usePlaylist()
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const trimmed = value.trim()
    if (!trimmed) return
    addSong(trimmed)
    setValue('')
    setOpen(false)
  }

  return (
    <div className="add-song-card">
      <div className="add-song-label">Add songs here</div>
      {!open ? (
        <button className="add-song-btn" onClick={() => setOpen(true)} aria-label="Add a song">
          +
        </button>
      ) : (
        <form className="add-song-form" onSubmit={handleSubmit}>
          <input
            className="add-song-input"
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Song name"
            autoFocus
          />
          <div className="add-song-actions">
            <button className="add-song-submit" type="submit">Add</button>
            <button
              className="add-song-cancel"
              type="button"
              onClick={() => { setOpen(false); setValue('') }}
            >
              ✕
            </button>
          </div>
        </form>
      )}
    </div>
  )
}
