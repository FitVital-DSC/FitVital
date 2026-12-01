import { afterEach, describe, expect, it, vi } from 'vitest'
import { getApiUrl } from './apiClient'

describe('API address (CA04)', () => {
  afterEach(() => {
    vi.unstubAllEnvs()
  })

  it('uses VITE_API_URL from the environment', () => {
    vi.stubEnv('VITE_API_URL', 'http://api.exemplo.test:4000')

    expect(getApiUrl()).toBe('http://api.exemplo.test:4000')
  })
})
