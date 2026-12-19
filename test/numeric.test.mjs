import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { stripTypeScriptTypes } from 'node:module'
import test from 'node:test'
import { cumulativeIntegral, linspace, ndft, sampleCT } from '../src/lib/numeric.ts'

test('every animation prefix integrates only through the last displayed sample', () => {
  const re = new Float64Array(2400).fill(1)
  const im = new Float64Array(re.length)
  const dt = 8 / (re.length - 1)
  const dc = cumulativeIntegral(re, im, -4, dt, 0)
  assert.equal(dc.Sre[0], 0)
  assert.equal(dc.Sre[1], 0)
  assert.ok(Math.abs(dc.Sre[1200] - 1199 * dt) < 1e-11)
  assert.ok(Math.abs(dc.Sre[2400] - 8) < 1e-11)

  const x = sampleCT(t => ({ re: t, im: t * t }), -2, 3, 32)
  const { Sre, Sim } = cumulativeIntegral(x.re, x.im, x.t0, x.dt, 3.5)
  assert.equal(Sre[1], 0)
  assert.equal(Sim[1], 0)
  for (let k = 2; k <= x.re.length; k++) {
    const ref = ndft(x.re.subarray(0, k), x.im.subarray(0, k), x.t0, x.dt, Float64Array.of(3.5))
    assert.ok(Math.hypot(Sre[k] - ref.re[0], Sim[k] - ref.im[0]) < 1e-11)
  }
})

// Direct trapezoidal integration is independent of both transform implementations.
function checkIntegral(re, im, t0, dt, omegas) {
  const result = ndft(re, im, t0, dt, omegas)
  for (let m = 0; m < omegas.length; m++) {
    let real = 0
    let imag = 0
    for (let n = 0; n < re.length; n++) {
      const phase = -omegas[m] * (t0 + n * dt)
      const c = Math.cos(phase)
      const s = Math.sin(phase)
      const weight = n === 0 || n === re.length - 1 ? 0.5 : 1
      real += weight * (re[n] * c - im[n] * s)
      imag += weight * (re[n] * s + im[n] * c)
    }
    const error = Math.hypot(result.re[m] - real * dt, result.im[m] - imag * dt)
    assert.ok(error < 1e-10, `bin ${m} at ω=${omegas[m]} has error ${error}`)
  }
  return result
}

test('complex transforms preserve time origin, endpoint weights and ascending or descending grids', () => {
  for (const [n, m, first, last] of [[1, 2, -1, 2], [2, 1, 3, 3], [513, 128, -15, 25], [300, 415, 21, -7], [1536, 57, -8, 8]]) {
    const re = Float64Array.from({ length: n }, (_, i) => Math.sin(i * 0.071) + 0.2)
    const im = Float64Array.from({ length: n }, (_, i) => Math.cos(i * 0.05))
    checkIntegral(re, im, -1.7, 0.013, linspace(first, last, m))
  }
})

test('reusing a grid reads changed samples, preserves prior results and detects a single irregular bin', () => {
  const re = new Float64Array(1024)
  const im = new Float64Array(1024)
  re[0] = 2
  im[1023] = 4
  const omegas = linspace(-20, 20, 129)
  const args = [re, im, -2, 1 / 256, omegas]
  const previous = checkIntegral(...args)
  const saved = structuredClone(previous)
  re[0] = im[1023] = 0
  assert.ok(ndft(...args).re.every(v => v === 0))
  assert.deepEqual(previous, saved)
  re[541] = -1.5
  omegas[67] += 0.012
  checkIntegral(...args)
})

test('full animation integral agrees with the 601-bin spectrum for both complex components', () => {
  const x = sampleCT(t => ({ re: Math.sin(4 * Math.PI * t), im: Math.cos(3 * t) }), -4, 4, 2400)
  const w = linspace(-14, 14, 601)
  const X = ndft(x.re, x.im, x.t0, x.dt, w)
  for (const i of [0, 31, 300, 569, 600]) {
    const s = cumulativeIntegral(x.re, x.im, x.t0, x.dt, w[i])
    assert.ok(Math.hypot(s.Sre[2400] - X.re[i], s.Sim[2400] - X.im[i]) < 1e-10)
  }
})

// PowerShell: $env:SIGNALS_BENCH='2cfc32e'; node --experimental-strip-types --test test/numeric.test.mjs
if (process.env.SIGNALS_BENCH) {
  test('compare the Fourier Lab transform to a git revision, including changing grids', async () => {
    const revision = process.env.SIGNALS_BENCH
    assert.match(revision, /^(HEAD|[a-f0-9]{7,40})$/)
    const source = execFileSync('git', ['show', `${revision}:src/lib/numeric.ts`], { encoding: 'utf8' })
    const baseline = await import('data:text/javascript;base64,' + Buffer.from(stripTypeScriptTypes(source)).toString('base64'))
    const median = times => times.sort((a, b) => a - b)[Math.floor(times.length / 2)]
    for (const [N, M] of [[2048, 401], [4096, 801], [8192, 1401]]) {
      for (const varyGrid of [false, true]) {
        const before = []
        const after = []
        let maxError = 0
        for (let i = 0; i < 17; i++) {
          const a = 0.8 + i * 0.01
          const x = sampleCT(t => ({ re: t < 0 ? 0 : Math.exp(-a * t) * Math.sin(4 * Math.PI * t), im: 0 }), -1, 6, N)
          const range = varyGrid ? 25 + i : 25
          const w = linspace(-range, range, M)
          function run(fn, times) {
            const start = performance.now()
            const result = fn(x.re, x.im, x.t0, x.dt, w)
            if (i >= 6) times.push(performance.now() - start)
            return result
          }
          const [oldX, newX] = i % 2
            ? [run(baseline.ndft, before), run(ndft, after)]
            : [run(ndft, after), run(baseline.ndft, before)].reverse()
          for (let k = 0; k < M; k++) maxError = Math.max(maxError, Math.hypot(newX.re[k] - oldX.re[k], newX.im[k] - oldX.im[k]))
        }
        assert.ok(maxError < 1e-10)
        const oldMs = median(before)
        const newMs = median(after)
        console.log(`${N}×${M} ${varyGrid ? 'new grid' : 'same grid'} median: ${oldMs.toFixed(3)} → ${newMs.toFixed(3)} ms, ${(oldMs / newMs).toFixed(1)}×, max error ${maxError.toExponential(2)}`)
      }
    }
  })
}
