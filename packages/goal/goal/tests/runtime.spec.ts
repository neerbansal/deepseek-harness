import { describe, expect, it } from 'vitest'
import { GoalError, GoalId } from '@deepseek-ai/dsh-goal'
import { HarnessError } from '@deepseek-ai/dsh-llm'

describe('runtime constructors', () => {
  it('GoalId brands a string without changing its value', () => {
    const raw = 'test-goal-id'
    const branded = GoalId(raw)
    expect(branded).toBe(raw)
  })

  describe('GoalError', () => {
    it('is a subclass of HarnessError', () => {
      const error = new GoalError('message', 'GOAL_NOT_FOUND')
      expect(error).toBeInstanceOf(HarnessError)
      expect(error).toBeInstanceOf(Error)
    })

    it('assigns the correct message and code', () => {
      const error = new GoalError('custom rejection reason', 'GOAL_INVALID_EDIT')
      expect(error.message).toBe('custom rejection reason')
      expect(error.code).toBe('GOAL_INVALID_EDIT')
    })
  })
})
