import test from 'node:test'
import assert from 'node:assert/strict'
import { criteria, forms, rounds, sections } from '../src/entities/competition'

test('Official WIC forms, proposal sections and scoring weights for each round', () => {
  assert.equal(forms.length, 4)
  assert.equal(sections.length, 9)
  assert.equal(criteria.length, 8)
  assert.equal(rounds.length, 3)
  for (const [i, round] of rounds.entries()) {
    assert.equal(
      round.weights.reduce((sum: number, w: number) => sum + w, 0),
      100,
    )
    assert.equal(round.weights[7], [5, 25, 35][i])
  }
})
