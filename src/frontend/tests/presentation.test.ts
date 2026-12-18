import assert from 'node:assert/strict'
import test from 'node:test'
import { percent, scenarioLabels, stateLabel } from '../src/entities/labels'
import { labConfig } from '../../../config/lab'

test('No rate for an empty denominator and no missing scenario names', () => {
  assert.equal(percent(0, 0), '—')
  assert.equal(percent(1, 4), '25%')
  assert.equal(stateLabel.quarantined, 'Cách ly')
  assert.deepEqual(Object.keys(scenarioLabels).sort(), [...labConfig.scenarios].sort())
})
