import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import LaunchDetail from '../../components/LaunchDetail'
import { mockSingleLaunch } from '../mocks/launchesData'

// Mock du module API
vi.mock('../../services/spacexApi', () => ({
  fetchLaunchById: vi.fn()
}))

import { fetchLaunchById } from '../../services/spacexApi'

describe('LaunchDetail - Tests d\'intégration', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('affiche les détails complets d\'un lancement', async () => {
    fetchLaunchById.mockResolvedValue(mockSingleLaunch)

    render(
      <MemoryRouter initialEntries={['/launch/5eb87cd9ffd86e000604b32a']}>
        <Routes>
          <Route path="/launch/:id" element={<LaunchDetail />} />
        </Routes>
      </MemoryRouter>
    )

    // Vérifier l'état de chargement
    expect(screen.getByText(/Chargement/i)).toBeInTheDocument()

    // Attendre le chargement des données
    await waitFor(() => {
      expect(screen.getByText('FalconSat')).toBeInTheDocument()
    })

    // Vérifier les informations affichées
    expect(screen.getByText('Échec')).toBeInTheDocument()
    expect(screen.getByText(/Engine failure/i)).toBeInTheDocument()
    expect(screen.getByText(/Numéro de vol/i)).toBeInTheDocument()
  })

  it('affiche les liens externes quand disponibles', async () => {
    fetchLaunchById.mockResolvedValue(mockSingleLaunch)

    render(
      <MemoryRouter initialEntries={['/launch/5eb87cd9ffd86e000604b32a']}>
        <Routes>
          <Route path="/launch/:id" element={<LaunchDetail />} />
        </Routes>
      </MemoryRouter>
    )

    await waitFor(() => {
      expect(screen.getByText('FalconSat')).toBeInTheDocument()
    })

    // Vérifier les liens externes
    expect(screen.getByText(/Vidéo/i)).toBeInTheDocument()
    expect(screen.getByText(/Article/i)).toBeInTheDocument()
    expect(screen.getByText(/Wikipedia/i)).toBeInTheDocument()
  })

  it('affiche un message d\'erreur si le lancement n\'existe pas', async () => {
    fetchLaunchById.mockRejectedValue(new Error('Lancement non trouvé'))

    render(
      <MemoryRouter initialEntries={['/launch/invalid-id']}>
        <Routes>
          <Route path="/launch/:id" element={<LaunchDetail />} />
        </Routes>
      </MemoryRouter>
    )

    await waitFor(() => {
      expect(screen.getByText(/Erreur/i)).toBeInTheDocument()
    })
  })
})
