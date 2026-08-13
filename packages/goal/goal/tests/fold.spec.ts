import { describe, expect, it } from 'vitest'
import { emptyGoalFoldState } from '../src/fold.ts'

describe('goal fold pure functions', () => {
  describe('emptyGoalFoldState', () => {
    it('returns a fresh empty state', () => {
      const state1 = emptyGoalFoldState()
      const state2 = emptyGoalFoldState()

      expect(state1).toEqual({
        goal: undefined,
        roundsStarted: 0,
        createdAt: undefined,
        updatedAt: undefined,
        lastRef: undefined,
        seenGoalIds: new Set(),
      })

      // Ensure distinct instances (especially the Set)
      expect(state1).not.toBe(state2)
      expect(state1.seenGoalIds).not.toBe(state2.seenGoalIds)

      // Should be mutable without affecting subsequent calls
      state1.roundsStarted = 1
      state1.seenGoalIds.add('some-id')

      expect(state2.roundsStarted).toBe(0)
      expect(state2.seenGoalIds.size).toBe(0)
    })
  })
})
