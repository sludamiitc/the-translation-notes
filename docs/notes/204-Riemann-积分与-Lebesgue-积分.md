---
id: 204
title: Riemann 积分与 Lebesgue 积分
topics: [measure-theory, integration]
sources: ["Axler, Measure, Integration & Real Analysis, §3B, PDF p.112–119（书页 93–100）"]
lang: zh-en
status: 译完
chapter: Axler 3B
---



::: {.callout .abstract head="本篇讲什么 / What this note covers"}
::: {.bi}
The second half of §3B uses the machinery already built to answer an old question: **which functions are Riemann integrable?** The answer is purely measure-theoretic: a bounded $f$ on $[a,b]$ is Riemann integrable **iff** its set of discontinuities is a null set (Theorem 3.34). Moreover, whenever $f$ is integrable the two integrals agree, so from then on $\int_a^b f$ denotes the Lebesgue integral (Definition 3.39).
The skeleton of the proof is "sandwich $f$ between step functions": split $[a,b]$ into $2^{n}$ equal parts and use the infimum/supremum on each part to build $g_n\le f\le h_n$; the $g_n$ increase and the $h_n$ decrease, and their limits $f^{L},f^{U}$ are the "local lower/upper limits"; the lower and upper Riemann sums are exactly the integrals of $g_n,h_n$, so the Bounded Convergence Theorem gives $L(f)=\int f^{L}$ and $U(f)=\int f^{U}$ in the limit. Integrability then becomes $\int(f^{U}-f^{L})=0$, i.e. $f^{U}=f^{L}$ almost everywhere — which is "continuous almost everywhere".
After that come four approximation theorems: functions in $L^{1}$ can be approximated in $L^{1}$-norm by **simple functions** (3.44), **step functions** (3.47), and **continuous functions with bounded support** (3.48). Theorem 3.48 is a key ingredient in the proof of the Lebesgue Differentiation Theorem of §4B.
=== 
§3B 的后半段用前面搭好的机器回答一个老问题：**哪些函数 Riemann 可积？** 答案是纯测度的：$[a,b]$ 上的有界函数 $f$ Riemann 可积 $\iff$ $f$ 的不连续点集是零测集（定理 3.34）。而且只要可积，两个积分值相等，于是 $\int_a^b f$ 从此改指 Lebesgue 积分（定义 3.39）。
证明的骨架是"用阶梯函数夹住 $f$"：把 $[a,b]$ 作 $2^n$ 等分，取每段的下确界/上确界造出 $g_n\le f\le h_n$；$g_n$ 单调上升、$h_n$ 单调下降，它们的极限 $f^{L},f^{U}$ 就是"局部下极限/上极限"；上下 Riemann 和正好是 $g_n,h_n$ 的积分，用有界收敛定理取极限即得 $L(f)=\int f^{L}$、$U(f)=\int f^{U}$。可积性于是变成 $\int(f^{U}-f^{L})=0$，即 $f^{U}=f^{L}$ 几乎处处——这就是"几乎处处连续"。
之后是四个逼近定理：$L^{1}$ 中的函数可被**简单函数**（3.44）、**阶梯函数**（3.47）、**连续紧支撑函数**（3.48）在 $L^{1}$ 范数下任意逼近。3.48 是 §4B 的 Lebesgue 微分定理证明的关键零件。
:::

:::


## 0. 读前准备 / Prerequisites

::: {.bi}
Before reading, be sure of the following.
=== 
读这一篇之前，先确认下面这些东西。
:::


- **EN**  **Upper and lower Riemann sums, and Riemann integrability**: a partition $P$ of $[a,b]$, the sums $L(f,P,[a,b])$, $U(f,P,[a,b])$, and "$f$ is Riemann integrable $\iff$ $\sup_P L=\inf_P U$". This is calculus material; this note uses it directly.
  **ZH**  **上下 Riemann 和与 Riemann 可积的定义**：$[a,b]$ 的划分 $P$、$L(f,P,[a,b])$、$U(f,P,[a,b])$、以及"$f$ Riemann 可积 $\iff$ $\sup_P L=\inf_P U$"。这套东西是微积分课的内容，本篇直接使用。
- **EN**  **The Bounded Convergence Theorem (3.26)** ([203 控制收敛定理](203-控制收敛定理.html)): this note uses it twice — once inside the proof of 3.34 to pass to the limit with $g_n,h_n$, and once implicitly in the approximation arguments of 3.47/3.48. Its two hypotheses hold automatically on $[a,b]$: $\lambda([a,b])<\infty$ and the functions are bounded.
  **ZH**  **有界收敛定理（3.26）**（[203 控制收敛定理](203-控制收敛定理.html)）：本篇两次用它——一次在 3.34 的证明里对 $g_n,h_n$ 取极限，一次在 3.47/3.48 的逼近论证中隐含使用。注意它的两个前提在 $[a,b]$ 上自动满足：$\lambda([a,b])<\infty$，且被积函数有界。
- **EN**  **Properties of the integral of nonnegative functions** ([201 非负函数积分](201-非负函数积分.html)): the fact "$\int\varphi\,d\mu=0$ with $\varphi\ge0$ $\Rightarrow$ $\varphi=0$ a.e." is the entire basis of the last step of 3.34.
  **ZH**  **非负函数积分的性质**（[201 非负函数积分](201-非负函数积分.html)）："$\int \varphi\,d\mu=0$ 且 $\varphi\ge0$ $\Rightarrow$ $\varphi=0$ a.e." 这条事实是 3.34 最后一步的全部依据。
- **EN**  **Simple functions and step functions**: a simple function is a finite linear combination of characteristic functions of sets; a step function is a finite linear combination of characteristic functions of intervals (Definition 3.46). The only difference is "sets" versus "intervals".
  **ZH**  **简单函数与阶梯函数**：简单函数是有限个指示函数的线性组合；阶梯函数是区间指示函数的线性组合（定义 3.46）。两者的差别只在"集合"与"区间"。
- **EN**  **The $L^{1}$ norm** (Definition 3.40 of this note): $\|f\|_1=\int|f|\,d\mu$. It is the common language of the last four sections.
  **ZH**  **$L^{1}$ 范数**（本篇定义 3.40）：$\|f\|_1=\int|f|\,d\mu$。它是后四节的共同语言。
- **EN**  **Approximation properties of Borel sets** ([104 Lebesgue 测度](104-Lebesgue-测度.html), 2.71(e) in Axler): for every Borel set $A$ and every $\varepsilon>0$ there is an open set $G\supseteq A$ with $|G\setminus A|<\varepsilon$. The proof of 3.47 rests entirely on this.
  **ZH**  **Borel 集的逼近性质**（[104 Lebesgue 测度](104-Lebesgue-测度.html)，原文 2.71(e)）：任何 Borel 集 $A$ 与任意 $\varepsilon>0$，存在开集 $G\supseteq A$ 使 $|G\setminus A|<\varepsilon$。3.47 的证明完全建立在这条上。


::: {.callout .warning head="两个&quot;积分&quot;必须始终分清 / Never confuse the two integrals"}
::: {.bi}
Before 3.34 the symbol $\int_a^b f$ means the **Riemann** integral (partitions, upper and lower sums); after 3.39 it means the **Lebesgue** integral (integration against $\lambda$). The whole content of 3.34 is that the two agree **numerically** whenever $f$ is Riemann integrable, which is why 3.39 may redirect the notation without creating ambiguity. Do not reverse the logical order while reading: **first equality, then renaming.**
=== 
$\int_a^b f$ 在 3.34 之前指 **Riemann 积分**（划分、上下和），在 3.39 之后指 **Lebesgue 积分**（对 $\lambda$ 积分）。3.34 的全部内容就是证明这两者在"$f$ Riemann 可积"的场合**数值相等**，所以 3.39 才敢把记号改指 Lebesgue 积分而不产生歧义。读的时候不要把这个逻辑顺序倒过来：**先有相等，才有改名。**
:::

:::


## 3B-9 Riemann 可积与几乎处处连续 / Riemann Integrable ⟺ Continuous Almost Everywhere（3.34）

::: {.bi}
We can now use the tools we have developed to characterize the Riemann integrable functions. In the theorem below, the left side of the last equation denotes the Riemann integral.
=== 
现在可以用已经造好的工具刻画 Riemann 可积函数了。在下面的定理里，最后一个等式的左端指的是 Riemann 积分。
:::



::: {.callout .theorem head="定理 3.34（Riemann 可积 $\iff$ 连续几乎处处 / Riemann integrable $\iff$ continuous almost everywhere）"}
::: {.bi}
Suppose $a<b$ and $f:[a,b]\to\mathbb{R}$ is a bounded function. Then $f$ is Riemann integrable if and only if
$$
\big|\{x\in[a,b]: f\ \text{is not continuous at}\ x\}\big|=0.
$$
Furthermore, if $f$ is Riemann integrable and $\lambda$ denotes Lebesgue measure on $\mathbb{R}$, then $f$ is Lebesgue measurable and
$$
\int_a^b f=\int_{[a,b]} f\,d\lambda.
$$
=== 
设 $a<b$，$f:[a,b]\to\mathbb{R}$ 是有界函数。则 $f$ Riemann 可积当且仅当 $f$ 在 $x$ 处不连续的点 $x$ 构成的集合是零测集，即上式左边的集合测度为 $0$。进一步，若 $f$ Riemann 可积，且 $\lambda$ 表示 $\mathbb{R}$ 上的 Lebesgue 测度，则 $f$ 是 Lebesgue 可测的，并且 Riemann 积分与 Lebesgue 积分相等（见上式第二式）。
:::

:::


::: {.bi}
It is worth reading the theorem's "shape" first: it exchanges an **analytic** property (feasibility of approximation by partitions) for a **measure-theoretic** one (the size of the bad set). After the exchange, deciding integrability no longer requires constructing partitions, only estimating the set of discontinuities.
=== 
这个定理值得先读懂它的"形状"：它把一个**分析**性质（用划分逼近的可行性）换成一个**测度**性质（坏点集的大小）。换过之后，判断可积性不再需要构造划分，只需要估计不连续点集。
:::



::: {.callout .proof head="证明（完整）/ Proof"}
::: {.bi}
**Step 1: build the two sequences of step functions that sandwich $f$.**
:::


Suppose $n\in\mathbb{Z}^{+}$. Consider the partition $P_n$ that divides $[a,b]$ into $2^{n}$ subintervals of equal size. Let $I_1,\dots,I_{2^{n}}$ be the corresponding closed subintervals, each of length $(b-a)/2^{n}$. Let
$$
g_n=\sum_{j=1}^{2^{n}}\Big(\inf_{I_j}f\Big)\chi_{I_j},
\qquad
h_n=\sum_{j=1}^{2^{n}}\Big(\sup_{I_j}f\Big)\chi_{I_j}.
\tag{3.35}
$$
The lower and upper Riemann sums of $f$ for the partition $P_n$ are then given by integrals. Specifically,
$$
L(f,P_n,[a,b])=\int_{[a,b]}g_n\,d\lambda,
\qquad
U(f,P_n,[a,b])=\int_{[a,b]}h_n\,d\lambda,
\tag{3.36}
$$
where $\lambda$ is Lebesgue measure on $\mathbb{R}$.

::: {.bi}

=== 
**第一步：造出夹住 $f$ 的两列阶梯函数。**
:::


设 $n\in\mathbb{Z}^{+}$。考虑把 $[a,b]$ 分成 $2^{n}$ 个等长子区间的划分 $P_n$。记对应的闭子区间为 $I_1,\dots,I_{2^{n}}$，每个长度为 $(b-a)/2^{n}$。令 $g_n,h_n$ 如上式 $(3.35)$：每段取 $f$ 的下确界（对上式中的 $g_n$）与上确界（对 $h_n$），乘以该段的指示函数再求和。于是 $f$ 关于划分 $P_n$ 的下、上 Riemann 和可以用积分写出来，即上式 $(3.36)$，其中 $\lambda$ 是 $\mathbb{R}$ 上的 Lebesgue 测度。
:::



::: {.callout .proof head="证明（续）/ Proof, continued"}
::: {.bi}
**Step 2: fix the technical problem at the shared endpoints.**
:::


The definitions of $g_n$ and $h_n$ given in 3.35 are actually just a first draft. A slight problem arises at each point that is in two of the intervals $I_1,\dots,I_{2^{n}}$ (in other words, at endpoints of these intervals other than $a$ and $b$). At each of these points, change the value of $g_n$ to be the infimum of $f$ over the union of the two intervals that contain the point, and change the value of $h_n$ to be the supremum of $f$ over the union of the two intervals that contain the point. This change modifies $g_n$ and $h_n$ on only a finite number of points. Thus the integrals in 3.36 are not affected. This change is needed in order to make 3.38 true (otherwise the two sets in 3.38 might differ by at most countably many points, which would not really change the proof but which would not be as aesthetically pleasing).

::: {.bi}

=== 
**第二步：处理端点重叠的技术问题。**
:::


3.35 只是定义的第一稿，有一个小毛病：每个同时落在两个区间 $I_1,\dots,I_{2^{n}}$ 里的点（也就是除 $a,b$ 之外的那些端点）会被重复计入。原文的处理是：在每一个这样的点上，把 $g_n$ 的值改成"包含该点的两个区间之并上 $f$ 的下确界"，把 $h_n$ 的值改成"包含该点的两个区间之并上 $f$ 的上确界"。这个修改只改动有限多个点，因此 3.36 中的积分不受影响；而它之所以必要，是为了让 3.38 成立（否则 3.38 两边的集合可能相差至多可数多个点，证明本质不变，但写法不好看）。
:::



::: {.callout .proof head="证明（续）/ Proof, continued"}
::: {.bi}
**Step 3: monotonicity and the limit functions.**
:::


Clearly $g_1\le g_2\le\cdots$ is an increasing sequence of functions and $h_1\ge h_2\ge\cdots$ is a decreasing sequence of functions on $[a,b]$. Define functions $f^{L}:[a,b]\to\mathbb{R}$ and $f^{U}:[a,b]\to\mathbb{R}$ by
$$
f^{L}(x)=\lim_{n\to\infty}g_n(x),
\qquad
f^{U}(x)=\lim_{n\to\infty}h_n(x).
$$
Both limits exist everywhere (a bounded monotone sequence converges, boundedness coming from the boundedness of $f$), and
$$
f^{L}(x)\le f(x)\le f^{U}(x)\qquad(x\in[a,b]).
$$

::: {.bi}

=== 
**第三步：单调性与极限函数。**
:::


显然 $g_1\le g_2\le\cdots$ 是 $[a,b]$ 上的递增函数列，$h_1\ge h_2\ge\cdots$ 是递减函数列（细分只会让每段上的下确界变大、上确界变小）。定义 $f^{L},f^{U}$ 如上式。这两个极限处处存在（有界单调数列必收敛；有界性来自 $f$ 有界），且恒有 $f^{L}\le f\le f^{U}$。
:::



::: {.callout .proof head="证明（续）/ Proof, continued"}
::: {.bi}
**Step 4: take the limit in 3.36.**
:::


Taking the limit as $n\to\infty$ of both equations in 3.36 and using the Bounded Convergence Theorem (3.26) along with Exercise 7 in Section 1A, we see that $f^{L}$ and $f^{U}$ are Lebesgue measurable functions and
$$
L(f,[a,b])=\int_{[a,b]}f^{L}\,d\lambda,
\qquad
U(f,[a,b])=\int_{[a,b]}f^{U}\,d\lambda,
\tag{3.37}
$$
where $\lambda$ is Lebesgue measure on $\mathbb{R}$. (Here $L(f,[a,b])=\sup_n L(f,P_n,[a,b])$ and $U(f,[a,b])=\inf_n U(f,P_n,[a,b])$ are the lower and upper Riemann integrals.)

::: {.bi}

=== 
**第四步：对 3.36 取极限。**
:::


在 3.36 的两式中令 $n\to\infty$，并使用有界收敛定理（3.26）——这里 $\lambda([a,b])<\infty$，且 $|g_n|,|h_n|\le\sup_{[a,b]}|f|<\infty$，前提全部满足——再配合 §1A 习题 7（原文用它确认极限函数的可测性），得到 $f^{L}$ 与 $f^{U}$ 都是 Lebesgue 可测函数，且上式 $(3.37)$ 成立；其中 $L(f,[a,b])=\sup_n L(f,P_n,[a,b])$、$U(f,[a,b])=\inf_n U(f,P_n,[a,b])$ 分别是下、上 Riemann 积分。
:::



::: {.callout .proof head="证明（续）/ Proof, continued"}
::: {.bi}
**Step 5: translate integrability into an integral condition.**
:::


Now 3.37 implies that $f$ is Riemann integrable if and only if
$$
\int_{[a,b]}\big(f^{U}-f^{L}\big)\,d\lambda=0.
$$
Because $f^{L}(x)\le f(x)\le f^{U}(x)$ for all $x\in[a,b]$, the integrand $f^{U}-f^{L}\ge0$, so the equation above holds if and only if
$$
\big|\{x\in[a,b]: f^{U}(x)\ne f^{L}(x)\}\big|=0.
$$
(A nonnegative function has integral zero if and only if it vanishes almost everywhere; see [201 非负函数积分](201-非负函数积分.html).)

::: {.bi}

=== 
**第五步：把可积性翻译成积分条件。**
:::


由 3.37，$f$ Riemann 可积（即 $L(f,[a,b])=U(f,[a,b])$）当且仅当 $f^{U}-f^{L}$ 在 $[a,b]$ 上的积分为 $0$。因为 $f^{L}(x)\le f(x)\le f^{U}(x)$ 对一切 $x\in[a,b]$ 成立，被积函数 $f^{U}-f^{L}\ge0$，故上式成立当且仅当 $\{x\in[a,b]:f^{U}(x)\ne f^{L}(x)\}$ 是零测集。（非负函数的积分为零 $\iff$ 该函数几乎处处为零，见 [201 非负函数积分](201-非负函数积分.html)。）
:::



::: {.callout .proof head="证明（续）/ Proof, continued"}
::: {.bi}
**Step 6: recognize $f^{U}\ne f^{L}$ as "discontinuity".**
:::


The remaining details of the proof can be completed by noting that
$$
\{x\in[a,b]: f^{U}(x)\ne f^{L}(x)\}=\{x\in[a,b]: f\ \text{is not continuous at}\ x\}.
\tag{3.38}
$$
Intuition: $f^{U}(x)$ is the limit of the local suprema of $f$ near $x$ as the interval shrinks, i.e. $\limsup_{y\to x}f(y)$; $f^{L}(x)$ corresponds to $\liminf_{y\to x}f(y)$. And $f$ is continuous at $x$ $\iff$ $\liminf_{y\to x}f(y)=\limsup_{y\to x}f(y)=f(x)$. Hence "$f^{U}(x)\ne f^{L}(x)$" and "$f$ is discontinuous at $x$" are the same thing. (A rigorous verification of 3.38 is Exercise 3B.8; at the endpoints $a,b$ one reads one-sided limits, and replacing $[a,b]$ by a function on $\mathbb{R}$ changes no measure-theoretic conclusion.)

Thus the first half is proved: $f$ is Riemann integrable $\iff$ its set of discontinuities is a null set.

::: {.bi}

=== 
**第六步：把 $f^{U}\ne f^{L}$ 认成"不连续"。**
:::


剩下的细节由上面的等式 $(3.38)$ 完成。直观理由：$f^{U}(x)$ 是"$f$ 在 $x$ 附近的局部上确界"随区间收缩的极限，正是 $\limsup_{y\to x}f(y)$；$f^{L}(x)$ 对应 $\liminf_{y\to x}f(y)$。而 $f$ 在 $x$ 处连续 $\iff$ $\liminf_{y\to x}f(y)=\limsup_{y\to x}f(y)=f(x)$。所以"$f^{U}(x)\ne f^{L}(x)$"与"$f$ 在 $x$ 处不连续"是同一件事。（3.38 的严格验证见习题 3B.8；端点 $a,b$ 处按单侧极限理解，把 $[a,b]$ 换成 $\mathbb{R}$ 上的函数不改变任何测度结论。）

至此前半部分证完：$f$ Riemann 可积 $\iff$ 不连续点集是零测集。
:::



::: {.callout .proof head="证明（续完：定理的第二句）/ Proof, concluded"}
::: {.bi}
**Step 7: the two extra conclusions when $f$ is integrable.**
:::


Suppose $f$ is Riemann integrable. Then $f^{L}=f^{U}$ a.e., and at the points where $f^{L}=f^{U}$ we also have $f^{L}\le f\le f^{U}$, hence $f=f^{L}$ a.e. Since $f^{L}$ is a limit of step functions and hence Lebesgue measurable, $f$ agrees a.e. with a Lebesgue measurable function, so $f$ is Lebesgue measurable. Changing values on a null set does not change any integral, so
$$
\int_{[a,b]}f\,d\lambda=\int_{[a,b]}f^{L}\,d\lambda=L(f,[a,b])=\int_a^b f,
$$
the last equality being the definition of integrability. (Axler states this second sentence of 3.34 without proof; the argument above is the standard one.)

::: {.bi}

=== 
**第七步：可积时的两个额外结论。**
:::


设 $f$ Riemann 可积。则 $f^{L}=f^{U}$ a.e.，而在 $f^{L}=f^{U}$ 的点上又有 $f^{L}\le f\le f^{U}$，故 $f=f^{L}$ a.e.。由于 $f^{L}$ 是阶梯函数列的极限、从而是 Lebesgue 可测的，$f$ 与一个 Lebesgue 可测函数 a.e. 相等，故 $f$ 是 Lebesgue 可测的。再由"零测集上的改值不改变积分"得上面那串等式，最后一个等号是可积性的定义。证毕。
$\blacksquare$
:::


### 3.34 的三个直接推论（译者补充）/ Three immediate corollaries


::: {.callout .note head="这三条不是原文的编号结论 / These are not numbered results of Axler"}
::: {.bi}
They are the immediate uses of 3.34, recorded here because later chapters take them for granted again and again.
=== 
它们是 3.34 的即时效用，写在这里是因为后续章节会反复默认使用。
:::

:::


::: {.bi}
1. **Monotone functions are Riemann integrable.** Let $f:[a,b]\to\mathbb{R}$ be monotone. A monotone function can only have jump discontinuities, and each jump corresponds to a nonempty open interval $(f(x-),f(x+))$; these intervals are pairwise disjoint, so there are at most countably many jumps (pick one rational in each interval to inject them into $\mathbb{Q}$). Hence the set of discontinuities is at most countable, of measure $0$, and 3.34 gives Riemann integrability.
2. **Countably many discontinuities $\Rightarrow$ integrable.** The previous argument generalizes at once: a bounded function is integrable as soon as its set of discontinuities is countable (or, more generally, of measure zero). The classical example is the Riemann function $R(x)=1/q$ at a reduced fraction $x=p/q$ and $R(x)=0$ at irrational $x$; it is continuous at every irrational point and discontinuous at every rational one, so its discontinuity set is $\mathbb{Q}\cap[0,1]$ (null), whence it is Riemann integrable with integral $0$.
3. **The Cantor function shows that the Fundamental Theorem of Calculus can fail.** The Cantor function $f:[0,1]\to[0,1]$ is continuous and monotone with $f(0)=0$, $f(1)=1$, yet $f'=0$ almost everywhere (all of its growth happens on the null Cantor set). By 3.34, $f$ is Riemann integrable; however $\int_0^1 f'(x)\,dx=0\ne1=f(1)-f(0)$. So "the integral of $f'$ recovers $f$" **cannot** be guaranteed by continuity or monotonicity of $f$ alone. The right hypothesis is **absolute continuity**, the subject of [501 全变差](501-全变差.html) and [503 Radon–Nikodym 定理](503-Radon–Nikodym-定理.html): the Cantor function corresponds to a measure singular with respect to Lebesgue measure, whose "density" does not exist. This corollary is the watershed between Chapters 4 and 5, worth planting here.
=== 
1. **单调函数 Riemann 可积。** 设 $f:[a,b]\to\mathbb{R}$ 单调。单调函数的不连续点只能是跳跃点，而每个跳跃点对应一个非空的开区间 $(f(x-),f(x+))$，这些区间两两不交，故跳跃点至多可数（每个区间里取一个有理数即可单射到 $\mathbb{Q}$）。于是不连续点集至多可数、测度为 $0$，由 3.34 得 $f$ Riemann 可积。
2. **不连续点可数 $\Rightarrow$ 可积。** 上一条的推理可以直接推广：只要不连续点集可数（或更一般地，测度为零），有界函数就可积。经典例子是 Riemann 函数 $R(x)=1/q$（$x=p/q$ 为既约分数）、$R(x)=0$（$x$ 为无理数），它在每个无理点连续、在每个有理点不连续，不连续点集是 $\mathbb{Q}\cap[0,1]$（零测），故 Riemann 可积，且积分为 $0$。
3. **Cantor 函数说明微积分基本定理会失效。** Cantor 函数 $f:[0,1]\to[0,1]$ 连续、单调、$f(0)=0$、$f(1)=1$，但 $f'=0$ 几乎处处（它的增长全部发生在零测的 Cantor 集上）。由 3.34，$f$ Riemann 可积；然而 $\int_0^1 f'(x)\,dx=0\ne1=f(1)-f(0)$。所以"$f'$ 的积分还原 $f$"这件事**不能**只靠"$f$ 连续"或"$f$ 单调"保证。正确的条件叫**绝对连续**，那是 [501 全变差](501-全变差.html) 与 [503 Radon–Nikodym 定理](503-Radon–Nikodym-定理.html) 的主题：Cantor 函数对应一个关于 Lebesgue 测度奇异的测度，它的"密度"不存在。这条推论是第 4、5 章的分水岭，值得在这里先埋下伏笔。
:::



::: {.callout .warning head="3.34 与 Darboux 判据是同一件事 / 3.34 and the Darboux criterion are one statement"}
::: {.bi}
The Riemann integrability criterion from calculus is "for every $\varepsilon>0$ there is a partition $P$ with $U(f,P)-L(f,P)<\varepsilon$". By 3.36–3.37,
$$
U(f,P_n)-L(f,P_n)=\int_{[a,b]}(h_n-g_n)\,d\lambda,
$$
and $h_n-g_n$ decreases monotonically to $f^{U}-f^{L}$, so "some sequence of partitions has upper-lower gap tending to $0$" $\iff$ "$\int(f^{U}-f^{L})=0$" $\iff$ "the discontinuity set is null". **The Darboux criterion is the "partition language" version of 3.34, and 3.34 is its "measure language" version**; the two are translated into each other by taking the limit in 3.37.
=== 
微积分课上的 Riemann 可积判据是"对每个 $\varepsilon>0$ 存在划分 $P$ 使 $U(f,P)-L(f,P)<\varepsilon$"。由 3.36–3.37，上面那个等式成立，而 $h_n-g_n$ 单调下降到 $f^{U}-f^{L}$，故"存在一列划分使上下和之差趋于 $0$"$\iff$"$\int(f^{U}-f^{L})=0$"$\iff$"不连续点集零测"。**Darboux 判据是 3.34 的"划分语言"版本，3.34 是它的"测度语言"版本**；两者通过 3.37 的取极限互相翻译。
:::

:::


## 3B-10 记号重置 / Redefining the Notation（定义 3.39）

::: {.bi}
We previously defined the notation $\int_a^b f$ to mean the Riemann integral of $f$. Because the Riemann integral and the Lebesgue integral agree for Riemann integrable functions (see 3.34), we now redefine $\int_a^b f$ to denote the Lebesgue integral.
=== 
我们此前用记号 $\int_a^b f$ 表示 $f$ 的 **Riemann** 积分。由于对 Riemann 可积函数而言 Riemann 积分与 Lebesgue 积分相等（3.34），原文从此**重新定义** $\int_a^b f$ 为 Lebesgue 积分。
:::



::: {.callout .definition head="定义 3.39（$\int_a^b f$）"}
::: {.bi}
Suppose $-\infty\le a<b\le\infty$ and $f:(a,b)\to\mathbb{R}$ is Lebesgue measurable. Then
:::

- $\int_a^b f$ and $\int_a^b f(x)\,dx$ mean $\int_{(a,b)}f\,d\lambda$, where $\lambda$ is Lebesgue measure on $\mathbb{R}$;
- $\int_b^a f$ is defined to be $-\int_a^b f$.

::: {.bi}

=== 
设 $-\infty\le a<b\le\infty$，$f:(a,b)\to\mathbb{R}$ 是 Lebesgue 可测函数。则
:::

- $\int_a^b f$ 与 $\int_a^b f(x)\,dx$ 都表示 $\int_{(a,b)}f\,d\lambda$，其中 $\lambda$ 是 $\mathbb{R}$ 上的 Lebesgue 测度；
- $\int_b^a f$ 定义为 $-\int_a^b f$。
:::


::: {.bi}
The definition in the second bullet point is made so that equations such as
$$
\int_a^b f=\int_a^c f+\int_c^b f
$$
remain valid even if, for example, $a<b<c$.
=== 
第二条的存在理由只有一个：让上面这个等式在 $a<b<c$ 之类的任意排列下仍然成立。若不定义"反向积分"，这句话就得对六种大小顺序分别叙述。
:::



::: {.callout .warning head="新记号下&quot;积分存在&quot;的含义变强了 / Under the new notation &quot;the integral exists&quot; is stronger"}
::: {.bi}
In the framework of 3.39, "$\int_a^b f$ exists" means that **both** $\int_{(a,b)}f^{+}\,d\lambda$ and $\int_{(a,b)}f^{-}\,d\lambda$ are finite (otherwise $f\notin L^{1}$ and the integral is undefined). This is not the same as "the improper integral converges" in the Riemann sense: a Riemann improper integral allows $\int_a^b|f|=\infty$ while $\int_a^b f$ converges (conditional convergence). The standard example is $f(x)=\sin x/x$: Exercise 3B.14(c) asks you to show that $\int_{(0,\infty)}f\,d\lambda$ **is not defined**, while $\lim_{t\to\infty}\int_{(0,t)}f\,d\lambda$ exists in $\mathbb{R}$. **The Lebesgue integral is not a "better improper integral"; it is another integral that only recognizes absolute integrability.**
=== 
在 3.39 的框架里，$\int_a^b f$ 存在意味着 $\int_{(a,b)}f^{+}\,d\lambda$ 与 $\int_{(a,b)}f^{-}\,d\lambda$ **都有限**（否则 $f\notin L^{1}$，积分没有定义）。这与 Riemann 意义下的"反常积分收敛"不是一回事：Riemann 反常积分允许 $\int_a^b|f|=\infty$ 而 $\int_a^b f$ 收敛（条件收敛）。最典型的例子是 $f(x)=\sin x/x$：习题 3B.14(c) 要求证明 $\int_{(0,\infty)}f\,d\lambda$ **没有定义**，而 $\lim_{t\to\infty}\int_{(0,t)}f\,d\lambda$ 在 $\mathbb{R}$ 中存在。**Lebesgue 积分不是"更好的反常积分"，它是另一套只认绝对可积的积分。**
:::

:::



::: {.callout .example head="各种区间上的统一写法 / A unified notation on all intervals"}
::: {.bi}
Take $f(x)=1/(1+x^{2})$; then $\int_{-\infty}^{\infty}f\,d\lambda=\pi$ (Exercise 3B.14(b)). By 3.39 this says $\int_{\mathbb{R}}f\,d\lambda=\pi$; and $\int_{0}^{\infty}f\,d\lambda=\pi/2$, $\int_{-\infty}^{0}f\,d\lambda=\pi/2$, the two parts adding up to $\pi$ — that is what "additivity in any order" looks like. Replace $f$ by $\sin x/x$ and the notation $\int_{0}^{\infty}$ is **undefined** under 3.39; only $\lim_{t\to\infty}\int_{0}^{t}$ exists, the difference being exactly the absolute integrability of the previous paragraph.
=== 
取 $f(x)=1/(1+x^{2})$，则 $\int_{-\infty}^{\infty}f\,d\lambda=\pi$（习题 3B.14(b)）。按 3.39，这句话等价于 $\int_{\mathbb{R}}f\,d\lambda=\pi$；而 $\int_{0}^{\infty}f\,d\lambda=\pi/2$、$\int_{-\infty}^{0}f\,d\lambda=\pi/2$，且两部分之和恰为 $\pi$——这就是"可加性在任意顺序下都成立"的样子。若换成 $f(x)=\sin x/x$，$\int_{0}^{\infty}$ 这个记号在 3.39 下**没有定义**，只有 $\lim_{t\to\infty}\int_{0}^{t}$ 存在；两者的区别正是上一段说的绝对可积性。
:::

:::


## 3B-11 对比：两个积分到底差在哪里 / How the Two Integrals Really Differ


::: {.callout .note head="本节不是原文内容 / This section is the translator's comparison"}
::: {.bi}
Axler passes from 3.34 straight to the $L^{1}$ spaces without a separate comparison. The table below collects the whole chain "theorem + idea of proof" into one place, for use together with [803 定理速查](803-定理速查.html).
=== 
Axler 在 3.34 之后直接进入 $L^{1}$ 空间，没有单独作对比。这里补一张对照，把"定理 + 证明思路"的整条链条收拢，便于和 [803 定理速查](803-定理速查.html) 配合使用。
:::

:::


::: {.bi}
**The two integrals partition differently; that is the root of every other difference.**

- **Riemann**: partition the **domain** $[a,b]$ into $2^{n}$ pieces, take the infimum/supremum of $f$ on each piece, and build step functions $g_n\le f\le h_n$ (3.35). This requires $f$ bounded (otherwise inf/sup make no sense) and the domain bounded (otherwise "equal pieces" makes no sense). The gap $\int(h_n-g_n)$ measures "the oscillation of $f$ inside each piece", so integrability is equivalent to "the total length of the pieces with large oscillation tends to zero".
- **Lebesgue**: partition the **range** into small intervals, take preimages $E_j=f^{-1}\big([t_{j-1},t_j)\big)$, and approximate by $\sum t_{j-1}\lambda(E_j)$. Neither boundedness of $f$ nor finite measure of the domain is required; all that is required is that each $E_j$ be measurable, i.e. that $f$ be measurable.
=== 
**分块方式不同，这是全部差异的根源。**

- **Riemann**：把**定义域** $[a,b]$ 切成 $2^{n}$ 段，在每段上取 $f$ 的下确界/上确界，造出阶梯函数 $g_n\le f\le h_n$（3.35）。要求 $f$ 有界（否则 inf/sup 无意义）、要求定义域有界（否则"等分"无意义）。上下和之差 $\int(h_n-g_n)$ 衡量的是"$f$ 在每段内的振幅"，所以可积性等价于"振幅大的段总长度趋于零"。
- **Lebesgue**：把**值域**切成小区间，取原像 $E_j=f^{-1}\big([t_{j-1},t_j)\big)$，用 $\sum t_{j-1}\lambda(E_j)$ 逼近。不要求 $f$ 有界，也不要求定义域测度有限；只要求每个 $E_j$ 可测，即 $f$ 可测。
:::

::: {.bi}
**The whole chain of Theorem 3.34 compresses into four lines:**
$$
\underbrace{L(f)=U(f)}_{\text{Riemann integrable}}
\iff
\underbrace{\int(f^{U}-f^{L})=0}_{(3.37)\ \text{limit taken}}
\iff
\underbrace{f^{U}=f^{L}\ \text{a.e.}}_{f^{U}-f^{L}\ge0}
\iff
\underbrace{\big|\{f\ \text{discontinuous}\}\big|=0}_{(3.38)}.
$$
=== 
**定理 3.34 的完整链条可以压成四行：** 见上式——从"上下和相等"经"取极限后 $f^{U}-f^{L}$ 的积分为零"，经"$f^{U}=f^{L}$ 几乎处处"（用非负性），到"不连续点集是零测集"（用 3.38）。
:::

::: {.bi}
**Lebesgue is strictly stronger, and its price and weaknesses are equally clear:**

| Aspect | Riemann integral | Lebesgue integral |
|---|---|---|
| Partitioned | domain | range |
| Requires | $f$ bounded, interval bounded | $f$ measurable |
| $\mathbf{1}_{\mathbb{Q}\cap[0,1]}$ | not integrable (discontinuity set has measure $1$) | integrable, integral $0$ |
| Interchanging limits | needs uniform convergence | MCT / DCT ([203 控制收敛定理](203-控制收敛定理.html)) |
| Conditionally convergent improper integrals | handled (e.g. $\sin x/x$) | not recognized, $\int|f|<\infty$ required |
| Completeness | the $L^{1}$ space is incomplete | $L^{1}$ is complete ([704 L2 空间与球谐投影](704-L2-空间与球谐投影.html)) |

The last row is why the Lebesgue integral is indispensable in analysis: the Riemann integrable functions are incomplete under $\|\cdot\|_1$, while $L^{1}(\lambda)$ is complete. The price is that conditionally convergent improper integrals ($\sin x/x$, $\sum(-1)^{k}/k$ type) must be handled separately, which also explains why Definition 3.39 is written so strictly.
=== 
**Lebesgue 严格更强，代价与弱点也明确：** 见上表——分块对象从定义域变成值域；要求从"$f$ 有界、区间有界"降到"$f$ 可测"；Dirichlet 函数从不可积变为可积且积分为 $0$；交换极限从"需一致收敛"变为 MCT/DCT；条件收敛的反常积分 Riemann 能处理而 Lebesgue 不认；完备性上 $L^{1}$ 完备而 Riemann 可积函数全体不完备。
最后一行是 Lebesgue 积分在分析中不可替代的原因：Riemann 可积函数全体在 $\|\cdot\|_1$ 下不完备，而 $L^{1}(\lambda)$ 完备。代价是条件收敛的反常积分（$\sin x/x$、$\sum(-1)^{k}/k$ 型）必须另行处理，这也解释了为什么 3.39 的定义要写得这么"苛刻"。
:::



::: {.callout .warning head="一个附带后果：$L^{1}$ 不区分 a.e. 相等的函数 / A side effect: $L^{1}$ does not distinguish a.e. equal functions"}
::: {.bi}
Since $\int|f-g|=0$ only implies $f=g$ a.e., the statement "$f$ and $g$ are the same element of $L^{1}$" is itself blurred: $\mathbf{1}_{\mathbb{Q}}$ and $0$ are indistinguishable in $L^{1}$. This is not a defect but a design choice: **the elements of $L^{1}(\mu)$ should be read as "equivalence classes of a.e. equal functions"**, and the definition in 3.40 (which speaks of functions) is only a convenience. Chapter 6, when it defines genuine normed spaces, makes this explicit (by quotienting out the zero-norm subspace). For rendering: two images that differ only on a null set are the same image in the $L^{1}$ sense — and a null set can contain all the edges (see the graphics view below).
=== 
既然 $\int|f-g|=0$ 只推出 $f=g$ a.e.，那么"$f$ 与 $g$ 是 $L^{1}$ 中同一个元素"这件事本身就模糊了：$\mathbf{1}_{\mathbb{Q}}$ 与 $0$ 在 $L^{1}$ 里不可区分。这不是缺陷，而是设计：**$L^{1}(\mu)$ 的元素应当理解为"a.e. 相等的等价类"**，而 3.40 的写法（按函数定义）只是方便。第 6 章定义真正的范数空间时会把这一点显式化（商掉零范数子空间）。对渲染的含义：两幅"只在零测集上不同"的图像在 $L^{1}$ 意义下是同一幅——而零测集恰恰可能包含所有边缘（见下面的图形学视角）。
:::

:::


## 3B-12 $L^{1}$ 范数与 $L^{1}(\mu)$ / The $L^{1}$ Norm and $L^{1}(\mu)$（定义 3.40）

::: {.bi}
In the next definition, the notation $\|f\|_1$ should be $\|f\|_{1,\mu}$ because it depends upon the measure $\mu$ as well as upon $f$. However, $\mu$ is usually clear from the context. In some books you may see the notation $L^{1}(X,\mathcal{S},\mu)$ instead of $L^{1}(\mu)$.
=== 
下一条定义里，记号 $\|f\|_1$ 严格说来应写成 $\|f\|_{1,\mu}$，因为它同时依赖 $f$ 与 $\mu$；但 $\mu$ 通常由上下文确定。有些书用 $L^{1}(X,\mathcal{S},\mu)$ 代替 $L^{1}(\mu)$。
:::



::: {.callout .definition head="定义 3.40（$\|f\|_1$；$L^{1}(\mu)$）"}
::: {.bi}
Suppose $(X,\mathcal{S},\mu)$ is a measure space. If $f:X\to[-\infty,\infty]$ is $\mathcal{S}$-measurable, then the $L^{1}$-norm of $f$ is denoted by $\|f\|_1$ and is defined by
$$
\|f\|_1=\int|f|\,d\mu .
$$
The Lebesgue space $L^{1}(\mu)$ is defined by
$$
L^{1}(\mu)=\big\{f:\ f\ \text{is an}\ \mathcal{S}\text{-measurable function from}\ X\ \text{to}\ \mathbb{R}\ \text{and}\ \|f\|_1<\infty\big\}.
$$
=== 
设 $(X,\mathcal{S},\mu)$ 是测度空间。若 $f:X\to[-\infty,\infty]$ 是 $\mathcal{S}$-可测的，则 $f$ 的 **$L^{1}$-范数**记作 $\|f\|_1$，定义为 $|f|$ 关于 $\mu$ 的积分（见上式）。**Lebesgue 空间** $L^{1}(\mu)$ 定义为：$X\to\mathbb{R}$ 的 $\mathcal{S}$-可测函数中满足 $\|f\|_1<\infty$ 者全体（见上式第二式）。
:::

:::


::: {.bi}
The terminology and notation used above are convenient even though $\|\cdot\|_1$ might not be a genuine norm (to be defined in Chapter 6).
=== 
上面用的术语与记号仍然方便，尽管 $\|\cdot\|_1$ **可能不是真正的范数**（范数要到第 6 章才定义）。
:::



::: {.callout .warning head="两个记号上的细节 / Two notational fine points"}
::: {.bi}
1. Axler reminds us that strictly one should write $\|f\|_{1,\mu}$, since it depends on both $f$ and $\mu$; but $\mu$ is usually determined by the context. Some books write $L^{1}(X,\mathcal{S},\mu)$ for $L^{1}(\mu)$.
2. $\|\cdot\|_1$ **may fail to be a genuine norm** (norms are defined only in Chapter 6), because $\|f\|_1=0$ implies only $f=0$ a.e., not $f\equiv0$. The terminology and notation remain convenient, so we keep them. A genuine norm appears only after quotienting by the equivalence classes of a.e. equal functions, which is exactly the difference between $L^{1}$ and $\mathcal{L}^{1}$; this vault writes $L^{1}$ as Axler does and says so explicitly whenever the distinction matters.
=== 
1. 原文提醒：严格说来应写 $\|f\|_{1,\mu}$，因为它同时依赖 $f$ 与 $\mu$；但 $\mu$ 通常由上下文确定。有些书用 $L^{1}(X,\mathcal{S},\mu)$ 代替 $L^{1}(\mu)$。
2. $\|\cdot\|_1$ **可能不是真正的范数**（范数要到第 6 章才定义），因为 $\|f\|_1=0$ 只蕴含 $f=0$ a.e.，不蕴含 $f\equiv0$。术语与记号仍然方便，所以照用。真正的范数要在"模去 a.e. 相等的等价类"上才成立，这正是 $L^{1}$ 与 $\mathcal{L}^{1}$ 的区别；本库按原文统一写 $L^{1}$，遇到需要区分时明确说明。
:::

:::


## 3B-13 例 3.41、例 3.42 与范数性质 3.43 / Examples 3.41, 3.42 and the Properties 3.43


::: {.callout .example head="例 3.41（只取有限多个值的 $L^{1}(\mu)$ 函数 / $L^{1}(\mu)$ functions that take on only finitely many values）"}
::: {.bi}
Suppose $(X,\mathcal{S},\mu)$ is a measure space and $E_1,\dots,E_n$ are disjoint subsets of $X$. Suppose $a_1,\dots,a_n$ are distinct nonzero real numbers. Then
$$
a_1\chi_{E_1}+\cdots+a_n\chi_{E_n}\in L^{1}(\mu)
$$
if and only if $E_k\in\mathcal{S}$ and $\mu(E_k)<\infty$ for all $k\in\{1,\dots,n\}$. Furthermore,
$$
\|a_1\chi_{E_1}+\cdots+a_n\chi_{E_n}\|_1=|a_1|\mu(E_1)+\cdots+|a_n|\mu(E_n).
$$
=== 
设 $(X,\mathcal{S},\mu)$ 是测度空间，$E_1,\dots,E_n$ 是 $X$ 的互不相交子集，$a_1,\dots,a_n$ 是互不相同的非零实数。则该线性组合属于 $L^{1}(\mu)$ 当且仅当 $E_k\in\mathcal{S}$ 且 $\mu(E_k)<\infty$ 对一切 $k\in\{1,\dots,n\}$ 成立。进一步，其 $L^{1}$ 范数等于各系数绝对值乘对应测度之和（见上式第二式）。
证明思路：$E_k$ 互不相交且 $a_k\ne0$，故 $\big|\sum_k a_k\mathbf{1}_{E_k}\big|=\sum_k|a_k|\mathbf{1}_{E_k}$（每个点至多落在一个 $E_k$ 里）；再由"常数乘指示函数的积分 $=c\,\mu(E)$"与非负函数积分的可加性即得。（原文把这一验证留作习题 3B.9。）
:::

:::



::: {.callout .example head="例 3.42（$\ell^{1}$）"}
::: {.bi}
If $\mu$ is counting measure on $\mathbb{Z}^{+}$ and $x=x_1,x_2,\dots$ is a sequence of real numbers (thought of as a function on $\mathbb{Z}^{+}$), then $\|x\|_1=\sum_{k=1}^{\infty}|x_k|$. In this case, $L^{1}(\mu)$ is often denoted by $\ell^{1}$ (pronounced little-el-one). In other words, $\ell^{1}$ is the set of all sequences $x_1,x_2,\dots$ of real numbers such that $\sum_{k=1}^{\infty}|x_k|<\infty$.
=== 
若 $\mu$ 是 $\mathbb{Z}^{+}$ 上的计数测度，$x=x_1,x_2,\dots$ 是实数列（看作 $\mathbb{Z}^{+}$ 上的函数），则 $\|x\|_1=\sum_{k=1}^{\infty}|x_k|$。此时 $L^{1}(\mu)$ 常记作 $\ell^{1}$（读作"小写 L 一"）。换言之，$\ell^{1}$ 就是全体满足 $\sum_{k=1}^{\infty}|x_k|<\infty$ 的实数列。
:::

:::



::: {.callout .theorem head="3.43（$L^{1}$-范数的性质 / properties of the $L^{1}$-norm）"}
::: {.bi}
Suppose $(X,\mathcal{S},\mu)$ is a measure space and $f,g\in L^{1}(\mu)$. Then
:::

- $\|f\|_1\ge0$;
- $\|f\|_1=0$ if and only if $f(x)=0$ for almost every $x\in X$;
- $\|cf\|_1=|c|\|f\|_1$ for all $c\in\mathbb{R}$;
- $\|f+g\|_1\le\|f\|_1+\|g\|_1$.

::: {.bi}

=== 
设 $(X,\mathcal{S},\mu)$ 是测度空间，$f,g\in L^{1}(\mu)$。则
:::

- $\|f\|_1\ge0$；
- $\|f\|_1=0$ 当且仅当 $f(x)=0$ 对几乎每个 $x\in X$ 成立；
- $\|cf\|_1=|c|\,\|f\|_1$ 对一切 $c\in\mathbb{R}$ 成立；
- $\|f+g\|_1\le\|f\|_1+\|g\|_1$。
:::


::: {.bi}
Axler says that "the easy proof of the following result is left to the reader". All four items are direct translations of properties of the integral of nonnegative functions: nonnegativity comes from $|f|\ge0$; the second item uses "a nonnegative function has integral zero iff it vanishes a.e."; homogeneity comes from pulling out constants; the triangle inequality from $|f+g|\le|f|+|g|$ plus monotonicity. **Note the fourth item in particular: it is the conveyor belt of every approximation argument below** — the proofs of 3.44, 3.47 and 3.48 all have the shape "split the error into two terms, each smaller than $\varepsilon/2$".
=== 
原文说"这个结果的简单证明留给读者"。四条都只是非负函数积分性质的直接翻译：非负性来自被积函数 $|f|\ge0$；第二条用"非负函数积分为零 $\iff$ 几乎处处为零"；齐次性用常数提取；三角不等式用 $|f+g|\le|f|+|g|$ 加单调性。**值得注意的是第四条：它是后面所有逼近论证的"传送带"**——3.44、3.47、3.48 的证明结构都是"把误差拆成两项，各自小于 $\varepsilon/2$"。
:::


## 3B-14 用简单函数逼近 / Approximation by Simple Functions（3.44）

::: {.bi}
The next result states that every function in $L^{1}(\mu)$ can be approximated in $L^{1}$-norm by measurable functions that take on only finitely many values.
=== 
下一条定理说：$L^{1}(\mu)$ 里每个函数都能在 $L^{1}$ 范数下被"只取有限多个值"的可测函数逼近。
:::



::: {.callout .theorem head="3.44（简单函数逼近 / approximation by simple functions）"}
::: {.bi}
Suppose $\mu$ is a measure and $f\in L^{1}(\mu)$. Then for every $\varepsilon>0$, there exists a simple function $g\in L^{1}(\mu)$ such that
$$
\|f-g\|_1<\varepsilon .
$$
=== 
设 $\mu$ 是测度，$f\in L^{1}(\mu)$。则对每个 $\varepsilon>0$，存在简单函数 $g\in L^{1}(\mu)$ 使得 $\|f-g\|_1<\varepsilon$。
:::

:::



::: {.callout .proof head="证明 / Proof"}
::: {.bi}
Suppose $\varepsilon>0$. Then there exist simple functions $g_1,g_2\in L^{1}(\mu)$ such that $0\le g_1\le f^{+}$ and $0\le g_2\le f^{-}$ and
$$
\int (f^{+}-g_1)\,d\mu<\frac{\varepsilon}{2},
\qquad
\int (f^{-}-g_2)\,d\mu<\frac{\varepsilon}{2},
$$
where we have used 3.9 to provide the existence of $g_1,g_2$ with these properties. Let $g=g_1-g_2$. Then $g$ is a simple function in $L^{1}(\mu)$ and
$$
\begin{aligned}
\|f-g\|_1
&=\big\|(f^{+}-g_1)-(f^{-}-g_2)\big\|_1\\
&=\int (f^{+}-g_1)\,d\mu+\int (f^{-}-g_2)\,d\mu\\
&<\varepsilon,
\end{aligned}
$$
as desired.
=== 
设 $\varepsilon>0$。由 3.9，存在简单函数 $g_1,g_2\in L^{1}(\mu)$ 使得 $0\le g_1\le f^{+}$、$0\le g_2\le f^{-}$，且两个积分分别小于 $\varepsilon/2$（见上式）。令 $g=g_1-g_2$。则 $g$ 是 $L^{1}(\mu)$ 中的简单函数，且上面那串等式成立，从而 $\|f-g\|_1<\varepsilon$。
$\blacksquare$
:::

:::



::: {.callout .warning head="中间那个等号需要解释 / The middle equality needs an explanation"}
::: {.bi}
In general one only has $\big|(f^{+}-g_1)-(f^{-}-g_2)\big|\le(f^{+}-g_1)+(f^{-}-g_2)$, with equality not automatic. Here equality holds because the two nonnegative terms **cannot both be positive**: if $f^{+}(x)>0$ then $f^{-}(x)=0$, so $0\le g_2\le f^{-}$ forces $g_2(x)=0$, hence $f^{-}(x)-g_2(x)=0$ and the absolute value of the difference is just $f^{+}(x)-g_1(x)$; the case $f^{-}(x)>0$ is symmetric; if $f^{+}(x)=f^{-}(x)=0$ then $g_1(x)=g_2(x)=0$ and both terms vanish. Integrating the pointwise identity gives the equality.
=== 
一般地只有 $\big|(f^{+}-g_1)-(f^{-}-g_2)\big|\le(f^{+}-g_1)+(f^{-}-g_2)$，等号未必成立。这里之所以取等，是因为两个非负项**不可能同时为正**：若 $f^{+}(x)>0$ 则 $f^{-}(x)=0$，由 $0\le g_2\le f^{-}$ 得 $g_2(x)=0$，于是 $f^{-}(x)-g_2(x)=0$，此时差的绝对值就是 $f^{+}(x)-g_1(x)$；对称地处理 $f^{-}(x)>0$ 的情形；若 $f^{+}(x)=f^{-}(x)=0$，则 $g_1(x)=g_2(x)=0$，两项皆零。逐点验证后积分即得等号。
:::

:::


::: {.bi}
The substance of this theorem is: **the functions in $L^{1}$ that "take only finitely many values with supports of finite measure" are dense**. It is the first rung of the ladder leading to the two approximation theorems below (step functions, continuous functions), and 3.9 (a nonnegative measurable function is a supremum of simple functions) is the entire source of its content.
=== 
这条定理的实质是：**$L^{1}$ 里"只取有限多个值且支撑有限测度"的函数是稠密的**。它是后面两条逼近定理（阶梯、连续）的第一级台阶，而 3.9（非负可测函数是简单函数的上确界）则是它的全部内容来源。
:::


## 3B-15 $L^{1}(\mathbb{R})$、阶梯函数与阶梯逼近 / $L^{1}(\mathbb{R})$, Step Functions, Approximation（3.45–3.47）


::: {.callout .definition head="定义 3.45（$L^{1}(\mathbb{R})$；$\|f\|_1$）"}
::: {.bi}
- The notation $L^{1}(\mathbb{R})$ denotes $L^{1}(\lambda)$, where $\lambda$ is Lebesgue measure on either the Borel subsets of $\mathbb{R}$ or the Lebesgue measurable subsets of $\mathbb{R}$.
:::

- When working with $L^{1}(\mathbb{R})$, the notation $\|f\|_1$ denotes the integral of the absolute value of $f$ with respect to Lebesgue measure on $\mathbb{R}$.

::: {.bi}

=== 
- 记号 $L^{1}(\mathbb{R})$ 表示 $L^{1}(\lambda)$，其中 $\lambda$ 是 $\mathbb{R}$ 的 Borel 子集上或 $\mathbb{R}$ 的 Lebesgue 可测子集上的 Lebesgue 测度。
:::

- 处理 $L^{1}(\mathbb{R})$ 时，$\|f\|_1$ 表示 $|f|$ 关于 $\mathbb{R}$ 上 Lebesgue 测度的积分。
:::



::: {.callout .definition head="定义 3.46（阶梯函数 / step function）"}
::: {.bi}
A step function is a function $g:\mathbb{R}\to\mathbb{R}$ of the form
$$
g=a_1\chi_{I_1}+\cdots+a_n\chi_{I_n},
$$
where $I_1,\dots,I_n$ are intervals of $\mathbb{R}$ and $a_1,\dots,a_n$ are nonzero real numbers.
=== 
**阶梯函数**是指形如上式所示、由 $\mathbb{R}$ 的区间指示函数线性组合而成的函数 $g:\mathbb{R}\to\mathbb{R}$，其中 $I_1,\dots,I_n$ 是 $\mathbb{R}$ 的区间，$a_1,\dots,a_n$ 是非零实数。
:::

:::


::: {.bi}
Three remarks from the original text:

1. Suppose $g$ is a step function of the form above and the intervals $I_1,\dots,I_n$ are **disjoint**. Then $\|g\|_1=|a_1||I_1|+\cdots+|a_n||I_n|$. In particular, $g\in L^{1}(\mathbb{R})$ if and only if all the intervals $I_1,\dots,I_n$ are bounded.
2. Even though the coefficients $a_1,\dots,a_n$ in the definition of a step function are required to be nonzero, the function $0$ that is identically $0$ on $\mathbb{R}$ is a step function: take $n=1$, $a_1=1$ and $I_1=\varnothing$.
3. The intervals in the definition of a step function can be open, closed, or half-open. We will be using step functions in integrals, where the inclusion or exclusion of the endpoints of the intervals does not matter (the set of endpoints is finite, hence null).
=== 
原文的三条附注：

1. 设 $g$ 是上述形状的阶梯函数且区间 $I_1,\dots,I_n$ **互不相交**，则 $\|g\|_1=|a_1|\,|I_1|+\cdots+|a_n|\,|I_n|$。特别地，$g\in L^{1}(\mathbb{R})$ 当且仅当所有区间 $I_1,\dots,I_n$ **都有界**。
2. 定义中要求系数 $a_1,\dots,a_n$ 非零，但恒等于 $0$ 的函数仍是阶梯函数：取 $n=1$、$a_1=1$、$I_1=\varnothing$ 即可。
3. 定义中的区间可以是开区间、闭区间或半开半闭区间。我们将用阶梯函数做积分，此时端点是否包含无关紧要（端点集是有限集，测度为零）。
:::



::: {.callout .theorem head="3.47（阶梯函数逼近 / approximation by step functions）"}
::: {.bi}
Suppose $f\in L^{1}(\mathbb{R})$. Then for every $\varepsilon>0$, there exists a step function $g\in L^{1}(\mathbb{R})$ such that
$$
\|f-g\|_1<\varepsilon .
$$
=== 
设 $f\in L^{1}(\mathbb{R})$。则对每个 $\varepsilon>0$，存在阶梯函数 $g\in L^{1}(\mathbb{R})$ 使得 $\|f-g\|_1<\varepsilon$。
:::

:::



::: {.callout .proof head="证明 / Proof"}
::: {.bi}
**Step 1: enlarge each $A_k$ to an open set.**
:::


Suppose $\varepsilon>0$. By 3.44, there exist Borel (or Lebesgue) measurable subsets $A_1,\dots,A_n$ of $\mathbb{R}$ and nonzero numbers $a_1,\dots,a_n$ such that $|A_k|<\infty$ for all $k\in\{1,\dots,n\}$ and
$$
\Big\|f-\sum_{k=1}^{n}a_k\chi_{A_k}\Big\|_1<\frac{\varepsilon}{2}.
$$
For each $k$ there is an open subset $G_k$ of $\mathbb{R}$ that contains $A_k$ and whose Lebesgue measure is as close as we want to $|A_k|$ [by part (e) of 2.71]. Concretely, take $G_k$ with $|G_k\setminus A_k|<\frac{\varepsilon}{8n|a_k|}$, so that $|G_k|<\infty$ (since $|A_k|<\infty$ and $A_k\subseteq G_k$).

**Step 2: replace each $G_k$ by a finite union of bounded open intervals.**

Each open subset of $\mathbb{R}$, including each $G_k$, is a countable union of disjoint open intervals. Thus for each $k$ there is a set $E_k$, a finite union of bounded open intervals contained in $G_k$, whose Lebesgue measure is as close as we want to $|G_k|$; take $E_k$ with $|G_k\setminus E_k|<\frac{\varepsilon}{8n|a_k|}$. Hence for each $k$ there is a finite union $E_k$ of bounded intervals such that
$$
|E_k\setminus A_k|+|A_k\setminus E_k|\le|G_k\setminus A_k|+|G_k\setminus E_k|<\frac{\varepsilon}{2|a_k|n};
$$
in other words,
$$
\big\|\chi_{A_k}-\chi_{E_k}\big\|_1<\frac{\varepsilon}{2|a_k|n}.
$$

**Step 3: finish with the triangle inequality.**

Now
$$
\begin{aligned}
\Big\|f-\sum_{k=1}^{n}a_k\chi_{E_k}\Big\|_1
&\le\Big\|f-\sum_{k=1}^{n}a_k\chi_{A_k}\Big\|_1+\Big\|\sum_{k=1}^{n}a_k\chi_{A_k}-\sum_{k=1}^{n}a_k\chi_{E_k}\Big\|_1\\
&<\frac{\varepsilon}{2}+\sum_{k=1}^{n}|a_k|\,\big\|\chi_{A_k}-\chi_{E_k}\big\|_1\\
&<\varepsilon .
\end{aligned}
$$
Each $E_k$ is a finite union of bounded intervals. Thus the inequality above completes the proof because $\sum_{k=1}^{n}a_k\chi_{E_k}$ is a step function.

::: {.bi}

=== 
**第一步：把每个 $A_k$ 换成包含它的开集。** 设 $\varepsilon>0$。由 3.44，存在 $\mathbb{R}$ 的 Borel（或 Lebesgue）可测子集 $A_1,\dots,A_n$ 与非零实数 $a_1,\dots,a_n$，使得 $|A_k|<\infty$ 对一切 $k\in\{1,\dots,n\}$ 成立，且 $f$ 与该线性组合的 $L^{1}$ 距离小于 $\varepsilon/2$。对每个 $k\in\{1,\dots,n\}$，存在 $\mathbb{R}$ 的开子集 $G_k\supseteq A_k$，其 Lebesgue 测度可以任意接近 $|A_k|$（由 2.71(e)）。具体地，取 $G_k$ 使 $|G_k\setminus A_k|<\frac{\varepsilon}{8n|a_k|}$，从而（因 $|A_k|<\infty$ 且 $A_k\subseteq G_k$）$|G_k|<\infty$。
**第二步：把每个 $G_k$ 换成一个有限个有界开区间之并。** $\mathbb{R}$ 的每个开子集（包括每个 $G_k$）都是可数个互不相交开区间之并。于是对每个 $k$，存在集合 $E_k$，它是 $G_k$ 内有限个**有界开区间**之并，且其 Lebesgue 测度可以任意接近 $|G_k|$；取 $E_k$ 使 $|G_k\setminus E_k|<\dfrac{\varepsilon}{8n|a_k|}$。因此对每个 $k$，存在有限个有界区间之并 $E_k$ 使上面的对称差估计成立；换句话说，$\|\mathbf{1}_{A_k}-\mathbf{1}_{E_k}\|_1<\frac{\varepsilon}{2|a_k|n}$。（第一个不等号用了 $E_k\subseteq G_k$：此时 $E_k\setminus A_k\subseteq G_k\setminus A_k$，且 $A_k\setminus E_k=(A_k\cap G_k)\setminus E_k\subseteq G_k\setminus E_k$；左边的和正是对称差的测度，也就是 $\|\mathbf{1}_{A_k}-\mathbf{1}_{E_k}\|_1$。）
**第三步：三角不等式收尾。** 现在上面那三行估计成立，即 $\|f-\sum_k a_k\mathbf{1}_{E_k}\|_1<\varepsilon$。每个 $E_k$ 都是有限个有界区间之并，故 $\sum_{k=1}^{n}a_k\mathbf{1}_{E_k}$ 是阶梯函数，上式即完成证明。
$\blacksquare$
:::

:::



::: {.callout .warning head="这一步为什么必须&quot;先开集、再有界区间&quot; / Why &quot;open set first, bounded intervals second&quot;"}
::: {.bi}
The two technical points solve two different problems:
1. **Open set**: $|G_k\setminus A_k|$ can be made arbitrarily small (outer regularity, 2.71(e)). Jumping directly from $A_k$ to a union of intervals generally fails — $A_k$ could be a Cantor-type set with empty interior.
2. **Bounded**: $G_k$ is a countable union of open intervals; taking the first $N$ of them gives a finite union, and because $|G_k|<\infty$ the tail measure tends to $0$ as $N\to\infty$. If $|A_k|=\infty$ the second step collapses — which is exactly why 3.44 must produce $L^{1}$ simple functions (every level set of finite measure).
=== 
两个技术点各解决一个问题：
1. **开集**：$|G_k\setminus A_k|$ 可以任意小（外正则性，2.71(e)）。若直接从 $A_k$ 跳到区间并，一般做不到——$A_k$ 可能是 Cantor 集这类"没有内部"的集合。
2. **有界**：$G_k$ 是可数个开区间之并，取前 $N$ 个就得到有限并；因为 $|G_k|<\infty$，尾巴的测度随 $N\to\infty$ 趋于 $0$。若 $|A_k|=\infty$，第二步就失效——这正是 3.44 要用 $L^{1}$ 简单函数（每个水平集的测度有限）的原因。
:::

:::


## 3B-16 用连续函数逼近 / Approximation by Continuous Functions（3.48）

::: {.bi}
Luzin's Theorem (2.91 and 2.93) gives a spectacular way to approximate a Borel measurable function by a continuous function. However, the following approximation theorem is usually more useful than Luzin's Theorem. For example, the next result plays a major role in the proof of the Lebesgue Differentiation Theorem (4.10).
=== 
Luzin 定理（2.91、2.93）给出了"用连续函数逼近 Borel 可测函数"的惊人方式，但**下面这条逼近定理通常比 Luzin 定理更有用**。例如，下一条结果在 Lebesgue 微分定理（4.10）的证明中扮演主要角色。
:::



::: {.callout .theorem head="3.48（连续函数逼近 / approximation by continuous functions）"}
::: {.bi}
Suppose $f\in L^{1}(\mathbb{R})$. Then for every $\varepsilon>0$, there exists a continuous function $g:\mathbb{R}\to\mathbb{R}$ such that
$$
\|f-g\|_1<\varepsilon
$$
and $\{x\in\mathbb{R}:g(x)\ne0\}$ is a bounded set.
=== 
设 $f\in L^{1}(\mathbb{R})$。则对每个 $\varepsilon>0$，存在连续函数 $g:\mathbb{R}\to\mathbb{R}$ 使得 $\|f-g\|_1<\varepsilon$，且 $\{x\in\mathbb{R}:g(x)\ne0\}$ 是有界集。
:::

:::



::: {.callout .proof head="证明 / Proof"}
::: {.bi}
For every $a_1,\dots,a_n,b_1,\dots,b_n,c_1,\dots,c_n\in\mathbb{R}$ and $g_1,\dots,g_n\in L^{1}(\mathbb{R})$, we have
$$
\begin{aligned}
\Big\|f-\sum_{k=1}^{n}a_kg_k\Big\|_1
&\le\Big\|f-\sum_{k=1}^{n}a_k\chi_{[b_k,c_k]}\Big\|_1+\Big\|\sum_{k=1}^{n}a_k\big(\chi_{[b_k,c_k]}-g_k\big)\Big\|_1\\
&\le\Big\|f-\sum_{k=1}^{n}a_k\chi_{[b_k,c_k]}\Big\|_1+\sum_{k=1}^{n}|a_k|\,\big\|\chi_{[b_k,c_k]}-g_k\big\|_1,
\end{aligned}
$$
where the inequalities above follow from 3.43.
:::


By 3.47, we can choose $a_1,\dots,a_n,b_1,\dots,b_n,c_1,\dots,c_n\in\mathbb{R}$ to make $\big\|f-\sum_{k=1}^{n}a_k\chi_{[b_k,c_k]}\big\|_1$ as small as we wish (every interval of a step function can be written as $[b_k,c_k]$, adding endpoints if necessary, which changes only a null set).

The second term is handled as follows: for each $k$, build a "trapezoid" continuous function $g_k$ — equal to $1$ on $[b_k,c_k]$, rising linearly from $0$ to $1$ on $[b_k-\delta,b_k]$, falling linearly from $1$ to $0$ on $[c_k,c_k+\delta]$, and equal to $0$ outside these two strips ($\delta>0$ arbitrarily small). Then $0\le g_k\le1$, and $\chi_{[b_k,c_k]}$ and $g_k$ differ only on the two ramps, each of area $\delta/2$, so $\|\chi_{[b_k,c_k]}-g_k\|_1\le\delta$. Hence there exist continuous $g_1,\dots,g_n\in L^{1}(\mathbb{R})$ making $\sum_{k=1}^{n}|a_k|\,\|\chi_{[b_k,c_k]}-g_k\|_1$ as small as we wish. Now take $g=\sum_{k=1}^{n}a_kg_k$.

::: {.bi}

=== 
对任意 $a_1,\dots,a_n,b_1,\dots,b_n,c_1,\dots,c_n\in\mathbb{R}$ 与 $g_1,\dots,g_n\in L^{1}(\mathbb{R})$，由 3.43 有上面那两行估计。
由 3.47，可以选取 $a_1,\dots,a_n,b_1,\dots,b_n,c_1,\dots,c_n\in\mathbb{R}$ 使第一项任意小（阶梯函数的每个区间都可写成 $[b_k,c_k]$ 形式，必要时把开区间端点"补上"，只差一个零测集）。
第二项可以这样压小：对每个 $k$，构造一个"梯形"连续函数 $g_k$——在 $[b_k,c_k]$ 上恒等于 $1$，在 $[b_k-\delta,b_k]$ 上从 $0$ 线性升到 $1$，在 $[c_k,c_k+\delta]$ 上从 $1$ 线性降到 $0$，在这两段之外恒等于 $0$（$\delta>0$ 可任取小）。则 $0\le g_k\le1$，且 $\mathbf{1}_{[b_k,c_k]}$ 与 $g_k$ 只在两条"斜坡带"上不同，每条带的面积为 $\delta/2$，故 $\|\mathbf{1}_{[b_k,c_k]}-g_k\|_1\le\delta$。于是存在连续函数 $g_1,\dots,g_n\in L^{1}(\mathbb{R})$，使 $\sum_{k=1}^{n}|a_k|\,\|\mathbf{1}_{[b_k,c_k]}-g_k\|_1$ 任意小。
最后取 $g=\sum_{k=1}^{n}a_kg_k$。有限个连续函数之和连续；每个 $g_k$ 在 $[b_k-\delta,c_k+\delta]$ 之外为零，故 $\{g\ne0\}$ 有界；且 $\|f-g\|_1<\varepsilon$。证毕。
$\blacksquare$
:::

:::



::: {.callout .tip head="3.48 的地位 / Why 3.48 matters"}
::: {.bi}
Axler's point: Luzin's Theorem (2.91, 2.93) offers a striking way to approximate a Borel measurable function by a continuous one, but **the approximation theorem below is usually more useful than Luzin's Theorem**. The reason: Luzin's continuous function is close to the original function only after removing a small-measure set (uniformly close on the remainder), whereas 3.48 gives **global $L^{1}$ closeness**, and the approximating function has bounded support. That global closeness is exactly what limit arguments in $L^{1}$ need. It plays a major role in the proof of the Lebesgue Differentiation Theorem (4.10) in §4B: there one needs the $L^{1}$ distance between $f$ and some continuous $h_k$ to be arbitrarily small ([301 极大函数与 Vitali 覆盖](301-极大函数与-Vitali-覆盖.html) will use 4.8 and 4.11).
=== 
原文特别指出：Luzin 定理给出了"用连续函数逼近 Borel 可测函数"的惊人方式，但**下面这条逼近定理通常比 Luzin 定理更有用**。理由是：Luzin 的连续函数只在"去掉小测度集之后"与原函数接近（一致接近），而 3.48 给的是**整体 $L^{1}$ 接近**，并且逼近函数有紧支撑。这种"整体接近"正是 $L^{1}$ 里做极限论证所需要的。它在 §4B 的 Lebesgue 微分定理（4.10）证明中扮演主要角色：那里需要 $f$ 与某个连续函数 $h_k$ 的 $L^{1}$ 距离任意小（[301 极大函数与 Vitali 覆盖](301-极大函数与-Vitali-覆盖.html) 会用到 4.8 与 4.11）。
:::

:::


## 3B-17 本节相关习题索引 / Exercises of §3B Relevant Here

::: {.bi}
All 16 exercises of §3B are translated in full in <span class="wl-missing" title="不在本 vault：203 控制收敛定理#3B-8 习题（§3B）/ Exercises 3B">203 的 3B-8 节</span>. Here we pick out the four that touch this note directly and give a one-sentence hint for each.
=== 
§3B 的全部 16 道习题已完整译在 <span class="wl-missing" title="不在本 vault：203 控制收敛定理#3B-8 习题（§3B）/ Exercises 3B">203 控制收敛定理#3B-8 习题（§3B）/ Exercises 3B</span>，此处只挑出与本篇直接相关的几道并给出一句话提示：
:::



::: {.callout .question head="习题 3B.8（验证 3.38 / Verify 3.38）"}
::: {.bi}
Verify the assertion in 3.38, i.e.
$$
\{x\in[a,b]:f^{U}(x)\ne f^{L}(x)\}=\{x\in[a,b]:f\ \text{is not continuous at}\ x\}.
$$
=== 
严格证明 $\{x\in[a,b]:f^{U}(x)\ne f^{L}(x)\}=\{x\in[a,b]:f\ \text{在}\ x\ \text{处不连续}\}$。
> [!success]- 提示 / Hint
:::

::: {.bi}
Let $x$ be an interior point. For each $n$, $x$ lies in one (or two) of the $I_j$, and $\inf_{I_j}f$, $\sup_{I_j}f$ give the infimum and supremum of $f$ on an interval of length $(b-a)/2^{n}$. Hence $f^{L}(x)=\lim_n\inf\{f(y):|y-x|\le(b-a)/2^{n}\}$ (use the double-interval version at endpoints), i.e. $\liminf_{y\to x}f(y)$; likewise $f^{U}(x)=\limsup_{y\to x}f(y)$. Continuity is equivalent to $\liminf=\limsup=f(x)$, so $f^{U}(x)\ne f^{L}(x)$ is equivalent to discontinuity. At the endpoints $a,b$ use one-sided limits; nothing changes.
=== 
设 $x$ 是内点。对每个 $n$，$x$ 落在某个（或两个）$I_j$ 中，$\inf_{I_j}f$ 与 $\sup_{I_j}f$ 分别给出 $f$ 在长度 $(b-a)/2^{n}$ 的区间上的下、上确界。于是 $f^{L}(x)=\lim_{n}\inf\{f(y):|y-x|\le (b-a)/2^{n}\}$（端点上用双区间版本），即 $\liminf_{y\to x}f(y)$；同法 $f^{U}(x)=\limsup_{y\to x}f(y)$。连续性等价于 $\liminf=\limsup=f(x)$，故 $f^{U}(x)\ne f^{L}(x)$ 等价于不连续。端点 $a,b$ 用单侧极限，结论不变。
:::

:::



::: {.callout .question head="习题 3B.14（三个具体积分 / Three concrete integrals）"}
::: {.bi}
Let $\lambda$ denote Lebesgue measure on $\mathbb{R}$. (a) Let $f(x)=1/\sqrt{x}$; prove that $\int_{[0,1]}f\,d\lambda=2$. (b) Let $f(x)=1/(1+x^{2})$; prove that $\int_{\mathbb{R}}f\,d\lambda=\pi$. (c) Let $f(x)=(\sin x)/x$; show that the integral $\int_{(0,\infty)}f\,d\lambda$ is not defined but $\lim_{t\to\infty}\int_{(0,t)}f\,d\lambda$ exists in $\mathbb{R}$.
=== 
(a) $\int_{[0,1]}\frac{1}{\sqrt{x}}\,d\lambda=2$；(b) $\int_{\mathbb{R}}\frac{1}{1+x^{2}}\,d\lambda=\pi$；(c) $f(x)=\frac{\sin x}{x}$ 满足 $\int_{(0,\infty)}f\,d\lambda$ 无定义，但 $\lim_{t\to\infty}\int_{(0,t)}f\,d\lambda$ 在 $\mathbb{R}$ 中存在。
> [!success]- 提示 / Hint
:::

::: {.bi}
For (a)(b) use the Monotone Convergence Theorem: first compute the elementary integral of the truncation $\frac{1}{\sqrt{x}}\mathbf{1}_{[1/n,1]}$, then pass to the limit. For (c) the key point is $\int_{(0,\infty)}|f|\,d\lambda=\infty$ (since $\sum_k\int_{[k\pi,(k+1)\pi]}\frac{|\sin x|}{x}\,dx\ge\sum_k\frac{2}{(k+1)\pi}=\infty$), so by 3.39 the integral is undefined; yet the partial integrals $\int_0^t\frac{\sin x}{x}dx$ converge to $\pi/2$ (the Dirichlet integral), showing that "an improper integral converges" and "the function is Lebesgue integrable" are two different things.
=== 
(a)(b) 用单调收敛定理：先对截断函数 $\frac{1}{\sqrt{x}}\mathbf{1}_{[1/n,1]}$ 算初等积分再取极限。(c) 的关键是 $\int_{(0,\infty)}|f|\,d\lambda=\infty$（$\sum_k\int_{[k\pi,(k+1)\pi]}\frac{|\sin x|}{x}\,dx\ge\sum_k\frac{2}{(k+1)\pi}=\infty$），故按 3.39 积分没有定义；而部分积分 $\int_0^t\frac{\sin x}{x}dx$ 有极限 $\pi/2$（Dirichlet 积分），说明"反常积分收敛"与"Lebesgue 可积"是两件事。
:::

:::



::: {.callout .question head="习题 3B.15（开集的指示函数 / Indicator of an open set）"}
::: {.bi}
Prove or give a counterexample: If $G$ is an open subset of $(0,1)$, then $\chi_G$ is Riemann integrable on $[0,1]$.
=== 
证明或给出反例：若 $G$ 是 $(0,1)$ 的开子集，则 $\mathbf{1}_G$ 在 $[0,1]$ 上 Riemann 可积。
> [!success]- 提示 / Hint
:::

::: {.bi}
The statement is true. $G$ is a union of at most countably many pairwise disjoint open intervals, and the discontinuity set of $\chi_G$ is exactly the set of endpoints of those intervals (plus possibly $0,1$), a countable set of measure $0$; 3.34 then gives Riemann integrability. Note that the key is the **structure theorem for open sets**, not "the boundary of $G$ is small" — the Cantor set is closed of measure zero, yet $\chi_C$ has discontinuity set $C$ (null), so it is also Riemann integrable; for a "fat Cantor set" (positive measure) the indicator is not integrable.
=== 
命题为真。$G$ 是至多可数个互不相交开区间之并，$\mathbf{1}_G$ 的不连续点集恰是这些区间的端点全体（加上可能的 $0,1$），是可数集，测度为 $0$；由 3.34 即得 Riemann 可积。注意这里的关键是**开集的结构定理**，而不是"$G$ 的边界很小"——Cantor 集是闭的、测度为零，但 $\mathbf{1}_{C}$ 的不连续点集是 $C$ 本身（零测），同样 Riemann 可积；而"胖 Cantor 集"（正测度）的指示函数就不可积。
:::

:::



::: {.callout .question head="习题 3B.16（平移与伸缩的 $L^{1}$ 连续性 / Continuity of translation and dilation in $L^{1}$）"}
::: {.bi}
Suppose $f\in L^{1}(\mathbb{R})$. (a) For $t\in\mathbb{R}$, define $f_t:\mathbb{R}\to\mathbb{R}$ by $f_t(x)=f(x-t)$. Prove that $\lim_{t\to0}\|f-f_t\|_1=0$. (b) For $t>0$, define $f_t:\mathbb{R}\to\mathbb{R}$ by $f_t(x)=f(tx)$. Prove that $\lim_{t\to1}\|f-f_t\|_1=0$.
=== 
设 $f\in L^{1}(\mathbb{R})$。(a) $f_t(x)=f(x-t)$，证明 $\lim_{t\to0}\|f-f_t\|_1=0$。(b) $f_t(x)=f(tx)$（$t>0$），证明 $\lim_{t\to1}\|f-f_t\|_1=0$。
> [!success]- 提示 / Hint
:::

::: {.bi}
In both parts first replace $f$ by a continuous compactly supported $g$ via 3.48 ($\|f-g\|_1<\varepsilon/3$), then estimate $\|g-g_t\|_1$ directly from "uniformly continuous plus compact support"; for (b) one must also cope with the dilation factor $1/t$, which is controlled by a constant near $t=1$. This "replace by a continuous function via 3.48 first" trick is structurally identical to the proof of 4.10 in §4B.
=== 
两步都先用 3.48 把 $f$ 换成连续紧支撑的 $g$（$\|f-g\|_1<\varepsilon/3$），再对 $g$ 用"一致连续 $+$ 紧支撑"直接估计 $\|g-g_t\|_1$；(b) 还要额外处理伸缩带来的因子 $1/t$，在 $t\to1$ 的邻域内它被常数控制。这套"先用 3.48 换连续函数"的手法与 4B 的 4.10 证明完全同构。
:::

:::


## 图形学视角 / Why it matters for graphics


::: {.callout .tip head="两种分块 = 两种采样策略 / Two partitions = two sampling strategies"}
::: {.bi}
3.34 and the $L^{1}$ approximations that follow each have an exact counterpart in rendering.
:::


**Riemann partitioning is "uniform sampling over the domain".** Splitting $[a,b]$ into $2^{n}$ pieces and taking inf/sup on each is, in essence, "fixed-step rectangle quadrature": the uniform pixel grid on screen, the uniform jitter of a pixel's area in a path tracer, and fixed-frame-rate sampling of the time axis are all instances of this structure. Its error is controlled by "the oscillation of $f$ inside each piece", so **the error is largest where $f$ varies fast (geometric edges, high-frequency textures)** — which is exactly what adaptive sampling is for: refine the pieces with large oscillation, i.e. locally refine $P_n$.

**Lebesgue partitioning is "layered sampling over the range".** The sum $\sum_j t_{j-1}\lambda\big(f^{-1}([t_{j-1},t_j))\big)$ looks only at "the total area of the pixels whose brightness falls in a given interval". Stratified sampling, brightness-bucketed importance sampling, histogram equalization, and quantile statistics in tone mapping all have this shape: **first ask "how much measure of the domain takes this value", then multiply by the value.** Its advantage is that it does not care where $f$ varies fast — measurability suffices. This also explains why Monte Carlo integration has no trouble with discontinuous integrands, while Riemann sums get stuck on the edges.

::: {.bi}

=== 
3.34 与后面的 $L^{1}$ 逼近，在渲染里各有一个精确对应物。
:::


**Riemann 分块是"按定义域均匀采样"**。把 $[a,b]$ 等分成 $2^{n}$ 段、每段取 inf/sup，本质上是"固定步长的矩形求积"：屏幕上的均匀像素网格、路径追踪里对像素面积的均匀抖动、对时间轴的固定帧率采样，都是这个结构的实例。它的误差由"每段内 $f$ 的振幅"控制，所以**在 $f$ 变化剧烈的地方（几何边缘、高频纹理）误差最大**——这正是自适应细分（adaptive sampling）要解决的：在振幅大的段里再切分，等于局部加密 $P_n$。

**Lebesgue 分块是"按值域分层采样"**。$\sum_j t_{j-1}\lambda\big(f^{-1}([t_{j-1},t_j))\big)$ 只看"亮度落在某个区间的像素总面积"。分层采样（stratified sampling）、按亮度分桶的重要性采样、直方图均衡、以及色调映射里的分位数统计，都是这个结构：**先问"有多少测度的点取这个值"，再乘上值**。它的好处是不在乎 $f$ 在哪里剧烈变化——只要可测就行。这也解释了为什么蒙特卡洛积分对不连续的被积函数毫无困难，而 Riemann 和会卡在边缘上。
:::



::: {.callout .warning head="&quot;零测集&quot;在视觉上恰恰最重要 / The null set is visually the most important set"}
::: {.bi}
3.34 says: the discontinuity set being null $\Rightarrow$ Riemann integrable. In rendering, all geometric edges, silhouettes, and visibility discontinuities are **null sets** (finitely many curves, of area $0$). Hence:
:::


- All theorems that hold "almost everywhere" (differentiation theorems, interchange of area and integral, $L^{1}$ approximation) hold in rendering, and edges do not break them;
- Yet the most visually jarring artifacts live exactly on those null sets: aliasing, edge leakage, and stair-stepping all happen on null sets, while **integral-type error metrics ($L^{1}$, MSE) are completely insensitive to null sets**.

This is an important warning from measure theory to rendering engineering: **"almost everywhere" guarantees correctness in the measure-theoretic sense, not in the perceptual sense**. When $L^{1}$ error is used to measure image quality, edges contribute nothing, so an image with tiny $L^{1}$ error can look terrible; conversely, edge-preserving filters (bilateral, guided filter) add structural priors outside the measure.

::: {.bi}

=== 
3.34 说：不连续点集是零测集 $\Rightarrow$ Riemann 可积。渲染里所有几何边缘、轮廓、遮挡边界（visibility discontinuity）都是**零测集**（有限条曲线，面积为 $0$）。于是：
:::


- 所有"几乎处处"成立的定理（微分定理、面积分换序、$L^{1}$ 逼近）在渲染里都成立，边缘不会破坏它们；
- 但视觉上最刺眼的恰恰是这些零测集：锯齿、边缘泄漏、走样全部发生在零测集上，而**积分型误差度量（L¹、MSE）对零测集完全不敏感**。

这是测度论给渲染工程的一条重要警告：**"几乎处处"保证的是测度意义下的正确，不是感知意义下的正确**。用 $L^{1}$ 误差衡量图像质量时，边缘贡献为零，所以 $L^{1}$ 很小的图可以看起来很差；反之，专门保边的滤波器（bilateral、guided filter）是在测度之外另加结构先验。
:::



::: {.callout .tip head="三条逼近定理 = 三级&quot;可表示函数&quot;的稠密性 / Three approximation theorems = three levels of density"}
::: {.bi}
| Theorem | Approximating class | Rendering counterpart |
:::

|---|---|---|
| 3.44 | simple functions (finitely many values, finite-measure supports) | stratified constant approximation, voxel/brick representations, piecewise constant ambient light |
| 3.47 | step functions (linear combinations of interval indicators) | 1D piecewise constant reconstruction, nearest-neighbour texture sampling, histograms |
| 3.48 | continuous functions with bounded support | bilinear/trilinear interpolation, mipmap reconstruction kernels, Gaussian filtering |

The proofs of the three theorems are structurally identical: **use the density of the previous level plus the triangle inequality**. This yields a practical corollary: any linear functional continuous with respect to $L^{1}$ (for instance "integrate over a region") is correct on all of $L^{1}$ as soon as it is correct on continuous functions. Replacing a BRDF by an analytically integrable approximation, or replacing ambient light by low-order spherical harmonics ([704 L2 空间与球谐投影](704-L2-空间与球谐投影.html)), exploits exactly this density.

::: {.bi}

=== 
三条定理的证明结构完全一致：**用上一级的稠密性 + 三角不等式**。这给出一个实用的推论：任何"对 $L^{1}$ 连续"的线性泛函（例如"在某区域上积分"这个操作），只要在连续函数上算对了，就在整个 $L^{1}$ 上算对了。渲染里把 BRDF 换成可解析积分的近似、把环境光换成低阶球谐（[704 L2 空间与球谐投影](704-L2-空间与球谐投影.html)），都是在这条稠密性上做文章。（表格见上面的 EN 块：3.44 对应简单函数、3.47 对应阶梯函数、3.48 对应连续紧支撑函数；三者的证明都是"上一级稠密性 + 三角不等式"。）
:::

:::



::: {.callout .tip head="$L^{1}$ 完备性的工程含义 / What completeness of $L^{1}$ means in practice"}
::: {.bi}
$L^{1}(\lambda)$ is complete (proved in Chapter 6), while the Riemann integrable functions are incomplete under $\|\cdot\|_1$. The engineering difference is concrete: if the image sequence produced by a progressive renderer — or the sequence of estimators that use a different sample count every frame — is Cauchy in $L^{1}$, then it has an $L^{1}$ limit, and **that limit is a legitimate integrable function**, not "some ideal image that does not exist". That is why progressive rendering may safely "take the limit frame" without worrying that the target does not exist. With Riemann integrals only, this guarantee disappears: the $L^{1}$ limit of a sequence of step functions may be a Riemann non-integrable function (for instance some approximation of $\mathbf{1}_{\mathbb{Q}}$).
=== 
$L^{1}(\lambda)$ 完备（第 6 章会证），而 Riemann 可积函数全体在 $\|\cdot\|_1$ 下不完备。工程上的差别很具体：渐进式渲染产生的图像序列、以及"每帧用不同采样数"的估计量序列，如果在 $L^{1}$ 中 Cauchy，就一定有 $L^{1}$ 极限——**极限本身是一个合法的可积函数**，而不是"某个不存在的理想图像"。这就是为什么渐进式渲染可以放心地"取极限帧"而不担心目标不存在。若只用 Riemann 积分，这个保证没有了：一列阶梯函数的 $L^{1}$ 极限可能是一个 Riemann 不可积的函数（例如 $\mathbf{1}_{\mathbb{Q}}$ 的某种逼近）。
:::

:::


## 自测 / Self-check


::: {.callout .question head="自测 1：用 3.34 判断 Dirichlet 函数 $\mathbf{1}_{\mathbb{Q}\cap[0,1]}$ 的 Riemann 可积性。"}
::: {.bi}
Use 3.34 to decide whether the Dirichlet function $\mathbf{1}_{\mathbb{Q}\cap[0,1]}$ is Riemann integrable.
=== 
它在每一点都不连续：任意 $x$ 的任意邻域内既有有理数（函数值 $1$）又有无理数（函数值 $0$），故不连续点集是整个 $[0,1]$，测度为 $1\ne0$。由 3.34，它不 Riemann 可积。但它 Lebesgue 可积，且 $\int_{[0,1]}\mathbf{1}_{\mathbb{Q}}\,d\lambda=\lambda(\mathbb{Q}\cap[0,1])=0$。
> [!success]- 答案 / Answer
:::

::: {.bi}
This exercise displays both directions of 3.34 at once: a discontinuity set of positive measure $\Rightarrow$ not integrable; and the Lebesgue integral is insensitive to null sets (the rationals are null, so the function equals $0$ almost everywhere).
=== 
这道题同时展示了 3.34 的两个方向：不连续点集非零测 $\Rightarrow$ 不可积；以及 Lebesgue 积分对零测集不敏感（有理数集测度为零，函数"几乎处处"等于 $0$）。
:::

:::



::: {.callout .question head="自测 2：3.34 的证明中，$g_n$ 为什么必须递增、$h_n$ 为什么必须递减？如果改用非等分划理会怎样？"}
::: {.bi}
In the proof of 3.34, why must $g_n$ increase and $h_n$ decrease? What if non-nested partitions were used?
=== 
因为 $P_{n+1}$ 是 $P_n$ 的细分：细分后每段变小，$f$ 在更小集合上的下确界只会变大、上确界只会变小，故 $g_n\le g_{n+1}$、$h_n\ge h_{n+1}$。单调性保证 $f^{L}=\lim g_n$ 存在（有界单调），并且可以用有界收敛定理取极限得到 3.37。若改用任意划分（非嵌套），$g_n$ 不单调，$\lim g_n$ 可能不存在，3.37 就无从谈起——不过可以改用 $\sup_n$ 与 $\inf_n$，结论仍然对，只是证明要多一层。
> [!success]- 答案 / Answer
:::

::: {.bi}
The key is "nested refinement $\Rightarrow$ monotonicity". Axler chooses the $2^{n}$ equal subdivision precisely to guarantee nesting: $P_{n+1}$ bisects every piece of $P_n$.
=== 
关键是"嵌套细分 $\Rightarrow$ 单调"。原文选 $2^{n}$ 等分正是为了保证嵌套：$P_{n+1}$ 把 $P_n$ 的每段再二分。
:::

:::



::: {.callout .question head="自测 3：$f\in L^{1}(\mathbb{R})$ 是否蕴含 $f$ 有界？举例说明。"}
::: {.bi}
Does $f\in L^{1}(\mathbb{R})$ imply that $f$ is bounded? Give an example.
=== 
不蕴含。取 $f(x)=x^{-1/2}\mathbf{1}_{(0,1)}(x)$，则 $\int|f|\,d\lambda=2<\infty$，但 $f$ 在 $0$ 附近无界。$L^{1}$ 控制的是"积分大小"，不是"逐点大小"；控制逐点大小是 $L^{\infty}$ 的事。这也解释了 3.44–3.48 的逼近为什么都在 $L^{1}$ 范数下进行，而不是一致范数下：一致逼近对无界函数根本不可能。
> [!success]- 答案 / Answer
:::

::: {.bi}
Conversely, boundedness does not imply $L^{1}$ (the constant $1$ on $\mathbb{R}$ is bounded but not integrable). The two conditions are independent, which is exactly why the DCT needs "$|f_k|\le g$ **and** $\int g<\infty$" simultaneously.
=== 
反过来，有界也不蕴含 $L^{1}$（常数 $1$ 于 $\mathbb{R}$ 上有界但不可积）。两个条件互相独立，这正是 DCT 需要"$|f_k|\le g$ **且** $\int g<\infty$"两条并用的原因。
:::

:::



::: {.callout .question head="自测 4：3.47 的证明中，为什么必须有 $|A_k|<\infty$？如果某个 $|A_k|=\infty$ 会怎样？"}
::: {.bi}
In the proof of 3.47, why is $|A_k|<\infty$ indispensable? What happens if some $|A_k|=\infty$?
=== 
第二步要取开集 $G_k\supseteq A_k$ 并让 $|G_k\setminus A_k|$ 任意小，然后取 $G_k$ 的"有限个有界开区间"部分 $E_k$ 使 $|G_k\setminus E_k|$ 任意小。若 $|A_k|=\infty$，则 $|G_k|=\infty$，而有限个有界区间的并总有大界，其测度有限，故 $|G_k\setminus E_k|=\infty$，无论怎么取都无法变小。
> [!success]- 答案 / Answer
:::

::: {.bi}
This is also why 3.44 can only deliver "$L^{1}$ simple functions" (every $E_k$ of finite measure). If level sets of infinite measure were allowed, the level of "simple functions" would already lie outside $L^{1}$.
=== 
这也正是 3.44 只能给出"$L^{1}$ 简单函数"（每个 $E_k$ 测度有限）的原因。若允许无限测度的水平集，"简单函数"这一级就已经不在 $L^{1}$ 里了。
:::

:::



::: {.callout .question head="自测 5：为什么 3.48 要求 $\{g\ne0\}$ 有界？这个条件在 §4B 里有什么用？"}
::: {.bi}
Why does 3.48 require $\{g\ne0\}$ to be bounded? What is this condition used for in §4B?
=== 
有界支撑保证 $g$ 在每个有界区间外恒为零，从而"局部平均" $\frac{1}{2t}\int_{b-t}^{b+t}|g-g(b)|$ 在 $|b|$ 很大时自动很小（因为 $g$ 与 $g(b)$ 都是 $0$），使得 4.10 的估计只需要在紧集上做。同时 $g$ 连续 $+$ 紧支撑 $\Rightarrow$ $g$ 一致连续，这给出 $\sup_{|x-b|\le t}|g(x)-g(b)|\to0$ 的**统一**速率（与 $b$ 无关）。
> [!success]- 答案 / Answer
:::

::: {.bi}
If $g$ were merely in $L^{1}$ and not continuous, the pointwise estimate of 4.10 type would have to be treated separately for each $b$, so no "almost everywhere" conclusion could be reached. The value of 3.48 is that it replaces an arbitrary $L^{1}$ function by one "good enough for pointwise estimates", with the error paid by $\|f-g\|_1$, and then the maximal inequality (4.8) converts the $L^{1}$ error into "the bad set has small measure".
=== 
若 $g$ 只在 $L^{1}$ 里而不连续，4.10 型的逐点估计对每个 $b$ 都要单独处理，无法得到"几乎处处"的结论。3.48 的价值就是把任意 $L^{1}$ 函数换成一个"好到可以做逐点估计"的函数，误差用 $\|f-g\|_1$ 付账，再由极大不等式（4.8）把 $L^{1}$ 误差转成"坏点集的测度小"。
:::

:::


## 关联 / See also

::: {.bi}
Seven neighbours of this note; the first and the fourth carry most of the logical weight.
=== 
本篇有七个邻居，其中第一与第四条承担了主要的逻辑重量。
:::


- **EN**  [203 控制收敛定理](203-控制收敛定理.html) — the Bounded Convergence Theorem (3.26) is what takes the limit in the proof of 3.34; 3.28 and 3.29 also come from that note.
  **ZH**  [203 控制收敛定理](203-控制收敛定理.html) —— 本篇证明 3.34 时对 $g_n,h_n$ 取极限用的就是有界收敛定理（3.26）；3.28、3.29 也来自那一篇。
- **EN**  [201 非负函数积分](201-非负函数积分.html) — "a nonnegative function has integral zero iff it vanishes a.e." is the sole basis of the last step of 3.34; 3.9 is the starting point of 3.44.
  **ZH**  [201 非负函数积分](201-非负函数积分.html) —— "非负函数积分为零 $\iff$ 几乎处处为零"是 3.34 最后一步的唯一依据；3.9 是 3.44 的起点。
- **EN**  [202 单调收敛定理与实值积分](202-单调收敛定理与实值积分.html) — the splitting $f=f^{+}-f^{-}$ and the linearity of $L^{1}$; the analysis of the equality in 3.44 relies entirely on this splitting.
  **ZH**  [202 单调收敛定理与实值积分](202-单调收敛定理与实值积分.html) —— $f=f^{+}-f^{-}$ 的拆分与 $L^{1}$ 的线性性；3.44 的等号分析全靠这套拆分。
- **EN**  [301 极大函数与 Vitali 覆盖](301-极大函数与-Vitali-覆盖.html) — the direct use of 3.48: the proof of 4.10 (Lebesgue Differentiation Theorem) needs "every $L^{1}$ function can be approximated in $L^{1}$ by a continuous compactly supported function" (4.11 in Axler).
  **ZH**  [301 极大函数与 Vitali 覆盖](301-极大函数与-Vitali-覆盖.html) —— 3.48 的直接用途：4.10（Lebesgue 微分定理）的证明需要"任意 $L^{1}$ 函数可被连续紧支撑函数 $L^{1}$ 逼近"这条（原文 4.11）。
- **EN**  [104 Lebesgue 测度](104-Lebesgue-测度.html) — 3.47 uses outer regularity (2.71(e): open sets approximate Borel sets from outside) and "every open set is a countable union of disjoint open intervals".
  **ZH**  [104 Lebesgue 测度](104-Lebesgue-测度.html) —— 3.47 用到的外正则性（2.71(e)：开集从外逼近 Borel 集）与"开集是可数个不交开区间之并"。
- **EN**  [704 L2 空间与球谐投影](704-L2-空间与球谐投影.html) — completeness and density arguments for $L^{1}$ and $L^{2}$ are structurally identical; convergence of spherical harmonic truncation uses the same "density + triangle inequality" pattern.
  **ZH**  [704 L2 空间与球谐投影](704-L2-空间与球谐投影.html) —— $L^{1}$ 与 $L^{2}$ 的完备性、稠密性论证同构；球谐截断的收敛性用的是同一套"稠密 $+$ 三角不等式"结构。
- **EN**  [803 定理速查](803-定理速查.html) — a one-page lookup for 3.34 and 3.39–3.48.
  **ZH**  [803 定理速查](803-定理速查.html) —— 3.34、3.39–3.48 的一页速查。