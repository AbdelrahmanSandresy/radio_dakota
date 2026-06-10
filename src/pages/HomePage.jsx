import { PlaylistProvider } from '../contexts/PlaylistContext'
import NowPlaying from '../components/NowPlaying'
import Playlist from '../components/Playlist'
import AddSong from '../components/AddSong'
import './HomePage.css'

export default function HomePage() {
  return (
    <PlaylistProvider>
      <div className="home-wrapper">
        <div className="home-card">
          <div className="home-title">Welcome To Radio Dakota</div>
          <div className="home-tagline">Where the hits keep comin</div>
          <NowPlaying />
          <div className="home-bottom">
            <Playlist />
            <AddSong />
          </div>
        </div>
      </div>
    </PlaylistProvider>
  )
}
