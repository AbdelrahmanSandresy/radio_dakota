import { usePlaylist } from '../contexts/PlaylistContext'
import { useAuth } from '../contexts/AuthContext'
import './Playlist.css'

export default function Playlist() {
  const { queue, deleteSong, loading, error } = usePlaylist()
  const { isInstructor } = useAuth()

  return (
    <div className="playlist-card">
      <div className="playlist-label">Playlist</div>
      {error && <div className="playlist-error">{error}</div>}
      <ul className="playlist-list">
        {queue.map((song) => (
          <li key={song.playlistId} className="playlist-item">
            <span>· {song.title} – {song.artist}</span>
            {isInstructor && (
              <button
                className="delete-btn"
                onClick={() => deleteSong(song.playlistId)}
                disabled={loading}
                title="Remove song"
              >
                ✕
              </button>
            )}
          </li>
        ))}
        {queue.length === 0 && !loading && (
          <li className="playlist-empty">Queue is empty</li>
        )}
        {loading && <li className="playlist-empty">Loading…</li>}
      </ul>
    </div>
  )
}
