---
id: 802
title: Capinski 与 Bartle 对照
topics: [measure-theory, reference]
lang: zh-en
status: 完成
chapter: 参考
---



::: {.callout .abstract head="这一篇做什么 / What this note does"}
::: {.bi}
How to use two shorter, faster, more probability-oriented alternative textbooks. Capinski & Kopp, *Measure, Integral and Probability*, ends every chapter with a probability section, which is excellent for building intuition; Bartle, *The Elements of Integration and Lebesgue Measure*, compresses measure theory into a little over 100 pages, which is excellent for a quick pass over the skeleton.
=== 
两本"更短、更快、更偏概率"的替代教材怎么用。Capinski & Kopp《Measure, Integral and Probability》每章末尾都接一段概率，适合建立直觉；Bartle《The Elements of Integration and Lebesgue Measure》把测度论压到 100 页出头，适合速通。
:::

:::


## 1. Capinski & Kopp 章节映射（已核对目录） / Chapter map for Capinski & Kopp

| English | 中文 | 说明（对应本库） |
|---|---|---|
| Ch. 1 Motivation and preliminaries | 第 1 章：动机与预备 | 集合、可数性、拓扑、Riemann 积分局限、随机取数 → [101 外测度](101-外测度.html) 的动机部分、[204 Riemann 积分与 Lebesgue 积分](204-Riemann-积分与-Lebesgue-积分.html) |
| Ch. 2 Measure | 第 2 章：测度 | 零测集、外测度、Lebesgue 可测集、基本性质、Borel 集、概率 → [101 外测度](101-外测度.html)、[103 测度](103-测度.html)、[104 Lebesgue 测度](104-Lebesgue-测度.html) |
| Ch. 3 Measurable functions | 第 3 章：可测函数 | 扩展实数轴、定义、例子、性质、随机变量 → [102 σ-代数与可测函数](102-σ-代数与可测函数.html)、[601 概率空间与独立性](601-概率空间与独立性.html) |
| Ch. 4 Integral | 第 4 章：积分 | 定义、MCT、可积函数、DCT、与 Riemann 的关系、逼近、概率 → [201 非负函数积分](201-非负函数积分.html)、[202 单调收敛定理与实值积分](202-单调收敛定理与实值积分.html)、[203 控制收敛定理](203-控制收敛定理.html) |
| Ch. 5 Spaces of integrable functions | 第 5 章：可积函数空间 | $L^1$、$L^2$、$L^p$ 完备性、矩、独立性 → [704 L2 空间与球谐投影](704-L2-空间与球谐投影.html) |
| Ch. 6 Product measures | 第 6 章：乘积测度 | 多维 Lebesgue、乘积 σ-域、构造、Fubini、联合分布 → [401 乘积 σ-代数与单调类定理](401-乘积-σ-代数与单调类定理.html)、[402 乘积测度](402-乘积测度.html)、[403 Tonelli 与 Fubini](403-Tonelli-与-Fubini.html) |
| Ch. 7 Limit theorems | 第 7 章：极限定理 | 收敛模式、依概率收敛、WLLN、Borel–Cantelli、SLLN、弱收敛、CLT → [105 收敛模式](105-收敛模式.html)、[602 分布、密度与大数定律](602-分布、密度与大数定律.html) |


::: {.callout .warning head="一个常见误解 / A common misunderstanding"}
::: {.bi}
Capinski **does not** contain the Radon–Nikodym theorem. He only uses "the density of an absolutely continuous measure" as an example in §4.7.2, and never states a general existence theorem. To learn RN you must go back to [503 Radon–Nikodym 定理](503-Radon–Nikodym-定理.html) (Axler §9B) or to Folland §3.2.
=== 
Capinski **没有** Radon–Nikodym 定理。它只在 §4.7.2 用"绝对连续测度的密度"举例，没有给出一般存在性定理。想学 RN 必须回到 [503 Radon–Nikodym 定理](503-Radon–Nikodym-定理.html)（Axler §9B）或 Folland §3.2。
:::

:::


## 2. Capinski 的独特价值 / What Capinski does better

::: {.bi}
- **§4.7.2 absolutely continuous measures and density examples**: "density" is explained earlier and more concretely than in Axler, which is good for building intuition before RN.
- **§7.2 limit theorems**: Borel–Cantelli, the SLLN and the CLT all live here; Axler only reaches the WLLN. Worth filling in when you care about Monte Carlo convergence rates.
- **The "Probability" section at the end of every chapter**: measure-theoretic conclusions are translated into probability language immediately, which makes it the shortest bridge from measure theory to rendering.
=== 
- **§4.7.2 绝对连续测度与密度举例**：把"密度"讲得比 Axler 更早、更具体，适合在学 RN 之前建立直觉。
- **§7.2 极限定理**：Borel–Cantelli、SLLN、CLT 都在这里，Axler 只讲到 WLLN。做蒙特卡洛收敛速率时值得补。
- **每章 "Probability" 小节**：把测度论结论立刻翻译成概率语言，是"测度论 → 渲染"最短的桥。
:::


## 3. Bartle 章节映射（已核对目录） / Chapter map for Bartle

| English | 中文 | 说明（对应本库） |
|---|---|---|
| Ch. 1 Introduction | 第 1 章：引言 | Riemann 积分的不足 → [101 外测度](101-外测度.html) |
| Ch. 2 Measurable Functions | 第 2 章：可测函数 | → [102 σ-代数与可测函数](102-σ-代数与可测函数.html) |
| Ch. 3 Measures | 第 3 章：测度 | → [103 测度](103-测度.html) |
| Ch. 4 The Integral | 第 4 章：积分 | → [201 非负函数积分](201-非负函数积分.html) |
| Ch. 5 Integrable Functions | 第 5 章：可积函数 | → [202 单调收敛定理与实值积分](202-单调收敛定理与实值积分.html) |
| Ch. 6 The Lebesgue Spaces $L^p$ | 第 6 章：Lebesgue 空间 $L^p$ | → [704 L2 空间与球谐投影](704-L2-空间与球谐投影.html) |
| Ch. 7 Modes of Convergence | 第 7 章：收敛模式 | → [105 收敛模式](105-收敛模式.html) |
| Ch. 8 Decomposition of Measures | 第 8 章：测度分解 | → [501 全变差](501-全变差.html)、[502 Hahn 与 Jordan 分解](502-Hahn-与-Jordan-分解.html)、[503 Radon–Nikodym 定理](503-Radon–Nikodym-定理.html) |
| Ch. 9 Generation of Measures | 第 9 章：测度的生成 | → [104 Lebesgue 测度](104-Lebesgue-测度.html) |
| Ch. 10 Product Measures | 第 10 章：乘积测度 | → [401 乘积 σ-代数与单调类定理](401-乘积-σ-代数与单调类定理.html)、[403 Tonelli 与 Fubini](403-Tonelli-与-Fubini.html) |
| Ch. 11–17 The Elements of Lebesgue Measure | 第 11–17 章：Lebesgue 测度要义 | 区间体积、外测度、可测集、例子、逼近、可加性、不可测集 → [104 Lebesgue 测度](104-Lebesgue-测度.html) 的深化 |

## 4. 三本书怎么配 / How to combine the three books

::: {.bi}
- **Read only one**: Axler (the spine of this library); its proofs are the most complete.
- **In a hurry**: Bartle Ch. 1–5 plus Ch. 8 gets you through the skeleton in two days; then come back to Axler for the proofs.
- **To connect with probability**: Capinski Ch. 2–4 plus Ch. 7, doing the probability section at the end of each chapter as you go.
- **The combination to avoid**: reading all three books word by word. Reading the same theorems three times has diminishing returns.
=== 
- **只读一本**：Axler（本库主干），证明最完整。
- **想快**：Bartle 第 1–5 章 + 第 8 章，两天能过一遍骨架，再回 Axler 补证明。
- **想连概率**：Capinski 第 2–4 章 + 第 7 章，边读边做它每章末尾的概率小节。
- **别做的组合**：三本同时逐字读。同一批定理读三遍证明，收益递减。
:::


## 关联 / See also

- [801 Folland 对照](801-Folland-对照.html)
- [010 阅读路线](010-阅读路线.html)
- [803 定理速查](803-定理速查.html)