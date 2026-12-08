---
id: 801
title: Folland 对照
topics: [measure-theory, reference]
lang: zh-en
status: 完成
chapter: 参考
---



::: {.callout .abstract head="这一篇做什么 / What this note does"}
::: {.bi}
The main line of this library is Axler. When you want one level deeper on a topic, jump from this table to the corresponding section of Folland, *Real Analysis*, 2nd edition. The table is deliberately **section-level**: the two books number theorems differently, and forcing a bijection between the numbering schemes produces errors.
=== 
本库主干是 Axler。想在某个主题上再深一层时，按这张表跳到 Folland《Real Analysis》第二版对应小节。表里只给**章节级**对应，不给定理编号——两书编号体系不同，硬套会错。
:::

:::


## 1. 总览 / Overview

::: {.bi}
Left column: the English name Folland uses. Middle: the Chinese term used throughout this library. Right: where the topic lives in this library and in Folland.
=== 
左列是 Folland 用的英文名，中列是本库全库统一的中文译名，右列是该主题在本库与 Folland 中的位置。
:::


| English | 中文 | 说明（本库 / Folland） |
|---|---|---|
| σ-algebras, measures, outer measures | σ-代数、测度、外测度 | [102 σ-代数与可测函数](102-σ-代数与可测函数.html)、[103 测度](103-测度.html)、[101 外测度](101-外测度.html) / §1.2 σ-algebras、§1.3 Measures、§1.4 Outer measures |
| Borel measures on the real line | $\mathbb{R}$ 上的 Borel 测度 | [104 Lebesgue 测度](104-Lebesgue-测度.html) / §1.5 Borel measures on the real line |
| measurable functions | 可测函数 | [102 σ-代数与可测函数](102-σ-代数与可测函数.html) / §2.1 Measurable functions |
| integration | 积分 | [201 非负函数积分](201-非负函数积分.html)、[202 单调收敛定理与实值积分](202-单调收敛定理与实值积分.html) / §2.2 Integration of nonnegative functions、§2.3 Integration of complex functions |
| modes of convergence | 收敛模式 | [105 收敛模式](105-收敛模式.html) / §2.4 Modes of convergence |
| product measures | 乘积测度 | [401 乘积 σ-代数与单调类定理](401-乘积-σ-代数与单调类定理.html)、[402 乘积测度](402-乘积测度.html)、[403 Tonelli 与 Fubini](403-Tonelli-与-Fubini.html) / §2.5 Product measures |
| the n-dimensional Lebesgue integral | $\mathbb{R}^n$ 积分 | [404 R^n 上的 Lebesgue 积分](404-R^n-上的-Lebesgue-积分.html) / §2.6 The n-dimensional Lebesgue integral |
| integration in polar coordinates | 极坐标 | [703 立体角与半球测度](703-立体角与半球测度.html) / §2.7 Integration in polar coordinates |
| signed measures, Lebesgue–Radon–Nikodym | 符号测度、RN | [501 全变差](501-全变差.html)、[502 Hahn 与 Jordan 分解](502-Hahn-与-Jordan-分解.html)、[503 Radon–Nikodym 定理](503-Radon–Nikodym-定理.html) / §3.1 Signed measures、§3.2 The Lebesgue–Radon–Nikodym theorem、§3.3 Complex measures |
| differentiation on Euclidean space | 微分 | [301 极大函数与 Vitali 覆盖](301-极大函数与-Vitali-覆盖.html)、[302 Lebesgue 微分定理](302-Lebesgue-微分定理.html)、[303 密度点与不定积分](303-密度点与不定积分.html) / §3.4 Differentiation on Euclidean space、§3.5 Functions of bounded variation |

## 2. Folland 有、Axler 主干没有的三块 / Three blocks Folland has and the Axler spine does not

::: {.bi}
1. **$L^p$ duality and interpolation** (§6.1–6.5): Riesz representation, weak $L^p$, Marcinkiewicz interpolation. Useful for variance bounds and $L^p$ convergence rates in importance sampling.
2. **Radon measures** (§7): positive linear functionals on $C_c(X)$, the Riesz–Markov representation theorem, regularity. Almost unused in graphics, but excellent for the abstract "a measure is a functional" viewpoint.
3. **Fourier analysis and distributions** (§8–9): generalizes the spherical case of [704 L2 空间与球谐投影](704-L2-空间与球谐投影.html) to $\mathbb{R}^n$; distribution theory is the rigorous tool for delta light sources (point lights, Dirac masses in environment maps).
=== 
1. **$L^p$ 对偶与插值**（§6.1–6.5）：包括 Riesz 表示、弱 $L^p$、Marcinkiewicz 插值。做重要性采样的方差界、$L^p$ 收敛速率时有用。
2. **Radon 测度**（§7）：$C_c(X)$ 上的正线性泛函、Riesz–Markov 表示、正则性。图形学里几乎用不到，但做"测度即泛函"的抽象视角时很好用。
3. **Fourier 分析与分布**（§8–9）：把 [704 L2 空间与球谐投影](704-L2-空间与球谐投影.html) 的球面情形推广到 $\mathbb{R}^n$；分布理论是理解 delta 光源（点光源、环境贴图里的 Dirac）的严格工具。
:::


## 3. 读法建议 / How to read it

::: {.bi}
- **First pass**: only §1.2–1.4 and §2.1–2.5, alongside volumes I and II of this library. Watch in particular how Folland handles "extended real numbers" and "$\sigma$-finiteness".
- **Second pass**: §3.1–3.3, alongside [503 Radon–Nikodym 定理](503-Radon–Nikodym-定理.html), comparing the two proof routes (the Hahn-decomposition route versus the $L^2$ route).
- **Reference use**: the polar-coordinate formulas of §2.6–2.7 and the covering lemmas of §3.4 are the two places you will come back to most often when writing a renderer.
=== 
- **第一遍**：只读 §1.2–1.4、§2.1–2.5，对照本库卷一、卷二，重点看 Folland 如何处理"扩展实数"和"$\sigma$-有限"。
- **第二遍**：§3.1–3.3，对照 [503 Radon–Nikodym 定理](503-Radon–Nikodym-定理.html)，看两种证明路线（Hahn 分解路线 vs $L^2$ 路线）。
- **查用**：§2.6–2.7 的极坐标公式、§3.4 的覆盖引理，是写渲染器时最常回来查的两处。
:::



::: {.callout .warning head="记号差异 / Notational differences"}
::: {.bi}
Folland mixes $\int f\,d\mu$ with $\int f(x)\,d\mu(x)$ and writes "$\mu$-almost everywhere" in full. He often denotes a σ-algebra by $\mathcal{M}$, which does **not** mean the same thing as Axler's family of Lebesgue measurable sets $\mathcal{M}$; do not conflate them.
=== 
Folland 用 $\int f\,d\mu$ 与 $\int f(x)\,d\mu(x)$ 混用，且把"$\mu$-a.e."写成 "$\mu$-almost everywhere"；他的 $\sigma$-代数常记作 $\mathcal{M}$，与 Axler 的 Lebesgue 可测集族 $\mathcal{M}$ 含义不同，别混。
:::

:::


## 4. 与 Axler 的风格差异 / How the two styles differ

| English | 中文 | 说明（Axler / Folland） |
|---|---|---|
| starting point | 起点 | 从 $\mathbb{R}$ 上的外测度讲起，动机充分 / 直接从抽象测度空间讲起 |
| density of proof | 证明密度 | 几乎每步都给理由，适合自学 / 有时一步跨两级，适合第二遍 |
| probability | 概率 | 第 12 章专门讲 / 第 10 章（LLN、CLT、Wiener 过程） |
| exercises | 习题 | 有答案提示，难度平滑 / 难度跨度大 |

## 关联 / See also

- [802 Capinski 与 Bartle 对照](802-Capinski-与-Bartle-对照.html)
- [803 定理速查](803-定理速查.html)
- [010 阅读路线](010-阅读路线.html)