import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import LaunchList from '../../components/LaunchList'
import { mockLaunches } from '../mocks/launchesData'

// Mock du module API
vi.mock('../../services/spacexApi', () => ({
  fetchLaunches: vi.fn()
}))

import { fetchLaunches } from '../../services/spacexApi'

describe('LaunchList - Tests d\'intégration', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('affiche la liste des lancements après chargement', async () => {
    fetchLaunches.mockResolvedValue(mockLaunches)

    render(
      <BrowserRouter>
        <LaunchList />
      </BrowserRouter>
    )

    // Vérifier l'état de chargement
    expect(screen.getByText(/Chargement/i)).toBeInTheDocument()

    // Attendre que les données soient chargées
    await waitFor(() => {
      expect(screen.getByText('FalconSat')).toBeInTheDocument()
    })

    // Vérifier que plusieurs lancements sont affichés
    expect(screen.getByText('DemoSat')).toBeInTheDocument()
    expect(screen.getByText('RatSat')).toBeInTheDocument()
    expect(screen.getByText('5 lancements au total')).toBeInTheDocument()
  })

  it('affiche un message d\'erreur si l\'API échoue', async () => {
    fetchLaunches.mockRejectedValue(new Error('Erreur réseau'))

    render(
      <BrowserRouter>
        <LaunchList />
      </BrowserRouter>
    )

    await waitFor(() => {
      expect(screen.getByText(/Erreur: Erreur réseau/i)).toBeInTheDocument()
    })
  })

  it('affiche les liens de navigation vers les détails', async () => {
    fetchLaunches.mockResolvedValue(mockLaunches)

    render(
      <BrowserRouter>
        <LaunchList />
      </BrowserRouter>
    )

    await waitFor(() => {
      expect(screen.getByText('FalconSat')).toBeInTheDocument()
    })

    // Vérifier que les cartes sont des liens
    const links = screen.getAllByRole('link')
    expect(links.length).toBeGreaterThan(0)
    expect(links[0]).toHaveAttribute('href', expect.stringContaining('/launch/'))
  })
})
