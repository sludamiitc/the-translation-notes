---
id: 1403
title: 乘积测度与 Radon–Nikodym
topics: [measure-theory]
sources: ["Axler, Measure, Integration & Real Analysis, §5A–5B, p.116–134; §9B, p.267–274"]
lang: zh-en
status: 译完
chapter: 测度论
level: 专题
prereq: [1402]
next: [1801]
---



::: {.callout .abstract head="本篇讲什么 / What this note covers"}
::: {.bi}
Two constructions that every renderer depends on. First: given measure spaces $(X,\mathcal{S},\mu)$ and $(Y,\mathcal{T},\nu)$, build the product measure $\mu\times\nu$ on $X\times Y$ and prove that integration against it can be done iteratively — Tonelli's Theorem (nonnegative integrands) and Fubini's Theorem (absolutely integrable integrands). Second: given a reference measure $\mu$, characterise the measures that "live on $\mu$'s null sets" (singular), those that "respect $\mu$'s null sets" (absolutely continuous), and prove that the latter all have a density: the Radon–Nikodym Theorem.
=== 
渲染器赖以生存的两个构造。其一：给定测度空间 $(X,\mathcal{S},\mu)$ 与 $(Y,\mathcal{T},\nu)$，在 $X\times Y$ 上造出乘积测度 $\mu\times\nu$，并证明关于它的积分可以迭代计算——Tonelli 定理（非负被积函数）与 Fubini 定理（绝对可积被积函数）。其二：给定参考测度 $\mu$，刻画「活在 $\mu$ 的零集上」的测度（奇异）与「尊重 $\mu$ 的零集」的测度（绝对连续），并证明后者一定有密度：这就是 Radon–Nikodym 定理。
:::

::: {.bi}
Radon–Nikodym is *the* reason a probability density exists. Without it, "$p(\omega)$" in a path tracer is a formal symbol with no referent; with it, $p=\frac{dP}{d\sigma}$ is a genuine function and every importance-sampling weight $\frac{p}{q}$ is a ratio of two such derivatives.
=== 
Radon–Nikodym 是「概率密度存在」的**唯一**理由。没有它，路径追踪里的「$p(\omega)$」只是个无所指的形式符号；有了它，$p=\frac{dP}{d\sigma}$ 是真正的函数，而每个重要性采样权重 $\frac{p}{q}$ 就是两个这样的导数之比。
:::

:::


## 0. 前置 / Prerequisites

- [1402 积分与收敛定理](1402-积分与收敛定理.html) —— Tonelli 的证明用 MCT（3.11）与 BCT（3.26）；Fubini 的证明用 Tonelli 加 $f=f^+-f^-$ 分解（3.17）；RN 的证明用 MCT 与 Riesz 表示定理。/ Tonelli uses MCT (3.11) and BCT (3.26); Fubini uses Tonelli plus 3.17; RN uses MCT and Riesz representation.
- [1401 测度与可测函数](1401-测度与可测函数.html) —— 乘积 σ-代数 $\mathcal{S}\otimes\mathcal{T}$ 是 2.27（最小 σ-代数）的直接应用；截口可测性（5.6, 5.9）依赖 2.33。/ $\mathcal{S}\otimes\mathcal{T}$ applies 2.27; cross-section measurability uses 2.33.
- [1203 内积空间与谱定理](1203-内积空间与谱定理.html) —— RN 证明中 $L^2(\nu+\mu)$ 上的 Riesz 表示定理是本篇唯一的 Hilbert 空间输入。/ The only Hilbert-space input: Riesz representation on $L^2(\nu+\mu)$.

本篇记号：$\mathcal{S}\otimes\mathcal{T}$ 是乘积 σ-代数；$\mu\times\nu$ 是乘积测度；$[E]_x$、$[E]^y$ 是截口（原书写作 $[E]_a$、$[E]^b$）；$\frac{d\nu}{d\mu}$ 是 Radon–Nikodym 导数，全篇统一。

## 5A 测度空间的乘积 / Products of Measure Spaces


::: {.callout .definition head="Definition 5.1 / 5.2（矩形与乘积 σ-代数）"}
::: {.bi}
(5.1) A **rectangle** in $X\times Y$ is a set of the form $A\times B$ with $A\subset X$, $B\subset Y$. (5.2) For measurable spaces $(X,\mathcal{S})$ and $(Y,\mathcal{T})$, the **product** $\mathcal{S}\otimes\mathcal{T}$ is the smallest σ-algebra on $X\times Y$ containing $\{A\times B:A\in\mathcal{S},\,B\in\mathcal{T}\}$; a **measurable rectangle** is such an $A\times B$ with $A\in\mathcal{S}$, $B\in\mathcal{T}$.
=== 
(5.1) $X\times Y$ 中的**矩形**是形如 $A\times B$ 的集合，$A\subset X$、$B\subset Y$。(5.2) 对可测空间 $(X,\mathcal{S})$ 与 $(Y,\mathcal{T})$，**乘积** $\mathcal{S}\otimes\mathcal{T}$ 是 $X\times Y$ 上包含全部 $\{A\times B:A\in\mathcal{S},B\in\mathcal{T}\}$ 的最小 σ-代数；这样的 $A\times B$（$A\in\mathcal{S},B\in\mathcal{T}$）称为**可测矩形**。
:::

::: {.bi}
*Notation warning.* One writes $\mathcal{S}\otimes\mathcal{T}$, never $\mathcal{S}\times\mathcal{T}$ — the latter already denotes the set of ordered pairs $(A,B)$.
=== 
*记号警告.* 写作 $\mathcal{S}\otimes\mathcal{T}$ 而非 $\mathcal{S}\times\mathcal{T}$——后者已经表示有序对 $(A,B)$ 的集合。
:::

:::



::: {.callout .definition head="Definition 5.3 / 5.7（集合与函数的截口）"}
::: {.bi}
(5.3) For $E\subset X\times Y$ and $a\in X$, $b\in Y$: $[E]_a=\{y\in Y:(a,y)\in E\}$ and $[E]^b=\{x\in X:(x,b)\in E\}$. (5.7) For $f:X\times Y\to\mathbb{R}$: $[f]_a(y)=f(a,y)$ and $[f]^b(x)=f(x,b)$.
=== 
(5.3) 对 $E\subset X\times Y$、$a\in X$、$b\in Y$：$[E]_a=\{y\in Y:(a,y)\in E\}$，$[E]^b=\{x\in X:(x,b)\in E\}$。(5.7) 对 $f:X\times Y\to\mathbb{R}$：$[f]_a(y)=f(a,y)$，$[f]^b(x)=f(x,b)$。
:::

:::



::: {.callout .theorem head="Theorem 5.6 / 5.9（截口保持可测性）"}
::: {.bi}
(5.6) If $E\in\mathcal{S}\otimes\mathcal{T}$ then $[E]_a\in\mathcal{T}$ for every $a\in X$ and $[E]^b\in\mathcal{S}$ for every $b\in Y$. (5.9) If $f$ is $\mathcal{S}\otimes\mathcal{T}$-measurable then $[f]_a$ is $\mathcal{T}$-measurable and $[f]^b$ is $\mathcal{S}$-measurable.
=== 
(5.6) 若 $E\in\mathcal{S}\otimes\mathcal{T}$，则对每个 $a\in X$ 有 $[E]_a\in\mathcal{T}$，对每个 $b\in Y$ 有 $[E]^b\in\mathcal{S}$。(5.9) 若 $f$ 是 $\mathcal{S}\otimes\mathcal{T}$-可测的，则 $[f]_a$ 是 $\mathcal{T}$-可测的、$[f]^b$ 是 $\mathcal{S}$-可测的。
:::

::: {.bi}
*Proof of 5.6.* Let $\mathcal{E}=\{E\subset X\times Y:\text{the conclusion holds for }E\}$. Measurable rectangles are in $\mathcal{E}$ by 5.5, and $\mathcal{E}$ is closed under complementation and countable unions because $[(X\times Y)\setminus E]_a=Y\setminus[E]_a$ and $[E_1\cup E_2\cup\cdots]_a=[E_1]_a\cup[E_2]_a\cup\cdots$. Hence $\mathcal{E}$ is a σ-algebra containing all measurable rectangles, so $\mathcal{E}\supseteq\mathcal{S}\otimes\mathcal{T}$.
=== 
*5.6 的证明.* 令 $\mathcal{E}=\{E\subset X\times Y:\text{结论对 }E\text{ 成立}\}$。由 5.5，可测矩形属于 $\mathcal{E}$；又 $[(X\times Y)\setminus E]_a=Y\setminus[E]_a$、$[E_1\cup E_2\cup\cdots]_a=[E_1]_a\cup[E_2]_a\cup\cdots$，故 $\mathcal{E}$ 对补与可数并封闭。于是 $\mathcal{E}$ 是含全部可测矩形的 σ-代数，从而 $\mathcal{E}\supseteq\mathcal{S}\otimes\mathcal{T}$。$\blacksquare$
:::

:::



::: {.callout .definition head="Definition 5.10 / Theorem 5.13（代数与有限并）"}
::: {.bi}
(5.10) $\mathcal{A}$ is an **algebra** on $W$ if $\varnothing\in\mathcal{A}$, $E\in\mathcal{A}\Rightarrow W\setminus E\in\mathcal{A}$, and $E,F\in\mathcal{A}\Rightarrow E\cup F\in\mathcal{A}$. (5.13) For measurable spaces $(X,\mathcal{S})$, $(Y,\mathcal{T})$: (a) the set of finite unions of measurable rectangles in $\mathcal{S}\otimes\mathcal{T}$ is an algebra on $X\times Y$; (b) every finite union of measurable rectangles can be rewritten as a finite union of **disjoint** measurable rectangles.
=== 
(5.10) 若 $\varnothing\in\mathcal{A}$、$E\in\mathcal{A}\Rightarrow W\setminus E\in\mathcal{A}$、$E,F\in\mathcal{A}\Rightarrow E\cup F\in\mathcal{A}$，则称 $\mathcal{A}$ 是 $W$ 上的**代数**。(5.13) 对可测空间 $(X,\mathcal{S}),(Y,\mathcal{T})$：(a) $\mathcal{S}\otimes\mathcal{T}$ 中可测矩形的有限并全体是 $X\times Y$ 上的代数；(b) 可测矩形的每个有限并都可改写为**不交**可测矩形的有限并。
:::

::: {.bi}
*Key identities.* Closure under finite intersections follows from $(A_j\times B_j)\cap(C_k\times D_k)=(A_j\cap C_k)\times(B_j\cap D_k)$; complementation from $(X\times Y)\setminus(A\times B)=\big((X\setminus A)\times Y\big)\cup\big(X\times(Y\setminus B)\big)$; and disjointification from
$$(A\times B)\cup(C\times D)=(A\times B)\ \cup\ \big(C\times(D\setminus B)\big)\ \cup\ \big((C\setminus A)\times(B\cap D)\big). \tag{5.14}$$
=== 
*关键恒等式.* 对有限交封闭由 $(A_j\times B_j)\cap(C_k\times D_k)=(A_j\cap C_k)\times(B_j\cap D_k)$ 得到；对补封闭由 $(X\times Y)\setminus(A\times B)=\big((X\setminus A)\times Y\big)\cup\big(X\times(Y\setminus B)\big)$ 得到；不交化由 5.14 得到。
:::

:::



::: {.callout .definition head="Definition 5.15 / Theorem 5.17（单调类与单调类定理）"}
::: {.bi}
(5.15) $\mathcal{M}$ is a **monotone class** on $W$ if it is closed under countable increasing unions and countable decreasing intersections. (5.17, **Monotone Class Theorem**) If $\mathcal{A}$ is an algebra on $W$, then the smallest σ-algebra containing $\mathcal{A}$ equals the smallest monotone class containing $\mathcal{A}$.
=== 
(5.15) 若对可数递增并与可数递减交封闭，则称 $\mathcal{M}$ 是 $W$ 上的**单调类**。(5.17，**单调类定理**) 若 $\mathcal{A}$ 是 $W$ 上的代数，则含 $\mathcal{A}$ 的最小 σ-代数等于含 $\mathcal{A}$ 的最小单调类。
:::

::: {.bi}
*Why it is the workhorse.* To prove a property $P$ for all of $\mathcal{S}\otimes\mathcal{T}$, check it on measurable rectangles, check it is preserved by finite unions (so it holds on the algebra $\mathcal{A}$), then check it is preserved by monotone limits (so it holds on the smallest monotone class $=$ the σ-algebra). This three-step pattern proves 5.20, 5.27, Tonelli, and more.
=== 
*它为何是主力.* 要证性质 $P$ 对 $\mathcal{S}\otimes\mathcal{T}$ 全部成立：先在可测矩形上验证，再验证它对有限并保持（于是对代数 $\mathcal{A}$ 成立），最后验证它对单调极限保持（于是对最小单调类 = σ-代数成立）。5.20、5.27、Tonelli 全用这个三步套路。
<!-- 完整证明见 measure-theory vault: 401 乘积 σ-代数与单调类定理 -->
:::

:::



::: {.callout .definition head="Definition 5.18 / Example 5.19（有限测度与 σ-有限测度）"}
::: {.bi}
(5.18) $\mu$ is **finite** if $\mu(X)<\infty$; $\mu$ is **σ-finite** if $X=\bigcup_{k=1}^{\infty}X_k$ with $X_k\in\mathcal{S}$ and $\mu(X_k)<\infty$ for every $k$. (5.19) Lebesgue measure on $[0,1]$ is finite; Lebesgue measure on $\mathbb{R}$ is σ-finite but not finite; **counting measure on $\mathbb{R}$ is not σ-finite** (a countable union of finite sets is countable).
=== 
(5.18) 若 $\mu(X)<\infty$ 则 $\mu$ **有限**；若 $X=\bigcup_kX_k$ 且各 $X_k\in\mathcal{S}$ 满足 $\mu(X_k)<\infty$，则 $\mu$ **σ-有限**。(5.19) $[0,1]$ 上的 Lebesgue 测度有限；$\mathbb{R}$ 上的 Lebesgue 测度 σ-有限但非有限；**$\mathbb{R}$ 上的计数测度不是 σ-有限的**（可数多个有限集之并仍可数）。
:::

:::



::: {.callout .theorem head="Theorem 5.20（截口测度是可测函数）"}
::: {.bi}
Suppose $(X,\mathcal{S},\mu)$ and $(Y,\mathcal{T},\nu)$ are σ-finite measure spaces. If $E\in\mathcal{S}\otimes\mathcal{T}$, then (a) $x\mapsto\nu([E]_x)$ is an $\mathcal{S}$-measurable function on $X$; (b) $y\mapsto\mu([E]^y)$ is a $\mathcal{T}$-measurable function on $Y$.
=== 
设 $(X,\mathcal{S},\mu)$ 与 $(Y,\mathcal{T},\nu)$ 是 σ-有限测度空间。若 $E\in\mathcal{S}\otimes\mathcal{T}$，则 (a) $x\mapsto\nu([E]_x)$ 是 $X$ 上的 $\mathcal{S}$-可测函数；(b) $y\mapsto\mu([E]^y)$ 是 $Y$ 上的 $\mathcal{T}$-可测函数。
:::

::: {.bi}
*Proof sketch (finite $\nu$).* Let $\mathcal{M}=\{E\in\mathcal{S}\otimes\mathcal{T}:x\mapsto\nu([E]_x)\ \text{is }\mathcal{S}\text{-measurable}\}$. For rectangles, $\nu([A\times B]_x)=\nu(B)\chi_A(x)$, which is $\mathcal{S}$-measurable, so rectangles lie in $\mathcal{M}$; 5.13 extends this to the algebra $\mathcal{A}$ of finite unions of rectangles. $\mathcal{M}$ is closed under increasing unions by 2.59 and under decreasing intersections by 2.60 (here finite-ness of $\nu$ is used). Monotone Class Theorem (5.17) gives $\mathcal{M}\supseteq\mathcal{S}\otimes\mathcal{T}$. For σ-finite $\nu$, exhaust $Y$ by $Y_k\uparrow Y$ with $\nu(Y_k)<\infty$ and take limits.
=== 
*证明思路（$\nu$ 有限）.* 令 $\mathcal{M}=\{E\in\mathcal{S}\otimes\mathcal{T}:x\mapsto\nu([E]_x)\ \text{是}\ \mathcal{S}\text{-可测的}\}$。对矩形，$\nu([A\times B]_x)=\nu(B)\chi_A(x)$ 是可测的，故矩形属于 $\mathcal{M}$；由 5.13 推广到矩形的有限并构成的代数 $\mathcal{A}$。由 2.59，$\mathcal{M}$ 对递增并封闭；由 2.60，对递减交封闭（此处用到 $\nu$ 有限）。由单调类定理（5.17）得 $\mathcal{M}\supseteq\mathcal{S}\otimes\mathcal{T}$。对 σ-有限的 $\nu$，用 $\nu(Y_k)<\infty$ 的 $Y_k\uparrow Y$ 取极限。
<!-- 完整证明见 measure-theory vault: 402 乘积测度 -->
:::

:::


## 5B 累次积分 / Iterated Integrals


::: {.callout .definition head="Definition 5.21 / 5.23 / 5.25（积分记号、累次积分、乘积测度）"}
::: {.bi}
(5.21) $\int g(x)\,d\mu(x)$ means $\int g\,d\mu$, where $d\mu(x)$ indicates that variables other than $x$ are held constant. (5.23) $\int_X\int_Y f(x,y)\,d\nu(y)\,d\mu(x)$ means $\int_X\big(\int_Y f(x,y)\,d\nu(y)\big)d\mu(x)$: fix $x$, integrate in $y$, then integrate the result in $x$. (5.25) For σ-finite $\mu,\nu$ and $E\in\mathcal{S}\otimes\mathcal{T}$,
$$(\mu\times\nu)(E)=\int_X\int_Y\chi_E(x,y)\,d\nu(y)\,d\mu(x).$$
=== 
(5.21) $\int g(x)\,d\mu(x)$ 即 $\int g\,d\mu$，$d\mu(x)$ 表示除 $x$ 外的变量视为常数。(5.23) $\int_X\int_Yf(x,y)\,d\nu(y)\,d\mu(x)$ 意为 $\int_X\big(\int_Yf(x,y)\,d\nu(y)\big)d\mu(x)$：先固定 $x$ 对 $y$ 积分，再对结果关于 $x$ 积分。(5.25) 对 σ-有限的 $\mu,\nu$ 与 $E\in\mathcal{S}\otimes\mathcal{T}$，乘积测度由上式定义。
:::

::: {.bi}
*Well-definedness.* The inner integral equals $\nu([E]_x)$ (5.6), and $x\mapsto\nu([E]_x)$ is $\mathcal{S}$-measurable by 5.20(a), so the outer integral makes sense.
=== 
*良定义性.* 内层积分等于 $\nu([E]_x)$（5.6），而 $x\mapsto\nu([E]_x)$ 由 5.20(a) 是 $\mathcal{S}$-可测的，故外层积分有意义。
:::

:::



::: {.callout .example head="Example 5.26 / Theorem 5.27（矩形的测度与乘积测度是测度）"}
::: {.bi}
(5.26) $(\mu\times\nu)(A\times B)=\int_X\nu(B)\chi_A\,d\mu=\mu(A)\nu(B)$. (5.27) $\mu\times\nu$ is a measure on $(X\times Y,\mathcal{S}\otimes\mathcal{T})$.
=== 
(5.26) $(\mu\times\nu)(A\times B)=\int_X\nu(B)\chi_A\,d\mu=\mu(A)\nu(B)$。(5.27) $\mu\times\nu$ 是 $(X\times Y,\mathcal{S}\otimes\mathcal{T})$ 上的测度。
:::

::: {.bi}
*Proof of 5.27.* $(\mu\times\nu)(\varnothing)=0$. For disjoint $E_1,E_2,\dots$ in $\mathcal{S}\otimes\mathcal{T}$, countable additivity of the inner integral $\nu$ and then of the outer integral $\mu$ gives
$$(\mu\times\nu)\Big(\bigcup_kE_k\Big)=\int_X\sum_k\nu([E_k]_x)\,d\mu(x)=\sum_k\int_X\nu([E_k]_x)\,d\mu(x)=\sum_k(\mu\times\nu)(E_k),$$
where the middle step is justified by MCT applied to the partial sums $\sum_{k\le n}\nu([E_k]_x)\uparrow$ (all terms nonnegative).
=== 
*5.27 的证明.* $(\mu\times\nu)(\varnothing)=0$。对 $\mathcal{S}\otimes\mathcal{T}$ 中不交的 $E_1,E_2,\dots$，先用内层 $\nu$ 的可数加性、再用外层 $\mu$ 的可数加性得上式；中间一步由对部分和 $\sum_{k\le n}\nu([E_k]_x)$ 用 MCT 保证（各项非负）。$\blacksquare$
:::

:::



::: {.callout .theorem head="Theorem 5.28（Tonelli 定理 / Tonelli's Theorem）"}
::: {.bi}
Suppose $(X,\mathcal{S},\mu)$ and $(Y,\mathcal{T},\nu)$ are σ-finite measure spaces. Suppose $f:X\times Y\to[0,\infty]$ is $\mathcal{S}\otimes\mathcal{T}$-measurable. Then
$$x\mapsto\int_Y f(x,y)\,d\nu(y)\ \text{is an } \mathcal{S}\text{-measurable function on } X, \tag{a}$$
$$y\mapsto\int_X f(x,y)\,d\mu(x)\ \text{is a } \mathcal{T}\text{-measurable function on } Y, \tag{b}$$
and
$$\int_{X\times Y}f\,d(\mu\times\nu)=\int_X\int_Y f(x,y)\,d\nu(y)\,d\mu(x)=\int_Y\int_X f(x,y)\,d\mu(x)\,d\nu(y).$$
=== 
设 $(X,\mathcal{S},\mu)$ 与 $(Y,\mathcal{T},\nu)$ 是 σ-有限测度空间，$f:X\times Y\to[0,\infty]$ 是 $\mathcal{S}\otimes\mathcal{T}$-可测的。则 (a) $x\mapsto\int_Yf(x,y)\,d\nu(y)$ 是 $X$ 上的 $\mathcal{S}$-可测函数；(b) $y\mapsto\int_Xf(x,y)\,d\mu(x)$ 是 $Y$ 上的 $\mathcal{T}$-可测函数；且上面三个积分相等。
:::

::: {.bi}
*Proof.* **Step 1: characteristic functions.** For $f=\chi_E$ with $E\in\mathcal{S}\otimes\mathcal{T}$,
$$\int_Y\chi_E(x,y)\,d\nu(y)=\nu([E]_x)\ \ \text{and}\ \ \int_X\chi_E(x,y)\,d\mu(x)=\mu([E]^y),$$
so (a) and (b) hold by 5.20.
:::


**Step 2: finite measures, sets.** Assume $\mu,\nu$ finite. Let
$$\mathcal{M}=\Big\{E\in\mathcal{S}\otimes\mathcal{T}:\int_X\int_Y\chi_E\,d\nu\,d\mu=\int_Y\int_X\chi_E\,d\mu\,d\nu\Big\}.$$
Every measurable rectangle lies in $\mathcal{M}$ (both sides equal $\mu(A)\nu(B)$). By 5.13(b) every set in the algebra $\mathcal{A}$ of finite unions of rectangles is a *disjoint* union of rectangles, so $\mathcal{A}\subset\mathcal{M}$. **MCT (3.11) implies $\mathcal{M}$ is closed under countable increasing unions; BCT (3.26) implies $\mathcal{M}$ is closed under countable decreasing intersections** (this is where finiteness of $\mu,\nu$ is used). Hence $\mathcal{M}$ is a monotone class containing the algebra $\mathcal{A}$, and the Monotone Class Theorem (5.17) gives $\mathcal{M}\supseteq\mathcal{S}\otimes\mathcal{T}$, i.e.
$$\int_X\int_Y\chi_E\,d\nu\,d\mu=\int_Y\int_X\chi_E\,d\mu\,d\nu\qquad\text{for every }E\in\mathcal{S}\otimes\mathcal{T}. \tag{5.29}$$

**Step 3: σ-finite measures, sets.** Write $X=\bigcup_jX_j$ and $Y=\bigcup_kY_k$ as increasing unions of finite-measure sets. Apply Step 2 to $E\cap(X_j\times Y_k)$ for all $j,k$, then use MCT twice (first in $j$ with $k$ fixed, then in $k$) to obtain for all $E\in\mathcal{S}\otimes\mathcal{T}$
$$\int_{X\times Y}\chi_E\,d(\mu\times\nu)=\int_X\int_Y\chi_E\,d\nu\,d\mu=\int_Y\int_X\chi_E\,d\mu\,d\nu,$$
where the first equality is the definition of $(\mu\times\nu)(E)$ (5.25).

**Step 4: general $f\ge0$.** Define simple functions $f_k$ by
$$f_k(x,y)=\begin{cases}\dfrac{m}{2^k} & \text{if } f(x,y)<k \text{ and } m \text{ is the integer with } f(x,y)\in\big[\tfrac{m}{2^k},\tfrac{m+1}{2^k}\big),\\[1mm] k & \text{if } f(x,y)\ge k.\end{cases}$$
Then $0\le f_1\le f_2\le\cdots$ and $f_k\to f$ pointwise; each $f_k$ is a finite sum of terms $c\chi_E$, so the theorem holds for each $f_k$. MCT gives
$$\int_Y f(x,y)\,d\nu(y)=\lim_{k\to\infty}\int_Y f_k(x,y)\,d\nu(y)\qquad\text{for every }x\in X,$$
so $x\mapsto\int_Yf\,d\nu$ is a pointwise limit of $\mathcal{S}$-measurable functions, hence $\mathcal{S}$-measurable, proving (a); (b) is symmetric. MCT once more upgrades the equality from $f_k$ to $f$. $\blacksquare$

::: {.bi}

=== 
*证明.* **第一步：特征函数.** 对 $f=\chi_E$，内层积分分别是 $\nu([E]_x)$ 与 $\mu([E]^y)$，故 (a)(b) 由 5.20 成立。
:::


**第二步：有限测度、集合.** 设 $\mu,\nu$ 有限。令 $\mathcal{M}$ 为使两端累次积分相等的 $E\in\mathcal{S}\otimes\mathcal{T}$ 全体。每个可测矩形属于 $\mathcal{M}$（两端都等于 $\mu(A)\nu(B)$）。由 5.13(b)，矩形有限并构成的代数 $\mathcal{A}$ 中每个元素都是矩形的不交并，故 $\mathcal{A}\subset\mathcal{M}$。**MCT（3.11）给出 $\mathcal{M}$ 对可数递增并封闭；BCT（3.26）给出对可数递减交封闭**（此处用到 $\mu,\nu$ 有限）。于是 $\mathcal{M}$ 是含代数 $\mathcal{A}$ 的单调类，由单调类定理（5.17）得 $\mathcal{M}\supseteq\mathcal{S}\otimes\mathcal{T}$，即得 5.29。

**第三步：σ-有限测度、集合.** 把 $X,Y$ 写成有限测度集的递增并 $X_j\uparrow X$、$Y_k\uparrow Y$。对 $E\cap(X_j\times Y_k)$ 用第二步，再两次用 MCT（先固定 $k$ 对 $j$，再对 $k$）得到上式，第一个等号是 $(\mu\times\nu)(E)$ 的定义（5.25）。

**第四步：一般 $f\ge0$.** 用上式定义的简单函数 $f_k$：$0\le f_1\le f_2\le\cdots$、$f_k\to f$ 逐点，且每个 $f_k$ 是有限个 $c\chi_E$ 之和，故定理对每个 $f_k$ 成立。由 MCT 得上式，即 $x\mapsto\int_Yf\,d\nu$ 是可测函数列的逐点极限，从而 $\mathcal{S}$-可测，得 (a)；(b) 对称。再用一次 MCT 把等式从 $f_k$ 升到 $f$。$\blacksquare$

::: {.bi}
*The two-step pattern.* Tonelli is proved for $\chi_E$ → for simple → for $f\ge0$ by MCT. Nothing here needs $f$ finite or signed. **Nonnegativity is essential**: the MCT steps require monotone limits of nonnegative functions.
=== 
*两步套路.* Tonelli 对 $\chi_E$ 成立 → 对简单函数成立 → 由 MCT 对 $f\ge0$ 成立。全程不需要 $f$ 有限或带符号。**非负性不可或缺**：MCT 的每一步都要求非负函数的单调极限。
:::

:::



::: {.callout .example head="Example 5.30（去掉 σ-有限假设 Tonelli 失效）"}
::: {.bi}
Let $\mathcal{B}$ be the Borel σ-algebra of $[0,1]$, $\lambda$ Lebesgue measure, $\mu$ counting measure on $([0,1],\mathcal{B})$, and $D=\{(x,x):x\in[0,1]\}$ the diagonal. Then
$$\int_{[0,1]}\int_{[0,1]}\chi_D(x,y)\,d\mu(y)\,d\lambda(x)=\int_{[0,1]}1\,d\lambda=1,$$
but
$$\int_{[0,1]}\int_{[0,1]}\chi_D(x,y)\,d\lambda(x)\,d\mu(y)=\int_{[0,1]}0\,d\mu=0.$$
=== 
取 $[0,1]$ 的 Borel σ-代数 $\mathcal{B}$、Lebesgue 测度 $\lambda$、$([0,1],\mathcal{B})$ 上的计数测度 $\mu$，以及对角线 $D=\{(x,x):x\in[0,1]\}$。则先对 $y$（计数测度）积分给出 $1$，再对 $x$ 积分得 $1$；而先对 $x$（Lebesgue）积分，每条竖直截口是单点、$\lambda$-测度为 $0$，故内层为 $0$，外层得 $0$。两个累次积分不相等。
:::

::: {.bi}
Counting measure on $[0,1]$ is not σ-finite, so 5.28 does not apply. This is the standard witness that σ-finiteness is not a technical convenience.
=== 
$[0,1]$ 上的计数测度不是 σ-有限的，故 5.28 不适用。这是「σ-有限不是技术性方便假设」的标准见证。
:::

:::



::: {.callout .theorem head="Theorem 5.31（非负二重级数可换序）"}
::: {.bi}
If $\{x_{j,k}:j,k\in\mathbb{Z}^+\}$ is a doubly indexed collection of nonnegative numbers, then
$$\sum_{j=1}^{\infty}\sum_{k=1}^{\infty}x_{j,k}=\sum_{k=1}^{\infty}\sum_{j=1}^{\infty}x_{j,k}.$$
=== 
若 $\{x_{j,k}\}$ 是非负数的二重族，则两个累次级数相等。
:::

::: {.bi}
*Proof.* Apply Tonelli (5.28) to $\mu\times\mu$ where $\mu$ is counting measure on $\mathbb{Z}^+$. $\blacksquare$
=== 
*证明.* 对 $\mu\times\mu$ 用 Tonelli（5.28），其中 $\mu$ 是 $\mathbb{Z}^+$ 上的计数测度。$\blacksquare$
:::

:::



::: {.callout .theorem head="Theorem 5.32（Fubini 定理 / Fubini's Theorem）"}
::: {.bi}
Suppose $(X,\mathcal{S},\mu)$ and $(Y,\mathcal{T},\nu)$ are σ-finite measure spaces. Suppose $f:X\times Y\to[-\infty,\infty]$ is $\mathcal{S}\otimes\mathcal{T}$-measurable and $\int_{X\times Y}|f|\,d(\mu\times\nu)<\infty$. Then
$$\int_Y|f(x,y)|\,d\nu(y)<\infty\ \text{for almost every }x\in X,\qquad \int_X|f(x,y)|\,d\mu(x)<\infty\ \text{for almost every }y\in Y.$$
Furthermore,
$$x\mapsto\int_Y f(x,y)\,d\nu(y)\ \text{is } \mathcal{S}\text{-measurable},\qquad y\mapsto\int_X f(x,y)\,d\mu(x)\ \text{is } \mathcal{T}\text{-measurable},$$
and
$$\int_{X\times Y}f\,d(\mu\times\nu)=\int_X\int_Y f(x,y)\,d\nu(y)\,d\mu(x)=\int_Y\int_X f(x,y)\,d\mu(x)\,d\nu(y).$$
=== 
设 $(X,\mathcal{S},\mu)$ 与 $(Y,\mathcal{T},\nu)$ 是 σ-有限测度空间，$f:X\times Y\to[-\infty,\infty]$ 是 $\mathcal{S}\otimes\mathcal{T}$-可测的且 $\int_{X\times Y}|f|\,d(\mu\times\nu)<\infty$。则对几乎每个 $x$ 有 $\int_Y|f(x,y)|\,d\nu(y)<\infty$，对几乎每个 $y$ 有 $\int_X|f(x,y)|\,d\mu(x)<\infty$；且两个截口积分分别可测，三个积分相等。
:::

::: {.bi}
*Proof.* Apply Tonelli (5.28) to the nonnegative function $|f|$: it shows $x\mapsto\int_Y|f(x,y)|\,d\nu(y)$ is $\mathcal{S}$-measurable, so $\{x:\int_Y|f|\,d\nu=\infty\}\in\mathcal{S}$; and since
$$\int_X\int_Y|f(x,y)|\,d\nu(y)\,d\mu(x)=\int_{X\times Y}|f|\,d(\mu\times\nu)<\infty,$$
that set has $\mu$-measure $0$. Recall $f^+,f^-\ge0$ with $|f|=f^++f^-$ and $f=f^+-f^-$. Tonelli applied to $f^+$ and $f^-$ shows
$$x\mapsto\int_Yf^+(x,y)\,d\nu(y)\qquad\text{and}\qquad x\mapsto\int_Yf^-(x,y)\,d\nu(y) \tag{5.33}$$
are $\mathcal{S}$-measurable $X\to[0,\infty]$. Because $f^\pm\le|f|$, the sets where either of these is infinite have $\mu$-measure $0$, so their intersection — the set where $\int_Yf\,d\nu$ is undefined — also has measure $0$. Subtracting the second function in 5.33 from the first (and defining the difference to be $0$ where $\infty-\infty$ occurs) gives an $\mathcal{S}$-measurable function agreeing a.e. with $x\mapsto\int_Yf\,d\nu$. The rest is the same computation applied to $f^+$ and $f^-$ separately, using Tonelli. $\blacksquare$
=== 
*证明.* 对非负函数 $|f|$ 用 Tonelli（5.28）：它给出 $x\mapsto\int_Y|f(x,y)|\,d\nu(y)$ 是 $\mathcal{S}$-可测的，故 $\{x:\int_Y|f|\,d\nu=\infty\}\in\mathcal{S}$；又因 $\int_X\int_Y|f|\,d\nu\,d\mu=\int_{X\times Y}|f|\,d(\mu\times\nu)<\infty$，该集合 $\mu$-测度为 $0$。回忆 $f^\pm\ge0$、$|f|=f^++f^-$、$f=f^+-f^-$。对 $f^+,f^-$ 用 Tonelli 得 5.33 中两个函数是 $\mathcal{S}$-可测的 $X\to[0,\infty]$。因 $f^\pm\le|f|$，使其中任一为 $\infty$ 的集合 $\mu$-测度为 $0$，故其交（即 $\int_Yf\,d\nu$ 无定义的集合）测度为 $0$。把 5.33 中第二个函数从第一个减去（在出现 $\infty-\infty$ 处令差为 $0$）得到与 $x\mapsto\int_Yf\,d\nu$ 几乎处处相等的 $\mathcal{S}$-可测函数。其余部分对 $f^+,f^-$ 分别重复同一计算并借助 Tonelli。$\blacksquare$
:::

::: {.bi}
*Practical order of operations.* To evaluate $\int f$ by Fubini you must first verify $\int|f|<\infty$. The standard workflow is: apply **Tonelli to $|f|$** to compute (or bound) $\int|f|$, and only then apply Fubini to $f$.
=== 
*实际使用顺序.* 要用 Fubini 算 $\int f$，必须先验证 $\int|f|<\infty$。标准流程是：先对 $|f|$ 用 **Tonelli** 算出（或界住）$\int|f|$，然后才对 $f$ 用 Fubini。
:::

:::



::: {.callout .definition head="Theorem 5.34 / 5.35（图下区域与面积等于积分）"}
::: {.bi}
(5.34) For $f:X\to[0,\infty]$, the **region under the graph** of $f$ is $R_f=\{(x,t):x\in X,\ 0<t<f(x)\}\subset X\times(0,\infty)$. (5.35) If $(X,\mathcal{S},\mu)$ is σ-finite and $f$ is nonnegative $\mathcal{S}$-measurable, then $R_f\in\mathcal{S}\otimes\mathcal{B}_{(0,\infty)}$ and
$$(\mu\times\lambda)(R_f)=\int_X f\,d\mu.$$
=== 
(5.34) 对 $f:X\to[0,\infty]$，$f$ 的**图下区域**为 $R_f=\{(x,t):x\in X,\ 0<t<f(x)\}\subset X\times(0,\infty)$。(5.35) 若 $(X,\mathcal{S},\mu)$ σ-有限、$f$ 非负 $\mathcal{S}$-可测，则 $R_f\in\mathcal{S}\otimes\mathcal{B}_{(0,\infty)}$ 且 $(\mu\times\lambda)(R_f)=\int_Xf\,d\mu$。
:::

::: {.bi}
This is the rigorous version of "the integral is the area under the curve", and it is the cleanest way to see *why* Tonelli must come before Fubini: the proof is Tonelli applied to $\chi_{R_f}$.
=== 
这是「积分就是曲线下面积」的严格版本，也是看清「为何 Tonelli 必须先于 Fubini」的最干净途径：其证明就是对 $\chi_{R_f}$ 用 Tonelli。
:::

:::


## 9B 绝对连续、奇异与 Radon–Nikodym / Absolute Continuity, Singularity, Radon–Nikodym


::: {.callout .definition head="Definition 9.32（绝对连续 / absolutely continuous）"}
::: {.bi}
Suppose $\nu$ is a complex measure on $(X,\mathcal{S})$ and $\mu$ is a (positive) measure on $(X,\mathcal{S})$. Then $\nu$ is **absolutely continuous with respect to** $\mu$, written $\nu\ll\mu$, if
$$\nu(E)=0\qquad\text{for every }E\in\mathcal{S}\text{ with }\mu(E)=0.$$
=== 
设 $\nu$ 是 $(X,\mathcal{S})$ 上的复测度、$\mu$ 是 $(X,\mathcal{S})$ 上的（非负）测度。若对每个满足 $\mu(E)=0$ 的 $E\in\mathcal{S}$ 都有 $\nu(E)=0$，则称 $\nu$ **关于 $\mu$ 绝对连续**，记作 $\nu\ll\mu$。
:::

::: {.bi}
*Reading.* $\nu\ll\mu$ says: *$\mu$ cannot see a set that $\nu$ can.* Equivalently, the null sets of $\mu$ are null sets of $\nu$ — $\nu$ is "supported inside" what $\mu$ considers big.
=== 
*读法.* $\nu\ll\mu$ 说的是：**$\mu$ 看不见的集合，$\nu$ 也看不见。** 等价地，$\mu$ 的零集也是 $\nu$ 的零集——$\nu$ 的支集落在 $\mu$ 认为「大」的部分里。
:::

:::



::: {.callout .example head="Example 9.33（绝对连续的典型例子）"}
::: {.bi}
• If $h\in L^1(\mu)$ then $h\,d\mu\ll\mu$. • If $\nu$ is real then $\nu^+\ll|\nu|$ and $\nu^-\ll|\nu|$. • If $\nu$ is complex then $\nu\ll|\nu|$. • If $\nu$ is complex then $\operatorname{Re}\nu\ll|\nu|$ and $\operatorname{Im}\nu\ll|\nu|$. • Every measure on $(X,\mathcal{S})$ is absolutely continuous with respect to counting measure on $(X,\mathcal{S})$.
=== 
• 若 $h\in L^1(\mu)$ 则 $h\,d\mu\ll\mu$。• 若 $\nu$ 实值则 $\nu^+\ll|\nu|$、$\nu^-\ll|\nu|$。• 若 $\nu$ 复值则 $\nu\ll|\nu|$。• 若 $\nu$ 复值则 $\operatorname{Re}\nu\ll|\nu|$、$\operatorname{Im}\nu\ll|\nu|$。• $(X,\mathcal{S})$ 上任何测度都关于该空间上的计数测度绝对连续（计数测度的零集只有 $\varnothing$，条件空洞成立）。
:::

:::



::: {.callout .definition head="Definition 9.28（相互奇异 / singular）"}
::: {.bi}
$\nu$ and $\mu$ (complex or positive measures on $(X,\mathcal{S})$) are **singular with respect to each other**, written $\nu\perp\mu$, if there exist $A,B\in\mathcal{S}$ with $A\cup B=X$, $A\cap B=\varnothing$, and
$$\nu(E)=\nu(E\cap A),\qquad \mu(E)=\mu(E\cap B)\qquad\text{for all }E\in\mathcal{S}.$$
=== 
若存在 $A,B\in\mathcal{S}$ 使 $A\cup B=X$、$A\cap B=\varnothing$，且对一切 $E\in\mathcal{S}$ 有 $\nu(E)=\nu(E\cap A)$、$\mu(E)=\mu(E\cap B)$，则称 $\nu$ 与 $\mu$（复测度或非负测度）**相互奇异**，记作 $\nu\perp\mu$。
:::

::: {.bi}
*Reading.* $\nu\perp\mu$ says: *$\nu$ and $\mu$ live on disjoint sets* — there is a measurable partition where each measure ignores the other half entirely.
=== 
*读法.* $\nu\perp\mu$ 说的是：**$\nu$ 与 $\mu$ 活在不交的集合上**——存在一个可测分划，使每个测度完全忽略另一半。
:::

:::



::: {.callout .theorem head="Theorem 9.34（绝对连续 + 奇异 ⟹ 零）"}
::: {.bi}
Suppose $\mu$ is a (positive) measure on $(X,\mathcal{S})$. Then the only complex measure on $(X,\mathcal{S})$ that is both absolutely continuous and singular with respect to $\mu$ is the $0$ measure.
=== 
设 $\mu$ 是 $(X,\mathcal{S})$ 上的（非负）测度。则 $(X,\mathcal{S})$ 上既关于 $\mu$ 绝对连续又关于 $\mu$ 奇异的复测度只有零测度。
:::

::: {.bi}
*Proof.* Suppose $\nu\ll\mu$ and $\nu\perp\mu$, witnessed by $A,B$. For $E\in\mathcal{S}$,
$$\mu(E\cap A)=\mu\big((E\cap A)\cap B\big)=\mu(\varnothing)=0.$$
Since $\nu\ll\mu$, this forces $\nu(E\cap A)=0$; and since $\nu$ lives on $A$, $\nu(E)=\nu(E\cap A)=0$. $\blacksquare$
=== 
*证明.* 设 $\nu\ll\mu$、$\nu\perp\mu$，由 $A,B$ 见证。对 $E\in\mathcal{S}$，$\mu(E\cap A)=\mu\big((E\cap A)\cap B\big)=\mu(\varnothing)=0$。由 $\nu\ll\mu$ 得 $\nu(E\cap A)=0$；又 $\nu$ 活在 $A$ 上，故 $\nu(E)=\nu(E\cap A)=0$。$\blacksquare$
:::

::: {.bi}
*Three-step skeleton to memorise.* (i) singularity says $\mu$ cannot see $A$; (ii) absolute continuity transfers that blindness to $\nu$; (iii) singularity again says $\nu$ only sees $A$. Hence $\nu\equiv0$.
=== 
*要记住的三段论.* (i) 奇异性说 $\mu$ 看不见 $A$；(ii) 绝对连续性把这个「看不见」传给 $\nu$；(iii) 奇异性又说 $\nu$ 只看得见 $A$。故 $\nu\equiv0$。
:::

:::



::: {.callout .theorem head="Theorem 9.35（Lebesgue 分解 / Lebesgue Decomposition）"}
::: {.bi}
Suppose $\mu$ is a (positive) measure on $(X,\mathcal{S})$. Then every complex measure $\nu$ on $(X,\mathcal{S})$ can be written uniquely as
$$\nu=\nu_a+\nu_s,\qquad \nu_a\ll\mu,\qquad \nu_s\perp\mu.$$
=== 
设 $\mu$ 是 $(X,\mathcal{S})$ 上的（非负）测度。则 $(X,\mathcal{S})$ 上每个复测度 $\nu$ 都可**唯一**地写成 $\nu=\nu_a+\nu_s$，其中 $\nu_a\ll\mu$、$\nu_s\perp\mu$。
:::

::: {.bi}
*Proof.* Let $b=\sup\{|\nu|(B):B\in\mathcal{S},\ \mu(B)=0\}$ (finite by the total-variation bound). For each $k$ choose $B_k$ with $|\nu|(B_k)\ge b-1/k$ and $\mu(B_k)=0$; put $B=\bigcup_kB_k$. Then $\mu(B)=0$ and $|\nu|(B)=b$. Set $A=X\setminus B$ and
$$\nu_a(E)=\nu(E\cap A),\qquad \nu_s(E)=\nu(E\cap B).$$
Clearly $\nu=\nu_a+\nu_s$. For $E\in\mathcal{S}$, $\mu(E)=\mu(E\cap A)+\mu(E\cap B)=\mu(E\cap A)$, so $\nu_s\perp\mu$. To see $\nu_a\ll\mu$, take $E$ with $\mu(E)=0$: then $\mu(B\cup E)=0$ and
$$b\ge|\nu|(B\cup E)=|\nu|(B)+|\nu|(E\setminus B)=b+|\nu|(E\setminus B),$$
so $|\nu|(E\setminus B)=0$, hence $\nu_a(E)=\nu(E\setminus B)=0$. Uniqueness: if $\nu_1+\nu_2=\nu_1'+\nu_2'$ with $\nu_1,\nu_1'\ll\mu$ and $\nu_2,\nu_2'\perp\mu$, then $\nu_1-\nu_1'=\nu_2'-\nu_2$ is both absolutely continuous and singular, hence $0$ by 9.34. $\blacksquare$
=== 
*证明.* 令 $b=\sup\{|\nu|(B):B\in\mathcal{S},\mu(B)=0\}$（由全变差有界故有限）。对每个 $k$ 取 $B_k$ 使 $|\nu|(B_k)\ge b-1/k$ 且 $\mu(B_k)=0$；令 $B=\bigcup_kB_k$。则 $\mu(B)=0$ 且 $|\nu|(B)=b$。令 $A=X\setminus B$，
$$\nu_a(E)=\nu(E\cap A),\qquad \nu_s(E)=\nu(E\cap B).$$
显然 $\nu=\nu_a+\nu_s$。对 $E\in\mathcal{S}$，$\mu(E)=\mu(E\cap A)+\mu(E\cap B)=\mu(E\cap A)$，故 $\nu_s\perp\mu$。为证 $\nu_a\ll\mu$，取 $\mu(E)=0$：则 $\mu(B\cup E)=0$，于是 $b\ge|\nu|(B\cup E)=|\nu|(B)+|\nu|(E\setminus B)=b+|\nu|(E\setminus B)$，故 $|\nu|(E\setminus B)=0$，从而 $\nu_a(E)=\nu(E\setminus B)=0$。唯一性：若 $\nu_1+\nu_2=\nu_1'+\nu_2'$，$\nu_1,\nu_1'\ll\mu$、$\nu_2,\nu_2'\perp\mu$，则 $\nu_1-\nu_1'=\nu_2'-\nu_2$ 既绝对连续又奇异，由 9.34 为零。$\blacksquare$
:::

:::



::: {.callout .theorem head="Theorem 9.36（Radon–Nikodym 定理 / Radon–Nikodym Theorem）"}
::: {.bi}
Suppose $\mu$ is a (positive) **σ-finite** measure on a measurable space $(X,\mathcal{S})$. Suppose $\nu$ is a complex measure on $(X,\mathcal{S})$ such that $\nu\ll\mu$. Then there exists $h\in L^1(\mu)$ such that
$$d\nu=h\,d\mu,\qquad\text{i.e.}\qquad \nu(E)=\int_E h\,d\mu\ \text{ for every }E\in\mathcal{S}.$$
=== 
设 $\mu$ 是可测空间 $(X,\mathcal{S})$ 上的（非负）**σ-有限**测度，$\nu$ 是 $(X,\mathcal{S})$ 上的复测度且 $\nu\ll\mu$。则存在 $h\in L^1(\mu)$ 使 $d\nu=h\,d\mu$，即对每个 $E\in\mathcal{S}$ 有 $\nu(E)=\int_Eh\,d\mu$。
:::

::: {.bi}
*Proof (finite measures; the von Neumann argument).* Assume first that $\mu$ and $\nu$ are finite (positive) measures. Define $\varphi:L^2(\nu+\mu)\to\mathbb{R}$ by
$$\varphi(f)=\int f\,d\nu. \tag{9.37}$$
If $f\in L^2(\nu+\mu)$, then by Hölder's inequality applied to $\mathbf{1}$ and $f$,
$$\int|f|\,d\nu\le\int|f|\,d(\nu+\mu)\le\big(\nu(X)+\mu(X)\big)^{1/2}\|f\|_{L^2(\nu+\mu)}<\infty, \tag{9.38}$$
so $\varphi$ is well defined; and functions equal $(\nu+\mu)$-a.e. are equal $\nu$-a.e., so $\varphi$ is a well-defined linear functional. By 9.38, $\varphi$ is **bounded**. The **Riesz Representation Theorem** now gives $g\in L^2(\nu+\mu)$ with
$$\int f\,d\nu=\int fg\,d(\nu+\mu)\qquad\text{for all }f\in L^2(\nu+\mu),$$
hence
$$\int f(1-g)\,d\nu=\int fg\,d\mu\qquad\text{for all }f\in L^2(\nu+\mu). \tag{9.39}$$
Taking $f=\chi_{\{g\ge1\}}$, the left side of 9.39 is $\le0$ and the right side is $\ge0$; both are $0$, so $\mu(\{g\ge1\})=0$. Taking $f=\chi_{\{g<0\}}$, the left side is $\ge0$ and the right side $\le0$; both are $0$, so $\mu(\{g<0\})=0$. Because $\nu\ll\mu$, both sets are also $\nu$-null. Redefine $g$ to be $\tfrac12$ on those two sets; then
$$0\le g(x)<1\ \text{ for all }x,\qquad\text{and 9.39 holds for all }f\in L^2(\nu+\mu).$$
Define $h(x)=\dfrac{g(x)}{1-g(x)}\in[0,\infty)$. For $E\in\mathcal{S}$ and $k\in\mathbb{Z}^+$ put
$$f_k(x)=\begin{cases}\dfrac{\chi_E(x)}{1-g(x)} & \text{if }\dfrac{\chi_E(x)}{1-g(x)}\le k,\\[1mm] 0&\text{otherwise.}\end{cases}$$
Then $f_k\in L^2(\nu+\mu)$, so 9.39 gives $\int f_k(1-g)\,d\nu=\int f_kg\,d\mu$. Letting $k\to\infty$ and using the **Monotone Convergence Theorem**,
$$\int_E1\,d\nu=\int_E h\,d\mu. \tag{9.40}$$
Hence $d\nu=h\,d\mu$. $\blacksquare$
=== 
*证明（有限测度；von Neumann 论证）.* 先设 $\mu,\nu$ 都是有限（非负）测度。定义 $\varphi:L^2(\nu+\mu)\to\mathbb{R}$ 为 $\varphi(f)=\int f\,d\nu$（9.37）。若 $f\in L^2(\nu+\mu)$，对 $\mathbf{1}$ 与 $f$ 用 Hölder 不等式得 9.38，故 $\varphi$ 良定义；又 $(\nu+\mu)$-a.e. 相等的函数也 $\nu$-a.e. 相等，故 $\varphi$ 是良定义的线性泛函。由 9.38，$\varphi$ **有界**。由 **Riesz 表示定理**存在 $g\in L^2(\nu+\mu)$ 使 $\int f\,d\nu=\int fg\,d(\nu+\mu)$ 对一切 $f\in L^2(\nu+\mu)$ 成立，即得 9.39。
:::


取 $f=\chi_{\{g\ge1\}}$：9.39 左端 $\le0$、右端 $\ge0$，只能都为 $0$，故 $\mu(\{g\ge1\})=0$。取 $f=\chi_{\{g<0\}}$：左端 $\ge0$、右端 $\le0$，都为 $0$，故 $\mu(\{g<0\})=0$。由 $\nu\ll\mu$，这两个集合也是 $\nu$-零集。把 $g$ 在这两个集合上重定义为 $\tfrac12$，于是 $0\le g<1$ 处处成立，且 9.39 对一切 $f\in L^2(\nu+\mu)$ 成立。

定义 $h=g/(1-g)\in[0,\infty)$。对 $E\in\mathcal{S}$ 与 $k\in\mathbb{Z}^+$ 令 $f_k$ 如上（$E$ 上被 $k$ 截断、$E$ 外为 $0$），则 $f_k\in L^2(\nu+\mu)$，由 9.39 得 $\int f_k(1-g)\,d\nu=\int f_kg\,d\mu$。令 $k\to\infty$ 并用**单调收敛定理**：左端被积函数递增到 $\chi_E$，右端递增到 $h\chi_E$，即得 9.40。故 $d\nu=h\,d\mu$。$\blacksquare$

::: {.bi}
*Why $h=\frac{g}{1-g}$?* Formally 9.39 reads $\int f(1-g)\frac{d\nu}{d\mu}\,d\mu=\int fg\,d\mu$; holding for all $f$ forces $(1-g)\frac{d\nu}{d\mu}=g$, i.e. $\frac{d\nu}{d\mu}=\frac{g}{1-g}$. The bound $g<1$ is exactly what keeps the denominator away from $0$; and $g$ could be clamped because $\{g\ge1\}\cup\{g<0\}$ is simultaneously $\mu$-null and $\nu$-null.
=== 
*为何是 $h=\frac{g}{1-g}$？* 形式上 9.39 读作 $\int f(1-g)\frac{d\nu}{d\mu}\,d\mu=\int fg\,d\mu$；对一切 $f$ 成立迫使 $(1-g)\frac{d\nu}{d\mu}=g$，即 $\frac{d\nu}{d\mu}=\frac{g}{1-g}$。而 $g<1$ 正是让分母远离 $0$ 的原因；$g$ 之所以能被夹住，是因为 $\{g\ge1\}\cup\{g<0\}$ 同时是 $\mu$-零集与 $\nu$-零集。
:::

::: {.bi}
*Extending to the general case.* (i) σ-finite $\mu$: exhaust $X$ by $X_k\uparrow X$ with $\mu(X_k)<\infty$, solve on each $X_k$, glue using uniqueness. (ii) Real $\nu$: write $\nu=\tfrac12\big[(|\nu|+\nu)-(|\nu|-\nu)\big]$ and apply the nonnegative case twice. (iii) Complex $\nu$: apply (ii) to $\operatorname{Re}\nu$ and $\operatorname{Im}\nu$ and set $h=h_{\operatorname{Re}}+ih_{\operatorname{Im}}$.
=== 
*推广到一般情形.* (i) $\mu$ σ-有限：用 $\mu(X_k)<\infty$ 的 $X_k\uparrow X$ 穷尽，在每块上求解再用唯一性拼接。(ii) $\nu$ 实值：写成 $\nu=\tfrac12\big[(|\nu|+\nu)-(|\nu|-\nu)\big]$，对非负情形用两次。(iii) $\nu$ 复值：对 $\operatorname{Re}\nu$ 与 $\operatorname{Im}\nu$ 用 (ii)，取 $h=h_{\operatorname{Re}}+ih_{\operatorname{Im}}$。
<!-- 完整证明见 measure-theory vault: 503 Radon–Nikodym 定理 -->
:::

:::



::: {.callout .warning head="σ-有限假设不可删"}
::: {.bi}
Take $X=[0,1]$, $\mu$ counting measure (not σ-finite), $\nu=\lambda$. Then $\nu\ll\mu$ vacuously, but no $h$ exists: $\lambda(\{x\})=0=h(x)\cdot\mu(\{x\})$ forces $h\equiv0$, hence $\lambda=0$, contradiction.
=== 
取 $X=[0,1]$、$\mu$ 为计数测度（非 σ-有限）、$\nu=\lambda$。则 $\nu\ll\mu$ 空洞地成立，但不存在 $h$：$\lambda(\{x\})=0=h(x)\cdot\mu(\{x\})$ 迫使 $h\equiv0$，从而 $\lambda=0$，矛盾。
:::

:::



::: {.callout .theorem head="Theorem 9.41（符号函数的存在性 / $|h|=1$）"}
::: {.bi}
(a) If $\nu$ is a real measure on $(X,\mathcal{S})$, there is an $\mathcal{S}$-measurable $h:X\to\{-1,1\}$ with $d\nu=h\,d|\nu|$. (b) If $\nu$ is a complex measure, there is $\mathcal{S}$-measurable $h:X\to\{z\in\mathbb{C}:|z|=1\}$ with $d\nu=h\,d|\nu|$.
=== 
(a) 若 $\nu$ 是 $(X,\mathcal{S})$ 上的实测度，则存在 $\mathcal{S}$-可测的 $h:X\to\{-1,1\}$ 使 $d\nu=h\,d|\nu|$。(b) 若 $\nu$ 是复测度，则存在 $\mathcal{S}$-可测的 $h:X\to\{z\in\mathbb{C}:|z|=1\}$ 使 $d\nu=h\,d|\nu|$。
:::

::: {.bi}
*Proof.* Since $\nu\ll|\nu|$, RN (9.36) gives $h\in L^1(|\nu|)$ with $d\nu=h\,d|\nu|$. Then the total-variation formula $|h\,d|\nu||=|h|\,d|\nu|$ gives $d|\nu|=|h|\,d|\nu|$, hence $|h|=1$ $|\nu|$-a.e. Redefine $h$ to be $1$ on $\{|h|\neq1\}$. $\blacksquare$
=== 
*证明.* 由 $\nu\ll|\nu|$，RN（9.36）给出 $h\in L^1(|\nu|)$ 使 $d\nu=h\,d|\nu|$。由全变差公式 $|h\,d|\nu||=|h|\,d|\nu|$ 得 $d|\nu|=|h|\,d|\nu|$，故 $|h|=1$ 于 $|\nu|$-a.e. 成立。把 $h$ 在 $\{|h|\neq1\}$ 上重定义为 $1$。$\blacksquare$
:::

::: {.bi}
Conversely, 9.41(a) reproves Hahn decomposition by taking $A=\{h=1\}$, $B=\{h=-1\}$, and reproves Jordan decomposition by taking $\nu^+=\chi_{\{h=1\}}d|\nu|$, $\nu^-=\chi_{\{h=-1\}}d|\nu|$. So Hahn, Jordan, Lebesgue decomposition and Radon–Nikodym are all **one result viewed from four angles**.
=== 
反之，由 9.41(a) 取 $A=\{h=1\}$、$B=\{h=-1\}$ 可重证 Hahn 分解；取 $\nu^+=\chi_{\{h=1\}}d|\nu|$、$\nu^-=\chi_{\{h=-1\}}d|\nu|$ 可重证 Jordan 分解。故 Hahn 分解、Jordan 分解、Lebesgue 分解与 Radon–Nikodym **是同一个结果的四个视角**。
:::

:::


## 图形学联系 / Why it matters for graphics


::: {.callout .tip head="1. 立体角测度 = 乘积测度"}
::: {.bi}
Write a direction as $\omega=(\theta,\varphi)$ with $\theta\in(0,\pi)$, $\varphi\in(0,2\pi)$. The map $(\theta,\varphi)\mapsto\omega$ pushes the product measure $\lambda\times\lambda$ forward to a measure on the sphere, and its density with respect to the *intrinsic* solid-angle measure $\sigma$ is exactly $\sin\theta$:
$$d\sigma=\sin\theta\,d\theta\,d\varphi.$$
In the language of this note, $\sigma\ll\lambda\times\lambda$ with $\frac{d\sigma}{d\lambda\times\lambda}=\sin\theta$. **That density is a Radon–Nikodym derivative**, and forgetting it is the single most common bug in a direction sampler. By Tonelli (5.28) you may freely swap the $\theta$ and $\varphi$ integrals — because $\sin\theta\ge0$; by Fubini (5.32) you may swap them for signed integrands once $\int|f|<\infty$.
=== 
把方向写成 $\omega=(\theta,\varphi)$，$\theta\in(0,\pi)$、$\varphi\in(0,2\pi)$。映射 $(\theta,\varphi)\mapsto\omega$ 把乘积测度 $\lambda\times\lambda$ 前推为球面上的测度，它关于**内蕴**立体角测度 $\sigma$ 的密度恰是 $\sin\theta$：$d\sigma=\sin\theta\,d\theta\,d\varphi$。用本篇语言：$\sigma\ll\lambda\times\lambda$ 且 $\frac{d\sigma}{d\lambda\times\lambda}=\sin\theta$。**这个密度就是一个 Radon–Nikodym 导数**，漏掉它是方向采样器最常见的 bug。由 Tonelli（5.28）可以自由交换 $\theta$ 与 $\varphi$ 的积分——因为 $\sin\theta\ge0$；由 Fubini（5.32），只要 $\int|f|<\infty$，带符号被积函数也可换序。
:::

:::



::: {.callout .tip head="2. pdf 作为 RN 导数：$p=\frac{dP}{d\sigma}$"}
::: {.bi}
A direction sampler defines a probability measure $P$ on the sphere. The *pdf* you type into code is $p=\frac{dP}{d\sigma}$ — the Radon–Nikodym derivative of $P$ with respect to solid angle. **Theorem 9.36 is precisely the statement that this function exists**, and its hypotheses tell you when it does not:
:::

- $\sigma$ must be σ-finite — true for solid angle, false for counting measure on $[0,1]$;
- $P\ll\sigma$ must hold — i.e. the sampler must never put positive probability on a set of zero solid angle. **A sampler that returns a perfect-mirror direction with probability $0.1$ violates this**, which is why "the pdf of a delta lobe" does not exist (compare the Lebesgue decomposition below).

::: {.bi}

=== 
方向采样器在球面上定义概率测度 $P$。你在代码里写的 *pdf* 就是 $p=\frac{dP}{d\sigma}$——$P$ 关于立体角测度的 Radon–Nikodym 导数。**定理 9.36 正是「这个函数存在」的陈述**，而它的假设告诉你何时不存在：$\sigma$ 必须 σ-有限——对立体角成立，对 $[0,1]$ 上的计数测度不成立；$P\ll\sigma$ 必须成立——即采样器绝不能在零立体角集合上放正概率。**以 $0.1$ 的概率返回完美镜面方向的采样器违反此条**，这就是「delta 瓣的 pdf」不存在的原因（见下条 Lebesgue 分解）。
:::

:::



::: {.callout .tip head="3. MIS 权重 = RN 导数之比"}
::: {.bi}
With $n$ strategies $P_1,\dots,P_n$ all absolutely continuous with respect to $\sigma$, the balance heuristic is
$$w_i(\omega)=\frac{p_i(\omega)}{\sum_j p_j(\omega)}=\frac{dP_i/d\sigma}{\sum_j dP_j/d\sigma}=\frac{dP_i}{d\sum_jP_j}.$$
So **MIS weights are literally ratios of Radon–Nikodym derivatives**, and the chain rule for RN derivatives is what lets you compute them bounce by bounce. Two consequences follow immediately:
:::

- unbiasedness holds iff $\sum_iw_i=1$ $(\sum_jP_j)$-a.e.;
- if some $w_i<0$ (variance-optimal schemes allow this), then $\sum_iw_iP_i$ is a *signed* measure and the estimator's variance is governed by its total variation, not by its total mass.

::: {.bi}

=== 
取 $n$ 个策略 $P_1,\dots,P_n$，都关于 $\sigma$ 绝对连续，则 balance heuristic 为 $w_i=\frac{p_i}{\sum_jp_j}=\frac{dP_i/d\sigma}{\sum_jdP_j/d\sigma}=\frac{dP_i}{d\sum_jP_j}$。故 **MIS 权重就是 Radon–Nikodym 导数之比**，而 RN 导数的链式法则让你可以逐次弹射地计算它们。两条推论立刻得到：无偏性等价于 $\sum_iw_i=1$ 于 $(\sum_jP_j)$-a.e.；若某些 $w_i<0$（方差最优方案允许），则 $\sum_iw_iP_i$ 是**带符号**测度，估计量的方差由其全变差而非总质量支配。
:::

:::



::: {.callout .tip head="4. 能量守恒 = Tonelli 换序 + 图下区域"}
::: {.bi}
Irradiance is $E=\int_{\Omega}L\cos\theta\,d\sigma$; radiant power is $\Phi=\int_A\int_{\Omega}L\cos\theta\,d\sigma\,dA$. Swapping the two integrals — "integrate over the hemisphere for each point, then over the surface" versus "integrate over the surface for each direction, then over directions" — is exactly Tonelli/Fubini. **Energy conservation is the statement that both orders give the same number**, and Theorem 5.35 (area under the graph equals the integral) is the rigorous form of "the flux through a surface is the volume under the radiance graph".
=== 
辐照度是 $E=\int_\Omega L\cos\theta\,d\sigma$；辐射功率是 $\Phi=\int_A\int_\Omega L\cos\theta\,d\sigma\,dA$。交换这两个积分——「对每点积半球、再对面积分」与「对每方向积面积、再对方向积」——正是 Tonelli/Fubini。**能量守恒就是「两种次序给出同一个数」**，而定理 5.35（图下面积等于积分）正是「通过表面的通量等于辐射亮度图下的体积」的严格形式。
:::

:::



::: {.callout .tip head="5. Lebesgue 分解 = 「连续 BRDF + delta 项」的二分法"}
::: {.bi}
Theorem 9.35 splits any radiance measure as $\nu=\nu_a+\nu_s$ with $\nu_a\ll\sigma$ and $\nu_s\perp\sigma$. In a renderer:
:::

- $\nu_a$ has a density $f_r$ (Lambertian, GGX, …) — sampleable, MIS-able, denoisable;
- $\nu_s$ lives on a $\sigma$-null set (perfect mirror, point light, ideal refraction) — **not** sampleable by a pdf, must be handled by explicit evaluation (NEE, specular bounce).

**The uniqueness in 9.35 is why you must not do both**: if you add a delta light to the light list *and* let the BSDF sampler hit the same direction, you are double-counting, i.e. you have written a decomposition that provably does not exist.

::: {.bi}

=== 
定理 9.35 把任何辐射亮度测度拆成 $\nu=\nu_a+\nu_s$，其中 $\nu_a\ll\sigma$、$\nu_s\perp\sigma$。在渲染器中：
:::

- $\nu_a$ 有密度 $f_r$（Lambertian、GGX 等）——可采样、可 MIS、可降噪；
- $\nu_s$ 活在 $\sigma$-零集上（完美镜面、点光源、理想折射）——**不能**用 pdf 采样，必须显式求值（NEE、镜面弹射）。

**9.35 的唯一性正是「不许两者都做」的理由**：若你把 delta 光源加入光源列表、又让 BSDF 采样命中同一方向，你就双重计数了，也就是写出了一个可证明不存在的分解。
:::


## 自测 / Self-check


::: {.callout .question head="自测 1：为什么乘积 σ-代数用 $\mathcal{S}\otimes\mathcal{T}$ 而不是 $\mathcal{S}\times\mathcal{T}$？"}
因为 $\mathcal{S}\times\mathcal{T}$ 已经表示有序对 $(A,B)$ 的集合（一个「集合的集合的对」），而我们要的是 $X\times Y$ 上的 σ-代数（一个「集合的集合」）。$\mathcal{S}\otimes\mathcal{T}$ 是含全部可测矩形的最小 σ-代数，它是 $\mathcal{S}\times\mathcal{T}$ 生成的 σ-代数，两者类型不同。
:::



::: {.callout .question head="自测 2：Tonelli 的证明中，BCT（3.26）用在哪里？为什么那里必须是有限测度？"}
用在「$\mathcal{M}$ 对可数递减交封闭」一步：对 $E_1\supset E_2\supset\cdots$，需要 $\nu([E_k]_x)\to\nu([\bigcap_kE_k]_x)$ 并把极限移进积分，用的是 BCT（逐点收敛 + 一致有界 + 有限测度）。若 $\mu,\nu$ 非 σ-有限，2.60 型的极限可能失败（例如 $E_k=[k,\infty)$ 于 $\mathbb{R}$），这正是 Example 5.30 的机制。
:::



::: {.callout .question head="自测 3：Fubini 为什么必须先验证 $\int|f|<\infty$？给出一个失效的例子。"}
因为 Fubini 的证明是「对 $f^+$、$f^-$ 分别用 Tonelli 再相减」，若两者都是 $\infty$ 就出现 $\infty-\infty$。
反例：在 $[0,1]^2$ 上取 $f(x,y)=\frac{x^2-y^2}{(x^2+y^2)^2}$。则两个累次积分分别为 $-\pi/4$ 与 $+\pi/4$，但 $\int|f|=\infty$。故 Fubini 的假设不可省。
:::



::: {.callout .question head="自测 4：写出当 $d\nu=h\,d\mu$ 时 $\frac{d\nu}{d\mu}=h$ 的「链式法则」，并说明它在渲染中的对应。"}
若 $\nu\ll\rho\ll\mu$，则 $\frac{d\nu}{d\mu}=\frac{d\nu}{d\rho}\cdot\frac{d\rho}{d\mu}$（$\mu$-a.e.）。证明：$d\nu=\frac{d\nu}{d\rho}d\rho=\frac{d\nu}{d\rho}\frac{d\rho}{d\mu}d\mu$，由 RN 导数的（$L^1$ 意义下）唯一性即得。
渲染对应：路径追踪里先用 $q_1$ 采顶点、再用 $q_2$ 采方向，总权重 $\frac{p}{q}=\frac{p}{r}\cdot\frac{r}{q}$，故可以逐次弹射各乘一个 pdf 比，不必一次算出全部。
:::



::: {.callout .question head="自测 5：9.36 的证明为什么要在 $L^2(\nu+\mu)$ 而不是 $L^1(\nu)$ 上做？"}
因为要用 Riesz 表示定理（8.47），它只在 Hilbert 空间上成立。$L^2$ 是 Hilbert 空间，$L^1$ 不是。具体地，$\varphi(f)=\int f\,d\nu$ 要被写成内积 $\langle f,g\rangle=\int fg\,d(\nu+\mu)$，这要求 $f,g\in L^2(\nu+\mu)$。附带好处：由 Hölder，$L^2(\nu+\mu)\subset L^1(\nu)$（$\nu$ 有限），故 $\varphi$ 在 $L^2$ 上有定义且连续。
:::



::: {.callout .question head="自测 6：Lebesgue 分解与 Radon–Nikodym 的关系是什么？能否只用其一推出另一个？"}
Lebesgue 分解（9.35）先把 $\nu$ 拆成 $\nu_a+\nu_s$（$\nu_a\ll\mu$、$\nu_s\perp\mu$）；RN（9.36）再给 $\nu_a$ 一个密度 $h=\frac{d\nu_a}{d\mu}$。两者合成 $\nu=h\,d\mu+\nu_s$，这就是渲染器里「连续 BRDF 项 + delta 项」的完整形式。
逻辑上：RN 的证明不依赖 9.35（它直接从 $\nu\ll\mu$ 出发）；但 9.35 的唯一性证明依赖 9.34。若要「只用其一」，则 9.41（$d\nu=h\,d|\nu|$）可以把两者串起来：Hahn、Jordan、Lebesgue 分解、RN 四者任取其一都能推出其余。
:::


## 关联 / See also

- [1402 积分与收敛定理](1402-积分与收敛定理.html) —— Tonelli 的证明完全建立在本篇前置的 MCT（3.11）与 BCT（3.26）上；RN 的证明用 MCT 把截断 $f_k$ 放回 $f$。/ Tonelli rests on MCT and BCT; RN uses MCT for the truncation step.
- [1401 测度与可测函数](1401-测度与可测函数.html) —— $\mathcal{S}\otimes\mathcal{T}$ 是 2.27（最小 σ-代数）的应用；截口可测性（5.6/5.9）是 2.33 的应用。/ $\mathcal{S}\otimes\mathcal{T}$ applies 2.27; cross sections apply 2.33.
- [1801 辐射度量学](1801-辐射度量学.html) —— 辐射亮度、辐照度、辐射功率全部是对立体角测度 $\sigma$（= 乘积测度的前推）的积分；$\sin\theta$ 是它的 RN 导数。/ Radiance and irradiance integrate against $\sigma$; $\sin\theta$ is its RN derivative.
- [1304 重要性采样](1304-重要性采样.html) —— 权重 $\frac{p}{q}$ 就是 RN 导数之比；无偏性的充要条件是 $\sum_iw_i=1$。/ Weights $p/q$ are RN derivative ratios.
- [1804 采样与积分估计](1804-采样与积分估计.html) —— 方向采样器必须满足 $P\ll\sigma$（覆盖支集），否则 pdf 不存在（习题级的判据：$h>0$ a.e.）。/ A sampler needs $P\ll\sigma$ or the pdf does not exist.
- [1805 光传输与路径积分](1805-光传输与路径积分.html) —— 路径空间上的测度是「面积测度 × 立体角测度」的多重乘积；Fubini 是把路径积分拆成逐顶点积分轮换的依据。/ Path-space measure is an iterated product; Fubini justifies reordering.
- [1902 定理速查](1902-定理速查.html) —— 5.1–5.35、9.28–9.41 的索引条目。/ Index of 5.1–5.35 and 9.28–9.41.

## 附：本篇覆盖面

| 原书编号 | 内容 | 本篇处理 |
|---|---|---|
| 5.1–5.3, 5.7 | 矩形、乘积 σ-代数、截口 | 完整对照 |
| 5.5, 5.6, 5.9 | 截口可测性 | 5.6 完整证明；5.9 陈述 |
| 5.10–5.17 | 代数、单调类、单调类定理 | 定义与定理完整；证明标「思路」 |
| 5.18–5.20 | 有限/σ-有限、截口测度可测 | 完整对照（5.20 证明思路） |
| 5.21–5.27 | 累次积分、乘积测度 | 完整对照 |
| 5.28–5.31 | Tonelli、反例、二重级数 | **完整证明** |
| 5.32–5.33 | Fubini | **完整证明** |
| 5.34–5.35 | 图下区域、面积=积分 | 完整对照 |
| 9.28, 9.32, 9.33, 9.34 | 奇异、绝对连续 | 完整对照（9.34 完整证明） |
| 9.35 | Lebesgue 分解 | **完整证明** |
| 9.36 | Radon–Nikodym | **完整证明**（含 von Neumann 论证与三层推广） |
| 9.41 | $d\nu=h\,d|\nu|$，$\|h\|=1$ | 完整证明 |


::: {.callout .note head="关于「思路」标注"}
::: {.bi}
Proofs marked *思路 / sketch* with the comment `<!-- 完整证明见 measure-theory vault: … -->` are fully written out in the Chinese-only companion vault; here only the logical skeleton is given, to keep the bilingual pairing readable. The five core proofs — MCT, DCT, Tonelli, Fubini, Radon–Nikodym — are complete in **both** vaults.
=== 
凡标注「思路」并带 `<!-- 完整证明见 measure-theory vault: … -->` 注释的证明，在纯中文配套 vault 中有完整写法；此处只保留逻辑骨架，以保证中英对照的可读性。五条核心证明——MCT、DCT、Tonelli、Fubini、Radon–Nikodym——在**两个** vault 中都是完整的。
:::

::: {.bi}
Deliberately omitted: end-of-section exercises (5A.1–5A.7, 5B.1–5B.4, 9B.1–9B.18), and the purely expository passages about the history of Fubini (1907) vs Tonelli (1909) and the Axiom of Choice.
=== 
有意省略：各节末习题（5A.1–5A.7、5B.1–5B.4、9B.1–9B.18），以及关于 Fubini（1907）与 Tonelli（1909）先后次序、以及选择公理的纯叙述性段落。
:::

:::
