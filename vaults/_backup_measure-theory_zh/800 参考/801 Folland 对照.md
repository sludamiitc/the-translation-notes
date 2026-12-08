---
title: Folland 对照
chapter: 参考
tags:
  - 测度论
  - 参考
  - Folland
status: 完成
---

# Folland 对照

> [!abstract] 这一篇做什么
> 本库主干是 Axler。想在某个主题上再深一层时，按这张表跳到 Folland《Real Analysis》第二版对应小节。表里只给**章节级**对应，不给定理编号——两书编号体系不同，硬套会错。

## 1. 总览

| 主题 | 本库 | Folland |
|---|---|---|
| σ-代数、测度、外测度 | [[102 σ-代数与可测函数]]、[[103 测度]]、[[101 外测度]] | §1.2 σ-algebras、§1.3 Measures、§1.4 Outer measures |
| $\mathbb{R}$ 上的 Borel 测度 | [[104 Lebesgue 测度]] | §1.5 Borel measures on the real line |
| 可测函数 | [[102 σ-代数与可测函数]] | §2.1 Measurable functions |
| 积分 | [[201 非负函数积分]]、[[202 单调收敛定理与实值积分]] | §2.2 Integration of nonnegative functions、§2.3 Integration of complex functions |
| 收敛模式 | [[105 收敛模式]] | §2.4 Modes of convergence |
| 乘积测度 | [[401 乘积 σ-代数与单调类定理]]、[[402 乘积测度]]、[[403 Tonelli 与 Fubini]] | §2.5 Product measures |
| $\mathbb{R}^n$ 积分 | [[404 R^n 上的 Lebesgue 积分]] | §2.6 The n-dimensional Lebesgue integral |
| 极坐标 | [[703 立体角与半球测度]] | §2.7 Integration in polar coordinates |
| 符号测度、RN | [[501 全变差]]、[[502 Hahn 与 Jordan 分解]]、[[503 Radon–Nikodym 定理]] | §3.1 Signed measures、§3.2 The Lebesgue–Radon–Nikodym theorem、§3.3 Complex measures |
| 微分 | [[301 极大函数与 Vitali 覆盖]]、[[302 Lebesgue 微分定理]]、[[303 密度点与不定积分]] | §3.4 Differentiation on Euclidean space、§3.5 Functions of bounded variation |

## 2. Folland 有、Axler 主干没有的三块

1. **$L^p$ 对偶与插值**（§6.1–6.5）：包括 Riesz 表示、弱 $L^p$、Marcinkiewicz 插值。做重要性采样的方差界、$L^p$ 收敛速率时有用。
2. **Radon 测度**（§7）：$C_c(X)$ 上的正线性泛函、Riesz–Markov 表示、正则性。图形学里几乎用不到，但做"测度即泛函"的抽象视角时很好用。
3. **Fourier 分析与分布**（§8–9）：把 [[704 L2 空间与球谐投影]] 的球面情形推广到 $\mathbb{R}^n$；分布理论是理解 delta 光源（点光源、环境贴图里的 Dirac）的严格工具。

## 3. 读法建议

- **第一遍**：只读 §1.2–1.4、§2.1–2.5，对照本库卷一、卷二，重点看 Folland 如何处理"扩展实数"和"$\sigma$-有限"。
- **第二遍**：§3.1–3.3，对照 [[503 Radon–Nikodym 定理]]，看两种证明路线（Hahn 分解路线 vs $L^2$ 路线）。
- **查用**：§2.6–2.7 的极坐标公式、§3.4 的覆盖引理，是写渲染器时最常回来查的两处。

> [!warning] 记号差异
> Folland 用 $\int f\,d\mu$ 与 $\int f(x)\,d\mu(x)$ 混用，且把"$\mu$-a.e."写成 "$\mu$-almost everywhere"；他的 $\sigma$-代数常记作 $\mathcal{M}$，与 Axler 的 Lebesgue 可测集族 $\mathcal{M}$ 含义不同，别混。

## 4. 与 Axler 的风格差异

| | Axler | Folland |
|---|---|---|
| 起点 | 从 $\mathbb{R}$ 上的外测度讲起，动机充分 | 直接从抽象测度空间讲起 |
| 证明密度 | 几乎每步都给理由，适合自学 | 有时一步跨两级，适合第二遍 |
| 概率 | 第 12 章专门讲 | 第 10 章（LLN、CLT、Wiener 过程） |
| 习题 | 有答案提示，难度平滑 | 难度跨度大 |

## 关联

- [[802 Capinski 与 Bartle 对照]]
- [[803 定理速查]]
- [[010 阅读路线]]
