**English** · [简体中文](README.zh-CN.md)　|　[Open the lab](https://linyeanshu.github.io/signals-lab/) · [Run locally](#run-locally) · [Windows x64](#windows-x64)

<a href="https://linyeanshu.github.io/signals-lab/"><img src="assets/readme/two-tone.svg" width="100%" alt="Signals &amp; Systems Lab. At 10 samples per second, the 7 Hz component folds onto the 3 Hz component."></a>

# Where did the 7 Hz tone go?

**[Try the two-tone challenge](https://linyeanshu.github.io/signals-lab/#sampling?s=eyJ2IjoxLCJ2aWV3Ijoic2FtcGxpbmciLCJkYXRhIjp7InByZXNldElkIjoidHdvLXRvbmUiLCJmcyI6MTAsImNoYWxsZW5nZSI6dHJ1ZX19)** in Signals & Systems Lab. Sample a 3 Hz and 7 Hz signal at 10 Hz, listen to the reconstruction, then bring the missing tone back.

1. In **Sampling & Aliasing**, choose **Load challenge** if the challenge isn't open. Compare **Play Original** with **Play Reconstructed**. Playback scales both frequencies up by 110× so you can hear them.
2. Look at **Aliasing fold**. Choose **3 Hz** for the higher tone. Both components now land at the same frequency.
3. Set **Sampling rate** to **16 Hz** and listen again. The two tones separate. Now try **14 Hz**. Every sample lands on a zero crossing of the 7 Hz sine, so that tone disappears again.

<details>
<summary>Why does the sampled signal also get smaller?</summary>

The preset is `sin(2*pi*3*t) + 0.6*sin(2*pi*7*t)`. At the sample times $t=n/10$, the 7 Hz sine equals the negative of the 3 Hz sine. Their samples combine to give

$$x[n]=(1-0.6)\sin(2\pi\cdot 3n/10)=0.4\sin(2\pi\cdot 3n/10).$$

Check the amplitude on the graph. The audio player normalizes the clips separately. The cover shows the input tones in Hz, while the spectrum in this module uses radians per second. To pass the challenge, keep the effective sampling rate above 14 Hz and at or below 16 Hz.

</details>

## Seven experiments

Select a link or press **1–7** outside a text field. Switch between Chinese and English in the header. The controls below describe the current source checkout. The hosted demo can lag behind.

| Key · Experiment | Try this |
| --- | --- |
| [1 · Fourier Transform](https://linyeanshu.github.io/signals-lab/#fourier) | Widen a rectangular pulse and watch the spectral zeros move closer. Compare CTFT and DTFT presets, phase and the Parseval energy check. |
| [2 · Laplace 3D](https://linyeanshu.github.io/signals-lab/#laplace) | Slide the surface slice to σ = 0. If the imaginary axis lies in the region of convergence, compare that slice with the Fourier transform. Requires WebGL. |
| [3 · FT Integral Demo](https://linyeanshu.github.io/signals-lab/#anim) | Click the spectrum to set ω₀. Drag **Integration progress** to pause the complex trace, then choose **Show final**. Try **Resonance Hunt** to locate two hidden peaks. |
| [4 · Sampling & Aliasing](https://linyeanshu.github.io/signals-lab/#sampling) | Change the sample rate and compare the sample markers, repeated spectra and sinc reconstruction. |
| [5 · Properties](https://linyeanshu.github.io/signals-lab/#props) | Delay a signal. Watch the phase shift while the magnitude stays put. Then try scaling, differentiation or the convolution theorem. |
| [6 · Convolution](https://linyeanshu.github.io/signals-lab/#conv) | Start with two rectangles. Click **Max \|y\|** to pause at the triangle’s tip. Drag the slider back to see the overlap shrink. |
| [7 · Systems & Pole-Zero](https://linyeanshu.github.io/signals-lab/#sys) | Move poles in the s or z plane and inspect the response. In the filter challenge, keep a stable causal filter above 0.75 gain at 1 rad/s and below 0.15 at 4 rad/s. |

Use **Space** to play or pause the integral and convolution animations. To try your own waveform, enter `exp(-t*t)` in continuous-time Fourier mode. The [expression parser](src/lib/parser.ts) accepts a restricted mathjs vocabulary, including `u`, `rect`, `tri`, normalized `sinc` and complex `j`.

**Keep an experiment.** Save one configuration per module in this browser, export JSON to revisit it elsewhere, or export a chart as PNG. **Share link** encodes the settings in the URL. Use the hosted app when sharing with classmates, since a localhost URL points to the reader’s own machine.

<details>
<summary>View the desktop and mobile browser layouts</summary>

<img src="assets/readme/current-desktop.png" width="100%" alt="Fourier experiment with the input waveform, magnitude, phase and energy check">

<img src="assets/readme/current-mobile.png" width="390" alt="The Fourier plots stacked vertically on a phone">

</details>

## Run locally

From the repository root, use a current Node.js 22 release to match [CI](.github/workflows/ci.yml), or Node.js 24.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite, usually [http://localhost:5173](http://localhost:5173). Press **4** and choose **Load challenge** to repeat the opening experiment. The app runs in your browser without an account or backend. Plotly and the math libraries can make the first load take a moment.

<details>
<summary>Test, build and preview</summary>

```sh
npm test
npm run build
npm run preview
```

The build type-checks TypeScript before Vite writes `dist/`. Development mode also runs nine [math checks](src/lib/devtests.ts). Inspect `window.__devtestResults` in the browser console.

The [numerical core](src/lib/numeric.ts) uses an FFT-based chirp Z transform for suitable large, uniformly spaced frequency grids. It keeps direct integration for small or irregular grids. [Regression tests](test/numeric.test.mjs) compare results against independent trapezoidal sums and check the integral animation’s final value. Moving the Laplace slice reuses the [computed surface](src/views/LaplaceLab.tsx).

</details>

## Windows x64

[**Download the portable v1.0.0 ZIP**](https://github.com/LINYEANSHU/signals-lab/releases/download/windows-v1.0.0/signals-lab-windows-x64.zip). Extract the entire archive and open `Signals Lab.exe`. All seven modules work offline.

This [older release](https://github.com/LINYEANSHU/signals-lab/releases/tag/windows-v1.0.0) predates local checkpoints, share links, audio, challenges and the newer animation controls. To try the example in v1.0.0, select **Two tones** in Sampling and change the rate from 10 to 16 Hz manually. To package the current source on Windows x64, use Node.js 24 and run [`node desktop/build.cjs`](desktop/build.cjs) from the repository root. The output goes to `desktop/dist/`.

<details>
<summary>See the Laplace surface in the Windows app</summary>

<img src="assets/readme/windows-desktop.webp" width="100%" alt="Windows app showing the Laplace surface, pole marker and movable slice">

</details>

## Reading the plots

- **Finite windows.** The CTFT is a numerical approximation. Signals that extend beyond the window can produce spectral leakage. Finite sinc reconstruction can show errors near the edges. The 99% energy bandwidth is an estimate.
- **Convolution.** The sliding demo convolves the real parts of its inputs in both continuous and discrete time.
- **Systems.** Continuous-time simulation covers first- and second-order models with direct feedthrough. The time window is finite, but unstable responses can still overflow. The discrete simulation clips amplitudes at ±10⁸. Use the plots for exploration and check conclusions analytically.

Built with React, TypeScript, Vite, Plotly.js, mathjs and KaTeX. The experiments draw on Oppenheim and Willsky’s *Signals and Systems*.

[LINYEANSHU](https://github.com/LINYEANSHU) · [MIT license](LICENSE) · Dependencies retain their own licenses.
