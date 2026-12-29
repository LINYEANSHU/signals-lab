<div align="center">

# Signals Lab · 交互式信号与系统实验室

**七大可视化信号处理实验 — FFT Chirp-Z 傅里叶变换、拉普拉斯 3D 复平面、采样混叠试听、滑动卷积与零极点滤波器**

[![在线试玩](https://img.shields.io/badge/在线试玩-打开实验室-0891b2?style=for-the-badge&logo=googlechrome&logoColor=white)](https://linyeanshu.github.io/signals-lab/)
[![Windows v1.1.0](https://img.shields.io/badge/Windows_x64-v1.1.0_便携版-0078d4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/LINYEANSHU/signals-lab/releases/tag/windows-v1.1.0)
[![CI](https://img.shields.io/github/actions/workflow/status/LINYEANSHU/signals-lab/ci.yml?branch=main&style=for-the-badge&label=CI)](https://github.com/LINYEANSHU/signals-lab/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-f59e0b?style=for-the-badge)](LICENSE)

[English](README.md) · **简体中文** · [版本发布](https://github.com/LINYEANSHU/signals-lab/releases) · [下载 Windows x64 v1.1.0](https://github.com/LINYEANSHU/signals-lab/releases/download/windows-v1.1.0/signals-lab-windows-x64.zip)

<br />

<a href="https://linyeanshu.github.io/signals-lab/">
  <img src="assets/readme/two-tone.svg" alt="信号与系统实验室：10 Hz 采样时 7 Hz 分量混叠折叠至 3 Hz" width="100%" />
</a>

<br />

**[▶ 打开实验室](https://linyeanshu.github.io/signals-lab/)** &nbsp;·&nbsp; **[▶ 直接试试双音混叠挑战](https://linyeanshu.github.io/signals-lab/#sampling?s=eyJ2IjoxLCJ2aWV3Ijoic2FtcGxpbmciLCJkYXRhIjp7InByZXNldElkIjoidHdvLXRvbmUiLCJmcyI6MTAsImNoYWxsZW5nZSI6dHJ1ZX19)** &nbsp;·&nbsp; **[⬇ 下载 Windows x64 v1.1.0](https://github.com/LINYEANSHU/signals-lab/releases/download/windows-v1.1.0/signals-lab-windows-x64.zip)**

</div>

---

> [!TIP]
> **`v1.1.0` 更新亮点：** 大网格频谱扫描升级 FFT Chirp-Z 变换加速、傅里叶积分动画随当前游标实时积分、进度条拖拽与「共振寻峰挑战」、带音频试听的「双音混叠挑战」、单模块本地存档与分享链接、拉普拉斯 3D 曲面缓存复用，以及同步更新的 **Windows x64 `v1.1.0` 便携桌面版**。

## ✨ 核心亮点

| 特性 | 实际体验 |
| --- | --- |
| **七大交互式实验模块** | 键盘 `1`–`7` 一键切换：傅里叶变换（CTFT/DTFT）、拉普拉斯 3D、变换原理动画、采样与混叠、信号性质、滑动卷积、系统与零极点。 |
| **听得见的混叠与可拖拽动画** | 用 10 Hz 采样 3 Hz + 7 Hz 双音并直接试听重建音频（放大 110 倍至可听频段）；自由拖拽复平面积分轨迹，或在卷积中一键定位 `Max |y|` 峰值。 |
| **自定义数学表达式** | 输入如 `exp(-t*t)` 的自定义波形，安全解析 `u`、`rect`、`tri`、归一化 `sinc` 与虚数单位 `j`。 |
| **高性能数值内核** | 等距大频点网格采用 FFT Chirp-Z 变换加速，小网格/非等距网格保留直接积分，配有独立梯形积分回归校验。 |
| **链接分享 + 离线桌面版** | 支持分模块本地存档、JSON 导入导出、图表 PNG 导出与 URL 参数分享；**Windows x64 `v1.1.0`** 七大实验完全离线可用。 |

---

## 🎧 60 秒体验：7 Hz 的声音去哪了？

1. 打开 **[双音混叠挑战](https://linyeanshu.github.io/signals-lab/#sampling?s=eyJ2IjoxLCJ2aWV3Ijoic2FtcGxpbmciLCJkYXRhIjp7InByZXNldElkIjoidHdvLXRvbmUiLCJmcyI6MTAsImNoYWxsZW5nZSI6dHJ1ZX19)**（用 10 Hz 采样 3 Hz + 7 Hz），先点「试听原信号」再点「试听重建」。
2. 在「混叠折叠」一栏选 **3 Hz**——高频分量恰好折叠并重合到 3 Hz 上。
3. 把采样率调至 **16 Hz** 重新试听，两个音瞬间分开；再试 **14 Hz**，每个采样点都精准落在 7 Hz 正弦波的过零点上，高音又消失了！

<details>
<summary>为什么 10 Hz 采样后波幅也变小了？</summary>

预设信号为 `sin(2*pi*3*t) + 0.6*sin(2*pi*7*t)`。在采样时刻 $t = n/10$ 时，7 Hz 与 3 Hz 两项恰好反相，叠加结果为：

$$x[n] = (1 - 0.6)\sin(2\pi \cdot 3n/10) = 0.4\sin(2\pi \cdot 3n/10).$$

通过挑战需要将有效采样率保持在大于 14 Hz 且不超过 16 Hz。

</details>

---

## 🔬 七大实验速览（快捷键 `1`–`7`）

| 快捷键 · 实验 | 推荐玩法 |
| --- | --- |
| [1 · 傅里叶变换](https://linyeanshu.github.io/signals-lab/#fourier) | 拉宽矩形脉冲观察频谱零点靠拢；对照 CTFT / DTFT、相位谱与 Parseval 能量校验 |
| [2 · 拉普拉斯 3D](https://linyeanshu.github.io/signals-lab/#laplace) | 将切面滑到 `σ = 0`（收敛域内），直观对比虚轴切面与傅里叶变换（WebGL） |
| [3 · 变换原理动画](https://linyeanshu.github.io/signals-lab/#anim) | 点击频谱选定 `ω₀`，拖拽「积分进度」看复平面轨迹，挑战「共振寻峰」 |
| [4 · 采样与混叠](https://linyeanshu.github.io/signals-lab/#sampling) | 实时调节采样率，对照采样点、周期延拓频谱、sinc 重建与音频试听 |
| [5 · 信号性质](https://linyeanshu.github.io/signals-lab/#props) | 时移信号观察相位旋转而幅度谱不变；探索尺度变换、微分与卷积定理 |
| [6 · 卷积](https://linyeanshu.github.io/signals-lab/#conv) | 选两个矩形波，点「找最大 \|y\|」停在三角顶点，拖拽进度条看重叠面积（空格播放/暂停） |
| [7 · 系统与零极点](https://linyeanshu.github.io/signals-lab/#sys) | 在 `s`/`z` 平面拖动极点，完成因果稳定滤波器挑战（1 rad/s 增益 >0.75，4 rad/s <0.15） |

---

## 📦 快速开始

### 方式一：下载 Windows x64 便携版（`v1.1.0`）

1. 下载 **[signals-lab-windows-x64.zip（`windows-v1.1.0`）](https://github.com/LINYEANSHU/signals-lab/releases/download/windows-v1.1.0/signals-lab-windows-x64.zip)**。
2. 完整解压后双击 **`Signals Lab.exe`**，七大实验均可完全离线运行。

### 方式二：从源码本地启动（Node.js 22+ / 24+）

```bash
git clone https://github.com/LINYEANSHU/signals-lab.git
cd signals-lab
npm ci
npm run dev
```

打开 **http://localhost:5173**，按 `4` 进入采样与混叠实验。

```bash
npm test            # 运行数值回归测试（test/numeric.test.mjs）
npm run build       # TypeScript 类型检查 + Vite 构建至 dist/
npm run preview     # 预览生产构建
node desktop/build.cjs  # 构建 Windows x64 便携版（需 Node.js 24+）
```

---

## 🖼️ 界面预览

<details>
<summary>展开查看 Windows 3D 拉普拉斯曲面、浏览器桌面端与移动端视图</summary>

<br />

**Windows 桌面版 — 拉普拉斯 3D 曲面与可移动切面**

![Signals Lab Windows 桌面版拉普拉斯曲面](assets/readme/windows-desktop.webp)

**浏览器桌面端 — 傅里叶变换与能量校验**

![Signals Lab 浏览器桌面端](assets/readme/current-desktop.png)

**移动端布局**

<img src="assets/readme/current-mobile.png" width="390" alt="Signals Lab 移动端界面" />

</details>

---

## 📋 数值边界说明

- **有限观察窗：** 截断窗口上的数值 CTFT 可能产生频谱泄漏，有限样本 sinc 重建边缘存在误差，99% 能量带宽为近似估计值。
- **系统与卷积：** 滑动卷积采用输入信号实部；连续系统仿真支持含直通项的一/二阶模型，离散仿真将幅值限制在 `±10⁸`。
- 核心模块：[src/lib/numeric.ts](src/lib/numeric.ts) · [src/lib/parser.ts](src/lib/parser.ts) · [src/lib/devtests.ts](src/lib/devtests.ts) · [src/views/LaplaceLab.tsx](src/views/LaplaceLab.tsx) · [test/numeric.test.mjs](test/numeric.test.mjs)

---

## 贡献者

- [LINYEANSHU](https://github.com/LINYEANSHU)

## 许可与致谢

[MIT](LICENSE) © 2026 LINYEANSHU。基于 React、TypeScript、Vite、Plotly.js、mathjs 与 KaTeX 构建（各依赖保留各自许可）。实验设计参考 Oppenheim & Willsky《Signals and Systems》。
