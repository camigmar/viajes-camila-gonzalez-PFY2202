import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import Destinos from './Destinos.jsx'
import { destinos } from '../mocks/data.js'

test('muestra los destinos que entrega el mock', async () => {
  render(
    <MemoryRouter>
      <Destinos />
    </MemoryRouter>,
  )

  // Espera más que los 700 ms del mock
  await screen.findByText(`${destinos.length} destinos`, {}, { timeout: 3000 })

  // Cada destino aparece con su nombre
  destinos.forEach(({ nombre }) => {
    expect(screen.getByRole('heading', { name: nombre })).toBeInTheDocument()
  })
})
