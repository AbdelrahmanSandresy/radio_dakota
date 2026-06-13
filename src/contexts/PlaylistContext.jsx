import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { useAuth } from './AuthContext'
import { getQueue, addToQueue, removeFromQueue } from '../services/playlistService'
import { findSong, createSong } from '../services/songsService'

const PlaylistContext = createContext(null)

export function PlaylistProvider({ children }) {
  const { userId } = useAuth()
  const [queue, setQueue] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchQueue = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const rows = await getQueue()
      // Shape: { id (playlist row), songs: { id, title, artist, ... }, position, ... }
      setQueue(rows.map((row) => ({
        playlistId: row.id,
        title: row.songs.title,
        artist: row.songs.artist,
        duration: row.songs.duration,
        url: row.songs.url,
        position: row.position,
      })))
    } catch (err) {
      setError(err.message ?? 'Failed to load queue')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchQueue()
  }, [fetchQueue])

  const nowPlaying = queue[0] ?? null

  async function addSong({ title, artist, duration, url }) {
    setLoading(true)
    setError(null)
    try {
      let song = await findSong(title, artist)
      if (!song) {
        song = await createSong({ title, artist, duration: Number(duration), url })
      }
      const nextPosition = queue.length > 0 ? queue[queue.length - 1].position + 1 : 1
      await addToQueue({ songId: song.id, requestedBy: userId, position: nextPosition })
      await fetchQueue()
    } catch (err) {
      setError(err.message ?? 'Failed to add song')
      setLoading(false)
    }
  }

  async function skipSong() {
    if (!nowPlaying) return
    setLoading(true)
    setError(null)
    try {
      await removeFromQueue(nowPlaying.playlistId)
      await fetchQueue()
    } catch (err) {
      setError(err.message ?? 'Failed to skip song')
      setLoading(false)
    }
  }

  async function deleteSong(playlistRowId) {
    setLoading(true)
    setError(null)
    try {
      await removeFromQueue(playlistRowId)
      await fetchQueue()
    } catch (err) {
      setError(err.message ?? 'Failed to delete song')
      setLoading(false)
    }
  }

  return (
    <PlaylistContext.Provider value={{ nowPlaying, queue, addSong, skipSong, deleteSong, loading, error }}>
      {children}
    </PlaylistContext.Provider>
  )
}

export function usePlaylist() {
  return useContext(PlaylistContext)
}
