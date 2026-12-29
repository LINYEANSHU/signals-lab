<div align="center">

# Signals Lab · Interactive Signals & Systems Workbench

**7 Visual DSP & Transform Experiments — FFT Chirp-Z Fourier, 3D Laplace s-Plane, Aliasing Audio, Sliding Convolution & Pole-Zero Filter Lab**

[![Live Demo](https://img.shields.io/badge/Live_Demo-Open_Signals_Lab-0891b2?style=for-the-badge&logo=googlechrome&logoColor=white)](https://linyeanshu.github.io/signals-lab/)
[![Windows v1.1.0](https://img.shields.io/badge/Windows_x64-v1.1.0_Portable-0078d4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/LINYEANSHU/signals-lab/releases/tag/windows-v1.1.0)
[![CI](https://img.shields.io/github/actions/workflow/status/LINYEANSHU/signals-lab/ci.yml?branch=main&style=for-the-badge&label=CI)](https://github.com/LINYEANSHU/signals-lab/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-f59e0b?style=for-the-badge)](LICENSE)

**English** · [简体中文](README.zh-CN.md) · [Releases](https://github.com/LINYEANSHU/signals-lab/releases) · [Windows Desktop v1.1.0](https://github.com/LINYEANSHU/signals-lab/releases/download/windows-v1.1.0/signals-lab-windows-x64.zip)

<br />

<a href="https://linyeanshu.github.io/signals-lab/">
  <img src="assets/readme/two-tone.svg" alt="Signals & Systems Lab — At 10 Hz sampling, the 7 Hz tone folds directly onto the 3 Hz tone" width="100%" />
</a>

<br />

**[▶ Launch Signals Lab](https://linyeanshu.github.io/signals-lab/)** &nbsp;·&nbsp; **[▶ Try Two-Tone Aliasing Challenge](https://linyeanshu.github.io/signals-lab/#sampling?s=eyJ2IjoxLCJ2aWV3Ijoic2FtcGxpbmciLCJkYXRhIjp7InByZXNldElkIjoidHdvLXRvbmUiLCJmcyI6MTAsImNoYWxsZW5nZSI6dHJ1ZX19)** &nbsp;·&nbsp; **[⬇ Download Windows x64 v1.1.0](https://github.com/LINYEANSHU/signals-lab/releases/download/windows-v1.1.0/signals-lab-windows-x64.zip)**

</div>

---

> [!TIP]
> **What's New in `v1.1.0`:** FFT-based Chirp-Z transform acceleration for dense frequency sweeps, partial Fourier integral tracing up to the live cursor, scrubbing & **Resonance Hunt** peak seeking, interactive **Two-Tone Aliasing Challenge** with audio playback, per-module local checkpoints & shareable URL links, cached 3D Laplace surfaces, and an updated portable Windows x64 desktop build.

## ✨ Highlights

| Capability | What You Get |
| --- | --- |
| **7 Complete Interactive Labs** | Switch instantly with keys `1`–`7`: Fourier Transform (CTFT/DTFT), 3D Laplace s-Plane, FT Integral Animation, Sampling & Aliasing, Signal Properties, Sliding Convolution, and Pole-Zero Systems. |
| **Hear Aliasing & Scrub Integrals** | Sample a 3 Hz + 7 Hz two-tone signal at 10 Hz, listen to the folded reconstruction (upscaled 110× into audible range), or scrub complex Fourier integration paths and jump straight to `Max |y|` in convolution. |
| **Custom Math Expressions** | Type your own waveforms such as `exp(-t*t)` with a safe restricted mathjs grammar supporting `u`, `rect`, `tri`, normalized `sinc`, and complex `j`. |
| **High-Speed Numerical Core** | Uses an FFT-based Chirp-Z transform for large uniform frequency grids (falling back to direct integration for small/irregular grids), validated by regression tests against trapezoidal sums. |
| **Shareable & Offline Ready** | Save per-module checkpoints locally, export JSON or PNG charts, share deep-linked URL states, or run all 7 labs completely offline with **Windows x64 `v1.1.0`**. |

---

## 🎧 60-Second Experiment: Where Did the 7 Hz Tone Go?

1. Open the **[Two-Tone Challenge](https://linyeanshu.github.io/signals-lab/#sampling?s=eyJ2IjoxLCJ2aWV3Ijoic2FtcGxpbmciLCJkYXRhIjp7InByZXNldElkIjoidHdvLXRvbmUiLCJmcyI6MTAsImNoYWxsZW5nZSI6dHJ1ZX19)** (3 Hz + 7 Hz sampled at 10 Hz). Compare **Play Original** vs. **Play Reconstructed**.
2. Inspect **Aliasing fold** and select **3 Hz** for the higher component — both tones collapse onto the same frequency.
3. Raise **Sampling rate** to **16 Hz** to hear both tones separate, then test **14 Hz** where every sample hits a zero crossing of the 7 Hz sine and makes it vanish again!

<details>
<summary>Why does the sampled amplitude also shrink at 10 Hz?</summary>

For `sin(2*pi*3*t) + 0.6*sin(2*pi*7*t)` sampled at $t = n/10$, the 7 Hz sine is exactly the negative of the 3 Hz sine, yielding:

$$x[n] = (1 - 0.6)\sin(2\pi \cdot 3n/10) = 0.4\sin(2\pi \cdot 3n/10).$$

Passing the challenge requires keeping the effective sampling rate strictly above 14 Hz and at or below 16 Hz.

</details>

---

## 🔬 Seven Interactive Modules (`1`–`7`)

| Key · Module | What to Try |
| --- | --- |
| [1 · Fourier Transform](https://linyeanshu.github.io/signals-lab/#fourier) | Widen a rectangular pulse and watch spectral zeros tighten; compare CTFT/DTFT, phase & Parseval energy |
| [2 · Laplace 3D](https://linyeanshu.github.io/signals-lab/#laplace) | Slide the plane to `σ = 0` inside the ROC and compare directly against the Fourier spectrum (WebGL) |
| [3 · FT Integral Demo](https://linyeanshu.github.io/signals-lab/#anim) | Click the spectrum to set `ω₀`, scrub **Integration progress**, or play **Resonance Hunt** |
| [4 · Sampling & Aliasing](https://linyeanshu.github.io/signals-lab/#sampling) | Vary `fs` and watch spectral replicas, sample markers, sinc reconstruction & audio playback |
| [5 · Properties](https://linyeanshu.github.io/signals-lab/#props) | Delay a waveform and watch phase tilt while magnitude stays invariant; test scaling & differentiation |
| [6 · Convolution](https://linyeanshu.github.io/signals-lab/#conv) | Convolve two rectangles, jump to **Max \|y\|** at the triangle peak, and scrub overlap (`Space` play/pause) |
| [7 · Systems & Pole-Zero](https://linyeanshu.github.io/signals-lab/#sys) | Drag poles/zeros in `s` or `z` plane; beat the causal filter challenge (`>0.75` @ 1 rad/s, `<0.15` @ 4 rad/s) |

---

## 📦 Quick Start

### Option 1 — Portable Windows x64 Desktop (`v1.1.0`)

1. Download **[signals-lab-windows-x64.zip (`windows-v1.1.0`)](https://github.com/LINYEANSHU/signals-lab/releases/download/windows-v1.1.0/signals-lab-windows-x64.zip)**.
2. Extract the entire archive and launch **`Signals Lab.exe`** — all 7 labs run offline.

### Option 2 — Run Locally From Source (Node.js 22+ / 24+)

```bash
git clone https://github.com/LINYEANSHU/signals-lab.git
cd signals-lab
npm ci
npm run dev
```

Open **http://localhost:5173** and press `4` to jump into Sampling & Aliasing.

```bash
npm test            # numerical regression checks (test/numeric.test.mjs)
npm run build       # TypeScript type-check + Vite production build -> dist/
npm run preview     # preview production build
node desktop/build.cjs  # Windows x64 portable Electron build (Node.js 24+)
```

---

## 🖼️ Interface Gallery

<details>
<summary>Expand Windows Laplace 3D, browser desktop, and mobile views</summary>

<br />

**Windows Desktop App — 3D Laplace Surface & Movable Slice**

![Signals Lab Windows desktop Laplace surface](assets/readme/windows-desktop.webp)

**Browser Desktop View — Fourier Transform & Energy Check**

![Signals Lab browser desktop view](assets/readme/current-desktop.png)

**Mobile Layout**

<img src="assets/readme/current-mobile.png" width="390" alt="Signals Lab mobile view" />

</details>

---

## 📋 Numerical Notes

- **Finite Windows:** Numerical CTFT on truncated supports can exhibit spectral leakage; finite sinc reconstruction can show edge error; 99% energy bandwidth is an estimate.
- **Systems & Convolution:** Sliding convolution uses real parts; continuous-time simulation supports 1st/2nd-order models with direct feedthrough, while discrete simulation clips amplitudes at `±10⁸`.
- Key modules: [src/lib/numeric.ts](src/lib/numeric.ts) · [src/lib/parser.ts](src/lib/parser.ts) · [src/lib/devtests.ts](src/lib/devtests.ts) · [src/views/LaplaceLab.tsx](src/views/LaplaceLab.tsx) · [test/numeric.test.mjs](test/numeric.test.mjs)

---

## Contributors

- [LINYEANSHU](https://github.com/LINYEANSHU)

## License & Credits

[MIT](LICENSE) © 2026 LINYEANSHU. Built with React, TypeScript, Vite, Plotly.js, mathjs, and KaTeX (each retaining its own license). Experiments draw on Oppenheim & Willsky's *Signals and Systems*.
