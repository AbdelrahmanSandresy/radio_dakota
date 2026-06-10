import { usePlaylist } from '../contexts/PlaylistContext'
import { useAuth } from '../contexts/AuthContext'
import './NowPlaying.css'

export default function NowPlaying() {
  const { nowPlaying, skipSong } = usePlaylist()
  const { isInstructor } = useAuth()

  return (
    <div className="now-playing-card">
      <div className="now-playing-label">Now playing</div>
      <div className="now-playing-song">{nowPlaying ?? 'Nothing in queue'}</div>
      {isInstructor && nowPlaying && (
        <button className="skip-btn" onClick={skipSong}>
          Skip ⏭
        </button>
      )}
    </div>
  )
}
