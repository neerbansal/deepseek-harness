import { describe, expect, it } from 'vitest'
import { GoalId, GoalError, GOAL_CHANGE_VERSION } from '../src/runtime.ts'

describe('runtime', () => {
  describe('GoalId', () => {
    it('brands a string as a goal id', () => {
      const id = 'my-goal-id'
      const goalId = GoalId(id)
      expect(goalId).toBe(id)
    })
  })

  describe('GoalError', () => {
    it('creates a GoalError with message and code', () => {
      const error = new GoalError('Something went wrong', 'GOAL_INVALID_EDIT')
      expect(error.message).toBe('Something went wrong')
      expect(error.code).toBe('GOAL_INVALID_EDIT')
      expect(error).toBeInstanceOf(Error)
    })
  })

  describe('GOAL_CHANGE_VERSION', () => {
    it('is 1', () => {
      expect(GOAL_CHANGE_VERSION).toBe(1)
    })
  })
})
