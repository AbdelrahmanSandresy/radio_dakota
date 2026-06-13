import { usePlaylist } from '../contexts/PlaylistContext'
import { useAuth } from '../contexts/AuthContext'
import './NowPlaying.css'

export default function NowPlaying() {
  const { nowPlaying, skipSong, loading } = usePlaylist()
  const { isInstructor } = useAuth()

  const label = nowPlaying
    ? `${nowPlaying.title} – ${nowPlaying.artist}`
    : 'Nothing in queue'

  return (
    <div className="now-playing-card">
      <div className="now-playing-label">Now playing</div>
      <div className="now-playing-song">{label}</div>
      {isInstructor && nowPlaying && (
        <button className="skip-btn" onClick={skipSong} disabled={loading}>
          Skip ⏭
        </button>
      )}
    </div>
  )
}
