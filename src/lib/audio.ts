// 轻量零依赖 Web Audio 信号试听模块
// 将任意实采样数组按比例移频/循环拼接为约 1.2s 的可听音频，带 Hann 软淡入淡出与峰值归一化。

export type PlayOptions = {
  /** 音频总时长（秒），默认 1.2 */
  duration?: number
  /** 采样点间隔 dt（秒）；与 pitchScale 配合时 1 Hz 信号映射为 pitchScale Hz */
  dt?: number
  /** 连续时间移频倍率（默认 110：如 3 Hz → 330 Hz，7 Hz → 770 Hz） */
  pitchScale?: number
  /** 单遍源数组对应的音频时长（秒）；未提供 dt 时生效，默认 0.03s */
  passDuration?: number
  /** 可选参考峰值：用于输入/输出等相对响度对比（大于本信号峰值时会按比例变轻） */
  refPeak?: number
  /** 播放结束或被停止时的回调 */
  onEnd?: () => void
}

const DEFAULT_DURATION = 1.2
const DEFAULT_PASS_DURATION = 0.03
const DEFAULT_PITCH_SCALE = 110
const PEAK_TARGET = 0.82

/**
 * 寻找最平滑的循环步长 stride（匹配 4 点波形窗口），使周期性波形无缝循环、无相位跳变与咔哒声。
 * 注意：仅决定回绕步长，不改变播放速率，因此所有频率严格保真。
 */
function findSmoothLoopStride(src: Float64Array, preferredTail: number): number {
  const n = src.length
  if (n < 32) return n
  const win = 4
  const maxStride = Math.max(16, n - Math.max(win, preferredTail))
  const minStride = Math.max(16, Math.min(maxStride, Math.floor(n * 0.45)))
  let bestStride = maxStride
  let bestCost = Infinity
  for (let stride = minStride; stride <= maxStride; stride++) {
    let cost = 0
    for (let m = 0; m < win; m++) {
      const d = src[stride + m] - src[m]
      cost += d * d
    }
    if (cost < bestCost) {
      bestCost = cost
      bestStride = stride
    }
  }
  return bestStride
}

function sampleLinear(src: Float64Array, pos: number): number {
  const n = src.length
  const p = Math.max(0, Math.min(n - 1, pos))
  const i0 = Math.floor(p)
  const i1 = Math.min(n - 1, i0 + 1)
  const frac = p - i0
  return src[i0] * (1 - frac) + src[i1] * frac
}

/**
 * 纯数值合成：把实采样数组 pitch-scale 为指定采样率的可听 Float32Array 片段。
 * 独立于 Web Audio DOM API，可在 Node 中直接做单元测试。
 */
export function synthesizeClip(
  samples: ArrayLike<number>,
  sampleRate: number,
  opts: PlayOptions = {},
): Float32Array {
  const n = samples.length
  const duration = Math.max(0.15, Math.min(4, opts.duration ?? DEFAULT_DURATION))
  const total = Math.max(1, Math.round(duration * sampleRate))
  const out = new Float32Array(total)
  if (n === 0 || !(sampleRate > 0)) return out

  // 清洗非有限值并计算统计量
  const clean = new Float64Array(n)
  let sum = 0
  let rawPeak = 0
  for (let i = 0; i < n; i++) {
    const v = Number(samples[i])
    const f = isFinite(v) ? v : 0
    clean[i] = f
    sum += f
    const a = Math.abs(f)
    if (a > rawPeak) rawPeak = a
  }
  if (rawPeak < 1e-12) return out

  // 若存在显著交流成分，去除直流偏置避免扬声器爆音
  const mean = sum / n
  let acPeak = 0
  for (let i = 0; i < n; i++) {
    const a = Math.abs(clean[i] - mean)
    if (a > acPeak) acPeak = a
  }
  if (acPeak > 1e-3 * rawPeak) {
    for (let i = 0; i < n; i++) clean[i] -= mean
  }

  // 计算每个音频样本前进的源数组样本数（决定移频倍率）
  let srcStep: number
  if (opts.dt && opts.dt > 0) {
    const scale = opts.pitchScale ?? DEFAULT_PITCH_SCALE
    srcStep = scale / (opts.dt * sampleRate)
  } else {
    const passSec = Math.max(0.004, opts.passDuration ?? DEFAULT_PASS_DURATION)
    srcStep = n / (passSec * sampleRate)
  }

  // 选择同相位循环步长，并用尾部余量与头部做同相余弦交叉淡化
  const desiredTail = Math.min(Math.floor(n * 0.12), Math.max(8, Math.round(srcStep * 48)))
  const stride = findSmoothLoopStride(clean, desiredTail)
  const xfade = Math.min(desiredTail, Math.max(0, n - stride - 1))

  // 线性插值重采样 + 同相无缝循环
  let peak = 0
  for (let i = 0; i < total; i++) {
    const rawPos = i * srcStep
    const pos = rawPos % stride
    let val = sampleLinear(clean, pos)

    // 第二遍起，在 [0, xfade) 内把上一遍的尾部 clean[stride + pos] 平滑淡入到 clean[pos]
    if (xfade > 1 && rawPos >= stride && pos < xfade) {
      const w = 0.5 * (1 - Math.cos((Math.PI * pos) / xfade))
      const tailVal = sampleLinear(clean, stride + pos)
      val = tailVal * (1 - w) + val * w
    }

    out[i] = val
    const a = Math.abs(val)
    if (a > peak) peak = a
  }

  // 峰值归一化（若给出更大的 refPeak，则保留相对衰减感）
  const normPeak = opts.refPeak && isFinite(opts.refPeak) && opts.refPeak > peak ? opts.refPeak : peak
  const gain = normPeak > 1e-12 ? PEAK_TARGET / normPeak : 0

  // Hann 软淡入（25ms）与淡出（60ms）
  const fadeIn = Math.min(Math.floor(total * 0.25), Math.round(0.025 * sampleRate))
  const fadeOut = Math.min(Math.floor(total * 0.35), Math.round(0.06 * sampleRate))
  for (let i = 0; i < total; i++) {
    let env = 1
    if (i < fadeIn && fadeIn > 0) {
      env *= 0.5 * (1 - Math.cos((Math.PI * i) / fadeIn))
    }
    const rem = total - 1 - i
    if (rem < fadeOut && fadeOut > 0) {
      env *= 0.5 * (1 - Math.cos((Math.PI * rem) / fadeOut))
    }
    const scaled = out[i] * gain * env
    out[i] = scaled === 0 ? 0 : scaled
  }

  return out
}

/* ---------------- Web Audio 播放控制 ---------------- */

let sharedCtx: AudioContext | null = null
let activeSource: AudioBufferSourceNode | null = null
let activeOnEnd: (() => void) | null = null

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null
  const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!Ctor) return null
  if (!sharedCtx || sharedCtx.state === 'closed') {
    sharedCtx = new Ctor()
  }
  if (sharedCtx.state === 'suspended') {
    void sharedCtx.resume().catch(() => {})
  }
  return sharedCtx
}

/** 立即停止当前正在播放的信号音频 */
export function stopAudio(): void {
  const src = activeSource
  const cb = activeOnEnd
  activeSource = null
  activeOnEnd = null
  if (src) {
    src.onended = null
    try {
      src.stop()
      src.disconnect()
    } catch {
      /* 已自然结束时忽略 */
    }
  }
  cb?.()
}

/** 使用 Web Audio API 播放实采样数组；自动停止前一段播放 */
export function playSignal(samples: ArrayLike<number>, opts: PlayOptions = {}): boolean {
  stopAudio()
  const ctx = getAudioContext()
  if (!ctx) {
    opts.onEnd?.()
    return false
  }
  try {
    const clip = synthesizeClip(samples, ctx.sampleRate, opts)
    const buffer = ctx.createBuffer(1, clip.length, ctx.sampleRate)
    buffer.copyToChannel(clip, 0)
    const src = ctx.createBufferSource()
    src.buffer = buffer
    src.connect(ctx.destination)
    activeSource = src
    activeOnEnd = opts.onEnd ?? null
    src.onended = () => {
      if (activeSource === src) {
        activeSource = null
        const cb = activeOnEnd
        activeOnEnd = null
        cb?.()
      }
    }
    src.start()
    return true
  } catch {
    opts.onEnd?.()
    return false
  }
}
