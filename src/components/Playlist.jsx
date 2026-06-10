import { usePlaylist } from '../contexts/PlaylistContext'
import { useAuth } from '../contexts/AuthContext'
import './Playlist.css'

export default function Playlist() {
  const { queue, deleteSong } = usePlaylist()
  const { isInstructor } = useAuth()

  return (
    <div className="playlist-card">
      <div className="playlist-label">Playlist</div>
      <ul className="playlist-list">
        {queue.map((song, i) => (
          <li key={i} className="playlist-item">
            <span>· {song}</span>
            {isInstructor && (
              <button className="delete-btn" onClick={() => deleteSong(i)} title="Remove song">
                ✕
              </button>
            )}
          </li>
        ))}
        {queue.length === 0 && (
          <li className="playlist-empty">Queue is empty</li>
        )}
      </ul>
    </div>
  )
}
