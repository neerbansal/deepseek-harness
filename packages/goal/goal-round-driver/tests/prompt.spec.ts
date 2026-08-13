import { describe, expect, it } from 'vitest'
import type { GoalView } from '@deepseek-ai/dsh-goal'
import { GoalId } from '@deepseek-ai/dsh-goal'
import { renderGoalRoundPrompt } from '../src/prompt.ts'

describe('renderGoalRoundPrompt', () => {
  it('renders a standard goal prompt', () => {
    const goal: GoalView = {
      id: GoalId('test-goal'),
      revision: 1,
      objective: 'fix all bugs',
      phase: 'active',
      maxGoalRounds: 5,
      roundsStarted: 1,
      createdAt: 1000,
      updatedAt: 1000,
      activation: 'armed',
    }

    const blocks = renderGoalRoundPrompt(goal, 2)
    expect(blocks).toMatchInlineSnapshot(`
      [
        {
          "text": "<goal_round>
      Objective: "fix all bugs"
      Round: 2/5

      Continue working toward the objective in this same session. Treat the current workspace, tool results, and durable session state as authoritative; inspect them instead of assuming earlier narration is still current. Make concrete progress and verify the result. Before claiming completion, gather evidence that the whole objective is achieved, read the current goal, and mark it complete. If work remains, leave the goal active for the next round. Follow the configured goal-tool policy before reporting a blocker.
      </goal_round>",
          "type": "text",
        },
      ]
    `)
  })

  it('renders correctly with multiline and special characters in objective', () => {
    const goal: GoalView = {
      id: GoalId('test-goal-2'),
      revision: 1,
      objective: 'fix all bugs\nand then some "more" bugs\n<tags>',
      phase: 'active',
      maxGoalRounds: 10,
      roundsStarted: 9,
      createdAt: 1000,
      updatedAt: 1000,
      activation: 'armed',
    }

    const blocks = renderGoalRoundPrompt(goal, 10)
    expect(blocks).toMatchInlineSnapshot(`
      [
        {
          "text": "<goal_round>
      Objective: "fix all bugs\\nand then some \\"more\\" bugs\\n<tags>"
      Round: 10/10

      Continue working toward the objective in this same session. Treat the current workspace, tool results, and durable session state as authoritative; inspect them instead of assuming earlier narration is still current. Make concrete progress and verify the result. Before claiming completion, gather evidence that the whole objective is achieved, read the current goal, and mark it complete. If work remains, leave the goal active for the next round. Follow the configured goal-tool policy before reporting a blocker.
      </goal_round>",
          "type": "text",
        },
      ]
    `)
  })

  it('handles empty objective string', () => {
    const goal: GoalView = {
      id: GoalId('test-goal-empty'),
      revision: 1,
      objective: '',
      phase: 'active',
      maxGoalRounds: 1,
      roundsStarted: 0,
      createdAt: 1000,
      updatedAt: 1000,
      activation: 'armed',
    }

    const blocks = renderGoalRoundPrompt(goal, 1)
    expect(blocks).toMatchInlineSnapshot(`
      [
        {
          "text": "<goal_round>
      Objective: ""
      Round: 1/1

      Continue working toward the objective in this same session. Treat the current workspace, tool results, and durable session state as authoritative; inspect them instead of assuming earlier narration is still current. Make concrete progress and verify the result. Before claiming completion, gather evidence that the whole objective is achieved, read the current goal, and mark it complete. If work remains, leave the goal active for the next round. Follow the configured goal-tool policy before reporting a blocker.
      </goal_round>",
          "type": "text",
        },
      ]
    `)
  })
})
