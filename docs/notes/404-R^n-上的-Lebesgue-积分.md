---
id: 404
title: R^n 上的 Lebesgue 积分
topics: [measure-theory, product-measure]
sources: ["Axler, Measure, Integration & Real Analysis, §5C, p.155–164"]
lang: zh-en
status: 译完
chapter: Axler 5C
---



::: {.callout .abstract head="本篇讲什么 / What this note covers"}
::: {.bi}
§5C mounts the abstract product-measure machinery of the previous two sections onto $\mathbb{R}^{n}$: first the Borel structure of $\mathbb{R}^{n}$ ($\mathcal{B}_{m}\otimes\mathcal{B}_{n}=\mathcal{B}_{m+n}$, Theorem 5.39), then $n$-dimensional Lebesgue measure defined inductively as $\lambda_{n}=\lambda_{n-1}\times\lambda_{1}$ (Definition 5.40).
=== 
§5C 把前两节抽象的乘积测度机器装到 $\mathbb{R}^{n}$ 上：先确定 $\mathbb{R}^{n}$ 的 Borel 结构（$\mathcal{B}_{m}\otimes\mathcal{B}_{n}=\mathcal{B}_{m+n}$，定理 5.39），再用归纳法定义 $n$ 维 Lebesgue 测度 $\lambda_{n}=\lambda_{n-1}\times\lambda_{1}$（定义 5.40）。
:::

::: {.bi}
Two core computations: the dilation law $\lambda_{n}(tE)=t^{n}\lambda_{n}(E)$ (5.41), and the volume of the unit ball $\lambda_{n}(B_{n})=\dfrac{\pi^{n/2}}{\Gamma(n/2+1)}$ (5.44, with a complete derivation and the Gamma form).
=== 
两个核心计算：伸缩律 $\lambda_{n}(tE)=t^{n}\lambda_{n}(E)$（5.41），与单位球体积 $\lambda_{n}(B_{n})=\dfrac{\pi^{n/2}}{\Gamma(n/2+1)}$（5.44，含完整推导与 Gamma 形式）。
:::

::: {.bi}
Finally Fubini's Theorem gives a clean proof that mixed partial derivatives commute (5.48), together with an explanation of why the continuity hypothesis cannot be dropped.
=== 
最后用 Fubini 定理给出"混合偏导相等"的干净证明（5.48），并说明连续性假设为何不可省。
:::

::: {.bi}
This section is where the engineering words "volume", "area" and "probability density" receive a rigorous definition for the first time.
=== 
这一节是"体积""面积""概率密度"这些工程词汇第一次获得严格定义的地方。
:::

:::


## 0. 读前准备 / Prerequisites

**1. 乘积 $\sigma$-代数与乘积测度 / Product $\sigma$-algebra and product measure**

::: {.bi}
$\mathcal{S}\otimes\mathcal{T}$ is the smallest $\sigma$-algebra on $X\times Y$ containing all measurable rectangles $A\times B$; $\mu\times\nu$ is defined by $(\mu\times\nu)(E)=\int_{X}\int_{Y}\chi_{E}\,d\nu\,d\mu$. See [401 乘积 σ-代数与单调类定理](401-乘积-σ-代数与单调类定理.html) and [402 乘积测度](402-乘积测度.html).
=== 
**乘积 $\sigma$-代数与乘积测度**：$\mathcal{S}\otimes\mathcal{T}$ 是 $X\times Y$ 上含所有可测矩形 $A\times B$ 的最小 $\sigma$-代数；$\mu\times\nu$ 由 $(\mu\times\nu)(E)=\int_{X}\int_{Y}\chi_{E}\,d\nu\,d\mu$ 定义。见 [401 乘积 σ-代数与单调类定理](401-乘积-σ-代数与单调类定理.html) 与 [402 乘积测度](402-乘积测度.html)。
:::


**2. Tonelli 与 Fubini / Tonelli and Fubini**

::: {.bi}
Nonnegative measurable functions may be interchanged freely (Tonelli, 5.28); with absolute integrability one may interchange (Fubini, 5.32). See [403 Tonelli 与 Fubini](403-Tonelli-与-Fubini.html). Both 5.40 and 5.48 below use them directly.
=== 
**Tonelli 与 Fubini**：非负可测函数可无条件换序（Tonelli，5.28）；绝对可积时可换序（Fubini，5.32）。见 [403 Tonelli 与 Fubini](403-Tonelli-与-Fubini.html)。本节 5.40 与 5.48 都直接用它们。
:::


**3. 单调类定理（5.17）/ The Monotone Class Theorem (5.17)**

::: {.bi}
If $\mathcal{A}$ is an algebra, then the smallest $\sigma$-algebra containing $\mathcal{A}$ equals the smallest monotone class containing $\mathcal{A}$. The proof of 5.41 is one of its prettiest applications.
=== 
**单调类定理（5.17）**：若 $\mathcal{A}$ 是代数，则含 $\mathcal{A}$ 的最小 $\sigma$-代数等于含 $\mathcal{A}$ 的最小单调类。5.41 的证明是它最漂亮的应用之一。
:::


**4. 可测矩形的有限并构成代数（5.13）/ Finite unions of measurable rectangles form an algebra (5.13)**

::: {.bi}
A finite union of measurable rectangles can be rewritten as a finite union of **disjoint** measurable rectangles. This is used in 5.41 to complete the algebra condition.
=== 
**可测矩形的有限并构成代数（5.13）**：有限多个可测矩形之并可写成有限多个**不交**可测矩形之并。5.41 里用来把代数条件补齐。
:::


**5. 测度的单调极限（2.59、2.60）/ Monotone limits of measures (2.59, 2.60)**

::: {.bi}
The measure of an increasing union is the limit of the measures; the same holds for decreasing intersections when the first term has finite measure. Both are used at the end of 5.41 and in 5.44.
=== 
**测度的单调极限（2.59、2.60）**：递增并的测度等于测度的极限；递减交在首项有限测度时同理。5.41 末尾与 5.44 都用。
:::


**6. 一维 Lebesgue 测度 $\lambda_{1}$ / One-dimensional Lebesgue measure**

::: {.bi}
$\lambda_{1}$ is outer measure restricted to the Lebesgue measurable sets, and the length of an interval is its basic value. See [104 Lebesgue 测度](104-Lebesgue-测度.html).
=== 
**一维 Lebesgue 测度 $\lambda_{1}$**：$\lambda_{1}$ 是外测度在 Lebesgue 可测集上的限制，区间长度是它的基本值。见 [104 Lebesgue 测度](104-Lebesgue-测度.html)。
:::

::: {.bi}
Convention throughout: $m,n$ are positive integers. The original remarks at the outset that theorems such as 5.36 should include the hypothesis "$m,n$ positive integers", but that statements read more easily without repeating it; this note follows that convention, so $m,n$ always denote positive integers. As for notation, a point of $\mathbb{R}^{n}$ is written $x=(x_{1},\dots,x_{n})$; to match the product-measure notation, a point of $\mathbb{R}^{n}$ is often written $(x,y)$ with $x\in\mathbb{R}^{m}$ and $y\in\mathbb{R}^{n}$.
=== 
全篇约定：$m,n$ 是正整数。原文开头特别说明：定理 5.36 等陈述里本应写明"$m,n$ 为正整数"，但为行文简洁一律省略；本篇照此约定，凡出现 $m,n$ 均默认正整数。记号上，$\mathbb{R}^{n}$ 中的点写作 $x=(x_{1},\dots,x_{n})$；为与乘积测度的写法统一，常把 $\mathbb{R}^{n}$ 的点写成 $(x,y)$ 且 $x\in\mathbb{R}^{m}$、$y\in\mathbb{R}^{n}$。
:::


## 5C-1 $\mathbb{R}^{n}$ 的记号：范数、开立方体、开集 / Notation in $\mathbb{R}^{n}$: norm, open cubes, open sets

::: {.bi}
We begin with a quick review of notation and key concepts concerning $\mathbb{R}^{n}$. Recall that $\mathbb{R}^{n}$ is the set of all $n$-tuples of real numbers:
$$\mathbb{R}^{n}=\left\{(x_{1},\dots,x_{n}):x_{1},\dots,x_{n}\in\mathbb{R}\right\}.$$
=== 
先快速复习 $\mathbb{R}^{n}$ 的记号与关键概念。$\mathbb{R}^{n}$ 是全体 $n$ 元实数组，即上式。
:::

::: {.bi}
The function $\|\cdot\|_{\infty}$ from $\mathbb{R}^{n}$ to $[0,\infty)$ is defined by
$$\left\|(x_{1},\dots,x_{n})\right\|_{\infty}=\max\left\{|x_{1}|,\dots,|x_{n}|\right\}.$$
For $x\in\mathbb{R}^{n}$ and $\delta>0$, the **open cube** $B(x,\delta)$ with side length $2\delta$ is defined by
$$B(x,\delta)=\left\{y\in\mathbb{R}^{n}:\left\|y-x\right\|_{\infty}<\delta\right\}.$$
=== 
函数 $\|\cdot\|_{\infty}:\mathbb{R}^{n}\to[0,\infty)$ 由上面第一式定义。对 $x\in\mathbb{R}^{n}$ 与 $\delta>0$，**边长 $2\delta$ 的开立方体**（open cube）$B(x,\delta)$ 由上面第二式定义。
:::

::: {.bi}
If $n=1$, then an open cube is simply a bounded open interval. If $n=2$, then an open cube might more appropriately be called an open square. However, using the cube terminology for all dimensions has the advantage of not requiring a different word for different dimensions.
=== 
若 $n=1$，开立方体就是有界开区间；若 $n=2$，也许叫"开正方形"更自然。但所有维数统一用"立方体"一词有个好处：不必为不同维数换词，而且后面所有关于覆盖、伸缩、体积的论证都能一字不改地跨维数搬用。注意 $B$ 在这里表示立方体而不是球，这是原文的记号选择，与通常的球记号冲突——本库沿用原文，真正的球在后文写作 $\{x:\|x\|_{2}<1\}$（即 $B_{n}$，定义 5.43）。
:::

::: {.bi}
A subset $G$ of $\mathbb{R}^{n}$ is called **open** if for every $x\in G$, there exists $\delta>0$ such that $B(x,\delta)\subset G$. Equivalently, a subset $G$ of $\mathbb{R}^{n}$ is called open if every element of $G$ is contained in an open cube that is contained in $G$.
=== 
$\mathbb{R}^{n}$ 的子集 $G$ 称为**开集**（open），若对每个 $x\in G$ 存在 $\delta>0$ 使 $B(x,\delta)\subset G$。等价地说：$G$ 中每个元素都含于一个含于 $G$ 的开立方体之中。
:::

::: {.bi}
The union of every collection (finite or infinite) of open subsets of $\mathbb{R}^{n}$ is an open subset of $\mathbb{R}^{n}$. Also, the intersection of every finite collection of open subsets of $\mathbb{R}^{n}$ is an open subset of $\mathbb{R}^{n}$.
=== 
关于开集的两条基本性质（原文直接列出，证明属于点集拓扑的常规练习）：$\mathbb{R}^{n}$ 的任意多个（有限或无限）开子集之并仍是开子集；$\mathbb{R}^{n}$ 的有限多个开子集之交仍是开子集。
:::

::: {.bi}
A subset of $\mathbb{R}^{n}$ is called **closed** if its complement in $\mathbb{R}^{n}$ is open. A set $A\subset\mathbb{R}^{n}$ is called **bounded** if $\sup\left\{\|a\|_{\infty}:a\in A\right\}<\infty$.
=== 
$\mathbb{R}^{n}$ 的子集称为**闭集**（closed），若它在 $\mathbb{R}^{n}$ 中的补集是开集。集合 $A\subset\mathbb{R}^{n}$ 称为**有界**（bounded），若 $\sup\left\{\|a\|_{\infty}:a\in A\right\}<\infty$。
:::

::: {.bi}
We adopt the following common convention:
$$\mathbb{R}^{m}\times\mathbb{R}^{n}\ \text{is identified with}\ \mathbb{R}^{m+n}.$$
=== 
本节通篇采用下面这个约定：$\mathbb{R}^{m}\times\mathbb{R}^{n}$ 与 $\mathbb{R}^{m+n}$ 等同视之。
:::

::: {.bi}
To understand the necessity of this convention, note that $\mathbb{R}^{2}\times\mathbb{R}\ne\mathbb{R}^{3}$ because $\mathbb{R}^{2}\times\mathbb{R}$ and $\mathbb{R}^{3}$ contain different kinds of objects. Specifically, an element of $\mathbb{R}^{2}\times\mathbb{R}$ is an ordered pair, the first of which is an element of $\mathbb{R}^{2}$ and the second of which is an element of $\mathbb{R}$; thus an element of $\mathbb{R}^{2}\times\mathbb{R}$ looks like $\left((x_{1},x_{2}),x_{3}\right)$. An element of $\mathbb{R}^{3}$ is an ordered triple of real numbers that looks like $(x_{1},x_{2},x_{3})$. However, we can identify $\left((x_{1},x_{2}),x_{3}\right)$ with $(x_{1},x_{2},x_{3})$ in the obvious way. Thus we say that $\mathbb{R}^{2}\times\mathbb{R}$ "equals" $\mathbb{R}^{3}$. More generally, we make the natural identification of $\mathbb{R}^{m}\times\mathbb{R}^{n}$ with $\mathbb{R}^{m+n}$.
=== 
为什么需要这个约定？因为严格说来 $\mathbb{R}^{2}\times\mathbb{R}\ne\mathbb{R}^{3}$：两者含的对象不同。$\mathbb{R}^{2}\times\mathbb{R}$ 的元素是有序对，第一分量是 $\mathbb{R}^{2}$ 的元素、第二分量是实数，长成 $\left((x_{1},x_{2}),x_{3}\right)$ 的样子；而 $\mathbb{R}^{3}$ 的元素是三元实数组，长成 $(x_{1},x_{2},x_{3})$ 的样子。但我们可以按显然的方式把 $\left((x_{1},x_{2}),x_{3}\right)$ 与 $(x_{1},x_{2},x_{3})$ 等同起来，于是说 $\mathbb{R}^{2}\times\mathbb{R}$"等于"$\mathbb{R}^{3}$。更一般地，对 $\mathbb{R}^{m}\times\mathbb{R}^{n}$ 与 $\mathbb{R}^{m+n}$ 作这种自然的等同。
:::

::: {.bi}
To check that you understand the identification discussed above, make sure that you see why
$$B(x,\delta)\times B(y,\delta)=B\left((x,y),\delta\right)\qquad\forall x\in\mathbb{R}^{m},\,y\in\mathbb{R}^{n},\,\delta>0 .$$
=== 
按这个约定，一个应当立刻验证的等式是上面的乘积等式，对一切 $x\in\mathbb{R}^{m}$、$y\in\mathbb{R}^{n}$、$\delta>0$ 成立。
:::

::: {.bi}
Verification uses only the definition of the max norm: $(u,v)\in B(x,\delta)\times B(y,\delta)$ is equivalent to $\|u-x\|_{\infty}<\delta$ and $\|v-y\|_{\infty}<\delta$, while $\|(u,v)-(x,y)\|_{\infty}=\max\{\|u-x\|_{\infty},\|v-y\|_{\infty}\}$, and the two are indeed equivalent. This identity is the only thing needed in the proof of 5.36.
=== 
验证只用最大范数的定义：$(u,v)\in B(x,\delta)\times B(y,\delta)$ 等价于 $\|u-x\|_{\infty}<\delta$ 且 $\|v-y\|_{\infty}<\delta$，而 $\|(u,v)-(x,y)\|_{\infty}=\max\{\|u-x\|_{\infty},\|v-y\|_{\infty}\}$，两者确实等价。这个等式是 5.36 的证明里唯一需要的东西。
:::


## 5C-2 开集的乘积是开集（5.36）/ The product of open sets is open

::: {.bi}
We can now prove that the product of two open sets is an open set.
=== 
现在可以证明：两个开集之积是开集。
:::



::: {.callout .theorem head="定理 5.36（开集的乘积是开集 / product of open sets is open）"}
::: {.bi}
Suppose $G_{1}$ is an open subset of $\mathbb{R}^{m}$ and $G_{2}$ is an open subset of $\mathbb{R}^{n}$. Then $G_{1}\times G_{2}$ is an open subset of $\mathbb{R}^{m+n}$.
=== 
设 $G_{1}$ 是 $\mathbb{R}^{m}$ 的开子集，$G_{2}$ 是 $\mathbb{R}^{n}$ 的开子集。则 $G_{1}\times G_{2}$ 是 $\mathbb{R}^{m+n}$ 的开子集。
:::

:::



::: {.callout .proof head="证明（5.36）/ Proof"}
::: {.bi}
Suppose $(x,y)\in G_{1}\times G_{2}$. Then there exists an open cube $D$ in $\mathbb{R}^{m}$ centered at $x$ and an open cube $E$ in $\mathbb{R}^{n}$ centered at $y$ such that $D\subset G_{1}$ and $E\subset G_{2}$. By reducing the size of either $D$ or $E$, we can assume that the cubes $D$ and $E$ have the same side length. Thus $D\times E$ is an open cube in $\mathbb{R}^{m+n}$ centered at $(x,y)$ that is contained in $G_{1}\times G_{2}$.
=== 
设 $(x,y)\in G_{1}\times G_{2}$。由 $G_{1}$ 开，存在以 $x$ 为心的 $\mathbb{R}^{m}$ 中开立方体 $D\subset G_{1}$；由 $G_{2}$ 开，存在以 $y$ 为心的 $\mathbb{R}^{n}$ 中开立方体 $E\subset G_{2}$。把 $D$ 或 $E$ 中较大的那个缩小，可使两者边长相同（开立方体缩小时仍是以原心为心的开立方体，且仍含于原来的开集）。于是由 5C-1 末尾的等式，$D\times E$ 是 $\mathbb{R}^{m+n}$ 中以 $(x,y)$ 为心、含于 $G_{1}\times G_{2}$ 的开立方体。
:::

::: {.bi}
We have shown that an arbitrary point in $G_{1}\times G_{2}$ is the center of an open cube contained in $G_{1}\times G_{2}$. Hence $G_{1}\times G_{2}$ is an open subset of $\mathbb{R}^{m+n}$. $\blacksquare$
=== 
我们证明了 $G_{1}\times G_{2}$ 中任一点都是某个含于 $G_{1}\times G_{2}$ 的开立方体的心，故 $G_{1}\times G_{2}$ 是 $\mathbb{R}^{m+n}$ 的开子集。证毕。
:::

::: {.bi}
"Making the side lengths of the two cubes agree" is the entire technical content of this step. The same thing works with balls instead of cubes (take the smaller of the two radii), but aligning side lengths is cheapest under the max norm — which also explains why the original prefers $\|\cdot\|_{\infty}$: it makes the product of cubes exactly a cube.
=== 
"把两个立方体的边长调成一样"是这一步的全部技术内容。若不用立方体而用球，同样的做法也成立（取两个半径的较小者），但边长对齐的写法在最大范数下最省事——这也解释了原文为何偏爱 $\|\cdot\|_{\infty}$：它让乘积立方体恰好是立方体。
:::

:::


## 5C-3 Borel 集与 $\mathcal{B}_{n}$（定义 5.37）/ Borel sets and $\mathcal{B}_{n}$

::: {.bi}
When $n=1$, the definition below of a Borel subset of $\mathbb{R}^{1}$ agrees with our previous definition (2.29) of a Borel subset of $\mathbb{R}$.
=== 
当 $n=1$ 时，下面这个定义与先前（2.29）对 $\mathbb{R}$ 的 Borel 子集的定义一致——因为"含全部开集的最小 $\sigma$-代数"这个描述与维数无关。
:::



::: {.callout .definition head="定义 5.37（Borel 集；$\mathcal{B}_{n}$ / Borel set; $\mathcal{B}_{n}$）"}
::: {.bi}
- A **Borel subset** of $\mathbb{R}^{n}$ is an element of the smallest $\sigma$-algebra on $\mathbb{R}^{n}$ containing all open subsets of $\mathbb{R}^{n}$.
=== 
- $\mathbb{R}^{n}$ 的 **Borel 子集**指含 $\mathbb{R}^{n}$ 全部开子集的最小 $\sigma$-代数中的元素。
:::

::: {.bi}
- The $\sigma$-algebra of Borel subsets of $\mathbb{R}^{n}$ is denoted by $\mathcal{B}_{n}$.
=== 
- $\mathbb{R}^{n}$ 的 Borel 子集构成的 $\sigma$-代数记作 $\mathcal{B}_{n}$。
:::

::: {.bi}
With $\mathcal{B}_{n}$ in hand one can speak of "$\mathcal{B}_{n}$-measurable functions", i.e. the usual Borel measurable functions; the integration theory of this note then runs on $(\mathbb{R}^{n},\mathcal{B}_{n},\lambda_{n})$.
=== 
有了 $\mathcal{B}_{n}$，就可以谈"$\mathcal{B}_{n}$-可测函数"，也就是通常说的 Borel 可测函数；本篇之后的积分理论都在 $(\mathbb{R}^{n},\mathcal{B}_{n},\lambda_{n})$ 上进行。
:::

:::


## 5C-4 开集是可数多个开立方体之并（5.38）/ Open sets are countable unions of open cubes

::: {.bi}
Recall that a subset of $\mathbb{R}$ is open if and only if it is a countable disjoint union of open intervals. Part (a) in the result below provides a similar result in $\mathbb{R}^{n}$, although we must give up the disjoint aspect.
=== 
回忆一维情形的一个事实：$\mathbb{R}$ 的子集是开集当且仅当它是可数多个**不交**开区间之并。下一个结果给出 $\mathbb{R}^{n}$ 中的类似结论，只是必须放弃"不交"这一条。
:::



::: {.callout .theorem head="定理 5.38（开集是可数多个开立方体之并 / open sets are countable unions of open cubes）"}
::: {.bi}
**(a)** A subset of $\mathbb{R}^{n}$ is open in $\mathbb{R}^{n}$ if and only if it is a countable union of open cubes in $\mathbb{R}^{n}$.
=== 
**(a)** $\mathbb{R}^{n}$ 的子集是 $\mathbb{R}^{n}$ 中的开集，当且仅当它是 $\mathbb{R}^{n}$ 中可数多个开立方体之并。
:::

::: {.bi}
**(b)** $\mathcal{B}_{n}$ is the smallest $\sigma$-algebra on $\mathbb{R}^{n}$ containing all the open cubes in $\mathbb{R}^{n}$.
=== 
**(b)** $\mathcal{B}_{n}$ 是 $\mathbb{R}^{n}$ 上含全部开立方体的最小 $\sigma$-代数。
:::

:::



::: {.callout .proof head="证明（5.38）/ Proof"}
::: {.bi}
We will prove (a), which clearly implies (b) — if "the smallest $\sigma$-algebra containing all open cubes" equals "the smallest $\sigma$-algebra containing all open sets", then the two families of generators generate one and the same $\sigma$-algebra.
=== 
先证 (a)；(a) 成立后 (b) 显然（因为"含全部开立方体的最小 $\sigma$-代数"若等于"含全部开集的最小 $\sigma$-代数"，就说明两类生成元生成同一个 $\sigma$-代数）。
:::

::: {.bi}
**One direction.** The proof that a countable union of open cubes is open is left as an exercise for the reader (actually, arbitrary unions of open cubes are open). Hence "countable union" is certainly open.
=== 
**一个方向。** 可数多个开立方体之并是开集——这一步留给读者作练习（事实上，**任意**多个开立方体之并都是开集，因为每个开立方体是开集，而任意并保持开性）。于是"可数并"显然是开集。
:::

::: {.bi}
**The other direction.** To prove this, suppose $G$ is an open subset of $\mathbb{R}^{n}$. For each $x\in G$, there is an open cube centered at $x$ that is contained in $G$. Thus there is a **smaller** cube $C_{x}$ such that
$$x\in C_{x}\subset G,$$
and all coordinates of the center of $C_{x}$ are rational numbers and the side length of $C_{x}$ is a rational number. Such a $C_{x}$ exists: first take the cube centered at $x$ with radius $\delta$, then take a small cube whose center has rational coordinates and whose side length $\eta$ is rational with $\eta<\delta$, still contained in the cube around $x$ (only the center needs to be close enough to $x$ and $\eta$ small enough).
=== 
**另一个方向。** 设 $G$ 是 $\mathbb{R}^{n}$ 的开子集。对每个 $x\in G$，存在以 $x$ 为心、含于 $G$ 的开立方体。于是可以取一个**更小**的立方体 $C_{x}$，使 $x\in C_{x}\subset G$，并且 $C_{x}$ 的心的所有坐标都是有理数、$C_{x}$ 的边长也是有理数。这样的 $C_{x}$ 存在：先取以 $x$ 为心、半径 $\delta$ 的立方体，再取一个中心坐标为有理数、边长 $\eta$ 为有理数且 $\eta<\delta$ 的小立方体，使它仍含于 $x$ 的那个立方体内（只需中心足够接近 $x$、$\eta$ 足够小）。
:::

::: {.bi}
Now
$$G=\bigcup_{x\in G}C_{x},$$
because every $x$ lies in the corresponding $C_{x}$ and every $C_{x}\subset G$. However, there are only countably many distinct cubes whose center has all rational coordinates and whose side length is rational ($\mathbb{Q}^{n}\times\mathbb{Q}$ is countable). Different $x$ may give the same $C_{x}$; after removing duplicates there are still only countably many. Thus $G$ is the countable union of open cubes. $\blacksquare$
=== 
现在 $G$ 等于所有 $C_{x}$ 之并，因为每个 $x$ 都含于对应的 $C_{x}$ 而每个 $C_{x}\subset G$。然而，**中心坐标全为有理数、边长为有理数**的立方体只有可数多个（$\mathbb{Q}^{n}\times\mathbb{Q}$ 是可数的）。不同的 $x$ 可能给出同一个 $C_{x}$，去重之后仍只有可数多个。故 $G$ 是可数多个开立方体之并。证毕。
:::

::: {.bi}
This proof is the standard paradigm of "exhausting a cover by a countable dense subset", isomorphic to the proof that "an open set in $\mathbb{R}$ is a countable disjoint union of open intervals"; the only difference is that in higher dimensions disjointness cannot be guaranteed. **"Rational center + rational side length" is the key to countability**: a geometric object (a cube) has continuously many parameters, but restricting to rational parameters leaves only countably many, while density still guarantees that every point is covered. The same device reappears later in this section in another form (the proof of 5.39 uses $\sigma$-algebras instead of covers).
=== 
这个证明是"用可数稠密子集穷举覆盖"的标准范式，与 $\mathbb{R}$ 中"开集 = 可数不交开区间之并"的证明同构，区别只在于高维时无法保证不交。**"有理中心 + 有理边长"是可数化的关键**：几何对象（立方体）有连续多个参数，但只取有理参数就只剩可数多个，而稠密性保证每个点仍能被覆盖。这个技巧在本节后面会以另一种形式再出现（5.39 的证明用 $\sigma$-代数而不是覆盖）。
:::

:::


## 5C-5 Borel 结构的乘积法则（5.39）/ The product rule for Borel structures

::: {.bi}
The next result tells us that the collection of Borel sets from various dimensions fit together nicely.
=== 
下一个结果说：不同维数的 Borel 集族能"漂亮地拼在一起"。
:::



::: {.callout .theorem head="定理 5.39（$\mathbb{R}^{m}$ 与 $\mathbb{R}^{n}$ 的 Borel 集的乘积 / product of the Borel subsets of $\mathbb{R}^{m}$ and $\mathbb{R}^{n}$）"}
::: {.bi}
$$\mathcal{B}_{m}\otimes\mathcal{B}_{n}=\mathcal{B}_{m+n}.$$
=== 
上式即：$\mathbb{R}^{m}$ 与 $\mathbb{R}^{n}$ 的 Borel 集生成的乘积 $\sigma$-代数，恰好是 $\mathbb{R}^{m+n}$ 的 Borel $\sigma$-代数。
:::

:::



::: {.callout .proof head="证明（5.39）/ Proof"}
::: {.bi}
**Step 1 ($\mathcal{B}_{m+n}\subset\mathcal{B}_{m}\otimes\mathcal{B}_{n}$).** Suppose $E$ is an open cube in $\mathbb{R}^{m+n}$. By 5C-1, $E$ is the product of an open cube in $\mathbb{R}^{m}$ and an open cube in $\mathbb{R}^{n}$, hence $E\in\mathcal{B}_{m}\otimes\mathcal{B}_{n}$ (a measurable rectangle belongs to the product $\sigma$-algebra). Thus the smallest $\sigma$-algebra containing all the open cubes in $\mathbb{R}^{m+n}$ is contained in $\mathcal{B}_{m}\otimes\mathcal{B}_{n}$. Now 5.38(b) implies that
$$\mathcal{B}_{m+n}\subset\mathcal{B}_{m}\otimes\mathcal{B}_{n}.$$
=== 
**第一步（$\mathcal{B}_{m+n}\subset\mathcal{B}_{m}\otimes\mathcal{B}_{n}$）。** 设 $E$ 是 $\mathbb{R}^{m+n}$ 中的开立方体。由 5C-1，$E$ 是 $\mathbb{R}^{m}$ 中一个开立方体与 $\mathbb{R}^{n}$ 中一个开立方体之积，故 $E\in\mathcal{B}_{m}\otimes\mathcal{B}_{n}$（可测矩形属于乘积 $\sigma$-代数）。于是"含 $\mathbb{R}^{m+n}$ 全部开立方体的最小 $\sigma$-代数"含于 $\mathcal{B}_{m}\otimes\mathcal{B}_{n}$，而由 5.38(b) 后者正是 $\mathcal{B}_{m+n}$，故上式成立。
:::

::: {.bi}
**Step 2 (an intermediate claim).** We prove: **if $A\in\mathcal{B}_{m}$ and $G$ is an open subset of $\mathbb{R}^{n}$, then $A\times G\in\mathcal{B}_{m+n}$.**
=== 
**第二步（先证一个中间结论）。** 我们证明：**若 $A\in\mathcal{B}_{m}$ 且 $G$ 是 $\mathbb{R}^{n}$ 的开子集，则 $A\times G\in\mathcal{B}_{m+n}$。**
:::

::: {.bi}
Temporarily fix an open set $G$ in $\mathbb{R}^{n}$. Let
$$\mathcal{E}=\left\{A\subset\mathbb{R}^{m}:A\times G\in\mathcal{B}_{m+n}\right\}.$$
Then $\mathcal{E}$ contains every open subset of $\mathbb{R}^{m}$ (as follows from 5.36: $A$ open and $G$ open give $A\times G$ open, hence in $\mathcal{B}_{m+n}$).
=== 
暂时固定 $\mathbb{R}^{n}$ 中的开集 $G$，令 $\mathcal{E}$ 如上式。则 $\mathcal{E}$ 含 $\mathbb{R}^{m}$ 的每个开子集——这由 5.36 推出（$A$ 开、$G$ 开 $\Rightarrow A\times G$ 开 $\Rightarrow$ 属于 $\mathcal{B}_{m+n}$）。
<!-- 原文用花体 E 记这个集族，与集合 E 同名；这里改写为 $\mathcal{E}$ 以免混淆 -->
:::

::: {.bi}
Also, $\mathcal{E}$ is closed under countable unions because
$$\left(\bigcup_{k=1}^{\infty}A_{k}\right)\times G=\bigcup_{k=1}^{\infty}\left(A_{k}\times G\right)\in\mathcal{B}_{m+n}.$$
=== 
$\mathcal{E}$ 对可数并封闭，因为上式成立：可数并的乘积等于乘积的可数并，仍在 $\mathcal{B}_{m+n}$ 中。
:::

::: {.bi}
Furthermore, $\mathcal{E}$ is closed under complementation because
$$\left(\mathbb{R}^{m}\setminus A\right)\times G=\left(\left(\mathbb{R}^{m}\times\mathbb{R}^{n}\right)\setminus\left(A\times G\right)\right)\cap\left(\mathbb{R}^{m}\times G\right).$$
The right side is "the intersection of a set in $\mathcal{B}_{m+n}$ with another set in $\mathcal{B}_{m+n}$ (namely $\mathbb{R}^{m}\times G$, which lies in $\mathcal{B}_{m+n}$ because $A=\mathbb{R}^{m}$ belongs to $\mathcal{E}$)", hence still in $\mathcal{B}_{m+n}$.
=== 
$\mathcal{E}$ 对取补封闭，因为上式成立。右端是"一个 $\mathcal{B}_{m+n}$ 中集合与另一个 $\mathcal{B}_{m+n}$ 中集合（即 $\mathbb{R}^{m}\times G$，由 $A=\mathbb{R}^{m}$ 属 $\mathcal{E}$）之交"，仍在 $\mathcal{B}_{m+n}$ 中。
:::

::: {.bi}
Thus $\mathcal{E}$ is a $\sigma$-algebra on $\mathbb{R}^{m}$ containing all open subsets of $\mathbb{R}^{m}$, which implies that $\mathcal{B}_{m}\subset\mathcal{E}$. In other words, we have proved that if $A\in\mathcal{B}_{m}$ and $G$ is an open subset of $\mathbb{R}^{n}$, then $A\times G\in\mathcal{B}_{m+n}$.
=== 
于是 $\mathcal{E}$ 是 $\mathbb{R}^{m}$ 上含全部开子集的 $\sigma$-algebra，故 $\mathcal{B}_{m}\subset\mathcal{E}$。这正是不等式方向的结论：$A\in\mathcal{B}_{m}$、$G\subset\mathbb{R}^{n}$ 开 $\Rightarrow A\times G\in\mathcal{B}_{m+n}$。
:::

::: {.bi}
**Step 3 (move to the $\sigma$-algebra side).** Now temporarily fix a Borel subset $A$ of $\mathbb{R}^{m}$. Let
$$\mathcal{F}=\left\{B\subset\mathbb{R}^{n}:A\times B\in\mathcal{B}_{m+n}\right\}.$$
The conclusion of the previous paragraph shows that $\mathcal{F}$ contains every open subset of $\mathbb{R}^{n}$. As in the previous paragraph, $\mathcal{F}$ is a $\sigma$-algebra (countable unions and complements both preserve "$A\times\cdot$" landing in $\mathcal{B}_{m+n}$). Hence $\mathcal{B}_{n}\subset\mathcal{F}$. In other words, we have proved that if $A\in\mathcal{B}_{m}$ and $B\in\mathcal{B}_{n}$, then $A\times B\in\mathcal{B}_{m+n}$.
=== 
**第三步（换成 $\sigma$-代数一侧）。** 现在暂时固定 $A\in\mathcal{B}_{m}$，令 $\mathcal{F}$ 如上式。由第二步，$\mathcal{F}$ 含 $\mathbb{R}^{n}$ 的每个开子集。与上段完全同样的论证（可数并、取补都保持"$A\times\cdot$"落在 $\mathcal{B}_{m+n}$ 里）说明 $\mathcal{F}$ 是 $\sigma$-代数。故 $\mathcal{B}_{n}\subset\mathcal{F}$。即：若 $A\in\mathcal{B}_{m}$、$B\in\mathcal{B}_{n}$，则 $A\times B\in\mathcal{B}_{m+n}$。
:::

::: {.bi}
**Step 4 (closing).** Step 3 shows that all measurable rectangles ($A\in\mathcal{B}_{m}$, $B\in\mathcal{B}_{n}$) lie in $\mathcal{B}_{m+n}$, so the smallest $\sigma$-algebra containing them, $\mathcal{B}_{m}\otimes\mathcal{B}_{n}$, is contained in $\mathcal{B}_{m+n}$. Combined with Step 1 this gives equality. $\blacksquare$
=== 
**第四步（收尾）。** 第三步说明所有可测矩形（$A\in\mathcal{B}_{m}$、$B\in\mathcal{B}_{n}$）都在 $\mathcal{B}_{m+n}$ 中，于是含它们的最小 $\sigma$-代数 $\mathcal{B}_{m}\otimes\mathcal{B}_{n}$ 含于 $\mathcal{B}_{m+n}$。结合第一步得相等。证毕。
:::

::: {.bi}
**Two remarks on the structure of the proof.** First, "fix one factor, then generate a $\sigma$-algebra in the other" is the standard pattern for proving identities of product $\sigma$-algebras: 5.39, the Monotone Class Theorem in [401 乘积 σ-代数与单调类定理](401-乘积-σ-代数与单调类定理.html), and the monotone-class argument in 5.41 all have exactly the same skeleton. Second, Steps 2 and 3 are not perfectly symmetric: Step 2 fixes an **open set** $G$, Step 3 fixes a **Borel set** $A$. The order cannot be reversed, because the information obtained in Step 1 suffices only for "open $\times$ open"; one must first promote one side to the $\sigma$-algebra and only then the other.
=== 
**关于证明结构的两点说明。** 其一，"先固定一个、再对另一个用 $\sigma$-代数生成"是证明乘积 $\sigma$-代数等式的标准套路：定理 5.39、[401 乘积 σ-代数与单调类定理](401-乘积-σ-代数与单调类定理.html) 中的单调类定理、以及 5.41 的单调类论证，骨架完全一样。其二，第二步与第三步的论证并非完全对称：第二步固定的是**开集** $G$，第三步固定的是 **Borel 集** $A$。顺序不能颠倒，因为第一步给出的信息只够处理"开 $\times$ 开"，必须先用它把一侧升到 $\sigma$-代数，再升另一侧。
:::

::: {.bi}
**Associativity.** 5.39 has a nice corollary. Let $m,n,p$ be positive integers; two applications of 5.39 give
$$\left(\mathcal{B}_{m}\otimes\mathcal{B}_{n}\right)\otimes\mathcal{B}_{p}=\mathcal{B}_{m+n}\otimes\mathcal{B}_{p}=\mathcal{B}_{m+n+p},$$
and two more applications give
$$\mathcal{B}_{m}\otimes\left(\mathcal{B}_{n}\otimes\mathcal{B}_{p}\right)=\mathcal{B}_{m}\otimes\mathcal{B}_{n+p}=\mathcal{B}_{m+n+p}.$$
Hence
$$\left(\mathcal{B}_{m}\otimes\mathcal{B}_{n}\right)\otimes\mathcal{B}_{p}=\mathcal{B}_{m}\otimes\left(\mathcal{B}_{n}\otimes\mathcal{B}_{p}\right),$$
i.e. parentheses may be omitted when taking products of more than two Borel $\sigma$-algebras. More generally, we could have defined $\mathcal{B}_{m}\otimes\mathcal{B}_{n}\otimes\mathcal{B}_{p}$ directly as the smallest $\sigma$-algebra on $\mathbb{R}^{m+n+p}$ containing
$$\left\{A\times B\times C:A\in\mathcal{B}_{m},\,B\in\mathcal{B}_{n},\,C\in\mathcal{B}_{p}\right\}$$
and obtained the same $\sigma$-algebra (Exercise 5C.3). This associativity is the technical prerequisite for "$\lambda_{n}=\lambda_{n-1}\times\lambda_{1}$ and $\lambda_{n}=\lambda_{j}\times\lambda_{k}$ give the same measure".
=== 
**结合律。** 5.39 有一个漂亮的推论。设 $m,n,p$ 为正整数，两次使用 5.39 得上式（乘积的结合式），再两次使用 5.39 得另一侧，于是两侧相等，即取三个以上 Borel $\sigma$-代数的乘积时可以省掉括号。更一般地，可以直接把 $\mathcal{B}_{m}\otimes\mathcal{B}_{n}\otimes\mathcal{B}_{p}$ 定义为 $\mathbb{R}^{m+n+p}$ 上含所有 $A\times B\times C$（$A\in\mathcal{B}_{m}$、$B\in\mathcal{B}_{n}$、$C\in\mathcal{B}_{p}$）的最小 $\sigma$-代数，得到的仍是同一个 $\sigma$-代数（习题 5C.3）。这条结合律是后面"$\lambda_{n}=\lambda_{n-1}\times\lambda_{1}$ 与 $\lambda_{n}=\lambda_{j}\times\lambda_{k}$ 给出同一个测度"的技术前提。
:::

:::


## 5C-6 $\mathbb{R}^{n}$ 上的 Lebesgue 测度（定义 5.40）/ Lebesgue measure on $\mathbb{R}^{n}$


::: {.callout .definition head="定义 5.40（Lebesgue 测度；$\lambda_{n}$ / Lebesgue measure; $\lambda_{n}$）"}
::: {.bi}
Lebesgue measure on $\mathbb{R}^{n}$ is denoted by $\lambda_{n}$ and is defined inductively by
$$\lambda_{n}=\lambda_{n-1}\times\lambda_{1},$$
where $\lambda_{1}$ is Lebesgue measure on $(\mathbb{R},\mathcal{B}_{1})$.
=== 
$\mathbb{R}^{n}$ 上的 **Lebesgue 测度**记作 $\lambda_{n}$，按上式归纳地定义，其中 $\lambda_{1}$ 是 $(\mathbb{R},\mathcal{B}_{1})$ 上的 Lebesgue 测度。
:::

::: {.bi}
Because $\mathcal{B}_{n}=\mathcal{B}_{n-1}\otimes\mathcal{B}_{1}$ (by 5.39), the measure $\lambda_{n}$ is defined on the Borel subsets of $\mathbb{R}^{n}$ (the product measure 5.25 requires the two measure spaces to be $\sigma$-finite, and $\lambda_{k}$ is $\sigma$-finite on each $\mathcal{B}_{k}$: $\mathbb{R}^{k}=\bigcup_{m}(-m,m)^{k}$ with each cube of finite measure).
=== 
由 5.39 有 $\mathcal{B}_{n}=\mathcal{B}_{n-1}\otimes\mathcal{B}_{1}$，所以 $\lambda_{n}$ 确实定义在 $\mathbb{R}^{n}$ 的 Borel 子集上（乘积测度 5.25 要求两个测度空间 $\sigma$-有限，而 $\lambda_{k}$ 在每个 $\mathcal{B}_{k}$ 上 $\sigma$-有限：$\mathbb{R}^{k}=\bigcup_{m}(-m,m)^{k}$ 且每个立方体测度有限）。
:::

::: {.bi}
Thinking of a typical point in $\mathbb{R}^{n}$ as $(x,y)$, where $x\in\mathbb{R}^{n-1}$ and $y\in\mathbb{R}$, we can use the definition of the product of two measures (5.25) to write
$$\lambda_{n}(E)=\int_{\mathbb{R}^{n-1}}\left(\int_{\mathbb{R}}\chi_{E}(x,y)\,d\lambda_{1}(y)\right)d\lambda_{n-1}(x)\qquad(E\in\mathcal{B}_{n}).$$
Of course, we could use Tonelli's Theorem (5.28) to interchange the order of integration in the equation above.
=== 
把 $\mathbb{R}^{n}$ 的典型点写成 $(x,y)$，其中 $x\in\mathbb{R}^{n-1}$、$y\in\mathbb{R}$，由乘积测度的定义（5.25）可写上式的累次积分。当然，也可以用 Tonelli 定理（5.28）交换上式的积分次序。
:::

::: {.bi}
Because Lebesgue measure is the most commonly used measure, mathematicians often dispense with explicitly displaying the measure and just use a variable name. In other words, if no measure is explicitly displayed in an integral and the context indicates no other measure, then you should assume that the measure involved is Lebesgue measure in the appropriate dimension. For example, the result of interchanging the order of integration in the equation above could be written as
$$\lambda_{n}(E)=\int_{\mathbb{R}}\int_{\mathbb{R}^{n-1}}\chi_{E}(x,y)\,dx\,dy\qquad(E\in\mathcal{B}_{n}),$$
where $dx$ means $d\lambda_{n-1}(x)$ and $dy$ means $d\lambda_{1}(y)$.
=== 
由于 Lebesgue 测度是最常用的测度，数学家常常不显式写出测度、只用变量名表示。也就是说：**若积分中没有显式写出测度，且上下文不指示别的测度，就应假定所用的是相应维数的 Lebesgue 测度。** 例如上面交换次序后的式子可写成上式，这里 $dx$ 指 $d\lambda_{n-1}(x)$、$dy$ 指 $d\lambda_{1}(y)$。本库在需要强调时会写全 $d\lambda_{n}$，在显然处沿用省略写法。
:::

::: {.bi}
In the equations above giving formulas for $\lambda_{n}(E)$, the integral over $\mathbb{R}^{n-1}$ could be rewritten as an iterated integral over $\mathbb{R}^{n-2}$ and $\mathbb{R}$, and that process could be repeated until reaching iterated integrals only over $\mathbb{R}$. Tonelli's Theorem could then be used repeatedly to swap the order of pairs of those iterated integrals, leading to iterated integrals in any order.
=== 
在上面的公式里，$\mathbb{R}^{n-1}$ 上的积分又可以改写成对 $\mathbb{R}^{n-2}$ 与 $\mathbb{R}$ 的累次积分，如此反复直到只剩对 $\mathbb{R}$ 的累次积分；再用 Tonelli 定理反复交换各对积分的次序，就得到**任意次序**的累次积分。
:::

::: {.bi}
Similar comments apply to integrating functions on $\mathbb{R}^{n}$ other than characteristic functions. For example, if $f:\mathbb{R}^{3}\to\mathbb{R}$ is a $\mathcal{B}_{3}$-measurable function such that either $f\ge0$ or $\int_{\mathbb{R}^{3}}|f|\,d\lambda_{3}<\infty$, then by either Tonelli's Theorem or Fubini's Theorem we have
$$\int_{\mathbb{R}^{3}}f\,d\lambda_{3}=\int_{\mathbb{R}}\int_{\mathbb{R}}\int_{\mathbb{R}}f(x_{1},x_{2},x_{3})\,dx_{j}\,dx_{k}\,dx_{m},$$
where $j,k,m$ is any permutation of $1,2,3$.
=== 
对特征函数以外的函数也同理：若 $f:\mathbb{R}^{3}\to\mathbb{R}$ 是 $\mathcal{B}_{3}$-可测且 $f\ge0$ 或 $\int_{\mathbb{R}^{3}}|f|\,d\lambda_{3}<\infty$，则由 Tonelli 或 Fubini 定理得上式，其中 $j,k,m$ 是 $1,2,3$ 的任一排列。
:::

::: {.bi}
Although we defined $\lambda_{n}$ to be $\lambda_{n-1}\times\lambda_{1}$, we could have defined $\lambda_{n}$ to be $\lambda_{j}\times\lambda_{k}$ for any positive integers $j,k$ with $j+k=n$. This potentially different definition would have led to the same $\sigma$-algebra $\mathcal{B}_{n}$ (by 5.39) and to the same measure $\lambda_{n}$ [because both potential definitions of $\lambda_{n}(E)$ can be written as identical iterations of $n$ integrals with respect to $\lambda_{1}$].
=== 
最后一点很重要：虽然我们把 $\lambda_{n}$ 定义为 $\lambda_{n-1}\times\lambda_{1}$，但也可以把它定义为 $\lambda_{j}\times\lambda_{k}$，其中 $j,k$ 是任意满足 $j+k=n$ 的正整数。这个"可能不同"的定义会给出同一个 $\sigma$-代数 $\mathcal{B}_{n}$（由 5.39）与同一个测度 $\lambda_{n}$——因为两种可能的 $\lambda_{n}(E)$ 定义都可以写成对 $\lambda_{1}$ 的 $n$ 重积分的同一种迭代（只是分组方式不同，而 Tonelli 保证分组不影响结果）。这条一致性是 5C-8 里"把 $\mathbb{R}^{n}$ 看成 $\mathbb{R}^{2}\times\mathbb{R}^{n-2}$"的合法性来源。
:::

:::


## 5C-7 伸缩律（5.41 与 5.42）/ The dilation law (5.41, 5.42)

::: {.bi}
The proof of the next result provides good experience in working with the Lebesgue measure $\lambda_{n}$. Recall that $tE=\{tx:x\in E\}$.
=== 
下一个结果的证明是练习 $\lambda_{n}$ 的好机会。回忆记号 $tE=\{tx:x\in E\}$。
:::



::: {.callout .theorem head="定理 5.41（伸缩的测度 / measure of a dilation）"}
::: {.bi}
Suppose $t>0$. If $E\in\mathcal{B}_{n}$, then $tE\in\mathcal{B}_{n}$ and
$$\lambda_{n}(tE)=t^{n}\lambda_{n}(E).$$
=== 
设 $t>0$。若 $E\in\mathcal{B}_{n}$，则 $tE\in\mathcal{B}_{n}$ 且上式成立，即 $n$ 维体积按 $t^{n}$ 缩放。
:::

:::



::: {.callout .proof head="证明（5.41）/ Proof"}
::: {.bi}
**Step 1 (Borel measurability).** Let
$$\mathcal{E}=\left\{E\in\mathcal{B}_{n}:tE\in\mathcal{B}_{n}\right\}.$$
Then $\mathcal{E}$ contains every open subset of $\mathbb{R}^{n}$ (because if $E$ is open in $\mathbb{R}^{n}$ then $tE$ is open in $\mathbb{R}^{n}$). Also, $\mathcal{E}$ is closed under complementation and countable unions because
$$t\left(\mathbb{R}^{n}\setminus E\right)=\mathbb{R}^{n}\setminus(tE)$$
and
$$t\left(\bigcup_{k=1}^{\infty}E_{k}\right)=\bigcup_{k=1}^{\infty}\left(tE_{k}\right).$$
Hence $\mathcal{E}$ is a $\sigma$-algebra on $\mathbb{R}^{n}$ containing the open subsets of $\mathbb{R}^{n}$. Thus $\mathcal{E}=\mathcal{B}_{n}$. In other words, $tE\in\mathcal{B}_{n}$ for all $E\in\mathcal{B}_{n}$.
=== 
**第一步（Borel 性）。** 令 $\mathcal{E}$ 如上式（原文用花体 $\mathcal{E}$ 记这个集族，与集合 $E$ 同名；这里改写为 $\mathcal{E}$ 以免混淆）。则 $\mathcal{E}$ 含 $\mathbb{R}^{n}$ 的每个开子集：$E$ 开时 $tE$ 也开（乘以 $t>0$ 是同胚）。$\mathcal{E}$ 对取补封闭，因为 $t(\mathbb{R}^{n}\setminus E)=\mathbb{R}^{n}\setminus(tE)$；$\mathcal{E}$ 对可数并封闭，因为伸缩与可数并可以交换。于是 $\mathcal{E}$ 是 $\mathbb{R}^{n}$ 上含全部开子集的 $\sigma$-代数，故 $\mathcal{E}=\mathcal{B}_{n}$。换言之，对一切 $E\in\mathcal{B}_{n}$ 有 $tE\in\mathcal{B}_{n}$。
:::

::: {.bi}
**Step 2 ($n=1$).** To prove $\lambda_{n}(tE)=t^{n}\lambda_{n}(E)$, first consider the case $n=1$. Lebesgue measure on $\mathbb{R}$ is a restriction of outer measure. The outer measure of a set is determined by the sum of the lengths of countable collections of intervals whose union contains the set. Multiplying the set by $t$ corresponds to multiplying each such interval by $t$, which multiplies the length of each such interval by $t$. In other words,
$$\lambda_{1}(tE)=t\,\lambda_{1}(E).$$
=== 
**第二步（$n=1$）。** $\mathbb{R}$ 上的 Lebesgue 测度是外测度的限制。外测度由"覆盖集合的可数族区间之长度和"的下确界决定；把集合乘以 $t$ 相当于把每个这样的区间乘以 $t$，从而把每个区间的长度乘以 $t$。故上式成立。
:::

::: {.bi}
**Step 3 (the $n$-dimensional case on rectangles).** Now assume $n>1$. We will use induction on $n$ and assume that the desired result holds for $n-1$. If $A\in\mathcal{B}_{n-1}$ and $B\in\mathcal{B}_{1}$, then
$$\begin{aligned}
\lambda_{n}\left(t(A\times B)\right)
&=\lambda_{n}\left((tA)\times(tB)\right)\\
&=\lambda_{n-1}(tA)\cdot\lambda_{1}(tB)\\
&=t^{n-1}\lambda_{n-1}(A)\cdot t\lambda_{1}(B)\\
&=t^{n}\lambda_{n}(A\times B), \tag{5.42}
\end{aligned}$$
giving the desired result for $A\times B$ (the second line uses the value of the product measure on a rectangle, $\lambda_{n}(A\times B)=\lambda_{n-1}(A)\lambda_{1}(B)$).
=== 
**第三步（矩形上的 $n$ 维情形）。** 设 $n>1$，对 $n$ 用归纳法，假定结论对 $n-1$ 成立。若 $A\in\mathcal{B}_{n-1}$、$B\in\mathcal{B}_{1}$，则上式（5.42）成立，即结论对可测矩形 $A\times B$ 成立（第二行用了乘积测度在矩形上的取值 $\lambda_{n}(A\times B)=\lambda_{n-1}(A)\lambda_{1}(B)$）。
<!-- 原文抽取有损，公式按上下文重建 -->
:::

::: {.bi}
**Step 4 (monotone-class upgrade to bounded Borel sets).** For $m\in\mathbb{Z}^{+}$, let $C_{m}$ be the open cube in $\mathbb{R}^{n}$ centered at the origin and with side length $m$. Let
$$\mathcal{E}_{m}=\left\{E\in\mathcal{B}_{n}:E\subset C_{m}\ \text{and}\ \lambda_{n}(tE)=t^{n}\lambda_{n}(E)\right\}.$$
From 5.42 and using 5.13(b), we see that finite unions of measurable rectangles contained in $C_{m}$ are in $\mathcal{E}_{m}$ (because such a union can be written as a finite union of **disjoint** measurable rectangles, and measure is additive over disjoint unions while dilation acts on each piece separately).
=== 
**第四步（单调类提升到有界 Borel 集）。** 对 $m\in\mathbb{Z}^{+}$，令 $C_{m}$ 是 $\mathbb{R}^{n}$ 中以原点为心、边长为 $m$ 的开立方体，并令 $\mathcal{E}_{m}$ 如上式。由 5.42 并利用 5.13(b)，含于 $C_{m}$ 的有限多个可测矩形之并都属于 $\mathcal{E}_{m}$（因为这样的并可以写成有限多个**不交**可测矩形之并，而测度对不交并 additive、伸缩对不交并逐块作用）。
:::

::: {.bi}
You should verify that $\mathcal{E}_{m}$ is closed under countable increasing unions (use 2.59) and countable decreasing intersections (use 2.60, whose finite measure condition holds because we are working inside $C_{m}$, $\lambda_{n}(C_{m})=m^{n}<\infty$). From 5.13 and the Monotone Class Theorem (5.17) we conclude that $\mathcal{E}_{m}$ is the $\sigma$-algebra on $C_{m}$ consisting of Borel subsets of $C_{m}$. Thus
$$\lambda_{n}(tE)=t^{n}\lambda_{n}(E)\qquad\forall E\in\mathcal{B}_{n},\ E\subset C_{m}.$$
=== 
容易验证 $\mathcal{E}_{m}$ 对**可数递增并**封闭（用 2.59：递增并的测度等于测度的极限，两侧同时取极限）与对**可数递减交**封闭（用 2.60，其"首项有限测度"条件成立，因为我们始终在 $C_{m}$ 内部工作，$\lambda_{n}(C_{m})=m^{n}<\infty$）。由 5.13 与单调类定理（5.17）可推出：$\mathcal{E}_{m}$ 就是 $C_{m}$ 上由"$C_{m}$ 的 Borel 子集"构成的 $\sigma$-代数。故上式对一切含于 $C_{m}$ 的 $E\in\mathcal{B}_{n}$ 成立。
:::

::: {.bi}
**Step 5 (removing boundedness).** Now suppose $E\in\mathcal{B}_{n}$ is arbitrary. Then $E\cap C_{m}$ increases to $E$, so 2.59 implies that
$$\lambda_{n}(tE)=\lim_{m\to\infty}\lambda_{n}\left(t\left(E\cap C_{m}\right)\right)=t^{n}\lim_{m\to\infty}\lambda_{n}\left(E\cap C_{m}\right)=t^{n}\lambda_{n}(E),$$
as desired. $\blacksquare$
=== 
**第五步（去掉有界性）。** 设 $E\in\mathcal{B}_{n}$ 任意。则 $E\cap C_{m}$ 递增地趋于 $E$，由 2.59 得上式，即 $\lambda_{n}(tE)=t^{n}\lambda_{n}(E)$，证毕。
:::

::: {.bi}
**What this theorem says.** In one sentence: **scale uniformly by $t$ and the $n$-dimensional volume is multiplied by $t^{n}$.** For $n=1$ it is "length times $t$", for $n=2$ "area times $t^{2}$", for $n=3$ "volume times $t^{3}$" — exactly the similarity rule of school geometry, except that here it holds for **arbitrary Borel sets**, not merely polygons and polyhedra. Note that 5.41 treats only **uniform** dilations (one factor for all directions); the Jacobian of a general linear map is outside this section. The original proves only this much because the derivation of the ball volume needs nothing more.
=== 
**这条定理在说什么。** 一句话：**均匀放大 $t$ 倍，$n$ 维体积乘 $t^{n}$**。$n=1$ 时是"区间长度乘 $t$"，$n=2$ 时是"面积乘 $t^{2}$"，$n=3$ 时是"体积乘 $t^{3}$"——这正是中学几何里的相似比法则，但此处对**任意 Borel 集**成立，而不只是对多边形、多面体成立。注意 5.41 只处理**均匀**伸缩（各方向同一因子），一般线性变换的 Jacobian 因子不在本节范围内；原文只证到这一步，因为单位球体积的推导只需要它。
:::

::: {.bi}
**The structure of the proof is worth remembering separately.** Four steps: first "$\sigma$-algebra generated by open sets" gives Borel measurability (pure topology, no measure); then the definition of outer measure handles $n=1$ (this step cannot be done with $\sigma$-algebra arguments and must return to the covering definition); then induction handles rectangles (5.42); finally the Monotone Class Theorem upgrades from rectangles to bounded Borel sets and 2.59 removes boundedness. **"rectangles $\to$ algebra $\to$ monotone class $\to$ $\sigma$-algebra $\to$ unbounded" is the standard pipeline of this chapter**, and both 5.39 and 5.41 walk it.
=== 
**证明结构值得单独记住。** 四步：先用"$\sigma$-代数 + 开集生成"得到 Borel 性（纯拓扑，无测度）；再用外测度定义处理 $n=1$（这一步无法用 $\sigma$-代数论证，必须回到覆盖定义）；再用归纳法处理矩形（5.42）；最后用单调类定理从矩形升到有界 Borel 集、用 2.59 去掉有界性。**"矩形 $\to$ 代数 $\to$ 单调类 $\to$ $\sigma$-代数 $\to$ 无界"是本卷的标准流水线**，5.39 与 5.41 都走这条路。
:::

:::


## 5C-8 单位球与它的体积（5.43、5.44）/ The unit ball and its volume


::: {.callout .definition head="定义 5.43（$\mathbb{R}^{n}$ 中的开单位球 / open unit ball in $\mathbb{R}^{n}$）"}
::: {.bi}
The open unit ball in $\mathbb{R}^{n}$ is denoted by $B_{n}$ and is defined by
$$B_{n}=\left\{(x_{1},\dots,x_{n})\in\mathbb{R}^{n}:x_{1}^{2}+\dots+x_{n}^{2}<1\right\}.$$
=== 
$\mathbb{R}^{n}$ 中的**开单位球**记作 $B_{n}$，由上式定义。
:::

::: {.bi}
The open unit ball $B_{n}$ is open in $\mathbb{R}^{n}$ (as you should verify) and thus is in the collection $\mathcal{B}_{n}$ of Borel sets.
=== 
$B_{n}$ 是 $\mathbb{R}^{n}$ 的开子集（应自行验证：对每点取 $\delta$ 小于 $1-\|x\|_{2}$ 即可），故属于 Borel 集族 $\mathcal{B}_{n}$。注意这里用的是欧氏范数 $\|\cdot\|_{2}$，与 5C-1 的最大范数不同：$B_{n}$ 是球，而 $B(x,\delta)$ 是立方体。原文有意混用两种记号，读时须分清上下文。
:::

:::



::: {.callout .theorem head="定理 5.44（$\mathbb{R}^{n}$ 中单位球的体积 / volume of the unit ball in $\mathbb{R}^{n}$）"}
::: {.bi}
$$\lambda_{n}(B_{n})=\begin{cases}\dfrac{\pi^{n/2}}{(n/2)!}, & n\ \text{even},\\[3mm] \dfrac{2^{(n+1)/2}\,\pi^{(n-1)/2}}{1\cdot3\cdot5\cdots n}, & n\ \text{odd}.\end{cases}$$
=== 
单位球的 $n$ 维测度按上式的两个分支给出：$n$ 为偶数时为 $\frac{\pi^{n/2}}{(n/2)!}$，$n$ 为奇数时为 $\frac{2^{(n+1)/2}\pi^{(n-1)/2}}{1\cdot3\cdot5\cdots n}$。
:::

:::



::: {.callout .proof head="证明（5.44）/ Proof"}
::: {.bi}
Because $\lambda_{1}(B_{1})=2$ and $\lambda_{2}(B_{2})=\pi$, the claimed formula is correct when $n=1$ and when $n=2$.
=== 
因为 $\lambda_{1}(B_{1})=2$、$\lambda_{2}(B_{2})=\pi$，所述公式在 $n=1$ 与 $n=2$ 时正确。
:::

::: {.bi}
Now assume that $n>2$. We will use induction on $n$, assuming that the claimed formula is true for smaller values of $n$. Think of $\mathbb{R}^{n}=\mathbb{R}^{2}\times\mathbb{R}^{n-2}$ and $\lambda_{n}=\lambda_{2}\times\lambda_{n-2}$. Then
$$\lambda_{n}(B_{n})=\int_{\mathbb{R}^{2}}\left(\int_{\mathbb{R}^{n-2}}\chi_{B_{n}}(x,y)\,dy\right)dx. \tag{5.45}$$
=== 
现设 $n>2$，对 $n$ 用归纳法，假定公式对更小的值成立。把 $\mathbb{R}^{n}$ 看成 $\mathbb{R}^{2}\times\mathbb{R}^{n-2}$，相应地 $\lambda_{n}=\lambda_{2}\times\lambda_{n-2}$，于是得到上式（5.45）的累次积分。
<!-- 原文抽取有损，公式按上下文重建 -->
:::

::: {.bi}
Temporarily fix $x=(x_{1},x_{2})\in\mathbb{R}^{2}$. If $x_{1}^{2}+x_{2}^{2}\ge1$, then $\chi_{B_{n}}(x,y)=0$ for all $y\in\mathbb{R}^{n-2}$. If $x_{1}^{2}+x_{2}^{2}<1$ and $y\in\mathbb{R}^{n-2}$, then $\chi_{B_{n}}(x,y)=1$ if and only if
$$y\in\left(1-x_{1}^{2}-x_{2}^{2}\right)^{1/2}B_{n-2},$$
because the condition $x_{1}^{2}+x_{2}^{2}+y_{1}^{2}+\dots+y_{n-2}^{2}<1$ is equivalent to $y_{1}^{2}+\dots+y_{n-2}^{2}<1-x_{1}^{2}-x_{2}^{2}$, i.e. $y$ lies in the $(n-2)$-dimensional ball of radius $\left(1-x_{1}^{2}-x_{2}^{2}\right)^{1/2}$.
=== 
暂时固定 $x=(x_{1},x_{2})\in\mathbb{R}^{2}$。若 $x_{1}^{2}+x_{2}^{2}\ge1$，则对一切 $y\in\mathbb{R}^{n-2}$ 有 $\chi_{B_{n}}(x,y)=0$。若 $x_{1}^{2}+x_{2}^{2}<1$ 且 $y\in\mathbb{R}^{n-2}$，则 $\chi_{B_{n}}(x,y)=1$ 当且仅当 $y$ 落在上式那个缩放的球里，因为条件 $x_{1}^{2}+x_{2}^{2}+y_{1}^{2}+\dots+y_{n-2}^{2}<1$ 等价于 $y_{1}^{2}+\dots+y_{n-2}^{2}<1-x_{1}^{2}-x_{2}^{2}$，即 $y$ 落在半径为 $\left(1-x_{1}^{2}-x_{2}^{2}\right)^{1/2}$ 的 $(n-2)$ 维球里。
:::

::: {.bi}
Thus the inner integral in 5.45 equals
$$\lambda_{n-2}\left(\left(1-x_{1}^{2}-x_{2}^{2}\right)^{1/2}B_{n-2}\right)\chi_{B_{2}}(x),$$
which by 5.41 equals
$$\left(1-x_{1}^{2}-x_{2}^{2}\right)^{(n-2)/2}\lambda_{n-2}(B_{n-2})\,\chi_{B_{2}}(x).$$
=== 
因此 5.45 的内层积分等于上面第一式；由 5.41（取 $t=\left(1-x_{1}^{2}-x_{2}^{2}\right)^{1/2}$）它等于上面第二式。
:::

::: {.bi}
Thus 5.45 becomes the equation
$$\lambda_{n}(B_{n})=\lambda_{n-2}(B_{n-2})\int_{B_{2}}\left(1-x_{1}^{2}-x_{2}^{2}\right)^{(n-2)/2}d\lambda_{2}(x_{1},x_{2}).$$
=== 
于是 5.45 变成上面的等式：外层积分只需在 $B_{2}$ 上做。
:::

::: {.bi}
To evaluate this integral, switch to the usual polar coordinates that you learned about in calculus ($d\lambda_{2}=r\,dr\,d\theta$), getting
$$\begin{aligned}
\lambda_{n}(B_{n})
&=\lambda_{n-2}(B_{n-2})\int_{-\pi}^{\pi}\int_{0}^{1}\left(1-r^{2}\right)^{(n-2)/2}r\,dr\,d\theta\\
&=\lambda_{n-2}(B_{n-2})\cdot 2\pi\cdot\frac{1}{n}\\
&=\frac{2\pi}{n}\,\lambda_{n-2}(B_{n-2}),
\end{aligned}$$
where the inner integral $\int_{0}^{1}(1-r^{2})^{(n-2)/2}r\,dr=\frac{1}{n}$ (put $u=r^{2}$, $du=2r\,dr$, giving $\frac12\int_{0}^{1}(1-u)^{(n-2)/2}du=\frac12\cdot\frac{2}{n}=\frac{1}{n}$).
=== 
为算这个积分，改用微积分课上学过的极坐标（$d\lambda_{2}=r\,dr\,d\theta$），得上式的三行计算，其中内层积分 $\int_{0}^{1}(1-r^{2})^{(n-2)/2}r\,dr=\frac{1}{n}$（令 $u=r^{2}$，$du=2r\,dr$，得 $\frac12\int_{0}^{1}(1-u)^{(n-2)/2}du=\frac12\cdot\frac{2}{n}=\frac{1}{n}$）。
:::

::: {.bi}
The last equation and the induction hypothesis give the desired result. $\blacksquare$
=== 
最后一个等式与归纳假设合起来给出所求结果。证毕。
:::

:::


::: {.bi}
**The recursion itself is worth remembering:**
$$\lambda_{n}(B_{n})=\frac{2\pi}{n}\,\lambda_{n-2}(B_{n-2}). \tag{5.44′}$$
It reduces the volume computation to "drop two dimensions and multiply by $2\pi/n$". It verifies the formula term by term: from $\lambda_{1}=2$ one gets $\lambda_{3}=\frac{2\pi}{3}\cdot2=\frac{4\pi}{3}$ and $\lambda_{5}=\frac{2\pi}{5}\cdot\frac{4\pi}{3}=\frac{8\pi^{2}}{15}$; from $\lambda_{2}=\pi$ one gets $\lambda_{4}=\frac{2\pi}{4}\cdot\pi=\frac{\pi^{2}}{2}$.
=== 
**递推式本身值得记住：** 上式（5.44′）把体积计算化归为"降两维 + 乘 $2\pi/n$"。用它可以逐项验证公式：由 $\lambda_{1}=2$ 得 $\lambda_{3}=\frac{2\pi}{3}\cdot2=\frac{4\pi}{3}$，$\lambda_{5}=\frac{2\pi}{5}\cdot\frac{4\pi}{3}=\frac{8\pi^{2}}{15}$；由 $\lambda_{2}=\pi$ 得 $\lambda_{4}=\frac{2\pi}{4}\cdot\pi=\frac{\pi^{2}}{2}$。
:::

::: {.bi}
The first five values given by the original, with two-decimal approximations:
=== 
原文给出的前五个值与两位小数近似如下：
:::


| $n$ | $\lambda_{n}(B_{n})$ | $\approx\lambda_{n}(B_{n})$ |
|---|---|---|
| 1 | $2$ | 2.00 |
| 2 | $\pi$ | 3.14 |
| 3 | $\frac{4\pi}{3}$ | 4.19 |
| 4 | $\frac{\pi^{2}}{2}$ | 4.93 |
| 5 | $\frac{8\pi^{2}}{15}$ | 5.26 |

::: {.bi}
From this table you might guess that $\lambda_{n}(B_{n})$ is an increasing function of $n$, especially because the smallest cube containing the ball $B_{n}$ has $n$-dimensional Lebesgue measure $2^{n}$ (which grows extremely fast). However, Exercise 5C.12 shows that $\lambda_{n}(B_{n})$ behaves much differently: $\lambda_{n}(B_{n})\to0$ as $n\to\infty$, with its maximum at $n=5$. This counter-intuitive phenomenon is the entrance to "high-dimensional geometry": the volume of the unit ball decreases monotonically to $0$ after $n=5$, whereas the unit cube always has volume $1$ — so a high-dimensional ball occupies only a tiny part of its circumscribed cube.
=== 
看着这张表，很容易猜 $\lambda_{n}(B_{n})$ 随 $n$ 递增——尤其因为包含 $B_{n}$ 的最小立方体的 $n$ 维测度是 $2^{n}$（增长极快）。但习题 5C.12 表明事实相反：$\lambda_{n}(B_{n})\to0$（$n\to\infty$），且在 $n=5$ 处取最大。这个反直觉的现象是"高维几何"的入口：$n$ 维单位球的体积在 $n=5$ 之后单调递减趋于 $0$，而单位立方体的体积始终为 $1$——所以高维球只占其外接立方体的极小部分。
:::


### Gamma 函数形式：$\lambda_{n}(B_{n})=\dfrac{\pi^{n/2}}{\Gamma(n/2+1)}$ / The Gamma-function form

::: {.bi}
The piecewise formula above is not uniform: even and odd dimensions need two different expressions. The Gamma function merges them (this is the content of Exercise 5C.13). Recall
$$\Gamma(z)=\int_{0}^{\infty}t^{z-1}e^{-t}\,dt\quad(z>0),\qquad \Gamma(z+1)=z\Gamma(z),\qquad \Gamma(1/2)=\sqrt{\pi},\qquad \Gamma(m+1)=m!\ (m\in\mathbb{N}).$$
=== 
上面的分段公式形式不统一，偶数维与奇数维要用两套表达式。用 Gamma 函数可以把两者合并（这正是习题 5C.13 的内容）。回忆上式的定义与三条性质：$\Gamma(z+1)=z\Gamma(z)$、$\Gamma(1/2)=\sqrt{\pi}$、$\Gamma(m+1)=m!$。
:::



::: {.callout .theorem head="定理 5.44 的统一形式 / the unified form of 5.44"}
::: {.bi}
For every positive integer $n$,
$$\lambda_{n}(B_{n})=\frac{\pi^{n/2}}{\Gamma\!\left(\dfrac{n}{2}+1\right)} .$$
=== 
对每个正整数 $n$，单位球体积由上式给出，即 $\lambda_{n}(B_{n})=\pi^{n/2}/\Gamma(n/2+1)$。
:::

::: {.bi}
**Derivation 1 (translating the piecewise formula into Gamma values).**
=== 
**推导一（把分段公式翻译成 Gamma 值）。**
:::

::: {.bi}
*Even dimensions.* Let $n=2m$. Then $n/2=m$ and $\Gamma(n/2+1)=\Gamma(m+1)=m!=(n/2)!$, so
$$\frac{\pi^{n/2}}{\Gamma(n/2+1)}=\frac{\pi^{m}}{m!}=\frac{\pi^{n/2}}{(n/2)!},$$
in agreement with the even branch of 5.44.
=== 
*偶数维。* 设 $n=2m$。则 $n/2=m$，$\Gamma(n/2+1)=\Gamma(m+1)=m!=(n/2)!$，故上式成立，与 5.44 的偶数分支一致。
:::

::: {.bi}
*Odd dimensions.* Let $n=2m+1$. Then $n/2+1=m+\frac32$. Iterating the recursion $\Gamma(z+1)=z\Gamma(z)$ downwards,
$$\Gamma\left(m+\frac32\right)=\left(m+\frac12\right)\left(m-\frac12\right)\cdots\frac12\,\Gamma\left(\frac12\right)
=\frac{(2m+1)(2m-1)\cdots 3\cdot1}{2^{m+1}}\sqrt{\pi},$$
the denominator being $2^{m+1}$ (there are $m+1$ factors $\frac12,\frac32,\dots$, multiplied out in numerator and denominator). Hence
$$\frac{\pi^{n/2}}{\Gamma(n/2+1)}=\frac{\pi^{m+1/2}\cdot 2^{m+1}}{\left(1\cdot3\cdot5\cdots(2m+1)\right)\sqrt{\pi}}
=\frac{2^{m+1}\pi^{m}}{1\cdot3\cdot5\cdots(2m+1)}
=\frac{2^{(n+1)/2}\pi^{(n-1)/2}}{1\cdot3\cdot5\cdots n},$$
in agreement with the odd branch of 5.44 (using $\pi^{m+1/2}=\pi^{m}\sqrt{\pi}$ and $2m+1=n$).
=== 
*奇数维。* 设 $n=2m+1$。此时 $n/2+1=m+\frac32$。由递推 $\Gamma(z+1)=z\Gamma(z)$ 反复下降，得到上面第一式，分母是 $2^{m+1}$（共 $m+1$ 个因子 $\frac{1}{2},\frac{3}{2},\dots$，分子分母各自相乘）。于是后两式成立，与 5.44 的奇数分支一致（用了 $\pi^{m+1/2}=\pi^{m}\sqrt{\pi}$ 与 $2m+1=n$）。
:::

::: {.bi}
**Derivation 2 (checking that the recursion holds automatically).** The prettier view: the Gamma form is "right" because it turns the recursion 5.44′ into a direct translation of the recursion of the Gamma function. Let $F(n)=\pi^{n/2}/\Gamma(n/2+1)$; then
$$\frac{2\pi}{n}F(n-2)=\frac{2\pi}{n}\cdot\frac{\pi^{(n-2)/2}}{\Gamma(n/2)}=\frac{2\pi^{n/2}}{n\,\Gamma(n/2)}=\frac{\pi^{n/2}}{\frac{n}{2}\Gamma(n/2)}=\frac{\pi^{n/2}}{\Gamma(n/2+1)}=F(n),$$
where the second step uses $\Gamma(n/2+1)=\frac{n}{2}\Gamma(n/2)$. So $F$ satisfies the same recursion as $\lambda_{n}(B_{n})$; together with the initial values $F(1)=\pi^{1/2}/\Gamma(3/2)=\sqrt{\pi}/(\frac12\sqrt{\pi})=2=\lambda_{1}(B_{1})$ and $F(2)=\pi/\Gamma(2)=\pi=\lambda_{2}(B_{2})$, induction gives $F(n)=\lambda_{n}(B_{n})$ for all $n$. **This is why the Gamma form exists: it is the elementary expression uniquely determined by that recursion and those initial values.**
=== 
**推导二（验证递推式自动成立）。** 更漂亮的看法是：Gamma 形式之所以"对"，是因为它把 5.44′ 的递推式变成了 Gamma 函数的递推式的直接翻译。设 $F(n)=\pi^{n/2}/\Gamma(n/2+1)$，则上式成立，第二步用了 $\Gamma(n/2+1)=\frac{n}{2}\Gamma(n/2)$。所以 $F$ 满足与 $\lambda_{n}(B_{n})$ 相同的递推式；再由初值 $F(1)=\pi^{1/2}/\Gamma(3/2)=\sqrt{\pi}/(\frac12\sqrt{\pi})=2=\lambda_{1}(B_{1})$ 与 $F(2)=\pi/\Gamma(2)=\pi=\lambda_{2}(B_{2})$，归纳即得 $F(n)=\lambda_{n}(B_{n})$ 对一切 $n$ 成立。**这就是 Gamma 形式存在的理由：它是唯一同时满足该递推式与初值的初等表达式。**
:::

::: {.bi}
**Derivation 3 (the Gauss integral, independent of the induction in 5.44).** Let $\omega_{n}$ be the $(n-1)$-dimensional area of the unit sphere $S^{n-1}$. By 5.41 and "differentiating the ball volume with respect to the radius gives the sphere area",
$$\omega_{n}=\left.\frac{d}{dr}\lambda_{n}(rB_{n})\right|_{r=1}=\left.\frac{d}{dr}\left(r^{n}\lambda_{n}(B_{n})\right)\right|_{r=1}=n\,\lambda_{n}(B_{n}).$$
=== 
**推导三（Gauss 积分法，独立于 5.44 的归纳证明）。** 设 $\omega_{n}$ 是单位球面 $S^{n-1}$ 的 $(n-1)$ 维面积。由 5.41 与"球体积对半径求导得球面积"，上式成立，即 $\omega_{n}=n\lambda_{n}(B_{n})$。
:::

::: {.bi}
Using the $n$-fold Gauss integral (the variables separate, which Tonelli permits):
$$\pi^{n/2}=\left(\int_{\mathbb{R}}e^{-x^{2}}dx\right)^{n}=\int_{\mathbb{R}^{n}}e^{-\|x\|_{2}^{2}}dx=\int_{0}^{\infty}e^{-r^{2}}\omega_{n}r^{n-1}\,dr=\omega_{n}\cdot\frac{1}{2}\Gamma\!\left(\frac{n}{2}\right),$$
the last step being the substitution $u=r^{2}$: $\int_{0}^{\infty}e^{-r^{2}}r^{n-1}dr=\frac12\int_0^\infty e^{-u}u^{n/2-1}du=\frac12\Gamma(n/2)$. Substituting $\omega_{n}=n\lambda_{n}(B_{n})$:
$$\pi^{n/2}=n\,\lambda_{n}(B_{n})\cdot\frac{1}{2}\Gamma\!\left(\frac{n}{2}\right)
\ \Longrightarrow\ 
\lambda_{n}(B_{n})=\frac{2\pi^{n/2}}{n\,\Gamma(n/2)}=\frac{\pi^{n/2}}{\Gamma(n/2+1)} .$$
=== 
用 $n$ 重 Gauss 积分（各变量分离，Tonelli 允许），得上式的等式链，最后一步是换元 $u=r^{2}$：$\int_{0}^{\infty}e^{-r^{2}}r^{n-1}dr=\frac12\int_0^\infty e^{-u}u^{n/2-1}du=\frac12\Gamma(n/2)$。代入 $\omega_{n}=n\lambda_{n}(B_{n})$，即得末式 $\lambda_{n}(B_{n})=\frac{2\pi^{n/2}}{n\,\Gamma(n/2)}=\frac{\pi^{n/2}}{\Gamma(n/2+1)}$。
:::

::: {.bi}
The value of this derivation: it ties "the ball volume" to "the normalizing constant of the Gauss integral", which is exactly where $\int_{\mathbb{R}^{n}}e^{-\|x\|^{2}/2}dx=(2\pi)^{n/2}$ comes from in probability theory (see [602 分布、密度与大数定律](602-分布、密度与大数定律.html)). Note that it uses "sphere area = derivative of volume with respect to the radius", which 5.41 guarantees; it also uses the legitimacy of the polar substitution $d\lambda_{n}=\omega_{n}r^{n-1}dr$ for general $n$, whose rigorous treatment requires a "Fubini decomposition in spherical coordinates" and belongs to [703 立体角与半球测度](703-立体角与半球测度.html).
=== 
这条推导的价值在于：它把"球体积"与"Gauss 积分的归一化常数"绑在一起，而这正是概率论里 $\int_{\mathbb{R}^{n}}e^{-\|x\|^{2}/2}dx=(2\pi)^{n/2}$ 的来源（见 [602 分布、密度与大数定律](602-分布、密度与大数定律.html)）。注意它用到"球面积 = 体积对半径的导数"，这一步由 5.41 保证；同时也用到极坐标换元 $d\lambda_{n}=\omega_{n}r^{n-1}dr$ 在一般 $n$ 下的合法性，严格化要走一层"球坐标下的 Fubini 分解"，属于 [703 立体角与半球测度](703-立体角与半球测度.html) 的内容。
:::

:::


## 5C-9 用 Fubini 定理证明混合偏导相等（5.46–5.48）/ Equality of mixed partials via Fubini


::: {.callout .definition head="定义 5.46（偏导数；$D_{1}f$ 与 $D_{2}f$ / partial derivatives; $D_{1}f$ and $D_{2}f$）"}
::: {.bi}
Suppose $G$ is an open subset of $\mathbb{R}^{2}$ and $f:G\to\mathbb{R}$ is a function. For $(x,y)\in G$, the partial derivatives $(D_{1}f)(x,y)$ and $(D_{2}f)(x,y)$ are defined by
$$(D_{1}f)(x,y)=\lim_{t\to0}\frac{f(x+t,y)-f(x,y)}{t}$$
and
$$(D_{2}f)(x,y)=\lim_{t\to0}\frac{f(x,y+t)-f(x,y)}{t}$$
if these limits exist.
=== 
设 $G$ 是 $\mathbb{R}^{2}$ 的开子集，$f:G\to\mathbb{R}$ 是函数。对 $(x,y)\in G$，**偏导数** $(D_{1}f)(x,y)$ 与 $(D_{2}f)(x,y)$ 由上面两式的极限定义，若上述极限存在。
:::

::: {.bi}
Using the notation for the cross section of a function (see 5.7: $[f]_{a}(y)=f(a,y)$, $[f]^{b}(x)=f(x,b)$), we could write the definitions of $D_{1}$ and $D_{2}$ in the following form:
$$(D_{1}f)(x,y)=\left([f]^{y}\right)'(x),\qquad (D_{2}f)(x,y)=\left([f]_{x}\right)'(y).$$
This writing interprets "partial derivative" as "the one-variable derivative after freezing the other variable", which is convenient in proofs: when applying the one-variable Fundamental Theorem of Calculus to $D_{2}f$, only $x$ has to be treated as a parameter.
=== 
用函数的截口记号（见 5.7：$[f]_{a}(y)=f(a,y)$、$[f]^{b}(x)=f(x,b)$），$D_{1}$ 与 $D_{2}$ 可以写成上式。这个写法把"偏导数"解释为"固定另一个变量后的一元导数"，在证明里很方便：对 $D_{2}f$ 用一元微积分基本定理时，只需把 $x$ 当作参数。
:::

:::



::: {.callout .example head="例 5.47（$x^{y}$ 的偏导数 / partial derivatives of $x^{y}$）"}
::: {.bi}
Let $G=\{(x,y)\in\mathbb{R}^{2}:x>0\}$ and define $f:G\to\mathbb{R}$ by $f(x,y)=x^{y}$. Then
$$(D_{1}f)(x,y)=y\,x^{y-1},\qquad (D_{2}f)(x,y)=x^{y}\ln x,$$
as you should verify. Taking partial derivatives of those partial derivatives, we have
$$\left(D_{2}(D_{1}f)\right)(x,y)=x^{y-1}+y\,x^{y-1}\ln x,$$
$$\left(D_{1}(D_{2}f)\right)(x,y)=x^{y-1}+y\,x^{y-1}\ln x,$$
as you should also verify. The last two equations show that $D_{1}(D_{2}f)=D_{2}(D_{1}f)$ as functions on $G$.
=== 
设 $G=\{(x,y)\in\mathbb{R}^{2}:x>0\}$，定义 $f:G\to\mathbb{R}$ 为 $f(x,y)=x^{y}$。则两个一阶偏导如上式。再对这些偏导数求偏导，得到上面两式。最后两式表明 $D_{1}(D_{2}f)=D_{2}(D_{1}f)$ 作为 $G$ 上的函数相等。
:::

::: {.bi}
**Verification.** For $D_{1}f$: treat $y$ as a constant and differentiate in $x$, giving $y x^{y-1}$. For $D_{2}f$: treat $x$ as a constant, write $x^{y}=e^{y\ln x}$ and differentiate in $y$, giving $e^{y\ln x}\ln x=x^{y}\ln x$. Second order: $D_{2}(D_{1}f)=D_{2}(y x^{y-1})=x^{y-1}+y\cdot x^{y-1}\ln x$ (product rule in $y$, with $\partial_{y}x^{y-1}=x^{y-1}\ln x$); $D_{1}(D_{2}f)=D_{1}(x^{y}\ln x)=y x^{y-1}\ln x+x^{y}\cdot\frac{1}{x}=y x^{y-1}\ln x+x^{y-1}$. The two agree.
=== 
**验证。** $D_{1}f$：把 $y$ 当常数，对 $x$ 求导得 $y x^{y-1}$。$D_{2}f$：把 $x$ 当常数，$x^{y}=e^{y\ln x}$ 对 $y$ 求导得 $e^{y\ln x}\ln x=x^{y}\ln x$。二阶：$D_{2}(D_{1}f)=D_{2}(y x^{y-1})=x^{y-1}+y\cdot x^{y-1}\ln x$（对 $y$ 用乘积法则，其中 $\partial_{y}x^{y-1}=x^{y-1}\ln x$）；$D_{1}(D_{2}f)=D_{1}(x^{y}\ln x)=y x^{y-1}\ln x+x^{y}\cdot\frac{1}{x}=y x^{y-1}\ln x+x^{y-1}$。两者相同。
:::

::: {.bi}
In the example above, the two mixed partial derivatives turn out to equal each other, even though the intermediate results look quite different. The next result shows that the behavior in the example above is typical rather than a coincidence.
=== 
上例中两个混合偏导相等，尽管中间结果看起来差别很大。下一个结果说明这种相等是**常态而非巧合**。
:::

::: {.bi}
Some proofs of the result below do not use Fubini's Theorem. However, Fubini's Theorem leads to the clean proof below.
=== 
下一个结果有些证明不用 Fubini 定理；但 Fubini 定理给出了下面这个干净的证明。
:::

::: {.bi}
Although the continuity hypotheses in the result below can be slightly weakened, they cannot be eliminated, as shown by Exercise 14 in this section.
=== 
尽管下个结果里的连续性假设可以略微减弱，但它不能被取消——本节习题 14 说明了这一点。
:::

::: {.bi}
The integrals that appear in the proof below make sense because continuous real-valued functions on $\mathbb{R}^{2}$ are measurable (for a continuous function the inverse image of each open set is open) and because continuous real-valued functions on closed bounded subsets of $\mathbb{R}^{2}$ are bounded.
=== 
下面证明中出现的积分有意义，是因为 $\mathbb{R}^{2}$ 上的连续实值函数可测（连续函数下每个开集的原像是开集），且 $\mathbb{R}^{2}$ 的闭有界子集上的连续实值函数有界。
:::

:::



::: {.callout .theorem head="定理 5.48（混合偏导相等 / equality of mixed partial derivatives）"}
::: {.bi}
Suppose $G$ is an open subset of $\mathbb{R}^{2}$ and $f:G\to\mathbb{R}$ is a function such that $D_{1}f$, $D_{2}f$, $D_{1}(D_{2}f)$, and $D_{2}(D_{1}f)$ all exist and are continuous functions on $G$. Then
$$D_{1}(D_{2}f)=D_{2}(D_{1}f)$$
on $G$.
=== 
设 $G$ 是 $\mathbb{R}^{2}$ 的开子集，$f:G\to\mathbb{R}$ 是函数，且 $D_{1}f$、$D_{2}f$、$D_{1}(D_{2}f)$、$D_{2}(D_{1}f)$ 都存在且在 $G$ 上连续。则上式在 $G$ 上成立。
:::

:::



::: {.callout .proof head="证明（5.48）/ Proof"}
::: {.bi}
Fix $(a,b)\in G$. For $\delta>0$, let $S_{\delta}=[a,a+\delta]\times[b,b+\delta]$. If $S_{\delta}\subset G$, then
$$\begin{aligned}
\int_{S_{\delta}}D_{1}(D_{2}f)\,d\lambda_{2}
&=\int_{b}^{b+\delta}\int_{a}^{a+\delta}\left(D_{1}(D_{2}f)\right)(x,y)\,dx\,dy\\
&=\int_{b}^{b+\delta}\left[\left(D_{2}f\right)(a+\delta,y)-\left(D_{2}f\right)(a,y)\right]dy\\
&=f(a+\delta,b+\delta)-f(a+\delta,b)-f(a,b+\delta)+f(a,b),
\end{aligned}$$
where the first equality comes from Fubini's Theorem (5.32) and the second and third equalities come from the Fundamental Theorem of Calculus (one variable at a time: first integrate in $x$, since $D_{1}(D_{2}f)$ is the derivative of $D_{2}f$ in $x$; then integrate in $y$, since $D_{2}f$ is the derivative of $f$ in $y$).
=== 
固定 $(a,b)\in G$。对 $\delta>0$ 令 $S_{\delta}=[a,a+\delta]\times[b,b+\delta]$。设 $S_{\delta}\subset G$，则上式成立，其中第一行来自 Fubini 定理（5.32），第二行与第三行来自微积分基本定理（一元情形：先对 $x$ 积分，$D_{1}(D_{2}f)$ 是 $D_{2}f$ 对 $x$ 的导数；再对 $y$ 积分，$D_{2}f$ 是 $f$ 对 $y$ 的导数）。
:::

::: {.bi}
A similar calculation of $\int_{S_{\delta}}D_{2}(D_{1}f)\,d\lambda_{2}$ yields the same result. Thus
$$\int_{S_{\delta}}\left[D_{1}(D_{2}f)-D_{2}(D_{1}f)\right]d\lambda_{2}=0$$
for all $\delta$ such that $S_{\delta}\subset G$.
=== 
对 $\int_{S_{\delta}}D_{2}(D_{1}f)\,d\lambda_{2}$ 作类似计算，得到**同一个结果**（两次单变量积分只是次序相反，端点的乘积展开完全一样）。于是上式对所有满足 $S_{\delta}\subset G$ 的 $\delta$ 成立，即差分的积分为零。
:::

::: {.bi}
If $\left(D_{1}(D_{2}f)\right)(a,b)>\left(D_{2}(D_{1}f)\right)(a,b)$, then by the continuity of $D_{1}(D_{2}f)$ and $D_{2}(D_{1}f)$, the integrand in the equation above is positive on $S_{\delta}$ for $\delta$ sufficiently small, which contradicts the integral above equaling $0$. Similarly, the inequality $\left(D_{1}(D_{2}f)\right)(a,b)<\left(D_{2}(D_{1}f)\right)(a,b)$ also contradicts the equation above for small $\delta$. Thus we conclude that
$$\left(D_{1}(D_{2}f)\right)(a,b)=\left(D_{2}(D_{1}f)\right)(a,b),$$
as desired. $\blacksquare$
=== 
现在反设 $\left(D_{1}(D_{2}f)\right)(a,b)>\left(D_{2}(D_{1}f)\right)(a,b)$。由 $D_{1}(D_{2}f)$ 与 $D_{2}(D_{1}f)$ 的**连续性**，存在 $\delta$ 充分小使被积函数在 $S_{\delta}$ 上恒正，于是上述积分 $>0$，与它等于 $0$ 矛盾。同理，$\left(D_{1}(D_{2}f)\right)(a,b)<\left(D_{2}(D_{1}f)\right)(a,b)$ 也对小的 $\delta$ 与积分等于 $0$ 矛盾。故两式相等，证毕。
:::

::: {.bi}
**Three points about the proof.**
=== 
**证明的三个要点。**
:::

::: {.bi}
**First, why a square $S_{\delta}$ and not a general region.** Because to reduce the integral to the one-variable Fundamental Theorem of Calculus, both directions must have "straight edges with fixed endpoints". $S_{\delta}$ makes both one-dimensional integrations produce the same endpoint expression $f(a+\delta,b+\delta)-f(a+\delta,b)-f(a,b+\delta)+f(a,b)$ — the classical shape of a "second-order mixed difference".
=== 
**其一，为什么用正方形 $S_{\delta}$ 而不是一般区域。** 因为积分要化成一元微积分基本定理，必须让两个方向的边界都是"端点固定的直边"。$S_{\delta}$ 恰好让两次一维积分都给出同一个端点表达式 $f(a+\delta,b+\delta)-f(a+\delta,b)-f(a,b+\delta)+f(a,b)$——这是"二阶混合差分"的经典形态。
:::

::: {.bi}
**Second, why Fubini's Theorem applies here.** The integrand $D_{1}(D_{2}f)$ is continuous on $S_{\delta}$ (hypothesis) and $S_{\delta}$ is closed and bounded (compact), so a continuous function is bounded there; hence $\int_{S_{\delta}}|D_{1}(D_{2}f)|\,d\lambda_{2}<\infty$, satisfying the absolute integrability hypothesis of Fubini (5.32). Without continuity, absolute integrability may fail and the interchange need not be legitimate — which is exactly the root of the counterexample in the next paragraph.
=== 
**其二，Fubini 定理在这里为什么可用。** 被积函数 $D_{1}(D_{2}f)$ 在 $S_{\delta}$ 上连续（假设），而 $S_{\delta}$ 是闭有界（紧）集，故连续函数在其上有界；于是 $\int_{S_{\delta}}|D_{1}(D_{2}f)|\,d\lambda_{2}<\infty$，满足 Fubini 的绝对可积条件（5.32）。若没有连续性，绝对可积性可能失败，换序就未必合法——这正是下一段反例的根源。
:::

::: {.bi}
**Third, the continuity hypothesis cannot be dropped.** Exercise 5C.14 gives the counterexample
$$f(x,y)=\begin{cases}\dfrac{xy\left(x^{2}-y^{2}\right)}{x^{2}+y^{2}}, & (x,y)\ne(0,0),\\[3mm] 0, & (x,y)=(0,0).\end{cases}$$
One verifies that $D_{1}(D_{2}f)$ and $D_{2}(D_{1}f)$ exist everywhere on $\mathbb{R}^{2}$, yet at the origin
$$\left(D_{1}(D_{2}f)\right)(0,0)=1\ne-1=\left(D_{2}(D_{1}f)\right)(0,0).$$
=== 
**其三，连续性假设不可省。** 习题 5C.14 给出反例，即上式那个分段函数。可以验证 $D_{1}(D_{2}f)$ 与 $D_{2}(D_{1}f)$ 在 $\mathbb{R}^{2}$ 上处处存在，但在原点处两者分别等于 $1$ 与 $-1$，并不相等。
:::

::: {.bi}
Checking: first compute $D_{2}f(t,0)$. Since $f(t,0)=0$, we get $(D_{2}f)(t,0)=\lim_{s\to0}\frac{f(t,s)-f(t,0)}{s}=\lim_{s\to0}\frac{t\left(t^{2}-s^{2}\right)}{t^{2}+s^{2}}=t$, hence
$$\left(D_{1}(D_{2}f)\right)(0,0)=\lim_{t\to0}\frac{(D_{2}f)(t,0)-(D_{2}f)(0,0)}{t}=\lim_{t\to0}\frac{t-0}{t}=1 .$$
Symmetrically, $D_{1}f(0,y)=\lim_{t\to0}\frac{f(t,y)}{t}=\lim_{t\to0}\frac{y\left(t^{2}-y^{2}\right)}{t^{2}+y^{2}}=-y$, so
$$\left(D_{2}(D_{1}f)\right)(0,0)=\lim_{s\to0}\frac{(D_{1}f)(0,s)-(D_{1}f)(0,0)}{s}=\lim_{s\to0}\frac{-s}{s}=-1 .$$
=== 
验算：先算 $D_{2}f(t,0)$。由 $f(t,0)=0$ 得 $(D_{2}f)(t,0)=\lim_{s\to0}\frac{f(t,s)-f(t,0)}{s}=\lim_{s\to0}\frac{t\left(t^{2}-s^{2}\right)}{t^{2}+s^{2}}=t$，于是第一个混合偏导在原点处为 $1$。对称地，$D_{1}f(0,y)=\lim_{t\to0}\frac{f(t,y)}{t}=\lim_{t\to0}\frac{y\left(t^{2}-y^{2}\right)}{t^{2}+y^{2}}=-y$，故第二个混合偏导在原点处为 $-1$。
:::

::: {.bi}
The two are unequal. **But this does not contradict 5.48**: $D_{1}(D_{2}f)$ and $D_{2}(D_{1}f)$ are discontinuous at the origin (that is the whole trouble), while 5.48 requires all four partial derivatives to be continuous. So "mixed partials commute" is not an identity but a **theorem requiring regularity hypotheses** — and this holds in numerical practice too: the order error of two-pass separable filtering shows up exactly at discontinuities and jumps.
=== 
两者不等。**但这不与 5.48 矛盾**：$D_{1}(D_{2}f)$ 与 $D_{2}(D_{1}f)$ 在原点不连续（这是全部症结），而 5.48 要求四个偏导都连续。所以"混合偏导可交换"不是恒等式，而是一条**需要正则性假设的定理**——这一点在数值实现里同样成立：两趟可分离滤波的次序误差，正是在"不连续/跳变"处暴露。
:::

:::


## 5C-10 评注：这一节给了什么，没给什么 / What this section gives and does not give

::: {.bi}
**What it gives.** Three things: (i) the Borel structure of $\mathbb{R}^{n}$ and a rigorous definition of $\lambda_{n}$ (5.37, 5.40); (ii) two computable models — the dilation law (5.41) and the volume of the unit ball (5.44); (iii) a paradigm for "doing multivariable calculus with product measures" (5.48). Together these turn "$n$-dimensional volume", "sphere area" and "probability density" from intuitive words into defined objects.
=== 
**给了什么。** 三样东西：(i) $\mathbb{R}^{n}$ 的 Borel 结构与 $\lambda_{n}$ 的严格定义（5.37、5.40）；(ii) 两个可算的模型——伸缩律（5.41）与单位球体积（5.44）；(iii) 一条"用乘积测度做多元微积分"的范式（5.48）。这三样合起来，使"$n$ 维体积""球面积""概率密度"从直观词汇变成有定义的对象。
:::

::: {.bi}
**What it does not give.** The change-of-variables formula for a general linear map (or even a $C^{1}$ diffeomorphism), $\lambda_{n}(T(E))=|\det T|\,\lambda_{n}(E)$, is not in this section; only the uniform dilation $tI$ is proved (5.41), because the derivation of the ball volume needs nothing more. Translation invariance $\lambda_{n}(a+E)=\lambda_{n}(E)$ is not proved either (it is Exercise 5C.4). Only these two together would give the complete picture of "how volume changes under rigid motions and similarities"; without them, coordinate-change formulas in engineering remain formal manipulations.
=== 
**没给什么。** 一般线性变换（乃至 $C^{1}$ 微分同胚）的换元公式 $\lambda_{n}(T(E))=|\det T|\,\lambda_{n}(E)$ 不在本节；本节只证了均匀伸缩 $tI$ 的情形（5.41），因为球体积的推导只需要它。平移不变性 $\lambda_{n}(a+E)=\lambda_{n}(E)$ 也没有正式证（它是习题 5C.4）。这两条合起来才是完整的"体积在刚体运动与相似变换下如何变化"，缺了它们，工程上的坐标变换公式只能算"形式推导"。
:::

::: {.bi}
**One easily overlooked technical point: completeness.** All measures in this section are defined on $\mathcal{B}_{n}$, and $\mathcal{B}_{n}$ is not complete (there exist subsets of null sets that are not Borel). Exercise 5C.6 shows that even if $\lambda$ is extended to the family $\mathcal{L}$ of Lebesgue measurable sets, the product $(\mathbb{R}^{2},\mathcal{L}\otimes\mathcal{L},\lambda\times\lambda)$ is still **not** complete — there is $F\in\mathcal{L}\otimes\mathcal{L}$ with $(\lambda\times\lambda)(F)=0$ and $E\subset F$ satisfying $E\notin\mathcal{L}\otimes\mathcal{L}$. So when integrating on $\mathbb{R}^{n}$, the distinctions "Borel measurable" versus "Lebesgue measurable" and "complete" versus "not complete" are real and cannot be glossed over as "measurable". The convention of this vault: state theorems with $\mathcal{B}_{n}$ (as in this section), and discuss a.e. properties with the completed $\mathcal{L}^{n}$.
=== 
**一个容易忽略的技术点：完备性。** 本节所有测度都定义在 $\mathcal{B}_{n}$ 上，而 $\mathcal{B}_{n}$ 不是完备的（存在零测集的子集不是 Borel 集）。习题 5C.6 说明：即便把 $\lambda$ 扩张到 Lebesgue 可测集族 $\mathcal{L}$ 上，乘积 $(\mathbb{R}^{2},\mathcal{L}\otimes\mathcal{L},\lambda\times\lambda)$ 仍然**不**完备——存在 $F\in\mathcal{L}\otimes\mathcal{L}$ 使 $(\lambda\times\lambda)(F)=0$，却有 $E\subset F$ 满足 $E\notin\mathcal{L}\otimes\mathcal{L}$。所以在 $\mathbb{R}^{n}$ 上做积分时，"Borel 可测"与"Lebesgue 可测"、"完备"与"不完备"这些区别是真实存在的，不能一律简称"可测"。本库的惯例是：陈述定理时用 $\mathcal{B}_{n}$（如本节），讨论 a.e. 性质时用完备化后的 $\mathcal{L}^{n}$。
:::

::: {.bi}
**Interfaces with earlier chapters.** The inductive definition in 5.40 relies on the $\sigma$-algebra identity 5.39 and on the product-measure definition 5.25; the proof of 5.41 is the fourth application of the Monotone Class Theorem (5.17) (the first three are in [401 乘积 σ-代数与单调类定理](401-乘积-σ-代数与单调类定理.html) and [402 乘积测度](402-乘积测度.html)); the proof of 5.48 is one of the cleanest applications of Fubini's Theorem (5.32). If any of these three is shaky, this section reads badly.
=== 
**与前面章节的接口。** 5.40 的归纳定义依赖 5.39 的 $\sigma$-代数等式与 5.25 的乘积测度定义；5.41 的证明是单调类定理（5.17）的第四个应用（前三个在 [401 乘积 σ-代数与单调类定理](401-乘积-σ-代数与单调类定理.html) 与 [402 乘积测度](402-乘积测度.html)）；5.48 的证明是 Fubini 定理（5.32）最干净的应用之一。若这三处有任何一个不熟，本节会读得很吃力。
:::


## 图形学视角 / Why it matters for graphics


::: {.callout .tip head="体积测度 = 概率密度的分母；伸缩律 = 采样变换的 Jacobian / Volume measure = the denominator of a density; the dilation law = the Jacobian of a sampling transform"}
::: {.bi}
**1. $\lambda_{n}$ is the measure of the uniform distribution.** Sampling uniformly in a region $D\subset\mathbb{R}^{n}$ means the density is
$$p(x)=\frac{1}{\lambda_{n}(D)}\mathbf{1}_{D}(x),\qquad \int_{D}p\,d\lambda_{n}=1 .$$
So "sample uniformly in the unit ball" rigorously means "a density normalized by $\lambda_{n}(B_{n})$", and that constant is exactly the $\pi^{n/2}/\Gamma(n/2+1)$ computed in 5.44. When writing code, rejection sampling (scatter points in the cube, discard those outside the ball) does not need the constant; but as soon as sampling must be **weighted**, or importance sampling is used, the constant is needed — otherwise the PDF is not normalized and MIS weights are wrong. See [702 重要性采样与测度变换](702-重要性采样与测度变换.html).
=== 
**其一，$\lambda_{n}$ 就是"均匀分布"的测度。** 在区域 $D\subset\mathbb{R}^{n}$ 上均匀采样，概率密度如上式，且 $\int_{D}p\,d\lambda_{n}=1$。所以"在单位球内均匀采样"这句话的严格含义是"以 $\lambda_{n}(B_{n})$ 归一化的密度"，而这个常数正是 5.44 算出的 $\pi^{n/2}/\Gamma(n/2+1)$。实际写代码时用拒绝采样（在立方体里撒点、丢掉球外的）就不需要这个常数；一旦要**按权重**采样或做重要性采样，就必须知道它——否则 PDF 不归一，MIS 的权重会算错。见 [702 重要性采样与测度变换](702-重要性采样与测度变换.html)。
:::

::: {.bi}
**2. 5.41 is the Jacobian of "scaling the sampling domain".** $\lambda_{n}(tE)=t^{n}\lambda_{n}(E)$ says: enlarge the region by $t$ and the volume (hence the uniform density) scales by $t^{n}$. This lands in three places in rendering:
=== 
**其二，5.41 是"缩放采样域"的 Jacobian。** $\lambda_{n}(tE)=t^{n}\lambda_{n}(E)$ 说：把区域放大 $t$ 倍，体积（从而均匀密度）按 $t^{n}$ 缩放。这条式子在渲染里有三处直接落地：
:::

::: {.bi}
1. **Sphere/hemisphere measure.** In spherical coordinates $d\lambda_{n}=\omega_{n}r^{n-1}dr$, where $r^{n-1}$ is exactly the derivative in $r$ of the dilation factor of 5.41; the $\sin\theta$ of the solid-angle measure $d\omega=\sin\theta\,d\theta\,d\varphi$ is the angular part of that Jacobian. See [703 立体角与半球测度](703-立体角与半球测度.html).
=== 
1. **球面/半球测度。** 换到球坐标后 $d\lambda_{n}=\omega_{n}r^{n-1}dr$，其中 $r^{n-1}$ 正是 5.41 的伸缩因子对 $r$ 求导的结果；立体角测度 $d\omega=\sin\theta\,d\theta\,d\varphi$ 的 $\sin\theta$ 就是这层 Jacobian 的角度部分。见 [703 立体角与半球测度](703-立体角与半球测度.html)。
:::

::: {.bi}
2. **The scale of texture sampling.** The surface area covered by one pixel scales as $1/z^{2}$ with distance (perspective projection), which is why mip levels are chosen by $\log_{2}$: the area changes by $2^{2}=4$, matching $t^{2}$ for $n=2$.
=== 
2. **纹理采样的尺度。** 一个像素覆盖的曲面面积随距离按 $1/z^{2}$ 缩放（透视投影），这就是为什么 mip 层级按 $\log_{2}$ 选取：面积按 $2^{2}=4$ 倍变化，正对应 $n=2$ 时的 $t^{2}$。
:::

::: {.bi}
3. **Change of variables in importance sampling.** Mapping samples from $p$ to $q$ multiplies the density by $|\partial y/\partial x|$; under a uniform dilation this factor is $t^{n}$. Forget it and the classic "energy is not conserved" bug appears.
=== 
3. **重要性采样的换元。** 从 $p$ 采样再映射到 $q$ 时，密度要乘 $|\partial y/\partial x|$；在均匀缩放下这个因子就是 $t^{n}$。忘记它就会出现"能量不守恒"的经典 bug。
:::

::: {.bi}
**3. The Gamma form of the ball volume is the common source of many normalizing constants.** $\pi^{n/2}/\Gamma(n/2+1)$ gives $\pi$ for $n=2$ (the area of a disk) and $4\pi/3$ for $n=3$ (the volume of a ball), while the sphere area $\omega_{n}=n\lambda_{n}(B_{n})=2\pi^{n/2}/\Gamma(n/2)$ gives $4\pi$ for $n=3$ (the rigorous origin of "a $4\pi$ solid angle", and of the $1/\pi$ and $1/(4\pi)$ that appear everywhere in BRDF normalization). The same Gamma constant reappears in the Gauss integral (derivation 3 of 5C-8), which explains why GGX/Beckmann distributions, Gaussian blur kernels and $\chi^{2}$ distributions are all normalized with $\pi$ and $\Gamma$ — they are the same measure constant in different dimensions and different coordinates.
=== 
**其三，单位球体积的 Gamma 形式是很多归一化常数的公共来源。** $\pi^{n/2}/\Gamma(n/2+1)$ 在 $n=2$ 时给 $\pi$（圆面积），$n=3$ 时给 $4\pi/3$（球体积），而球面积 $\omega_{n}=n\lambda_{n}(B_{n})=2\pi^{n/2}/\Gamma(n/2)$ 在 $n=3$ 时给 $4\pi$（这正是"$4\pi$ 立体角"的严格出处，也是 BRDF 归一化里到处出现的 $1/\pi$、$1/(4\pi)$ 的来源）。同一个 Gamma 常数在 Gauss 积分里再次出现（5C-8 的推导三），这解释了为什么 GGX/Beckmann 分布、Gauss 模糊核、$\chi^{2}$ 分布都用 $\pi$ 与 $\Gamma$ 作归一化——它们是同一个测度常数在不同维数、不同坐标下的化身。
:::

::: {.bi}
**4. $\lambda_{n}(B_{n})\to0$ explains the pathology of high-dimensional sampling.** The unit ball occupies a tiny fraction of its circumscribed cube in high dimensions (about $0.25\%$ for $n=10$), so the acceptance rate of "rejection-sample inside the cube" decays exponentially with the dimension. This is not an implementation problem but a direct corollary of 5.44: $\lambda_{n}(B_{n})/\lambda_{n}([-1,1]^{n})=\lambda_{n}(B_{n})/2^{n}\to0$. Engineering must switch to a direct parameterization (spherical coordinates, Gaussian sampling, or area sampling) instead of relying on rejection.
=== 
**其四，$\lambda_{n}(B_{n})\to0$ 解释了高维采样的病态。** 单位球在高维只占外接立方体的极小比例（$n=10$ 时约 $0.25\%$），于是"在立方体里拒绝采样球内点"的接受率随维数指数衰减。这不是实现问题，而是 5.44 的直接推论：$\lambda_{n}(B_{n})/\lambda_{n}([-1,1]^{n})=\lambda_{n}(B_{n})/2^{n}\to0$。工程上必须换成直接参数化（球坐标、Gauss 采样、或面元采样），而不能依赖拒绝法。
:::

::: {.bi}
**5. 5.48 is the justification for "separable filtering in two passes".** A two-dimensional Gaussian blur splits into one horizontal and one vertical pass; mathematically this writes $\iint$ as an iterated integral and interchanges the order — that is Fubini. 5.48 says exactly that, under continuity and enough regularity, the order of the two passes does not matter ($D_{1}D_{2}f=D_{2}D_{1}f$). And the counterexample of Exercise 5C.14 reminds us: once continuity is lost (at depth discontinuities, or when filtering a signal containing $\delta$ functions), the interchange produces real error, visible as seams, ringing or directional bias. Practical remedies are clamping, bilateral weights, or switching to a non-separable kernel at edges.
=== 
**其五，5.48 是"分两趟做可分离滤波"的合法性依据。** 二维 Gauss 模糊可以拆成横向一趟、纵向一趟，数学上就是把 $\iint$ 写成累次积分并交换次序——即 Fubini。5.48 说的正是：在连续且足够正则的条件下，两趟的次序不影响结果（$D_{1}D_{2}f=D_{2}D_{1}f$）。而习题 5C.14 的反例提醒我们：一旦失去连续性（例如在深度不连续处、或对含 $\delta$ 函数的信号做滤波），换序会产生真实误差，表现为接缝、振铃或方向性偏置。实践中的对策是钳制（clamp）、双边权重（bilateral weight）或在边缘处改用不可分离核。
:::

:::


## 自测 / Self-check


::: {.callout .question head="自测 1 / Self-check 1"}
::: {.bi}
Verify $B(x,\delta)\times B(y,\delta)=B\left((x,y),\delta\right)$, and explain what role this identity plays in the proof of 5.36.
=== 
验证 $B(x,\delta)\times B(y,\delta)=B\left((x,y),\delta\right)$，并说明这个等式在 5.36 的证明里起什么作用。
> [!success]- 答案 / Answer
:::

::: {.bi}
By the definition of the max norm, $\|(u,v)-(x,y)\|_{\infty}=\max\{\|u-x\|_{\infty},\|v-y\|_{\infty}\}$. The left-hand condition is $\|u-x\|_{\infty}<\delta$ and $\|v-y\|_{\infty}<\delta$, equivalent to $\max\{\cdot,\cdot\}<\delta$, i.e. the right-hand condition.
=== 
由最大范数的定义，$\|(u,v)-(x,y)\|_{\infty}=\max\{\|u-x\|_{\infty},\|v-y\|_{\infty}\}$。左边条件为 $\|u-x\|_{\infty}<\delta$ 且 $\|v-y\|_{\infty}<\delta$，等价于 $\max\{\cdot,\cdot\}<\delta$，即右边条件。
:::

::: {.bi}
Its role: it makes "the product of two cubes a cube again", so that every point of $G_{1}\times G_{2}$ becomes the center of an open cube contained in $G_{1}\times G_{2}$, which gives openness directly. With Euclidean balls the analogous identity fails (the product of two balls is a "cylinder"-type region and needs a separate argument).
=== 
作用：它使"两个立方体之积仍是立方体"，从而 $G_{1}\times G_{2}$ 中任一点都成为某个含于 $G_{1}\times G_{2}$ 的开立方体的心，直接给出开性。若用欧氏球，同样的等式不成立（球之积是"圆柱"型区域，需另作论证）。
:::

:::



::: {.callout .question head="自测 2 / Self-check 2"}
::: {.bi}
Using 5.41 and 5.44′, compute $\lambda_{4}(B_{4})$ and $\lambda_{5}(B_{5})$, and check with the Gamma form.
=== 
用 5.41 与 5.44′ 计算 $\lambda_{4}(B_{4})$ 与 $\lambda_{5}(B_{5})$，并用 Gamma 形式验证。
> [!success]- 答案 / Answer
:::

::: {.bi}
The recursion is $\lambda_{n}(B_{n})=\frac{2\pi}{n}\lambda_{n-2}(B_{n-2})$ with initial values $\lambda_{2}=\pi$, $\lambda_{1}=2$. So $\lambda_{4}=\frac{2\pi}{4}\lambda_{2}=\frac{\pi}{2}\cdot\pi=\frac{\pi^{2}}{2}$ and $\lambda_{5}=\frac{2\pi}{5}\lambda_{3}=\frac{2\pi}{5}\cdot\frac{4\pi}{3}=\frac{8\pi^{2}}{15}$.
=== 
递推 $\lambda_{n}(B_{n})=\frac{2\pi}{n}\lambda_{n-2}(B_{n-2})$，初值 $\lambda_{2}=\pi$、$\lambda_{1}=2$。$\lambda_{4}=\frac{2\pi}{4}\lambda_{2}=\frac{\pi}{2}\cdot\pi=\frac{\pi^{2}}{2}$；$\lambda_{5}=\frac{2\pi}{5}\lambda_{3}=\frac{2\pi}{5}\cdot\frac{4\pi}{3}=\frac{8\pi^{2}}{15}$。
:::

::: {.bi}
Gamma form: $\lambda_{4}=\pi^{2}/\Gamma(3)=\pi^{2}/2$ ✓ ($\Gamma(3)=2!=2$); $\lambda_{5}=\pi^{5/2}/\Gamma(7/2)$ with $\Gamma(7/2)=\frac52\cdot\frac32\cdot\frac12\sqrt{\pi}=\frac{15}{8}\sqrt{\pi}$, so $\lambda_{5}=\pi^{5/2}\cdot\frac{8}{15\sqrt{\pi}}=\frac{8\pi^{2}}{15}$ ✓.
=== 
Gamma 形式：$\lambda_{4}=\pi^{2}/\Gamma(3)=\pi^{2}/2$ ✓（$\Gamma(3)=2!=2$）；$\lambda_{5}=\pi^{5/2}/\Gamma(7/2)$，而 $\Gamma(7/2)=\frac52\cdot\frac32\cdot\frac12\sqrt{\pi}=\frac{15}{8}\sqrt{\pi}$，故 $\lambda_{5}=\pi^{5/2}\cdot\frac{8}{15\sqrt{\pi}}=\frac{8\pi^{2}}{15}$ ✓。
:::

:::



::: {.callout .question head="自测 3 / Self-check 3"}
::: {.bi}
In the proof of 5.41, why must the case $n=1$ return to the definition of outer measure instead of using a $\sigma$-algebra argument?
=== 
5.41 的证明里，为什么 $n=1$ 的情形必须回到外测度的定义，而不能用 $\sigma$-代数论证？
> [!success]- 答案 / Answer
:::

::: {.bi}
Because a $\sigma$-algebra argument can only give "$tE$ is a Borel set" (closure at the level of sets), never a **measure value**. To compute $\lambda_{1}(tE)=t\lambda_{1}(E)$ one must know how $\lambda_{1}$ is determined: $\lambda_{1}$ is outer measure restricted, and outer measure is defined as the infimum of "sums of lengths of covering intervals". Multiplying the set by $t$ turns each covering interval into one $t$ times as long, and the infimum is multiplied by $t$ accordingly — a purely metric argument that the $\sigma$-algebra structure cannot help with. For $n>1$ one can use the $n=1$ case plus product measure plus induction, so only $n=1$ needs the definition.
=== 
因为 $\sigma$-代数论证只能给出"$tE$ 是 Borel 集"（集合层面的封闭性），给不出**测度值**。要算 $\lambda_{1}(tE)=t\lambda_{1}(E)$，必须知道 $\lambda_{1}$ 如何被决定：$\lambda_{1}$ 是外测度的限制，而外测度由"覆盖区间的长度和"的下确界定义。乘以 $t$ 把每个覆盖区间变成 $t$ 倍长，下确界也随之乘 $t$——这一步是纯度量论证，$\sigma$-代数结构帮不上忙。$n>1$ 时则可以用 $n=1$ 的结果 + 乘积测度 + 归纳，所以只有 $n=1$ 需要回到定义。
:::

:::



::: {.callout .question head="自测 4 / Self-check 4"}
::: {.bi}
Why does the proof of 5.44 split $\mathbb{R}^{n}$ as $\mathbb{R}^{2}\times\mathbb{R}^{n-2}$ rather than $\mathbb{R}^{1}\times\mathbb{R}^{n-1}$?
=== 
5.44 的证明为什么把 $\mathbb{R}^{n}$ 拆成 $\mathbb{R}^{2}\times\mathbb{R}^{n-2}$，而不是 $\mathbb{R}^{1}\times\mathbb{R}^{n-1}$？
> [!success]- 答案 / Answer
:::

::: {.bi}
Because dropping **two** dimensions is what keeps both the even and the odd branch. The recursion $\lambda_{n}=\frac{2\pi}{n}\lambda_{n-2}$ drops $2$ each time, so the base case must supply both $n=1$ and $n=2$; splitting as $\mathbb{R}^{1}\times\mathbb{R}^{n-1}$ gives a recursion dropping only one dimension, in which the powers of $\pi$ and of $2$ cannot be separated and the two parity branches cannot be unified.
=== 
因为要"降两维"才能同时保留奇偶两个分支。递推式 $\lambda_{n}=\frac{2\pi}{n}\lambda_{n-2}$ 每次降 $2$，所以基例必须同时提供 $n=1$ 与 $n=2$ 两个初值；若按 $\mathbb{R}^{1}\times\mathbb{R}^{n-1}$ 拆，会得到只降一维的递推，无法把 $\pi$ 的幂次与 $2$ 的幂次分开处理，奇偶两支也无法统一。
:::

::: {.bi}
Concretely: after splitting as $\mathbb{R}^{2}\times\mathbb{R}^{n-2}$ the inner integral produces the factor $\left(1-x_{1}^{2}-x_{2}^{2}\right)^{(n-2)/2}$, while the outer integral is exactly two-dimensional polar coordinates (with $2\pi$ and $r\,dr$ available); together they give the clean $2\pi/n$. Splitting one-dimensionally makes the outer integral one-dimensional and the treatment of $\left(1-x_{1}^{2}\right)^{(n-1)/2}$ yields Beta functions instead of a clean recursion.
=== 
更具体地说：拆成 $\mathbb{R}^{2}\times\mathbb{R}^{n-2}$ 后，内层积分产生因子 $\left(1-x_{1}^{2}-x_{2}^{2}\right)^{(n-2)/2}$，而外层正好是二维极坐标（有 $2\pi$ 与 $r\,dr$ 可用），两者配合给出干净的 $2\pi/n$。若拆成一维，外层是一维积分，处理 $\left(1-x_{1}^{2}\right)^{(n-1)/2}$ 会得到 Beta 函数而非干净的递推。
:::

:::



::: {.callout .question head="自测 5 / Self-check 5"}
::: {.bi}
In the proof of 5.48, how is the absolute integrability hypothesis of Fubini's Theorem satisfied? If "the four partials are continuous" is dropped, at which step does the proof fail?
=== 
5.48 的证明中，Fubini 定理的绝对可积条件是如何满足的？若去掉"四个偏导连续"，证明会在哪一步失效？
> [!success]- 答案 / Answer
:::

::: {.bi}
Satisfaction: $S_{\delta}=[a,a+\delta]\times[b,b+\delta]$ is closed and bounded (compact), and $D_{1}(D_{2}f)$, $D_{2}(D_{1}f)$ are continuous on $G\supset S_{\delta}$, hence bounded on $S_{\delta}$; so $\int_{S_{\delta}}|D_{1}(D_{2}f)|\,d\lambda_{2}<\infty$, and the hypothesis of 5.32 holds.
=== 
满足方式：$S_{\delta}=[a,a+\delta]\times[b,b+\delta]$ 是闭有界（紧）集，$D_{1}(D_{2}f)$ 与 $D_{2}(D_{1}f)$ 在 $G\supset S_{\delta}$ 上连续，故在 $S_{\delta}$ 上有界；于是 $\int_{S_{\delta}}|D_{1}(D_{2}f)|\,d\lambda_{2}<\infty$，满足 5.32 的假设。
:::

::: {.bi}
Failure point: the last step "the integrand is positive on $S_{\delta}$ $\Rightarrow$ the integral is $>0$". This needs $D_{1}(D_{2}f)-D_{2}(D_{1}f)$ to be continuous at $(a,b)$; otherwise it may be positive at $(a,b)$ while being negative on every small square (or oscillating violently between signs), leaving the integral at $0$ and no contradiction. The counterexample of Exercise 5C.14 is exactly this situation: both mixed partials are discontinuous at the origin, so "locally positive" fails and the identity genuinely fails.
=== 
失效点：最后一步"被积函数在 $S_{\delta}$ 上恒正 $\Rightarrow$ 积分 $>0$"。这需要 $D_{1}(D_{2}f)-D_{2}(D_{1}f)$ 在 $(a,b)$ 连续，否则它可能在 $(a,b)$ 取正值却在每个小正方形上取负值（或在正负之间剧烈振荡），使积分仍为 $0$ 而不矛盾。习题 5C.14 的反例正是这种情况：两个混合偏导在原点都不连续，于是"局部恒正"的论证失效，等式真的不成立。
:::

:::



::: {.callout .question head="自测 6 / Self-check 6"}
::: {.bi}
Explain why $\lambda_{n}(B_{n})$ attains its maximum at $n=5$, and use this to explain "a high-dimensional ball occupies a tiny part of the cube".
=== 
说明为什么 $\lambda_{n}(B_{n})$ 在 $n=5$ 处取最大值，并据此解释"高维球只占立方体的极小部分"。
> [!success]- 答案 / Answer
:::

::: {.bi}
By 5.44: $\lambda_{1}=2$, $\lambda_{2}\approx3.14$, $\lambda_{3}\approx4.19$, $\lambda_{4}\approx4.93$, $\lambda_{5}\approx5.26$, $\lambda_{6}=\pi^{3}/6\approx5.17$, after which it decreases monotonically (the factor $\frac{2\pi}{n}$ in the recursion falls below $1$ once $n>2\pi\approx6.28$, making the sequence eventually decreasing). Hence the maximum is at $n=5$.
=== 
由 5.44 计算：$\lambda_{1}=2$、$\lambda_{2}\approx3.14$、$\lambda_{3}\approx4.19$、$\lambda_{4}\approx4.93$、$\lambda_{5}\approx5.26$、$\lambda_{6}=\pi^{3}/6\approx5.17$，之后单调下降（递推式中的因子 $\frac{2\pi}{n}$ 在 $n>2\pi\approx6.28$ 后小于 $1$，使序列最终递减）。故最大值在 $n=5$。
:::

::: {.bi}
Fraction of the cube: $B_{n}\subset[-1,1]^{n}$, the latter having measure $2^{n}$, so the fraction is $\lambda_{n}(B_{n})/2^{n}$. At $n=5$ it is about $5.26/32\approx16\%$; at $n=10$, $\lambda_{10}=\pi^{5}/120\approx2.55$ and the fraction is $2.55/1024\approx0.25\%$; it tends to $0$ as $n\to\infty$. This is the quantitative reason why high-dimensional rejection sampling is so inefficient.
=== 
占立方体比例：$B_{n}\subset[-1,1]^{n}$，后者测度为 $2^{n}$，故比例为 $\lambda_{n}(B_{n})/2^{n}$。$n=5$ 时约 $5.26/32\approx16\%$；$n=10$ 时 $\lambda_{10}=\pi^{5}/120\approx2.55$，比例 $2.55/1024\approx0.25\%$；$n\to\infty$ 时趋于 $0$。这就是高维拒绝采样效率极低的定量原因。
:::

:::


## 关联 / See also

- [401 乘积 σ-代数与单调类定理](401-乘积-σ-代数与单调类定理.html) —— 5.39 的等式 $\mathcal{B}_{m}\otimes\mathcal{B}_{n}=\mathcal{B}_{m+n}$ 与 5.41 的单调类论证都在那套语言里；$\otimes$ 的定义与生成元技巧先读那里。
- [402 乘积测度](402-乘积测度.html) —— $\lambda_{n}=\lambda_{n-1}\times\lambda_{1}$ 的定义（5.40）直接引用乘积测度 5.25 与矩形上的取值公式。
- [403 Tonelli 与 Fubini](403-Tonelli-与-Fubini.html) —— 5.40 的换序、5.44 的累次积分、5.48 的证明都靠它们；Fubini 的绝对可积条件在 5.48 里被显式检验。
- [104 Lebesgue 测度](104-Lebesgue-测度.html) —— 一维 $\lambda_{1}$ 的构造是 $\lambda_{n}$ 归纳定义的基例；5.41 的 $n=1$ 情形要用外测度定义。
- [703 立体角与半球测度](703-立体角与半球测度.html) —— 球坐标下 $d\lambda_{n}=\omega_{n}r^{n-1}dr$、$d\omega=\sin\theta\,d\theta\,d\varphi$ 的严格版本；$\omega_{n}=n\lambda_{n}(B_{n})$ 在那里被真正使用。
- [602 分布、密度与大数定律](602-分布、密度与大数定律.html) —— 均匀密度 $1/\lambda_{n}(D)$ 与 Gauss 归一化 $(2\pi)^{n/2}$ 都是本节常数的直接应用。
