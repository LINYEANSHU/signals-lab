import assert from 'node:assert/strict'
import test from 'node:test'
import {
  buildShareUrl,
  decodeSharePayload,
  encodeSharePayload,
  parseShareHash,
} from '../src/lib/snapshot.ts'
import { synthesizeClip } from '../src/lib/audio.ts'
import {
  FILTER_CHALLENGE,
  RESONANCE_ROUNDS,
  checkResonanceHit,
  evaluateFilterChallenge,
  resonanceExpr,
} from '../src/lib/challenges.ts'

test('share links round-trip UTF-8 payloads, enforce view match, and parse #tab?s=... hashes', () => {
  const payload = { expr: 'sin(2*pi*f0*t)', note: '中文测试·ω₀', params: { f0: 3.5 }, win: [-2, 4] }
  const { encoded, hash, url } = buildShareUrl('fourier', payload, 'https://example.test/lab/#sys')

  assert.ok(hash.startsWith('#fourier?s='))
  assert.equal(url, `https://example.test/lab/${hash}`)
  assert.equal(encoded, encodeSharePayload('fourier', payload))
  assert.equal(/^[A-Za-z0-9_-]+$/.test(encoded), true)

  const parsed = parseShareHash(hash)
  assert.equal(parsed.tab, 'fourier')
  assert.equal(parsed.encoded, encoded)

  const decoded = decodeSharePayload(parsed.encoded, 'fourier')
  assert.deepEqual(decoded, payload)

  // Wrong view or malformed payload must be rejected
  assert.equal(decodeSharePayload(encoded, 'sampling'), null)
  assert.equal(decodeSharePayload('not valid base64!!!', 'fourier'), null)
  assert.equal(decodeSharePayload('', 'fourier'), null)
  assert.deepEqual(parseShareHash('#laplace'), { tab: 'laplace', encoded: null })
})

test('audio clip synthesis normalizes peaks, applies Hann fade-in/out, and preserves pitch scaling', () => {
  const sr = 16000
  const N = 1600
  const T = 2.0
  const dt = T / N
  const f0 = 3 // 3 Hz signal -> with pitchScale=100 => 300 Hz audible tone
  const samples = new Float64Array(N)
  for (let i = 0; i < N; i++) {
    samples[i] = 4 * Math.sin(2 * Math.PI * f0 * i * dt)
  }
  samples[5] = NaN // non-finite sample must be safely sanitized

  const clip = synthesizeClip(samples, sr, { duration: 1.0, dt, pitchScale: 100 })
  assert.equal(clip.length, sr)
  // Soft Hann fade-in/out at boundaries
  assert.equal(clip[0], 0)
  assert.equal(clip[clip.length - 1], 0)

  let peak = 0
  for (let i = 0; i < clip.length; i++) {
    assert.ok(Number.isFinite(clip[i]))
    peak = Math.max(peak, Math.abs(clip[i]))
  }
  assert.ok(peak > 0.75 && peak <= 0.85, `expected normalized peak near 0.82, got ${peak}`)

  // Measure energy at target 300 Hz vs off-frequency 500 Hz via Goertzel/DFT dot product
  const magAt = (hz) => {
    let re = 0
    let im = 0
    for (let i = 0; i < clip.length; i++) {
      const ph = (2 * Math.PI * hz * i) / sr
      re += clip[i] * Math.cos(ph)
      im -= clip[i] * Math.sin(ph)
    }
    return Math.hypot(re, im)
  }
  assert.ok(magAt(300) > 20 * magAt(500), 'pitch-scaled tone should concentrate energy at 300 Hz')

  // refPeak preserves relative attenuation for quieter signals
  const quiet = synthesizeClip(samples, sr, { duration: 0.4, dt, pitchScale: 100, refPeak: 20 })
  let quietPeak = 0
  for (let i = 0; i < quiet.length; i++) quietPeak = Math.max(quietPeak, Math.abs(quiet[i]))
  assert.ok(quietPeak < 0.25, `expected attenuated peak with larger refPeak, got ${quietPeak}`)
})

test('filter design challenge validates stability, passband |H(1)| > 0.75, and stopband |H(4)| < 0.15', () => {
  const init = evaluateFilterChallenge(FILTER_CHALLENGE.initialB, FILTER_CHALLENGE.initialA, true)
  assert.equal(init.stable, true)
  assert.equal(init.passOk, true)
  assert.equal(init.stopOk, false)
  assert.equal(init.complete, false)

  // Notch zeros at ±4j with DC gain 1: b = [0.25, 0, 4], a = [1, 0.8, 4]
  const notch = evaluateFilterChallenge([0.25, 0, 4], [1, 0.8, 4], true)
  assert.equal(notch.passOk, true)
  assert.equal(notch.stopOk, true)
  assert.ok(notch.stopGain < 1e-9)
  assert.equal(notch.complete, true)

  // Unstable system cannot complete even if magnitudes meet targets
  const unstable = evaluateFilterChallenge([0.25, 0, 4], [1, -0.8, 4], false)
  assert.equal(unstable.complete, false)
})

test('resonance hunt detects both hidden peaks within tolerance and preserves found progress', () => {
  const round = RESONANCE_ROUNDS[0]
  assert.ok(resonanceExpr(round).includes(String(round.peaks[0])))
  assert.ok(resonanceExpr(round).includes(String(round.peaks[1])))

  let found = [false, false]
  found = checkResonanceHit(1.0, round.peaks, found)
  assert.deepEqual(found, [false, false])

  found = checkResonanceHit(round.peaks[0] + 0.1, round.peaks, found)
  assert.deepEqual(found, [true, false])

  // Negative mirror frequency also matches and keeps first peak found
  found = checkResonanceHit(-round.peaks[1], round.peaks, found)
  assert.deepEqual(found, [true, true])
})
