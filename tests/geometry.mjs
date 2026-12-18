import { destination, clamp } from '../lib/paths.ts'
import assert from 'node:assert/strict'
for (const end of [50, 51, 84, 123, 1000]) {
  const lane = { left: 50, right: end, id: 'unit', y: 40 }
  for (let x = 50; x <= end; x++)
    for (const sign of [-1, 1]) {
      const target = destination(lane, x, sign, 91)
      assert(target >= 50 && target <= end)
      if (end > 160 && ((sign === 1 && x === end) || (sign === -1 && x === 50)))
        assert((target - x) * sign < 0)
    }
}
assert.equal(clamp(-10, 20, 60), 20)
assert.equal(clamp(110, 20, 60), 60)
console.log('OK lane bounds and direction at both stops')
