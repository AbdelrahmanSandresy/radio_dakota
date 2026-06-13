import api from './api'

export async function findSong(title, artist) {
  const { data } = await api.get('/songs', {
    params: { title: `eq.${title}`, artist: `eq.${artist}`, limit: 1 },
    headers: { Accept: 'application/json' },
  })
  return data[0] ?? null
}

export async function createSong({ title, artist, duration, url }) {
  const { data } = await api.post(
    '/songs',
    { id: crypto.randomUUID(), title, artist, duration, url, created_at: new Date().toISOString() },
    {
    headers: {
      'Content-Type': 'application/json',
      Prefer: 'return=representation',
    },
  })
  return data[0]
}
