// 互动挑战逻辑（纯函数、无 DOM 依赖，可直接做 Node 单元测试）
// 1) SystemLab：滤波器设计挑战
// 2) FourierAnimation：共振寻峰挑战

/* ---------------- 1. 滤波器设计挑战 (SystemLab) ---------------- */

export const FILTER_CHALLENGE = {
  passW: 1,
  minPassGain: 0.75,
  stopW: 4,
  maxStopGain: 0.15,
  /** 挑战初始系统：稳定但 ω=4 衰减不足（|H(4)|≈0.32），待用户通过零点/极点或系数优化 */
  initialB: [0, 0, 4] as [number, number, number],
  initialA: [1, 0.8, 4] as [number, number, number],
}

export type FilterChallengeResult = {
  stable: boolean
  passGain: number
  passOk: boolean
  stopGain: number
  stopOk: boolean
  complete: boolean
}

function ctMagAt(b: readonly [number, number, number], a: readonly [number, number, number], w: number): number {
  const w2 = w * w
  const nRe = b[2] - b[0] * w2
  const nIm = b[1] * w
  const dRe = a[2] - a[0] * w2
  const dIm = a[1] * w
  const d2 = dRe * dRe + dIm * dIm
  if (d2 < 1e-10) return 0
  return Math.hypot(nRe, nIm) / Math.sqrt(d2)
}

export function evaluateFilterChallenge(
  b: readonly [number, number, number],
  a: readonly [number, number, number],
  stable: boolean,
): FilterChallengeResult {
  const passGain = ctMagAt(b, a, FILTER_CHALLENGE.passW)
  const stopGain = ctMagAt(b, a, FILTER_CHALLENGE.stopW)
  const passOk = isFinite(passGain) && passGain > FILTER_CHALLENGE.minPassGain
  const stopOk = isFinite(stopGain) && stopGain < FILTER_CHALLENGE.maxStopGain
  return {
    stable,
    passGain,
    passOk,
    stopGain,
    stopOk,
    complete: stable && passOk && stopOk,
  }
}

/* ---------------- 2. 共振寻峰挑战 (FourierAnimation) ---------------- */

export type ResonanceRound = {
  /** 两个隐藏的正角频率峰值（rad/s） */
  peaks: [number, number]
  /** 第二音相对幅度 */
  amp2: number
  /** 观察窗与频谱范围 */
  win: [number, number]
  wmax: number
}

export const RESONANCE_TOL = 0.35

export const RESONANCE_ROUNDS: ResonanceRound[] = [
  { peaks: [4.6, 11.8], amp2: 0.72, win: [-4, 4], wmax: 16 },
  { peaks: [3.2, 9.4], amp2: 0.68, win: [-4, 4], wmax: 14 },
  { peaks: [5.5, 13.6], amp2: 0.78, win: [-4, 4], wmax: 18 },
  { peaks: [2.8, 10.7], amp2: 0.65, win: [-4, 4], wmax: 16 },
  { peaks: [6.4, 14.2], amp2: 0.75, win: [-4, 4], wmax: 18 },
]

export function resonanceExpr(round: ResonanceRound): string {
  const [w1, w2] = round.peaks
  return `sin(${w1}*t) + ${round.amp2}*sin(${w2}*t)`
}

/** 检测当前扫频 ω₀ 是否命中某个隐藏共振峰，返回更新后的 found 标记数组 */
export function checkResonanceHit(
  w0: number,
  peaks: readonly [number, number],
  found: readonly [boolean, boolean],
  tol = RESONANCE_TOL,
): [boolean, boolean] {
  const f0 = found[0] || Math.abs(Math.abs(w0) - peaks[0]) <= tol
  const f1 = found[1] || Math.abs(Math.abs(w0) - peaks[1]) <= tol
  return [f0, f1]
}
