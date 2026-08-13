import { describe, expect, it } from 'vitest'
import { InvariantError } from '../src/index'

describe('InvariantError', () => {
  it('extends Error and assigns constructor properties correctly', () => {
    const packageName = '@deepseek-ai/test-package'
    const message = 'something broke'

    const error = new InvariantError(packageName, message)

    expect(error).toBeInstanceOf(Error)
    expect(error.name).toBe('InvariantError')
    expect(error.code).toBe('INVARIANT')
    expect(error.packageName).toBe(packageName)
    expect(error.message).toBe(`invariant violated by "${packageName}": ${message}`)
  })
})
