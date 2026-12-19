[English](README.md) · **简体中文**　|　[打开实验室](https://linyeanshu.github.io/signals-lab/) · [本地运行](#本地运行) · [Windows x64](#windows-x64)

<a href="https://linyeanshu.github.io/signals-lab/"><img src="assets/readme/two-tone.svg" width="100%" alt="信号与系统实验室。每秒采样 10 次时，7 Hz 分量折叠到 3 Hz，与原有的 3 Hz 分量重合。"></a>

# 7 Hz 的声音去哪了？

**[直接试试双音采样挑战](https://linyeanshu.github.io/signals-lab/#sampling?s=eyJ2IjoxLCJ2aWV3Ijoic2FtcGxpbmciLCJkYXRhIjp7InByZXNldElkIjoidHdvLXRvbmUiLCJmcyI6MTAsImNoYWxsZW5nZSI6dHJ1ZX19)**。在信号与系统实验室里，用 10 Hz 的采样率记录 3 Hz 和 7 Hz 两个正弦波，听听重建信号，再把消失的高音找回来。

1. 如果挑战没有自动打开，在「采样·混叠」里点「载入挑战」。先「试听原信号」，再「试听重建」。播放时两个频率都会放大 110 倍，落到人耳可听的范围。
2. 看「混叠折叠」一栏。高频分量的答案选 **3 Hz**，它和原来的低频分量重合了。
3. 把「采样率」调到 **16 Hz**，再听一次。两个音分开了。再试试 **14 Hz**，这次每个采样点都恰好落在 7 Hz 正弦波的过零点上，高音又消失了。

<details>
<summary>为什么采样后的波幅也变小了？</summary>

预设信号是 `sin(2*pi*3*t) + 0.6*sin(2*pi*7*t)`。在每个采样时刻 $t=n/10$，7 Hz 和 3 Hz 两个正弦函数的值互为相反数。把各自的振幅乘进去再相加，就得到

$$x[n]=(1-0.6)\sin(2\pi\cdot 3n/10)=0.4\sin(2\pi\cdot 3n/10).$$

比较振幅时请看图。播放器会分别归一化两段音频。封面用 Hz 标出了输入信号的两个频率，实验里的频谱横轴使用角频率，单位是 rad/s。要通过挑战，有效采样率必须大于 14 Hz 且不超过 16 Hz。

</details>

## 七个实验

点击下表中的链接，或在输入框外按数字键 **1–7** 切换实验。顶栏可以切换中英文。下表按当前源码编写，在线演示的版本可能稍早。

| 快捷键与实验 | 动手试试 |
| --- | --- |
| [1 · 傅里叶变换](https://linyeanshu.github.io/signals-lab/#fourier) | 把矩形脉冲拉宽，观察频谱零点如何靠拢。切换 CTFT 和 DTFT 预设，查看相位与 Parseval 能量校验。 |
| [2 · 拉普拉斯 3D](https://linyeanshu.github.io/signals-lab/#laplace) | 把切面移到 σ = 0。若虚轴落在收敛域内，对照切面与傅里叶变换。3D 曲面需要 WebGL。 |
| [3 · 变换原理动画](https://linyeanshu.github.io/signals-lab/#anim) | 点击频谱选定 ω₀，拖动「积分进度」暂停查看复平面轨迹，再点「看终值」。开启「共振寻峰挑战」，找出两个隐藏的峰。 |
| [4 · 采样与混叠](https://linyeanshu.github.io/signals-lab/#sampling) | 改变采样率，对照采样点、周期重复的频谱和 sinc 重建波形。 |
| [5 · 信号性质](https://linyeanshu.github.io/signals-lab/#props) | 让信号延迟，观察相位变化时幅度谱如何保持不变。也可以试试尺度变换、微分和卷积定理。 |
| [6 · 卷积](https://linyeanshu.github.io/signals-lab/#conv) | 选两个矩形，点「找最大 \|y\|」停在三角形顶点。往回拖动进度条，看看两个矩形的重叠部分怎样缩小。 |
| [7 · 系统与零极点](https://linyeanshu.github.io/signals-lab/#sys) | 在 s 或 z 平面移动极点，观察响应。试着设计一个因果稳定滤波器，使增益在 1 rad/s 处大于 0.75，在 4 rad/s 处小于 0.15。 |

傅里叶积分和卷积动画都能用**空格键**播放或暂停。想换成自己的波形，可以先在连续时间傅里叶变换里输入 `exp(-t*t)`。[表达式解析器](src/lib/parser.ts) 使用受限的 mathjs 语法，支持 `u`、`rect`、`tri`、归一化的 `sinc` 和虚数单位 `j`。

**保存实验。** 每个模块可以在当前浏览器保存一份配置，也可以导出 JSON 换设备继续，或把图表导出为 PNG。「分享链接」会把实验参数写进网址。给同学发链接时建议从在线版生成，localhost 地址会指向对方自己的电脑。

<details>
<summary>查看电脑和手机浏览器的界面</summary>

<img src="assets/readme/current-desktop.png" width="100%" alt="傅里叶实验在电脑上同时展示输入波形、幅度谱、相位谱和能量校验">

<img src="assets/readme/current-mobile.png" width="390" alt="手机浏览器中纵向排列的傅里叶实验图表">

</details>

## 本地运行

在仓库根目录执行以下命令。推荐使用与 [CI](.github/workflows/ci.yml) 一致的 Node.js 22 最新补丁版，也可以用 Node.js 24。

```sh
npm ci
npm run dev
```

打开 Vite 在终端显示的地址，通常为 [http://localhost:5173](http://localhost:5173)。按 **4**，点「载入挑战」，就能在本地复现开头的实验。计算在浏览器中完成，无需账号或后端。Plotly 和数学库体积较大，首次加载可能需要稍等片刻。

<details>
<summary>测试、构建和预览</summary>

```sh
npm test
npm run build
npm run preview
```

构建时先检查 TypeScript 类型，再由 Vite 生成 `dist/`。开发模式还会运行九项[数学自检](src/lib/devtests.ts)，在浏览器控制台查看 `window.__devtestResults` 即可。

[数值计算模块](src/lib/numeric.ts) 对满足条件的大型等距频率网格使用基于 FFT 的 Chirp Z 变换，对小规模或非等距网格保留直接积分。[回归测试](test/numeric.test.mjs) 用独立的梯形积分逐点比对结果，并检查积分动画的终值。移动拉普拉斯切面时会复用[已计算的曲面](src/views/LaplaceLab.tsx)。

</details>

## Windows x64

[**下载 v1.0.0 便携版 ZIP**](https://github.com/LINYEANSHU/signals-lab/releases/download/windows-v1.0.0/signals-lab-windows-x64.zip)。完整解压后双击 `Signals Lab.exe`，七个实验均可离线使用。

[这个旧版本](https://github.com/LINYEANSHU/signals-lab/releases/tag/windows-v1.0.0) 尚无本地存档、分享链接、试听、挑战和新版动画控制。要复现开头的实验，在「采样·混叠」中选「双音」，手动把采样率从 10 Hz 调到 16 Hz。要打包当前源码，在 Windows x64 上使用 Node.js 24，从仓库根目录运行 [`node desktop/build.cjs`](desktop/build.cjs)，产物位于 `desktop/dist/`。

<details>
<summary>查看 Windows 版的拉普拉斯曲面</summary>

<img src="assets/readme/windows-desktop.webp" width="100%" alt="Windows 版展示拉普拉斯曲面、极点标记和可移动切面">

</details>

## 怎样解读图上的数值

- **有限观察窗。** CTFT 是数值近似，信号在窗口边缘仍未衰减时可能出现频谱泄漏。有限样本的 sinc 重建在边缘附近可能有误差，99% 能量带宽也是估计值。
- **卷积。** 连续和离散时间的滑动演示都使用两个输入信号的实部做卷积。
- **系统。** 连续时间仿真支持带直接项的一阶和二阶模型。即使限制了仿真时长，不稳定响应仍可能溢出。离散仿真将幅值限制在 ±10⁸。图形适合探索规律，数学结论还需解析验证。

项目使用 React、TypeScript、Vite、Plotly.js、mathjs 和 KaTeX。实验编排参考了 Oppenheim 与 Willsky 的《Signals and Systems》。

[LINYEANSHU](https://github.com/LINYEANSHU) · [MIT 许可](LICENSE) · 各依赖保留各自的许可。
