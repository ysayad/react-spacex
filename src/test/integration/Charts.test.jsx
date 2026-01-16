import { describe, it, expect, vi, beforeEach, beforeAll } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import Dashboard from '../../components/Dashboard'
import { mockLaunches } from '../mocks/launchesData'

// Mock de ResizeObserver pour Recharts - doit être une classe
beforeAll(() => {
  global.ResizeObserver = class ResizeObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
})

// Mock du module API
vi.mock('../../services/spacexApi', () => ({
  fetchLaunches: vi.fn()
}))

import { fetchLaunches } from '../../services/spacexApi'

describe('Charts - Tests d\'intégration', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('le Dashboard charge et affiche les trois graphiques', async () => {
    fetchLaunches.mockResolvedValue(mockLaunches)

    render(
      <BrowserRouter>
        <Dashboard />
      </BrowserRouter>
    )

    // Vérifier l'état de chargement
    expect(screen.getByText(/Chargement/i)).toBeInTheDocument()

    // Attendre le chargement
    await waitFor(() => {
      expect(screen.getByText('Statistiques des lancements SpaceX')).toBeInTheDocument()
    })

    // Vérifier que les titres des graphiques sont présents
    expect(screen.getByText('Nombre de lancements par année')).toBeInTheDocument()
    expect(screen.getByText('Répartition des statuts de lancement')).toBeInTheDocument()
    expect(screen.getByText('Évolution cumulative des lancements')).toBeInTheDocument()
  })

  it('le Dashboard gère les erreurs API correctement', async () => {
    fetchLaunches.mockRejectedValue(new Error('API indisponible'))

    render(
      <BrowserRouter>
        <Dashboard />
      </BrowserRouter>
    )

    await waitFor(() => {
      expect(screen.getByText(/Erreur: API indisponible/i)).toBeInTheDocument()
    })
  })

  it('le Dashboard affiche le bon nombre de conteneurs de graphiques', async () => {
    fetchLaunches.mockResolvedValue(mockLaunches)

    render(
      <BrowserRouter>
        <Dashboard />
      </BrowserRouter>
    )

    await waitFor(() => {
      expect(screen.getByText('Statistiques des lancements SpaceX')).toBeInTheDocument()
    })

    // Vérifier que les 3 graphiques sont présents via leurs titres
    const chartTitles = screen.getAllByRole('heading', { level: 3 })
    expect(chartTitles.length).toBe(3)
  })
})
