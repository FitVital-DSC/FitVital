import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

describe('HTML document (CA08)', () => {
  it('declares Brazilian Portuguese', () => {
    const html = readFileSync(resolve(process.cwd(), 'index.html'), 'utf8')

    expect(html).toMatch(/<html lang="pt-BR">/)
  })
})
