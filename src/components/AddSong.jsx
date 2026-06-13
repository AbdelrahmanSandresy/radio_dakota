import { useState } from 'react'
import { usePlaylist } from '../contexts/PlaylistContext'
import './AddSong.css'

const EMPTY = { title: '', artist: '', duration: '', url: '' }

export default function AddSong() {
  const { addSong, loading } = usePlaylist()
  const [open, setOpen] = useState(false)
  const [fields, setFields] = useState(EMPTY)

  function handleChange(e) {
    setFields((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const { title, artist, duration, url } = fields
    if (!title.trim() || !artist.trim() || !duration || !url.trim()) return
    await addSong({ title: title.trim(), artist: artist.trim(), duration, url: url.trim() })
    setFields(EMPTY)
    setOpen(false)
  }

  function handleCancel() {
    setFields(EMPTY)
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
            name="title"
            value={fields.title}
            onChange={handleChange}
            placeholder="Song title"
            autoFocus
            required
          />
          <input
            className="add-song-input"
            type="text"
            name="artist"
            value={fields.artist}
            onChange={handleChange}
            placeholder="Artist"
            required
          />
          <input
            className="add-song-input"
            type="number"
            name="duration"
            value={fields.duration}
            onChange={handleChange}
            placeholder="Duration (seconds)"
            min="1"
            required
          />
          <input
            className="add-song-input"
            type="url"
            name="url"
            value={fields.url}
            onChange={handleChange}
            placeholder="Song URL"
            required
          />
          <div className="add-song-actions">
            <button className="add-song-submit" type="submit" disabled={loading}>
              {loading ? '…' : 'Add'}
            </button>
            <button className="add-song-cancel" type="button" onClick={handleCancel}>
              ✕
            </button>
          </div>
        </form>
      )}
    </div>
  )
}
