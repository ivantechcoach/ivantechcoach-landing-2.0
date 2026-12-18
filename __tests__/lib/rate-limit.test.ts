import { isRateLimited } from '@/lib/rate-limit'

describe('isRateLimited', () => {
  it('permite hasta el límite y bloquea el siguiente envío', () => {
    const now = 1_000_000
    for (let i = 0; i < 3; i++) {
      expect(isRateLimited('a', 3, 60_000, now + i)).toBe(false)
    }
    expect(isRateLimited('a', 3, 60_000, now + 10)).toBe(true)
  })

  it('libera la clave cuando pasa la ventana', () => {
    const now = 2_000_000
    isRateLimited('b', 1, 1_000, now)
    expect(isRateLimited('b', 1, 1_000, now + 500)).toBe(true)
    expect(isRateLimited('b', 1, 1_000, now + 1_500)).toBe(false)
  })

  it('aísla claves distintas', () => {
    expect(isRateLimited('c1', 1, 60_000, 3_000_000)).toBe(false)
    expect(isRateLimited('c2', 1, 60_000, 3_000_000)).toBe(false)
  })
})
