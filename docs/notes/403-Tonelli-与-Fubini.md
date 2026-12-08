---
id: 403
title: Tonelli 与 Fubini
topics: [measure-theory, product-measure]
sources: ["Axler, Measure, Integration & Real Analysis, §5B, p.148–154"]
lang: zh-en
status: 译完
chapter: Axler 5B
---



::: {.callout .abstract head="本篇讲什么 / What this note covers"}
::: {.bi}
The product measure $\mu\times\nu$ is built ([402 乘积测度](402-乘积测度.html)); this note answers a more practical question: **can a double integral be written as an iterated integral, and can the order be switched?** It covers Axler §5B (p.148–154): **Tonelli's Theorem** (5.28, nonnegative integrand $\Rightarrow$ switching is lossless), **Fubini's Theorem** (5.32, absolute integrability $\Rightarrow$ switching is lossless), the interchange of a double sum of nonnegative numbers (5.31), two counterexamples (5.30 with counting measure $\times$ Lebesgue on the diagonal; Exercise 5B.1 with $\frac{x^2-y^2}{(x^2+y^2)^2}$), and **area under the graph $=$ integral** (5.34, 5.35): $\int_X f\,d\mu=\int_{(0,\infty)}\mu(\{f>t\})\,dt$.
:::

::: {.bi}
The dependency between the three results is **one-directional**: Tonelli is the hard work (Monotone Class Theorem plus the MCT), Fubini is almost free (apply Tonelli to $f^+$ and $f^-$, then subtract). Historical note from the source: Fubini's Theorem was proved in 1907, Tonelli's in 1909, but presenting Tonelli first makes the proofs simpler and the understanding clearer.
=== 
乘积测度 $\mu\times\nu$ 已经造好（[402 乘积测度](402-乘积测度.html)），本笔记回答一个更实用的问题：**二重积分能不能写成重积分，重积分能不能换序？** 覆盖 Axler §5B（p.148–154）：**Tonelli 定理**（5.28，被积函数非负 $\Rightarrow$ 换序无损）、**Fubini 定理**（5.32，绝对可积 $\Rightarrow$ 换序无损）、非负双重求和的换序（5.31）、两个反例（5.30 的计数测度 $\times$ Lebesgue 对角线；习题 5B.1 的 $\frac{x^2-y^2}{(x^2+y^2)^2}$），以及**图形下面积 = 积分**（5.34、5.35）：$\int_X f\,d\mu=\int_{(0,\infty)}\mu(\{f>t\})\,dt$。
:::

::: {.bi}

=== 
三条结论的依赖关系是**单向**的：Tonelli 是硬工作（单调类定理 + MCT），Fubini 几乎是免费的（把 Tonelli 用在 $f^+$、$f^-$ 上再做减法）。原文的历史注：Fubini 定理 1907 年先证，Tonelli 定理 1909 年后证，但先讲 Tonelli 使证明更简单、理解更清楚。
:::

:::


## 0. 读前准备 / Prerequisites

- **乘积测度与截口 / Product measures and cross sections**
>   > **EN**  $(\mu\times\nu)(E)=\int_X\nu(E_x)\,d\mu(x)$ (5.25); $x\mapsto\nu(E_x)$ is measurable (5.20); $\mu\times\nu$ is a measure (5.27); its value on a rectangle is $\mu(A)\nu(B)$ (5.26). See [402 乘积测度](402-乘积测度.html).
>   >
>   > **ZH**  $(\mu\times\nu)(E)=\int_X\nu(E_x)\,d\mu(x)$（5.25）；$x\mapsto\nu(E_x)$ 可测（5.20）；$\mu\times\nu$ 是测度（5.27）；矩形上取值 $\mu(A)\nu(B)$（5.26）。见 [402 乘积测度](402-乘积测度.html)。

- **单调类定理与代数 / The Monotone Class Theorem and the algebra**
>   > **EN**  (5.17) and the algebra $\mathcal{A}$ of finite unions of measurable rectangles (5.13). The backbone of the proof of Tonelli is structurally identical to that of 5.20. See [401 乘积 σ-代数与单调类定理](401-乘积-σ-代数与单调类定理.html).
>   >
>   > **ZH**  **单调类定理**（5.17）与**代数 $\mathcal{A}$**（可测矩形的有限并，5.13）。Tonelli 的证明主干与 5.20 完全同构。见 [401 乘积 σ-代数与单调类定理](401-乘积-σ-代数与单调类定理.html)。

- **单调收敛定理 / The Monotone Convergence Theorem**
>   > **EN**  (MCT, 3.11): nonnegative measurable $g_k\uparrow g$ $\Rightarrow$ $\int g_k\uparrow\int g$. Used three times in the proof of Tonelli (increasing unions, approximation by simple functions, final closure).
>   >
>   > **ZH**  **单调收敛定理（MCT，3.11）**：非负可测 $g_k\uparrow g$ $\Rightarrow$ $\int g_k\uparrow\int g$。Tonelli 证明里用了三次（递增并、简单函数逼近、最后收口）。

- **有界收敛定理 / The Bounded Convergence Theorem**
>   > **EN**  (BCT, 3.26): $|g_k|\le M$, $g_k\to g$ pointwise $\Rightarrow$ $\int g_k\to\int g$. **The decreasing-intersection step in the proof of Tonelli uses it** (equivalently, continuity of measures from above).
>   >
>   > **ZH**  **有界收敛定理（BCT，3.26）**：$|g_k|\le M$、$g_k\to g$ 逐点 $\Rightarrow$ $\int g_k\to\int g$。**Tonelli 证明的递减交那一步用它**（等价地可用测度的从上连续）。

- **非负/实值积分的定义与线性 / Integral of nonnegative and real-valued functions**
>   > **EN**  $f=f^+-f^-$ and $\int f=\int f^+-\int f^-$ (requiring both not to be $\infty$ simultaneously, 3.17). See [201 非负函数积分](201-非负函数积分.html), [203 控制收敛定理](203-控制收敛定理.html).
>   >
>   > **ZH**  $f=f^+-f^-$，$\int f=\int f^+-\int f^-$（要求不同时为 $\infty$，3.17）。见 [201 非负函数积分](201-非负函数积分.html)、[203 控制收敛定理](203-控制收敛定理.html)。

- **记号 / Notation**
>   > **EN**  $\int_X\int_Y f\,d\nu\,d\mu$ reads as $\int_X\big(\int_Y f\,d\nu\big)d\mu$ by Definition 5.23.
>   >
>   > **ZH**  $\int_X\int_Y f\,d\nu\,d\mu$ 按定义 5.23 读作 $\int_X\big(\int_Y f\,d\nu\big)d\mu$。


## 5B-1 Tonelli 定理 / Tonelli's Theorem

::: {.bi}
Look back at Example 5.24: switching the order of integration changed the intermediate results ($4x^2+8$ versus $\frac{64}{3}+4y$) but not the final value. The theorem below says that **as long as the integrand is nonnegative and the measures are σ-finite, switching is always legal.**
=== 
回看例 5.24：交换积分顺序后中间结果不同（$4x^2+8$ vs $\frac{64}{3}+4y$），但最终数值相同。下面的定理说：**只要被积函数非负、测度 σ-有限，换序永远合法。**
:::



::: {.callout .theorem head="定理 5.28（Tonelli 定理 / Tonelli's Theorem）"}
::: {.bi}
Suppose $(X,\mathcal{S},\mu)$ and $(Y,\mathcal{T},\nu)$ are σ-finite measure spaces. Suppose $f:X\times Y\to[0,\infty]$ is $\mathcal{S}\otimes\mathcal{T}$-measurable. Then
(a) $x\mapsto\int_Y f(x,y)\,d\nu(y)$ is an $\mathcal{S}$-measurable function on $X$,
(b) $y\mapsto\int_X f(x,y)\,d\mu(x)$ is a $\mathcal{T}$-measurable function on $Y$,
and
$$\int_{X\times Y}f\,d(\mu\times\nu)=\int_X\int_Y f(x,y)\,d\nu(y)\,d\mu(x)=\int_Y\int_X f(x,y)\,d\mu(x)\,d\nu(y).\tag{5.28}$$
=== 
设 $(X,\mathcal{S},\mu)$ 与 $(Y,\mathcal{T},\nu)$ 是 σ-有限测度空间。设 $f:X\times Y\to[0,\infty]$ 是 $\mathcal{S}\otimes\mathcal{T}$-可测函数。则（a）（b）成立，且上式成立。
:::

:::



::: {.callout .warning head="三条结论都要，不能只用最后一条 / All three conclusions are needed"}
::: {.bi}
Beginners remember only the "triple identity". But (a) and (b) are **preconditions**: if $x\mapsto\int_Y f\,d\nu$ were not measurable, the rightmost $\int_X(\cdots)d\mu$ would not exist and the identity would be meaningless. **The full content of Tonelli is "the inner integrals are measurable plus three numbers are equal", not "two numbers are equal".** This also explains why 5.20 must come first: for $f=\chi_E$, (a) is precisely the measurability of $\nu(E_x)$.
=== 
初学者常只记住"三重等式"。但 (a)(b) 是**前提**：若 $x\mapsto\int_Y f\,d\nu$ 不可测，最右边的 $\int_X(\cdots)d\mu$ 根本不存在，等式无从谈起。**Tonelli 的完整内容是"内层积分可测 + 三个数相等"，不是"两个数相等"。** 这也解释了 5.20 为什么必须先行：$f=\chi_E$ 时 (a) 就是 $\nu(E_x)$ 可测。
:::

:::



::: {.callout .proof head="证明（5.28，完整 / Proof, in full）"}
::: {.bi}
**Step 1: indicator functions.** Let $f=\chi_E$ with $E\in\mathcal{S}\otimes\mathcal{T}$. Then $\int_Y\chi_E(x,y)\,d\nu(y)=\nu(E_x)$ for every $x\in X$ and $\int_X\chi_E(x,y)\,d\mu(x)=\mu(E^y)$ for every $y\in Y$, so (a) and (b) follow directly from **5.20**. This layer contains nothing new.
**Step 2: $\mu,\nu$ finite; prove the triple identity for indicators.** Let $\mathcal{M}=\{E\in\mathcal{S}\otimes\mathcal{T}:\int_X\int_Y\chi_E\,d\nu\,d\mu=\int_Y\int_X\chi_E\,d\mu\,d\nu\}$.
*(i) Measurable rectangles lie in $\mathcal{M}$*: for $A\in\mathcal{S}$, $B\in\mathcal{T}$ both sides equal $\mu(A)\nu(B)$, by the computation of 5.26 in either order.
*(ii) $\mathcal{A}\subseteq\mathcal{M}*$, where $\mathcal{A}$ is the set of finite unions of measurable rectangles: by 5.13(b) each $E\in\mathcal{A}$ is a disjoint union $R_1,\dots,R_n$, so $\chi_E=\sum_j\chi_{R_j}$, and linearity of the integral (a finite sum, nonnegative) makes both sides equal $\sum_j\mu(A_j)\nu(B_j)$.
*(iii) $\mathcal{M}$ is closed under countable increasing unions (MCT)*: for $E_1\subseteq E_2\subseteq\cdots$ in $\mathcal{M}$ with $E=\bigcup_k E_k$, for fixed $x$ we have $\chi_{E_k}(x,\cdot)\uparrow\chi_E(x,\cdot)$, so by the MCT (for $\nu$) $\int_Y\chi_E(x,y)\,d\nu(y)=\lim_k\int_Y\chi_{E_k}(x,y)\,d\nu(y)$; a second use of the MCT (for $\mu$) gives $\int_X\int_Y\chi_E\,d\nu\,d\mu=\lim_k\int_X\int_Y\chi_{E_k}\,d\nu\,d\mu$, and likewise for the other order. The two sequences agree term by term, so their limits agree and $E\in\mathcal{M}$.
*(iv) $\mathcal{M}$ is closed under countable decreasing intersections (BCT; here finiteness is used)*: for $E_1\supseteq E_2\supseteq\cdots$ in $\mathcal{M}$ with $E=\bigcap_k E_k$, for fixed $x$ we have $\chi_{E_k}(x,\cdot)\downarrow\chi_E(x,\cdot)$, dominated by $\chi_{E_1}(x,\cdot)\le1$; by the **Bounded Convergence Theorem 3.26** (for $\nu$; finiteness of $\nu$ makes $1$ integrable) the inner integrals converge, and a second use of the BCT (for $\mu$, dominated by $1$, $\mu$ finite) makes the outer integrals converge. Again the two sides agree term by term, so $E\in\mathcal{M}$.
*(v) Closure*: (iii) and (iv) make $\mathcal{M}$ a monotone class, (ii) puts the algebra $\mathcal{A}$ inside it (an algebra by 5.13(a)), so the **Monotone Class Theorem 5.17** gives $\mathcal{M}\supseteq\mathcal{S}\otimes\mathcal{T}$, i.e.
$$\int_X\int_Y\chi_E(x,y)\,d\nu(y)\,d\mu(x)=\int_Y\int_X\chi_E(x,y)\,d\mu(x)\,d\nu(y)\tag{5.29}$$
for every $E\in\mathcal{S}\otimes\mathcal{T}$.
**Step 3: remove finiteness, $\mu,\nu$ σ-finite.** Write $X$ as an increasing union of $X_1\subseteq X_2\subseteq\cdots$ in $\mathcal{S}$ with $\mu(X_j)<\infty$, and $Y$ as an increasing union of $Y_1\subseteq Y_2\subseteq\cdots$ in $\mathcal{T}$ with $\nu(Y_k)<\infty$. For fixed $j,k$, apply Step 2 to the **restricted finite measure spaces** $(X_j,\mathcal{S}_j,\mu_j)$, $(Y_k,\mathcal{T}_k,\nu_k)$ and the set $E\cap(X_j\times Y_k)\in\mathcal{S}_j\otimes\mathcal{T}_k$ (trace argument as in the second case of 5.20), obtaining $(5.29)$ for $E\cap(X_j\times Y_k)$ for all $j,k$. Fix $k$ and let $j\to\infty$: since $E\cap(X_j\times Y_k)\uparrow E\cap(X\times Y_k)$, two uses of the MCT give $(5.29)$ for $E\cap(X\times Y_k)$, for all $k$. Letting $k\to\infty$ once more, $E\cap(X\times Y_k)\uparrow E$ and a third use of the MCT gives
$$\int_{X\times Y}\chi_E\,d(\mu\times\nu)=\int_X\int_Y\chi_E(x,y)\,d\nu(y)\,d\mu(x)=\int_Y\int_X\chi_E(x,y)\,d\mu(x)\,d\nu(y)$$
for all $E\in\mathcal{S}\otimes\mathcal{T}$, the first equality coming from the definition of the product measure (5.25).
**Step 4: from indicators to general nonnegative measurable functions.** Let $f:X\times Y\to[0,\infty]$ be $\mathcal{S}\otimes\mathcal{T}$-measurable and define simple $\mathcal{S}\otimes\mathcal{T}$-measurable functions $f_1,f_2,\dots:X\times Y\to[0,\infty)$ by
$$f_k(x,y)=\begin{cases}\dfrac{m}{2^k}, & \text{if}\ f(x,y)<k\ \text{and}\ m\ \text{is the integer with}\ f(x,y)\in\Big[\dfrac{m}{2^k},\dfrac{m+1}{2^k}\Big),\\[2mm] k, & \text{if}\ f(x,y)\ge k.\end{cases}$$
Then $0\le f_1\le f_2\le\cdots$ and $\lim_k f_k(x,y)=f(x,y)$ for all $(x,y)$. The key observation: each $f_k$ is a **finite** sum of functions of the form $c\chi_E$ with $c\in\mathbb{R}$, $E\in\mathcal{S}\otimes\mathcal{T}$; by Step 3 (indicators) and finite linearity, (a), (b) and $(5.28)$ hold for each $f_k$.
**Step 5: closure.** By the MCT (for $\nu$), for every $x\in X$, $\int_Y f(x,y)\,d\nu(y)=\lim_k\int_Y f_k(x,y)\,d\nu(y)$; hence $x\mapsto\int_Y f(x,y)\,d\nu(y)$ is a pointwise limit of $\mathcal{S}$-measurable functions and therefore $\mathcal{S}$-measurable — **(a) holds**; (b) likewise. Finally $(5.28)$ holds for each $f_k$, and one more use of the MCT (for $\mu$, taking limits on both sides) gives $(5.28)$ for $f$. $\blacksquare$
=== 
**第一步：指示函数情形。** 设 $f=\chi_E$，$E\in\mathcal{S}\otimes\mathcal{T}$。对每个 $x\in X$ 有 $\int_Y\chi_E(x,y)\,d\nu(y)=\nu(E_x)$，对每个 $y\in Y$ 有 $\int_X\chi_E(x,y)\,d\mu(x)=\mu(E^y)$。于是 (a)(b) 由 **5.20** 直接给出。这一层没有新内容。
:::


**第二步：设 $\mu,\nu$ 都是有限测度，对指示函数证三重等式。** 令 $\mathcal{M}$ 为满足两端重积分相等的 $E\in\mathcal{S}\otimes\mathcal{T}$ 之全体。*（i）可测矩形在 $\mathcal{M}$ 中。* 若 $A\in\mathcal{S}$、$B\in\mathcal{T}$，则两端都等于 $\mu(A)\nu(B)$（5.26 的算法，两种顺序同理），故 $A\times B\in\mathcal{M}$。*（ii）$\mathcal{A}\subseteq\mathcal{M}$，其中 $\mathcal{A}$ 是可测矩形的有限并。* 由 5.13(b)，$\mathcal{A}$ 中每个元素 $E$ 是可测矩形 $R_1,\dots,R_n$ 的**不交**并。对不交并，$\chi_E=\sum_{j}\chi_{R_j}$，积分的线性（有限和，非负）给出两端各自等于 $\sum_j\mu(A_j)\nu(B_j)$，故相等。于是 $\mathcal{A}\subseteq\mathcal{M}$。*（iii）$\mathcal{M}$ 对可数递增并封闭（用 MCT）。* 设 $E_1\subseteq E_2\subseteq\cdots$ 在 $\mathcal{M}$ 中，$E=\bigcup_k E_k$。对固定 $x$，$\chi_{E_k}(x,\cdot)\uparrow\chi_E(x,\cdot)$，由 MCT（对 $\nu$）内层积分收敛；再由 MCT（对 $\mu$）外层积分收敛。同理另一端。两个数列逐项相等（$E_k\in\mathcal{M}$），故极限相等，$E\in\mathcal{M}$。*（iv）$\mathcal{M}$ 对可数递减交封闭（用 BCT，这里用到有限性）。* 设 $E_1\supseteq E_2\supseteq\cdots$ 在 $\mathcal{M}$ 中，$E=\bigcap_k E_k$。对固定 $x$，$\chi_{E_k}(x,\cdot)\downarrow\chi_E(x,\cdot)$，且被 $\chi_{E_1}(x,\cdot)\le1$ 控制。由**有界收敛定理 3.26**（对 $\nu$；$\nu$ 有限保证 $1$ 可积）内层收敛，再用 BCT（对 $\mu$，被 $1$ 控制，$\mu$ 有限）外层收敛。另一端同理，逐项相等故极限相等，$E\in\mathcal{M}$。*（v）收口。* (iii)(iv) 说明 $\mathcal{M}$ 是单调类；(ii) 说明它含代数 $\mathcal{A}$（5.13(a)）。由**单调类定理 5.17**，$\mathcal{M}\supseteq\mathcal{S}\otimes\mathcal{T}$，即对一切 $E\in\mathcal{S}\otimes\mathcal{T}$ 有 $(5.29)$。

**第三步：去掉有限性，设 $\mu,\nu$ σ-有限。** 把 $X$ 写成 $\mathcal{S}$ 中递增列 $X_1\subseteq X_2\subseteq\cdots$ 的并、$\mu(X_j)<\infty$；把 $Y$ 写成 $\mathcal{T}$ 中递增列 $Y_1\subseteq Y_2\subseteq\cdots$ 的并、$\nu(Y_k)<\infty$。设 $E\in\mathcal{S}\otimes\mathcal{T}$。对固定的 $j,k$，把第二步用于**限制后的有限测度空间**与集合 $E\cap(X_j\times Y_k)\in\mathcal{S}_j\otimes\mathcal{T}_k$（迹论证见 [402 乘积测度](402-乘积测度.html) 5.20 的第二段），得 $(5.29)$ 对 $E\cap(X_j\times Y_k)$ 成立，一切 $j,k$。固定 $k$，让 $j\to\infty$：$E\cap(X_j\times Y_k)\uparrow E\cap(X\times Y_k)$，两次 MCT 给出 $(5.29)$ 对 $E\cap(X\times Y_k)$ 成立，一切 $k$。再让 $k\to\infty$：$E\cap(X\times Y_k)\uparrow E$，又一次 MCT 给出上式（第一个等号来自乘积测度的定义 5.25）对一切 $E\in\mathcal{S}\otimes\mathcal{T}$ 成立。

**第四步：从指示函数到一般非负可测函数。** 设 $f:X\times Y\to[0,\infty]$ 是 $\mathcal{S}\otimes\mathcal{T}$-可测。按上面那个分段公式定义简单 $\mathcal{S}\otimes\mathcal{T}$-可测函数列 $f_1,f_2,\dots$。则 $0\le f_1\le f_2\le\cdots$ 且 $\lim_k f_k(x,y)=f(x,y)$ 对一切 $(x,y)$ 成立。关键观察：每个 $f_k$ 是**有限个**形如 $c\chi_E$（$c\in\mathbb{R}$，$E\in\mathcal{S}\otimes\mathcal{T}$）的函数之和。由第三步（指示函数）与有限线性，（a）（b）与 $(5.28)$ 对每个 $f_k$ 成立。

**第五步：收口。** 由 MCT（对 $\nu$），对每个 $x\in X$ 有 $\int_Y f\,d\nu=\lim_k\int_Y f_k\,d\nu$。于是 $x\mapsto\int_Y f(x,y)\,d\nu(y)$ 是一列 $\mathcal{S}$-可测函数的逐点极限，故 $\mathcal{S}$-可测——**(a) 成立**。(b) 同理。而 $(5.28)$ 对每个 $f_k$ 成立，再用一次 MCT（对 $\mu$，两端各自取极限）得 $(5.28)$ 对 $f$ 成立。$\blacksquare$
:::



::: {.callout .tip head="Tonelli 证明的骨架：三层结构 / The skeleton: three layers"}
::: {.bi}
$\underbrace{\chi_E}_{\text{given by 5.20}}$ $\longrightarrow$ $\underbrace{\text{simple functions}}_{(5.29)+\text{linearity}}$ $\longrightarrow$ $\underbrace{\text{nonnegative measurable}}_{f_k\uparrow f\ +\ \text{MCT}}$. This is **word-for-word isomorphic** to the three-layer construction of the integral in [201 非负函数积分](201-非负函数积分.html), and also to the "rectangles $\to$ disjoint unions $\to$ monotone class" structure of 5.20 in 402. **Every main proof in this chapter is a different instance of the same three-layer pattern**; recognizing that is far more useful than memorizing three separate proofs.
=== 
三层结构（见上）。这与 [201 非负函数积分](201-非负函数积分.html) 里积分的三层构造**逐字同构**，也与 402 里 5.20 的"矩形 $\to$ 不交并 $\to$ 单调类"结构同构。**本章所有主要证明都是同一个三层套路的不同实例**，认出这一点比分头记三个证明有用得多。
:::

:::



::: {.callout .warning head="三次用 MCT，一次用 BCT，用在哪要记清 / Three MCTs and one BCT"}
::: {.bi}

:::

| Step | Tool | Why it is indispensable |
|---|---|---|
| (iii) increasing unions | MCT | nonnegative, increasing, no finiteness needed |
| (iv) decreasing intersections | **BCT** (or continuity from above) | a decreasing sequence "loses" mass, so boundedness is needed ($\chi\le1$ and $\mu,\nu$ finite) |
| Step 3, σ-finite truncation | MCT | increasing unions exhaust the space, nonnegative |
| Step 5, approximation by simple functions | MCT | $f_k\uparrow f$, nonnegative |
**Only (iv) uses finiteness**; that is why the truncation trick "finite measure $\Rightarrow$ σ-finite" exists, and it is exactly the breaking point of the counterexample 5.30 (counting measure is not σ-finite, so no truncation is possible).

::: {.bi}

=== 

:::

| 步骤 | 工具 | 为什么必须用它 |
|---|---|---|
| (iii) 递增并 | MCT | 非负、递增，无需有限性 |
| (iv) 递减交 | **BCT**（或测度从上连续） | 递减列会"漏掉"质量，必须有界（$\chi\le1$ 与 $\mu,\nu$ 有限） |
| 第三步 σ-有限截断 | MCT | 递增并趋于全体，非负 |
| 第五步 简单函数逼近 | MCT | $f_k\uparrow f$ 非负 |
**只有 (iv) 用到了有限性**；这就是"有限测度 $\Rightarrow$ σ-有限"的截断技巧存在的理由，也是 5.30 反例的破坏点（计数测度不是 σ-有限，截断做不了）。
:::



::: {.callout .example head="例（Tonelli 的最小实例）/ The smallest instance of Tonelli"}
::: {.bi}
Take $X=Y=[0,1]$, $\mu=\nu=\lambda$, $f(x,y)=x+y\ge0$. Then $f$ is $\mathcal{B}\otimes\mathcal{B}$-measurable (it is continuous) and
$$\int_0^1\int_0^1(x+y)\,dy\,dx=\int_0^1\Big(x+\frac12\Big)dx=1,\qquad \int_0^1\int_0^1(x+y)\,dx\,dy=\int_0^1\Big(\frac12+y\Big)dy=1,$$
consistent with $\int_{[0,1]^2}(x+y)\,d(\lambda\times\lambda)=(\lambda\times\lambda)([0,1]^2)\cdot(\text{mean value }1)=1$. Note that **nonnegativity is needed** to use Tonelli directly; for $f(x,y)=x-y$ (sign-changing) one must first check integrability of $|f|$ (here $\int|f|\le1<\infty$, so Fubini applies and the value is still $0$).
=== 
取 $X=Y=[0,1]$，$\mu=\nu=\lambda$，$f(x,y)=x+y\ge0$。则 $f$ 是 $\mathcal{B}\otimes\mathcal{B}$-可测（连续），且两个重积分都等于 $1$，与二重积分 $=1$ 一致。注意这里**必须**非负才能直接用 Tonelli；若换成 $f(x,y)=x-y$（变号），则要先用 $|f|$ 检查可积性（本例 $\int|f|\le1<\infty$，故 Fubini 可用，结果仍是 $0$）。
:::

:::



::: {.callout .note head="为什么&quot;非负&quot;这个条件如此好用 / Why nonnegativity is so convenient"}
::: {.bi}
Nonnegativity buys two things: **(i) the inner integral always exists** (values in $[0,\infty]$, no fear of $\infty-\infty$); **(ii) the Monotone Convergence Theorem always applies** (nonnegative increasing sequences may be interchanged with integrals). Together they let the proof of Tonelli proceed by "layer-by-layer approximation" with no cancellation argument at all. Once the function changes sign both fail at the same time: the inner integral may be undefined, and switching limits needs a dominating function — that is the entire reason Fubini has to assume $\int|f|<\infty$. **So the logic of this chapter is: Tonelli is the structural theorem, Fubini is the corollary obtained by applying it to the positive and negative parts.**
=== 
非负性买到了两件事：**（i）内层积分永远有定义**（$[0,\infty]$ 中取值，不需要担心 $\infty-\infty$）；**（ii）单调收敛定理永远可用**（非负递增列可以逐点取极限并与积分交换）。这两件事合起来，使 Tonelli 的证明只需"逐层逼近"而无需任何抵消论证。一旦函数变号，两件事同时失效：内层可能无定义，极限交换需要控制函数——这正是 Fubini 要额外假设 $\int|f|<\infty$ 的全部原因。**所以本章的逻辑是：Tonelli 是"结构性"定理，Fubini 是"把结构性定理用在正负部上"的推论。**
:::

:::


## 5B-2 假设不可删：两个反例 / No hypothesis can be dropped: two counterexamples

::: {.bi}
Tonelli has four hypotheses: $\mathcal{S}\otimes\mathcal{T}$-measurability, **nonnegativity**, $\mu$ **σ-finite**, $\nu$ **σ-finite**. Measurability cannot be dropped (otherwise the integral is meaningless); nonnegativity and σ-finiteness each have a "clean" counterexample, corresponding to Exercise 5B.1 and Example 5.30 respectively.
=== 
Tonelli 有四个假设：$\mathcal{S}\otimes\mathcal{T}$-可测、**非负**、$\mu$ **σ-有限**、$\nu$ **σ-有限**。可测性不能删（否则积分无意义）；非负性与 σ-有限性各有一个"干净"的反例，分别对应练习题 5B.1 与例 5.30。
:::



::: {.callout .example head="例 5.30（去掉 σ-有限假设，Tonelli 失效 / Tonelli fails without σ-finiteness）"}
::: {.bi}
Let $\mathcal{B}$ be the σ-algebra of Borel subsets of $[0,1]$, let $\lambda$ be Lebesgue measure on $([0,1],\mathcal{B})$, and let $\mu$ be **counting measure** on $([0,1],\mathcal{B})$. Let $D$ denote the **diagonal** of $[0,1]\times[0,1]$, i.e. $D=\{(x,x):x\in[0,1]\}$. Then
$$\int_{[0,1]}\int_{[0,1]}\chi_D(x,y)\,d\mu(y)\,d\lambda(x)=\int_{[0,1]}1\,d\lambda=1$$
because for each fixed $x$, $D_x=\{y:(x,y)\in D\}=\{x\}$ and $\mu(\{x\})=1$ (counting measure); whereas
$$\int_{[0,1]}\int_{[0,1]}\chi_D(x,y)\,d\lambda(x)\,d\mu(y)=\int_{[0,1]}0\,d\mu=0$$
because for each fixed $y$, $D^y=\{x:(x,y)\in D\}=\{y\}$ and $\lambda(\{y\})=0$.
=== 
设 $\mathcal{B}$ 是 $[0,1]$ 的 Borel 子集构成的 σ-代数，$\lambda$ 是 $([0,1],\mathcal{B})$ 上的 Lebesgue 测度，$\mu$ 是 $([0,1],\mathcal{B})$ 上的**计数测度**。令 $D$ 表示 $[0,1]\times[0,1]$ 的**对角线**，即 $D=\{(x,x):x\in[0,1]\}$。则上面两式分别给出 $1$ 与 $0$：因为对每个固定的 $x$，$D_x=\{x\}$，而 $\mu(\{x\})=1$；对每个固定的 $y$，$D^y=\{y\}$，而 $\lambda(\{y\})=0$。
:::

:::



::: {.callout .warning head="5.30 到底破坏了什么 / What exactly does 5.30 break"}
::: {.bi}
Check Tonelli's hypotheses one by one:
:::

- $\chi_D\ge0$: ✓ satisfied.
- $\chi_D$ is $\mathcal{B}\otimes\mathcal{B}$-measurable: ✓ satisfied ($D$ is closed, hence Borel, hence $D\in\mathcal{B}\otimes\mathcal{B}$).
- $\lambda$ σ-finite: ✓ satisfied.
- **$\mu$ (counting measure on $[0,1]$) σ-finite: ✗ fails** (Example 5.19: a countable union of finite sets is countable, so it cannot cover $[0,1]$).
Hence the two iterated integrals are $1$ and $0$, while $\int_{X\times Y}\chi_D\,d(\mu\times\lambda)$ does not exist at all — because $\mu\times\lambda$ itself is ill defined (see [402 乘积测度](402-乘积测度.html) 5A-14: the same formula with the order swapped gives different numbers). **Diagnosis: the break is at the decreasing step of 5.20 and at "truncating $\mu$". Counting measure cannot be exhausted by finite-measure sets increasingly, so "truncate then take the limit" is dead.**

::: {.bi}

=== 
逐条核对 Tonelli 的假设：$\chi_D\ge0$：✓ 满足。$\chi_D$ 是 $\mathcal{B}\otimes\mathcal{B}$-可测：✓ 满足（$D$ 是闭集，故 Borel；且 $D\in\mathcal{B}\otimes\mathcal{B}$）。$\lambda$ σ-有限：✓ 满足。**$\mu$（$[0,1]$ 上的计数测度）σ-有限：✗ 不满足**（例 5.19：可数个有限集之并是可数集，覆盖不了 $[0,1]$）。于是两个重积分一个是 $1$ 一个是 $0$，而 $\int_{X\times Y}\chi_D\,d(\mu\times\lambda)$ 根本不存在——因为 $\mu\times\lambda$ 本身不良定义（见 [402 乘积测度](402-乘积测度.html) 5A-14：同一公式换顺序给出不同数值）。**诊断：破坏点在 5.20 的递减一步与"$\mu$ 的截断"上。计数测度无法被有限测度集递增地逼近，所以"先截断再取极限"这条路彻底断了。**
:::

:::



::: {.callout .example head="例（习题 5B.1：去掉非负假设，Tonelli 失效；同时 Fubini 也失效 / Without nonnegativity both fail）"}
::: {.bi}
Let $\lambda$ be Lebesgue measure on $[0,1]$ and define $f(x,y)=\dfrac{x^2-y^2}{(x^2+y^2)^2}$ for $(x,y)\in(0,1]^2$. Then
$$\int_{[0,1]}\int_{[0,1]}\frac{x^2-y^2}{(x^2+y^2)^2}\,d\lambda(y)\,d\lambda(x)=\frac{\pi}{4},$$
while
$$\int_{[0,1]}\int_{[0,1]}\frac{x^2-y^2}{(x^2+y^2)^2}\,d\lambda(x)\,d\lambda(y)=-\frac{\pi}{4}.$$
=== 
设 $\lambda$ 是 $[0,1]$ 上的 Lebesgue 测度，$f(x,y)=\dfrac{x^2-y^2}{(x^2+y^2)^2}$（$(x,y)\in(0,1]^2$），则两个重积分分别等于 $\frac{\pi}{4}$ 与 $-\frac{\pi}{4}$。
:::

:::



::: {.callout .proof head="计算（5B.1(a) 的完整推导 / The computation in full）"}
::: {.bi}
**Key observation: $f$ is an exact derivative.** Differentiating, $\frac{\partial}{\partial y}\Big[\frac{y}{x^2+y^2}\Big]=\frac{x^2-y^2}{(x^2+y^2)^2}=f(x,y)$.
**Integrate in $y$ first** (fix $x>0$): $\int_0^1 f(x,y)\,dy=\Big[\frac{y}{x^2+y^2}\Big]_{0}^{1}=\frac{1}{1+x^2}$, hence $\int_0^1\Big(\int_0^1 f(x,y)\,dy\Big)dx=\int_0^1\frac{dx}{1+x^2}=\frac{\pi}{4}$.
**Then integrate in $x$** (fix $y>0$): note $\frac{\partial}{\partial x}\Big[-\frac{x}{x^2+y^2}\Big]=\frac{x^2-y^2}{(x^2+y^2)^2}=f(x,y)$, so $\int_0^1 f(x,y)\,dx=\Big[-\frac{x}{x^2+y^2}\Big]_{0}^{1}=-\frac{1}{1+y^2}$, hence $\int_0^1\Big(\int_0^1 f(x,y)\,dx\Big)dy=-\int_0^1\frac{dy}{1+y^2}=-\frac{\pi}{4}$. **The two iterated integrals differ by $\frac{\pi}{2}$, with opposite signs.** $\blacksquare$
=== 
**关键观察：$f$ 是一个恰当导数。** 直接求导得 $\frac{\partial}{\partial y}\Big[\frac{y}{x^2+y^2}\Big]=f(x,y)$。**先对 $y$ 积**（固定 $x>0$）：内层给出 $\frac{1}{1+x^2}$，于是 $\int_0^1\frac{dx}{1+x^2}=\arctan1-\arctan0=\frac{\pi}{4}$。**再对 $x$ 积**（固定 $y>0$）：注意 $\frac{\partial}{\partial x}\Big[-\frac{x}{x^2+y^2}\Big]=f(x,y)$，故内层为 $-\frac{1}{1+y^2}$，于是 $-\int_0^1\frac{dy}{1+y^2}=-\frac{\pi}{4}$。**两个重积分差 $\frac{\pi}{2}$，符号相反。** $\blacksquare$
:::

:::



::: {.callout .warning head="为什么它不违反 Tonelli、也不违反 Fubini / Why it violates neither theorem"}
::: {.bi}
Check one by one:
:::

- **Tonelli is unavailable**: its hypothesis is $f\ge0$, while $f$ is negative where $x<y$ and positive where $x>y$. **Nonnegativity is missing.**
- **Fubini is unavailable**: Fubini requires $\int_{X\times Y}|f|\,d(\lambda\times\lambda)<\infty$, and here that integral **is $+\infty$**. Check in polar coordinates ($x=r\cos\theta$, $y=r\sin\theta$, $r\in(0,1]$): $f(r\cos\theta,r\sin\theta)=\frac{r^2(\cos^2\theta-\sin^2\theta)}{r^4}=\frac{\cos2\theta}{r^2}$ with $d(\lambda\times\lambda)=r\,dr\,d\theta$, hence
  $$\int_{(0,1]^2}|f|\,d(\lambda\times\lambda)=\Big(\int_0^{\pi/2}|\cos2\theta|\,d\theta\Big)\Big(\int_0^1\frac{dr}{r}\Big)=1\cdot(+\infty)=+\infty .$$
  So $f\notin L^1$ and Fubini's hypothesis fails.
**Conclusion: both iterated integrals of $f$ exist (each converges) and are unequal, yet $f$ is not absolutely integrable — the two iterated integrals are products of conditional convergence.** This is fully compatible with "absolute integrability $\Rightarrow$ order is irrelevant" (Fubini): Fubini speaks about the **absolutely integrable** case, not about "both iterated integrals exist".

::: {.bi}

=== 
逐条核对：**Tonelli 不能用**：前提是 $f\ge0$，而 $f$ 在 $x<y$ 时为负、$x>y$ 时为正，**非负性缺失**。**Fubini 不能用**：Fubini 要求 $\int_{X\times Y}|f|\,d(\lambda\times\lambda)<\infty$。本例中这个积分**是 $+\infty$**。用极坐标验证：令 $x=r\cos\theta$、$y=r\sin\theta$，$r\in(0,1]$，则 $f=\frac{\cos2\theta}{r^2}$，而 $d(\lambda\times\lambda)=r\,dr\,d\theta$，故上述积分分解成 $\theta$ 方向的有界积分与 $r$ 方向的 $\int_0^1\frac{dr}{r}=+\infty$ 之积，等于 $+\infty$。所以 $f\notin L^1$，Fubini 的前提不满足。**结论：$f$ 的两种重积分都存在（各自收敛）且不相等，但它不是绝对可积的——两个重积分是"条件收敛"的产物。** 这与"绝对可积 $\Rightarrow$ 换序无损"（Fubini）完全相容：Fubini 说的是**绝对可积**时的结论，不是"两个重积分都存在"时的结论。
:::

:::



::: {.callout .tip head="这个反例的机制值得记住 / The mechanism is worth remembering"}
::: {.bi}
Both iterated integrals can exist and differ because of **cancellation of positive and negative mass near the singularity**. Near the origin $f\sim\cos2\theta/r^2$, a "four-petal" structure: positive in the first and third quadrants, negative in the second and fourth. Integrating in $y$ first performs $\int_0^1 f\,dy=\frac{1}{1+x^2}$, i.e. **completes the cancellation in the $y$ direction first**, leaving a positive value; integrating in $x$ first completes the cancellation in the $x$ direction, leaving a negative value.
**In one sentence: a conditionally convergent iterated integral reflects only "the result of cancellation in one particular order", not the integral itself.** For "the integral" to be an object independent of the order, absolute integrability must be required — that is the entire content of Fubini, and one of the most important structural advantages of the Lebesgue integral over the Riemann integral (see [204 Riemann 积分与 Lebesgue 积分](204-Riemann-积分与-Lebesgue-积分.html)).
=== 
两个重积分能都存在而不相等，靠的是**奇点处正负质量的抵消**。在原点附近 $f\sim\cos2\theta/r^2$，是一个"四瓣"结构：一三象限正、二四象限负。先对 $y$ 积分时，$\int_0^1 f\,dy=\frac{1}{1+x^2}$ 把 $y$ 方向的抵消**先完成**，留下一个正值；先对 $x$ 积分则把 $x$ 方向的抵消先完成，留下负值。**一句话：条件收敛的重积分只反映"某个顺序下的抵消结果"，不反映积分本身。** 要让"积分"成为一个与顺序无关的对象，必须要求绝对可积——这就是 Fubini 的全部内容，也是 Lebesgue 积分相对 Riemann 积分最重要的结构性优势之一（见 [204 Riemann 积分与 Lebesgue 积分](204-Riemann-积分与-Lebesgue-积分.html)）。
:::

:::


## 5B-3 非负双重求和的换序 / Switching the order of a double sum of nonnegative numbers


::: {.callout .corollary head="定理 5.31（非负数的双重求和 / double sums of nonnegative numbers）"}
::: {.bi}
If $\{x_{j,k}:j,k\in\mathbb{Z}^+\}$ is a doubly indexed collection of nonnegative numbers, then
$$\sum_{j=1}^{\infty}\sum_{k=1}^{\infty}x_{j,k}=\sum_{k=1}^{\infty}\sum_{j=1}^{\infty}x_{j,k}.$$
=== 
若 $\{x_{j,k}:j,k\in\mathbb{Z}^+\}$ 是非负数的双下标族，则上式成立。
:::

:::



::: {.callout .proof head="证明（5.31 / Proof）"}
::: {.bi}
Apply Tonelli's Theorem (5.28) to $\mu\times\mu$, where $\mu$ is counting measure on $\mathbb{Z}^+$.
Details: counting measure on $\mathbb{Z}^+$ is σ-finite ($\mathbb{Z}^+=\bigcup_j\{j\}$, each singleton of measure $1$). The doubly indexed family is a function $x:\mathbb{Z}^+\times\mathbb{Z}^+\to[0,\infty]$, measurable with respect to $\mathcal{P}(\mathbb{Z}^+)\otimes\mathcal{P}(\mathbb{Z}^+)=\mathcal{P}(\mathbb{Z}^+\times\mathbb{Z}^+)$ (on discrete spaces every function is measurable). Integrals against counting measure are sums: $\int_{\mathbb{Z}^+\times\mathbb{Z}^+}x\,d(\mu\times\mu)=\sum_{(j,k)}x_{j,k}$ and $\int_{\mathbb{Z}^+}x_{j,k}\,d\mu(k)=\sum_{k=1}^{\infty}x_{j,k}$. Hence the triple identity $(5.28)$ is exactly the assertion. $\blacksquare$
=== 
对 $\mu\times\mu$ 应用 Tonelli 定理（5.28），其中 $\mu$ 是 $\mathbb{Z}^+$ 上的计数测度。细节：$\mathbb{Z}^+$ 上的计数测度是 σ-有限的（$\mathbb{Z}^+=\bigcup_{j}\{j\}$，每个单点测度 $1$）。双下标族就是函数 $x:\mathbb{Z}^+\times\mathbb{Z}^+\to[0,\infty]$，它关于 $\mathcal{P}(\mathbb{Z}^+)\otimes\mathcal{P}(\mathbb{Z}^+)=\mathcal{P}(\mathbb{Z}^+\times\mathbb{Z}^+)$ 可测（离散空间上一切函数可测）。而计数测度的积分就是求和（两式）。于是 $(5.28)$ 的三重等式就是所求。$\blacksquare$
:::

:::



::: {.callout .warning head="非负不能删（对照习题 5B.2）/ Nonnegativity cannot be dropped"}
::: {.bi}
For a doubly indexed family of real numbers (allowed to change sign), switching the order can change the result. Exercise 5B.2 asks for an example with $\sum_m\sum_n x_{m,n}=0$ while $\sum_n\sum_m x_{m,n}=\infty$. Here is a working construction (supplied and verified term by term by the translator):
$$x_{m,n}=\begin{cases}1, & n=m,\\ -\tfrac12, & n=2m\ \text{or}\ n=2m+1,\\ 0, & \text{otherwise}.\end{cases}$$
**Row sums**: row $m$ has nonzero terms $x_{m,m}=1$, $x_{m,2m}=-\frac12$, $x_{m,2m+1}=-\frac12$, summing to $1-\frac12-\frac12=0$, and the row is absolutely convergent. Hence $\sum_{m=1}^{\infty}\big(\sum_{n=1}^{\infty}x_{m,n}\big)=\sum_m 0=0$.
**Column sums**: column $n$ gets nonzero terms from (i) $m=n$ (value $1$); (ii) if $n$ is even, $m=n/2$ (value $-\frac12$); (iii) if $n$ is odd and $n\ge3$, $m=(n-1)/2$ (value $-\frac12$). Thus $c_1=1$, $c_2=1-\tfrac12=\tfrac12$, $c_n=1-\tfrac12=\tfrac12$ for $n\ge3$. All $c_n>0$, so $\sum_{n=1}^{\infty}c_n=+\infty$. Therefore $\sum_n\sum_m x_{m,n}=+\infty\ne0=\sum_m\sum_n x_{m,n}$.
**Why this violates neither 5.31 nor Fubini**: the $x_{m,n}$ are not all nonnegative (there are $-\frac12$), and $\sum_m\sum_n|x_{m,n}|=\sum_m 2=+\infty$, so the family is not absolutely summable.
=== 
对实数（可变号）的双下标族，换序可以改变结果。习题 5B.2 要求造出 $\sum_m\sum_n x_{m,n}=0$ 而 $\sum_n\sum_m x_{m,n}=\infty$ 的例子。一个可行的构造（译者给的，已逐项验证）：按上面的分段定义取 $x_{m,n}$。**行和**：第 $m$ 行非零项是 $x_{m,m}=1$、$x_{m,2m}=-\frac12$、$x_{m,2m+1}=-\frac12$，和 $=1-\frac12-\frac12=0$，且该行绝对收敛。故 $\sum_{m=1}^{\infty}\big(\sum_{n=1}^{\infty}x_{m,n}\big)=\sum_m 0=0$。**列和**：第 $n$ 列的非零项来自 (i) $m=n$（值 $1$）；(ii) 若 $n$ 偶，$m=n/2$（值 $-\frac12$）；(iii) 若 $n$ 奇且 $n\ge3$，$m=(n-1)/2$（值 $-\frac12$）。于是 $c_1=1$、$c_2=\frac12$、$c_n=\frac12$（$n\ge3$）。所有 $c_n>0$，故 $\sum_{n=1}^{\infty}c_n=+\infty$。所以 $\sum_n\sum_m x_{m,n}=+\infty\ne0=\sum_m\sum_n x_{m,n}$。**它为什么不违反 5.31**：$x_{m,n}$ 不全非负（有 $-\frac12$）；它为什么不违反 Fubini：$\sum_{m}\sum_n|x_{m,n}|=\sum_m 2=+\infty$，不绝对可积。
:::

:::


## 5B-4 Fubini 定理 / Fubini's Theorem


::: {.callout .note head="历史与教学顺序（原文旁注）/ History and the order of presentation"}
::: {.bi}
Fubini's Theorem was proved in 1907, Tonelli's only in 1909 — **historically Fubini came first**. The book presents Tonelli first because that leads to "simpler proofs and better understanding": **the hard work is on Tonelli's side, and the proof of Fubini consists mainly of bookkeeping details.**
Practical corollary: **when using Fubini to compute an integral, one usually first applies Tonelli to $|f|$ to verify Fubini's hypothesis.** This two-step workflow is standard; see the "standard workflow" below.
=== 
Fubini 定理 1907 年证明，Tonelli 定理 1909 年才出现——**历史上 Fubini 在前**。但本书先讲 Tonelli，理由是"证明更简单、理解更清楚"：**难活全在 Tonelli 那边，Fubini 的证明主要是一堆记账细节**（"bookkeeping details"）。实用推论：**用 Fubini 算积分时，通常先用 Tonelli 作用在 $|f|$ 上验证 Fubini 的前提。** 这个两步流程是标准操作，见本节末尾的"使用流程"。
:::

:::


::: {.bi}
One technical detail first. In the proof of Fubini it will be visible that the function in 5.32(a) **is defined only for almost every $x\in X$**, and the function in 5.32(b) only for almost every $y\in Y$. For convenience, **these functions are taken to equal $0$ on the null sets where they are otherwise undefined.** This is no trick: values on null sets do not affect any integral, yet the convention lets "the cross section of $f$ is integrable" and "the cross-section integral is measurable" be stated without an extra "a.e." qualifier.
=== 
先说清一个技术细节。在 Fubini 的证明中会看到：5.32(a) 里的函数**只对几乎每个 $x\in X$ 有定义**，5.32(b) 里的函数只对几乎每个 $y\in Y$ 有定义。为方便，**约定这些函数在"原本无定义"的零测集上取值为 $0$**。这不是耍花招：零测集上的取值不影响任何积分，但能让"$f$ 的截口可积"与"截口积分可测"这两件事不必附加"a.e."的限定。
:::



::: {.callout .theorem head="定理 5.32（Fubini 定理 / Fubini's Theorem）"}
::: {.bi}
Suppose $(X,\mathcal{S},\mu)$ and $(Y,\mathcal{T},\nu)$ are σ-finite measure spaces. Suppose $f:X\times Y\to[-\infty,\infty]$ is $\mathcal{S}\otimes\mathcal{T}$-measurable and $\int_{X\times Y}|f|\,d(\mu\times\nu)<\infty$. Then
$$\int_Y|f(x,y)|\,d\nu(y)<\infty\ \text{for almost every}\ x\in X,$$
and
$$\int_X|f(x,y)|\,d\mu(x)<\infty\ \text{for almost every}\ y\in Y.$$
Furthermore, (a) $x\mapsto\int_Y f(x,y)\,d\nu(y)$ is an $\mathcal{S}$-measurable function on $X$, (b) $y\mapsto\int_X f(x,y)\,d\mu(x)$ is a $\mathcal{T}$-measurable function on $Y$, and
$$\int_{X\times Y}f\,d(\mu\times\nu)=\int_X\int_Y f(x,y)\,d\nu(y)\,d\mu(x)=\int_Y\int_X f(x,y)\,d\mu(x)\,d\nu(y).\tag{5.32}$$
=== 
设 $(X,\mathcal{S},\mu)$ 与 $(Y,\mathcal{T},\nu)$ 是 σ-有限测度空间。设 $f:X\times Y\to[-\infty,\infty]$ 是 $\mathcal{S}\otimes\mathcal{T}$-可测函数，且 $\int_{X\times Y}|f|\,d(\mu\times\nu)<\infty$。则内层绝对值积分对几乎每个 $x$、几乎每个 $y$ 有限；进一步（a）（b）成立，且上式成立。
:::

:::



::: {.callout .proof head="证明（5.32 / Proof）"}
::: {.bi}
**Step 1: apply Tonelli to $|f|$ to get two "almost everywhere finite" conclusions.** Tonelli's Theorem (5.28) applied to the nonnegative function $|f|$ shows that $x\mapsto\int_Y|f(x,y)|\,d\nu(y)$ is $\mathcal{S}$-measurable on $X$; hence $\{x\in X:\int_Y|f(x,y)|\,d\nu(y)=\infty\}\in\mathcal{S}$. Tonelli applied to $|f|$ also gives $\int_X\int_Y|f(x,y)|\,d\nu(y)\,d\mu(x)<\infty$, because that iterated integral equals $\int_{X\times Y}|f|\,d(\mu\times\nu)<\infty$. The inequality implies $\mu\big(\{x\in X:\int_Y|f(x,y)|\,d\nu(y)=\infty\}\big)=0$ (reason: if a nonnegative measurable $g$ satisfies $\int g\,d\mu<\infty$ then $\mu(\{g=\infty\})=0$, since $\{g=\infty\}\subseteq\{g>n\}$ for all $n$ and $\mu(\{g>n\})\le\frac1n\int g\,d\mu\to0$). So the inner integral is finite for almost every $x$; the $y$ direction is the same.
**Step 2: split into positive and negative parts.** Recall that $f^+$ and $f^-$ are nonnegative $\mathcal{S}\otimes\mathcal{T}$-measurable functions with $|f|=f^++f^-$ and $f=f^+-f^-$ (3.17). Applying Tonelli to $f^+$ and $f^-$ shows that
$$x\mapsto\int_Y f^+(x,y)\,d\nu(y)\qquad\text{and}\qquad x\mapsto\int_Y f^-(x,y)\,d\nu(y)\tag{5.33}$$
are $\mathcal{S}$-measurable functions from $X$ to $[0,\infty]$. Since $f^+\le|f|$ and $f^-\le|f|$, the sets where these two integrals equal $\infty$ both have $\mu$-measure $0$; hence their intersection — the set of $x$ for which $\int_Y f(x,y)\,d\nu(y)$ is not defined (an $\infty-\infty$ situation) — also has $\mu$-measure $0$.
**Step 3: build a measurable version.** Subtracting the second function from the first, we see that the function which is defined to be $\int_Y f\,d\nu$ where both integrals are finite and is defined to be $0$ on the remaining $\mu$-null set is an $\mathcal{S}$-measurable function on $X$. That is (a).
**Step 4: the triple identity.** Compute
$$
\begin{aligned}
\int_{X\times Y}f\,d(\mu\times\nu)
&=\int_{X\times Y}f^+\,d(\mu\times\nu)-\int_{X\times Y}f^-\,d(\mu\times\nu)\\
&=\int_X\int_Y f^+(x,y)\,d\nu(y)\,d\mu(x)-\int_X\int_Y f^-(x,y)\,d\nu(y)\,d\mu(x)\\
&=\int_X\int_Y\big(f^+(x,y)-f^-(x,y)\big)\,d\nu(y)\,d\mu(x)
=\int_X\int_Y f(x,y)\,d\nu(y)\,d\mu(x),
\end{aligned}
$$
where the first line is the definition of the integral of a function that is not nonnegative (3.17) — note that neither term on the right is $\infty$, because $\int_{X\times Y}|f|\,d(\mu\times\nu)<\infty$ — the second line applies Tonelli to $f^+$ and $f^-$, the third line uses **linearity** (subtracting pointwise before integrating is legitimate because the inner integrals are finite for a.e. $x$, and on the null remainder the values do not affect the integral), and the fourth is $f=f^+-f^-$.
This proves every part of Fubini's Theorem that involves integrating first over $Y$; **the same procedure proves the parts that involve integrating first over $X$** (swap $X\leftrightarrow Y$, $\mu\leftrightarrow\nu$, subscripts $\leftrightarrow$ superscripts). $\blacksquare$
=== 
**第一步：把 Tonelli 用在 $|f|$ 上，得到两个"几乎处处有限"的结论。** Tonelli 定理（5.28）用于非负函数 $|f|$，得 $x\mapsto\int_Y|f(x,y)|\,d\nu(y)$ 是 $X$ 上的 $\mathcal{S}$-可测函数，于是那个"取值为 $\infty$"的集合属于 $\mathcal{S}$。Tonelli 用于 $|f|$ 还告诉我们 $\int_X\int_Y|f(x,y)|\,d\nu(y)\,d\mu(x)<\infty$，因为这个重积分等于 $\int_{X\times Y}|f|\,d(\mu\times\nu)<\infty$。上式推出该集合的 $\mu$-测度为 $0$（理由：若非负可测函数 $g$ 满足 $\int g\,d\mu<\infty$，则 $\mu(\{g=\infty\})=0$——因为 $\{g=\infty\}\subseteq\{g>n\}$ 对一切 $n$，而 $\mu(\{g>n\})\le\frac1n\int g\,d\mu\to0$）。于是"内层绝对值积分对几乎每个 $x$ 有限"成立。$y$ 方向同理。
:::


**第二步：拆成正部与负部。** 回忆 $f^+$ 与 $f^-$ 是非负 $\mathcal{S}\otimes\mathcal{T}$-可测函数，满足 $|f|=f^++f^-$、$f=f^+-f^-$（原文 3.17）。把 Tonelli 定理分别用于 $f^+$ 与 $f^-$，得 $x\mapsto\int_Y f^+(x,y)\,d\nu(y)$ 与 $x\mapsto\int_Y f^-(x,y)\,d\nu(y)$ 都是 $X\to[0,\infty]$ 的 $\mathcal{S}$-可测函数。因为 $f^+\le|f|$、$f^-\le|f|$，两个"取值为 $\infty$"的集合的 $\mu$-测度都是 $0$。因此**这两个集合的交**——也就是"$\int_Y f(x,y)\,d\nu(y)$ 无定义（出现 $\infty-\infty$）"的 $x$ 集——的 $\mu$-测度也是 $0$。

**第三步：构造可测版本。** 把 $(5.33)$ 中第二个函数从第一个函数中减去：对使两个积分都有限（即"$\infty-\infty$"不出现）的 $x$ 定义其值为 $\int_Y f\,d\nu$；对剩下的 $x$（$\mu$-零测集，如第二步所证）定义其值为 $0$。这样得到的函数是两个 $[0,\infty]$ 值 $\mathcal{S}$-可测函数之差、且 a.e. 有限，故是 $X$ 上的 $\mathcal{S}$-可测函数。这就是 (a)。

**第四步：三重等式。** 按上面的四行计算：第一行是"非非负函数积分"的定义（3.17），注意右端两项都**不等于** $\infty$，因为 $\int_{X\times Y}|f|\,d(\mu\times\nu)<\infty$；第二行是把 Tonelli 定理用于 $f^+$ 与 $f^-$；第三行是**线性**：需要说明为什么可以逐点相减再积分——理由：内层积分 $\int_Y f^\pm(x,\cdot)\,d\nu$ 对 a.e. $x$ 都有限（第一步、第二步），而在这些 $x$ 上 $\int_Y(f^+-f^-)\,d\nu=\int_Y f^+\,d\nu-\int_Y f^-\,d\nu$（积分的线性对"两个有限项之差"成立）；剩下的零测集上不影响积分。外层同理，因为两个外层积分都有限。**这一步就是原文所谓"记账细节"的实质：把"两个积分之差的积分"写成"差的积分"，需要两个积分都有限，而这由 $\int|f|<\infty$ 保证。** 第四行是 $f=f^+-f^-$。

至此证完了 Fubini 定理中"先对 $y$ 积分"的全部内容。**"先对 $x$ 积分"的部分用同样的程序**（交换 $X\leftrightarrow Y$、$\mu\leftrightarrow\nu$、上标 $\leftrightarrow$ 下标）即可。$\blacksquare$
:::



::: {.callout .tip head="Fubini 的证明地图：Tonelli 用三次 / The map: Tonelli used three times"}
::: {.bi}

:::

| Applied to | What it yields |
|---|---|
| $\lvert f\rvert$ | (i) $x\mapsto\int_Y\lvert f\rvert d\nu$ is measurable; (ii) $\int_X\int_Y\lvert f\rvert<\infty$; (iii) finiteness a.e. |
| $f^+$ | $\int_Y f^+d\nu$ is an $\mathcal{S}$-measurable $[0,\infty]$-valued function |
| $f^-$ | $\int_Y f^-d\nu$ is an $\mathcal{S}$-measurable $[0,\infty]$-valued function |
Only two tasks remain: **prove that $\infty-\infty$ happens only on a null set** (Step 2), and **prove that subtraction can be moved from the inner to the outer integral** (Step 4, which needs finiteness). **So Fubini is not hard, but its hypothesis "$\int|f|<\infty$" must really be verified** — that is the lesson of the counterexample 5B.1.

::: {.bi}

=== 

:::

| 用在谁身上 | 得到什么 |
|---|---|
| $\lvert f\rvert$ | (i) $x\mapsto\int_Y\lvert f\rvert d\nu$ 可测；(ii) $\int_X\int_Y\lvert f\rvert<\infty$；(iii) a.e. 有限 |
| $f^+$ | $\int_Y f^+d\nu$ 是 $\mathcal{S}$-可测的 $[0,\infty]$ 值函数 |
| $f^-$ | $\int_Y f^-d\nu$ 是 $\mathcal{S}$-可测的 $[0,\infty]$ 值函数 |
剩下的工作只有两件：**证明 $\infty-\infty$ 只发生在零测集上**（第二步），**证明减法可以从内层提到外层**（第四行，需要有限性）。**所以 Fubini 不难，但它的前提"$\int|f|<\infty$"必须真的验证**——这正是 5B.1 反例的教训。
:::



::: {.callout .warning head="Fubini 的三个常见误用 / Three common misuses of Fubini"}
::: {.bi}
1. **Using Fubini after checking only that "both iterated integrals exist".** The $f$ of 5B.1 has both iterated integrals ($\pm\pi/4$) yet is not absolutely integrable, so Fubini does not apply. **You must verify $\int|f|<\infty$.**
2. **Reading "finite a.e." as "finite everywhere".** The conclusion is only that $\int_Y|f(x,\cdot)|\,d\nu<\infty$ for a.e. $x$; at individual $x$ the inner integral may be $\infty$, in which case "$\int_Y f\,d\nu$" is undefined. Setting the value to $0$ by convention keeps it measurable and integrable, but **do not claim "the inner integral exists for every $x$"**.
3. **Forgetting σ-finiteness.** The counting-measure counterexample 5.30 is equally fatal for Fubini (although the $f=\chi_D$ there is not absolutely integrable, so misuse 1 blocks it first; replacing $D$ by a diagonal segment of finite measure still produces failures caused by the missing σ-finiteness).
=== 
1. **只验证"两个重积分都存在"就用 Fubini。** 5B.1 的 $f$ 两个重积分都存在（$\pm\pi/4$）但不是绝对可积的，Fubini 不适用。**必须验证 $\int|f|<\infty$。**
2. **把"a.e. 有限"当成"处处有限"。** 结论只说 $\int_Y|f(x,\cdot)|\,d\nu<\infty$ 对 a.e. $x$；个别 $x$ 上内层积分可以是 $\infty$，此时"$\int_Y f\,d\nu$"无定义。按约定补 $0$ 之后仍可测、仍可积，但**不要声称"对每个 $x$ 内层积分都存在"**。
3. **忘记 σ-有限。** 5.30 的计数测度反例对 Fubini 同样致命（虽然那里的 $f=\chi_D$ 不绝对可积，所以先被第 1 条挡住；但若把 $D$ 换成有限测度的对角线段，仍能构造出 σ-有限性缺失导致的失败）。
:::

:::



::: {.callout .tip head="标准使用流程（工程上最常用）/ The standard workflow"}
::: {.bi}
To compute $\int_{X\times Y}f\,d(\mu\times\nu)$:
1. **First compute $I:=\int_X\int_Y|f|\,d\nu\,d\mu$** using **Tonelli** (nonnegative, always legal). If $I<\infty$, continue; if $I=\infty$, **stop** — Fubini does not apply and another idea is needed (change of measure, splitting, or a special argument for conditional convergence).
2. By Fubini, $\int f=\int_X\int_Y f\,d\nu\,d\mu=\int_Y\int_X f\,d\mu\,d\nu$; **pick the order that is easier to compute**.
3. If the inner integral diverges at individual $x$, set the value to $0$ by convention (this does not affect the result).
**This two-step method — Tonelli on $|f|$ first, then Fubini to switch — is exactly the standard practice described in the source's margin note.**
=== 
要计算 $\int_{X\times Y}f\,d(\mu\times\nu)$：1. **先算 $I:=\int_X\int_Y|f|\,d\nu\,d\mu$**，用 **Tonelli**（非负，永远合法）。若 $I<\infty$，继续；若 $I=\infty$，**停**——Fubini 不适用，需要另想办法（换测度、拆分、或用条件收敛的特殊论证）。2. 由 Fubini，$\int f=\int_X\int_Y f\,d\nu\,d\mu=\int_Y\int_X f\,d\mu\,d\nu$，**选好算的那个顺序**。3. 内层积分若对个别 $x$ 发散，按约定补 $0$（不影响结果）。**这个"先 Tonelli 验 $|f|$、再 Fubini 换序"的两步法，就是原文旁注里说的标准做法。**
:::

:::


## 5B-5 图形下的区域：面积等于积分 / Area under the graph

::: {.bi}
This subsection makes the Riemannian intuition "integral = area under the curve" rigorous on an arbitrary σ-finite measure space. It is one of the most beautiful results in the book: **the same number computed in three ways** (product measure, Riemann-style vertical slicing, Lebesgue-style horizontal slicing).
=== 
这一小节把"积分 = 曲线下面积"这个 Riemann 直觉在一般 σ-有限测度空间上严格化。它是全书最优美的结果之一：**同一个数用三种方式算出来**（乘积测度、Riemann 式竖切、Lebesgue 式横切）。
:::



::: {.callout .definition head="定义 5.34（图形下的区域 / region under the graph）"}
::: {.bi}
Suppose $X$ is a set and $f:X\to[0,\infty]$ is a function. Then the **region under the graph** of $f$, denoted $U_f$, is defined by
$$U_f=\{(x,t)\in X\times(0,\infty):0<t<f(x)\}.$$
=== 
设 $X$ 是集合，$f:X\to[0,\infty]$ 是函数。则 $f$ 的**图形下区域** $U_f$ 由上式定义。
:::

:::


::: {.bi}
The figure in the source explains why we call $U_f$ the region under the graph of $f$ **even when $X$ is not a subset of $\mathbb{R}$**: take $X=\mathbb{R}$, draw the $t$ axis vertically, and $U_f$ is the "carpet" between the curve $t=f(x)$ and $t=0$. Likewise the informal term **area** in the next paragraph should remind you of the area in that figure, even though what is really being measured is the measure of $U_f$ in a product space.
=== 
原文配图说明为什么叫"图形下区域"：取 $X=\mathbb{R}$，把 $t$ 轴竖直画出，$U_f$ 就是曲线 $t=f(x)$ 与 $t=0$ 之间那块"地毯"。原文强调：**即使 $X$ 不是 $\mathbb{R}$ 的子集，这个叫法仍然合适**——因为定义只用到了"$X$ 与 $(0,\infty)$ 的乘积"以及"$t<f(x)$"这个逐点比较，与 $X$ 的几何无关。同理，下文出现的不严格术语"面积"（area）也只是"$U_f$ 在乘积空间中的测度"的口语说法。
:::

::: {.bi}
The first equality in the result below can be thought of as recovering Riemann's conception of the integral as the area under the graph (though now in a far more general context with arbitrary σ-finite measures). The second equality reinforces Lebesgue's conception of computing the area under a curve by integrating in the direction perpendicular to Riemann's.
=== 
下面结果的第一个等式可以看成重新得到了 Riemann 对积分的理解——图形下的面积（尽管现在是在任意 σ-有限测度的、远为一般的语境里）。第二个等式则是强化了 Lebesgue 的想法：沿与 Riemann 垂直的方向积分来计算曲线下面积。
:::



::: {.callout .theorem head="定理 5.35（图形下面积等于积分 / area under the graph equals the integral）"}
::: {.bi}
Suppose $(X,\mathcal{S},\mu)$ is a σ-finite measure space and $f:X\to[0,\infty]$ is $\mathcal{S}$-measurable. Let $\mathcal{B}$ denote the σ-algebra of Borel subsets of $(0,\infty)$ and let $\lambda$ denote Lebesgue measure on $\big((0,\infty),\mathcal{B}\big)$. Then $U_f\in\mathcal{S}\otimes\mathcal{B}$ and
$$(\mu\times\lambda)(U_f)=\int_X f\,d\mu=\int_{(0,\infty)}\mu\big(\{x\in X:t<f(x)\}\big)\,d\lambda(t).\tag{5.35}$$
=== 
设 $(X,\mathcal{S},\mu)$ 是 σ-有限测度空间，$f:X\to[0,\infty]$ 是 $\mathcal{S}$-可测函数。设 $\mathcal{B}$ 表示 $(0,\infty)$ 的 Borel 子集构成的 σ-代数，$\lambda$ 表示 $\big((0,\infty),\mathcal{B}\big)$ 上的 Lebesgue 测度。则 $U_f\in\mathcal{S}\otimes\mathcal{B}$，且上式成立。
:::

:::



::: {.callout .proof head="证明（5.35 / Proof）"}
::: {.bi}
**Step 1: $U_f$ is measurable.** For $k\in\mathbb{Z}^+$ let
$$E_k=\bigcup_{m=0}^{k^2-1}\Big(f^{-1}\Big(\Big[\frac{m}{k},\frac{m+1}{k}\Big)\Big)\times\Big(0,\frac{m}{k}\Big)\Big),\qquad F_k=f^{-1}\big([k,\infty]\big)\times(0,k).$$
Then $E_k$ is a finite union ($k^2$ terms) of $\mathcal{S}\otimes\mathcal{B}$-measurable rectangles, and $F_k$ is a single $\mathcal{S}\otimes\mathcal{B}$-measurable rectangle (because $f$ measurable $\Rightarrow$ $f^{-1}([k,\infty])\in\mathcal{S}$, and $(0,k)\in\mathcal{B}$). We claim $U_f=\bigcup_{k=1}^{\infty}(E_k\cup F_k)$.
($\subseteq$) Let $(x,t)\in U_f$, i.e. $0<t<f(x)$. Case one: $f(x)<\infty$. Take an integer $k$ with $k>f(x)$ **and** $k>\frac{1}{f(x)-t}$ (the second condition is legitimate since $f(x)-t>0$). Let $m=m(k)$ be the integer with $f(x)\in\big[\frac mk,\frac{m+1}{k}\big)$; then $m\le kf(x)<k^2$, so $m\in\{0,\dots,k^2-1\}$, and $\frac mk>f(x)-\frac1k>f(x)-\big(f(x)-t\big)=t$, where the second inequality uses $k>\frac{1}{f(x)-t}$. Hence $t<\frac mk$ and $f(x)\in[\frac mk,\frac{m+1}{k})$, i.e. $(x,t)\in f^{-1}\big([\frac mk,\frac{m+1}{k})\big)\times\big(0,\frac mk\big)\subseteq E_k$. (Key point: **$k$ must be large enough that $t$ falls below $\frac mk$**, which uses $\frac{m(k)}{k}\to f(x)$ from the left; $k>f(x)$ alone is not enough.)
Case two: $f(x)=\infty$. Take an integer $k>t$; then $f(x)=\infty\ge k$ and $t<k$, so $(x,t)\in f^{-1}([k,\infty])\times(0,k)=F_k$.
($\supseteq$) A point $(x,t)\in E_k$ satisfies $f(x)\in[\frac mk,\frac{m+1}{k})$ and $t<\frac mk\le f(x)$, hence $0<t<f(x)$, i.e. it lies in $U_f$; a point of $F_k$ satisfies $f(x)\ge k>t$, so it also lies in $U_f$.
Therefore $U_f$ is a countable union of sets in $\mathcal{S}\otimes\mathcal{B}$, so $U_f\in\mathcal{S}\otimes\mathcal{B}$.
**Step 2: the first equality.** By the definition of the product measure (5.25) and of $U_f$,
$$
\begin{aligned}
(\mu\times\lambda)(U_f)
&=\int_X\int_{(0,\infty)}\chi_{U_f}(x,t)\,d\lambda(t)\,d\mu(x)
=\int_X f(x)\,d\mu(x),
\end{aligned}
$$
because for fixed $x$, $(U_f)_x=\{t\in(0,\infty):0<t<f(x)\}=(0,f(x))$, whose Lebesgue measure is $f(x)$ (with $\lambda((0,\infty))=\infty$). **This completes the first equality.** Note how to read that line: the cross section of $U_f$ at $x$ is the interval $(0,f(x))$, so "vertical slicing" yields $f(x)$ — **this is precisely Riemann's "area = sum of the heights of vertical strips"**.
**Step 3: the second equality (Tonelli).** Tonelli's Theorem (5.28) says the double integral may be reordered:
$$
\begin{aligned}
(\mu\times\lambda)(U_f)
&=\int_{(0,\infty)}\int_X\chi_{U_f}(x,t)\,d\mu(x)\,d\lambda(t)
=\int_{(0,\infty)}\mu\big(\{x\in X:t<f(x)\}\big)\,d\lambda(t),
\end{aligned}
$$
because for fixed $t$, $(U_f)^t=\{x\in X:(x,t)\in U_f\}=\{x\in X:t<f(x)\}$. **This completes the second equality.** $\blacksquare$
<!-- 原文第一段对 $U_f=\bigcup_k(E_k\cup F_k)$ 的包含关系只写了结论，此处的 $\subseteq$ 方向按构造补足了取 $k$ 的理由；原文抽取中 $E_k$ 的求和上限显示为 $k^2-1$，与"$f(x)<k$ 时 $m<k^2$"一致 -->
=== 
**第一步：$U_f$ 可测。** 对 $k\in\mathbb{Z}^+$ 按上面两式定义 $E_k$、$F_k$。则 $E_k$ 是**有限个** $\mathcal{S}\otimes\mathcal{B}$-可测矩形之并（共 $k^2$ 个），$F_k$ 是一个 $\mathcal{S}\otimes\mathcal{B}$-可测矩形（因为 $f$ 可测 $\Rightarrow$ $f^{-1}([k,\infty])\in\mathcal{S}$，而 $(0,k)\in\mathcal{B}$）。断言 $U_f=\bigcup_{k=1}^{\infty}(E_k\cup F_k)$。
*（$\subseteq$）* 设 $(x,t)\in U_f$，即 $0<t<f(x)$。情形一：$f(x)<\infty$。取整数 $k$ 使 $k>f(x)$**且** $k>\frac{1}{f(x)-t}$（第二个条件合法，因为 $f(x)-t>0$）。令 $m=m(k)$ 为使 $f(x)\in\big[\frac mk,\frac{m+1}{k}\big)$ 的整数，则 $m\le kf(x)<k^2$，故 $m\in\{0,1,\dots,k^2-1\}$，且 $\frac mk>f(x)-\frac1k>t$。于是 $t<\frac mk$ 且 $f(x)\in\big[\frac mk,\frac{m+1}{k}\big)$，即 $(x,t)\in E_k$。（关键点：**$k$ 必须大到让 $t$ 落进 $\frac mk$ 以下**，这靠 $\frac{m(k)}{k}\to f(x)$ 且从左侧逼近这一事实；只要求 $k>f(x)$ 是不够的。）情形二：$f(x)=\infty$。取整数 $k>t$。则 $f(x)=\infty\ge k$ 且 $t<k$，故 $(x,t)\in F_k$。
*（$\supseteq$）* $E_k$ 中的点 $(x,t)$ 满足 $f(x)\in[\frac mk,\frac{m+1}{k})$ 且 $t<\frac mk\le f(x)$，故 $0<t<f(x)$，即属于 $U_f$；$F_k$ 中的点满足 $f(x)\ge k>t$，也属于 $U_f$。因此 $U_f$ 是可数个 $\mathcal{S}\otimes\mathcal{B}$ 中集合之并，故 $U_f\in\mathcal{S}\otimes\mathcal{B}$。
:::


**第二步：第一个等号。** 由乘积测度的定义（5.25）与 $U_f$ 的定义，按上面的两行计算：因为对固定的 $x$，$(U_f)_x=\{t\in(0,\infty):0<t<f(x)\}=(0,f(x))$，其 Lebesgue 测度是 $f(x)$（约定 $\lambda((0,\infty))=\infty$）。**这完成了定理结论中第一个等号。** 注意这一行读法：$U_f$ 在 $x$ 处的截口是区间 $(0,f(x))$，所以"竖切"给出 $f(x)$——**这正是 Riemann 的"面积 = 竖条高度之和"**。

**第三步：第二个等号（Tonelli 换序）。** Tonelli 定理（5.28）说明那个二重积分可以换序，于是按上面的两行计算：因为对固定的 $t$，$(U_f)^t=\{x\in X:(x,t)\in U_f\}=\{x\in X:t<f(x)\}$。**这完成了第二个等号。** $\blacksquare$
<!-- 原文第一段对 $U_f=\bigcup_k(E_k\cup F_k)$ 的包含关系只写了结论，此处的 $\subseteq$ 方向按构造补足了取 $k$ 的理由；原文抽取中 $E_k$ 的求和上限显示为 $k^2-1$，与"$f(x)<k$ 时 $m<k^2$"一致 -->
:::



::: {.callout .tip head="三行公式读三遍 / Read the three-term formula three times"}
::: {.bi}
$$\underbrace{(\mu\times\lambda)(U_f)}_{\text{product measure}}\quad=\quad\underbrace{\int_X f\,d\mu}_{\text{Riemann: vertical strips}}\quad=\quad\underbrace{\int_0^\infty\mu(\{f>t\})\,dt}_{\text{Lebesgue: horizontal strips}}$$
:::

- **Left**: treat the region under the curve as a set in a product space and measure it.
- **Middle**: Riemann's view — slice by $x$, each vertical line has length $f(x)$, add them up.
- **Right**: Lebesgue's view — slice by height $t$; $\{f>t\}$ is "the part above height $t$" and its measure is "the width of the $t$-layer". **This is the direction perpendicular to Riemann's** (in the source's words: computing the area under a curve by integrating in the direction perpendicular to Riemann's).
The right-hand formula is called the **layer cake representation** in probability: $\mathbb{E}[X]=\int_0^\infty P(X>t)\,dt$. See [701 期望就是积分](701-期望就是积分.html).

::: {.bi}

=== 
读法：**左边**把"曲线下区域"当成乘积空间中的一个集合，量它的测度。**中间**是 Riemann 的看法——按 $x$ 切片，每条竖线长度是 $f(x)$，加起来。**右边**是 Lebesgue 的看法——按高度 $t$ 切片，$\{f>t\}$ 是"高度超过 $t$ 的那部分"，其测度是"$t$ 层的宽度"。**这是与 Riemann 垂直的方向**（原文：computing the area under a curve by integrating in the direction perpendicular to Riemann's）。右边这个公式在概率里叫**层饼表示（layer cake representation）**：$\mathbb{E}[X]=\int_0^\infty P(X>t)\,dt$。见 [701 期望就是积分](701-期望就是积分.html)。
:::

:::



::: {.callout .example head="例（三个数相等，手算验证）/ Three equal numbers, checked by hand"}
::: {.bi}
**(a)** $X=[0,1]$, $\mu=\lambda$, $f(x)=x$. Then $\int_0^1x\,dx=\frac12$, while $\int_0^\infty\lambda(\{x\in[0,1]:t<x\})\,dt=\int_0^1(1-t)\,dt=\frac12$. And $U_f=\{(x,t):0<t<x\}$ is a triangle with $(\lambda\times\lambda)(U_f)=\frac12$: all three agree.
**(b)** $X=[0,1]$, $f=\chi_{[0,1/2]}$. Then $\int f\,d\lambda=\frac12$; and $\{x:f(x)>t\}$ equals $[0,\frac12]$ for $t\in[0,1)$ with measure $\frac12$, and is empty for $t\ge1$, so $\int_0^\infty\mu(\{f>t\})\,dt=\int_0^1\frac12\,dt=\frac12$. And $U_f=[0,\frac12]\times(0,1)$ with $(\lambda\times\lambda)(U_f)=\frac12$: agree.
**(c)** $f\equiv c$ (constant, $c>0$): $\int f\,d\mu=c\,\mu(X)$ and the right side is $\int_0^c\mu(X)\,dt=c\,\mu(X)$: agree — **this is the most basic "rectangle area = base $\times$ height"**.
=== 
**（a）** $X=[0,1]$，$\mu=\lambda$，$f(x)=x$。则 $\int_0^1x\,dx=\frac12$；而 $\int_0^\infty\lambda(\{x\in[0,1]:t<x\})\,dt=\int_0^1(1-t)\,dt=\frac12$。$U_f=\{(x,t):0<t<x\}$ 是三角形，$(\lambda\times\lambda)(U_f)=\frac12$。三者一致。**（b）** $X=[0,1]$，$f=\chi_{[0,1/2]}$（指示函数，取值 $0$ 或 $1$）。则 $\int f\,d\lambda=\frac12$；而 $\{x:f(x)>t\}$ 当 $t\in[0,1)$ 时等于 $[0,\frac12]$，测度 $\frac12$，当 $t\ge1$ 时为空集，故 $\int_0^\infty\mu(\{f>t\})\,dt=\int_0^1\frac12\,dt=\frac12$。$U_f=[0,\frac12]\times(0,1)$，$(\lambda\times\lambda)(U_f)=\frac12\cdot1=\frac12$。一致。**（c）** $f\equiv c$（常数，$c>0$）：$\int f\,d\mu=c\,\mu(X)$，右边 $\int_0^c\mu(X)\,dt=c\,\mu(X)$。一致——**这是最基本的"矩形面积 = 底 × 高"**。
:::

:::



::: {.callout .warning head="与 Markov 不等式的比较（原文的收尾评注）/ Comparison with Markov's inequality"}
::: {.bi}
Markov's inequality (4.1) says: if $f$ and $\mu$ are as in 5.35, then for all $t>0$,
$$\mu\big(\{x\in X:f(x)>t\}\big)\le\frac{\int_X f\,d\mu}{t}.$$
Whereas 5.35 gives an equality that is stronger (when $\int_X f\,d\mu<\infty$):
$$\int_X f\,d\mu=\int_{(0,\infty)}\mu(\{f>t\})\,dt .$$
Why "stronger"? Because substituting Markov into the right side only yields $\int_0^\infty\frac{\int f\,d\mu}{t}\,dt=\Big(\int f\,d\mu\Big)\int_0^\infty\frac{dt}{t}=\infty$, and the source points out that $\int_{(0,\infty)}\frac1t\,d\lambda(t)=\infty$ — **substituting Markov's bound pointwise collapses it ($\infty\le\infty$), whereas 5.35 gives the exact value.** So 5.35 is not a corollary of Markov; Markov is a crude by-product of it (from $\mu(\{f>t\})\le\frac1t\int f$ and the fact that $\{f>t\}$ decreases in $t$).
**Remember the hierarchy: Markov gives an upper bound (a tail bound), 5.35 gives an equality (the exact layer cake).** Energy-conservation checks in graphics use the equality, not the inequality.
=== 
Markov 不等式（原文 4.1）说：若 $f$ 与 $\mu$ 如 5.35 所述，则对一切 $t>0$ 有上式（上界形式）。而 5.35 给出的等式更强（当 $\int_X f\,d\mu<\infty$ 时）：$\int_X f\,d\mu=\int_{(0,\infty)}\mu(\{f>t\})\,dt$。为什么"更强"？因为把 Markov 不等式代入右边只能得到 $\int_0^\infty\frac{\int f\,d\mu}{t}\,dt=\Big(\int f\,d\mu\Big)\int_0^\infty\frac{dt}{t}=\infty$，而原文指出 $\int_{(0,\infty)}\frac1t\,d\lambda(t)=\infty$——**Markov 的界逐点代入后完全失效（给出 $\infty\le\infty$），而 5.35 给出精确值。** 所以 5.35 不是 Markov 的推论，反而 Markov 是它的一个粗糙副产品（由 $\mu(\{f>t\})\le\frac1t\int f$ 与"$\{f>t\}$ 关于 $t$ 递减"可得）。**记住这个层次：Markov 给上界（tail bound），5.35 给等式（exact layer cake）。** 图形学里的"能量守恒检查"用的是等式，不是不等式。
:::

:::


## 5B-6 应用：换序把不可算的积分变成可算的 / Applications: switching orders turns impossible integrals into possible ones

::: {.bi}
The value of Tonelli/Fubini is not only a licence for legality; it is often the **only** way to actually evaluate an integral. The three computations below use nothing but 5.28/5.32, and all three are standard techniques worth recording separately.
=== 
Tonelli/Fubini 的价值不只是"合法性背书"，它经常是**唯一**能把积分算出来的手段。下面三个算例都只用到 5.28/5.32，且都是标准技巧，值得各记一遍。
:::



::: {.callout .example head="算例 1（Gauss 积分：先换序，再用极坐标）/ The Gaussian integral: reorder, then use polar coordinates"}
::: {.bi}
Let $I=\int_0^{\infty}e^{-x^2}\,dx$ (an integral that no one-dimensional antiderivative produces). Consider $J=\int_{[0,\infty)^2}e^{-(x^2+y^2)}\,d(\lambda\times\lambda)$. The integrand is nonnegative and continuous, and $\lambda$ on $[0,\infty)$ is σ-finite, so **Tonelli permits any reordering**:
$$J=\int_0^{\infty}\!\!\int_0^{\infty}e^{-x^2}e^{-y^2}\,dy\,dx=\Big(\int_0^\infty e^{-x^2}dx\Big)\Big(\int_0^\infty e^{-y^2}dy\Big)=I^2 .$$
On the other hand, in polar coordinates ($x=r\cos\theta$, $y=r\sin\theta$, first quadrant so $\theta\in[0,\pi/2]$, Jacobian $r$),
$$J=\int_0^{\pi/2}\!\!\int_0^{\infty}e^{-r^2}r\,dr\,d\theta=\frac{\pi}{2}\cdot\Big[-\frac12e^{-r^2}\Big]_0^\infty=\frac{\pi}{4}.$$
Hence $I^2=\frac{\pi}{4}$, i.e. $\int_0^{\infty}e^{-x^2}dx=\frac{\sqrt{\pi}}{2}$ and $\int_{-\infty}^{\infty}e^{-x^2}dx=\sqrt{\pi}$. $\square$
**Key point**: reordering equates "the product of two one-dimensional integrals" with "a two-dimensional integral", and the legality of that step is **supplied entirely by Tonelli** (nonnegativity means no prior integrability is needed). This is the origin of the normalizing constant of the normal distribution, and the basis for the Gaussian's self-duality under the Fourier transform.
=== 
令 $I=\int_0^{\infty}e^{-x^2}\,dx$（这个积分用一维原函数算不出来）。考虑 $J=\int_{[0,\infty)^2}e^{-(x^2+y^2)}\,d(\lambda\times\lambda)$。被积函数非负、连续，$\lambda$ 在 $[0,\infty)$ 上 σ-有限，故 **Tonelli 允许任意换序**，于是 $J=I^2$。另一方面用极坐标（$x=r\cos\theta$、$y=r\sin\theta$，第一象限即 $\theta\in[0,\pi/2]$，Jacobian 为 $r$）算得 $J=\frac{\pi}{4}$。故 $I^2=\frac{\pi}{4}$，即 $\int_0^{\infty}e^{-x^2}dx=\frac{\sqrt{\pi}}{2}$、$\int_{-\infty}^{\infty}e^{-x^2}dx=\sqrt{\pi}$。$\square$
**要点**：换序把"两个一维积分的乘积"与"二维积分"等同起来，这一步的合法性**完全由 Tonelli 提供**（非负性使它无需先验可积）。这是概率论里正态分布归一化常数的来源，也是 Gauss 函数在傅里叶变换下自对偶的基础。
:::

:::



::: {.callout .example head="算例 2（$\int_0^1\int_0^1x^y\,dx\,dy$：换序让内层可算）/ Reordering makes the inner integral computable"}
::: {.bi}
Compute $K=\int_0^1\int_0^1x^y\,dx\,dy$. If integrated as written, first in $y$: $\int_0^1x^y\,dy=\frac{x-1}{\ln x}$ for $x\in(0,1)$, and then in $x$ one faces $\int_0^1\frac{x-1}{\ln x}dx$ — an integral with no elementary antiderivative (its value is $\ln2$, but only via a special trick).
**Reorder**: $x^y\ge0$ is bounded on $[0,1]^2$ ($\le1$), $\lambda$ is σ-finite, so **Tonelli permits** $K=\int_0^1\!\!\int_0^1x^y\,dy\,dx$. In the other direction, first in $x$: $\int_0^1x^y\,dx=\Big[\frac{x^{y+1}}{y+1}\Big]_{0}^{1}=\frac{1}{y+1}$ for $y>-1$, hence $K=\int_0^1\frac{dy}{1+y}=\ln 2$. As a by-product, $\int_0^1\frac{x-1}{\ln x}dx=\ln2$. $\square$
**Key point**: the same double integral; one order yields "an integral with no elementary antiderivative", the other yields "$1/(1+y)$". **"Pick the order that is easy to compute" is the most everyday use of Tonelli.**
=== 
计算 $K=\int_0^1\int_0^1x^y\,dx\,dy$。若按写出的顺序先对 $y$ 积分：$\int_0^1x^y\,dy=\frac{x-1}{\ln x}$（$x\in(0,1)$），再对 $x$ 积分得到 $\int_0^1\frac{x-1}{\ln x}dx$——这个积分没有初等原函数（它的值是 $\ln2$，但要靠特殊技巧）。**换序**：$x^y\ge0$ 在 $[0,1]^2$ 上有界（$\le1$），$\lambda$ σ-有限，**Tonelli 允许**。换个方向：先对 $x$ 积分得 $\frac{1}{y+1}$（$y>-1$），故 $K=\int_0^1\frac{dy}{1+y}=\ln 2$。于是顺带证出了 $\int_0^1\frac{x-1}{\ln x}dx=\ln2$。$\square$
**要点**：同一个二重积分，一个顺序给出"无初等原函数的积分"，另一个顺序给出"$1/(1+y)$"。**"选一个好算的顺序"是 Tonelli 最日常的用法。**
:::

:::



::: {.callout .example head="算例 3（Fubini 用在变号函数上：先验绝对可积）/ Fubini on a sign-changing integrand"}
::: {.bi}
Compute $M=\int_{[0,1]^2}(x-y)\,d(\lambda\times\lambda)$. The integrand **changes sign**, so Tonelli cannot be used directly. Following the "standard workflow" of this note, first compute
$$\int_{[0,1]^2}|x-y|\,d(\lambda\times\lambda)=\int_0^1\!\!\int_0^1|x-y|\,dy\,dx .$$
Inner: $\int_0^1|x-y|dy=\int_0^x(x-y)dy+\int_x^1(y-x)dy=\frac{x^2}{2}+\frac{(1-x)^2}{2}$, hence $\int_0^1\Big(\frac{x^2}{2}+\frac{(1-x)^2}{2}\Big)dx=\frac16+\frac16=\frac13<\infty$. Absolute integrability holds, **Fubini applies**, and either order gives
$$\int_0^1\!\!\int_0^1(x-y)\,dy\,dx=\int_0^1\Big(x-\frac12\Big)dx=0 .$$
$\square$ **Key point**: when the sign changes, neither of the two steps — Tonelli on $|f|$, then Fubini — may be skipped; here the integral of $|f|$ happens to be $1/3$, matching "the average distance between two points of $[0,1]^2$".
=== 
计算 $M=\int_{[0,1]^2}(x-y)\,d(\lambda\times\lambda)$。被积函数**变号**，不能直接用 Tonelli。按本篇"标准使用流程"，先算 $\int_{[0,1]^2}|x-y|\,d(\lambda\times\lambda)$。内层：$\int_0^1|x-y|dy=\int_0^x(x-y)dy+\int_x^1(y-x)dy=\frac{x^2}{2}+\frac{(1-x)^2}{2}$，故 $\int_0^1\Big(\frac{x^2}{2}+\frac{(1-x)^2}{2}\Big)dx=\frac16+\frac16=\frac13<\infty$。绝对可积成立，**Fubini 可用**，任选顺序得 $\int_0^1\Big(x-\frac12\Big)dx=0$。$\square$
**要点**：变号时"先 Tonelli 验 $|f|$、再 Fubini 换序"这两步一步都不能省；本例 $|f|$ 的积分正好是 $1/3$，与"$[0,1]^2$ 上两点平均距离"一致。
:::

:::



::: {.callout .warning head="三个算例的共同模式 / The common pattern"}
::: {.bi}

:::

| Example | Which theorem | Why it is indispensable |
|---|---|---|
| Gauss | Tonelli | integrand nonnegative but **no one-dimensional antiderivative**; reordering creates a "separable" structure |
| $x^y$ | Tonelli | one order has no elementary inner antiderivative, the other has inner integral $1/(1+y)$ |
| $x-y$ | Tonelli first (verify $\lvert f\rvert$), then Fubini | sign-changing, absolute integrability must be proved first |
**In one sentence: Tonelli decides "may I switch", Fubini decides "is switching still correct when the sign changes".**

::: {.bi}

=== 

:::

| 算例 | 用哪个定理 | 为什么必须用它 |
|---|---|---|
| Gauss | Tonelli | 被积函数非负，但**一维不可积出**；换序制造出"可分"结构 |
| $x^y$ | Tonelli | 一个顺序的内层无初等原函数，另一个顺序的内层是 $1/(1+y)$ |
| $x-y$ | 先 Tonelli（验 $\lvert f\rvert$）后 Fubini | 变号，必须先证绝对可积 |
**一句话：Tonelli 管"能不能换"，Fubini 管"变号时换了还对不对"。**
:::


## 5B-7 本节习题（Exercises 5B）/ Exercises 5B

::: {.bi}
The source has 4 exercises on p.154. All are translated below, with the translator's solutions (the source gives none).
=== 
原文 p.154 共 4 题。全部译出，附译者解法（原文未给解答）。
:::



::: {.callout .question head="习题 5B.1 / Exercise 5B.1"}
::: {.bi}
(a) Let $\lambda$ denote Lebesgue measure on $[0,1]$. Show that the two iterated integrals of $\frac{x^2-y^2}{(x^2+y^2)^2}$ over $[0,1]^2$ equal $\frac{\pi}{4}$ (integrating in $y$ first) and $-\frac{\pi}{4}$ (integrating in $x$ first). (b) Explain why (a) violates neither Tonelli's Theorem nor Fubini's Theorem.
=== 
（a）设 $\lambda$ 是 $[0,1]$ 上的 Lebesgue 测度。证明该函数在 $[0,1]^2$ 上的两个重积分分别等于 $\frac{\pi}{4}$（先对 $y$）与 $-\frac{\pi}{4}$（先对 $x$）。（b）解释为什么（a）既不违反 Tonelli 定理，也不违反 Fubini 定理。
:::



::: {.callout .success head="解答 / Solution"}
::: {.bi}
(a) See the full derivation inside the example of 5B-2: $\int_0^1f\,dy=\frac{1}{1+x^2}$ and $\int_0^1f\,dx=-\frac{1}{1+y^2}$, and one more integration gives $\pm\frac{\pi}{4}$. (b) One hypothesis is missing from each: **Tonelli requires $f\ge0$**, while $f$ is negative when $y>x$; **Fubini requires $\int|f|<\infty$**, while the polar computation gives $\int_{(0,1]^2}|f|\,d(\lambda\times\lambda)=\int_0^{\pi/2}|\cos2\theta|\,d\theta\cdot\int_0^1\frac{dr}{r}=+\infty$. So neither theorem applies and their conclusions need not hold. **Note that "both iterated integrals exist" is far weaker than "absolutely integrable"** — that is the whole lesson.
=== 
（a）见本篇 5B-2 例内的完整推导：$\int_0^1f\,dy=\frac{1}{1+x^2}$、$\int_0^1f\,dx=-\frac{1}{1+y^2}$，再各积一次得 $\pm\frac{\pi}{4}$。（b）两个前提各缺一条：**Tonelli 要求 $f\ge0$**，而 $f$ 在 $y>x$ 时取负值；**Fubini 要求 $\int|f|<\infty$**，而极坐标计算给出 $\int_{(0,1]^2}|f|\,d(\lambda\times\lambda)=\int_0^{\pi/2}|\cos2\theta|\,d\theta\cdot\int_0^1\frac{dr}{r}=+\infty$。所以两个定理都不适用，它们的结论自然不必成立。**注意"两个重积分各自存在"远弱于"绝对可积"**——这是本题的全部教益。
:::

:::

:::



::: {.callout .question head="习题 5B.2 / Exercise 5B.2"}
::: {.bi}
(a) Give an example of a doubly indexed collection $\{x_{m,n}:m,n\in\mathbb{Z}^+\}$ of real numbers such that $\sum_{m=1}^{\infty}\sum_{n=1}^{\infty}x_{m,n}=0$ while $\sum_{n=1}^{\infty}\sum_{m=1}^{\infty}x_{m,n}=\infty$. (b) Explain why (a) violates neither Tonelli's Theorem nor Fubini's Theorem.
=== 
（a）给出实数双下标族 $\{x_{m,n}:m,n\in\mathbb{Z}^+\}$ 的例子，使 $\sum_{m=1}^{\infty}\sum_{n=1}^{\infty}x_{m,n}=0$ 而 $\sum_{n=1}^{\infty}\sum_{m=1}^{\infty}x_{m,n}=\infty$。（b）解释为什么（a）既不违反 Tonelli 定理，也不违反 Fubini 定理。
:::



::: {.callout .success head="解答 / Solution"}
::: {.bi}
(a) See the construction in the warning of 5B-3: $x_{m,m}=1$, $x_{m,2m}=x_{m,2m+1}=-\frac12$, everything else $0$. Row sums vanish identically (so $\sum_m\sum_n=0$), while column sums are $c_1=1$ and $c_n=\frac12$ for $n\ge2$, so $\sum_n\sum_m=+\infty$. (b) Tonelli requires all $x_{m,n}\ge0$ — here there are $-\frac12$; Fubini requires $\sum_{m,n}|x_{m,n}|<\infty$ — here $\sum_m\sum_n|x_{m,n}|=\sum_m2=+\infty$. Both fail. **Conclusion: nonnegativity (or absolute convergence) is not fussiness; it is the entire price of switching the order.**
=== 
（a）见本篇 5B-3 的 warning 里的构造：$x_{m,m}=1$，$x_{m,2m}=x_{m,2m+1}=-\frac12$，其余为 $0$。行和恒为 $0$（故 $\sum_m\sum_n=0$），列和为 $c_1=1$、$c_n=\frac12$（$n\ge2$），故 $\sum_n\sum_m=+\infty$。（b）Tonelli 要求所有 $x_{m,n}\ge0$——这里有 $-\frac12$；Fubini 要求 $\sum_{m,n}|x_{m,n}|<\infty$——这里 $\sum_m\sum_n|x_{m,n}|=\sum_m2=+\infty$。两条都不满足。**结论：非负（或绝对收敛）不是技术洁癖，而是"换序"这件事的全部代价。**
:::

:::

:::



::: {.callout .question head="习题 5B.3 / Exercise 5B.3"}
::: {.bi}
Suppose $(X,\mathcal{S})$ is a measurable space and $f:X\to[0,\infty]$ is a function. Let $\mathcal{B}$ denote the σ-algebra of Borel subsets of $(0,\infty)$. Prove that $U_f\in\mathcal{S}\otimes\mathcal{B}$ **if and only if** $f$ is $\mathcal{S}$-measurable.
=== 
设 $(X,\mathcal{S})$ 是可测空间，$f:X\to[0,\infty]$ 是函数。设 $\mathcal{B}$ 是 $(0,\infty)$ 的 Borel 子集构成的 σ-代数。证明：$U_f\in\mathcal{S}\otimes\mathcal{B}$ **当且仅当** $f$ 是 $\mathcal{S}$-可测函数。
:::



::: {.callout .success head="解答 / Solution"}
::: {.bi}
($\Leftarrow$) That is Step 1 of Theorem 5.35. ($\Rightarrow$) Suppose $U_f\in\mathcal{S}\otimes\mathcal{B}$. For every $t>0$, Theorem 5.6 (measurability of cross sections) gives $(U_f)^t=\{x\in X:(x,t)\in U_f\}=\{x\in X:t<f(x)\}\in\mathcal{S}$. Hence $\{f>t\}\in\mathcal{S}$ for all $t>0$; and for $a\in\mathbb{R}$, $\{f>a\}$ equals $\bigcup_n\{f>a+\frac1n\}$ when $a\ge0$ (choose $n$ with $a+\frac1n>0$) and equals $X$ when $a<0$, so $\{f>a\}\in\mathcal{S}$ for every $a$, i.e. $f$ is measurable. **Key point: this direction is a direct application of 5.6 — "the region under the graph is measurable" and "the function is measurable" are two faces of the same fact.**
=== 
（$\Leftarrow$）即定理 5.35 的第一步。（$\Rightarrow$）设 $U_f\in\mathcal{S}\otimes\mathcal{B}$。对每个 $t>0$，由定理 5.6（截口可测），$(U_f)^t=\{x\in X:(x,t)\in U_f\}=\{x\in X:t<f(x)\}\in\mathcal{S}$。于是对一切 $t>0$ 有 $\{f>t\}\in\mathcal{S}$。而对 $a\in\mathbb{R}$，$a\ge0$ 时 $\{f>a\}=\bigcup_{n}\{f>a+\frac1n\}$（取 $n$ 使 $a+\frac1n>0$），$a<0$ 时 $\{f>a\}=X$，故 $\{f>a\}\in\mathcal{S}$ 对一切 $a$，即 $f$ 可测。**要点：这一方向是 5.6 的直接应用——"图形下区域可测"与"函数可测"是同一件事的两面。**
:::

:::

:::



::: {.callout .question head="习题 5B.4 / Exercise 5B.4"}
::: {.bi}
Suppose $(X,\mathcal{S})$ is a measurable space and $f:X\to\mathbb{R}$ is a function. Let $\mathrm{graph}(f)\subseteq X\times\mathbb{R}$ denote the graph of $f$, i.e. $\mathrm{graph}(f)=\{(x,f(x)):x\in X\}$. Let $\mathcal{B}$ denote the σ-algebra of Borel subsets of $\mathbb{R}$. Prove that $\mathrm{graph}(f)\in\mathcal{S}\otimes\mathcal{B}$ **if and only if** $f$ is $\mathcal{S}$-measurable.
=== 
设 $(X,\mathcal{S})$ 是可测空间，$f:X\to\mathbb{R}$ 是函数。设 $\mathrm{graph}(f)\subseteq X\times\mathbb{R}$ 表示 $f$ 的图形（上式）。设 $\mathcal{B}$ 是 $\mathbb{R}$ 的 Borel 子集构成的 σ-代数。证明：$\mathrm{graph}(f)\in\mathcal{S}\otimes\mathcal{B}$ **当且仅当** $f$ 是 $\mathcal{S}$-可测函数。
:::



::: {.callout .success head="解答（含一处需要额外工具的说明）/ Solution, with one extra tool required"}
::: {.bi}
($\Leftarrow$) Suppose $f$ is measurable and define $\Phi:X\times\mathbb{R}\to\mathbb{R}$ by $\Phi(x,y)=f(x)-y$. Then $\Phi$ is $\mathcal{S}\otimes\mathcal{B}$-measurable (the product/composition argument of Exercise 5A.4: $(x,y)\mapsto(f(x),y)$ is measurable, then compose with continuous subtraction), so $\mathrm{graph}(f)=\Phi^{-1}(\{0\})\in\mathcal{S}\otimes\mathcal{B}$.
($\Rightarrow$) Suppose $\mathrm{graph}(f)\in\mathcal{S}\otimes\mathcal{B}$. For $t\in\mathbb{R}$ put $A_t=\mathrm{graph}(f)\cap\big(X\times(t,\infty)\big)\in\mathcal{S}\otimes\mathcal{B}$. Every vertical cross section $(A_t)_x$ is either the singleton $\{f(x)\}$ (when $f(x)>t$) or empty — **cross sections contain at most one point**. Hence $\{x\in X:f(x)>t\}=\{x:(A_t)_x\ne\varnothing\}=\pi_X(A_t)$, where $\pi_X$ is the projection to $X$. **This step uses "the projection of a Borel set with countable (here singleton) sections is Borel"** (the Lusin–Novikov theorem; equivalently "the projection of a Borel set with countable sections is Borel", see Kechris, *Classical Descriptive Set Theory*, 18.10). This vault has not built that tool, so the dependency is flagged here. The conclusion $\{f>t\}\in\mathcal{S}$ for all $t$ then gives measurability of $f$.
**Remark**: if one strengthens the hypothesis to "$X$ is countable" or "$\mathcal{S}$ separates points", the projection step can be verified elementarily (decide $A_t$ point by point). **In general ($\Rightarrow$) is not elementary** — which is why "graph measurable $\Leftrightarrow$ function measurable" sounds symmetric while the two directions differ wildly in difficulty.
=== 
（$\Leftarrow$）设 $f$ 可测。定义 $\Phi:X\times\mathbb{R}\to\mathbb{R}$，$\Phi(x,y)=f(x)-y$。$\Phi$ 是 $\mathcal{S}\otimes\mathcal{B}$-可测的（习题 5A.4 型的乘积/复合论证：$(x,y)\mapsto(f(x),y)$ 可测，再复合连续的减法），故 $\mathrm{graph}(f)=\Phi^{-1}(\{0\})\in\mathcal{S}\otimes\mathcal{B}$。（$\Rightarrow$）设 $\mathrm{graph}(f)\in\mathcal{S}\otimes\mathcal{B}$。对 $t\in\mathbb{R}$，令 $A_t=\mathrm{graph}(f)\cap\big(X\times(t,\infty)\big)\in\mathcal{S}\otimes\mathcal{B}$。则 $A_t$ 的每个竖直截口 $(A_t)_x$ 是单点集 $\{f(x)\}$（当 $f(x)>t$）或空集——**截口至多含一个点**。于是 $\{x\in X:f(x)>t\}=\big\{x:(A_t)_x\ne\varnothing\big\}=\pi_X(A_t)$，其中 $\pi_X$ 是到 $X$ 的投影。**这一步用到"可数（此处为单点）截口的 Borel 集，其投影仍是 Borel"这一事实**（Lusin–Novikov 定理；等价说法是"Borel 集的可数截口投影为 Borel"，见 Kechris《Classical Descriptive Set Theory》18.10）。本库尚未建立这条工具，故此处标注依赖。得到 $\{f>t\}\in\mathcal{S}$ 对一切 $t\in\mathbb{R}$，故 $f$ 可测。**补充说明**：若愿意加强假设"$X$ 是可数集"或"$\mathcal{S}$ 分离点"，则投影那一步可以初等验证（把 $A_t$ 逐 $x$ 判定即可）。**一般情形下（$\Rightarrow$）不是初等的**——这也是为什么"图形可测 $\Leftrightarrow$ 函数可测"听起来对称，实际上两个方向难度悬殊。
:::

:::

:::


## 5B-8 补充：从二重到 $n$ 重 / Supplement: from two factors to $n$ factors

::: {.bi}
This closing section is supplied by the translator (the source's §5B handles only two factors), because one induction suffices and because it is the gateway to [404 R^n 上的 Lebesgue 积分](404-R^n-上的-Lebesgue-积分.html).
=== 
本节是译者补的收尾（原文 §5B 只做两个因子），因为它只用一次归纳就能得到，而且是 [404 R^n 上的 Lebesgue 积分](404-R^n-上的-Lebesgue-积分.html) 的入口。
:::



::: {.callout .note head="乘积的结合性与 $n$ 重积分的定义 / Associativity and the definition of the $n$-fold integral"}
::: {.bi}
For $n\ge2$, define Lebesgue measure on $\mathbb{R}^n$ by
$$\lambda_n=\underbrace{\lambda\times\lambda\times\cdots\times\lambda}_{n\ \text{factors}},$$
understood inductively as $\lambda_n=\lambda_{n-1}\times\lambda$ (identifying $\mathbb{R}^n$ with $\mathbb{R}^{n-1}\times\mathbb{R}$). Associativity holds up to natural identification: $(\mu\times\nu)\times\pi=\mu\times(\nu\times\pi)$, both sides being the unique measure taking the triple product on rectangles (use uniqueness 5.27′: both equal $\mu(A)\nu(B)\pi(C)$ on $A\times B\times C$). So the definition of $\lambda_n$ does not depend on the bracketing.
=== 
对 $n\ge2$，用上式定义 $\mathbb{R}^n$ 上的 Lebesgue 测度，归纳地理解为 $\lambda_n=\lambda_{n-1}\times\lambda$（把 $\mathbb{R}^n$ 与 $\mathbb{R}^{n-1}\times\mathbb{R}$ 等同）。结合性在"自然等同"意义下成立：$(\mu\times\nu)\times\pi=\mu\times(\nu\times\pi)$，两边都等于"在矩形上取三元乘积"的那个唯一测度（用 5.27′ 的唯一性：两边在 $A\times B\times C$ 上都等于 $\mu(A)\nu(B)\pi(C)$，故相等）。所以 $\lambda_n$ 的定义不依赖括号方式。
:::

:::



::: {.callout .theorem head="推论 补充（$n$ 重积分的逐次计算 / iterated computation of the $n$-fold integral）"}
::: {.bi}
Let $f:\mathbb{R}^n\to[0,\infty]$ be Borel measurable (more generally $\mathcal{S}_1\otimes\cdots\otimes\mathcal{S}_n$-measurable). Then
$$\int_{\mathbb{R}^n}f\,d\lambda_n=\int_{\mathbb{R}}\int_{\mathbb{R}}\cdots\int_{\mathbb{R}}f(x_1,\dots,x_n)\,dx_n\cdots dx_1 ,$$
and the order of integration on the right may be permuted arbitrarily; for absolutely integrable sign-changing $f$ the same conclusion holds.
=== 
设 $f:\mathbb{R}^n\to[0,\infty]$ 是 Borel 可测（更一般地 $\mathcal{S}_1\otimes\cdots\otimes\mathcal{S}_n$-可测）。则上式成立，且右端的积分顺序可以任意重排；对绝对可积的变号 $f$，同样的结论成立。
:::

:::



::: {.callout .proof head="证明 / Proof"}
::: {.bi}
Induct on $n$. For $n=1$ this is the definition, for $n=2$ it is Tonelli (5.28) / Fubini (5.32). Assume it for $n-1$; regard $\mathbb{R}^n$ as $\mathbb{R}^{n-1}\times\mathbb{R}$ and apply Tonelli once for $(\lambda_{n-1},\lambda)$:
$$\int_{\mathbb{R}^n}f\,d\lambda_n=\int_{\mathbb{R}}\Big(\int_{\mathbb{R}^{n-1}}f(x_1,\dots,x_{n-1},x_n)\,d\lambda_{n-1}\Big)dx_n ,$$
then use the induction hypothesis on the inner integral to reduce it to $n-1$ one-dimensional integrals. The order may be permuted because each swap is one application of Tonelli/Fubini (lossless when nonnegative; when absolutely integrable, $\int|f|<\infty$ makes every swap legal). $\blacksquare$
=== 
对 $n$ 归纳。$n=1$ 是定义，$n=2$ 是 Tonelli（5.28）/Fubini（5.32）。设对 $n-1$ 成立。把 $\mathbb{R}^n$ 看作 $\mathbb{R}^{n-1}\times\mathbb{R}$，对 $(\lambda_{n-1},\lambda)$ 用一次 Tonelli 得上面那个重积分式，内层再用归纳假设化为 $n-1$ 次一维积分。顺序可任意重排，因为每次换序都是一次 Tonelli/Fubini 的应用（非负时无损；绝对可积时由 $\int|f|<\infty$ 保证每一次换序都合法）。$\blacksquare$
:::

:::



::: {.callout .example head="两个 $n$ 维体积 / Two $n$-dimensional volumes"}
::: {.bi}
**(a) Boxes**: $\lambda_n\big(\prod_{i=1}^n[a_i,b_i]\big)=\prod_{i=1}^n(b_i-a_i)$ — $n$ applications of 5.26 (repeatedly using "the measure of a rectangle is the product of measures").
**(b) The simplex**: for $\Delta_n=\{x\in[0,1]^n:x_1+\cdots+x_n\le1\}$ one has $\lambda_n(\Delta_n)=\frac{1}{n!}$. Induction: $n=1$ gives $\lambda_1(\Delta_1)=1=\frac1{1!}$. Assume it for $n-1$. Vertical cut: fix $x_n=t\in[0,1]$; the section is $(1-t)\Delta_{n-1}$ (a scaling), so $\lambda_{n-1}\big((\Delta_n)^t\big)=(1-t)^{n-1}\lambda_{n-1}(\Delta_{n-1})=\frac{(1-t)^{n-1}}{(n-1)!}$, and hence
$$\lambda_n(\Delta_n)=\int_0^1\frac{(1-t)^{n-1}}{(n-1)!}\,dt=\frac{1}{(n-1)!}\cdot\frac{1}{n}=\frac{1}{n!}.$$
$\square$ **These two examples show the power of "product measure plus iterated integration"**: $n$-dimensional volume needs no new geometric concept, it is generated entirely by one-dimensional Lebesgue measure and Tonelli. **"Volume" simply is the product measure** — the first sentence of [404 R^n 上的 Lebesgue 积分](404-R^n-上的-Lebesgue-积分.html).
=== 
**（a）盒子**：$\lambda_n\big(\prod_{i=1}^n[a_i,b_i]\big)=\prod_{i=1}^n(b_i-a_i)$。这是 5.26 的 $n$ 次应用（对矩形反复用"测度之积"）。**（b）单纯形**：$\Delta_n=\{x\in[0,1]^n:x_1+\cdots+x_n\le1\}$，则 $\lambda_n(\Delta_n)=\frac{1}{n!}$。归纳验证：$n=1$ 时 $\lambda_1(\Delta_1)=1=\frac1{1!}$。设对 $n-1$ 成立。竖切：固定 $x_n=t\in[0,1]$，截面是 $(1-t)\Delta_{n-1}$（缩放），故 $\lambda_{n-1}\big((\Delta_n)^t\big)=\frac{(1-t)^{n-1}}{(n-1)!}$。于是按上式积分得 $\frac{1}{n!}$。$\square$ **这两个例子说明了"乘积测度 + 逐次积分"的威力**：$n$ 维体积不需要任何新的几何概念，全部由一维 Lebesgue 测度与 Tonelli 生成。**"体积"就是乘积测度**——这是 [404 R^n 上的 Lebesgue 积分](404-R^n-上的-Lebesgue-积分.html) 的第一句话。
:::

:::



::: {.callout .tip head="Cavalieri 原理就是 Tonelli / Cavalieri's principle is Tonelli"}
::: {.bi}
**Cavalieri's principle** (17th century: "two solids with equal cross-sectional areas at every height have equal volume") takes the modern form: if $E,F\subseteq\mathbb{R}^3$ satisfy $\lambda_2(E^t)=\lambda_2(F^t)$ for every $t$, then $\lambda_3(E)=\lambda_3(F)$. The proof is one line:
$$\lambda_3(E)=\int_{\mathbb{R}}\lambda_2(E^t)\,dt=\int_{\mathbb{R}}\lambda_2(F^t)\,dt=\lambda_3(F),$$
where both equalities are the first equality of 5.35 (writing $E$ as $U_\varphi$ with $\varphi(t)=\lambda_2(E^t)$) or simply the definition 5.25. **So "integrate the cross-sectional area to get the volume" is not geometric intuition; it is the definition of the product measure.**
=== 
十七世纪的 **Cavalieri 原理**（"同高处截面积相等的两个立体体积相等"）的现代形式是：若 $E,F\subseteq\mathbb{R}^3$ 满足对每个 $t$ 有 $\lambda_2(E^t)=\lambda_2(F^t)$，则 $\lambda_3(E)=\lambda_3(F)$。证明一行（见上式），其中两个等号都是 5.35 的第一个等号（把 $E$ 写成 $U_{\varphi}$，$\varphi(t)=\lambda_2(E^t)$ 型函数）或 5.25 的定义。**所以"截面积分得体积"不是几何直觉，是乘积测度的定义。**
:::

:::


## 图形学视角 / Why it matters for graphics


::: {.callout .tip head="1. 半球积分天生就是乘积测度上的积分 / Hemisphere integrals are product-measure integrals by nature"}
::: {.bi}
The outgoing radiance in the rendering equation,
$$L_o(x,\omega_o)=L_e(x,\omega_o)+\int_{H^2}f_r(\omega_i,\omega_o)\,L_i(x,\omega_i)\,\cos\theta_i\,d\omega_i,$$
integrates over the hemisphere $H^2$. Expand with the parametrization $(\theta,\phi)\in[0,\pi/2]\times[0,2\pi)$:
$$\int_{H^2}L_i\cos\theta\,d\omega=\int_0^{2\pi}\!\!\int_0^{\pi/2}L_i(\theta,\phi)\,\cos\theta\,\sin\theta\;d\theta\,d\phi=\int_{[0,\pi/2]\times[0,2\pi)}\underbrace{L_i\cos\theta\sin\theta}_{=:g}\;d(\lambda\times\lambda).$$
**This step turns "an integral over the sphere" into "an integral against a product measure"**, with integrand $g=L_i\cos\theta\sin\theta$. Then Tonelli (5.28) immediately gives two things: the inner integrals $\theta\mapsto\int_0^{2\pi}g\,d\phi$ and $\phi\mapsto\int_0^{\pi/2}g\,d\theta$ are measurable (**for rendering code: neither one-dimensional reduction can produce a non-measurable monster**), and the two nesting orders give the same number (**integrate $\phi$ first or $\theta$ first — same answer**). Check the most useful special case, uniform environment light $L_i\equiv L_0$: the integral equals $L_0\cdot2\pi\cdot\frac12=\pi L_0$, since integrating $\phi$ first gives $2\pi$ (independent of $\theta$) and then $\theta$ gives $\frac12$, while reversing the order gives $\frac12$ at each point and then multiplies by $2\pi$. **Two orders, one number $\pi L_0$** — that is the analytic baseline of the diffuse "furnace test". Forgetting $\sin\theta$ gives $2\pi L_0$ (a factor of two off), the classic energy error in graphics.
**Why must one go through the product measure?** Because the hemisphere's σ-algebra is itself defined as $\mathcal{B}(H^2)=\mathcal{B}([0,\pi/2])\otimes\mathcal{B}([0,2\pi))$ restricted to the parameter domain — **the only computable measure structure on the hemisphere is the product structure.** That is why every "Monte Carlo integration over the hemisphere" can be written as two nested loops (one over $\theta$, one over $\phi$).
=== 
渲染方程里的出射辐亮度（上式）的积分域是半球 $H^2$。用参数化 $(\theta,\phi)\in[0,\pi/2]\times[0,2\pi)$ 展开，得到上面那个乘积测度上的积分，被积函数 $g=L_i\cos\theta\sin\theta$。**这一步把"球面积分"变成了"乘积测度上的积分"。** 于是 Tonelli 定理（5.28）立刻给出两件事：内层积分 $\theta\mapsto\int_0^{2\pi}g\,d\phi$ 与 $\phi\mapsto\int_0^{\pi/2}g\,d\theta$ 都可测（对渲染代码来说：**这两种一维化都不会产生不可测的怪函数**）；两种嵌套顺序给出同一个数（**先对 $\phi$ 再对 $\theta$，或反过来，结果相同**）。验证一个最有用的特例：均匀环境光 $L_i\equiv L_0$，积分等于 $L_0\cdot2\pi\cdot\frac12=\pi L_0$。先对 $\phi$ 积分给出 $2\pi$（与 $\theta$ 无关），再对 $\theta$ 积分给出 $\frac12$；若先对 $\theta$ 积分则每点得 $\frac12$，再乘 $2\pi$。**两种顺序、同一个 $\pi L_0$**——这就是"漫反射白炉测试（furnace test）"的解析基准。忘记 $\sin\theta$ 会得到 $2\pi L_0$（差 $2$ 倍），这是图形学里最经典的能量错误。
**为什么必须走乘积测度这条路？** 因为半球的 σ-代数本身定义为 $\mathcal{B}(H^2)=\mathcal{B}([0,\pi/2])\otimes\mathcal{B}([0,2\pi))$ 限制在参数域上——**半球上唯一能"计算"的测度结构就是乘积结构**。所有"半球上的 Monte Carlo 积分"能写成两层循环（一层 $\theta$、一层 $\phi$），根源在此。
:::

:::



::: {.callout .tip head="2. 立体角 Jacobian：两个测度之间的 Radon–Nikodym 导数 / The solid-angle Jacobian is a Radon–Nikodym derivative"}
::: {.bi}
The relation between the solid angle measure $\sigma$ and the parameter-domain product measure $\lambda\times\lambda$ is $\sigma(A)=\int_A\sin\theta\,d(\lambda\times\lambda)$, i.e. $\frac{d\sigma}{d(\lambda\times\lambda)}=\sin\theta$. Switching to "expressing solid angle by area elements" is another Jacobian: from a shading point $x$ looking at a point $y$ on an area light, the solid angle subtended by the area element $dA(y)$ is
$$d\omega=\frac{\cos\theta_y}{\|x-y\|^2}\,dA(y),\qquad \frac{d\sigma_x}{dA}(y)=\frac{\cos\theta_y}{\|x-y\|^2},$$
where $\theta_y$ is the angle between the normal at $y$ and $y-x$. The same integral thus has three forms, **all equal**:
$$\int_{H^2}L\,\cos\theta_x\,d\omega=\int_{H^2}L\cos\theta_x\,d\sigma=\int_{A}L\,\frac{\cos\theta_x\cos\theta_y}{\|x-y\|^2}\,dA(y).$$
The first equality is notation; the second is a **change of measure** (Radon–Nikodym, see [503 Radon–Nikodym 定理](503-Radon–Nikodym-定理.html)). **That factor $\frac{\cos\theta_x\cos\theta_y}{\|x-y\|^2}$ is the rigorous origin of "$1/r^2$ falloff"** — not a physical postulate but the density between "area measure" and "solid angle measure".
Engineering consequence: **the reason light sampling and BSDF sampling in MIS can be combined is that they compute the same integral expressed in two different measures**; the weights must include the Jacobian conversion, otherwise the two estimators have different expectations and MIS introduces bias. **Fubini/Tonelli guarantee the expectations agree, the Jacobian guarantees the implementation is right — both are needed.**
=== 
立体角测度 $\sigma$ 与参数域乘积测度 $\lambda\times\lambda$ 的关系是 $\sigma(A)=\int_A\sin\theta\,d(\lambda\times\lambda)$，即 $\frac{d\sigma}{d(\lambda\times\lambda)}=\sin\theta$。换到"用面积元表示立体角"则是另一层 Jacobian：从着色点 $x$ 看面光源上一点 $y$，面积元 $dA(y)$ 张开的立体角如上式，其中 $\theta_y$ 是 $y$ 处法线与 $y-x$ 的夹角。于是同一个积分有三种写法，**全部相等**（见上式三式）：第一个等号是记号，第二个等号是**换测度**（Radon–Nikodym，见 [503 Radon–Nikodym 定理](503-Radon–Nikodym-定理.html)）。**这个 $\frac{\cos\theta_x\cos\theta_y}{\|x-y\|^2}$ 就是"$1/r^2$ 衰减"的严格来源**——它不是一个物理假设，而是"面积测度"与"立体角测度"之间的密度。工程含义：**MIS 里"光源采样"与"BSDF 采样"之所以能合并，是因为它们算的是同一个积分在两个不同测度下的表达**；权重必须包含 Jacobian 换算，否则两个估计量的期望不同，MIS 就引入偏差。**Fubini/Tonelli 保证期望相同，Jacobian 保证实现正确——两者缺一不可。**
:::

:::



::: {.callout .tip head="3. 光传输方程里的&quot;换序&quot;= 三种积分顺序 = 三种渲染算法 / Reordering in the RTE gives three rendering algorithms"}
::: {.bi}
Write the RTE as an integral along a path:
$$L(x_0,\omega_0)=\int_0^{\infty}T(t)\,\sigma_s(x_t)\!\!\int_{S^2}p(\omega_0,\omega')\,L(x_t,\omega')\,d\omega'\,dt+L_{\text{direct}} .$$
The domain is $\underbrace{[0,\infty)}_{\text{distance}}\times\underbrace{S^2}_{\text{direction}}$ with measure $\lambda\times\sigma$. **Fubini (5.32) says: as long as the integrand is absolutely integrable (physically: bounded energy, no delta component), the two levels may be interchanged freely and the value is unchanged.** The three "orders" correspond to three algorithms:
:::

| Integrate first | Algorithm | Intuition |
|---|---|---|
| direction, then distance | path tracing | each step picks a direction, then travels a distance along it |
| distance, then direction | rasterization / direct light plus environment probes | fix the distance (the surface), then integrate incident directions there |
| both at once (joint sampling) | bidirectional path tracing / photon mapping | march from both ends and "connect" in the middle |
**Their expectations agree, which is Fubini; their variances differ, because the sampling densities differ (see [702 重要性采样与测度变换](702-重要性采样与测度变换.html)).** MIS averages the two estimators with weights and the expectation is still the same number — because expectation is linear and linearity does not care about the order of integration. Multi-bounce version: the radiance after $k$ bounces is an integral over $([0,\infty)\times S^2)^k$, and $k$ nested levels admit $k!$ orders, each a legitimate "path reuse strategy". **That is the seed of the "path-space measure"**, see [705 从测度论到路径追踪](705-从测度论到路径追踪.html).

::: {.bi}

=== 
把 RTE 写成一条路径上的积分（上式），积分域是 $\underbrace{[0,\infty)}_{\text{距离}}\times\underbrace{S^2}_{\text{方向}}$，测度是 $\lambda\times\sigma$。**Fubini 定理（5.32）说：只要被积函数绝对可积（物理上：能量有限、无 delta 分量），两层次序可以任意交换，值不变。** 三种"顺序"对应三种算法（见上表：先方向后距离 = 路径追踪；先距离后方向 = 光栅化/直接光 + 环境光探针；两层同时 = 双向路径追踪/光子映射）。**它们的期望相同，正是 Fubini；它们的方差不同，是因为采样密度不同（见 [702 重要性采样与测度变换](702-重要性采样与测度变换.html)）。** MIS 把两个估计量加权平均，期望仍是同一个数——因为期望是线性的，而线性不依赖积分顺序。多层版本：$k$ 次弹射的辐亮度是 $([0,\infty)\times S^2)^k$ 上的积分，$k$ 层嵌套可以有 $k!$ 种顺序，每一种都是一个合法的"路径重用策略"。**这就是"路径空间测度"的雏形**，见 [705 从测度论到路径追踪](705-从测度论到路径追踪.html)。
:::

:::



::: {.callout .warning head="4. Fubini 失效 = 能量不守恒的数值格式 / Fubini failing means an energy-nonconserving scheme"}
::: {.bi}
Translating the counterexample 5B.1 into rendering language yields a very concrete diagnostic rule.
**At the level of symptoms.** $f(x,y)=\frac{x^2-y^2}{(x^2+y^2)^2}$ has iterated integrals $\pm\frac\pi4$, differing by $\frac\pi2$. This means **the same "nominal quantity", computed with two nesting orders, gives different numbers.** In a renderer this shows up as: the direct-light channel uses order A (direction then distance), the indirect channel uses order B (distance then direction); both channels "converge" (each iteration gives finite values and the variance decreases), yet **the summed image's total energy differs from the analytic solution by a constant**; increasing the sample count does **not** remove the offset, because the offset lives in the expectation, not in the variance.
**At the level of mechanism.** The two necessary conditions for the swap to fail are exactly the two most common hazards in a renderer: (1) **the integrand changes sign** — $\frac{x^2-y^2}{(x^2+y^2)^2}$ is negative for $x<y$; in rendering this corresponds to BSDF representations with negative coefficients (negative lobes after truncating a Fourier expansion), signed MIS weights (when a pdf is wrongly zeroed or clamped), negative weights in filtered importance sampling, and difference estimators that "subtract a baseline". **As soon as the integrand changes sign on the two sides of the swap, "each integral converges" guarantees nothing.** (2) **cancellation of positive and negative mass at the singularity** — here $f\sim\cos2\theta/r^2$ near the origin and $\int|f|\sim\int dr/r=\infty$; in rendering this is the $1/r^2$ kernel near $r\to0$. **If the two sides of the swap treat the singularity differently (area measure on one side, solid angle measure on the other), the cancellation is incomplete and a constant offset appears.**
**5.30 is the more extreme version: the energy simply disappears.** Counting measure $\times$ Lebesgue on the diagonal gives $1$ versus $0$ — **a 100% energy discrepancy**. In rendering language: a delta light (point light, directional light, single-pixel environment light) has its energy concentrated on a solid-angle null set, so "sampling by direction" can never hit it (probability $0$) while "enumerating lights" always hits it (probability $1$). **If a renderer handles delta lights with different strategies in different channels, some channels will have light and others will not — this is not variance, it is structural energy loss.** That is the clinical counterpart of "$\mu$ is not σ-finite".
**Diagnostic checklist (ready for a code review).** Before interchanging nested integrals (or merging two sampling strategies, or reusing samples), confirm item by item: (1) **absolute integrability**: $\int|f|<\infty$ — numerically, "the two estimators both stabilise to the same value as sampling is refined", and that **must actually be measured, not inferred from each side's convergence**. (2) **no delta component**: the integral being reordered contains no Dirac term with respect to a lower-dimensional measure; delta parts must be extracted analytically as separate terms (the specular branch). (3) **consistent sign**: the integrand does not change sign over the region; if it does, split it into $f^+-f^-$ and handle them separately (exactly what the proof of Fubini does). (4) **controlled singularity**: a $1/r^2$ singularity must be absorbed by the measure (the $\cos\theta_y/r^2$ Jacobian) or by the sampling density, not clamped.
**In one sentence: the numerical counterpart of Fubini's hypothesis $\int|f|<\infty$ is not "the integral converges" but "the absolute flux is bounded". A scheme that is only correct in the conditionally convergent sense is a scheme that creates or destroys energy.**
=== 
把 5B.1 的反例翻译成渲染语言，会得到一个非常具体的诊断规则。**现象层面。** $f(x,y)=\frac{x^2-y^2}{(x^2+y^2)^2}$ 的两个重积分是 $\pm\frac\pi4$，差 $\frac\pi2$。这意味着：**同一个"名义上的量"，用两种嵌套顺序算，得到不同的数。** 在渲染器里，这对应：直接光通道用顺序 A（先方向后距离），间接光通道用顺序 B（先距离后方向）；两条通道各自"收敛"（每次迭代都给出有限值、方差也在降），但**两张图相加后总能量与解析解差一个常数**；增加采样数**不会**消除这个偏差——因为偏差不在方差里，而在期望里。**机制层面。** 换序失败的两个必要条件，恰好是渲染器里两个最常见的隐患：1. **被积函数变号。** 在 $x<y$ 时为负。渲染里对应：带负系数的 BSDF 表示（Fourier 基展开截断后出现负瓣）、带符号的 MIS 权重、滤波重要性采样里的负权重、以及"减去某个基线"的差分估计量。**只要被积函数在换序的两侧变号，"两次积分各自收敛"就完全不能保证相等。** 2. **奇点处正负质量抵消。** 本例在原点附近 $f\sim\cos2\theta/r^2$，$\int|f|\sim\int dr/r=\infty$。渲染里对应 $1/r^2$ 核在 $r\to0$ 附近的奇点。**若换序的两侧对奇点的处理方式不同（一侧用面积测度、另一侧用立体角测度），抵消就不完全，结果产生常数偏移。** **5.30 是更极端的版本：能量直接消失。** 计数测度 $\times$ Lebesgue 的对角线，两种顺序给 $1$ 与 $0$——**100% 的能量差异**。渲染语言：delta 光源的能量集中在立体角零测集上，于是"按方向采样"永远采不到它（概率 $0$），"按光源枚举"必然采到它（概率 $1$）。**如果一个渲染器在不同通道用不同策略处理 delta 光源，就会出现"某些通道有光、某些通道没光"——这不是方差，是结构性能量损失。** 这就是数学上"$\mu$ 不是 σ-有限"的临床对应。**诊断规则（可以直接写进 code review checklist）。** 在把嵌套积分换序（或把两种采样策略合并、或做样本重用）之前，逐条确认：1. **绝对可积性**：$\int|f|<\infty$。数值上对应"两种顺序的估计量在加密采样后都稳定到同一个值"——**必须真的测，不能只看各自收敛**。2. **无 delta 分量**：被换序的积分里不含"关于某个低维测度的 Dirac 项"。含 delta 的部分必须解析析出、单独成项（specular 分支）。3. **符号一致**：被积函数在换序区域内不变号；若变号，需先把它拆成 $f^+-f^-$ 分别处理（这正是 Fubini 证明里的做法）。4. **奇点可控**：$1/r^2$ 型奇点必须被测度（$\cos\theta_y/r^2$ 的 Jacobian）或采样密度吸收，而不是被截断（clamp）。**一句话总结：Fubini 的前提"$\int|f|<\infty$"在数值上的对应物不是"积分收敛"，而是"绝对通量有界"。一个只在条件收敛意义下正确的格式，就是会造/丢能量的格式。**
:::

:::



::: {.callout .tip head="5. 5.35 的图形学读法：能量 = &quot;光束区域&quot;的测度 / Reading 5.35 in graphics: energy is the measure of a &quot;beam region&quot;"}
::: {.bi}
Apply 5.35 with $X=H^2$, $\mu=\sigma$, $f=L\cos\theta$:
$$\int_{H^2}L\cos\theta\,d\sigma=\int_0^{\infty}\sigma\big(\{\omega:L(\omega)\cos\theta>t\}\big)\,dt .$$
The left side is **irradiance**; the right side integrates, over $t$, the solid angle of "the directions whose radiance exceeds $t$". This is the **layer cake representation**: energy accumulated layer by layer according to a radiance threshold.
Engineering consequences: an **energy-conservation check** can be written as "does $\int_0^\infty\sigma(\{L>t\})\,dt$ equal the analytic value", without comparing radiance pointwise — that is the mathematical form of the furnace test; and Markov's inequality only gives $\sigma(\{L>t\})\le\frac{E}{t}$ (a tail bound) whereas 5.35 gives the equality. **Energy audits must use the equality, not the inequality** — otherwise you only know "it did not exceed", not "how much is missing". See [701 期望就是积分](701-期望就是积分.html) (the probabilistic layer cake) and [703 立体角与半球测度](703-立体角与半球测度.html).
=== 
把 5.35 用在 $X=H^2$、$\mu=\sigma$、$f=L\cos\theta$：左边是**辐照度**（irradiance）；右边是"亮度超过 $t$ 的那些方向的立体角"对 $t$ 的积分。这是**层饼表示**：把能量按"亮度阈值"分层累加。工程含义：**能量守恒检查**可以写成"$\int_0^\infty\sigma(\{L>t\})\,dt$ 是否等于解析值"，而不必逐点比较亮度——这就是白炉测试（furnace test）的数学形式；Markov 不等式只给 $\sigma(\{L>t\})\le\frac{E}{t}$（尾部上界），而 5.35 给等式。**做能量核账必须用等式，不能用不等式**——否则你只知道"没超"，不知道"少了多少"。见 [701 期望就是积分](701-期望就是积分.html)（概率版层饼表示）与 [703 立体角与半球测度](703-立体角与半球测度.html)。
:::

:::



::: {.callout .tip head="6. 分层采样与抖动：把乘积结构用在方差上 / Stratification and jitter: using the product structure for variance"}
::: {.bi}
By 5.26, $(\lambda\times\lambda)$ is multiplicative on rectangles, so cutting the unit square into $N_1\times N_2$ cells of equal area gives every cell measure $\frac{1}{N_1N_2}$ — **the product structure keeps "equal division" consistent across levels**. That is the measure-theoretic precondition for stratified sampling and jitter to work: one independent sample per cell (jitter) is one sample per atom of equal product-measure; because the atoms have equal measure, all weights are $\frac{1}{N_1N_2}$ and the estimator is automatically unbiased (this is where stratification removes inter-stratum variance, see [705 从测度论到路径追踪](705-从测度论到路径追踪.html)); whereas dividing $(\theta,\phi)$ equally but interpreting it in solid angle (see the warning in [402 乘积测度](402-乘积测度.html)) gives **unequal** cell measures, and equal weights then produce bias — **"equal division" must be relative to the measure you are actually integrating against**.
**In one sentence: Tonelli guarantees reordering does not change the expectation, and the product structure guarantees stratification does not change the weights; together they make "jitter plus stratification" both unbiased and variance-reducing.**
=== 
由 5.26，$(\lambda\times\lambda)$ 在矩形上的值是乘积，于是把单位方切成 $N_1\times N_2$ 个等面积格子时，每格的测度都是 $\frac{1}{N_1N_2}$——**乘积结构让"等分"在各层之间保持一致**。这正是分层采样（stratified sampling）与抖动（jitter）能奏效的测度论前提：在每个格子里独立抽一个样本（抖动），等价于在乘积测度的每块等测度原子上抽一个样本；因为每块测度相同，权重都是 $\frac{1}{N_1N_2}$，估计量自动无偏（这正是分层抽样"去掉层间方差"的来源，见 [705 从测度论到路径追踪](705-从测度论到路径追踪.html)）；而若在 $(\theta,\phi)$ 上等分却按立体角解释（见 [402 乘积测度](402-乘积测度.html) 的警告），每块测度**不**相同，权重相同就会产生偏差——**"等分"必须相对于你真正在积的那个测度**。**一句话：Tonelli 保证换序不改变期望，乘积结构保证分层不改变权重；两者一起，才使"抖动 + 分层"既无偏又降方差。**
:::

:::


## 自测 / Self-check


::: {.callout .question head="自测 1（该用哪个定理）/ Which theorem applies?"}
::: {.bi}
For each case decide whether Tonelli, Fubini, or neither applies, and why: (i) $f(x,y)=e^{-x^2-y^2}$ on $(\mathbb{R}^2,\lambda_2)$; (ii) $f(x,y)=\frac{x-y}{(x+y)^3}$ on $(0,1]^2$ (near the origin $f\sim\frac{\cos\theta-\sin\theta}{r^2(\cos\theta+\sin\theta)^3}$, so the absolute integral diverges); (iii) $f=\chi_D$ with $D$ the diagonal of $[0,1]^2$, under counting measure $\times$ Lebesgue measure.
=== 
判断下列各情形 Tonelli / Fubini / 都不适用，并说明理由：（i）$f(x,y)=e^{-x^2-y^2}$ 在 $(\mathbb{R}^2,\lambda_2)$ 上；（ii）$f(x,y)=\frac{x-y}{(x+y)^3}$ 在 $(0,1]^2$ 上（该函数在原点附近 $\sim\frac{\cos\theta-\sin\theta}{r^2(\cos\theta+\sin\theta)^3}$，绝对积分发散）；（iii）$f=\chi_D$，$D$ 为 $[0,1]^2$ 的对角线，测度为计数测度 $\times$ Lebesgue。
:::



::: {.callout .success head="答案 / Answer"}
::: {.bi}
(i) **Both apply**: $f\ge0$ makes Tonelli available, and $\int_{\mathbb{R}^2}e^{-r^2}=\pi<\infty$ makes Fubini available. The conclusion is $\int e^{-x^2-y^2}=\big(\int e^{-x^2}dx\big)^2=\pi$, hence $\int_{-\infty}^{\infty}e^{-x^2}dx=\sqrt\pi$ — the classic "use Fubini to get the Gaussian integral". (ii) **Neither applies**: $f$ changes sign (Tonelli needs $\ge0$) and $\int|f|=\infty$ (Fubini needs absolute integrability). In fact both iterated integrals exist and differ by a nonzero constant, of the same type as 5B.1. (iii) **Tonelli does not apply** (counting measure on $[0,1]$ is not σ-finite); **Fubini does not apply** either ($\int\chi_D\,d(\mu\times\lambda)$ does not exist and $\mu\times\lambda$ is ill defined). This is Example 5.30.
=== 
（i）**两者都适用**：$f\ge0$ 故 Tonelli 直接可用；又 $\int_{\mathbb{R}^2}e^{-r^2}=\pi<\infty$ 故 Fubini 也可用。结论 $\int e^{-x^2-y^2}=\big(\int e^{-x^2}dx\big)^2=\pi$，从而 $\int_{-\infty}^{\infty}e^{-x^2}dx=\sqrt\pi$——这是"用 Fubini 算 Gauss 积分"的经典操作。（ii）**两者都不适用**：$f$ 变号（Tonelli 需 $\ge0$），且 $\int|f|=\infty$（Fubini 需绝对可积）。实际上两个重积分都存在且差一个非零常数，与 5B.1 同型。（iii）**Tonelli 不适用**（计数测度在 $[0,1]$ 上非 σ-有限）；**Fubini 也不适用**（$\int\chi_D\,d(\mu\times\lambda)$ 不存在，且 $\mu\times\lambda$ 不良定义）。这正是例 5.30。
:::

:::

:::



::: {.callout .question head="自测 2（换序计算）/ A computation by reordering"}
::: {.bi}
Compute $\displaystyle\int_{[0,1]^2}\frac{x}{(1+y^2)(1+x^2y^2)}\,d(\lambda\times\lambda)$ and justify the legality.
=== 
计算 $\displaystyle\int_{[0,1]^2}\frac{x}{(1+y^2)(1+x^2y^2)}\,d(\lambda\times\lambda)$，并说明合法性。
:::



::: {.callout .success head="答案 / Answer"}
::: {.bi}
The integrand is nonnegative on $[0,1]^2$, so **Tonelli gives the reordering for free** (no need to prove absolute integrability first). Integrating in $x$ first and substituting $u=x^2$, $du=2x\,dx$ gives $\frac{1}{1+y^2}\cdot\frac12\cdot\frac{\ln(1+y^2)}{y^2}=\frac{\ln(1+y^2)}{2y^2(1+y^2)}$, whose $y$-integral is messy. The other order is better: partial fractions in $\frac{1}{(1+y^2)(1+x^2y^2)}$ yield a closed form whose $x$-integral gives $\frac{\pi}{4}\ln2$. **The point is not to finish the computation but to note that Tonelli lets you freely choose the easier order with no prior absolute-integrability proof.** That is its biggest practical advantage over Fubini.
=== 
被积函数非负（$x,y\in[0,1]$），故 **Tonelli 直接给出换序合法**（连绝对可积都不必先验）。先对 $x$ 积分（令 $u=x^2$，$du=2x\,dx$）得到 $\frac{\ln(1+y^2)}{2y^2(1+y^2)}$，再对 $y$ 积分较繁；改用另一种顺序：先对 $y$ 作部分分式，再对 $x$ 积分，最终给 $\frac{\pi}{4}\ln2$。**要点不是算完，而是**：Tonelli 让你**自由选择较容易的顺序**，且无需先证明绝对可积。这是它相对 Fubini 最大的实用优势。
:::

:::

:::



::: {.callout .question head="自测 3（层饼公式）/ The layer cake formula"}
::: {.bi}
Use 5.35 to verify $\int_0^1x^2\,dx=\frac13$.
=== 
用 5.35 验证 $\int_0^1x^2\,dx=\frac13$。
:::



::: {.callout .success head="答案 / Answer"}
::: {.bi}
Take $X=[0,1]$, $\mu=\lambda$, $f(x)=x^2\ge0$ (measurable). Then $\{x\in[0,1]:t<x^2\}=(\sqrt t,1]$ for $0<t<1$, of measure $1-\sqrt t$, and empty for $t\ge1$. Hence $\int_0^\infty\lambda(\{f>t\})\,dt=\int_0^1(1-\sqrt t)\,dt=1-\frac23=\frac13$, agreeing with $\int_0^1x^2dx$. Meanwhile $U_f=\{(x,t):0<t<x^2\}$ has $(\lambda\times\lambda)$-measure $\frac13$ as well (the area under $y=x^2$). **Three equal numbers; both equalities of 5.35 verified.**
=== 
取 $X=[0,1]$、$\mu=\lambda$、$f(x)=x^2\ge0$（可测）。则 $\{x\in[0,1]:t<x^2\}=(\sqrt t,1]$（$0<t<1$），测度 $1-\sqrt t$；$t\ge1$ 时为空集。于是 $\int_0^\infty\lambda(\{f>t\})\,dt=\int_0^1(1-\sqrt t)\,dt=1-\frac23=\frac13$，与 $\int_0^1x^2dx=\frac13$ 一致 ✓。同时 $U_f=\{(x,t):0<t<x^2\}$ 的 $(\lambda\times\lambda)$-测度也是 $\frac13$（这是"$y=x^2$ 下方面积"）。**三个数相等，5.35 的两个等号都验证了。**
:::

:::

:::



::: {.callout .question head="自测 4（双重求和）/ Double sums"}
::: {.bi}
Use 5.31 to compute $\sum_{j=1}^{\infty}\sum_{k=1}^{\infty}2^{-j-k}$, and explain why one cannot use the same justification for $\sum_j\sum_k(-1)^{j+k}2^{-j-k}$ without a further argument.
=== 
用 5.31 计算 $\sum_{j=1}^{\infty}\sum_{k=1}^{\infty}2^{-j-k}$，并说明为什么不能对 $\sum_j\sum_k(-1)^{j+k}2^{-j-k}$ 用同样的换序理由以外的错误推理。
:::



::: {.callout .success head="答案 / Answer"}
::: {.bi}
All terms are nonnegative, so 5.31 allows the swap: $\sum_{j\ge1}\sum_{k\ge1}2^{-j-k}=\big(\sum_{j\ge1}2^{-j}\big)\big(\sum_{k\ge1}2^{-k}\big)=1$. For $(-1)^{j+k}2^{-j-k}$: it **converges absolutely** ($\sum\sum2^{-j-k}=1<\infty$), so the absolutely convergent version of Fubini/5.31 still allows the swap, giving $\big(-\frac13\big)^2=\frac19$. **Key point: the legality of a swap comes from absolute convergence, not from "each layer converging"; the latter is the lesson of the counterexample 5B.2.**
=== 
各项非负，5.31 允许换序：$\sum_{j\ge1}\sum_{k\ge1}2^{-j-k}=\big(\sum_{j\ge1}2^{-j}\big)\big(\sum_{k\ge1}2^{-k}\big)=1\cdot1=1$。对 $(-1)^{j+k}2^{-j-k}$：它**绝对收敛**（$\sum\sum2^{-j-k}=1<\infty$），故 Fubini/5.31 的绝对收敛版本仍允许换序，且 $\sum_j\sum_k(-1)^{j+k}2^{-j-k}=\big(\sum_j(-1)^j2^{-j}\big)\big(\sum_k(-1)^k2^{-k}\big)=\big(-\frac13\big)^2=\frac19$。**要点**：换序的合法性来自"绝对收敛"，不是来自"每层都收敛"。后者是 5B.2 反例的教训。
:::

:::

:::



::: {.callout .question head="自测 5（σ-有限在 5.35 里用在哪）/ Where σ-finiteness enters in 5.35"}
::: {.bi}
Theorem 5.35 assumes $\mu$ σ-finite. Point out where the proof uses it, and say what happens if $\mu$ is counting measure on $[0,1]$.
=== 
定理 5.35 假设 $\mu$ σ-有限。指出它在证明的哪一步被用到，并说明若 $\mu$ 是 $[0,1]$ 上的计数测度，结论会变成什么。
:::



::: {.callout .success head="答案 / Answer"}
::: {.bi}
σ-finiteness is used in **Step 2**: the identity $(\mu\times\lambda)(U_f)=\int_X\int_{(0,\infty)}\chi_{U_f}\,d\lambda\,d\mu$ relies on the definition of the product measure (5.25), and 5.25 holds only for σ-finite measures (its legality runs through 5.20 and 5.27). If $\mu$ is counting measure on $[0,1]$ and $f(x)=x$: then $\int_{[0,1]}f\,d\mu=+\infty$ (a sum of uncountably many positive numbers), while for $U_f=\{(x,t):0<t<x\}$ the "$\mu\times\lambda$ measure" is $+\infty$ by vertical slicing and $\int_0^1\mu(\{x:x>t\})\,dt=\int_0^1\infty\,dt=\infty$ by horizontal slicing. **Both are $\infty$, so the identity "formally" survives — but the product measure does not exist at all** (counting measure is not σ-finite), so that "survival" means nothing. **This is exactly the road of 5.30: leave σ-finiteness and every "identity" may be an artefact of $\infty=\infty$.**
=== 
σ-有限用在**第二步**：$(\mu\times\lambda)(U_f)=\int_X\int_{(0,\infty)}\chi_{U_f}\,d\lambda\,d\mu$ 这一步依赖乘积测度的定义（5.25），而 5.25 只在 σ-有限时成立（其合法性经 5.20 与 5.27）。若 $\mu$ 是 $[0,1]$ 上的计数测度：$f(x)=x$ 时 $\int_{[0,1]}f\,d\mu=\sum_{x\in[0,1]}x=+\infty$（不可数多个正数之和）；而 $U_f=\{(x,t):0<t<x\}$，其"$(\mu\times\lambda)$ 测度"在竖切下是 $\int_{[0,1]}x\,d\mu=+\infty$，在横切下是 $\int_0^1\mu(\{x:x>t\})\,dt=\int_0^1\infty\,dt=\infty$。**两个都是 $\infty$，等式"形式上"仍成立，但乘积测度本身不存在**（计数测度非 σ-有限），所以这个"成立"没有意义。**这正是 5.30 那条路：一旦离开 σ-有限，任何"等式"都可能只是 $\infty=\infty$ 的假象。**
:::

:::

:::



::: {.callout .question head="自测 6（从 5.35 推出 Markov 不等式）/ Markov's inequality from 5.35"}
::: {.bi}
Let $f:X\to[0,\infty]$ be measurable with $\int_Xf\,d\mu<\infty$. Use 5.35 to prove that for every $s>0$, $\mu(\{f>s\})\le\frac{1}{s}\int_Xf\,d\mu$.
=== 
设 $f:X\to[0,\infty]$ 可测且 $\int_Xf\,d\mu<\infty$。用 5.35 证明：对一切 $s>0$，$\mu(\{f>s\})\le\frac{1}{s}\int_Xf\,d\mu$。
:::



::: {.callout .success head="答案 / Answer"}
::: {.bi}
By 5.35, $\int_Xf\,d\mu=\int_0^\infty\mu(\{f>t\})\,dt$, and $t\mapsto\mu(\{f>t\})$ is **decreasing** in $t$ (larger $t$ means a smaller set). Hence for any $s>0$, $\int_Xf\,d\mu=\int_0^\infty\mu(\{f>t\})\,dt\ \ge\ \int_0^s\mu(\{f>t\})\,dt\ \ge\ \int_0^s\mu(\{f>s\})\,dt=s\,\mu(\{f>s\})$. Dividing by $s$ gives the claim. $\blacksquare$ **So Markov's inequality is a corollary of 5.35, not an independent fact**; and 5.35 is strictly stronger — it gives an equality, whereas Markov only replaces the whole tail by a bound involving $s$. The source says 5.35 "should be considered somewhat stronger than Markov's inequality", which is exactly this.
=== 
由 5.35，$\int_Xf\,d\mu=\int_0^\infty\mu(\{f>t\})\,dt$。函数 $t\mapsto\mu(\{f>t\})$ 关于 $t$ **递减**（$t$ 增大则集合缩小）。于是对任意 $s>0$，由上面的链式不等式得 $\int_Xf\,d\mu\ \ge\ s\,\mu(\{f>s\})$。两边除以 $s$ 即得。$\blacksquare$ **这说明 Markov 不等式是 5.35 的推论，而不是独立事实**；且 5.35 严格更强——它给等式，Markov 只给"用 $s$ 换掉整个尾部"的上界。原文说 5.35"应被视为比 Markov 略强"，指的就是这件事。
:::

:::

:::


## 关联 / See also

- **[402 乘积测度](402-乘积测度.html)**
>   > **EN**  The stage of this note: the definition of $\mu\times\nu$ (5.25) is the rightmost iterated integral of $(5.28)$; Example 5.30 already appeared there as evidence that σ-finiteness cannot be deleted.
>   >
>   > **ZH**  本篇的舞台：$\mu\times\nu$ 的定义（5.25）就是 $(5.28)$ 最右边那个重积分；例 5.30 在那里已经作为"σ-有限不可删"的证据出现过。

- **[401 乘积 σ-代数与单调类定理](401-乘积-σ-代数与单调类定理.html)**
>   > **EN**  The backbone of the proof of Tonelli (measurable rectangles $\to$ disjoint unions $\to$ monotone class $\to$ 5.17) is fully isomorphic to that of 5.20; without that machinery the proof here is unreadable.
>   >
>   > **ZH**  Tonelli 的证明主干（可测矩形 $\to$ 不交并 $\to$ 单调类 $\to$ 5.17）与 5.20 完全同构；不理解那一套，本篇证明读不下去。

- **[202 单调收敛定理与实值积分](202-单调收敛定理与实值积分.html)**
>   > **EN**  Tonelli's proof uses the MCT three times and the BCT once; those two theorems are the entire engine of this note.
>   >
>   > **ZH**  Tonelli 证了三次用 MCT、一次用 BCT；这两个定理是本篇的全部动力来源。

- **[203 控制收敛定理](203-控制收敛定理.html)**
>   > **EN**  Fubini's step "move the subtraction to the outer integral" is essentially a dominated-convergence-type operation, with $|f|$ as the dominating function.
>   >
>   > **ZH**  Fubini 的"减法提到外层"那一步本质上是一次控制收敛式的操作（用 $|f|$ 作控制函数）。

- **[201 非负函数积分](201-非负函数积分.html)**
>   > **EN**  The pattern "prove the nonnegative case first, then split into positive and negative parts" appears here in full for the second time.
>   >
>   > **ZH**  "非负情形先证、一般情形拆正负部"的三层构造在这里第二次完整出现。

- **[703 立体角与半球测度](703-立体角与半球测度.html)**
>   > **EN**  The engineering version of items 1 and 2 of the graphics section here: the density relation between $\sigma$ and $\lambda\times\lambda$, and the use of $d\omega=\frac{\cos\theta_y}{\|x-y\|^2}dA$.
>   >
>   > **ZH**  本篇"图形学视角"第 1、2 条的工程版：$\sigma$ 与 $\lambda\times\lambda$ 的密度关系、$d\omega=\frac{\cos\theta_y}{\|x-y\|^2}dA$ 的用法。

- **[705 从测度论到路径追踪](705-从测度论到路径追踪.html)**
>   > **EN**  Generalises the two-level reordering of this note to $k$ levels (path space); it is the last station in making the rendering equation rigorous.
>   >
>   > **ZH**  把本篇的两层换序推广到 $k$ 层（路径空间），是渲染方程严格化的最后一站。

- **[701 期望就是积分](701-期望就是积分.html)**
>   > **EN**  The layer cake representation of 5.35, $\mathbb{E}[X]=\int_0^\infty P(X>t)\,dt$, is the probabilistic version; it is just $\int f\,d\mu=\int\mu(\{f>t\})dt$ under another name.
>   >
>   > **ZH**  5.35 的层饼表示 $\mathbb{E}[X]=\int_0^\infty P(X>t)\,dt$ 就是概率版；$\int f\,d\mu=\int\mu(\{f>t\})dt$ 换名字而已。
