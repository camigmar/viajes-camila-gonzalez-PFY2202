import '@testing-library/jest-dom'
import { server } from '../mocks/server.js'

// Inicia MSW antes de las pruebas; falla si una petición no tiene handler
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }))

// Deja los handlers originales después de cada prueba
afterEach(() => server.resetHandlers())

// Apaga MSW al terminar
afterAll(() => server.close())
