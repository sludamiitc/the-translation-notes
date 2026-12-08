---
id: 503
title: Radon–Nikodym 定理
topics: [measure-theory, signed-measure]
sources: ["Axler, Measure, Integration & Real Analysis, §9B, p.289–298"]
lang: zh-en
status: 译完
chapter: Axler 9B
---



::: {.callout .abstract head="本篇讲什么 / What this note covers"}
::: {.bi}
The Lebesgue decomposition of [502 Hahn 与 Jordan 分解](502-Hahn-与-Jordan-分解.html) splits every complex measure into $\nu_{a}+\nu_{s}$, but says nothing about what $\nu_{a}$ looks like. This note supplies the missing piece: **if $\mu$ is a σ-finite (nonnegative) measure, then every $\nu\ll\mu$ is the integral of some $h\in L^{1}(\mu)$**, that is, $d\nu=h\,d\mu$. This is the **Radon–Nikodym Theorem** (9.36).
The proof takes von Neumann's route: first use the Riesz Representation Theorem on $L^{2}(\nu+\mu)$ to manufacture a function $g$, then reshape $g$ into $h=\frac{g}{1-g}$. The route converts a problem about decomposing measures into a problem about bounded linear functionals on a Hilbert space — one of the classic moves of twentieth-century analysis.
Two corollaries then carry the weight of the note: **9.41** ($d\nu=h\,d|\nu|$ with $|h|=1$, the existence of a "sign function") and **9.42** (the dual space of $L^{p}(\mu)$ is $L^{p'}(\mu)$, i.e. the completeness of $L^{p}$). The proof of 9.42 is the most beautiful application of the Radon–Nikodym Theorem: turn a functional $\varphi$ into a measure $\nu(E)=\varphi(\chi_{E})$, then turn it back into a function by Radon–Nikodym.
=== 
[502 Hahn 与 Jordan 分解](502-Hahn-与-Jordan-分解.html) 的 Lebesgue 分解把任何复测度拆成 $\nu_{a}+\nu_{s}$，但没告诉你 $\nu_{a}$ 长什么样。本篇补上这一刀：**若 $\mu$ 是 σ-有限的（非负）测度，则每个 $\nu\ll\mu$ 都是某个 $h\in L^{1}(\mu)$ 的积分**，即 $d\nu=h\,d\mu$。这就是 **Radon–Nikodym 定理**（9.36）。
证明走的是 von Neumann 的路线：先在 $L^{2}(\nu+\mu)$ 上用 Riesz 表示定理造出一个 $g$，再把 $g$ 改造成 $h=\frac{g}{1-g}$。这条路线把「测度分解」问题转成「Hilbert 空间上的有界线性泛函」问题，是 20 世纪分析学的经典一招。
随后两个推论撑起全篇的重量：**9.41**（$d\nu=h\,d|\nu|$ 且 $|h|=1$，即「符号函数」的存在性）与 **9.42**（$L^{p}(\mu)$ 的对偶空间就是 $L^{p'}(\mu)$，即 $L^{p}$ 的完全性）。9.42 的证明是 RN 定理最漂亮的应用：把泛函 $\varphi$ 变成测度 $\nu(E)=\varphi(\chi_{E})$，再用 RN 把它变回函数。
:::

:::


## 0. 读前准备 / Prerequisites

::: {.bi}
1. **Lebesgue decomposition and absolute continuity** ([502 Hahn 与 Jordan 分解](502-Hahn-与-Jordan-分解.html), 9.32–9.35). Theorem 9.36 here is one step beyond 9.35: 9.35 says $\nu$ can be split, 9.36 says the absolutely continuous piece $\nu_{a}$ has a density. In fact the proof of 9.36 **does not use** 9.35 — it starts directly from $\nu\ll\mu$ — but the two should be read together.
2. **Hilbert spaces and the Riesz Representation Theorem** ([704 L2 空间与球谐投影](704-L2-空间与球谐投影.html), 8.47 in the book). This is the engine of the proof of 9.36: $L^{2}(\nu+\mu)$ is a Hilbert space, $\varphi(f)=\int f\,d\nu$ is a bounded linear functional on it, so there is a unique $g$ with $\varphi(f)=\langle f,g\rangle=\int fg\,d(\nu+\mu)$.
3. **Hölder's inequality** (7.9 in the book) and the dual exponent $p'$ defined by $\frac{1}{p}+\frac{1}{p'}=1$. The entire proof of 9.42 shuttles between $p$ and $p'$.
4. **Density of simple functions in $L^{1}(\mu)$** (3.44 in the book) and in $L^{\infty}$ (2.89 in the book). The proof of 9.42 first pushes identity 9.43 up to $L^{\infty}$ (9.44) using simple functions, then pushes it to all of $L^{p}$ using the density of $L^{\infty}$ in $L^{p}$.
5. **The Monotone Convergence Theorem** ([202 单调收敛定理与实值积分](202-单调收敛定理与实值积分.html)). Both the step in 9.36 that puts the truncations $f_{k}$ back into $f=\chi_{E}/(1-g)$ and the step in 9.42 that lets $k\to\infty$ are applications of it.
=== 
1. **Lebesgue 分解与绝对连续**（[502 Hahn 与 Jordan 分解](502-Hahn-与-Jordan-分解.html)，9.32–9.35）。本篇的 9.36 是在 9.35 的基础上再往前一步：9.35 说 $\nu$ 可以拆，9.36 说拆出来的 $\nu_{a}$ 一定有密度。事实上 9.36 的证明**不依赖** 9.35（它直接从 $\nu\ll\mu$ 出发），但理解上应当把两者放在一起看。
2. **Hilbert 空间与 Riesz 表示定理**（[704 L2 空间与球谐投影](704-L2-空间与球谐投影.html)，原书 8.47）。这是 9.36 证明的发动机：$L^{2}(\nu+\mu)$ 是 Hilbert 空间，$\varphi(f)=\int f\,d\nu$ 是它上面的有界线性泛函，于是存在唯一的 $g$ 使 $\varphi(f)=\langle f,g\rangle=\int fg\,d(\nu+\mu)$。
3. **Hölder 不等式**（原书 7.9）与 $L^{p}$ 的对偶指数 $p'$（$\frac{1}{p}+\frac{1}{p'}=1$）。9.42 的整个证明就是在 $p$ 与 $p'$ 之间来回。
4. **$L^{1}(\mu)$ 中简单函数的稠密性**（原书 3.44）与 $L^{\infty}$ 中简单函数的稠密性（原书 2.89）。9.42 的证明先用简单函数把等式 9.43 推到 $L^{\infty}$（9.44），再用 $L^{\infty}$ 在 $L^{p}$ 中的稠密性推到全体。
5. **单调收敛定理**（[202 单调收敛定理与实值积分](202-单调收敛定理与实值积分.html)）。9.36 中「把截断 $f_{k}$ 放回 $f=\chi_{E}/(1-g)$」这一步，以及 9.42 中「把 $k\to\infty$」这一步，都是单调收敛定理。
:::

::: {.bi}
Notation:
=== 
记号：
:::

::: {.bi}
- $\mathbb{F}\in\{\mathbb{R},\mathbb{C}\}$; $p'$ is the dual exponent of $p$.
- $\dfrac{d\nu}{d\mu}$ denotes the **Radon–Nikodym derivative** of $\nu$ with respect to $\mu$, defined as the function $h$ satisfying $d\nu=h\,d\mu$. **This notation is used uniformly throughout the note**; $\nu'$ and $D_{\mu}\nu$ are not used.
- $\varphi_{h}$ denotes the functional $\varphi_{h}(f)=\int f h\,d\mu$ induced by $h$.
- $V'$ denotes the dual space of a normed vector space $V$.
=== 
- $\mathbb{F}\in\{\mathbb{R},\mathbb{C}\}$；$p'$ 是 $p$ 的对偶指数。
- $\dfrac{d\nu}{d\mu}$ 表示 $\nu$ 关于 $\mu$ 的 **Radon–Nikodym 导数**，定义为那个满足 $d\nu=h\,d\mu$ 的 $h$。**全篇统一使用这个记号**，不用 $\nu'$ 或 $D_{\mu}\nu$ 之类。
- $\varphi_{h}$ 表示由 $h$ 诱导的泛函 $\varphi_{h}(f)=\int f h\,d\mu$。
- $V'$ 表示赋范空间 $V$ 的对偶空间。
:::


## 9B-5 Radon–Nikodym 定理 / The Radon–Nikodym Theorem

::: {.bi}
Recall the one-directional result already available: if $\mu$ is a (nonnegative) measure, $h\in L^{1}(\mu)$ and $d\nu=h\,d\mu$, then $\nu\ll\mu$ (the first item of Example 9.33). This note proves the **converse**: if $\mu$ is σ-finite, then every complex measure absolutely continuous with respect to $\mu$ has the form $h\,d\mu$.
=== 
先回顾上一章已有的单向结论：若 $\mu$ 是（非负）测度、$h\in L^{1}(\mu)$、$d\nu=h\,d\mu$，则 $\nu\ll\mu$（例 9.33 第一条）。本篇给出**逆命题**：若 $\mu$ 是 σ-有限的，则每个关于 $\mu$ 绝对连续的复测度都是某个 $h\,d\mu$ 的形式。
:::

::: {.bi}
The σ-finiteness hypothesis **cannot be deleted**. Exercise 9B.13 asks for a counterexample; the standard construction is $X=[0,1]$ with $\mathcal{S}$ the Borel σ-algebra, $\mu$ counting measure on $X$ (**not** σ-finite, since the counting measure of an uncountable set is $\infty$), and $\nu=\lambda$ Lebesgue measure. Then $\nu\ll\mu$ (the only $\mu$-null set is $\varnothing$, so the condition holds vacuously), but no $h$ satisfies $\lambda=h\,d\mu$: every singleton has $\mu$-measure $1$, so $\lambda(\{x\})=0=h(x)\cdot1$ forces $h\equiv0$, whence $\lambda=0$, a contradiction.
=== 
σ-有限的假设**不能删**。习题 9B.13 要求给出反例，标准构造是：取 $X=[0,1]$、$\mathcal{S}$ 为 Borel σ-代数、$\mu$ 为计数测度（**不是** σ-有限的，因为不可数集的计数测度是 $\infty$），$\nu=\lambda$ 为 Lebesgue 测度。则 $\nu\ll\mu$（$\mu$ 的零集只有 $\varnothing$，条件空洞成立），但不存在 $h$ 使 $\lambda=h\,d\mu$：因为 $\mu$ 的每个单点集测度为 $1$，故 $\lambda(\{x\})=0=h(x)\cdot1$ 迫使 $h\equiv0$，于是 $\lambda=0$，矛盾。
:::



::: {.callout .theorem head="9.36（Radon–Nikodym 定理 / Radon–Nikodym Theorem）"}
::: {.bi}
Suppose $\mu$ is a (nonnegative) **σ-finite** measure on a measurable space $(X,\mathcal{S})$. Suppose $\nu$ is a complex measure on $(X,\mathcal{S})$ with $\nu\ll\mu$. Then there exists $h\in L^{1}(\mu)$ such that the identity displayed below holds, namely $d\nu=h\,d\mu$.
=== 
设 $\mu$ 是可测空间 $(X,\mathcal{S})$ 上的（非负）**σ-有限**测度。设 $\nu$ 是 $(X,\mathcal{S})$ 上的复测度且 $\nu\ll\mu$。则存在 $h\in L^{1}(\mu)$ 使
$$d\nu=h\,d\mu.$$
:::

:::


::: {.bi}
The book records the history here: the result was first proved by Radon and by Otto Nikodym (1887–1974), while the clever idea of using Hilbert-space techniques in the proof below is due to John von Neumann (1903–1957).
=== 
原书在此说明定理的历史：这个结果最早由 Radon 与 Otto Nikodym（1887–1974）证明；而下面这个证明中「使用 Hilbert 空间技巧」的巧妙想法来自 John von Neumann（1903–1957）。
:::


### 9.36 的证明 / Proof of 9.36

::: {.bi}
The proof relaxes the hypotheses in four layers, reducing each layer to the previous one:
=== 
证明分四层放松假设，逐层化归：
:::

::: {.bi}
1. both $\mu$ and $\nu$ are **finite** (nonnegative) measures — the main battlefield, the von Neumann argument;
2. $\mu$ is σ-finite and $\nu$ is a finite (nonnegative) measure — truncate along $X_{k}\uparrow X$;
3. $\nu$ is a **real measure** — write $\nu=\frac{1}{2}\big[(|\nu|+\nu)-(|\nu|-\nu)\big]$ as a difference of two nonnegative measures;
4. $\nu$ is a **complex measure** — apply the real case to $\operatorname{Re}\nu$ and to $\operatorname{Im}\nu$.
=== 
1. $\mu,\nu$ 都是**有限**（非负）测度 —— 主战场，von Neumann 论证；
2. $\mu$ 是 σ-有限、$\nu$ 是有限（非负）测度 —— 用 $X_{k}\uparrow X$ 截断；
3. $\nu$ 是**实测度** —— 用 $\nu=\frac{1}{2}\big[(|\nu|+\nu)-(|\nu|-\nu)\big]$ 拆成两个非负测度之差；
4. $\nu$ 是**复测度** —— 对 $\operatorname{Re}\nu$ 与 $\operatorname{Im}\nu$ 分别作。
:::



::: {.callout .proof head="证明（9.36）：第 1 层，$\mu$ 与 $\nu$ 都是有限（非负）测度 / Proof of 9.36, layer 1: $\mu$ and $\nu$ finite"}
::: {.bi}
Define $\varphi:L^{2}(\nu+\mu)\to\mathbb{R}$ by (9.37) below, that is, $\varphi(f)=\int f\,d\nu$.
:::


**$\varphi$ is well defined and bounded.** First note that if $f\in L^{2}(\nu+\mu)$ then the chain of estimates (9.38) below holds; the middle inequality applies **Hölder's inequality** (7.9) to the functions $\mathbf{1}$ and $f$ with conjugate exponents $p=p'=2$, giving $\int|f|\cdot1\,d(\nu+\mu)\le\|\mathbf{1}\|_{L^{2}}\|f\|_{L^{2}}=\big((\nu+\mu)(X)\big)^{1/2}\|f\|_{L^{2}}$.

Estimate 9.38 shows that $\int f\,d\nu$ is finite, hence meaningful, for $f\in L^{2}(\nu+\mu)$. Moreover, if two functions in $L^{2}(\nu+\mu)$ differ only on a set of $(\nu+\mu)$-measure $0$, then they differ only on a set of $\nu$-measure $0$ (because $\nu\le\nu+\mu$). Hence $\varphi$ as defined in 9.37 is well defined as a linear functional on $L^{2}(\nu+\mu)$, independently of the choice of representative.

Since $|\varphi(f)|\le\int|f|\,d\nu$, estimate 9.38 shows that $\varphi$ is a **bounded** linear functional on $L^{2}(\nu+\mu)$.

**Apply the Riesz Representation Theorem.** By the **Riesz Representation Theorem** (8.47) there is $g\in L^{2}(\nu+\mu)$ with the displayed identity below, valid for every $f\in L^{2}(\nu+\mu)$. Splitting the right-hand side (the measure $\nu+\mu$ is a sum of two terms and the integral is linear in the measure) and transposing gives (9.39) below, again for every $f\in L^{2}(\nu+\mu)$.

**Squeeze $g$ into $[0,1)$.** Take $f$ to be the characteristic function of $\{x\in X:g(x)\ge1\}$. Then
- the left side of 9.39 is $\int f(1-g)\,d\nu$ with integrand $f(1-g)\le0$ (on the set where $f=1$ we have $g\ge1$, hence $1-g\le0$; where $f=0$ the integrand is $0$), so that left side is $\le0$;
- the right side of 9.39 is $\int fg\,d\mu$ with integrand $fg\ge0$, so that right side is $\ge0$.

One side nonpositive and the other nonnegative, and the two are equal, so both vanish. Hence $\int fg\,d\mu=0$ for this $f$, and since $fg\ge0$ the integrand vanishes $\mu$-a.e., which is the first display below.

Similarly, if $f$ is the characteristic function of $\{x\in X:g(x)<0\}$, then the left side of 9.39 equals $\int f(1-g)\,d\nu\ge0$ (where $f=1$ we have $g<0$, hence $1-g>0$) and the right side equals $\int fg\,d\mu\le0$ (since $fg<0$ where $f=1$). Again both vanish, which is the second display below.

Because $\nu\ll\mu$, the two preceding paragraphs imply the third and fourth displays below. (This is the **only** use of $\nu\ll\mu$ in the whole proof: a $\mu$-null set is also $\nu$-null. Without absolute continuity the argument breaks at this point and the proof collapses.)

We may therefore modify $g$ — for instance by redefining it to be $\frac{1}{2}$ on the two sets just displayed, both of which have $\nu$-measure and $\mu$-measure zero, so that neither side of 9.39 changes — and from now on assume that $0\le g(x)<1$ for all $x\in X$ and that 9.39 holds for all $f\in L^{2}(\nu+\mu)$.

**Build $h=\dfrac{g}{1-g}$.** Since $0\le g<1$, we may define $h:X\to[0,\infty)$ by the display below, namely $h(x)=g(x)/(1-g(x))$.

*The book inserts an important warning here: taking $f=\chi_{E}/(1-g)$ directly in 9.39 would immediately give $\nu(E)=\int_{E}h\,d\mu$, but that $f$ need not lie in $L^{2}(\nu+\mu)$, so one has to be a little more careful.* The careful route is as follows.

Let $E\in\mathcal{S}$. For each $k\in\mathbb{Z}^{+}$ define $f_{k}$ by the displayed truncation: it equals $\chi_{E}/(1-g)$ where that quantity is at most $k$, and $0$ elsewhere. Then $f_{k}\in L^{2}(\nu+\mu)$, since it is bounded by $k$ on $E$ and vanishes off $E$ while $(\nu+\mu)(X)<\infty$. Hence 9.39 gives the next displayed identity. Now let $k\to\infty$ and apply the **Monotone Convergence Theorem** (3.11): the left integrand $f_{k}(1-g)$ increases monotonically to $\chi_{E}\cdot\frac{1-g}{1-g}=\chi_{E}$ on $E$, so the left side tends to $\nu(E)$, while the right integrand $f_{k}g$ increases monotonically to $\frac{g}{1-g}\chi_{E}=h\chi_{E}$, so the right side tends to $\int_{E}h\,d\mu$. This gives (9.40) below.

That is, $d\nu=h\,d\mu$, and layer 1 is proved. Note that $h\in L^{1}(\mu)$: $h\ge0$ and taking $E=X$ above gives $\int_{X}h\,d\mu=\nu(X)<\infty$.

::: {.bi}

=== 
定义 $\varphi:L^{2}(\nu+\mu)\to\mathbb{R}$ 为
$$\varphi(f)=\int f\,d\nu. \tag{9.37}$$
:::


**$\varphi$ 是良定义且有界的。** 先注意若 $f\in L^{2}(\nu+\mu)$，则
$$\int|f|\,d\nu\le\int|f|\,d(\nu+\mu)\le\big(\nu(X)+\mu(X)\big)^{1/2}\|f\|_{L^{2}(\nu+\mu)}<\infty, \tag{9.38}$$
中间的不等号是把 **Hölder 不等式**（7.9）用于函数 $\mathbf{1}$ 与 $f$（指数 $p=p'=2$）：$\int|f|\cdot1\,d(\nu+\mu)\le\|\mathbf{1}\|_{L^{2}}\|f\|_{L^{2}}=\big((\nu+\mu)(X)\big)^{1/2}\|f\|_{L^{2}}$。

9.38 说明 $\int f\,d\nu$ 对 $f\in L^{2}(\nu+\mu)$ 有意义（有限）。此外，若 $L^{2}(\nu+\mu)$ 中两个函数只在 $(\nu+\mu)$-测度 $0$ 的集合上不同，则它们也只在 $\nu$-测度 $0$ 的集合上不同（因为 $\nu\le\nu+\mu$）。故 9.37 定义的 $\varphi$ 作为 $L^{2}(\nu+\mu)$ 上的线性泛函是良定义的（不依赖代表元的选取）。

因为 $|\varphi(f)|\le\int|f|\,d\nu$，9.38 说明 $\varphi$ 是 $L^{2}(\nu+\mu)$ 上的**有界**线性泛函。

**用 Riesz 表示定理。** 由 **Riesz 表示定理**（8.47），存在 $g\in L^{2}(\nu+\mu)$ 使
$$\int f\,d\nu=\int f g\,d(\nu+\mu)$$
对一切 $f\in L^{2}(\nu+\mu)$ 成立。把右端拆开（$\nu+\mu$ 是两项之和，积分对测度线性），移项得
$$\int f(1-g)\,d\nu=\int f g\,d\mu \tag{9.39}$$
对一切 $f\in L^{2}(\nu+\mu)$ 成立。

**把 $g$ 夹到 $[0,1)$ 里。** 若 $f$ 取为 $\{x\in X:g(x)\ge1\}$ 的特征函数，则
- 9.39 左端 $=\int f(1-g)\,d\nu$，而被积函数 $f(1-g)\le0$（在 $f=1$ 处 $g\ge1$，故 $1-g\le0$；在 $f=0$ 处被积函数为 $0$），故左端 $\le0$；
- 9.39 右端 $=\int fg\,d\mu$，而被积函数 $fg\ge0$，故右端 $\ge0$。

两端一负一正且相等，只能都为 $0$。于是 $\int fg\,d\mu=0$ 对 $f=\chi_{\{g\ge1\}}$ 成立，而 $fg\ge0$，故被积函数 $\mu$-a.e. 为零，即
$$\mu\big(\{x\in X:g(x)\ge1\}\big)=0.$$

同理，若 $f$ 取为 $\{x\in X:g(x)<0\}$ 的特征函数，则 9.39 左端 $=\int f(1-g)\,d\nu\ge0$（此时 $f=1$ 处 $g<0$，故 $1-g>0$），右端 $=\int fg\,d\mu\le0$（$fg<0$ 在 $f=1$ 处）。两端一正一负且相等，只能都为 $0$，故
$$\mu\big(\{x\in X:g(x)<0\}\big)=0.$$

因为 $\nu\ll\mu$，上面两段蕴含
$$\nu\big(\{x\in X:g(x)\ge1\}\big)=0,\qquad \nu\big(\{x\in X:g(x)<0\}\big)=0.$$
（这里用到 $\nu\ll\mu$ 的**唯一**一次：$\mu$ 的零集也是 $\nu$ 的零集。若没有绝对连续性，这一步断掉，整个证明失效。）

于是我们可以修改 $g$（例如把 $g$ 在两个集合上重新定义为 $\frac{1}{2}$；这两个集合的 $\nu$-测度与 $\mu$-测度都是 $0$，故不改变 9.39 的任何一边），并从现在起假设
$$0\le g(x)<1\qquad\text{对一切}\ x\in X,$$
且 9.39 对一切 $f\in L^{2}(\nu+\mu)$ 成立。

**构造 $h=\dfrac{g}{1-g}$。** 由 $0\le g<1$，可以定义 $h:X\to[0,\infty)$ 为
$$h(x)=\frac{g(x)}{1-g(x)}.$$

*（原书在此有一条重要提醒：若直接在 9.39 中取 $f=\chi_{E}/(1-g)$，会立刻得到 $\nu(E)=\int_{E}h\,d\mu$；但 $f$ 可能不在 $L^{2}(\nu+\mu)$ 里，所以必须更小心。）* 严格做法如下。

设 $E\in\mathcal{S}$。对每个 $k\in\mathbb{Z}^{+}$，令
$$f_{k}(x)=\begin{cases}\dfrac{\chi_{E}(x)}{1-g(x)}, & \text{若}\ \dfrac{\chi_{E}(x)}{1-g(x)}\le k,\\[2mm] 0,&\text{否则}.\end{cases}$$
则 $f_{k}\in L^{2}(\nu+\mu)$：它在 $E$ 上被 $k$ 界住、在 $E$ 外为 $0$，而 $(\nu+\mu)(X)<\infty$。于是 9.39 给出
$$\int f_{k}(1-g)\,d\nu=\int f_{k}g\,d\mu.$$
现在令 $k\to\infty$ 并使用**单调收敛定理**（3.11）。左端被积函数 $f_{k}(1-g)$ 单调递增到 $\chi_{E}\cdot\frac{1-g}{1-g}=\chi_{E}$（在 $E$ 上），故左端 $\to\nu(E)$；右端被积函数 $f_{k}g$ 单调递增到 $\frac{g}{1-g}\chi_{E}=h\chi_{E}$，故右端 $\to\int_{E}h\,d\mu$。于是
$$\int_{E}1\,d\nu=\int_{E}h\,d\mu. \tag{9.40}$$

即 $d\nu=h\,d\mu$。第 1 层证完（注意 $h\in L^{1}(\mu)$：$h\ge0$ 且在上面取 $E=X$ 得 $\int_{X}h\,d\mu=\nu(X)<\infty$）。$\blacksquare$
:::



::: {.callout .tip head="为什么 $h=\frac{g}{1-g}$ 而不是 $g$ / Why $h=\frac{g}{1-g}$ and not $g$"}
::: {.bi}
Start from 9.39. If the $d\nu$ on the left is to be replaced by $d\mu$, one would need $\frac{d\nu}{d\mu}$; formally write 9.39 as the first display below, valid for every $f$, so that the identity in the second display must hold. That is where $h$ comes from. The inequality $1-g>0$ is exactly why $g$ had to be squeezed into $[0,1)$ — **if $g$ could reach $1$ the denominator would vanish and $h$ would blow up.** And the reason $g$ may be redefined arbitrarily on $\{g\ge1\}$ is that this set is at once a $\mu$-null set and a $\nu$-null set.
:::


For comparison: skipping the Hilbert-space argument and "solving the equation" directly amounts to solving an integral equation; von Neumann's device turns it into "find $g$ representing the functional" and settles it in one stroke by the Riesz Representation Theorem. **This is the paradigm of the functional-analytic linearization of an analysis problem.**

::: {.bi}

=== 
从 9.39 出发：$\int f(1-g)\,d\nu=\int fg\,d\mu$。若想把左端的 $d\nu$ 换成 $d\mu$，需要有 $\frac{d\nu}{d\mu}$；形式上把 9.39 写成
$$\int f(1-g)\frac{d\nu}{d\mu}\,d\mu=\int fg\,d\mu,$$
对一切 $f$ 成立，故 $(1-g)\frac{d\nu}{d\mu}=g$，即
$$\frac{d\nu}{d\mu}=\frac{g}{1-g}.$$
这就是 $h$ 的来源。$1-g>0$ 这个不等式正是前面把 $g$ 夹到 $[0,1)$ 的用处——**若 $g$ 能取到 $1$，分母为零，$h$ 爆掉。** 而 $g$ 在 $\{g\ge1\}$ 上的值之所以能随便改，是因为那个集合同时是 $\mu$-零集与 $\nu$-零集。
:::


对比一下：如果不做 Hilbert 空间论证而直接「解方程」，就是在解一个积分方程；von Neumann 的做法把它变成「找 $g$ 表示泛函」，用 Riesz 表示定理一步到位。**这是泛函方法把分析问题线性化的范例。**
:::



::: {.callout .warning head="9.38 中 Hölder 的用法容易写错 / The Hölder step in 9.38 is easy to get wrong"}
::: {.bi}
A common error is to write $\int|f|\,d(\nu+\mu)\le(\nu+\mu)(X)\|f\|_{\infty}$. That is valid only for $f\in L^{\infty}$, whereas here $f$ is merely in $L^{2}$. The correct step is Hölder with $p=p'=2$, displayed below. The exponents must be $2$ and $2$, never $1$ and $\infty$. This also explains why the whole proof is carried out in $L^{2}$ rather than in $L^{1}$: only $L^{2}$ has an inner product, and only an inner product makes the Riesz Representation Theorem available.
=== 
常见错误是写 $\int|f|\,d(\nu+\mu)\le(\nu+\mu)(X)\|f\|_{\infty}$。这只在 $f\in L^{\infty}$ 时有效，而 $f$ 只在 $L^{2}$ 里。正确做法是 Hölder（$p=p'=2$）：
$$\int|f|\cdot\mathbf{1}\,d(\nu+\mu)\le\Big(\int|f|^{2}d(\nu+\mu)\Big)^{1/2}\Big(\int\mathbf{1}^{2}d(\nu+\mu)\Big)^{1/2}=\|f\|_{L^{2}}\big((\nu+\mu)(X)\big)^{1/2}.$$
指数必须是 $2$ 与 $2$，不能是 $1$ 与 $\infty$。这也解释了为什么整个证明要在 $L^{2}$ 而不是 $L^{1}$ 上做：$L^{2}$ 有内积，才能用 Riesz 表示。
:::

:::



::: {.callout .proof head="证明（9.36）：第 2–4 层，σ-有限、实测度、复测度 / Proof of 9.36, layers 2–4: σ-finite, real and complex"}
::: {.bi}
**Layer 2: relax the hypothesis on $\mu$ to σ-finiteness.** Then there is an increasing sequence $X_{1}\subseteq X_{2}\subseteq\cdots$ of sets in $\mathcal{S}$ with $\bigcup_{k=1}^{\infty}X_{k}=X$ and $\mu(X_{k})<\infty$ for every $k\in\mathbb{Z}^{+}$.
:::


For $k\in\mathbb{Z}^{+}$ let $\nu_{k}$ and $\mu_{k}$ denote the **restrictions** of $\nu$ and $\mu$ to the σ-algebra on $X_{k}$ consisting of those sets in $\mathcal{S}$ that are subsets of $X_{k}$. Then $\nu_{k}\ll\mu_{k}$ (if $\mu_{k}(E)=0$ then $\mu(E)=0$, hence $\nu_{k}(E)=\nu(E)=0$). By layer 1 there is a nonnegative $h_{k}\in L^{1}(\mu_{k})$ with the displayed identity, namely $d\nu_{k}=h_{k}\,d\mu_{k}$.

**Consistency.** If $j<k$, then for every $E\in\mathcal{S}$ with $E\subseteq X_{j}$ the displayed equality of integrals holds, so the next display follows; otherwise the two integrals would differ on a set of positive measure, a contradiction.

Hence there is an $\mathcal{S}$-measurable $h:X\to[0,\infty)$ with the displayed vanishing of $h-h_{k}$ on each $X_{k}$, for every $k\in\mathbb{Z}^{+}$. (Construction: on $X_{k}\setminus X_{k-1}$ take the values of $h_{k}$, and extend arbitrarily on the null sets.) The **Monotone Convergence Theorem** (3.11) now proves that 9.40 holds for every $E\in\mathcal{S}$: replace $E$ by $E\cap X_{k}$ and let $k$ increase monotonically. Hence $d\nu=h\,d\mu$, and layer 2 is proved, with $\nu$ still a finite nonnegative measure.

**Layer 3: relax $\nu$ to a real measure.** The measure $\nu$ equals one half of the difference of the two nonnegative (finite) measures $|\nu|+\nu$ and $|\nu|-\nu$, as displayed. (Check: the halved difference is $\frac{1}{2}[2\nu]=\nu$. Both objects in the brackets are nonnegative measures, because $|\nu|\pm\nu\ge0$ set by set — for the plus sign from $\nu(E)\ge-|\nu|(E)$, for the minus sign from $\nu(E)\le|\nu|(E)$.)

Both $|\nu|+\nu$ and $|\nu|-\nu$ are absolutely continuous with respect to $\mu$: if $\mu(E)=0$ then $\nu(E)=0$ (since $\nu\ll\mu$), hence $|\nu|(E)=0$ (the third item of Example 9.33 in note 502), and so $(\left|\nu\right|\pm\nu)(E)=0$.

By layer 2, applied to nonnegative finite measures, there exist $h^{+},h^{-}\in L^{1}(\mu)$ with the displayed identities $d(|\nu|+\nu)=h^{+}d\mu$ and $d(|\nu|-\nu)=h^{-}d\mu$. Taking $h=\frac{1}{2}(h^{+}-h^{-})\in L^{1}(\mu)$ gives $d\nu=h\,d\mu$, and layer 3 is proved.

**Layer 4: relax $\nu$ to a complex measure.** If $\nu$ is a complex measure, apply layer 3 to the real measures $\operatorname{Re}\nu$ and $\operatorname{Im}\nu$ (both $\ll\mu$: if $\mu(E)=0$ then $\nu(E)=0$, hence both parts vanish), obtaining $h_{\operatorname{Re}},h_{\operatorname{Im}}\in L^{1}(\mu)$ with the displayed identities. Taking $h=h_{\operatorname{Re}}+i\,h_{\operatorname{Im}}\in L^{1}(\mu)$ gives $d\nu=h\,d\mu$, and everything is proved.

::: {.bi}

=== 
**第 2 层：把关于 $\mu$ 的假设放松到 σ-有限。** 此时存在 $\mathcal{S}$ 中的递增序列 $X_{1}\subseteq X_{2}\subseteq\cdots$ 使 $\bigcup_{k=1}^{\infty}X_{k}=X$ 且 $\mu(X_{k})<\infty$ 对每个 $k\in\mathbb{Z}^{+}$。
:::


对 $k\in\mathbb{Z}^{+}$，令 $\nu_{k}$ 与 $\mu_{k}$ 分别表示 $\nu$ 与 $\mu$ 在「$X_{k}$ 上由 $\mathcal{S}$ 中 $X_{k}$ 的子集构成的 σ-代数」上的**限制**。则 $\nu_{k}\ll\mu_{k}$（若 $\mu_{k}(E)=0$ 则 $\mu(E)=0$，故 $\nu_{k}(E)=\nu(E)=0$）。由已证的第 1 层，存在非负函数 $h_{k}\in L^{1}(\mu_{k})$ 使
$$d\nu_{k}=h_{k}\,d\mu_{k}.$$

**一致性。** 若 $j<k$，则对每个满足 $E\subseteq X_{j}$ 的 $E\in\mathcal{S}$，
$$\int_{E}h_{j}\,d\mu=\nu(E)=\int_{E}h_{k}\,d\mu,$$
于是
$$\mu\big(\{x\in X_{j}:h_{j}(x)\neq h_{k}(x)\}\big)=0.$$
（若不然，在那个人正测度集合上两者的积分不同，矛盾。）

因此存在 $\mathcal{S}$-可测函数 $h:X\to[0,\infty)$ 使
$$\mu\big(\{x\in X_{k}:h(x)\neq h_{k}(x)\}\big)=0$$
对每个 $k\in\mathbb{Z}^{+}$ 成立。（构造：在 $X_{k}\setminus X_{k-1}$ 上取 $h_{k}$ 的值，零集上随便补。）现在可以用**单调收敛定理**（3.11）证明 9.40 对每个 $E\in\mathcal{S}$ 成立：把 $E$ 换成 $E\cap X_{k}$，两边对 $k$ 单调递增地取极限即可。于是 $d\nu=h\,d\mu$，第 2 层证完（此时 $\nu$ 仍是有限非负测度）。

**第 3 层：把 $\nu$ 放松到实测度。** 测度 $\nu$ 等于两个非负（有限）测度 $|\nu|+\nu$ 与 $|\nu|-\nu$ 之差的**一半**：
$$\nu=\frac{1}{2}\Big[\big(|\nu|+\nu\big)-\big(|\nu|-\nu\big)\Big].$$
（验证：$\frac{1}{2}[(|\nu|+\nu)-(|\nu|-\nu)]=\frac{1}{2}[2\nu]=\nu$。两个括号内的对象都是非负测度，因为 $|\nu|\pm\nu\ge0$ 逐集合成立——对 $+$ 号由 $\nu(E)\ge-|\nu|(E)$，对 $-$ 号由 $\nu(E)\le|\nu|(E)$。）

而 $|\nu|+\nu$ 与 $|\nu|-\nu$ 都关于 $\mu$ 绝对连续：若 $\mu(E)=0$ 则 $\nu(E)=0$（因 $\nu\ll\mu$），故 $|\nu|(E)=0$（502 篇例 9.33 第三条），于是 $(\left|\nu\right|\pm\nu)(E)=0$。

由第 2 层（用于非负有限测度），存在 $h^{+},h^{-}\in L^{1}(\mu)$ 使
$$d\big(|\nu|+\nu\big)=h^{+}d\mu,\qquad d\big(|\nu|-\nu\big)=h^{-}d\mu.$$
取
$$h=\frac{1}{2}\big(h^{+}-h^{-}\big)\in L^{1}(\mu),$$
则 $d\nu=h\,d\mu$。第 3 层证完。

**第 4 层：把 $\nu$ 放松到复测度。** 若 $\nu$ 是复测度，把第 3 层的结果用于实测度 $\operatorname{Re}\nu$ 与 $\operatorname{Im}\nu$（两者都 $\ll\mu$：若 $\mu(E)=0$ 则 $\nu(E)=0$，故实部虚部都为 $0$），得到 $h_{\operatorname{Re}},h_{\operatorname{Im}}\in L^{1}(\mu)$ 使
$$d(\operatorname{Re}\nu)=h_{\operatorname{Re}}\,d\mu,\qquad d(\operatorname{Im}\nu)=h_{\operatorname{Im}}\,d\mu.$$
取
$$h=h_{\operatorname{Re}}+i\,h_{\operatorname{Im}}\in L^{1}(\mu),$$
则 $d\nu=h\,d\mu$。全部证完。$\blacksquare$
:::



::: {.callout .tip head="四层化归的模板 / The four-layer template"}
::: {.bi}
The pattern "finite and nonnegative first, then σ-finite, then real, then complex" recurs throughout measure theory (compare the proofs in [203 控制收敛定理](203-控制收敛定理.html) and [402 乘积测度](402-乘积测度.html)). Its value: **the hardest step is performed once, in the best possible case**, and the other three layers are mechanical transport.
:::


The transport tools, layer by layer:
- layer 2: truncation $X_{k}\uparrow X$ plus the Monotone Convergence Theorem (glue the finite-measure conclusion into a σ-finite one);
- layer 3: write the real measure as a difference of two nonnegative measures (a variant of the Jordan decomposition: $|\nu|\pm\nu$ is used instead of $\nu^{\pm}$, equally effective but requiring no Hahn decomposition);
- layer 4: separate real and imaginary parts.

Note that $|\nu|\pm\nu$ in layer 3 differs from $\nu^{\pm}$ in 9.30 only by a factor $2$ and a translation, since $\nu^{+}=\frac{|\nu|+\nu}{2}$ and $\nu^{-}=\frac{|\nu|-\nu}{2}$. **So layer 3 is really "apply layer 2 to the two components of the Jordan decomposition".**

::: {.bi}

=== 
这个「先做有限非负，再 σ-有限，再实，再复」的四层结构在测度论里反复出现（对照 [203 控制收敛定理](203-控制收敛定理.html) 与 [402 乘积测度](402-乘积测度.html) 的证明）。它的价值在于：**最难的一步只在最好的情形下做一次**，其余三层都是机械的搬运。
:::


每层的搬运工具：
- 第 2 层：截断 $X_{k}\uparrow X$ + 单调收敛定理（把有限测度结论拼成 σ-有限结论）；
- 第 3 层：把实测度写成两个非负测度之差（Jordan 分解的变体：这里用 $|\nu|\pm\nu$ 而不是 $\nu^{\pm}$，效果相同但不需要 Hahn 分解）；
- 第 4 层：实部虚部分离。

注意第 3 层用的 $|\nu|\pm\nu$ 与 9.30 的 $\nu^{\pm}$ 只差一个因子 $2$ 与一个平移：$\nu^{+}=\frac{|\nu|+\nu}{2}$、$\nu^{-}=\frac{|\nu|-\nu}{2}$。**所以第 3 层本质上就是「对 Jordan 分解的两个分量分别用第 2 层」。**
:::


### 导数的唯一性与记号 / Uniqueness of the derivative, and notation

::: {.bi}
The function $h$ produced by the theorem is unique up to arbitrary modification on sets of $\mu$-measure $0$. If $h$ is regarded as an element of $L^{1}(\mu)$ rather than as a function, then the choice of $h$ is **unique**.
=== 
定理给出的 $h$ 在「$\mu$-测度 $0$ 的集合上任意改动」这个意义下唯一。若把 $h$ 看成 $L^{1}(\mu)$ 的元素（而不是 $L^{1}(\mu)$ 中的函数），则 $h$ 的选取是**唯一**的。
:::

::: {.bi}
When $d\nu=h\,d\mu$, some authors write $h$ as displayed below and call $h$ the **Radon–Nikodym derivative** of $\nu$ with respect to $\mu$. This note uses that notation throughout.
=== 
当 $d\nu=h\,d\mu$ 时，有些作者把 $h$ 记作
$$h=\frac{d\nu}{d\mu},$$
并称 $h$ 为 $\nu$ 关于 $\mu$ 的 **Radon–Nikodym 导数**（Radon–Nikodym derivative）。本笔记全篇采用这个记号。
:::



::: {.callout .warning head="$\dfrac{d\nu}{d\mu}$ 不是「除法」 / The derivative is not a quotient"}
::: {.bi}
The notation is an **analogy**, not an operation: $\nu$ and $\mu$ are measures and cannot be divided. The meaning is fixed entirely by $d\nu=h\,d\mu$, that is, "$h$ is the function for which $\nu(E)=\int_{E}h\,d\mu$ holds for every $E$".
:::


The analogy is nevertheless very useful, because it **genuinely** obeys the chain rule and the inverse-function rule, under suitable hypotheses, as displayed below: the derivative of $\nu$ with respect to $\mu$ factors through $\rho$, and the derivative of $\mu$ with respect to $\nu$ is the reciprocal of that of $\nu$ with respect to $\mu$. The first identity is verified by writing $d\nu=\frac{d\nu}{d\rho}d\rho=\frac{d\nu}{d\rho}\frac{d\rho}{d\mu}d\mu$ and invoking uniqueness; the second follows the idea of Exercise 9B.9 and needs $\frac{d\nu}{d\mu}>0$ $\mu$-a.e.

The chain rule is the entire algebraic basis of [702 重要性采样与测度变换](702-重要性采样与测度变换.html): $\frac{dP}{dQ}=\frac{dP}{dR}\frac{dR}{dQ}$ says that a change of sampling strategy may be carried out in two steps.

::: {.bi}

=== 
这个记号是**类比**，不是运算。$\nu$ 与 $\mu$ 是测度，不能相除。它的意义完全由 $d\nu=h\,d\mu$ 定义，即「$h$ 是那个使 $\nu(E)=\int_{E}h\,d\mu$ 对一切 $E$ 成立的函数」。
:::


但这个类比非常好用，因为它**真的**满足链式法则与反函数法则（在适当条件下）：
$$\frac{d\nu}{d\mu}=\frac{d\nu}{d\rho}\cdot\frac{d\rho}{d\mu}\quad(\mu\text{-a.e.}),\qquad \frac{d\mu}{d\nu}=\left(\frac{d\nu}{d\mu}\right)^{-1}\quad(\nu\text{-a.e.},\ \text{当}\ \mu\ll\nu\ \text{且两者}\ \sigma\text{-有限}).$$
第一条的验证：$d\nu=\frac{d\nu}{d\rho}d\rho=\frac{d\nu}{d\rho}\frac{d\rho}{d\mu}d\mu$，由唯一性即得。第二条见习题 9B.9 的思路（需要 $\frac{d\nu}{d\mu}>0$ $\mu$-a.e.）。

链式法则是 [702 重要性采样与测度变换](702-重要性采样与测度变换.html) 的全部代数基础：$\frac{dP}{dQ}=\frac{dP}{dR}\frac{dR}{dQ}$ 就是「采样策略可以分两步换」。
:::


### 9.41：符号函数的存在性（$|h|=1$）/ 9.41: existence of a sign function

::: {.bi}
The next result is a handsome corollary of the Radon–Nikodym Theorem. In one sentence: **every complex measure equals its total variation measure multiplied by a function of modulus identically $1$.** In other words $\nu$ and $|\nu|$ differ only by a "phase" — in the real case, only by a "sign".
=== 
下一个结果是 RN 定理的一个漂亮推论。它的内容可以用一句话概括：**任何复测度都等于「它的全变差测度」乘以一个模长恒为 $1$ 的函数**。也就是说，$\nu$ 与 $|\nu|$ 只差一个「相位」（实测度情形下只差一个「符号」）。
:::



::: {.callout .theorem head="9.41（若 $\nu$ 是复测度，则 $d\nu=h\,d|\nu|$，其中 $|h(x)|=1$ / $d\nu=h\,d|\nu|$ with $|h|=1$）"}
::: {.bi}
(a) Suppose $\nu$ is a real measure on a measurable space $(X,\mathcal{S})$. Then there is an $\mathcal{S}$-measurable function $h:X\to\{-1,1\}$ with the displayed identity $d\nu=h\,d|\nu|$.
(b) Suppose $\nu$ is a complex measure on a measurable space $(X,\mathcal{S})$. Then there is an $\mathcal{S}$-measurable function $h:X\to\{z\in\mathbb{C}:|z|=1\}$ with the displayed identity $d\nu=h\,d|\nu|$.
=== 
(a) 设 $\nu$ 是可测空间 $(X,\mathcal{S})$ 上的实测度。则存在 $\mathcal{S}$-可测函数 $h:X\to\{-1,1\}$ 使
$$d\nu=h\,d|\nu|.$$
(b) 设 $\nu$ 是可测空间 $(X,\mathcal{S})$ 上的复测度。则存在 $\mathcal{S}$-可测函数 $h:X\to\{z\in\mathbb{C}:|z|=1\}$ 使
$$d\nu=h\,d|\nu|.$$
:::

:::



::: {.callout .proof head="证明 / Proof"}
::: {.bi}
Because $\nu\ll|\nu|$ (the third item of Example 9.33 in note 502: $|\nu|(E)=0$ forces $\nu$ to vanish on every measurable subset of $E$), the **Radon–Nikodym Theorem** (9.36, with $\mu=|\nu|$, which is finite by 9.17 and hence σ-finite) provides $h\in L^{1}(|\nu|)$ — real valued if $\nu$ is a real measure — with the displayed identity $d\nu=h\,d|\nu|$.
:::


Now apply **9.10** to that identity: $d\nu=h\,d|\nu|$ means $\nu=h\,d|\nu|$, so the total variation measure of $\nu$ is that of $h\,d|\nu|$, which is the next display, namely $d|\nu|=|h|\,d|\nu|$. Hence $|h|=1$ almost everywhere with respect to $|\nu|$.

(Detail: by 9.10, $|\nu|(E)=\int_{E}|h|\,d|\nu|$ for every $E$, so $\int_{E}(1-|h|)\,d|\nu|=0$ for every $E$; taking $E=\{1-|h|>0\}$ and $E=\{1-|h|<0\}$ shows both sets are $|\nu|$-null, hence $|h|=1$ $|\nu|$-a.e.)

Finally redefine $h$ to be $1$ on the set $\{x\in X:|h(x)|\neq1\}$. That set is $|\nu|$-null, the redefinition leaves $d\nu=h\,d|\nu|$ unchanged, and afterwards $|h|\equiv1$ holds everywhere.

::: {.bi}

=== 
因为 $\nu\ll|\nu|$（502 篇例 9.33 第三条：$|\nu|(E)=0$ 蕴含 $\nu$ 在 $E$ 的一切可测子集上为零），**Radon–Nikodym 定理**（9.36，取 $\mu=|\nu|$，它是有限测度由 9.17，故 σ-有限）告诉我们存在 $h\in L^{1}(|\nu|)$（若 $\nu$ 是实测度则 $h$ 可取实值）使
$$d\nu=h\,d|\nu|.$$
现在把 **9.10** 用于这个等式：$d\nu=h\,d|\nu|$ 意味着 $\nu=h\,d|\nu|$，于是
$$d|\nu|=|h|\,d|\nu|,$$
即 $|h|=1$ 关于 $|\nu|$ 几乎处处成立。
（细节：由 9.10，$|\nu|(E)=\int_{E}|h|\,d|\nu|$ 对一切 $E$ 成立，故 $\int_{E}(1-|h|)\,d|\nu|=0$ 对一切 $E$；取 $E=\{1-|h|>0\}$ 与 $E=\{1-|h|<0\}$ 得两个集合都是 $|\nu|$-零集，故 $|h|=1$ $|\nu|$-a.e.。）
:::


最后把 $h$ 在集合 $\{x\in X:|h(x)|\neq1\}$ 上重新定义为 $1$。这个集合是 $|\nu|$-零集，改动不改变 $d\nu=h\,d|\nu|$，且改动后 $|h|\equiv1$ 处处成立。$\blacksquare$
:::



::: {.callout .tip head="三种等价路径：Hahn、RN、Jordan 可以互相推导 / Three equivalent routes"}
::: {.bi}
After 9.41 the book offers a set of very instructive remarks.
:::


**(i) Part (a) of 9.41 follows directly from the Hahn decomposition.** In 9.23 take $h=\chi_{A}-\chi_{B}$. Verification: for $E\in\mathcal{S}$ the first display below holds, namely the integral of $h$ over $E$ equals $|\nu|(E\cap A)-|\nu|(E\cap B)$. But by Step 3 of 9.30 ($|\nu|=\nu^{+}+\nu^{-}$) and the definitions of $\nu^{\pm}$, one has $|\nu|(E\cap A)=\nu^{+}(E)$ and $|\nu|(E\cap B)=\nu^{-}(E)$, so that display equals $\nu^{+}(E)-\nu^{-}(E)=\nu(E)$. Hence $h=\chi_{A}-\chi_{B}$ is the required function.

**(ii) Conversely, the Hahn Decomposition Theorem can be reproved from 9.41(a).** Take $A$ and $B$ as displayed below, namely the sets where $h=1$ and where $h=-1$. Then $A\cup B=X$ and $A\cap B=\varnothing$ (because $h$ only takes the values $\pm1$). If $E\subseteq A$, the next display gives $\nu(E)=|\nu|(E)\ge0$; if $E\subseteq B$, the display after that gives $\nu(E)=-|\nu|(E)\le0$. All three requirements hold.

**(iii) The Jordan Decomposition Theorem (9.30) can also be reproved from 9.41(a).** Take $\nu^{+}$ and $\nu^{-}$ as displayed below, namely the measures with densities $\chi_{\{h=1\}}$ and $\chi_{\{h=-1\}}$ with respect to $|\nu|$. Then $\nu^{+},\nu^{-}$ are finite nonnegative measures, $\nu=\nu^{+}-\nu^{-}$ (because $h=\chi_{\{h=1\}}-\chi_{\{h=-1\}}$), and $\nu^{+}\perp\nu^{-}$ (they live on disjoint sets).

**These remarks show that the Hahn decomposition, the Jordan decomposition, the Radon–Nikodym Theorem and 9.41 are logically results of the same level**: any one of them yields the others. The book's choice — Hahn first (pure measure theory, no Hilbert space), then Jordan, then Lebesgue, and Radon–Nikodym last (using Hilbert space) — is a pedagogical arrangement rather than a logical necessity.

For a learner, **the very fact that all four routes work is the most important information**: it shows that "the structure of signed measures" can be entered from four different directions, and which direction is handiest depends on the tools you already hold.

::: {.bi}

=== 
原书在 9.41 之后给出了一组非常有启发性的评注：
:::


**(i) 9.41(a) 可以由 Hahn 分解直接得到。** 在 9.23 中取 $h=\chi_{A}-\chi_{B}$。验证：对 $E\in\mathcal{S}$，
$$\int_{E}h\,d|\nu|=\int_{E\cap A}1\,d|\nu|-\int_{E\cap B}1\,d|\nu|=|\nu|(E\cap A)-|\nu|(E\cap B).$$
而由 9.30 的第三步（$|\nu|=\nu^{+}+\nu^{-}$）与 $\nu^{\pm}$ 的定义，$|\nu|(E\cap A)=\nu^{+}(E)$、$|\nu|(E\cap B)=\nu^{-}(E)$，故上式 $=\nu^{+}(E)-\nu^{-}(E)=\nu(E)$。所以 $h=\chi_{A}-\chi_{B}$ 就是所要的函数。

**(ii) 反过来，Hahn 分解定理可以由 9.41(a) 重新证明。** 取
$$A=\{x\in X:h(x)=1\},\qquad B=\{x\in X:h(x)=-1\}.$$
则 $A\cup B=X$、$A\cap B=\varnothing$（因为 $h$ 只取 $\pm1$）。若 $E\subseteq A$，则
$$\nu(E)=\int_{E}h\,d|\nu|=\int_{E}1\,d|\nu|=|\nu|(E)\ge0;$$
若 $E\subseteq B$，则 $\nu(E)=\int_{E}(-1)\,d|\nu|=-|\nu|(E)\le0$。三条全部满足。

**(iii) Jordan 分解定理（9.30）也可以由 9.41(a) 重新证明。** 取
$$\nu^{+}=\chi_{\{x\in X:h(x)=1\}}\,d|\nu|,\qquad \nu^{-}=\chi_{\{x\in X:h(x)=-1\}}\,d|\nu|.$$
则 $\nu^{+},\nu^{-}$ 是有限非负测度，$\nu=\nu^{+}-\nu^{-}$（因为 $h=\chi_{\{h=1\}}-\chi_{\{h=-1\}}$），且 $\nu^{+}\perp\nu^{-}$（两者活在不交的集合上）。

**这组评注说明：Hahn 分解、Jordan 分解、RN 定理、9.41 四件事在逻辑上是同一个层次的结果**，任取其一都可以推出其余。原书选择先证 Hahn（纯测度论、无 Hilbert 空间），再证 Jordan，再证 Lebesgue 分解，最后证 RN（用 Hilbert 空间），是教学上的安排而非逻辑必然。

对学习者而言，**四条路径都能走通这件事本身就是最重要的信息**：它说明「符号测度的结构」这一件事可以从四个不同角度切入，哪个角度最方便取决于你手上已有什么工具。
:::



::: {.callout .warning head="$h$ 在 $\{|\nu|=0\}$ 上可以任意取值 / $h$ is arbitrary where $|\nu|=0$"}
::: {.bi}
The function $h$ of 9.41 is unique only almost everywhere with respect to $|\nu|$. On a $|\nu|$-null set $h$ may be changed at will (including to values of modulus different from $1$) without affecting $d\nu=h\,d|\nu|$. The book's "redefine $h$ to be $1$" is only there to make the statement "$h:X\to\{|z|=1\}$" hold **everywhere** rather than merely a.e.
:::


The engineering counterpart: in directions where radiance vanishes, "phase" or "sign" carries no physical meaning and any value will do. **Only where $|\nu|$ is nonzero is $h$ observable.**

::: {.bi}

=== 
9.41 的 $h$ 只在 $|\nu|$-a.e. 意义下唯一。在 $|\nu|$-零集上 $h$ 可以随便改（包括改成模长不为 $1$ 的值），这不影响 $d\nu=h\,d|\nu|$。原书的「把 $h$ 改成 $1$」只是为了让陈述「$h:X\to\{|z|=1\}$」在**处处**成立，而非仅在 a.e. 意义下成立。
:::


工程上的对应：在辐射度为 $0$ 的方向上，「相位」或「符号」没有物理意义，任何取值都可以。**只有 $|\nu|$ 非零的地方，$h$ 才是可观测的。**
:::

## 9B-6 $L^{p}(\mu)$ 的对偶空间 / The Dual Space of $L^{p}(\mu)$

::: {.bi}
Recall that the **dual space** of a normed vector space $V$ is the Banach space of bounded linear functionals on $V$, denoted $V'$; and recall that for $1\le p\le\infty$ the **dual exponent** $p'$ is defined by the equation displayed below, with the conventions $1'=\infty$ and $\infty'=1$. The dual space of $\ell^{p}$ can be identified with $\ell^{p'}$ for $1\le p<\infty$, as shown in 7.26 of the book.
=== 
回忆赋范向量空间 $V$ 的**对偶空间**是 $V$ 上有界线性泛函构成的 Banach 空间，记作 $V'$；并回忆若 $1\le p\le\infty$，则**对偶指数** $p'$ 由方程
$$\frac{1}{p}+\frac{1}{p'}=1$$
定义（约定 $1'=\infty$、$\infty'=1$）。$\ell^{p}$ 的对偶空间可以等同于 $\ell^{p'}$（$1\le p<\infty$），见原书 7.26。
:::

::: {.bi}
We now prove the corresponding result for an arbitrary (nonnegative) measure, identifying the dual space of $L^{p}(\mu)$ with $L^{p'}(\mu)$, with the mild restriction that $\mu$ be σ-finite when $p=1$. When $\mu$ is counting measure on $\mathbb{Z}^{+}$, this new result reduces to the old one about $\ell^{p}$.
=== 
现在证明任意（非负）测度的对应结果：把 $L^{p}(\mu)$ 的对偶空间等同于 $L^{p'}(\mu)$（当 $p=1$ 时对 $\mu$ 附加 σ-有限这个温和限制）。当 $\mu$ 是 $\mathbb{Z}^{+}$ 上的计数测度时，这个新结果退化为关于 $\ell^{p}$ 的旧结果。
:::

::: {.bi}
For $1<p<\infty$ the result below differs from 7.25 by **a single word**: the "to" of 7.25 becomes "onto" here. We therefore **already know**, and shall use in the proof, that the map $h\mapsto\varphi_{h}$ is a one-to-one linear map from $L^{p'}(\mu)$ into $\big(L^{p}(\mu)\big)'$, and that $\|\varphi_{h}\|=\|h\|_{p'}$ for every $h\in L^{p'}(\mu)$. What is **new** is the assertion that every bounded linear functional on $L^{p}(\mu)$ is $\varphi_{h}$ for some $h\in L^{p'}(\mu)$, and the key tool for that assertion is precisely the **Radon–Nikodym Theorem**.
=== 
对 $1<p<\infty$，下面的结果与 7.25 **只差一个词**：7.25 中的 "to"（映入）在下文中变成 "onto"（映满）。因此我们**已经知道**（并将在证明中使用）：映射 $h\mapsto\varphi_{h}$ 是 $L^{p'}(\mu)\to\big(L^{p}(\mu)\big)'$ 的单射线性映射，且 $\|\varphi_{h}\|=\|h\|_{p'}$ 对一切 $h\in L^{p'}(\mu)$ 成立。新结果的**新内容**是断言：$L^{p}(\mu)$ 上每个有界线性泛函都是某个 $h\in L^{p'}(\mu)$ 对应的 $\varphi_{h}$。证明这个新断言所用的关键工具正是 **Radon–Nikodym 定理**。
:::



::: {.callout .theorem head="9.42（$L^{p}(\mu)$ 的对偶空间是 $L^{p'}(\mu)$ / the dual space of $L^{p}(\mu)$ is $L^{p'}(\mu)$）"}
::: {.bi}
Suppose $\mu$ is a (nonnegative) measure and $1\le p<\infty$, with the additional hypothesis that $\mu$ is σ-finite if $p=1$. For $h\in L^{p'}(\mu)$ define $\varphi_{h}:L^{p}(\mu)\to\mathbb{F}$ by the first display below, namely $\varphi_{h}(f)=\int f h\,d\mu$. Then $h\mapsto\varphi_{h}$ is a one-to-one linear map of $L^{p'}(\mu)$ **onto** $\big(L^{p}(\mu)\big)'$. Furthermore, the second display holds for every $h\in L^{p'}(\mu)$, namely $\|\varphi_{h}\|=\|h\|_{p'}$.
=== 
设 $\mu$ 是（非负）测度，$1\le p<\infty$［当 $p=1$ 时附加假设 $\mu$ 是 σ-有限的］。对 $h\in L^{p'}(\mu)$，定义 $\varphi_{h}:L^{p}(\mu)\to\mathbb{F}$ 为
$$\varphi_{h}(f)=\int f h\,d\mu.$$
则 $h\mapsto\varphi_{h}$ 是 $L^{p'}(\mu)$ **映满** $\big(L^{p}(\mu)\big)'$ 的单射线性映射。此外，
$$\|\varphi_{h}\|=\|h\|_{p'}$$
对一切 $h\in L^{p'}(\mu)$ 成立。
:::

:::



::: {.callout .proof head="证明（9.42）/ Proof of 9.42"}
::: {.bi}
The case $p=1$ is left to the reader as an exercise (Exercise 9B.15). So assume $1<p<\infty$.
:::


Let $\mu$ be a (nonnegative) measure on a measurable space $(X,\mathcal{S})$ and let $\varphi$ be a bounded linear functional on $L^{p}(\mu)$, that is, $\varphi\in\big(L^{p}(\mu)\big)'$.

**Case one: $\mu$ is a finite (nonnegative) measure.** Define $\nu:\mathcal{S}\to\mathbb{F}$ by the display below, namely $\nu(E)=\varphi(\chi_{E})$.

**$\nu$ is countably additive.** If $E_{1},E_{2},\dots$ are disjoint sets in $\mathcal{S}$, then the displayed chain of equalities holds. The infinite series in its third term converges to $\chi_{\bigcup_{k}E_{k}}$ in the $L^{p}(\mu)$-**norm** — this is the crucial point: the convergence is in norm, not pointwise — so the third equality is valid because $\varphi$ is a **continuous** linear functional (bounded is equivalent to continuous).

**$\nu$ is finite and $\nu\ll\mu$.** The display shows countable additivity, so $\nu$ is a complex measure on $(X,\mathcal{S})$ (a real measure if $\mathbb{F}=\mathbb{R}$). If $E\in\mathcal{S}$ with $\mu(E)=0$, then $\chi_{E}$ is the **zero element** of $L^{p}(\mu)$ (because $\|\chi_{E}\|_{p}=\mu(E)^{1/p}=0$), so $\varphi(\chi_{E})=0$, that is, $\nu(E)=0$. Hence $\nu\ll\mu$.

**Turn $\nu$ back into a function by Radon–Nikodym.** By the **Radon–Nikodym Theorem** (9.36; here $\mu$ is finite and hence σ-finite) there is $h\in L^{1}(\mu)$ with $d\nu=h\,d\mu$. Hence the next display holds for every $E\in\mathcal{S}$, namely $\varphi(\chi_{E})=\nu(E)=\int_{E}h\,d\mu=\int\chi_{E}h\,d\mu$. Together with the linearity of $\varphi$ this implies (9.43) below, valid for every **simple** $\mathcal{S}$-measurable function $f:X\to\mathbb{F}$.

**Push up to $L^{\infty}$.** Because every bounded $\mathcal{S}$-measurable function is the **uniform** limit on $X$ of a sequence of simple $\mathcal{S}$-measurable functions (see 2.89), 9.43 gives (9.44) below, valid for every $f\in L^{\infty}(\mu)$. (Uniform convergence implies $L^{p}$ convergence because $\mu(X)<\infty$; and $\varphi$ is continuous, so both sides converge.)

**Estimate $\|h\|_{p'}$.** For $k\in\mathbb{Z}^{+}$ let $E_{k}$ be the set where $0<|h|\le k$, as displayed, and define $f_{k}\in L^{p}(\mu)$ by the truncation (9.45) below: it equals $h|h|^{p'-2}$ on $E_{k}$ and $0$ elsewhere. (Why this shape? We want $f_{k}h=|h|^{p'}$, and indeed $h|h|^{p'-2}\cdot h=|h|^{p'}$; and $|f_{k}|^{p}=|h|^{p'}\chi_{E_{k}}$, since $|f_{k}|=|h|^{p'-1}$ and therefore $|f_{k}|^{p}=|h|^{(p'-1)p}=|h|^{p'}$, the last step using $(p'-1)p=p'$, which is equivalent to $\frac{1}{p}+\frac{1}{p'}=1$.)

Now the next display holds. Its first equality comes from 9.44 and 9.45 (since $f_{k}h=|h|^{p'}\chi_{E_{k}}$, and $f_{k}\in L^{\infty}$ for finite $k$), and its last equality from 9.45, which implies $|f_{k}(x)|^{p}=|h(x)|^{p'}\chi_{E_{k}}(x)$ for every $x\in X$.

Dividing both sides by $\big(\int|h|^{p'}\chi_{E_{k}}d\mu\big)^{1/p}$ — if that quantity is $0$ then $h=0$ on $E_{k}$ and the conclusion is trivial — gives the display below, namely $\|h\chi_{E_{k}}\|_{p'}\le\|\varphi\|$. Letting $k\to\infty$ and using the **Monotone Convergence Theorem** (3.11) together with $E_{k}\uparrow\{h\neq0\}$ gives the next display, namely $\|h\|_{p'}\le\|\varphi\|$. Hence $h\in L^{p'}(\mu)$.

**Finish.** Because every $f\in L^{p}(\mu)$ can be approximated in the $L^{p}(\mu)$ norm by functions in $L^{\infty}(\mu)$ (since $\mu$ is finite, bounded measurable functions are dense in $L^{p}$), 9.44 now gives $\varphi=\varphi_{h}$. The finite-measure case is complete.

**Case two: $\mu$ is a general (nonnegative) measure.** For $E\in\mathcal{S}$ let $\mathcal{S}_{E}$ be the σ-algebra of sets in $\mathcal{S}$ contained in $E$, as displayed, and let $\mu_{E}$ be the (nonnegative) measure on $(E,\mathcal{S}_{E})$ defined by $\mu_{E}(A)=\mu(A)$ for $A\in\mathcal{S}_{E}$. We may **identify** $L^{p}(\mu_{E})$ with the subspace of $L^{p}(\mu)$ consisting of functions that vanish (almost everywhere) outside $E$. Under this identification put $\varphi_{E}=\varphi\big|_{L^{p}(\mu_{E})}$, as displayed. Then $\varphi_{E}$ is a bounded linear functional on $L^{p}(\mu_{E})$ with $\|\varphi_{E}\|\le\|\varphi\|$.

**Apply case one on finite-measure subsets.** If $E\in\mathcal{S}$ with $\mu(E)<\infty$, then applying the finite-measure case already proved to $\varphi_{E}$ yields a **unique** $h_{E}\in L^{p'}(\mu_{E})$ with (9.46) below, valid for all $f\in L^{p}(\mu_{E})$.

**Consistency.** If $D,E\in\mathcal{S}$ with $D\subseteq E$ and $\mu(E)<\infty$, then the displayed a.e. identity $h_{D}=h_{E}$ holds on $D$, by the uniqueness part of 9.46: the two induce the same functional on $L^{p}(\mu_{D})$.

**Construct an approximating sequence.** For each $k\in\mathbb{Z}^{+}$ there is $f_{k}\in L^{p}(\mu)$ with the two properties (9.47) below, namely $\|f_{k}\|_{p}\le1$ and $|\varphi(f_{k})|>\|\varphi\|-1/k$. (This is a direct consequence of $\|\varphi\|=\sup_{\|f\|_{p}\le1}|\varphi(f)|$.)

**Squeeze the support of $f_{k}$ onto a finite-measure set.** By the **Dominated Convergence Theorem** (3.31) the displayed norm limit holds for every $k\in\mathbb{Z}^{+}$: the integrands are dominated by $|f_{k}|^{p}\in L^{1}$ and the truncations converge pointwise to $f_{k}$. We may therefore replace $f_{k}$ by $f_{k}\chi_{\{|f_{k}|>1/n\}}$ for large $n$ while preserving 9.47. In other words, for each $k$ we may assume there is $n_{k}\in\mathbb{Z}^{+}$ such that, for every $x\in X$, either $|f_{k}(x)|>1/n_{k}$ or $f_{k}(x)=0$.

Let $D_{k}$ be the set where $|f_{k}|>1/n_{k}$, as displayed. Then $\mu(D_{k})<\infty$ (because $f_{k}\in L^{p}(\mu)$ and $|f_{k}|>1/n_{k}$ on $D_{k}$, so $\mu(D_{k})/n_{k}^{p}\le\|f_{k}\|_{p}^{p}\le1$), and (9.48) holds, namely $f_{k}=0$ on $X\setminus D_{k}$.

**Accumulate the $D_{k}$ into an increasing sequence.** For $k\in\mathbb{Z}^{+}$ let $E_{k}=D_{1}\cup\cdots\cup D_{k}$, as displayed. Since $E_{1}\subseteq E_{2}\subseteq\cdots$ and each $\mu(E_{k})<\infty$, consistency gives $h_{E_{j}}=h_{E_{k}}$ a.e. on $E_{j}$ whenever $j<k$. Also, 9.47 and 9.48 give (9.49) below, namely the limit of $\|h_{E_{k}}\|_{p'}$ equals the limit of $\|\varphi_{E_{k}}\|$, which equals $\|\varphi\|$.

**What guarantees each of the two equalities in 9.49?**
- The first: the finite-measure case gave $\|\varphi_{h_{E_{k}}}\|=\|h_{E_{k}}\|_{p'}$, and $\varphi_{h_{E_{k}}}$ is exactly $\varphi_{E_{k}}$ by the definition in 9.46.
- The second: on one hand $\|\varphi_{E_{k}}\|\le\|\varphi\|$ (restricting a functional cannot increase its norm); on the other hand, by 9.48, $f_{k}$ vanishes on $X\setminus D_{k}$ and $D_{k}\subseteq E_{k}$, so $f_{k}\in L^{p}(\mu_{E_{k}})$ with $\|f_{k}\|_{p}\le1$, whence the displayed lower bound holds, namely $\|\varphi_{E_{k}}\|\ge|\varphi_{E_{k}}(f_{k})|=|\varphi(f_{k})|>\|\varphi\|-1/k$. Squeezing gives $\|\varphi_{E_{k}}\|\to\|\varphi\|$.

Let $E$ be the union of the $E_{k}$, as displayed. Let $h$ be the function that equals $h_{E_{k}}$ almost everywhere on $E_{k}$ for each $k$, and equals $0$ on $X\setminus E$. The **Monotone Convergence Theorem** together with 9.49 gives the display below, namely $\|h\|_{p'}=\|\varphi\|$.

**Extend the identity beyond $L^{p}(\mu_{E})$.** If $f\in L^{p}(\mu_{E})$, the Dominated Convergence Theorem gives $\lim_{k\to\infty}\|f-f\chi_{E_{k}}\|_{p}=0$ (since $E_{k}\uparrow E$ and $|f-f\chi_{E_{k}}|^{p}\le2|f|^{p}\in L^{1}$). Hence for $f\in L^{p}(\mu_{E})$ the display (9.50) below holds: its first equality uses the continuity of $\varphi$, its second uses 9.46 applied to each $E_{k}$ (valid because $\mu(E_{k})<\infty$), and its third the Dominated Convergence Theorem.

**No extra mass on $X\setminus E$.** If $D$ is an $\mathcal{S}$-measurable subset of $X\setminus E$ with $\mu(D)<\infty$, then the displayed identity $\|h_{D}\|_{p'}=0$ holds. The reason: otherwise $\|h+h_{D}\|_{p'}>\|h\|_{p'}$ (the two have disjoint supports, and $\|\cdot\|_{p'}$ is strictly additive on disjoint supports), and the linear functional on $L^{p}(\mu)$ induced by $h+h_{D}$ would have norm larger than $\|\varphi\|$ even though it agrees with $\varphi$ on $L^{p}(\mu_{E\cup D})$ — contradicting the definition of $\|\varphi\|$. Since $\|h_{D}\|_{p'}=0$, 9.50 shows that the next display holds, namely $\varphi(f)=\int f h\,d\mu$ for all $f\in L^{p}(\mu_{E\cup D})$.

**Last step.** Every element of $L^{p}(\mu)$ can be approximated in norm by elements of $L^{p}(\mu_{E})$ plus functions living on finite-measure subsets of $X\setminus E$. The previous paragraph therefore implies the final display, namely $\varphi(f)=\int f h\,d\mu$ for all $f\in L^{p}(\mu)$, and the proof is complete.

::: {.bi}

=== 
$p=1$ 的情形留给读者作为练习（习题 9B.15）。故设 $1<p<\infty$。
:::


设 $\mu$ 是可测空间 $(X,\mathcal{S})$ 上的（非负）测度，$\varphi$ 是 $L^{p}(\mu)$ 上的有界线性泛函，即 $\varphi\in\big(L^{p}(\mu)\big)'$。

**情形一：$\mu$ 是有限（非负）测度。** 定义函数 $\nu:\mathcal{S}\to\mathbb{F}$ 为
$$\nu(E)=\varphi(\chi_{E}).$$

**$\nu$ 是可数加性。** 若 $E_{1},E_{2},\dots$ 是 $\mathcal{S}$ 中不交集合，则
$$
\begin{aligned}
\nu\Big(\bigcup_{k=1}^{\infty}E_{k}\Big)
&=\varphi\big(\chi_{\bigcup_{k=1}^{\infty}E_{k}}\big)
=\varphi\Big(\sum_{k=1}^{\infty}\chi_{E_{k}}\Big)\\
&=\sum_{k=1}^{\infty}\varphi(\chi_{E_{k}})
=\sum_{k=1}^{\infty}\nu(E_{k}),
\end{aligned}
$$
其中第三项的无穷级数在 $L^{p}(\mu)$-**范数**下收敛到 $\chi_{\bigcup_{k}E_{k}}$（这是关键：不是逐点收敛，而是范数收敛），故第三个等号成立是因为 $\varphi$ 是**连续**线性泛函（有界 $\Leftrightarrow$ 连续）。

**$\nu$ 有限且 $\nu\ll\mu$。** 上式说明 $\nu$ 可数加性，故 $\nu$ 是 $(X,\mathcal{S})$ 上的复测度（若 $\mathbb{F}=\mathbb{R}$ 则为实测度）。若 $E\in\mathcal{S}$ 且 $\mu(E)=0$，则 $\chi_{E}$ 是 $L^{p}(\mu)$ 的**零元素**（因为 $\|\chi_{E}\|_{p}=\mu(E)^{1/p}=0$），故 $\varphi(\chi_{E})=0$，即 $\nu(E)=0$。于是 $\nu\ll\mu$。

**用 RN 定理把 $\nu$ 变回函数。** 由 **Radon–Nikodym 定理**（9.36；此处 $\mu$ 有限故 σ-有限），存在 $h\in L^{1}(\mu)$ 使 $d\nu=h\,d\mu$。于是
$$\varphi(\chi_{E})=\nu(E)=\int_{E}h\,d\mu=\int\chi_{E}h\,d\mu$$
对每个 $E\in\mathcal{S}$ 成立。上式连同 $\varphi$ 的线性性蕴含
$$\varphi(f)=\int f h\,d\mu \tag{9.43}$$
对每个**简单** $\mathcal{S}$-可测函数 $f:X\to\mathbb{F}$ 成立。

**推到 $L^{\infty}$。** 因为每个有界 $\mathcal{S}$-可测函数都是简单 $\mathcal{S}$-可测函数序列在 $X$ 上的**一致**极限（见 2.89），可以从 9.43 断定
$$\varphi(f)=\int f h\,d\mu \tag{9.44}$$
对每个 $f\in L^{\infty}(\mu)$ 成立。（一致收敛 $\Rightarrow$ $L^{p}$ 收敛，因为 $\mu(X)<\infty$；且 $\varphi$ 连续，故两边都收敛。）

**估计 $\|h\|_{p'}$。** 对 $k\in\mathbb{Z}^{+}$，令
$$E_{k}=\{x\in X:0<|h(x)|\le k\},$$
并定义 $f_{k}\in L^{p}(\mu)$ 为
$$f_{k}(x)=\begin{cases}h(x)\,|h(x)|^{p'-2}, & x\in E_{k},\\ 0,&\text{否则}.\end{cases} \tag{9.45}$$
（为何取这个形状？我们希望 $f_{k}h=|h|^{p'}$，而 $h|h|^{p'-2}\cdot h=|h|^{p'}$，正是如此。可验证 $|f_{k}|^{p}=|h|^{p'}\chi_{E_{k}}$：因为 $|f_{k}|=|h|^{p'-1}$，故 $|f_{k}|^{p}=|h|^{(p'-1)p}=|h|^{p'}$，最后一个等号用 $(p'-1)p=p'$，它等价于 $\frac{1}{p}+\frac{1}{p'}=1$。）

现在
$$\int|h|^{p'}\chi_{E_{k}}\,d\mu=\varphi(f_{k})\le\|\varphi\|\,\|f_{k}\|_{p}=\|\varphi\|\Big(\int|h|^{p'}\chi_{E_{k}}\,d\mu\Big)^{1/p},$$
其中第一个等号来自 9.44 与 9.45（$f_{k}h=|h|^{p'}\chi_{E_{k}}$，且 $f_{k}\in L^{\infty}$ 当 $k$ 有限），最后一个等号来自 9.45（它蕴含 $|f_{k}(x)|^{p}=|h(x)|^{p'}\chi_{E_{k}}(x)$ 对 $x\in X$）。

把上式两端除以 $\big(\int|h|^{p'}\chi_{E_{k}}d\mu\big)^{1/p}$（若它是 $0$ 则 $h=0$ 于 $E_{k}$，结论平凡），得
$$\Big(\int|h|^{p'}\chi_{E_{k}}\,d\mu\Big)^{1/p'} =\|h\chi_{E_{k}}\|_{p'}\le\|\varphi\|.$$
令 $k\to\infty$，由**单调收敛定理**（3.11）与 $E_{k}\uparrow\{h\neq0\}$，得
$$\|h\|_{p'}\le\|\varphi\|.$$
故 $h\in L^{p'}(\mu)$。

**收尾。** 因为每个 $f\in L^{p}(\mu)$ 都能在 $L^{p}(\mu)$ 范数下被 $L^{\infty}(\mu)$ 中的函数逼近（$\mu$ 有限，有界可测函数在 $L^{p}$ 中稠密），9.44 现在给出 $\varphi=\varphi_{h}$。有限测度情形证完。

**情形二：$\mu$ 是一般的（非负）测度。** 对 $E\in\mathcal{S}$，令
$$\mathcal{S}_{E}=\{A\in\mathcal{S}:A\subseteq E\},$$
并令 $\mu_{E}$ 为 $(E,\mathcal{S}_{E})$ 上由 $\mu_{E}(A)=\mu(A)$（$A\in\mathcal{S}_{E}$）定义的（非负）测度。我们可以把 $L^{p}(\mu_{E})$ 与「$L^{p}(\mu)$ 中在 $E$ 外（几乎处处）为零的函数」构成的子空间**等同**。在这个等同下，令
$$\varphi_{E}=\varphi\big|_{L^{p}(\mu_{E})}.$$
则 $\varphi_{E}$ 是 $L^{p}(\mu_{E})$ 上的有界线性泛函，且 $\|\varphi_{E}\|\le\|\varphi\|$。

**在有限测度子集上应用情形一。** 若 $E\in\mathcal{S}$ 且 $\mu(E)<\infty$，则把已证的有限测度情形用于 $\varphi_{E}$，存在**唯一**的 $h_{E}\in L^{p'}(\mu_{E})$ 使
$$\varphi(f)=\int_{E}f h_{E}\,d\mu \tag{9.46}$$
对一切 $f\in L^{p}(\mu_{E})$ 成立。

**一致性。** 若 $D,E\in\mathcal{S}$、$D\subseteq E$ 且 $\mu(E)<\infty$，则
$$h_{D}(x)=h_{E}(x)\qquad\text{对几乎每个}\ x\in D$$
成立（用 9.46 的唯一性部分：两者在 $L^{p}(\mu_{D})$ 上诱导同一个泛函）。

**构造逼近列。** 对每个 $k\in\mathbb{Z}^{+}$，存在 $f_{k}\in L^{p}(\mu)$ 使
$$\|f_{k}\|_{p}\le1\qquad\text{且}\qquad\big|\varphi(f_{k})\big|>\|\varphi\|-\frac{1}{k}. \tag{9.47}$$
（这是 $\|\varphi\|=\sup_{\|f\|_{p}\le1}|\varphi(f)|$ 的直接推论。）

**把 $f_{k}$ 的支集压到有限测度集上。** 由**控制收敛定理**（3.31），
$$\lim_{n\to\infty}\Big\|f_{k}\,\chi_{\{x\in X:|f_{k}(x)|>1/n\}}-f_{k}\Big\|_{p}=0$$
对每个 $k\in\mathbb{Z}^{+}$ 成立（被积函数被 $|f_{k}|^{p}\in L^{1}$ 控制，且截断列逐点收敛到 $f_{k}$）。因此可以把 $f_{k}$ 换成 $f_{k}\chi_{\{|f_{k}|>1/n\}}$（$n$ 充分大）而仍保持 9.47。换言之，对每个 $k\in\mathbb{Z}^{+}$，可以假设存在 $n_{k}\in\mathbb{Z}^{+}$ 使对每个 $x\in X$，或者 $|f_{k}(x)|>1/n_{k}$，或者 $f_{k}(x)=0$。

令
$$D_{k}=\{x\in X:|f_{k}(x)|>1/n_{k}\}.$$
则 $\mu(D_{k})<\infty$（因为 $f_{k}\in L^{p}(\mu)$ 且 $|f_{k}|>1/n_{k}$ 于 $D_{k}$，故 $\mu(D_{k})/n_{k}^{p}\le\|f_{k}\|_{p}^{p}\le1$），并且
$$f_{k}(x)=0\qquad\text{对一切}\ x\in X\setminus D_{k}. \tag{9.48}$$

**把 $D_{k}$ 累加成递增列。** 对 $k\in\mathbb{Z}^{+}$，令
$$E_{k}=D_{1}\cup\cdots\cup D_{k}.$$
因为 $E_{1}\subseteq E_{2}\subseteq\cdots$，且每个 $\mu(E_{k})<\infty$，一致性给出：若 $j<k$ 则 $h_{E_{j}}(x)=h_{E_{k}}(x)$ 对几乎每个 $x\in E_{j}$ 成立。又由 9.47 与 9.48，
$$\lim_{k\to\infty}\|h_{E_{k}}\|_{p'}=\lim_{k\to\infty}\|\varphi_{E_{k}}\|=\|\varphi\|. \tag{9.49}$$

**9.49 的两个等号各自由什么保证？**
- 第一个等号：有限测度情形已证 $\|\varphi_{h_{E_{k}}}\|=\|h_{E_{k}}\|_{p'}$，而 $\varphi_{h_{E_{k}}}$ 就是 $\varphi_{E_{k}}$（由 9.46 的定义）。
- 第二个等号：一方面 $\|\varphi_{E_{k}}\|\le\|\varphi\|$（限制泛函范数不增）；另一方面由 9.48，$f_{k}$ 在 $X\setminus D_{k}$ 上为零，而 $D_{k}\subseteq E_{k}$，故 $f_{k}\in L^{p}(\mu_{E_{k}})$ 且 $\|f_{k}\|_{p}\le1$，于是
  $$\|\varphi_{E_{k}}\|\ge\big|\varphi_{E_{k}}(f_{k})\big|=\big|\varphi(f_{k})\big|>\|\varphi\|-\frac{1}{k}.$$
  两端夹逼即得 $\|\varphi_{E_{k}}\|\to\|\varphi\|$。

<!-- 原文抽取有损，公式按上下文重建：下段在原 PDF 中被拆到 9.50 之后，此处按逻辑顺序复原 -->
令
$$E=\bigcup_{k=1}^{\infty}E_{k}.$$
令 $h$ 为这样的函数：在每个 $E_{k}$ 上几乎处处等于 $h_{E_{k}}$，在 $X\setminus E$ 上等于 $0$。**单调收敛定理**与 9.49 给出
$$\|h\|_{p'}=\|\varphi\|.$$

**把等式从 $L^{p}(\mu_{E})$ 推广。** 若 $f\in L^{p}(\mu_{E})$，则由控制收敛定理，$\lim_{k\to\infty}\|f-f\chi_{E_{k}}\|_{p}=0$（$E_{k}\uparrow E$，$|f-f\chi_{E_{k}}|^{p}\le2|f|^{p}\in L^{1}$）。于是若 $f\in L^{p}(\mu_{E})$，
$$\varphi(f)=\lim_{k\to\infty}\varphi(f\chi_{E_{k}})=\lim_{k\to\infty}\int f\chi_{E_{k}}h\,d\mu=\int f h\,d\mu, \tag{9.50}$$
其中第一个等号用 $\varphi$ 的连续性，第二个等号用 9.46 应用于每个 $E_{k}$（合法，因为 $\mu(E_{k})<\infty$），第三个等号用控制收敛定理。

**$X\setminus E$ 上没有额外质量。** 若 $D$ 是 $X\setminus E$ 的 $\mathcal{S}$-可测子集且 $\mu(D)<\infty$，则
$$\|h_{D}\|_{p'}=0.$$
理由是：若不然，$\|h+h_{D}\|_{p'}>\|h\|_{p'}$（因为 $h$ 与 $h_{D}$ 支集不交，$\|\cdot\|_{p'}$ 在支集不交时严格可加），而由 $h+h_{D}$ 诱导的 $L^{p}(\mu)$ 上的线性泛函范数将大于 $\|\varphi\|$，尽管它在 $L^{p}(\mu_{E\cup D})$ 上与 $\varphi$ 一致——这与 $\|\varphi\|$ 的定义矛盾。既然 $\|h_{D}\|_{p'}=0$，从 9.50 看出
$$\varphi(f)=\int f h\,d\mu\qquad\text{对一切}\ f\in L^{p}(\mu_{E\cup D})\ \text{成立}.$$

**最后一步。** $L^{p}(\mu)$ 的每个元素都能在范数下被「$L^{p}(\mu_{E})$ 的元素」加上「支集在 $X\setminus E$ 的有限测度子集上的函数」逼近。于是上一段蕴含
$$\varphi(f)=\int f h\,d\mu\qquad\text{对一切}\ f\in L^{p}(\mu)\ \text{成立},$$
证明完成。$\blacksquare$
:::



::: {.callout .tip head="9.42 证明的三段结构 / The three-stage structure of the proof of 9.42"}
::: {.bi}
The whole proof is a cycle **functional → measure → function → functional**:
1. $\varphi\mapsto\nu$: use $\nu(E)=\varphi(\chi_{E})$ to turn a functional into a set function. The legitimacy of this step rests entirely on the **continuity** of $\varphi$; otherwise the convergence of the series $\sum\chi_{E_{k}}$ could not be used at all.
2. $\nu\mapsto h$: use Radon–Nikodym. This step needs $\nu\ll\mu$, which comes from "the $\chi_{E}$ of a $\mu$-null set is the zero element of $L^{p}$".
3. $h\mapsto\varphi_{h}$: verify on simple functions (9.43), push to $L^{\infty}$ by uniform approximation (9.44), then push to all of $L^{p}$ using the density of $L^{\infty}$ in $L^{p}$.
:::


In functional analysis this device is called a **Riesz-representation-type argument**: realize an element of a dual space as an element of some concrete space. Theorem 9.36 itself is the same device (realizing a measure as an $L^{1}$ element).

::: {.bi}

=== 
整个证明是「**泛函 → 测度 → 函数 → 泛函**」的循环：
1. $\varphi\mapsto\nu$：用 $\nu(E)=\varphi(\chi_{E})$ 把泛函变成集合函数。这一步的合法性完全依赖 $\varphi$ 的**连续性**（否则 $\sum\chi_{E_{k}}$ 的级数收敛性无从谈起）。
2. $\nu\mapsto h$：用 Radon–Nikodym。这一步需要 $\nu\ll\mu$，而 $\nu\ll\mu$ 来自「$\mu$-零集的 $\chi_{E}$ 是 $L^{p}$ 的零元」。
3. $h\mapsto\varphi_{h}$：先对简单函数验证（9.43），再用一致逼近推到 $L^{\infty}$（9.44），最后用 $L^{\infty}$ 在 $L^{p}$ 中的稠密性推到全体。
:::


泛函分析里这个套路叫 **Riesz 表示型论证**：把「对偶空间的元素」实现为「某个具体空间中的元素」。9.36 本身也是同一套路（把测度实现为 $L^{1}$ 元素）。
:::



::: {.callout .warning head="证明中的三个易错点 / Three pitfalls in the proof"}
::: {.bi}
**Pitfall one: $L^{p}$ convergence of a series is not pointwise convergence.** The series $\sum_{k=1}^{\infty}\chi_{E_{k}}$ converges to $\chi_{\bigcup E_{k}}$ in the $L^{p}$ norm, and that requires $\mu\big(\bigcup_{k>n}E_{k}\big)\to0$, which holds for a disjoint sequence (because $\mu$ is finite, or σ-finite together with the tails of $\sum\mu(E_{k})$ tending to zero). Mistaking this for pointwise convergence makes one drop the continuity of $\varphi$, which is indispensable.
:::


**Pitfall two: the patching of $h$ in case two needs consistency.** Applying the finite-measure case on each $E_{k}$ separately produces functions $h_{E_{k}}$ that **must** agree a.e. on overlaps, or no single $h$ can be patched together. That consistency is guaranteed by the uniqueness part of 9.46, which in turn comes from "unique as an element of $L^{p'}$".

**Pitfall three: the proof fails at $p=\infty$.** For $p=\infty$ the first step $\nu(E)=\varphi(\chi_{E})$ is still available, but the later integral $\int|h|^{p'}$ becomes $\int|h|^{1}$, and $\big(L^{\infty}(\mu)\big)'$ is far larger than $L^{1}(\mu)$ (it contains all finitely additive measures; see Exercise 9B.16). **9.42 is false for $p=\infty$**, and that is the essential difference from $1\le p<\infty$.

::: {.bi}

=== 
**易错点一：$L^{p}$ 级数收敛不是逐点收敛。** $\sum_{k=1}^{\infty}\chi_{E_{k}}$ 在 $L^{p}$ 范数下收敛到 $\chi_{\bigcup E_{k}}$，这需要 $\mu\big(\bigcup_{k>n}E_{k}\big)\to0$，而这对不交序列成立（因为 $\mu$ 有限或 σ-有限 + 级数 $\sum\mu(E_{k})$ 的尾巴趋于零）。若误以为逐点收敛就够了，就会漏掉 $\varphi$ 的连续性这一环。
:::


**易错点二：情形二中 $h$ 的拼接需要一致性。** 在每个 $E_{k}$ 上单独用有限测度情形得到 $h_{E_{k}}$，这些函数**必须**在重叠处 a.e. 相等，否则无法拼成一个 $h$。这个一致性由 9.46 的唯一性保证，而唯一性又来自「$h$ 作为 $L^{p'}$ 元素唯一」。

**易错点三：$p=\infty$ 时证明失效。** 若 $p=\infty$，第一步的 $\nu(E)=\varphi(\chi_{E})$ 仍然可做，但后面 $\int|h|^{p'}$ 变成 $\int|h|^{1}$，而 $L^{\infty}(\mu)'$ 远大于 $L^{1}(\mu)$（它包含所有有限可加测度，见习题 9B.16）。**9.42 对 $p=\infty$ 不成立**，这是与 $1\le p<\infty$ 的本质区别。
:::



::: {.callout .example head="例：$p=2$ 时 9.42 就是 Riesz 表示定理 / For $p=2$, 9.42 is the Riesz Representation Theorem"}
::: {.bi}
Take $p=2$, so that $p'=2$; 9.42 says that $\big(L^{2}(\mu)\big)'\cong L^{2}(\mu)$, with the isomorphism given by $h\mapsto\langle\cdot,h\rangle$. This is exactly the **Riesz Representation Theorem** for Hilbert spaces (8.47) — the very theorem used in the proof of 9.36. So there is an amusing circle:
:::

- the proof of 9.36 (Radon–Nikodym) uses 8.47 (Riesz representation);
- 9.42 at $p=2$ *is* 8.47, and its proof uses 9.36.

This circle is **not a logical one**: 8.47 and 9.36 are **independent** theorems (the former an abstract property of Hilbert spaces, the latter a concrete conclusion of measure theory), and deducing the $L^{2}$ case of 8.47 from 9.36 merely "re-realizes an abstract theorem on a concrete space". Such mutual derivations are common in analysis and do not constitute circular reasoning.

::: {.bi}

=== 
取 $p=2$，则 $p'=2$，9.42 说
$$\big(L^{2}(\mu)\big)'\cong L^{2}(\mu),$$
且同构由 $h\mapsto\langle\cdot,h\rangle$ 给出。这正是 Hilbert 空间的 **Riesz 表示定理**（8.47）——也就是证明 9.36 时用的那个定理。于是出现一个有趣的循环：
:::

- 9.36（RN）的证明用 8.47（Riesz 表示）；
- 9.42 在 $p=2$ 时就是 8.47，而它的证明用 9.36。

这个循环**不是逻辑循环**：8.47 与 9.36 是**互相独立**的定理（前者是 Hilbert 空间的抽象性质，后者是测度论的具体结论），9.42 用 9.36 推出 $L^{2}$ 情形的 8.47，只是「在具体空间上重新实现抽象定理」。这类「互推」在分析里很常见，不构成循环论证。
:::


## 9B-7 一个完整的算例 / A complete worked example

::: {.bi}
Running 9.36 and 9.42 on one concrete object makes the "measure ↔ function" round trip visible.
=== 
把 9.36 与 9.42 放在同一个具体对象上跑一遍，可以看清「测度 ↔ 函数」的往返。
:::



::: {.callout .example head="算例：离散测度上的 RN 导数与对偶 / Radon–Nikodym derivative and duality on a discrete measure"}
::: {.bi}
Take $X=\{1,2,3\}$ and $\mathcal{S}=2^{X}$; let $\mu$ be counting measure ($\mu(E)=|E|$, finite and hence σ-finite) and define $\nu$ by the display below, namely the values $2,0,-1$ on the singletons and additivity over $E$. Then $\nu$ is a real measure (on a finite space, finite additivity is automatically countable additivity) and $\nu\ll\mu$ (if $\mu(E)=0$ then $E=\varnothing$, so $\nu(E)=0$).
:::


**(a) The Radon–Nikodym derivative.** By 9.36, or by direct inspection, take $h(k)=\nu(\{k\})$, displayed below together with the resulting integral formula. Hence $\frac{d\nu}{d\mu}=h$. Uniqueness check: if $h'$ also works then $h'(k)=\int_{\{k\}}h'\,d\mu=\nu(\{k\})=h(k)$, so the two agree pointwise (in the discrete case there is no $\mu$-null set on which to differ, so uniqueness upgrades to **pointwise** uniqueness).

**(b) Total variation and the Jordan decomposition.** Since $|\nu|(\{k\})=|h(k)|$, we get $|\nu|(X)=2+0+1=3=\|\nu\|$. The Jordan decomposition is displayed below, together with the check via the Jordan formula $\nu^{+}=\frac{|\nu|+\nu}{2}$, which gives the average of $(2,0,1)$ and $(2,0,-1)$, namely $(2,0,0)$ — correct.

**(c) The sign function of 9.41.** Take $h_{41}(k)=\operatorname{sgn}(h(k))=(1,0,-1)$, with an arbitrary value on the $|\nu|$-null set $\{2\}$ (the statement demands $\pm1$ everywhere, so take $1$). Verification of $d\nu=h_{41}\,d|\nu|$: the integral of $h_{41}$ over $\{1\}$ is $1\cdot2=2=\nu(\{1\})$, and over $\{3\}$ is $(-1)\cdot1=-1=\nu(\{3\})$ — correct.

**(d) The duality of 9.42.** With $p=2$ and hence $p'=2$, one has $L^{2}(\mu)\cong\mathbb{R}^{3}$ with the Euclidean norm $\|f\|_{2}=(\sum|f(k)|^{2})^{1/2}$. Every bounded linear functional $\varphi$ has the form $\varphi(f)=\sum a_{k}f(k)$, corresponding to $h=(a_{1},a_{2},a_{3})$, with $\|\varphi\|=\|h\|_{2}$. This is precisely the Riesz Representation Theorem on $\mathbb{R}^{3}$, and the simplest instance of 9.42.

**The moral**: in the discrete case the Radon–Nikodym derivative is just a pointwise density and the $L^{p}$ duality is just vector-space duality; every abstract conclusion degenerates into linear algebra. **The best way to understand an abstract theorem is to see first what it says on the most degenerate example.**

::: {.bi}

=== 
取 $X=\{1,2,3\}$、$\mathcal{S}=2^{X}$，令 $\mu$ 为计数测度（$\mu(E)=|E|$，有限故 σ-有限），$\nu$ 为
$$\nu(\{1\})=2,\qquad \nu(\{2\})=0,\qquad \nu(\{3\})=-1,\qquad \nu(E)=\sum_{k\in E}\nu(\{k\}).$$
则 $\nu$ 是实测度（有限空间上有限可加即自动可数加性），且 $\nu\ll\mu$（$\mu(E)=0\Rightarrow E=\varnothing\Rightarrow\nu(E)=0$）。
:::


**(a) RN 导数。** 由 9.36（或直接观察），取 $h(k)=\nu(\{k\})$，即
$$h=(2,\ 0,\ -1),\qquad \nu(E)=\sum_{k\in E}h(k)=\int_{E}h\,d\mu.$$
故 $\dfrac{d\nu}{d\mu}=h$。验证唯一性：若 $h'$ 也满足，则 $h'(k)=\int_{\{k\}}h'\,d\mu=\nu(\{k\})=h(k)$，逐点相等（离散情形没有「$\mu$-零集」可供改动，故唯一性升级为**逐点**唯一）。

**(b) 全变差与 Jordan 分解。** $|\nu|(\{k\})=|h(k)|$，故 $|\nu|(X)=2+0+1=3=\|\nu\|$。Jordan 分解：
$$\nu^{+}(\{1\})=2,\ \nu^{+}(\{2\})=0,\ \nu^{+}(\{3\})=0;\qquad \nu^{-}(\{1\})=0,\ \nu^{-}(\{2\})=0,\ \nu^{-}(\{3\})=1.$$
用 Jordan 公式核对：$\nu^{+}=\frac{|\nu|+\nu}{2}$ 给出 $\frac{(2,0,1)+(2,0,-1)}{2}=(2,0,0)$，正确。

**(c) 9.41 的符号函数。** $h_{41}(k)=\operatorname{sgn}(h(k))=(1,\ 0,\ -1)$，在 $|\nu|$-零集 $\{2\}$ 上取值任意（题设要求处处 $\pm1$，故取 $1$）。验证 $d\nu=h_{41}\,d|\nu|$：$\int_{\{1\}}h_{41}d|\nu|=1\cdot2=2=\nu(\{1\})$，$\int_{\{3\}}h_{41}d|\nu|=(-1)\cdot1=-1=\nu(\{3\})$，正确。

**(d) 9.42 的对偶。** 取 $p=2$，则 $p'=2$，$L^{2}(\mu)\cong\mathbb{R}^{3}$（带欧氏范数 $\|f\|_{2}=(\sum|f(k)|^{2})^{1/2}$）。每个有界线性泛函 $\varphi$ 都是 $\varphi(f)=\sum a_{k}f(k)$ 的形式，对应 $h=(a_{1},a_{2},a_{3})$，且 $\|\varphi\|=\|h\|_{2}$。这正是 $\mathbb{R}^{3}$ 上的 Riesz 表示定理，也是 9.42 的最简实例。

**要点**：在离散情形，RN 导数就是「逐点的 Radon–Nikodym 密度」，$L^{p}$ 对偶就是「向量空间的对偶」，所有抽象结论都退化为线性代数。**理解抽象定理的最好方式是先在最退化的例子上看清它在说什么。**
:::


## 习题 9B（13–18）/ Exercises 9B (13–18)


::: {.callout .question head="习题 9B.13 / Exercise 9B.13"}
::: {.bi}
Give an example to show that the Radon–Nikodym Theorem (9.36) can fail if the σ-finite hypothesis is eliminated.
=== 
举例说明：若去掉 σ-有限假设，Radon–Nikodym 定理（9.36）可以失败。
:::



::: {.callout .success head="答案"}
取 $X=[0,1]$、$\mathcal{S}$ 为 $[0,1]$ 的 Borel 子集 σ-代数、$\mu$ 为 $X$ 上的**计数测度**：$\mu(E)=$ $E$ 的元素个数（$E$ 无限时为 $+\infty$）。则 $\mu$ **不是** σ-有限的：若 $X=\bigcup_{k}X_{k}$ 且 $\mu(X_{k})<\infty$，则每个 $X_{k}$ 是有限集，可数多个有限集的并至多可数，而 $[0,1]$ 不可数，矛盾。

令 $\nu=\lambda$ 为 $[0,1]$ 上的 Lebesgue 测度。则 $\nu\ll\mu$：$\mu(E)=0$ 当且仅当 $E=\varnothing$，此时 $\lambda(E)=0$，条件空洞成立。

但**不存在** $h$ 使 $d\lambda=h\,d\mu$。若存在，则对每个 $x\in[0,1]$，
$$0=\lambda(\{x\})=\int_{\{x\}}h\,d\mu=h(x)\,\mu(\{x\})=h(x)\cdot1,$$
故 $h\equiv0$，于是 $\lambda=h\,d\mu=0$，与 $\lambda([0,1])=1$ 矛盾。$\blacksquare$

**教训**：σ-有限假设在 9.36 的证明中被用在**两处**：第 1 层要求 $\nu+\mu$ 有限（才能用 $(\nu+\mu)(X)<\infty$ 做 Hölder 估计），第 2 层要求用 $X_{k}\uparrow X$ 把 σ-有限化归到有限。上例中 $\mu$ 无法被有限测度集从内部逼近，第 2 层失效。
:::

:::



::: {.callout .question head="习题 9B.14 / Exercise 9B.14"}
::: {.bi}
Suppose $\mu$ is a (nonnegative) σ-finite measure on a measurable space $(X,\mathcal{S})$ and $\nu$ is a complex measure on $(X,\mathcal{S})$. Show that the following are equivalent: (a) $\nu\ll\mu$; (b) for every $\varepsilon>0$ there is $\delta>0$ such that $|\nu(E)|<\varepsilon$ for every $E\in\mathcal{S}$ with $\mu(E)<\delta$; (c) for every $\varepsilon>0$ there is $\delta>0$ such that $|\nu|(E)<\varepsilon$ for every $E\in\mathcal{S}$ with $\mu(E)<\delta$.
=== 
设 $\mu$ 是可测空间 $(X,\mathcal{S})$ 上的（非负）σ-有限测度，$\nu$ 是 $(X,\mathcal{S})$ 上的复测度。证明下列条件等价：
(a) $\nu\ll\mu$；
(b) 对每个 $\varepsilon>0$，存在 $\delta>0$ 使 $\mu(E)<\delta$ 时 $|\nu(E)|<\varepsilon$ 对一切 $E\in\mathcal{S}$；
(c) 对每个 $\varepsilon>0$，存在 $\delta>0$ 使 $\mu(E)<\delta$ 时 $|\nu|(E)<\varepsilon$ 对一切 $E\in\mathcal{S}$。
:::



::: {.callout .success head="答案（要点）"}
**(c)$\Rightarrow$(b)**：由 $|\nu(E)|\le|\nu|(E)$。

**(b)$\Rightarrow$(a)**：若 $\mu(E)=0$，则 $\mu(E)<\delta$ 对一切 $\delta$，故 $|\nu(E)|<\varepsilon$ 对一切 $\varepsilon$，即 $\nu(E)=0$。

**(a)$\Rightarrow$(c)**：反证。设存在 $\varepsilon>0$ 使对每个 $k$ 都有 $E_{k}\in\mathcal{S}$ 满足 $\mu(E_{k})<2^{-k}$ 但 $|\nu|(E_{k})\ge\varepsilon$。令 $F_{n}=\bigcup_{k\ge n}E_{k}$，则 $\mu(F_{n})\le\sum_{k\ge n}2^{-k}=2^{-n+1}\to0$。令 $F=\bigcap_{n}F_{n}$，则 $\mu(F)=0$ 故 $\nu(F)=0$（用 $\nu\ll\mu$）。另一方面由 9.7(d)（$\nu$ 是复测度，$F_{n}$ 递减），
$$\nu(F)=\lim_{n\to\infty}\nu(F_{n}),$$
且 $|\nu(F_{n})|\ge|\nu|(E_{n})-|\nu|(F_{n}\setminus E_{n})$…这里需更细的论证：用 9.41，$d\nu=h\,d|\nu|$ 且 $|h|=1$，故 $|\nu(F_{n})|=\big|\int_{F_{n}}h\,d|\nu|\big|$，而 $\int_{F_{n}}|h|\,d|\nu|=|\nu|(F_{n})\ge|\nu|(E_{n})\ge\varepsilon$。若 $|\nu|(F_{n})\ge\varepsilon$ 对一切 $n$，则 $|\nu|(F)=\lim|\nu|(F_{n})\ge\varepsilon$（9.7(d) 用于（非负）测度 $|\nu|$），与 $|\nu|(F)=0$（因 $\mu(F)=0$ 且 $\nu\ll\mu\Rightarrow|\nu|\ll\mu$，习题 9B.10）矛盾。$\blacksquare$

**术语**：条件 (b)(c) 说 $\nu$ 关于 $\mu$ 是**一致绝对连续**的（也叫「$\varepsilon$-$\delta$ 判据」）。它是 $\nu\ll\mu$ 在 σ-有限情形下的等价形式。工程含义：**保证了「测度小的集合上贡献也小」**，这是数值积分里「截断小区域不产生大误差」的数学依据。
:::

:::



::: {.callout .question head="习题 9B.15 / Exercise 9B.15"}
::: {.bi}
Prove 9.42, with the extra hypothesis that $\mu$ is a σ-finite (nonnegative) measure, in the case where $p=1$.
=== 
证明 9.42 在 $p=1$ 的情形（附加假设 $\mu$ 是 σ-有限（非负）测度）。
:::



::: {.callout .success head="答案（要点）"}
设 $\varphi\in\big(L^{1}(\mu)\big)'$，$M=\|\varphi\|$。与 9.42 相同地定义 $\nu(E)=\varphi(\chi_{E})$，得复测度 $\nu$ 且 $\nu\ll\mu$。由 RN 定理存在 $h\in L^{1}(\mu)$ 使 $d\nu=h\,d\mu$，且
$$\varphi(f)=\int f h\,d\mu$$
对一切简单函数成立，再由 $L^{1}$ 中简单函数的稠密性与 $\varphi$ 的连续性推到一切 $f\in L^{1}(\mu)$。

剩下要证 $h\in L^{\infty}(\mu)$ 且 $\|h\|_{\infty}\le M$，以及 $\|\varphi_{h}\|\ge\|h\|_{\infty}$（反向不等式）。后者由 Hölder（$p=1$、$p'=\infty$）直接给出：$|\varphi_{h}(f)|\le\|f\|_{1}\|h\|_{\infty}$。

前者：对每个 $k$，令 $E_{k}=\{|h|>M+1/k\}$。若 $\mu(E_{k})>0$，取
$$f=\frac{\overline{h}}{|h|}\chi_{E_{k}}\in L^{1}(\mu),$$
则 $\|f\|_{1}=\mu(E_{k})$，且
$$\varphi(f)=\int_{E_{k}}|h|\,d\mu\ge\Big(M+\frac{1}{k}\Big)\mu(E_{k})>\|\varphi\|\,\|f\|_{1},$$
与 $|\varphi(f)|\le M\|f\|_{1}$ 矛盾。故 $\mu(E_{k})=0$ 对每个 $k$，于是 $\mu(\{|h|>M\})=0$，即 $\|h\|_{\infty}\le M$。

**σ-有限假设的用处**：在一般（非 σ-有限）$\mu$ 下，$L^{1}(\mu)'$ 严格大于 $L^{\infty}(\mu)$（它包含「分散在不可数多个原子上的」有限可加测度）。σ-有限保证 $L^{1}$ 的对偶确实是 $L^{\infty}$。$\blacksquare$
:::

:::



::: {.callout .question head="习题 9B.16 / Exercise 9B.16"}
::: {.bi}
Explain where the proof of 9.42 fails if $p=\infty$.
=== 
说明若 $p=\infty$，9.42 的证明在哪一步失效。
:::



::: {.callout .success head="答案（要点）"}
证明依赖 $h\in L^{p'}(\mu)$，当 $p=\infty$ 时 $p'=1$，所以需要证明 $h\in L^{1}(\mu)$。而证明 $h\in L^{p'}$ 的关键一步是把
$$\int|h|^{p'}\chi_{E_{k}}\,d\mu=\varphi(f_{k})\le\|\varphi\|\|f_{k}\|_{p}$$
除以 $\big(\int|h|^{p'}\chi_{E_{k}}\big)^{1/p}$，从而得 $\|h\chi_{E_{k}}\|_{p'}\le\|\varphi\|$ 并让 $k\to\infty$。当 $p=\infty$ 时 $p'=1$，$1/p=0$，除法给出的是
$$\int|h|\chi_{E_{k}}\,d\mu\le\|\varphi\|\cdot1,$$
即 $\|h\|_{1}\le\|\varphi\|$，看似可行，但**取 $f_{k}$ 的那一步崩了**：$f_{k}=h|h|^{p'-2}=h|h|^{-1}=\operatorname{sgn}(h)$ 是有界的，但要让 $f_{k}\in L^{\infty}$ 的截断 $\{|h|\le k\}$ 在 $L^{\infty}$ 中没有意义（$L^{\infty}$ 的范数不受截断影响），而更根本的问题是：$\mu$ 不必有限，$\mathbf{1}\notin L^{\infty}$ 无法保证 $\int|h|<\infty$。

更深层的原因：$\big(L^{\infty}(\mu)\big)'$ 包含**有限可加**测度（例如 $\mu=\lambda$ 于 $[0,1]$ 上时，$\varphi(f)=\lim_{n}\frac{1}{n}\sum_{k=1}^{n}f(k/n)$ 那样的 Banach 极限型泛函），它们**不是**绝对连续的，因而没有 RN 导数。故 9.42 对 $p=\infty$ 不成立。$\blacksquare$
:::

:::



::: {.callout .question head="习题 9B.17 / Exercise 9B.17"}
::: {.bi}
Prove that if $\mu$ is a (nonnegative) measure and $1<p<\infty$, then $L^{p}(\mu)$ is reflexive.
=== 
证明：若 $\mu$ 是（非负）测度且 $1<p<\infty$，则 $L^{p}(\mu)$ 是**自反**的。
:::



::: {.callout .success head="答案（要点）"}
自反意味着自然嵌入 $J:L^{p}\to(L^{p})''$ 是满射。由 9.42（用于 $p$）得 $(L^{p})'\cong L^{p'}$；再用 9.42（用于 $p'$，注意 $(p')'=p$ 且 $1<p'<\infty$）得 $(L^{p'})'\cong L^{p}$。复合即得 $(L^{p})''\cong L^{p}$，且可以验证这个复合恰是 $J$（因为 $\varphi_{h}$ 的双对偶作用就是「在 $h$ 处求值」）。故 $J$ 是满射，$L^{p}$ 自反。$\blacksquare$

注意 $p=1$ 与 $p=\infty$ 都不自反：$L^{1}$ 的对偶是 $L^{\infty}$，而 $L^{\infty}$ 的对偶严格更大。
:::

:::



::: {.callout .question head="习题 9B.18 / Exercise 9B.18"}
::: {.bi}
Prove that $L^{1}(\mathbb{R})$ is not reflexive.
=== 
证明 $L^{1}(\mathbb{R})$ 不自反。
:::



::: {.callout .success head="答案（要点）"}
若 $L^{1}(\mathbb{R})$ 自反，则其闭子空间也自反（自反性可继承到闭子空间）。取闭子空间 $\ell^{1}\subseteq L^{1}(\mathbb{R})$（支集在 $\mathbb{N}$ 上、$\sum|a_{k}|<\infty$ 的数列）。而 $\ell^{1}$ 不自反：$(\ell^{1})'\cong\ell^{\infty}$，$(\ell^{\infty})'\cong$ 含 $\ell^{1}$ 严格更大的空间（$\ell^{\infty}$ 的对偶包含不绝对收敛的有限可加测度），故自然嵌入 $\ell^{1}\to(\ell^{1})''$ 不满。矛盾。

另一条路线（更直接）：由 9.42 取 $p=1$，$(L^{1})'\cong L^{\infty}$；而 $(L^{\infty})'\supsetneq L^{1}$（习题 9B.16），故 $(L^{1})''\cong(L^{\infty})'\supsetneq L^{1}$，自然嵌入不满，$L^{1}$ 不自反。$\blacksquare$
:::

:::


## 图形学视角 / Why it matters for graphics


::: {.callout .tip head="核心命题：**「概率密度」的存在性是一个定理，不是定义** / The existence of a density is a theorem, not a definition"}
::: {.bi}
Every time you write the Monte Carlo estimator below into a renderer, you are silently assuming two things:
1. that there is a **function** $p$ (not merely a measure);
2. that $p$ and the "true probability measure" $P$ satisfy $dP=p\,d\mu$, where $\mu$ is some reference measure (solid angle measure, area measure, or a measure on path space).
:::


Item 2 is precisely the content of the **Radon–Nikodym Theorem**. It demands two hypotheses: $\mu$ is **σ-finite** (solid angle measure and Lebesgue measure both qualify), and $P\ll\mu$ (that $P$ is absolutely continuous with respect to $\mu$). Drop either and $p$ does not exist, and the formula you wrote has no mathematical meaning.

::: {.bi}

=== 
每一次你在渲染器里写下
$$\hat{I}=\frac{1}{N}\sum_{i=1}^{N}\frac{f(x_{i})}{p(x_{i})},\qquad x_{i}\sim p,$$
你都默认了两件事：
1. 存在一个**函数** $p$（而不是一个测度）；
2. $p$ 与「真正的概率测度」$P$ 之间满足 $dP=p\,d\mu$，其中 $\mu$ 是某个参考测度（立体角测度、面积测度、或路径空间上的测度）。
:::


第 2 条正是 **Radon–Nikodym 定理**的内容。它要求两个前提：$\mu$ 是 **σ-有限**的（立体角测度、Lebesgue 测度都满足），且 $P\ll\mu$（$P$ 关于 $\mu$ 绝对连续）。少了任何一条，$p$ 就不存在，你写的那个式子没有数学意义。
:::


### 1. 为什么 $P\ll\mu$ 是「采样器合法性」的精确表述 / Why $P\ll\mu$ is exactly "the sampler is legitimate"

::: {.bi}
Let $\mu$ be solid angle measure on the hemisphere. The job of a sampler is to pick directions with probability $P$. The statement $P\ll\mu$ means: **any set of directions of zero solid angle measure is also hit with probability zero by the sampler**.
=== 
设 $\mu$ 是半球上的立体角测度。采样器的任务是「按概率 $P$ 选方向」。$P\ll\mu$ 的意思是：**任何立体角测度为零的方向集合，采样器也不会以正概率命中它**。
:::

::: {.bi}
Conversely, if the sampler hits a $\mu$-null set with positive probability — for instance "return the perfect mirror direction $\omega_{r}$ with probability $0.1$" — then $P$ carries mass on $\{\omega_{r}\}$ while $\mu(\{\omega_{r}\})=0$, so $P\not\ll\mu$ and **no density $p$ exists**. That is why "giving a delta direction a pdf" is mathematically impossible (discussed at length in the graphics section of [502 Hahn 与 Jordan 分解](502-Hahn-与-Jordan-分解.html)).
=== 
反过来，若采样器有正概率命中一个 $\mu$-零集（例如「以概率 $0.1$ 直接返回完美镜面方向 $\omega_{r}$」），则 $P$ 在 $\{\omega_{r}\}$ 上有质量而 $\mu(\{\omega_{r}\})=0$，于是 $P\not\ll\mu$，**不存在密度 $p$**。这就是为什么「给 delta 方向一个 pdf」在数学上不可能（[502 Hahn 与 Jordan 分解](502-Hahn-与-Jordan-分解.html) 图形学视角已详细讨论）。
:::

::: {.bi}
In code the error shows up as follows: `pdf` returns an enormous finite value (an approximation of $\delta$), and the Monte Carlo estimator $f/p$ explodes in variance or produces NaN. **The root cause is not numerical precision; it is that the object being estimated has no Radon–Nikodym derivative.**
=== 
在代码里，这种错误表现为：`pdf` 返回一个极大的有限值（近似 $\delta$），而 Monte Carlo 估计量 $f/p$ 的方差爆炸或产生 NaN。**根本原因不是数值精度，而是被估计的对象没有 RN 导数。**
:::


### 2. 重要性采样权重 $\dfrac{p}{q}$ 的本质就是 RN 导数 / The importance weight is a Radon–Nikodym derivative

::: {.bi}
Suppose the target distribution $P$ and the proposal distribution $Q$ are both absolutely continuous with respect to a reference measure $\mu$ (solid angle measure, or the "area × solid angle" product measure on path space). By the Radon–Nikodym Theorem (valid here since σ-finiteness holds) there are densities $p=\frac{dP}{d\mu}$ and $q=\frac{dQ}{d\mu}$, and the displayed identity below then follows from the **chain rule** (see "uniqueness of the derivative, and notation" above). That is the rigorous origin of the importance-sampling weight.
=== 
设目标分布 $P$ 与提议分布 $Q$ 都关于参考测度 $\mu$ 绝对连续（$\mu$ 可以是立体角测度，也可以是路径空间上的 «area × solid angle» 乘积测度）。则由 RN 定理（σ-有限成立），存在密度 $p=\frac{dP}{d\mu}$、$q=\frac{dQ}{d\mu}$。于是
$$\frac{dP}{dQ}=\frac{dP/d\mu}{dQ/d\mu}=\frac{p}{q}\qquad(Q\text{-a.e.}),$$
这里用了**链式法则**（本节「导数的唯一性与记号」）。这就是重要性采样权重的严格来源：
:::


$$\mathbb{E}_{Q}\Big[\frac{f}{q}\cdot\frac{dP}{dQ}\ldots\Big]\quad\Longleftrightarrow\quad \int f\,dP=\int f\,\frac{dP}{dQ}\,dQ=\int f\,\frac{p}{q}\,q\,d\mu=\int f p\,d\mu.$$

::: {.bi}
Three consequences to remember:
=== 
三条必须记住的推论：
:::

::: {.bi}
1. **The weight is defined only where $q>0$.** If $q(x)=0$ but $p(x)>0$, then $\frac{dP}{dQ}$ does not exist at $x$ and importance sampling is **systematically biased**. This is the engineering form of the condition $h>0$ $\mu$-a.e. in Exercise 9B.9 (equivalent measures): **the proposal must cover the support of the target**.
2. **$p/q$ is an "almost everywhere" object.** It is undefined where $q=0$ or $p=q=0$, but those places carry $Q$-probability zero and do not affect the expectation. This is precisely the a.e. uniqueness of the Radon–Nikodym derivative.
3. **The chain rule lets you change measure in stages.** In path tracing, for example, sample vertices with $q_{1}$ and then directions with $q_{2}$; the total derivative factors, so the two weights can be computed separately and multiplied. In engineering terms: multiply one pdf per bounce.
=== 
1. **权重只在 $q>0$ 处定义。** 若 $q(x)=0$ 但 $p(x)>0$，则 $\frac{dP}{dQ}$ 在 $x$ 处不存在，重要性采样有**系统性偏差**。这就是习题 9B.9 的条件 $h>0$ $\mu$-a.e.（等价测度）的工程版本：**提议分布必须覆盖目标分布的支集**。
2. **$p/q$ 是一个「几乎处处」的对象。** 在 $q=0$ 或 $p=q=0$ 的地方它没有定义，但那些地方 $Q$-概率为零，不影响期望。这正是 RN 导数的 a.e. 唯一性。
3. **链式法则让你可以分步换测度。** 例如路径追踪里先用 $q_{1}$ 采顶点、再用 $q_{2}$ 采方向，总的 $\frac{dP}{dQ}=\frac{dP}{dR}\frac{dR}{dQ}$，两步的权重可以分开算再相乘。工程上这就是「每个 bounce 乘一次 pdf」的道理。
:::


### 3. MIS 的权重就是 RN 导数之比 / MIS weights are ratios of Radon–Nikodym derivatives

::: {.bi}
Multiple importance sampling (MIS) uses $n$ strategies $p_{1},\dots,p_{n}$ and weight functions $w_{i}$ with $\sum_{i}w_{i}=1$. The standard **balance heuristic** takes $w_{i}(x)=p_{i}(x)/\sum_{j}p_{j}(x)$, as displayed. Dividing numerator and denominator by the density of the reference measure reveals that this is **purely a ratio of Radon–Nikodym derivatives**, as the second display shows: $w_{i}$ is the derivative of the $i$-th strategy measure with respect to the sum of all strategy measures. Two conclusions follow at once.
=== 
多重重要性采样（MIS）用 $n$ 个策略 $p_{1},\dots,p_{n}$，权重函数 $w_{i}$ 满足 $\sum_{i}w_{i}=1$。标准的 **balance heuristic** 取
$$w_{i}(x)=\frac{p_{i}(x)}{\sum_{j}p_{j}(x)}.$$
把分子分母同除以参考测度的密度，就看出这**纯粹是一个 RN 导数之比**：
$$w_{i}=\frac{dP_{i}/d\mu}{\sum_{j}dP_{j}/d\mu}=\frac{dP_{i}}{d(\sum_{j}P_{j})}.$$
也就是说，$w_{i}$ 是「第 $i$ 个策略的测度」关于「所有策略测度之和」的 Radon–Nikodym 导数。这个观察立刻给出两个结论：
:::

::: {.bi}
- **MIS is unbiased if and only if** $\sum_{i}w_{i}=1$ $(\sum_{j}P_{j})$-a.e. If the weights sum to some $W(x)$ rather than to $1$, the estimator is biased with bias factor exactly $W$. This explains why the power heuristic with an exponent different from $1$ is still unbiased (the weights still sum to $1$), whereas a cutoff heuristic that discards small weights **is biased** — it throws away the mass that was truncated.
- **Can weights be negative?** If $w_{i}<0$ is allowed (some variance-minimization schemes do that), then $\sum_{i}w_{i}P_{i}$ is a **signed measure**. The Radon–Nikodym argument above still applies (9.36 holds for complex measures), but the variance analysis then needs the framework of [501 全变差](501-全变差.html): the total variation norm of $\sum_{i}w_{i}P_{i}$ exceeds its total mass, and the excess is a lower bound on the variance.
=== 
- **MIS 是无偏的充要条件**是 $\sum_{i}w_{i}=1$ $(\sum_{j}P_{j})$-a.e.。若权重之和不等于 $1$ 而只等于某个 $W(x)$，则估计量有偏，偏差因子正是 $W$。这解释了为什么「power heuristic」在指数不为 $1$ 时仍无偏（它仍满足 $\sum w_{i}=1$），而「cutoff heuristic」（截断小权重）**有偏**——它丢掉了被截断的那部分质量。
- **权重可以为负吗？** 若允许 $w_{i}<0$（某些方差最小化方案会这么做），则 $\sum_{i}w_{i}P_{i}$ 是一个**符号测度**。这时上述 RN 论证仍然有效（9.36 对复测度成立），但需要 [501 全变差](501-全变差.html) 的框架来分析方差：$\|\sum_{i}w_{i}P_{i}\|$ 会大于其总质量，差额就是方差的下界。
:::


### 4. $L^{p}$ 对偶与「最优采样密度」 / $L^{p}$ duality and the optimal sampling density

::: {.bi}
9.42 has a less well-known rendering application. Consider the **optimal importance sampling** problem: minimize the variance displayed below, subject to $\|q\|_{1}=1$ and $q\ge0$. The optimum is $q^{*}=|f|/\int|f|\,d\mu$ (for $f\ge0$, $q^{*}\propto f$, that is, "sample in proportion to contribution"). Making that conclusion rigorous needs $f\in L^{1}$ and $q\in L^{1}$, and the condition for $f^{2}/q$ to lie in $L^{1}$ is exactly $f\in L^{2}(q\,d\mu)$. What 9.42 tells us: **"measuring error in the $L^{2}$ norm" and "measuring mass in the $L^{1}$ norm" are the two dual faces of one thing** — because the dual of $L^{2}$ is $L^{2}$ itself, while the dual of $L^{1}$ is $L^{\infty}$.
=== 
9.42 有一个不太为人知的渲染应用。考虑**最优重要性采样**问题：在 $\|q\|_{1}=1$、$q\ge0$ 的约束下最小化
$$\mathrm{Var}_{q}\Big[\frac{f}{q}\Big]=\int\frac{f^{2}}{q}\,d\mu-\Big(\int f\,d\mu\Big)^{2}.$$
最优解是 $q^{*}=\frac{|f|}{\int|f|\,d\mu}$（当 $f\ge0$ 时 $q^{*}\propto f$，即「按贡献比例采样」）。这个结论的严格表述需要 $f\in L^{1}$、$q\in L^{1}$，而 $\frac{f^{2}}{q}$ 属于 $L^{1}$ 的条件正是 $f\in L^{2}(q\,d\mu)$。9.42 告诉我们：**「用 $L^{2}$ 范数度量误差」与「用 $L^{1}$ 范数度量质量」是同一件事的对偶两面**——因为 $L^{2}$ 的对偶是 $L^{2}$ 自己，而 $L^{1}$ 的对偶是 $L^{\infty}$。
:::

::: {.bi}
More concretely: 9.42 guarantees $\big(L^{1}\big)'\cong L^{\infty}$, so "control $|\varphi(f)|$ for all $f$ with $\|f\|_{1}\le1$" is equivalent to "$\|\varphi\|$ corresponds to an $L^{\infty}$ function". This explains why **an $L^{\infty}$-type error bound (maximum relative error) is more conservative and more reliable in adaptive sampling than an $L^{1}$-type bound (mean absolute error)**: the former corresponds to a "peak" in the dual space, the latter to a "total".
=== 
更具体地：9.42 保证了 $(L^{1})'\cong L^{\infty}$，于是「对所有 $\|f\|_{1}\le1$ 的 $f$ 控制 $|\varphi(f)|$」等价于「$\|\varphi\|$ 对应一个 $L^{\infty}$ 函数」。这解释了为什么**自适应采样里用 $L^{\infty}$ 型的误差界（最大相对误差）比用 $L^{1}$ 型的（平均绝对误差）更保守也更可靠**：前者对应对偶空间里的「峰值」，后者对应「总量」。
:::


### 5. 与下一卷的接口 / Interfaces with the next volume

::: {.bi}
- 9.36 is the **only** rigorous basis for "a continuous random variable has a density function" in [602 分布、密度与大数定律](602-分布、密度与大数定律.html).
- 9.42 generalizes "every linear functional on $L^{2}$ is given by an inner product" from [704 L2 空间与球谐投影](704-L2-空间与球谐投影.html), and is the foundation of every convergence discussion for spherical-harmonic expansions.
- 9.41 ($|h|=1$) corresponds, in [705 从测度论到路径追踪](705-从测度论到路径追踪.html), to "the measure on path space differs from its absolute-value measure only by a phase" — for a real-valued rendering equation this encodes the physical situations in which contributions may be negative (for instance boundary terms in differential rendering).
=== 
- 9.36 是 [602 分布、密度与大数定律](602-分布、密度与大数定律.html) 中「连续型随机变量有密度函数」的**唯一**严格依据。
- 9.42 是 [704 L2 空间与球谐投影](704-L2-空间与球谐投影.html) 中「$L^{2}$ 上的线性泛函都由内积给出」的推广，也是球谐展开收敛性讨论的基础。
- 9.41（$|h|=1$）在 [705 从测度论到路径追踪](705-从测度论到路径追踪.html) 里对应「路径空间的测度与它的绝对值测度只差一个相位」——对实值渲染方程，这意味着「贡献可以为负」的物理情形（例如差分渲染的边界项）。
:::


## 自测 / Self-check


::: {.callout .question head="自测 1：RN 定理中 σ-有限假设用在证明的哪两处？能否只用「$\mu$ 半有限」？ / Self-check 1"}
::: {.bi}
**Question.** Where in the proof of the Radon–Nikodym Theorem is the σ-finiteness hypothesis used, and would "$\mu$ semifinite" suffice?
**Answer.** In two places: (i) layer 1 needs $\nu+\mu$ to be a **finite** measure in order to use the Hölder estimate $(\nu(X)+\mu(X))^{1/2}$ of 9.38; (ii) layer 2 needs $X_{k}\uparrow X$ with $\mu(X_{k})<\infty$ in order to reduce the general case to the finite case.
:::


Semifiniteness — every set of positive measure contains a subset of finite positive measure — does not rescue the theorem: the counting measure of Exercise 9B.13 behaves perfectly well under semifiniteness (every nonempty set contains a singleton, and singletons have measure $1<\infty$), yet Radon–Nikodym still fails there. So σ-finiteness is **necessary**, at least along this proof route, and cannot be weakened to semifiniteness.

::: {.bi}

=== 
用在两处：(i) 第 1 层需要 $\nu+\mu$ 是**有限**测度才能用 9.38 的 Hölder 估计 $(\nu(X)+\mu(X))^{1/2}$；(ii) 第 2 层需要 $X_{k}\uparrow X$ 且 $\mu(X_{k})<\infty$ 才能把一般情形化归到有限情形。
:::


「半有限」（每个正测度集含有限正测度子集）不足以救回定理：习题 9B.13 的计数测度在半有限性上表现良好（每个非空集含单点，单点测度 $1<\infty$），但 RN 仍然失败。所以 σ-有限是**必要的**（至少在这个证明路线下），不能弱化到半有限。
:::



::: {.callout .question head="自测 2：为什么 9.36 的证明要在 $L^{2}(\nu+\mu)$ 而不是 $L^{1}(\nu)$ 上做？ / Self-check 2"}
::: {.bi}
**Question.** Why is the proof of 9.36 carried out on $L^{2}(\nu+\mu)$ rather than on $L^{1}(\nu)$?
**Answer.** Because the **Riesz Representation Theorem** (8.47) is needed, and it holds only on Hilbert spaces: $L^{2}$ is one, $L^{1}$ is not. Concretely, $\varphi(f)=\int f\,d\nu$ has to be written as an inner product $\langle f,g\rangle=\int fg\,d(\nu+\mu)$, which requires $f,g\in L^{2}(\nu+\mu)$.
:::


A bonus: $L^{2}(\nu+\mu)\subseteq L^{1}(\nu)$ (because $\nu\le\nu+\mu$ and $\nu$ is finite, by Hölder), so $\varphi$ is defined and continuous on $L^{2}$. Working on $L^{1}(\nu)$ would define $\int f\,d\nu$ perfectly well, but would leave no inner-product structure to exploit.

::: {.bi}

=== 
因为需要 **Riesz 表示定理**（8.47），它只在 Hilbert 空间上成立，而 $L^{2}$ 是 Hilbert 空间、$L^{1}$ 不是。具体地，$\varphi(f)=\int f\,d\nu$ 要被写成内积 $\langle f,g\rangle=\int fg\,d(\nu+\mu)$，这要求 $f,g\in L^{2}(\nu+\mu)$。
:::


附带好处：$L^{2}(\nu+\mu)\subseteq L^{1}(\nu)$（因为 $\nu\le\nu+\mu$ 且 $\nu$ 有限，由 Hölder），所以 $\varphi$ 在 $L^{2}$ 上有定义且连续。若在 $L^{1}(\nu)$ 上做，$\int f\,d\nu$ 对 $f\in L^{1}(\nu)$ 当然有定义，但没有内积结构可用。
:::



::: {.callout .question head="自测 3：9.41 中「$|h|=1$」是怎么来的？只用了一行论证，请复述。 / Self-check 3"}
::: {.bi}
**Question.** Where does "$|h|=1$" in 9.41 come from? It is a one-line argument; restate it.
**Answer.** From $d\nu=h\,d|\nu|$, apply **9.10** to that identity: the total variation measure of $h\,d|\nu|$ is $|h|\,d|\nu|$. But $h\,d|\nu|=\nu$, whose total variation measure is $|\nu|$. Hence $|\nu|=|h|\,|\nu|$, that is, $\int_{E}(1-|h|)\,d|\nu|=0$ for every $E$; taking $E=\{1-|h|>0\}$ and $E=\{1-|h|<0\}$ shows both are $|\nu|$-null. Therefore $|h|=1$ $|\nu|$-a.e.
:::


The point: **9.10 says "the total variation of $h\,d\mu$ is $|h|\,d\mu$", and that statement cost the whole $\varepsilon$-argument of the complex case in note 501**, yet here it is invoked in a single line. That is the payoff of sharpening the tool before using it.

::: {.bi}

=== 
由 $d\nu=h\,d|\nu|$，把 **9.10** 用于这个等式：测度 $h\,d|\nu|$ 的全变差测度等于 $|h|\,d|\nu|$。但 $h\,d|\nu|=\nu$，其全变差测度就是 $|\nu|$。故 $|\nu|=|h|\,|\nu|$，即 $\int_{E}(1-|h|)\,d|\nu|=0$ 对一切 $E$，取 $E=\{1-|h|>0\}$ 与 $E=\{1-|h|<0\}$ 得两个集合都是 $|\nu|$-零集。故 $|h|=1$ $|\nu|$-a.e.。
:::


关键：**9.10 说的是「$h\,d\mu$ 的全变差是 $|h|\,d\mu$」，这条在 501 篇花了整个复情形的 $\varepsilon$ 论证才证出来**，此处一行调用。这就是「先把工具磨快，再用来砍柴」的收益。
:::



::: {.callout .question head="自测 4：9.42 的证明中，$\nu(E)=\varphi(\chi_{E})$ 为什么是可数加性的？哪一步用到 $\varphi$ 的连续性？ / Self-check 4"}
::: {.bi}
**Question.** In the proof of 9.42, why is $\nu(E)=\varphi(\chi_{E})$ countably additive, and which step uses the continuity of $\varphi$?
**Answer.** Countable additivity comes from the first display below, namely that $\chi_{\bigcup_{k}E_{k}}$ is the sum of the $\chi_{E_{k}}$ **converging in the $L^{p}$ norm**, after which continuity of $\varphi$ converts the norm limit into a numerical limit, as the second display shows. So continuity is used exactly at "convergence of the series implies convergence of the functional values". If $\varphi$ were merely linear and **not** continuous, that step could fail and $\nu$ would not be a measure.
=== 
可数加性来自
$$\chi_{\bigcup_{k}E_{k}}=\sum_{k=1}^{\infty}\chi_{E_{k}}\quad\text{（在}\ L^{p}\ \text{范数下收敛）},$$
再用 $\varphi$ 连续把「范数极限」推成「数值极限」：
$$\varphi\Big(\sum_{k=1}^{n}\chi_{E_{k}}\Big)\to\varphi\Big(\sum_{k=1}^{\infty}\chi_{E_{k}}\Big).$$
所以连续性正好用在「级数收敛 $\Rightarrow$ 泛函值收敛」这一步。若 $\varphi$ 只是线性而**不**连续，上式可能失败，$\nu$ 就不是测度。
:::

:::



::: {.callout .question head="自测 5：9.42 对 $p=\infty$ 成立吗？对 $p=1$ 需要什么额外假设？ / Self-check 5"}
::: {.bi}
**Question.** Does 9.42 hold for $p=\infty$? What extra hypothesis is needed for $p=1$?
**Answer.** For $p=\infty$: **it fails**. The space $\big(L^{\infty}\big)'$ is strictly larger than $L^{1}$ and contains finitely additive measures (such as Banach-limit-type functionals), which have no Radon–Nikodym derivative.
:::


For $p=1$: it holds, but $\mu$ must be **σ-finite**. The reason is the same as for the Radon–Nikodym Theorem: the proof constructs $\nu\ll\mu$ and then invokes 9.36, which needs σ-finiteness. Exercise 9B.15 gives the full proof.

::: {.bi}

=== 
$p=\infty$：**不成立**。$\big(L^{\infty}\big)'$ 严格大于 $L^{1}$，包含有限可加测度（如 Banach 极限型泛函），它们没有 RN 导数。
:::


$p=1$：成立，但需要 $\mu$ **σ-有限**。理由与 RN 定理相同：证明中要构造 $\nu\ll\mu$ 再用 9.36，而 9.36 需要 σ-有限。习题 9B.15 给出完整证明。
:::



::: {.callout .question head="自测 6：请写出 $\dfrac{d\nu}{d\mu}$ 的两条「微积分式」运算法则并说明来源。 / Self-check 6"}
::: {.bi}
**Question.** State the two "calculus-like" rules for $\dfrac{d\nu}{d\mu}$ and explain where they come from.
**Answer.** **(i) The chain rule**: if $\nu\ll\rho\ll\mu$ then the first display below holds $\mu$-a.e. Source: $d\nu=\frac{d\nu}{d\rho}d\rho=\frac{d\nu}{d\rho}\cdot\frac{d\rho}{d\mu}d\mu$, followed by uniqueness of the Radon–Nikodym derivative (in the $L^{1}$ sense).
:::


**(ii) The inverse-function rule**: if $\nu$ and $\mu$ are mutually absolutely continuous and both σ-finite, then $\frac{d\nu}{d\mu}>0$ $\mu$-a.e. and the second display below holds $\nu$-a.e. Source: first the chain rule gives $\frac{d\nu}{d\mu}\frac{d\mu}{d\nu}=\frac{d\nu}{d\nu}=1$, then take reciprocals.

**Note**: neither rule is a genuine division; both are shorthand for "the product equals $1$" or "the product equals the composite derivative". All the arithmetic happens inside $L^{1}$, almost everywhere.

::: {.bi}

=== 
**(i) 链式法则**：若 $\nu\ll\rho\ll\mu$，则
$$\frac{d\nu}{d\mu}=\frac{d\nu}{d\rho}\cdot\frac{d\rho}{d\mu}\qquad(\mu\text{-a.e.}).$$
来源：$d\nu=\frac{d\nu}{d\rho}d\rho=\frac{d\nu}{d\rho}\cdot\frac{d\rho}{d\mu}d\mu$，再用 RN 导数的唯一性（在 $L^{1}$ 意义下）。
:::


**(ii) 反函数法则**：若 $\nu$ 与 $\mu$ 互相绝对连续且都是 σ-有限的，则 $\frac{d\nu}{d\mu}>0$ $\mu$-a.e.，且
$$\frac{d\mu}{d\nu}=\Big(\frac{d\nu}{d\mu}\Big)^{-1}\qquad(\nu\text{-a.e.}).$$
来源：先由链式法则 $\frac{d\nu}{d\mu}\frac{d\mu}{d\nu}=\frac{d\nu}{d\nu}=1$，再取倒数。

**注意**：这两条都不是「真正的除法」，而是「乘积等于 $1$ 或等于复合导数」的缩写。所有运算都在 $L^{1}$ 中、a.e. 意义下进行。
:::


## 关联 / See also

::: {.bi}
- [502 Hahn 与 Jordan 分解](502-Hahn-与-Jordan-分解.html) — the prerequisite: 9.32 defines absolute continuity, 9.35 gives $\nu=\nu_{a}+\nu_{s}$, and 9.36 adds $\nu_{a}=h\,d\mu$. Conversely 9.41 supplies fresh proofs of Hahn and Jordan, so the three notes form a closed loop.
- [501 全变差](501-全变差.html) — the proof of 9.41 uses 9.10 of note 501 (the total variation of $h\,d\mu$ is $|h|\,d\mu$); the complex-case reduction (layer 3) of 9.36 uses the decomposition $|\nu|\pm\nu$, whose legitimacy rests on 9.11 ($|\nu|$ is a measure).
- [704 L2 空间与球谐投影](704-L2-空间与球谐投影.html) — the engine of the proof of 9.36 is the Hilbert-space Riesz Representation Theorem, and 9.42 at $p=2$ is that theorem realized on $L^{2}(\mu)$. Every convergence discussion for spherical-harmonic expansions rests on $L^{2}$ duality.
- [702 重要性采样与测度变换](702-重要性采样与测度变换.html) — the identity $\frac{dP}{dQ}=\frac{p}{q}$ there is the $\frac{d\nu}{d\mu}$ of this note; the chain rule corresponds to changing measure in stages; $h>0$ a.e. (Exercise 9B.9) corresponds to the proposal covering the support. All the algebra of that note is licensed by 9.36.
- [602 分布、密度与大数定律](602-分布、密度与大数定律.html) — the only rigorous basis for "a continuous random variable has a density function" is 9.36; without it, "density" is a mere formal symbol.
- [803 定理速查](803-定理速查.html) — index entries for 9.36, 9.41 and 9.42, plus the prerequisite entries 7.25, 7.26 and 8.47.
- [804 术语表](804-术语表.html) — entries for Radon–Nikodym derivative, dual space, reflexive and dual exponent.
=== 
- [502 Hahn 与 Jordan 分解](502-Hahn-与-Jordan-分解.html) —— 本篇的前置：9.32 定义绝对连续，9.35 给出 $\nu=\nu_{a}+\nu_{s}$，而 9.36 补上 $\nu_{a}=h\,d\mu$。反过来，9.41 又给出 Hahn/Jordan 的新证明，三篇构成闭环。
- [501 全变差](501-全变差.html) —— 9.41 的证明直接用 501 篇的 9.10（$|h\,d\mu|$ 的全变差是 $|h|\,d\mu$）；9.36 的复测度化归（第 3 层）用 $|\nu|\pm\nu$ 的分解，其合法性依赖 9.11（$|\nu|$ 是测度）。
- [704 L2 空间与球谐投影](704-L2-空间与球谐投影.html) —— 9.36 的证明发动机是 Riesz 表示定理（Hilbert 空间版本），而 9.42 在 $p=2$ 时就是这个定理在 $L^{2}(\mu)$ 上的具体实现。球谐展开的收敛性讨论全部建立在 $L^{2}$ 对偶之上。
- [702 重要性采样与测度变换](702-重要性采样与测度变换.html) —— $\frac{dP}{dQ}=\frac{p}{q}$ 就是本笔记的 $\frac{d\nu}{d\mu}$；链式法则对应「分步换测度」；$h>0$ a.e.（习题 9B.9）对应「提议分布覆盖支集」。这一篇的全部代数都靠 9.36 保证合法性。
- [602 分布、密度与大数定律](602-分布、密度与大数定律.html) —— 「连续型随机变量有密度函数」这句话的严格依据只有 9.36；没有它，「密度」只是形式记号。
- [803 定理速查](803-定理速查.html) —— 9.36、9.41、9.42 的索引条目，以及 7.25、7.26、8.47 的前置条目。
- [804 术语表](804-术语表.html) —— Radon–Nikodym derivative（Radon–Nikodym 导数）、dual space（对偶空间）、reflexive（自反）、dual exponent（对偶指数）的词条。
:::
