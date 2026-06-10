import { createContext, useContext, useState } from 'react'

const PlaylistContext = createContext(null)

const SEED_SONGS = [
  'Bohemian Rhapsody – Queen',
  'Blinding Lights – The Weeknd',
  'Levitating – Dua Lipa',
  'Stay – Justin Bieber & The Kid LAROI',
]

export function PlaylistProvider({ children }) {
  const [queue, setQueue] = useState(SEED_SONGS)

  const nowPlaying = queue[0] ?? null

  function addSong(title) {
    setQueue((prev) => [...prev, title])
  }

  function skipSong() {
    setQueue((prev) => prev.slice(1))
  }

  function deleteSong(index) {
    setQueue((prev) => prev.filter((_, i) => i !== index))
  }

  return (
    <PlaylistContext.Provider value={{ nowPlaying, queue, addSong, skipSong, deleteSong }}>
      {children}
    </PlaylistContext.Provider>
  )
}

export function usePlaylist() {
  return useContext(PlaylistContext)
}
