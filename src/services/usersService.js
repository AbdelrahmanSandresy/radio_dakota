import api from './api'

export async function getUserByPassword(password) {
  const { data } = await api.get('/users', {
    params: { password: `eq.${password}`, limit: 1 },
    headers: { Accept: 'application/json' },
  })
  return data[0] ?? null
}
