import api from './api'

export async function getQueue() {
  const { data } = await api.get('/playlist', {
    params: {
      select: '*,songs(*)',
      status: 'eq.queued',
      order: 'position.asc',
    },
    headers: { Accept: 'application/json' },
  })
  return data
}

export async function addToQueue({ songId, requestedBy, position }) {
  const { data } = await api.post(
    '/playlist',
    {
      id: crypto.randomUUID(),
      song_id: songId,
      requested_by: requestedBy,
      position,
      status: 'queued',
      created_at: new Date().toISOString(),
    },
    {
      headers: {
        'Content-Type': 'application/json',
        Prefer: 'return=representation',
      },
    }
  )
  return data[0]
}

export async function removeFromQueue(playlistRowId) {
  await api.delete('/playlist', {
    params: { id: `eq.${playlistRowId}` },
  })
}
