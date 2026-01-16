const BASE_URL = 'https://api.spacexdata.com/v4'

export async function fetchLaunches() {
  const response = await fetch(`${BASE_URL}/launches`)
  if (!response.ok) {
    throw new Error('Erreur lancements')
  }
  return response.json()
}

export async function fetchLaunchById(id) {
  const response = await fetch(`${BASE_URL}/launches/${id}`)
  if (!response.ok) {
    throw new Error('Erreur lancement')
  }
  return response.json()
}

export async function fetchRocket(id) {
  const response = await fetch(`${BASE_URL}/rockets/${id}`)
  if (!response.ok) {
    throw new Error('Erreur fusée')
  }
  return response.json()
}
