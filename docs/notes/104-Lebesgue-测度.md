---
id: 104
title: Lebesgue 测度
topics: [measure-theory, measure]
sources: ["Axler, Measure, Integration & Real Analysis, §2D Lebesgue Measure, p.47–61"]
lang: zh-en
status: 译完
chapter: Axler 2D
---



::: {.callout .abstract head="本篇讲什么 / What this note covers"}
::: {.bi}
[103 测度](103-测度.html) gave the definition of a measure without constructing a single
concrete one. This note completes the main theorem of Chapter 2: **outer measure
restricted to the Borel sets is a measure** (2.68), and that measure is called Lebesgue
measure (2.69). The route is a four-step approximation: first additivity when one set is
open (2.62), then when one set is closed (2.63), then push additivity up to "one set is
Borel" (2.66) by approximating a Borel set from below by closed sets (2.65), and finally
pass to the limit along a disjoint Borel sequence (2.68).
:::


Two by-products come for free: there exist sets of finite measure that are not Borel
(2.67), and outer measure is still a measure on the larger family $\mathcal{L}$ of
**Lebesgue measurable sets** (2.72), whose criterion is "differing from a Borel set by a
null set" (2.70), with seven equivalent characterizations (2.71).

The last section builds the **Cantor set** and the **Cantor–Lebesgue function**: the
former is closed, has measure $0$, contains no nontrivial interval, yet is uncountable
(2.74–2.80); the latter is continuous, increasing, maps the Cantor set onto $[0,1]$, and
yields the famous counterexample that a continuous function can map a null set to a
nonmeasurable set (2.81).

::: {.bi}

=== 
[103 测度](103-测度.html) 给了测度的定义却一个具体测度也没造出来。本篇完成第二章的主定理：**外测度限制在 Borel 集上是测度**（2.68），这个测度就叫 Lebesgue 测度（2.69）。路线是四步逼近：先证"一集是开集"时可加（2.62），再证"一集是闭集"时可加（2.63），用"闭集从下方逼近 Borel 集"（2.65）把可加性推到"一集是 Borel 集"（2.66），最后对不交 Borel 序列取极限（2.68）。
顺手得到两个副产品：存在非 Borel 的可测度有限集（2.67），以及外测度在更大的 **Lebesgue 可测集**族 $\mathcal{L}$ 上仍是测度（2.72），判据是"与 Borel 集差一个零测集"（2.70），并有七条等价刻画（2.71）。
最后一节造出 **Cantor 集**与 **Cantor–Lebesgue 函数**：前者是闭集、测度为 $0$、不含任何非平凡区间，却不可数（2.74–2.80）；后者连续、递增、把 Cantor 集映满 $[0,1]$，并给出"连续函数可以把零测集映成不可测集"的著名反例（2.81）。
:::

:::


## 0. 读前准备 / Prerequisites

::: {.bi}
The technical density of this section is the highest in Chapter 2. Five tools must be
firmly in hand before starting; miss one and you will run aground in the proof of 2.65:
=== 
这一节的技术密度是第二章最高的。开工前必须握稳五件工具，缺一件就会在 2.65 的证明里搁浅：
:::

::: {.bi}
- **Outer measure and its four properties** ([101 外测度](101-外测度.html)): Definition 2.2,
monotonicity 2.5, countable subadditivity 2.8. **Every** inequality in this note is
essentially an application of 2.8; the whole structure of the proof of 2.65 is "use 2.8
to spread the error over an $\varepsilon/2^k$ budget".
- **The construction showing non-additivity**, 2.18: there exist disjoint
$A,B\subset\mathbb{R}$ with $|A\cup B|\neq|A|+|B|$. It appears twice here — as
motivation (the domain must be shrunk) and as a tool (2.67 uses it to produce a non-Borel
set).
- **The Borel σ-algebra $\mathcal{B}$** ([102 σ-代数与可测函数](102-σ-代数与可测函数.html)): the smallest
σ-algebra on $\mathbb{R}$ containing every open set. Equivalently: the smallest family
containing every open set and closed under complements and countable unions. One sentence
is used repeatedly: "because the complement of an open set is closed, a σ-algebra
containing every closed set must contain every open set". That sentence is the hinge of
2.65 and 2.71.
- **The five properties of a measure** ([103 测度](103-测度.html)): 2.57 (monotonicity and
subtractivity), 2.58 (subadditivity), 2.59 (continuity for increasing unions), 2.60
(continuity for decreasing intersections), 2.61 (inclusion–exclusion). Here they are
applied only to genuine measures (Borel sets or Lebesgue measurable sets) and **never**
to outer measure — the easiest mistake in the whole note.
- **The standard test for a σ-algebra**: to prove that a family $\mathcal{L}$ is a
σ-algebra it usually suffices to prove three things — $\varnothing\in\mathcal{L}$ (or
that it contains some known set), closure under countable intersections (or unions), and
closure under complements. 2.65 and 2.71 are standard examples of this test. Note that
"closed under countable intersections + closed under complements" is enough, since
countable unions follow by De Morgan.
=== 
- **外测度与它的四条性质**（[101 外测度](101-外测度.html)）：定义 2.2、单调性 2.5、可数次可加性 2.8。本篇**每一次**不等式几乎都是 2.8 的应用；2.65 的整个证明结构就是"用 2.8 把误差按 $\varepsilon/2^k$ 摊掉"。
- **不可加性的构造** 2.18：存在不交 $A,B\subset\mathbb{R}$ 使 $|A\cup B|\neq|A|+|B|$。它在本篇出现两次——作为动机（说明定义域必须缩小）和作为工具（2.67 用它造出非 Borel 集）。
- **Borel $\sigma$-代数 $\mathcal{B}$**（[102 σ-代数与可测函数](102-σ-代数与可测函数.html)）：$\mathbb{R}$ 上包含一切开集的最小 $\sigma$-代数。等价说法：包含一切开集、对补与可数并封闭的最小族。本篇反复用同一句话："因为开集的补是闭集，所以含一切闭集的 $\sigma$-代数必含一切开集"。这句话是 2.65 与 2.71 的枢纽。
- **测度的五条性质**（[103 测度](103-测度.html)）：2.57（单调与可减）、2.58（次可加）、2.59（增并连续）、2.60（降交连续）、2.61（容斥）。本篇只把它们用在真正的测度上（Borel 集或 Lebesgue 可测集），**不能**用在外测度上——这是全篇最容易犯的错。
- **$\sigma$-代数的判定套路**：要证某族 $\mathcal{L}$ 是 $\sigma$-代数，通常只需证三件事——$\varnothing\in\mathcal{L}$（或含某个已知集）、对可数交（或可数并）封闭、对补封闭。2.65 与 2.71 都是这个套路的标准范例。注意"对可数交封闭 + 对补封闭"就够，因为可数并由 De Morgan 得到。
:::



::: {.callout .warning head="本篇最重要的一句话 / The most important sentence of this note"}
::: {.bi}
**Outer measure is not a measure, so 2.57(b) does not apply to it.** Concretely: there
exist $A\subset B\subset\mathbb{R}$ with $|A|<\infty$ but
=== 
**外测度不是测度，所以 2.57(b) 对它无效。** 具体地：存在 $A\subset B\subset\mathbb{R}$ 使 $|A|<\infty$ 但
$$
|B\setminus A|\neq|B|-|A|.
$$
对照 2.57(b) 的假设"$\mu$ 是测度、$\mu(A)<\infty$"，这里两条都不满足（$|\cdot|$ 不是测度）。凡是推导中出现 $|B|-|A|$，必须先确认 $A$ 是 Borel 集或 Lebesgue 可测集。原文在本节开头专门提醒：不要为了简化证明而把测度的性质套到外测度上，哪怕那些性质看起来天经地义。
:::

:::


## 2D-1 Borel 集上外测度的可加性 / Additivity of Outer Measure on Borel Sets

### 起点：为什么必须缩小定义域 / Starting point: why the domain must shrink

::: {.bi}
Recall that there exist disjoint sets $A,B\subset\mathbb{R}$ with
$|A\cup B|\neq|A|+|B|$ (see 2.18). So outer measure, despite the word "measure" in its
name, is not a measure on the σ-algebra of **all** subsets of $\mathbb{R}$.
=== 
回忆存在不交的 $A,B\subset\mathbb{R}$ 使 $|A\cup B|\neq|A|+|B|$（见 2.18）。所以外测度虽然名字里带"测度"，它在 $\mathbb{R}$ 的**一切**子集构成的 $\sigma$-代数上并不是测度。
:::

::: {.bi}
The main goal of this section is to prove that outer measure, restricted to the Borel
subsets of $\mathbb{R}$, is a measure. The key word is "restricted" — the same function
$|\cdot|$, with its domain shrunk from $\mathcal{P}(\mathbb{R})$ to $\mathcal{B}$, goes
from failing additivity to satisfying it. This is logically possible because the
counterexample sets $A,B$ produced by 2.18 are themselves not Borel (a fact that 2.67
will prove formally). **Shrinking the domain in exchange for additivity** is the central
trade of measure theory and deserves to be chewed over: one has not "found a better way
to measure", one has "admitted that some sets are not allowed to be measured".
=== 
本节的主要目标就是证明：外测度限制在 $\mathbb{R}$ 的 Borel 子集上时，是一个测度。这里的关键词是"限制"——同一个函数 $|\cdot|$，定义域从 $\mathcal{P}(\mathbb{R})$ 缩到 $\mathcal{B}$，可加性就从失败变成成立。这在逻辑上完全可能，因为 2.18 给出的反例集合 $A,B$ 本来就不是 Borel 集（这一点将由 2.67 正式证明）。**缩小定义域以换取可加性**是测度论最核心的一次交易，值得反复咀嚼：不是"找到了更好的测量方式"，而是"承认有些集合不允许被测量"。
:::

::: {.bi}
Throughout this section, beware of the temptation to simplify proofs by applying
properties of measures to outer measure, even when those properties look intuitively
obvious. For example, there are subsets $A\subset B\subset\mathbb{R}$ with
$|A|<\infty$ but $|B\setminus A|\neq|B|-|A|$ (compare 2.57(b)).
=== 
在本节全文中，要小心一种简化证明的诱惑：把测度的性质应用到外测度上，即使这些性质看起来在直觉上显然成立。例如，存在子集 $A\subset B\subset\mathbb{R}$ 使 $|A|<\infty$ 但 $|B\setminus A|\neq|B|-|A|$（与 2.57(b) 对照）。
:::


### 第一步：一集为开集时可加 / Step 1: additivity when one set is open

::: {.bi}
The next result is our first step toward the goal of proving that outer measure
restricted to the Borel sets is a measure.
=== 
下一个结果是朝"外测度限制在 Borel 集上是测度"这一目标迈出的第一步。
:::



::: {.callout .theorem head="2.62（其中一个集合是开集时外测度的可加性 / additivity of outer measure if one of the sets is open）"}
::: {.bi}
Suppose $A$ and $G$ are disjoint subsets of $\mathbb{R}$ and $G$ is open. Then
=== 
设 $A$ 与 $G$ 是 $\mathbb{R}$ 的不交子集，且 $G$ 是开集。则
$$
|A\cup G|=|A|+|G|.
$$
:::

:::



::: {.callout .proof head="证明 / Proof"}
::: {.bi}
We can assume that $|G|<\infty$, because otherwise both $|A\cup G|$ and $|A|+|G|$ equal
$\infty$.
:::


Subadditivity (see 2.8) implies that $|A\cup G|\le|A|+|G|$. Thus we need to prove the
inequality only in the other direction.

First consider the case where $G=(a,b)$ for some $a,b\in\mathbb{R}$ with $a<b$. We can
assume that $a,b\notin A$ (because changing a set by at most two points does not change
its outer measure). Let $I_1,I_2,\dots$ be a sequence of open intervals whose union
contains $A\cup G$. For each $n\in\mathbb{Z}^{+}$, let

::: {.bi}

=== 
我们可以假设 $|G|<\infty$，否则 $|A\cup G|$ 与 $|A|+|G|$ 都等于 $\infty$。
:::


次可加性（见 2.8）给出 $|A\cup G|\le|A|+|G|$。因此只需证明反方向的不等式。

先考虑 $G=(a,b)$（$a,b\in\mathbb{R}$，$a<b$）的情形。我们可以假设 $a,b\notin A$（因为把一个集合改变至多两个点不改变它的外测度）。设 $I_1,I_2,\dots$ 是一列开区间，其并包含 $A\cup G$。对每个 $n\in\mathbb{Z}^{+}$，令
$$
J_n=I_n\cap(-\infty,a),\qquad K_n=I_n\cap(a,b),\qquad L_n=I_n\cap(b,\infty).
$$
则
$$
\ell(I_n)=\ell(J_n)+\ell(K_n)+\ell(L_n).
$$
<!-- 原文抽取有损，公式按上下文重建 -->
现在 $J_1,L_1,J_2,L_2,\dots$ 是一列开区间，其并包含 $A$；而 $K_1,K_2,\dots$ 是一列开区间，其并包含 $G$。于是
$$
\begin{aligned}
\sum_{n=1}^{\infty}\ell(I_n)
&=\sum_{n=1}^{\infty}\big(\ell(J_n)+\ell(L_n)\big)+\sum_{n=1}^{\infty}\ell(K_n)\\
&\ge|A|+|G|.
\end{aligned}
$$
上式蕴涵 $|A\cup G|\ge|A|+|G|$，从而在这个特殊情形下证明了 $|A\cup G|=|A|+|G|$。

用对 $m$ 的归纳，现在可以断言：若 $m\in\mathbb{Z}^{+}$ 且 $G$ 是 $m$ 个两两不交的、都与 $A$ 不交的开区间之并，则 $|A\cup G|=|A|+|G|$。

最后设 $G$ 是 $\mathbb{R}$ 的任意开子集，且与 $A$ 不交。则 $G=\bigcup_{n=1}^{\infty}I_n$，其中 $I_1,I_2,\dots$ 是一列两两不交的开区间，每个都与 $A$ 不交。现在对每个 $m\in\mathbb{Z}^{+}$ 有
$$
|A\cup G|\ge\Big|A\cup\bigcup_{n=1}^{m}I_n\Big|=|A|+\sum_{n=1}^{m}\ell(I_n).
$$
<!-- 原文抽取有损，公式按上下文重建 -->
于是
$$
|A\cup G|\ge|A|+\sum_{n=1}^{\infty}\ell(I_n)\ge|A|+|G|,
$$
从而证明了 $|A\cup G|=|A|+|G|$。 $\blacksquare$
:::


::: {.bi}
This proof has a four-layer structure; take it apart layer by layer:
=== 
这个证明有四层结构，逐层拆开看：
:::

::: {.bi}
**Layer 0: splitting off $\infty$.** If $|G|=\infty$, then 2.5 and $G\subset A\cup G$
give $|A\cup G|=\infty$, while $|A|+|G|=\infty$, so the two sides agree. Hence only
$|G|<\infty$ has to be handled. This step leaves every later subtraction and addition in
the finite range.
=== 
**第 0 层：$\infty$ 的分流。** 若 $|G|=\infty$，由 2.5 与 $G\subset A\cup G$ 得 $|A\cup G|=\infty$，而 $|A|+|G|=\infty$，两边相等。所以只需处理 $|G|<\infty$。这一步让后面所有减法/加法都在有限范围里进行。
:::

::: {.bi}
**Layer 1: a single interval.** This is the heart of the proof. Given a cover
$I_1,I_2,\dots$ of $A\cup G$ with $G=(a,b)$, cut each $I_n$ at the two points $a,b$ into
three pieces $J_n,K_n,L_n$. Since $I_n$ is an open interval and $a<b$, the three pieces
are still open intervals (possibly empty) and their lengths add up exactly. The key
observation is:
=== 
**第 1 层：单个区间。** 这是证明的心脏。给定覆盖 $I_1,I_2,\dots$（覆盖 $A\cup G$，而 $G=(a,b)$），把每个 $I_n$ 按 $a,b$ 两个切点切成三段 $J_n,K_n,L_n$。因为 $I_n$ 是开区间、$a<b$，三段仍是开区间（可能为空），且长度严格相加。关键观察是：
:::

$$
\bigcup_n J_n\cup\bigcup_n L_n\supseteq A,\qquad \bigcup_n K_n\supseteq G=(a,b).
$$
::: {.bi}
The first inclusion uses the hypothesis $a,b\notin A$: $A$ contains neither $a$ nor $b$,
while every point of $(a,b)$ is covered by the $K_n$, so a point of $A$ can only fall in
the $(-\infty,a)$ or the $(b,\infty)$ part. The second inclusion is obvious. Thus one
family $I_n$ is split into two covers: one covering $A$, one covering $G$. Splitting the
sum of lengths into $\sum(\ell(J_n)+\ell(L_n))+\sum\ell(K_n)$, the first term is $\ge|A|$
and the second is $\ge|G|$, so $\sum\ell(I_n)\ge|A|+|G|$. Because this holds for
**every** cover, taking the infimum gives $|A\cup G|\ge|A|+|G|$.
=== 
第一个包含关系用了假设 $a,b\notin A$：$A$ 中不含 $a,b$，而 $(a,b)$ 中的点都被 $K_n$ 覆盖，所以 $A$ 中的点只能落在 $(-\infty,a)$ 或 $(b,\infty)$ 部分。第二个包含关系是明显的。于是同一组 $I_n$ 被拆成两个覆盖：一个盖 $A$，一个盖 $G$。把长度和拆成 $\sum(\ell(J_n)+\ell(L_n))+\sum\ell(K_n)$，前一项 $\ge|A|$、后一项 $\ge|G|$，得到 $\sum\ell(I_n)\ge|A|+|G|$。因为这对**每个**覆盖成立，取下确界得 $|A\cup G|\ge|A|+|G|$。
:::



::: {.callout .warning head="易错点：为什么可以假设 $a,b\notin A$ / Pitfall: why $a,b\notin A$ may be assumed"}
::: {.bi}
Because a singleton has outer measure $0$ (2.3), and changing a set at at most two points
does not change its outer measure: if $A'=A\setminus\{a,b\}$, then
$A=A'\cup(\text{at most two points})$, so 2.8 gives $|A|\le|A'|+0=|A'|$, while
$A'\subset A$ gives $|A'|\le|A|$, hence $|A|=|A'|$. Likewise $|A'\cup G|=|A\cup G|$
(because $A\cup G$ and $A'\cup G$ differ only at those two points). This trick — "changing
finitely many points does not change outer measure" — is used all over real analysis and
is worth remembering.
=== 
因为单点集外测度为 $0$（2.3），而改变一个集合至多两个点不改变外测度：若 $A'=A\setminus\{a,b\}$，则 $A=A'\cup(\text{至多两个点})$，由 2.8 得 $|A|\le|A'|+0=|A'|$，又 $A'\subset A$ 给 $|A'|\le|A|$，故 $|A|=|A'|$。同理 $|A'\cup G|=|A\cup G|$（因为 $A\cup G$ 与 $A'\cup G$ 也只差那两个点，而 $a,b\in G$ 的闭包之外……更简单地说：$A\cup G$ 与 $A'\cup G$ 的对称差含于 $\{a,b\}$，故外测度相同）。这个"改有限个点不影响外测度"的技巧在实分析里到处使用，值得记住。
:::

:::


::: {.bi}
**Layer 2: finitely many disjoint intervals.** Induct on $m$: $m=1$ is Layer 1; for
$m\to m+1$, split $G$ into $G'=$ the union of the first $m$ intervals and $G''=$ the
$(m+1)$-st interval, note that $A\cup G'$ and $G''$ are still disjoint, apply Layer 1 and
then the induction hypothesis to $A\cup G'$. The hypothesis "the intervals of $G$ are
pairwise disjoint and all disjoint from $A$" is needed here, since otherwise nothing
guarantees that $A\cup G'$ and $G''$ are disjoint.
=== 
**第 2 层：有限个不交区间。** 对 $m$ 归纳：$m=1$ 是第 1 层；$m\to m+1$ 时把 $G$ 拆成 $G'=$ 前 $m$ 个区间之并、$G''=$ 第 $m+1$ 个区间，注意 $A\cup G'$ 与 $G''$ 仍不交，用第 1 层再对 $A\cup G'$ 用归纳假设。这里"$G$ 的各区间两两不交且都与 $A$ 不交"是必需的，否则无法保证 $A\cup G'$ 与 $G''$ 不交。
:::

::: {.bi}
**Layer 3: an arbitrary open set.** Every open set $G\subset\mathbb{R}$ can be written
uniquely as a countable union of pairwise disjoint open intervals (the structure theorem
for open sets on $\mathbb{R}$: take all the component intervals of $G$). For each $m$,
$\bigcup_{n=1}^{m}I_n$ is then a finite union of disjoint intervals, and Layer 2 gives
$|A\cup\bigcup_{n\le m}I_n|=|A|+\sum_{n\le m}\ell(I_n)$. Monotonicity 2.5 (as
$\bigcup_{n\le m}I_n\subset G$, we have $A\cup\bigcup_{n\le m}I_n\subset A\cup G$) then
gives
=== 
**第 3 层：任意开集。** 任意开集 $G\subset\mathbb{R}$ 可唯一写成可数个两两不交开区间之并（这是 $\mathbb{R}$ 上开集的结构定理：取 $G$ 的全部构成区间）。此时对每个 $m$，$\bigcup_{n=1}^m I_n$ 是有限个不交区间之并，用第 2 层得 $|A\cup\bigcup_{n\le m}I_n|=|A|+\sum_{n\le m}\ell(I_n)$。再由单调性 2.5（$\bigcup_{n\le m}I_n\subset G$，故 $A\cup\bigcup_{n\le m}I_n\subset A\cup G$）得
:::

$$
|A\cup G|\ge|A|+\sum_{n=1}^{m}\ell(I_n),
$$
::: {.bi}
Letting $m\to\infty$ and using $|G|=\sum_n\ell(I_n)$ (the lengths of an open-set
decomposition add up to the outer measure, a result from 2A and an immediate corollary of
"the outer measure of an open set equals the sum of the lengths of its component
intervals") gives $|A\cup G|\ge|A|+|G|$.
=== 
让 $m\to\infty$ 并用 $|G|=\sum_n\ell(I_n)$（开集分解的长度和等于外测度；这是 2A 中的一个结果，也是"开集的外测度等于其构成区间长度之和"的直接推论）即得 $|A\cup G|\ge|A|+|G|$。
:::

::: {.bi}
Note the direction of the inequality in the last step: what we obtain is
$|A\cup G|\ge|A|+|G|$ for **every** $m$, hence also for the supremum over $m$. No
property of measures is used here; everything rests on the definition of outer measure.
=== 
注意最后一步的不等式方向：我们得到的是 $|A\cup G|\ge|A|+|G|$ 对**一切** $m$ 成立，所以对 $m$ 的上确界也成立。这里没有用到任何测度性质，纯靠外测度的定义。
:::


### 第二步：一集为闭集时可加 / Step 2: additivity when one set is closed

::: {.bi}
The next result shows that the outer measure of the union of two disjoint sets, at least
one of which is closed, is exactly the expected value.
=== 
下一个结果说明：两个不交集合的并的外测度，只要其中至少一个是闭集，就等于我们所期待的值。
:::



::: {.callout .theorem head="2.63（其中一个集合是闭集时外测度的可加性 / additivity of outer measure if one of the sets is closed）"}
::: {.bi}
Suppose $A$ and $F$ are disjoint subsets of $\mathbb{R}$ and $F$ is closed. Then
=== 
设 $A$ 与 $F$ 是 $\mathbb{R}$ 的不交子集，且 $F$ 是闭集。则
$$
|A\cup F|=|A|+|F|.
$$
:::

:::



::: {.callout .proof head="证明 / Proof"}
::: {.bi}
Let $I_1,I_2,\dots$ be a sequence of open intervals whose union contains $A\cup F$. Let
$G=\bigcup_{k=1}^{\infty}I_k$. Then $G$ is open and $A\cup F\subset G$. Hence
$A\subset G\setminus F$, which implies
=== 
设 $I_1,I_2,\dots$ 是一列开区间，其并包含 $A\cup F$。令 $G=\bigcup_{k=1}^{\infty}I_k$。于是 $G$ 是开集且 $A\cup F\subset G$。因此 $A\subset G\setminus F$，这蕴涵
$$
|A|\le|G\setminus F|.
\tag{2.64}
$$
因为 $G\setminus F=G\cap(\mathbb{R}\setminus F)$，我们知道 $G\setminus F$ 是开集。于是可以把 2.62 用在**不交并** $G=F\cup(G\setminus F)$ 上，得到
$$
|G|=|F|+|G\setminus F|.
$$
在 2.64 两边加上 $|F|$，再用上式，得到
$$
|A|+|F|\le|G|\le\sum_{k=1}^{\infty}\ell(I_k).
$$
于是 $|A|+|F|\le|A\cup F|$，这蕴涵 $|A|+|F|=|A\cup F|$。 $\blacksquare$
:::

:::


::: {.bi}
The idea of this proof is beautiful and worth summarizing in one sentence: **replace
"closed set" by "complement of an open set" and 2.62 becomes applicable.** Concretely:
=== 
这个证明的思路非常漂亮，值得单独总结成一句话：**把"闭集"换成"开集的补"，就能用 2.62。** 具体地：
:::

::: {.bi}
1. Take any open set $G$ covering $A\cup F$ (assembled from a sequence of open intervals,
so that $\sum\ell(I_k)$ can approach the infimum defining $|A\cup F|$ arbitrarily
closely);
2. $G\setminus F$ is **open** (an intersection of open sets) and it covers $A$;
3. For the disjoint union $G=F\cup(G\setminus F)$, 2.62 gives
$|G|=|F|+|G\setminus F|$, hence $|G\setminus F|=|G|-|F|$;
4. Chain the inequalities:
$|A|+|F|\le|G\setminus F|+|F|=|G|\le\sum\ell(I_k)$;
5. Let the total length of the cover approach $|A\cup F|$ from above.
=== 
1. 任取一个覆盖 $A\cup F$ 的开集 $G$（由开区间序列拼成，故 $\sum\ell(I_k)$ 可以任意接近 $|A\cup F|$ 的上界）；
2. $G\setminus F$ 是**开**集（开集交开集），且它盖住了 $A$；
3. 对不交并 $G=F\cup(G\setminus F)$ 用 2.62 得 $|G|=|F|+|G\setminus F|$，从而 $|G\setminus F|=|G|-|F|$；
4. 把所有不等式串起来：$|A|+|F|\le|G\setminus F|+|F|=|G|\le\sum\ell(I_k)$；
5. 让覆盖的总长度下确界逼近 $|A\cup F|$。
:::

::: {.bi}
The most hidden step here is the **subtraction** in step 3:
$|G\setminus F|=|G|-|F|$ comes from rearranging the identity of 2.62, not from "applying
2.57(b) to outer measure". The rearrangement is legitimate because 2.62 supplies a finite
identity (the case $|G|<\infty$; if $|G|=\infty$ then both sides are $\infty$ and the
identity to be proved is immediate — but check for yourself that the cover can be chosen
of finite total length, so $|G|<\infty$ may be assumed).
=== 
这里最隐蔽的一步是第 3 步的**减法**：$|G\setminus F|=|G|-|F|$ 是把 2.62 的等式移项得来的，而不是"用 2.57(b) 于外测度"。移项是合法的，因为 2.62 给出的是一个有限的等式（$|G|<\infty$ 的情形；若 $|G|=\infty$ 则两边都 $\infty$，此时待证等式也显然成立——但请自行验证覆盖可取成有限总长，故可假设 $|G|<\infty$）。
:::



::: {.callout .warning head="易错点：$F$ 闭、$A$ 任意，所以&quot;$|A|$&quot;仍可能出现问题 / Pitfall: $F$ closed, $A$ arbitrary, so $|A|$ can still misbehave"}
::: {.bi}
The conclusion of 2.63 involves only an identity between three outer measures, and it is a
direct corollary of 2.62 that uses no regularity of $A$ whatsoever. That is its power:
$A$ may be an arbitrarily pathological set, and additivity still holds as long as the
other summand is closed. By 2.66 all that remains is to replace "closed" by "Borel", and
that step rests on the approximation theorem 2.65.
=== 
2.63 的结论只涉及三个外测度之间的等式，全部是 2.62 的直接推论，没有用到 $A$ 的任何正则性。这就是它的威力：$A$ 可以是任意"病态"集合，只要另一个因子是闭的，可加性就成立。等到 2.66 我们只需把"闭"换成"Borel"，而这一步靠的是 2.65 的逼近定理。
:::

:::


### 第三步：用闭集从下方逼近 Borel 集 / Step 3: approximating a Borel set from below by closed sets

::: {.bi}
Recall that the family of Borel sets is the smallest σ-algebra on $\mathbb{R}$ containing
every open subset. The next result supplies a very useful tool: approximating a Borel set
by closed sets.
=== 
回忆 Borel 集族是 $\mathbb{R}$ 上包含一切开子集的最小 $\sigma$-代数。下一个结果提供了一个极有用的工具：用闭集逼近 Borel 集。
:::



::: {.callout .theorem head="2.65（用闭集从下方逼近 Borel 集 / approximating a Borel set from below by closed sets）"}
::: {.bi}
Suppose $B\subset\mathbb{R}$ is a Borel set. Then for every $\varepsilon>0$, there is a
closed set $F\subset B$ such that
=== 
设 $B\subset\mathbb{R}$ 是 Borel 集。则对每个 $\varepsilon>0$，存在闭集 $F\subset B$ 使
$$
|B\setminus F|<\varepsilon .
$$
:::

:::



::: {.callout .proof head="证明 / Proof"}
::: {.bi}
Let
=== 
令
$$
\mathcal{L}=\Big\{D\subset\mathbb{R}:\ \text{对每个}\ \varepsilon>0,\ \text{存在闭集}\ F\subset D\ \text{使}\ |D\setminus F|<\varepsilon\Big\}.
$$
证明的策略是说明 $\mathcal{L}$ 是一个 $\sigma$-代数。于是，因为 $\mathcal{L}$ 包含 $\mathbb{R}$ 的每个闭子集（若 $D\subset\mathbb{R}$ 是闭集，在 $\mathcal{L}$ 的定义中取 $F=D$ 即可），通过取补集我们可以断言 $\mathcal{L}$ 包含 $\mathbb{R}$ 的每个开子集，从而包含 $\mathbb{R}$ 的每个 Borel 子集。
:::


为了开始证明 $\mathcal{L}$ 是 $\sigma$-代数，我们想证明 $\mathcal{L}$ 对可数交封闭。于是设 $D_1,D_2,\dots$ 是 $\mathcal{L}$ 中的序列。令 $\varepsilon>0$。对每个 $k\in\mathbb{Z}^{+}$，存在闭集 $F_k$ 使得
$$
F_k\subset D_k
\qquad\text{且}\qquad
|D_k\setminus F_k|<\frac{\varepsilon}{2^{k}} .
$$
<!-- 原文抽取有损，公式按上下文重建 -->
于是 $\bigcap_{k=1}^{\infty}F_k$ 是闭集，且
$$
\bigcap_{k=1}^{\infty}F_k\subset\bigcap_{k=1}^{\infty}D_k,
\qquad
\Big(\bigcap_{k=1}^{\infty}D_k\Big)\setminus\Big(\bigcap_{k=1}^{\infty}F_k\Big)\subset\bigcup_{k=1}^{\infty}(D_k\setminus F_k).
$$
最后一个集合包含关系与外测度的可数次可加性（见 2.8）蕴涵
$$
\Big|\Big(\bigcap_{k=1}^{\infty}D_k\Big)\setminus\Big(\bigcap_{k=1}^{\infty}F_k\Big)\Big|<\varepsilon .
$$
于是 $\bigcap_{k=1}^{\infty}D_k\in\mathcal{L}$，这证明了 $\mathcal{L}$ 对可数交封闭。

现在我们要证明 $\mathcal{L}$ 对取补封闭。设 $D\in\mathcal{L}$，$\varepsilon>0$。我们想说明存在 $\mathbb{R}\setminus D$ 的闭子集，它与 $\mathbb{R}\setminus D$ 的集合差的外测度小于 $\varepsilon$；这将让我们断言 $\mathbb{R}\setminus D\in\mathcal{L}$。

先考虑 $|D|<\infty$ 的情形。取闭集 $F\subset D$ 使 $|D\setminus F|<\frac{\varepsilon}{2}$。外测度的定义蕴涵存在开集 $G$ 使 $D\subset G$ 且 $|G|<|D|+\frac{\varepsilon}{2}$。现在 $\mathbb{R}\setminus G$ 是闭集，且 $\mathbb{R}\setminus G\subset\mathbb{R}\setminus D$。又有
$$
(\mathbb{R}\setminus D)\setminus(\mathbb{R}\setminus G)=G\setminus D\subset G\setminus F .
$$
于是
$$
\begin{aligned}
\big|(\mathbb{R}\setminus D)\setminus(\mathbb{R}\setminus G)\big|
&\le|G\setminus F|\\
&=|G|-|F|\\
&=\big(|G|-|D|\big)+\big(|D|-|F|\big)\\
&<\frac{\varepsilon}{2}+|D\setminus F|\\
&<\varepsilon,
\end{aligned}
$$
<!-- 原文抽取有损，公式按上下文重建 -->
其中第二行的等式来自把 2.63 用在**不交并** $G=(G\setminus F)\cup F$ 上，第四行用了次可加性于并 $D=(D\setminus F)\cup F$（给出 $|D|\le|D\setminus F|+|F|$，移项即 $|D|-|F|\le|D\setminus F|$）。最后一个不等式说明 $\mathbb{R}\setminus D\in\mathcal{L}$，正如所愿。

现在，仍然假设 $D\in\mathcal{L}$、$\varepsilon>0$，考虑 $|D|=\infty$ 的情形。对 $k\in\mathbb{Z}^{+}$ 令 $D_k=D\cap[-k,k]$。因为 $D_k\in\mathcal{L}$ 且 $|D_k|<\infty$，前一情形蕴涵 $\mathbb{R}\setminus D_k\in\mathcal{L}$。显然 $D=\bigcup_{k=1}^{\infty}D_k$。于是
$$
\mathbb{R}\setminus D=\bigcap_{k=1}^{\infty}(\mathbb{R}\setminus D_k).
$$
因为 $\mathcal{L}$ 对可数交封闭，上式蕴涵 $\mathbb{R}\setminus D\in\mathcal{L}$，这就完成了 $\mathcal{L}$ 是 $\sigma$-代数的证明。 $\blacksquare$
:::


::: {.bi}
This is the longest proof in the section, and the one most worth reading sentence by
sentence. Six points must be settled, or the whole passage reads as "obvious":
=== 
这是本节最长、也最值得逐句读的证明。以下六点必须落实，否则整段会读成"显然"：
:::

::: {.bi}
**(1) Why "$\mathcal{L}$ contains the closed sets" suffices.** Put $F=D$ in the
definition of $\mathcal{L}$: the difference of a closed set with itself is
$\varnothing$, of outer measure $0<\varepsilon$. So every closed set belongs to
$\mathcal{L}$. If $\mathcal{L}$ is a σ-algebra then it is closed under complements, hence
contains every open set (an open set is the complement of a closed set). Since
$\mathcal{B}$ is the **smallest** σ-algebra containing every open set and $\mathcal{L}$ is
itself a σ-algebra, $\mathcal{B}\subset\mathcal{L}$. That is the whole logic:
**minimality plus closure**.
=== 
**(1) 为什么"$\mathcal{L}$ 含闭集"就够。** 定义 $\mathcal{L}$ 时把 $F=D$ 代入：闭集 $D$ 与自身的差是 $\varnothing$，外测度 $0<\varepsilon$。所以一切闭集属于 $\mathcal{L}$。若 $\mathcal{L}$ 是 $\sigma$-代数，则它对补封闭，故含一切开集（开集是闭集的补）。再因 $\mathcal{B}$ 是包含一切开集的**最小** $\sigma$-代数，且 $\mathcal{L}$ 本身是 $\sigma$-代数，得 $\mathcal{B}\subset\mathcal{L}$。这就是全部逻辑：**极小性 + 封闭性**。
:::

::: {.bi}
**(2) The $\varepsilon/2^k$ budget for countable intersections.** The approximation error
of $D_k$ decays like $2^{-k}$ because 2.58 is going to add up infinitely many errors:
$\sum_k\varepsilon/2^k=\varepsilon$. With a uniform $\varepsilon$ the sum would diverge.
This "geometrically decaying budget" is one of the most common devices in real analysis;
2.4 of [101 外测度](101-外测度.html) (countable sets have measure zero) uses the same trick.
=== 
**(2) 可数交的 $\varepsilon/2^k$ 预算。** 每个 $D_k$ 的逼近误差按 $2^{-k}$ 衰减，是因为要用 2.58 把无穷多个误差加起来：$\sum_k\varepsilon/2^k=\varepsilon$。若用等大的 $\varepsilon$，和会发散。这个"几何衰减预算"是实分析里最常见的技巧之一，[101 外测度](101-外测度.html) 的 2.4（可数集测度为零）用的是同一招。
:::

::: {.bi}
**(3) Why the set inclusion holds.** We must prove
$(\bigcap_k D_k)\setminus(\bigcap_k F_k)\subset\bigcup_k(D_k\setminus F_k)$. Take $x$ on
the left: $x\in D_k$ for all $k$, but $x\notin\bigcap_k F_k$, so some $k_0$ satisfies
$x\notin F_{k_0}$. Then $x\in D_{k_0}\setminus F_{k_0}$, which lies on the right. This
"negating a universal quantifier yields an existential one" is a pattern that recurs in
this section.
=== 
**(3) 集合包含关系为什么成立。** 要证 $(\bigcap_k D_k)\setminus(\bigcap_k F_k)\subset\bigcup_k(D_k\setminus F_k)$。取 $x$ 在左边：$x\in D_k$ 对所有 $k$，但 $x\notin\bigcap_k F_k$，故存在某个 $k_0$ 使 $x\notin F_{k_0}$。于是 $x\in D_{k_0}\setminus F_{k_0}$，落在右边。这个"否定一个全称量词得到一个存在量词"的推理是本节反复出现的模式。
:::

::: {.bi}
**(4) How $|G|$ is chosen.** Here the infimum in the definition of outer measure is used:
$|D|=\inf\{\sum\ell(I_k)\}$, so there is an open set (a union of open intervals) $G\supset
D$ with $|G|<|D|+\varepsilon/2$. That $G$ is open is crucial — only then is
$\mathbb{R}\setminus G$ closed, and only a closed set can play the role of the "closed
set" in the definition of $\mathcal{L}$.
=== 
**(4) $|G|$ 的取法。** 这里用了外测度定义的下确界性质：$|D|=\inf\{\sum\ell(I_k)\}$，故存在开集（开区间序列之并）$G\supset D$ 使 $|G|<|D|+\varepsilon/2$。注意 $G$ 是开集这一点至关重要——只有这样 $\mathbb{R}\setminus G$ 才是闭集，才能当 $\mathcal{L}$ 定义里的那个"闭集"。
:::

::: {.bi}
**(5) The legitimacy of $|D|-|F|$.** This is the only rearrangement in the proof, and it
rests on 2.8 (subadditivity) rather than on 2.57(b): from $D=(D\setminus F)\cup F$ we get
$|D|\le|D\setminus F|+|F|$, and rearranging (between finite quantities) gives
$|D|-|F|\le|D\setminus F|$. Note that $|D|<\infty$ and $|F|\le|D|<\infty$ (monotonicity),
so the subtraction is legitimate. Similarly $|G|-|D|<\varepsilon/2$ comes from
$|G|<|D|+\varepsilon/2$.
=== 
**(5) $|D|-|F|$ 的合法性。** 这一步是本证明唯一的"移项"，而它靠的是 2.8（次可加）而不是 2.57(b)：由 $D=(D\setminus F)\cup F$ 得 $|D|\le|D\setminus F|+|F|$，移项（在有限量之间）得 $|D|-|F|\le|D\setminus F|$。注意这里 $|D|<\infty$ 且 $|F|\le|D|<\infty$（单调性），所以减法合法。同理 $|G|-|D|<\varepsilon/2$ 来自 $|G|<|D|+\varepsilon/2$。
:::

::: {.bi}
**(6) The case $|D|=\infty$ by blocks.** Cut the unbounded case into bounded blocks by
$D_k=D\cap[-k,k]$. Since $|D_k|\le 2k<\infty$, the previous case applies;
$D=\bigcup_k D_k$ (every point $x\in D$ lies in some $[-k,k]$); taking complements turns
the union into an intersection, and closure under countable intersections from step (2)
finishes the argument. **Note that no $\varepsilon$ budget over $k$ is used here** —
every block uses the same $\varepsilon$, and closure under countable intersections already
has the budget built in.
=== 
**(6) $|D|=\infty$ 的分块。** 用 $D_k=D\cap[-k,k]$ 把无界情形切成有界块。$|D_k|\le 2k<\infty$，故前一情形适用；$D=\bigcup_k D_k$（每个点 $x\in D$ 落在某个 $[-k,k]$ 里）；取补把并变成交，用第 (2) 步证得的可数交封闭性收尾。**注意这里没有对 $k$ 做 $\varepsilon$ 预算**——因为每一块都用同一个 $\varepsilon$，而可数交封闭性本身已经内置了预算。
:::



::: {.callout .tip head="2.65 的三种等价位形 / three equivalent forms of 2.65"}
::: {.bi}
2.65 will be used repeatedly below, but in varying forms. Remembering these three
equivalent statements saves re-deriving them each time:
=== 
后面会反复用到 2.65，但形式会变。记住这三个等价的说法，可以省掉每次重推：
1. 对 Borel 集 $B$ 与 $\varepsilon>0$，存在闭 $F\subset B$ 使 $|B\setminus F|<\varepsilon$（这是 2.65 原文）。
2. 对 Borel 集 $B$，存在可数多个闭集 $F_1,F_2,\dots\subset B$ 使 $|B\setminus\bigcup_k F_k|=0$（取 $\varepsilon=1/n$ 得一列，再用 2.58）。
3. 对 Borel 集 $B$ 与 $\varepsilon>0$，存在开 $G\supset B$ 使 $|G\setminus B|<\varepsilon$（对 $\mathbb{R}\setminus B$ 用形式 1，再取补）。
这三条在 2.71 里分别成为 (b)、(c)、(e)，而 (d)、(f)、(g) 是把"闭"换成"Borel"、把"$\varepsilon$"换成"$=0$"的版本。
:::

:::


### 第四步：一集为 Borel 集时可加 / Step 4: additivity when one set is Borel

::: {.bi}
Now
=== 
现在可以证明：两个不交集合的并的外测度，只要其中至少一个是 Borel 集，就等于我们所期待的值。
:::



::: {.callout .theorem head="2.66（其中一个集合是 Borel 集时外测度的可加性 / additivity of outer measure if one of the sets is Borel）"}
::: {.bi}
Suppose $A$ and $B$ are disjoint subsets of $\mathbb{R}$ and $B$ is a Borel set. Then
=== 
设 $A$ 与 $B$ 是 $\mathbb{R}$ 的不交子集，且 $B$ 是 Borel 集。则
$$
|A\cup B|=|A|+|B|.
$$
:::

:::



::: {.callout .proof head="证明 / Proof"}
::: {.bi}
Let $\varepsilon>0$. Take a closed set $F$ with $F\subset B$ and $|B\setminus F|<\varepsilon$
(see 2.65). Then
=== 
设 $\varepsilon>0$。取闭集 $F$ 使 $F\subset B$ 且 $|B\setminus F|<\varepsilon$（见 2.65）。于是
$$
\begin{aligned}
|A\cup B|
&\ge|A\cup F|\\
&=|A|+|F|\\
&=|A|+|B|-|B\setminus F|\\
&\ge|A|+|B|-\varepsilon,
\end{aligned}
$$
其中第二行与第三行来自 2.63（第三行用 $B=(B\setminus F)\cup F$）。因为上式对一切 $\varepsilon>0$ 成立，我们有 $|A\cup B|\ge|A|+|B|$，这蕴涵 $|A\cup B|=|A|+|B|$。 $\blacksquare$
:::


::: {.bi}
Four lines of inequalities, each with an explicit source:
=== 
四行不等式，每一行都有明确出处：
:::


- **第一行** $|A\cup B|\ge|A\cup F|$ 是单调性 2.5，用 $A\cup F\subset A\cup B$。
- **第二行**是 2.63 的直接应用：$A$ 与 $F$ 不交（$F\subset B$ 且 $A\cap B=\varnothing$），$F$ 闭。
- **第三行**用的是 $B=(B\setminus F)\cup F$ 这个不交并下的 2.63：$|B|=|B\setminus F|+|F|$，移项得 $|F|=|B|-|B\setminus F|$。**注意这一步的移项方向**：我们把 $|F|$ 换成了 $|B|$ 减去误差，于是 $|A|+|F|$ 变成 $|A|+|B|-\varepsilon$。误差被"扣掉"，得到的仍是下界——这正是我们需要的方向。
- **第四行**用 $|B\setminus F|<\varepsilon$。

::: {.bi}
The final step "true for every $\varepsilon>0$, hence $\ge$": if a real number $c$
satisfies $c\ge d-\varepsilon$ for every $\varepsilon>0$, then $c\ge d$ (otherwise take
$\varepsilon<(d-c)/2$ and reach a contradiction). This "$\varepsilon$ arbitrarily small"
ending occurs several times in the section and is basic syntax in real analysis.
=== 
最后"对一切 $\varepsilon>0$ 成立故 $\ge$"这一步：若实数 $c$ 满足 $c\ge d-\varepsilon$ 对一切 $\varepsilon>0$，则 $c\ge d$（否则取 $\varepsilon<(d-c)/2$ 矛盾）。这个"$\varepsilon$ 任意小"的收尾在本节出现多次，是实分析的基本语法。
:::

::: {.bi}
The reverse inequality $|A\cup B|\le|A|+|B|$ is supplied by subadditivity 2.8 and needs
no hypothesis whatever. Hence the identity of 2.66 holds.
=== 
反方向 $|A\cup B|\le|A|+|B|$ 由次可加性 2.8 给出，无需任何假设。所以 2.66 的等式成立。
:::



::: {.callout .warning head="易错点：2.66 的&quot;不交&quot;不能删 / Pitfall: the word &quot;disjoint&quot; cannot be dropped from 2.66"}
::: {.bi}
If $A$ and $B$ intersect, the identity of 2.66 plainly fails (take $A=B=\{0\}$: left side
$0$, right side $0$, which looks harmless; take $A=B=[0,1]$: left side $1$, right side
$2$). The general case needs inclusion–exclusion (2.61 of [103 测度](103-测度.html)), which requires
"$\mu(A\cap B)$ finite". So in the setting of 2D, "disjoint" is a necessary hypothesis,
not a technicality that inclusion–exclusion could bypass.
=== 
若 $A,B$ 相交，2.66 的等式显然不成立（取 $A=B=\{0\}$：左边 $0$，右边 $0$，看似没事；取 $A=B=[0,1]$：左边 $1$，右边 $2$）。一般情形必须用容斥（[103 测度](103-测度.html) 的 2.61），而那要求"$A\cap B$ 的测度有限"。所以在 2D 的语境下，"不交"是必需假设，不是可以靠容斥绕过的技术条件。
:::

:::


### 一个推论：存在非 Borel 集 / A corollary: non-Borel sets exist

::: {.bi}
You may have long suspected that not every subset of $\mathbb{R}$ is a Borel set. Now we
can prove it.
=== 
你可能早就怀疑 $\mathbb{R}$ 的每个子集未必都是 Borel 集。现在我们可以证明这个怀疑。
:::



::: {.callout .theorem head="2.67（存在非 Borel 的 $\mathbb{R}$ 子集 / existence of a non-Borel subset of $\mathbb{R}$）"}
::: {.bi}
There exists a set $B\subset\mathbb{R}$ such that $|B|<\infty$ and $B$ is not a Borel
set.
=== 
存在集合 $B\subset\mathbb{R}$ 使得 $|B|<\infty$ 且 $B$ 不是 Borel 集。
:::

:::



::: {.callout .proof head="证明 / Proof"}
::: {.bi}
In the proof of 2.18 we already showed that there exist disjoint sets
$A,B\subset\mathbb{R}$ with $|A\cup B|\neq|A|+|B|$. For any such sets we must have
$|B|<\infty$, since otherwise $|A\cup B|$ and $|A|+|B|$ would both equal $\infty$ (this
follows from the inequality $|B|\le|A\cup B|$). Hence 2.66 implies that $B$ is not a
Borel set.
=== 
在 2.18 的证明中，我们已说明存在不交的集合 $A,B\subset\mathbb{R}$ 使 $|A\cup B|\neq|A|+|B|$。对任何这样的集合，必有 $|B|<\infty$，否则 $|A\cup B|$ 与 $|A|+|B|$ 都等于 $\infty$（这由不等式 $|B|\le|A\cup B|$ 推出）。于是 2.66 蕴涵 $B$ 不是 Borel 集。 $\blacksquare$
:::

:::


::: {.bi}
The proof is three sentences long, and the logic is a **proof by contradiction**: if $B$
were a Borel set, 2.66 would force $|A\cup B|=|A|+|B|$, contradicting 2.18. Hence $B$ is
not a Borel set.
=== 
证明只有三句话，逻辑是**反证式的**：若 $B$ 是 Borel 集，则由 2.66 必有 $|A\cup B|=|A|+|B|$，与 2.18 冲突。所以 $B$ 不是 Borel 集。
:::

::: {.bi}
The clause "we must have $|B|<\infty$" is an easily overlooked detail: if $|B|=\infty$,
then $B\subset A\cup B$ gives $|A\cup B|=\infty$ and $|A|+|B|=\infty$, the two sides
agree, and the contradiction of 2.18 evaporates. So any counterexample from 2.18
automatically satisfies $|B|<\infty$. In other words, a counterexample can only live at
the level of **finite measure** — consistent with the intuition that "$\infty$ hides
every difference".
=== 
中间那句"必有 $|B|<\infty$"是一个容易被忽略的细节：若 $|B|=\infty$，则由 $B\subset A\cup B$ 得 $|A\cup B|=\infty$，而 $|A|+|B|=\infty$，两式相等，2.18 的矛盾就消失了。所以 2.18 给出的反例必然满足 $|B|<\infty$。也就是说，反例只能出现在**有界测度**的层面——这与"$\infty$ 掩盖一切差异"的直觉一致。
:::


### 主定理：外测度在 Borel 集上是测度 / The main theorem: outer measure is a measure on the Borel sets

::: {.bi}
The tools built so far suffice to prove that outer measure restricted to the Borel sets
is a measure.
=== 
我们现已造好的工具足以证明：外测度限制在 Borel 集上是一个测度。
:::



::: {.callout .theorem head="2.68（外测度是 Borel 集上的测度 / outer measure is a measure on the Borel sets）"}
::: {.bi}
Outer measure is a measure on $(\mathbb{R},\mathcal{B})$, where $\mathcal{B}$ is the
σ-algebra of Borel subsets of $\mathbb{R}$.
=== 
外测度是 $(\mathbb{R},\mathcal{B})$ 上的测度，其中 $\mathcal{B}$ 是 $\mathbb{R}$ 的 Borel 子集构成的 $\sigma$-代数。
:::

:::



::: {.callout .proof head="证明 / Proof"}
::: {.bi}
Let $B_1,B_2,\dots$ be a sequence of pairwise disjoint Borel subsets of $\mathbb{R}$. Then
for each $n\in\mathbb{Z}^{+}$,
=== 
设 $B_1,B_2,\dots$ 是 $\mathbb{R}$ 的一列两两不交的 Borel 子集。则对每个 $n\in\mathbb{Z}^{+}$ 有
$$
\Big|\bigcup_{k=1}^{\infty}B_k\Big|\ge\Big|\bigcup_{k=1}^{n}B_k\Big|=\sum_{k=1}^{n}|B_k|,
$$
其中第一行来自 2.5，最后一行来自 2.66（以及对 $n$ 的归纳）。令 $n\to\infty$ 取极限，得
$$
\Big|\bigcup_{k=1}^{\infty}B_k\Big|\ge\sum_{k=1}^{\infty}|B_k|.
$$
反方向的不等式来自外测度的可数次可加性（2.8）。于是
$$
\Big|\bigcup_{k=1}^{\infty}B_k\Big|=\sum_{k=1}^{\infty}|B_k|.
$$
因此外测度是 $\mathbb{R}$ 的 Borel 子集构成的 $\sigma$-代数上的测度。 $\blacksquare$
:::

:::


::: {.bi}
This proof is so short that it hardly looks like a main theorem, yet it is the climax of
the section; three points deserve confirmation word by word:
=== 
这个证明短得几乎不像主定理，但它确实是本节的高潮，值得逐字确认三个环节：
:::

::: {.bi}
**(1) Finite additivity.** For finite $n$, apply 2.66 repeatedly ($B_1$ is disjoint from
$B_2\cup\cdots\cup B_n$, and the latter is a Borel set, since a σ-algebra is closed under
finite unions) to get $|\bigcup_{k\le n}B_k|=\sum_{k\le n}|B_k|$. This step dodges
$\infty$ entirely: if both sides are $\infty$ the identity still holds.
=== 
**(1) 有限可加。** 对有限的 $n$，由 2.66 逐次使用（$B_1$ 与 $B_2\cup\cdots\cup B_n$ 不交，且后者是 Borel 集——$\sigma$-代数对有限并封闭），得 $|\bigcup_{k\le n}B_k|=\sum_{k\le n}|B_k|$。这一步完全避开了 $\infty$ 的麻烦：等式两边同取 $\infty$ 也成立。
:::

::: {.bi}
**(2) Taking the limit.** The map $n\mapsto|\bigcup_{k\le n}B_k|$ is increasing
(monotonicity), so the limit exists (in $[0,\infty]$). The left side
$|\bigcup_{k=1}^{\infty}B_k|$ is at least the measure of every finite union, hence at
least the supremum, i.e. at least the sum of the series. Note that 2.59 is **not** used
here — outer measure is not yet known to be a measure, so 2.59 is unavailable. What is
used is the naive "at least each term, hence at least the supremum".
=== 
**(2) 取极限。** $n\mapsto|\bigcup_{k\le n}B_k|$ 是递增的（单调性），故极限存在（在 $[0,\infty]$ 中）。左边 $|\bigcup_{k=1}^{\infty}B_k|$ 不小于每个有限并的测度，故不小于上确界，即不小于级数和。注意这里**没有**用 2.59——因为外测度还不是测度，2.59 不可用。用的是最朴素的"大于等于每个、故大于等于上确界"。
:::

::: {.bi}
**(3) The reverse inequality.** By 2.8,
$|\bigcup_{k=1}^{\infty}B_k|\le\sum_{k=1}^{\infty}|B_k|$. The two directions together
give the identity, which is exactly the countable additivity demanded by Definition 2.54.
Together with $|\varnothing|=0$ (2.3), outer measure satisfies every requirement of a
measure.
=== 
**(3) 反方向。** 由 2.8，$|\bigcup_{k=1}^{\infty}B_k|\le\sum_{k=1}^{\infty}|B_k|$。两个方向合起来得等式，这正是定义 2.54 要求的可数可加性。加上 $|\varnothing|=0$（2.3），外测度满足测度的全部要求。
:::



::: {.callout .warning head="易错点：2.68 的证明里哪一步用了&quot;Borel&quot; / Pitfall: which step of the proof of 2.68 uses &quot;Borel&quot;"}
::: {.bi}
Only in step (1): 2.66 requires "one of the sets is a Borel set". Steps (2) and (3) hold
for arbitrary sets. This shows that 2.68 can be strengthened: "if $\mathcal{A}$ is any
σ-algebra on which outer measure satisfies additivity of the type in 2.66, then outer
measure is a measure on $(\mathbb{R},\mathcal{A})$." 2.72 pushes further in this
direction: $\mathcal{L}$ (the Lebesgue measurable sets) is larger than $\mathcal{B}$, yet
additivity of the 2.66 type still holds.
=== 
只在第 (1) 步：2.66 要求"其中一个集合是 Borel 集"。第 (2)、(3) 步对任意集合都成立。这说明 2.68 的结论可以加强为："若 $\mathcal{A}$ 是任一 $\sigma$-代数，使得外测度在其上满足 2.66 型的可加性，则外测度是 $(\mathbb{R},\mathcal{A})$ 上的测度。" 2.72 就是在这个方向上的进一步推进：$\mathcal{L}$（Lebesgue 可测集）比 $\mathcal{B}$ 大，但 2.66 型可加性仍然成立。
:::

:::


::: {.bi}
The result above implies that the next definition is meaningful.
=== 
上面的结果蕴涵下一个定义是有意义的。
:::



::: {.callout .definition head="定义 2.69（Lebesgue 测度 / Lebesgue measure）"}
::: {.bi}
**Lebesgue measure** is the measure on $(\mathbb{R},\mathcal{B})$, where $\mathcal{B}$ is
the σ-algebra of Borel subsets of $\mathbb{R}$, that takes each Borel set to its outer
measure.
=== 
**Lebesgue 测度**是 $(\mathbb{R},\mathcal{B})$ 上的测度，其中 $\mathcal{B}$ 是 $\mathbb{R}$ 的 Borel 子集构成的 $\sigma$-代数，它把每个 Borel 集映到该集的外测度。
:::

:::


::: {.bi}
In other words, the Lebesgue measure of a set is the same number as its outer measure; the
phrase "Lebesgue measure" simply should not be applied to arbitrary sets, only to Borel
sets (and to the so-called Lebesgue measurable sets encountered below). Unlike outer
measure, Lebesgue measure really is a measure, as 2.68 shows. Lebesgue measure is named
after its inventor, Henri Lebesgue.
=== 
换句话说，一个集合的 Lebesgue 测度与它的外测度是同一个数，只是"Lebesgue 测度"这个词不应该用于任意集合，而只用于 Borel 集（以及后面会看到的所谓 Lebesgue 可测集）。与外测度不同，Lebesgue 测度确实是一个测度，如 2.68 所示。Lebesgue 测度以其发明者 Henri Lebesgue 命名。
:::



::: {.callout .note head="原文旁注（历史 / Historical note from the source）"}
::: {.bi}
The source reproduces a photograph of the cathedral of the French city of Beauvais — the
birthplace of Henri Lebesgue (1875–1941). The bulk of what we now call Lebesgue measure
and the Lebesgue integral was built by Lebesgue in his 1902 doctoral thesis. Émile Borel
was Lebesgue's doctoral advisor.
=== 
原文此处附有法国城市 Beauvais 的大教堂照片——Henri Lebesgue（1875–1941）就出生在这座城市。我们今天称为 Lebesgue 测度与 Lebesgue 积分的绝大部分内容，是 Lebesgue 在其 1902 年的博士论文中建立的。Émile Borel 是 Lebesgue 的博士论文导师。
这段师承关系解释了一个历史细节：Borel 先造出了 Borel 集与"Borel 测度"（在开集上定义、再延拓），Lebesgue 在他的基础上把可测性放宽到"与 Borel 集差一个零测集"，并由此建立了积分理论。今天我们把 $\mathcal{B}$ 上的测度叫 Lebesgue 测度、把 $\mathcal{L}$ 上的也叫 Lebesgue 测度，正是这段历史的痕迹（见 2.73 的讨论）。
:::

:::


## 2D-2 Lebesgue 可测集 / Lebesgue Measurable Sets

::: {.bi}
We have now achieved the main goal of this section: outer measure restricted to the Borel
sets is a measure. As this subsection will show, outer measure is in fact also a measure
on a slightly larger family of sets — the so-called **Lebesgue measurable sets**.
=== 
我们已经完成了本节的主要目标：证明外测度限制在 Borel 集上是测度。正如本小节将要说明的，外测度实际上在一类稍大的集合族——所谓 **Lebesgue 可测集**——上也是测度。
:::

::: {.bi}
The mathematical literature offers many different definitions of Lebesgue measurable sets.
These definitions are equivalent to one another — what serves as the definition of
"Lebesgue measurable set" in one approach becomes a theorem in another. The approach
chosen here has one advantage: it emphasizes that a Lebesgue measurable set differs from a
Borel set only by a set of outer measure $0$. The standpoint is: sets of outer measure $0$
should be regarded as "unimportant small sets".
=== 
数学文献中关于 Lebesgue 可测集有许多不同的定义。这些定义彼此等价——在一种进路里作为"Lebesgue 可测集"的定义，在另一种进路里就变成一条定理。这里选择的进路有一个优点：它强调一个 Lebesgue 可测集与一个 Borel 集只差一个外测度为 $0$ 的集合。这里的立场是：外测度为 $0$ 的集合应当被视为"不重要的小集合"。
:::



::: {.callout .definition head="定义 2.70（Lebesgue 可测集 / Lebesgue measurable set）"}
::: {.bi}
A set $A\subset\mathbb{R}$ is called **Lebesgue measurable** if there exists a Borel set
$B\subset A$ such that
=== 
集合 $A\subset\mathbb{R}$ 称为 **Lebesgue 可测的**（Lebesgue measurable），若存在 Borel 集 $B\subset A$ 使
$$
|A\setminus B|=0 .
$$
:::

:::


::: {.bi}
Every Borel set is Lebesgue measurable: if $A\subset\mathbb{R}$ is a Borel set, take
$B=A$ in the definition above.
=== 
每个 Borel 集都是 Lebesgue 可测的：若 $A\subset\mathbb{R}$ 是 Borel 集，在上面的定义中取 $B=A$ 即可。
:::

::: {.bi}
This definition splits "measurability" into two parts: a "regular skeleton" $B$ (a Borel
set) plus an "ignorable residue" $A\setminus B$ (of outer measure zero). The direction of
the residue matters — it demands $B\subset A$, i.e. the residue is the part **extra** to
$A$. If instead one demanded $B\supset A$, the resulting condition would be equivalent
(part (g) of 2.71), but an extra argument would be needed.
=== 
这个定义把"可测性"拆成两部分：一个"正则的骨架" $B$（Borel 集）加一份"可忽略的残渣" $A\setminus B$（外测度为零）。残渣的方向很关键——它要求 $B\subset A$，即残渣是 $A$ **多出来的**部分。若反过来要求 $B\supset A$，得到的条件等价（2.71 的 (g)），但需要额外一步论证。
:::



::: {.callout .warning head="易错点：$|A\setminus B|=0$ 不等于 $A\setminus B$ 可数 / Pitfall: $|A\setminus B|=0$ does not make $A\setminus B$ countable"}
::: {.bi}
Null sets are far more numerous than countable sets. 2.4 of [101 外测度](101-外测度.html) only says that
countable sets have measure zero; the converse fails — 2.76 and 2.80 below construct an
**uncountable** set of measure zero (the Cantor set). So the residue in 2.70 may be a
quite complicated set that merely has "zero volume". That is exactly where 2.70 is more
permissive than "Borel set plus countable set".
=== 
零测集远不止可数集。[101 外测度](101-外测度.html) 的 2.4 只说"可数集测度为零"，逆命题不成立——本节 2.76 与 2.80 就要造出一个**不可数**的零测集（Cantor 集）。所以 2.70 里的残渣可以是相当复杂的集合，只是"体积为零"。这正是 2.70 比"Borel 集加可数集"更宽松的地方。
:::

:::


::: {.bi}
The next result gives several equivalent conditions for being a Lebesgue measurable set.
The equivalence of (a) and (d) is simply our definition, so it is not discussed in the
proof.
=== 
下面的结果给出"是 Lebesgue 可测集"的若干等价条件。(a) 与 (d) 的等价只是我们的定义，故在证明中不再讨论。
:::

::: {.bi}
Although Lebesgue measurable sets that are not Borel sets exist, you are unlikely ever to
meet one. The most important application of the next result is: if $A\subset\mathbb{R}$ is
a Borel set, then $A$ satisfies conditions (b), (c), (e), (f). Condition (c) says every
Borel set is "almost" a countable union of closed sets, and condition (f) says every Borel
set is "almost" a countable intersection of open sets.
=== 
虽然存在不是 Borel 集的 Lebesgue 可测集，但你不太可能遇到一个。下面这个结果最重要的应用是：若 $A\subset\mathbb{R}$ 是 Borel 集，则 $A$ 满足条件 (b)、(c)、(e)、(f)。条件 (c) 蕴涵每个 Borel 集都"几乎"是可数个闭集之并，条件 (f) 蕴涵每个 Borel 集都"几乎"是可数个开集之交。
:::



::: {.callout .theorem head="2.71（Lebesgue 可测性的等价条件 / equivalent conditions for Lebesgue measurability）"}
::: {.bi}
Suppose $A\subset\mathbb{R}$. Then the following conditions are equivalent:
(a) $A$ is Lebesgue measurable.
(b) For every $\varepsilon>0$ there is a closed set $F\subset A$ with
$|A\setminus F|<\varepsilon$.
(c) There exist closed sets $F_1,F_2,\dots$ contained in $A$ such that
$\big|A\setminus\bigcup_{k=1}^{\infty}F_k\big|=0$.
(d) There is a Borel set $B\subset A$ with $|A\setminus B|=0$.
(e) For every $\varepsilon>0$ there is an open set $G\supset A$ with
$|G\setminus A|<\varepsilon$.
(f) There exist open sets $G_1,G_2,\dots$ containing $A$ such that
$\big|\big(\bigcap_{k=1}^{\infty}G_k\big)\setminus A\big|=0$.
(g) There is a Borel set $B\supset A$ with $|B\setminus A|=0$.
=== 
设 $A\subset\mathbb{R}$。则下列条件等价：
**(a)** $A$ 是 Lebesgue 可测的。
**(b)** 对每个 $\varepsilon>0$，存在闭集 $F\subset A$ 使 $|A\setminus F|<\varepsilon$。
**(c)** 存在含于 $A$ 的闭集 $F_1,F_2,\dots$ 使
$$
\Big|A\setminus\bigcup_{k=1}^{\infty}F_k\Big|=0 .
$$
**(d)** 存在 Borel 集 $B\subset A$ 使 $|A\setminus B|=0$。
**(e)** 对每个 $\varepsilon>0$，存在开集 $G\supset A$ 使 $|G\setminus A|<\varepsilon$。
**(f)** 存在包含 $A$ 的开集 $G_1,G_2,\dots$ 使
$$
\Big|\Big(\bigcap_{k=1}^{\infty}G_k\Big)\setminus A\Big|=0 .
$$
**(g)** 存在 Borel 集 $B\supset A$ 使 $|B\setminus A|=0$。
:::

:::



::: {.callout .proof head="证明 / Proof"}
::: {.bi}
Let $\mathcal{L}$ denote the family of sets $A\subset\mathbb{R}$ satisfying (b). We have
already proved that every Borel set lies in $\mathcal{L}$ (see 2.65). As the key part of
that proof (used freely here), we proved that $\mathcal{L}$ is a σ-algebra on
$\mathbb{R}$ (see the proof of 2.65). Besides containing the Borel sets, $\mathcal{L}$
also contains every set of outer measure $0$ [because if $|A|=0$, take $F=\varnothing$ in
(b)].
:::


**(b) $\Rightarrow$ (c):** Suppose (b) holds. Then for each $n\in\mathbb{Z}^{+}$ there is a
closed set $F_n\subset A$ with $|A\setminus F_n|<1/n$. Now
$A\setminus\bigcup_{k=1}^{\infty}F_k\subset A\setminus F_n$ for every
$n\in\mathbb{Z}^{+}$. Hence $\big|A\setminus\bigcup_{k=1}^{\infty}F_k\big|\le|A\setminus
F_n|\le 1/n$ for every $n$, so $\big|A\setminus\bigcup_{k=1}^{\infty}F_k\big|=0$, which
proves that (b) implies (c).

**(c) $\Rightarrow$ (d):** Because a countable union of closed sets is a Borel set, (c)
implies (d).

**(d) $\Rightarrow$ (b):** Suppose (d) holds. Then there is a Borel set $B\subset A$ with
$|A\setminus B|=0$. Now $A=B\cup(A\setminus B)$. We know $B\in\mathcal{L}$ (as $B$ is
Borel) and $A\setminus B\in\mathcal{L}$ (as $A\setminus B$ has outer measure $0$). Since
$\mathcal{L}$ is a σ-algebra, the identity above implies $A\in\mathcal{L}$. In other
words, (b) holds, which proves that (d) implies (b).

At this stage we know that (b) $\Leftrightarrow$ (c) $\Leftrightarrow$ (d).

**(b) $\Rightarrow$ (e):** Suppose (b) holds. Then $A\in\mathcal{L}$. Let
$\varepsilon>0$. Since $\mathbb{R}\setminus A\in\mathcal{L}$ (because $\mathcal{L}$ is
closed under complements), there is a closed set $F\subset\mathbb{R}\setminus A$ with
$\big|(\mathbb{R}\setminus A)\setminus F\big|<\varepsilon$. Now $\mathbb{R}\setminus F$ is
open and $\mathbb{R}\setminus F\supset A$. Since
$(\mathbb{R}\setminus F)\setminus A=(\mathbb{R}\setminus A)\setminus F$, the inequality
above implies $|(\mathbb{R}\setminus F)\setminus A|<\varepsilon$. Hence (e) holds, which
proves that (b) implies (e).

**(e) $\Rightarrow$ (f):** Suppose (e) holds. Then for each $n\in\mathbb{Z}^{+}$ there is
an open set $G_n\supset A$ with $|G_n\setminus A|<1/n$. Now
$\big(\bigcap_{k=1}^{\infty}G_k\big)\setminus A\subset G_n\setminus A$ for every
$n\in\mathbb{Z}^{+}$. Hence
$\big|\big(\bigcap_{k=1}^{\infty}G_k\big)\setminus A\big|\le|G_n\setminus A|\le 1/n$ for
every $n$, so $\big|\big(\bigcap_{k=1}^{\infty}G_k\big)\setminus A\big|=0$, which proves
that (e) implies (f).

**(f) $\Rightarrow$ (g):** Because a countable intersection of open sets is a Borel set,
(f) implies (g).

**(g) $\Rightarrow$ (b):** Suppose (g) holds. Then there is a Borel set $B\supset A$ with
$|B\setminus A|=0$. Now $A=B\cap\big(\mathbb{R}\setminus(B\setminus A)\big)$. We know
$B\in\mathcal{L}$ (as $B$ is Borel) and $\mathbb{R}\setminus(B\setminus A)\in\mathcal{L}$
(because complement of a set of outer measure $0$). Since $\mathcal{L}$ is a σ-algebra, the
identity above implies $A\in\mathcal{L}$. In other words, (b) holds, which proves that (g)
implies (b).

Our chain of implications now shows that (b) through (g) are all equivalent.

::: {.bi}

=== 
记 $\mathcal{L}$ 为满足 (b) 的集合 $A\subset\mathbb{R}$ 构成的族。我们已经证明每个 Borel 集都在 $\mathcal{L}$ 中（见 2.65）。作为那个证明的关键部分（本证明中将自由使用），我们证明了 $\mathcal{L}$ 是 $\mathbb{R}$ 上的 $\sigma$-代数（见 2.65 的证明）。除包含 Borel 集之外，$\mathcal{L}$ 还包含每个外测度为 $0$ 的集合［因为若 $|A|=0$，在 (b) 中取 $F=\varnothing$ 即可］。
:::


**(b) $\Rightarrow$ (c)：** 设 (b) 成立。于是对每个 $n\in\mathbb{Z}^{+}$，存在闭集 $F_n\subset A$ 使 $|A\setminus F_n|<\frac{1}{n}$。现在
$$
A\setminus\bigcup_{k=1}^{\infty}F_k\subset A\setminus F_n
$$
对每个 $n\in\mathbb{Z}^{+}$ 成立。于是 $\big|A\setminus\bigcup_{k=1}^{\infty}F_k\big|\le|A\setminus F_n|\le\frac{1}{n}$ 对每个 $n$ 成立。故 $\big|A\setminus\bigcup_{k=1}^{\infty}F_k\big|=0$，这完成了 (b) 蕴涵 (c) 的证明。

**(c) $\Rightarrow$ (d)：** 因为闭集的可数并是 Borel 集，我们看到 (c) 蕴涵 (d)。

**(d) $\Rightarrow$ (b)：** 设 (d) 成立。于是存在 Borel 集 $B\subset A$ 使 $|A\setminus B|=0$。现在
$$
A=B\cup(A\setminus B).
$$
我们知道 $B\in\mathcal{L}$（因为 $B$ 是 Borel 集），且 $A\setminus B\in\mathcal{L}$（因为 $A\setminus B$ 的外测度为 $0$）。因为 $\mathcal{L}$ 是 $\sigma$-代数，上式蕴涵 $A\in\mathcal{L}$。换句话说，(b) 成立，这完成了 (d) 蕴涵 (b) 的证明。

在证明的这个阶段，我们现在知道 (b) $\Leftrightarrow$ (c) $\Leftrightarrow$ (d)。

**(b) $\Rightarrow$ (e)：** 设 (b) 成立。于是 $A\in\mathcal{L}$。令 $\varepsilon>0$。因为 $\mathbb{R}\setminus A\in\mathcal{L}$（这成立是因为 $\mathcal{L}$ 对取补封闭），存在闭集 $F\subset\mathbb{R}\setminus A$ 使
$$
\big|(\mathbb{R}\setminus A)\setminus F\big|<\varepsilon .
$$
现在 $\mathbb{R}\setminus F$ 是开集且 $\mathbb{R}\setminus F\supset A$。因为 $(\mathbb{R}\setminus F)\setminus A=(\mathbb{R}\setminus A)\setminus F$，上式蕴涵 $|(\mathbb{R}\setminus F)\setminus A|<\varepsilon$。于是 (e) 成立，这完成了 (b) 蕴涵 (e) 的证明。

**(e) $\Rightarrow$ (f)：** 设 (e) 成立。于是对每个 $n\in\mathbb{Z}^{+}$，存在开集 $G_n\supset A$ 使 $|G_n\setminus A|<\frac{1}{n}$。现在
$$
\Big(\bigcap_{k=1}^{\infty}G_k\Big)\setminus A\subset G_n\setminus A
$$
对每个 $n\in\mathbb{Z}^{+}$ 成立。于是 $\big|\big(\bigcap_{k=1}^{\infty}G_k\big)\setminus A\big|\le|G_n\setminus A|\le\frac{1}{n}$ 对每个 $n$ 成立。故 $\big|\big(\bigcap_{k=1}^{\infty}G_k\big)\setminus A\big|=0$，这完成了 (e) 蕴涵 (f) 的证明。

**(f) $\Rightarrow$ (g)：** 因为开集的可数交是 Borel 集，我们看到 (f) 蕴涵 (g)。

**(g) $\Rightarrow$ (b)：** 设 (g) 成立。于是存在 Borel 集 $B\supset A$ 使 $|B\setminus A|=0$。现在
$$
A=B\cap\big(\mathbb{R}\setminus(B\setminus A)\big).
$$
我们知道 $B\in\mathcal{L}$（因为 $B$ 是 Borel 集），且 $\mathbb{R}\setminus(B\setminus A)\in\mathcal{L}$（因为这个集合是一个外测度为 $0$ 的集合的补）。因为 $\mathcal{L}$ 是 $\sigma$-代数，上式蕴涵 $A\in\mathcal{L}$。换句话说，(b) 成立，这完成了 (g) 蕴涵 (b) 的证明。

我们的蕴涵链条现在表明 (b) 到 (g) 全都等价。 $\blacksquare$
:::


::: {.bi}
The proof structure of the seven equivalent conditions is a directed graph, worth drawing
and remembering:
=== 
七条等价条件的证明结构是一张有向图，值得画出来记住：
:::


$$
\text{(a)}\iff\text{(d)}\iff\text{(b)}\iff\text{(c)},\qquad
\text{(b)}\Rightarrow\text{(e)}\Rightarrow\text{(f)}\Rightarrow\text{(g)}\Rightarrow\text{(b)}.
$$

::: {.bi}
(The equivalence (a)$\Leftrightarrow$(d) is the definition and is not proved in the
source.) Three key techniques:
=== 
（(a)$\Leftrightarrow$(d) 是定义，原文不证。）三个关键技巧：
:::

::: {.bi}
**(1) The uniform ending "$\varepsilon$ arbitrarily small $\Longrightarrow$ equals
zero".** The proofs of (b)$\Rightarrow$(c) and (e)$\Rightarrow$(f) have exactly the same
shape: take $\varepsilon=1/n$, obtain a sequence of sets $F_n$ (or $G_n$), then observe
that the target set is contained in **every** $A\setminus F_n$, so its outer measure is
$\le 1/n$ for all $n$ and hence must be $0$. This is the third appearance of the pattern
in this note (the first two being 2.66 and step (2) of 2.65); it should become a reflex.
=== 
**(1) "$\varepsilon$ 任意小 ⟹ 等于零"的统一收尾。** (b)$\Rightarrow$(c) 与 (e)$\Rightarrow$(f) 的证明结构完全相同：把 $\varepsilon$ 取成 $1/n$，得到一列集合 $F_n$（或 $G_n$），然后注意目标集合包含在**每一个** $A\setminus F_n$ 中，故其外测度 $\le 1/n$ 对一切 $n$ 成立，只能为 $0$。这是本节第三次出现这个模式（前两次是 2.66 与 2.65 的 (2)），务必形成条件反射。
:::

::: {.bi}
**(2) Using "$\mathcal{L}$ is a σ-algebra" to glue sets together.** The steps
(d)$\Rightarrow$(b) and (g)$\Rightarrow$(b) do the same thing: write the set $A$ as a
union or intersection of sets already known to lie in $\mathcal{L}$.
$A=B\cup(A\setminus B)$ uses "Borel set $\in\mathcal{L}$" + "null set
$\in\mathcal{L}$" + closure under unions; $A=B\cap(\mathbb{R}\setminus(B\setminus A))$
uses "complement of a null set $\in\mathcal{L}$" + closure under intersections. **Both
identities hold without any hypothesis**: the first decomposes when $B\subset A$, the
second when $B\supset A$.
=== 
**(2) 用 $\mathcal{L}$ 是 $\sigma$-代数来"拼"集合。** (d)$\Rightarrow$(b) 与 (g)$\Rightarrow$(b) 都在做同一件事：把待证集合 $A$ 写成一个已知属于 $\mathcal{L}$ 的集合的并/交。$A=B\cup(A\setminus B)$ 用了"Borel 集 $\in\mathcal{L}$"+"零测集 $\in\mathcal{L}$"+ 对并封闭；$A=B\cap(\mathbb{R}\setminus(B\setminus A))$ 用了"零测集的补 $\in\mathcal{L}$"+ 对交封闭。**注意这两个式子是恒等式，不需要任何假设**：第一个是 $B\subset A$ 时的分解，第二个是 $B\supset A$ 时的分解。
:::

::: {.bi}
**(3) Complements turn approximation from below into approximation from above.**
(b)$\Rightarrow$(e) does one thing only: apply (b) to $\mathbb{R}\setminus A$, obtaining
a closed set $F\subset\mathbb{R}\setminus A$, then take complements to get an open set
$\mathbb{R}\setminus F\supset A$. The error sets $(\mathbb{R}\setminus F)\setminus A$ and
$(\mathbb{R}\setminus A)\setminus F$ are the same set — that identity is the hinge of the
whole step, and it is worth checking by hand:
=== 
**(3) 补集把"从下方逼近"翻成"从上方逼近"。** (b)$\Rightarrow$(e) 只做了一件事：对 $\mathbb{R}\setminus A$ 用 (b)，得到闭集 $F\subset\mathbb{R}\setminus A$，再取补得开集 $\mathbb{R}\setminus F\supset A$。误差集合 $(\mathbb{R}\setminus F)\setminus A$ 与 $(\mathbb{R}\setminus A)\setminus F$ 是同一个集合——这个恒等式是整步的枢纽，建议动手验证：
:::

$$
x\in(\mathbb{R}\setminus F)\setminus A\iff x\notin F,\ x\notin A\iff x\in(\mathbb{R}\setminus A)\setminus F .
$$


::: {.callout .warning head="易错点：(c) 与 (f) 里的&quot;可数&quot;不能换成&quot;有限&quot; / Pitfall: &quot;countable&quot; in (c) and (f) cannot be replaced by &quot;finite&quot;"}
::: {.bi}
(c) says that $A$ is "almost" a countable union of closed sets. If "countable" were
replaced by "finite", the condition would be strictly stronger, and sets such as the
Cantor set would no longer satisfy it (the Cantor set has no interior point, and any
closed set contained in it that does not use infinitely many pieces fails to cover much of
it — a rigorous argument needs the Baire category theorem). Countability is the right
setting for this approximation theory, and it has the same origin as the countable
additivity of Definition 2.54.
=== 
(c) 说 $A$ "几乎"是可数个闭集之并。若换成有限个，条件会严格变强，而且 Cantor 集这类集合就不再满足（Cantor 集没有内点，任何含于它的闭集若不取有限个就难以覆盖它的大部分——严格论证需要 Baire 纲定理）。可数性是这套逼近理论的正确档位，与定义 2.54 的可数可加性同源。
:::

:::


::: {.bi}
Now
=== 
现在可以证明外测度在 Lebesgue 可测集上是测度。
:::



::: {.callout .theorem head="2.72（外测度是 Lebesgue 可测集上的测度 / outer measure is a measure on the Lebesgue measurable sets）"}
::: {.bi}
**(a)** The family $\mathcal{L}$ of Lebesgue measurable subsets of $\mathbb{R}$ is a
σ-algebra on $\mathbb{R}$.
**(b)** Outer measure is a measure on $(\mathbb{R},\mathcal{L})$.
=== 
**(a)** $\mathbb{R}$ 的 Lebesgue 可测子集构成的集合 $\mathcal{L}$ 是 $\mathbb{R}$ 上的 $\sigma$-代数。
**(b)** 外测度是 $(\mathbb{R},\mathcal{L})$ 上的测度。
:::

:::



::: {.callout .proof head="证明 / Proof"}
::: {.bi}
Because (a) and (b) of 2.71 are equivalent, the family $\mathcal{L}$ of Lebesgue measurable
subsets of $\mathbb{R}$ is exactly the family of sets satisfying (b) of 2.71. As noted in
the first paragraph of the proof of 2.71, that family is a σ-algebra on $\mathbb{R}$,
which proves (a).
:::


For the second assertion, let $A_1,A_2,\dots$ be a sequence of pairwise disjoint Lebesgue
measurable sets. By the definition of Lebesgue measurability (2.70), for each
$k\in\mathbb{Z}^{+}$ there is a Borel set $B_k\subset A_k$ with $|A_k\setminus B_k|=0$.
Now

::: {.bi}

=== 
因为 2.71 中 (a) 与 (b) 等价，$\mathbb{R}$ 的 Lebesgue 可测子集构成的集合 $\mathcal{L}$ 就是 2.71 中满足 (b) 的那些集合构成的族。正如 2.71 证明的第一段所指出的，这个族是 $\mathbb{R}$ 上的 $\sigma$-代数，这就证明了 (a)。
:::


为证第二个论断，设 $A_1,A_2,\dots$ 是一列两两不交的 Lebesgue 可测集。由 Lebesgue 可测集的定义（2.70），对每个 $k\in\mathbb{Z}^{+}$ 存在 Borel 集 $B_k\subset A_k$ 使 $|A_k\setminus B_k|=0$。现在
$$
\begin{aligned}
\Big|\bigcup_{k=1}^{\infty}A_k\Big|
&\ge\Big|\bigcup_{k=1}^{\infty}B_k\Big|\\
&=\sum_{k=1}^{\infty}|B_k|\\
&=\sum_{k=1}^{\infty}|A_k|,
\end{aligned}
$$
其中第二行成立是因为 $B_1,B_2,\dots$ 是一列两两不交的 Borel 集且外测度在 Borel 集上是测度（见 2.68）；最后一行成立是因为 $B_k\subset A_k$，且由外测度的次可加性（见 2.8）有
$$
|A_k|=|B_k\cup(A_k\setminus B_k)|\le|B_k|+|A_k\setminus B_k|=|B_k|.
$$
上式与次可加性（见 2.8）合起来蕴涵 $\big|\bigcup_{k=1}^{\infty}A_k\big|=\sum_{k=1}^{\infty}|A_k|$，这完成了 (b) 的证明。 $\blacksquare$
:::


::: {.bi}
The structure of this proof is almost the same as that of 2.68, with one extra layer:
"replace each $A_k$ by its Borel skeleton $B_k$". The core is the two-sided squeeze:
=== 
这个证明的结构与 2.68 几乎一致，只是多了一层"把每个 $A_k$ 换成它的 Borel 骨架 $B_k$"。核心是那个双向夹逼：
:::

::: {.bi}
- $|A_k|\le|B_k|$: from $A_k=B_k\cup(A_k\setminus B_k)$ and 2.8, noting that
$|A_k\setminus B_k|=0$.
- $|B_k|\le|A_k|$: from monotonicity 2.5 (as $B_k\subset A_k$).
=== 
- $|A_k|\le|B_k|$：由 $A_k=B_k\cup(A_k\setminus B_k)$ 与 2.8，注意 $|A_k\setminus B_k|=0$。
- $|B_k|\le|A_k|$：由单调性 2.5（$B_k\subset A_k$）。
:::

::: {.bi}
Hence $|A_k|=|B_k|$: **the null residue contributes nothing to the measure**. This is the
precise form of "the measure of a measurable set is determined by its Borel skeleton". Note
also that the $B_k$ are still pairwise disjoint (as $B_k\subset A_k$ and the $A_k$ are
pairwise disjoint), so 2.68 applies.
=== 
于是 $|A_k|=|B_k|$，**零测残渣对测度没有贡献**。这一点是"可测集的测度只由它的 Borel 骨架决定"的精确表述。同时注意各 $B_k$ 仍两两不交（因为 $B_k\subset A_k$ 且 $A_k$ 两两不交），所以 2.68 可用。
:::



::: {.callout .note head="原文旁注（$\mathcal{L}$ 的极小性 / Note from the source: minimality of $\mathcal{L}$）"}
::: {.bi}
If $A$ is a set of outer measure $0$, then $A$ is Lebesgue measurable (take
$B=\varnothing$ in Definition 2.70). Hence our definition of Lebesgue measurability
implies: the family of Lebesgue measurable sets is the **smallest** σ-algebra on
$\mathbb{R}$ containing all Borel sets and all sets of outer measure $0$. Therefore it is
also the smallest σ-algebra on $\mathbb{R}$ containing all open sets and all sets of outer
measure $0$.
:::


Because outer measure does not even satisfy finite additivity (see 2.18), 2.72(b) implies
that there exist subsets of $\mathbb{R}$ that are not Lebesgue measurable.

::: {.bi}

=== 
若 $A$ 是外测度为 $0$ 的集合，则 $A$ 是 Lebesgue 可测的（在定义 2.70 中取 $B=\varnothing$ 即可）。于是我们对 Lebesgue 可测集的定义蕴涵：Lebesgue 可测集族是 $\mathbb{R}$ 上包含全部 Borel 集与全部外测度为 $0$ 的集合的**最小** $\sigma$-代数。因此 Lebesgue 可测集族也是 $\mathbb{R}$ 上包含全部开集与全部外测度为 $0$ 的集合的最小 $\sigma$-代数。
因为外测度连有限可加性都不满足（见 2.18），2.72(b) 蕴涵存在不是 Lebesgue 可测的 $\mathbb{R}$ 子集。
:::

:::


::: {.bi}
The characterization as a "smallest σ-algebra" is very useful: it translates the
definition of 2.70 into the language of generation. That is,
=== 
"最小 $\sigma$-代数"这个刻画非常有用：它把 2.70 的定义翻译成了"生成"语言。也就是说
:::

$$
\mathcal{L}=\sigma\big(\mathcal{B}\cup\{N:|N|=0\}\big)=\sigma\big(\text{开集}\cup\{N:|N|=0\}\big).
$$
::: {.bi}
This identity says that the Lebesgue σ-algebra is the **completion** of the Borel
σ-algebra with respect to the null sets. Completion means precisely "throw in every subset
of every null set": $\mathcal{B}$ itself does not contain all subsets of null sets (a
subset of the Cantor set need not be Borel), while $\mathcal{L}$ does. That difference is
the only source of $\mathcal{L}\supsetneq\mathcal{B}$.
=== 
这个等式叫 Lebesgue $\sigma$-代数是 Borel $\sigma$-代数关于零测集的**完备化**（completion）。完备化的意思正是"把零测集的一切子集都塞进去"：$\mathcal{B}$ 本身不包含零测集的所有子集（Cantor 集的子集未必是 Borel 集），而 $\mathcal{L}$ 包含。这个差别是 $\mathcal{L}\supsetneq\mathcal{B}$ 的唯一来源。
:::

::: {.bi}
We have so far defined Lebesgue measure as outer measure restricted to the Borel sets (see
2.69). In the mathematical literature the phrase "Lebesgue measure" is sometimes used in
that sense and sometimes in the sense below.
=== 
我们此前把 Lebesgue 测度定义为外测度限制在 Borel 集上（见 2.69）。"Lebesgue 测度"这个词在数学文献中有时按我们此前的定义使用，有时则按下述含义使用。
:::



::: {.callout .definition head="定义 2.73（Lebesgue 测度 / Lebesgue measure）"}
::: {.bi}
**Lebesgue measure** is the measure on $(\mathbb{R},\mathcal{L})$, where $\mathcal{L}$ is
the σ-algebra of Lebesgue measurable subsets of $\mathbb{R}$, that takes each Lebesgue
measurable set to its outer measure.
=== 
**Lebesgue 测度**是 $(\mathbb{R},\mathcal{L})$ 上的测度，其中 $\mathcal{L}$ 是 $\mathbb{R}$ 的 Lebesgue 可测子集构成的 $\sigma$-代数，它把每个 Lebesgue 可测集映到该集的外测度。
:::

:::


::: {.bi}
The two definitions of Lebesgue measure differ only in the **domain** of the measure: is
the σ-algebra the Borel sets or the Lebesgue measurable sets? You can probably tell from
the context which one an author is using. In this book it is stated explicitly unless the
domain is irrelevant.
=== 
两个 Lebesgue 测度的定义只在测度的**定义域**上不同——$\sigma$-代数是 Borel 集还是 Lebesgue 可测集？你也许能从上下文判断出作者用的是哪一个。在本书中，除非定义域无关紧要，否则都会明确指出。
:::

::: {.bi}
If you are reading a mathematical paper and the domain of Lebesgue measure is not
specified, it probably does not matter whether the Borel sets or the Lebesgue measurable
sets are intended (because every Lebesgue measurable set differs from some Borel set by a
set of outer measure $0$, and what happens on a null set is usually irrelevant when
working with measures). Since the sets produced by the usual operations of analysis are
Borel sets, you may safely assume that Lebesgue measure means outer measure on the Borel
sets unless what you are reading explicitly says otherwise.
=== 
如果你在读一篇数学论文而 Lebesgue 测度的定义域没有被指明，那么用 Borel 集还是用 Lebesgue 可测集大概都无所谓（因为每个 Lebesgue 可测集与某个 Borel 集只差一个外测度为 $0$ 的集合，而在处理测度时，零测集上发生的事通常无关紧要）。由于分析学中通常运算所产生的集合都是 Borel 集，你大可以假定 Lebesgue 测度指的是 Borel 集上的外测度，除非你读的东西明确说了别的。
:::



::: {.callout .note head="原文旁注（两种惯例的取舍 / Note from the source: choosing between the two conventions）"}
::: {.bi}
Some textbooks emphasize Lebesgue measurable sets rather than Borel sets, presumably
because of the historical development of the subject rather than because people really use
"Lebesgue measurable sets that are not Borel" very often.
:::


A mathematical paper may also mention a **measurable subset** of $\mathbb{R}$ without
explanation. Unless another σ-algebra is obvious from the context, the author probably
means Borel sets or Lebesgue measurable sets. Again, the choice probably does not matter,
but Borel sets make for cleaner, simpler arguments.

::: {.bi}

=== 
一些教科书强调 Lebesgue 可测集而非 Borel 集，这大概源于这门学科的历史发展，而不是因为人们真的经常使用"非 Borel 的 Lebesgue 可测集"。
一篇数学论文也可能不加解释地提到 $\mathbb{R}$ 的一个**可测子集**。除非上下文中另一个 $\sigma$-代数显而易见，作者大概指的是 Borel 集或 Lebesgue 可测集。同样，这个选择大概无关紧要，但用 Borel 集可以更干净、更简单。
:::

:::


::: {.bi}
Defining Lebesgue measure on the Lebesgue measurable sets does have one small advantage
over defining it on the Borel sets: **every** subset of a set of outer measure $0$ is
Lebesgue measurable, though it need not be a Borel set. However, every natural process
that produces subsets of $\mathbb{R}$ produces Borel sets. So this small advantage rarely
shows up in practice.
=== 
Lebesgue 测度定义在 Lebesgue 可测集上，确实比定义在 Borel 集上有一个小小的优势：外测度为 $0$ 的集合的**每个**子集都是 Lebesgue 可测的，却未必是 Borel 集。然而，任何产生 $\mathbb{R}$ 子集的自然过程产生的都是 Borel 集。所以这个小小的优势在实践中并不常出现。
:::



::: {.callout .tip head="实践建议：默认用 $\mathcal{B}$ / Practical advice: use $\mathcal{B}$ by default"}
::: {.bi}
Almost everything later in this book (integration in Chapter 3, convergence theorems in
Chapter 4, signed measures in Chapter 5) takes place on $(\mathbb{R},\mathcal{B})$. There
are three reasons: first, $\mathcal{B}$ is the natural product of "operations that stay
inside" (continuous functions, limits, countable unions and intersections all remain
inside); second, "$B$ is a Borel set" is shorter to write than "$A$ is Lebesgue
measurable" and needs no handling of null residues each time; third, any theorem that uses
$\mathcal{L}$ (such as 2.81, or some versions of Luzin's theorem) says so explicitly. **The
one exception** is any argument about "subsets of null sets" — there the completeness of
$\mathcal{L}$ is indispensable, or the conclusion is false.
=== 
本书后面（第三章积分、第四章收敛定理、第五章符号测度）几乎全部在 $(\mathbb{R},\mathcal{B})$ 上工作。理由有三：其一，$\mathcal{B}$ 是"运算封闭"的自然产物（连续函数、极限、可数并交都留在里面）；其二，写"$B$ 是 Borel 集"比写"$A$ 是 Lebesgue 可测集"短，且不需要每次处理零测残渣；其三，凡是用到 $\mathcal{L}$ 的定理（如 2.81、Luzin 定理的某些版本），都会明确说明。**唯一的例外**是涉及"零测集的子集"的论证——那里必须用 $\mathcal{L}$ 的完备性，否则结论会假。
:::

:::


## 2D-3 Cantor 集与 Cantor 函数 / The Cantor Set and the Cantor Function

::: {.bi}
Every countable set has outer measure $0$ (see 2.4). A natural question follows: does the
converse hold? In other words, is every set of outer measure $0$ countable? The **Cantor
set** introduced in this subsection answers the question.
=== 
每个可数集的外测度都是 $0$（见 2.4）。一个自然的问题随之而来：逆命题成立吗？换句话说，每个外测度为 $0$ 的集合都可数吗？本小节引入的 **Cantor 集**给出了这个问题的答案。
:::

::: {.bi}
The Cantor set also supplies counterexamples to other plausible conjectures. For instance,
Exercise 17 of this section shows that the sum of two sets of Lebesgue measure $0$ can
have positive Lebesgue measure.
=== 
Cantor 集还为其他一些合理的猜想提供了反例。例如，本节的习题 17 说明两个 Lebesgue 测度为 $0$ 的集合之和可以有正的 Lebesgue 测度。
:::


### 三分构造 / The middle-thirds construction


::: {.callout .definition head="定义 2.74（Cantor 集 / the Cantor set）"}
::: {.bi}
The **Cantor set** $C$ is $[0,1]\setminus\big(\bigcup_{n=1}^{\infty}G_n\big)$, where
$G_1=\big(\frac{1}{3},\frac{2}{3}\big)$ and, for $n>1$, $G_n$ is the union of the "middle
thirds" open intervals of the intervals making up
$[0,1]\setminus\big(\bigcup_{j=1}^{n-1}G_j\big)$.
=== 
**Cantor 集** $C$ 是 $[0,1]\setminus\big(\bigcup_{n=1}^{\infty}G_n\big)$，其中 $G_1=\big(\frac{1}{3},\frac{2}{3}\big)$，而对 $n>1$，$G_n$ 是 $[0,1]\setminus\big(\bigcup_{j=1}^{n-1}G_j\big)$ 的各个区间中的"中间三分之一"开区间之并。
:::

:::


::: {.bi}
One way to picture the Cantor set is this: start from the interval $[0,1]$, then consider
the process that removes, at every step, the middle third open interval of every interval
left over from the previous step. The first step removes
=== 
想象 Cantor 集的一种方式是：从区间 $[0,1]$ 出发，然后考虑这样一个过程——每一步都把上一步剩下的所有区间的中间三分之一开区间挖掉。第一步挖掉
:::

$$
G_1=\Big(\frac{1}{3},\frac{2}{3}\Big).
$$
::: {.bi}
After the first step, what remains is
=== 
第一步之后，剩下
:::

$$
[0,1]\setminus G_1=\Big[0,\frac{1}{3}\Big]\cup\Big[\frac{2}{3},1\Big].
$$
::: {.bi}
So we take the middle third open intervals of $\big[0,\frac{1}{3}\big]$ and
$\big[\frac{2}{3},1\big]$. In other words,
=== 
于是我们取 $\big[0,\frac{1}{3}\big]$ 与 $\big[\frac{2}{3},1\big]$ 的中间三分之一开区间。换句话说，
:::

$$
G_2=\Big(\frac{1}{9},\frac{2}{9}\Big)\cup\Big(\frac{7}{9},\frac{8}{9}\Big).
$$
::: {.bi}
Now
=== 
现在
:::

$$
[0,1]\setminus(G_1\cup G_2)=\Big[0,\frac{1}{9}\Big]\cup\Big[\frac{2}{9},\frac{1}{3}\Big]\cup\Big[\frac{2}{3},\frac{7}{9}\Big]\cup\Big[\frac{8}{9},1\Big].
$$
::: {.bi}
Therefore
=== 
于是
:::

$$
G_3=\Big(\frac{1}{27},\frac{2}{27}\Big)\cup\Big(\frac{7}{27},\frac{8}{27}\Big)\cup\Big(\frac{19}{27},\frac{20}{27}\Big)\cup\Big(\frac{25}{27},\frac{26}{27}\Big).
$$
<!-- 原文抽取有损，公式按上下文重建 -->
::: {.bi}
Continuing: after the $n$-th step there remain $2^n$ closed intervals, each of length
$3^{-n}$; $G_{n+1}$ is obtained by removing the middle third of each of those $2^n$
intervals, so $G_{n+1}$ is a union of $2^n$ open intervals, each of length $3^{-(n+1)}$.
The Cantor set is what is left after all these removals:
=== 
继续下去：第 $n$ 步剩下 $2^n$ 个闭区间，每个长度 $3^{-n}$；$G_{n+1}$ 就是把这 $2^n$ 个区间各自的中间三分之一挖掉，故 $G_{n+1}$ 是 $2^n$ 个开区间之并，每个长度 $3^{-(n+1)}$。Cantor 集就是这一切挖完之后剩下的那部分：
:::

$$
C=[0,1]\setminus\bigcup_{n=1}^{\infty}G_n .
$$

### 三进制表示 / Ternary expansions

::: {.bi}
Ternary expansions provide a useful way of thinking about the Cantor set. Just as
$\frac{1}{10}=0.1=0.09999\ldots$ in decimal, ternary expansions are not unique for
fractions whose denominator is a power of $3$. For example
=== 
三进制表示提供了思考 Cantor 集的一个有用方式。正如十进制表示中 $\frac{1}{10}=0.1=0.09999\ldots$，对于分母是 $3$ 的幂的分数，三进制表示也不唯一。例如
:::

$$
\frac{1}{3}=0.1_3=0.02222\ldots_3,
$$
::: {.bi}
where the subscript $3$ indicates a ternary expansion.
=== 
其中下标 $3$ 表示三进制表示。
:::

::: {.bi}
Note that $G_1$ is the set of those $x\in[0,1]$ whose ternary expansion has digit $1$ in
the **first** position after the point (for numbers with two ternary expansions, this means
that both expansions must have $1$ in the first position). Likewise $G_1\cup G_2$ is the
set of those $x\in[0,1]$ whose ternary expansion has a $1$ in the first or the second
position. And so on. Hence $\bigcup_{n=1}^{\infty}G_n$ is the set of those $x\in[0,1]$
whose ternary expansion has a $1$ in **some** position.
=== 
注意 $G_1$ 是 $[0,1]$ 中那些其三位进制表示在小数点后**第一位**是 $1$ 的数构成的集合（对于那些有两种三进制表示的数，这意味着两种表示的第一位都必须是 $1$）。又 $G_1\cup G_2$ 是 $[0,1]$ 中那些三进制表示在小数点后第一位或第二位是 $1$ 的数构成的集合。依此类推。于是 $\bigcup_{n=1}^{\infty}G_n$ 是 $[0,1]$ 中那些三进制表示在**某一位**出现 $1$ 的数构成的集合。
:::

::: {.bi}
This yields the following description of the Cantor set. In the result below, "a ternary
expansion" means: if a number has two ternary expansions, then it belongs to the Cantor
set if and only if **at least one** of the expansions contains no $1$. For example
$\frac{1}{3}$ (which equals $0.02222\ldots_3$ and also $0.1_3$) and $\frac{2}{3}$ (which
equals $0.2_3$ and also $0.12222\ldots_3$) both lie in the Cantor set.
=== 
由此得到 Cantor 集的如下描述。在下面的结果中，"一个三进制表示"这个说法意味着：若一个数有两种三进制表示，则它属于 Cantor 集当且仅当**至少有一种**表示不含 $1$。例如 $\frac{1}{3}$（它等于 $0.02222\ldots_3$，也等于 $0.1_3$）与 $\frac{2}{3}$（它等于 $0.2_3$，也等于 $0.12222\ldots_3$）都在 Cantor 集中。
:::



::: {.callout .theorem head="2.75（Cantor 集的三进制描述 / ternary description of the Cantor set）"}
::: {.bi}
The Cantor set $C$ is the set of those $x\in[0,1]$ that have a ternary expansion
containing only $0$ and $2$.
=== 
Cantor 集 $C$ 是 $[0,1]$ 中那些具有"只含 $0$ 与 $2$ 的三进制表示"的数构成的集合。
:::

:::


::: {.bi}
The description holds because "the $k$-th ternary digit is $1$" is exactly equivalent to
"the number is removed at step $k$": removing the middle third removes precisely the
numbers whose $k$-th ternary digit is $1$. Hence "never removed" means "no digit is $1$",
i.e. every digit is $0$ or $2$.
=== 
这个描述之所以成立，是因为"三进制第 $k$ 位是 $1$"恰好等价于"在第 $k$ 步被挖掉"：挖掉中间三分之一，正是把三进制第 $k$ 位取 $1$ 的那些数剔除。于是"从未被挖掉"就等于"每一位都不是 $1$"，即每一位只能是 $0$ 或 $2$。
:::



::: {.callout .note head="原文旁注（三个值得记住的事实 / Note from the source: three facts worth remembering）"}
::: {.bi}

:::

- **An open problem**: it is not known whether every number in the Cantor set is either
rational or transcendental (i.e. not the root of any polynomial with integer
coefficients).
- **Endpoints**: both endpoints of every interval in every $G_n$ lie in the Cantor set.
However, many elements of the Cantor set are not endpoints of any interval in any $G_n$.
For example, Exercise 14 asks you to prove that $\frac{1}{4}$ and $\frac{9}{13}$ lie in the
Cantor set; neither is an endpoint of any interval in any $G_n$.
- **An irrational example**: one irrational number in the Cantor set is

::: {.bi}

=== 

:::

- **未解问题**：Cantor 集中的每个数是否要么是有理数、要么是超越数（即不是任何整系数多项式的根），目前未知。
- **端点**：每个 $G_n$ 中每个区间的两个端点都在 Cantor 集中。然而 Cantor 集的许多元素并不是任何 $G_n$ 中任何区间的端点。例如习题 14 要求你证明 $\frac{1}{4}$ 与 $\frac{9}{13}$ 在 Cantor 集中；这两个数都不是任何 $G_n$ 中任何区间的端点。
- **一个无理数例子**：Cantor 集中的一个无理数是
$$
\sum_{n=1}^{\infty}\frac{2}{3^{n!}} .
$$
<!-- 原文抽取有损，公式按上下文重建 -->
它的三进制表示是 $0.220200\ldots_3$——第 $n!$ 位为 $2$、其余位为 $0$，故只含 $0$ 与 $2$，因而属于 $C$；又因其三进制展开不循环，它不是有理数。
:::


### Cantor 集的三条基本性质 / Three basic properties of the Cantor set

::: {.bi}
The next result collects some elementary properties of the Cantor set.
=== 
下一个结果给出 Cantor 集的若干初等性质。
:::



::: {.callout .theorem head="2.76（$C$ 是闭集、测度为 $0$、不含非平凡区间 / $C$ is closed, has measure $0$, contains no nontrivial interval）"}
::: {.bi}
**(a)** The Cantor set is a closed subset of $\mathbb{R}$.
**(b)** The Cantor set has Lebesgue measure $0$.
**(c)** The Cantor set contains no interval with more than one element.
=== 
**(a)** Cantor 集是 $\mathbb{R}$ 的闭子集。
**(b)** Cantor 集的 Lebesgue 测度为 $0$。
**(c)** Cantor 集不含任何多于一个元素的区间。
:::

:::



::: {.callout .proof head="证明 / Proof"}
::: {.bi}
Every set $G_n$ used in the definition of the Cantor set is a union of open intervals.
Hence every $G_n$ is open. Hence $\bigcup_{n=1}^{\infty}G_n$ is open, so its complement is
closed. The Cantor set equals
$[0,1]\cap\big(\mathbb{R}\setminus\bigcup_{n=1}^{\infty}G_n\big)$, an intersection of two
closed sets. Hence the Cantor set is closed, which proves (a).
:::


Induction on $n$ shows that every $G_n$ is a union of $2^{n-1}$ pairwise disjoint open
intervals, each of length $\frac{1}{3^{n}}$. Hence $|G_n|=\frac{2^{n-1}}{3^{n}}$. The sets
$G_1,G_2,\dots$ are pairwise disjoint. Thus

::: {.bi}

=== 
Cantor 集定义中使用的每个集合 $G_n$ 都是开区间之并。故每个 $G_n$ 是开集。故 $\bigcup_{n=1}^{\infty}G_n$ 是开集，从而其补集是闭集。Cantor 集等于 $[0,1]\cap\big(\mathbb{R}\setminus\bigcup_{n=1}^{\infty}G_n\big)$，这是两个闭集之交。故 Cantor 集是闭集，这完成了 (a) 的证明。
:::


对 $n$ 归纳可知，每个 $G_n$ 是 $2^{n-1}$ 个两两不交开区间之并，每个区间的长度都是 $\frac{1}{3^{n}}$。故 $|G_n|=\frac{2^{n-1}}{3^{n}}$。集合 $G_1,G_2,\dots$ 两两不交。于是
$$
\begin{aligned}
\Big|\bigcup_{n=1}^{\infty}G_n\Big|
&=\frac{1}{3}+\frac{2}{9}+\frac{4}{27}+\cdots\\
&=\frac{1}{3}\Big(1+\frac{2}{3}+\frac{4}{9}+\cdots\Big)\\
&=\frac{1}{3}\cdot\frac{1}{1-\frac{2}{3}}\\
&=1 .
\end{aligned}
$$
<!-- 原文抽取有损，公式按上下文重建 -->
于是 Cantor 集——它等于 $[0,1]\setminus\bigcup_{n=1}^{\infty}G_n$——的 Lebesgue 测度为 $1-1$［由 2.57(b)］。换句话说，Cantor 集的 Lebesgue 测度为 $0$，这完成了 (b) 的证明。

Lebesgue 测度为 $0$ 的集合不可能包含多于一个元素的区间。故 (b) 蕴涵 (c)。 $\blacksquare$
:::


::: {.bi}
Three remarks, since each of these three lines of proof contains more than meets the eye:
=== 
三点补充，因为这三行证明每一行都比看上去更有内容：
:::

::: {.bi}
**(1) Why the geometric series equals exactly $1$.**
$\sum_{n\ge1}2^{n-1}/3^n=\frac13\sum_{n\ge0}(2/3)^n=\frac13\cdot\frac{1}{1-2/3}=1$. That
$1$ is no accident: it says that the total length removed equals the length of the original
interval. So the remaining set has measure $0$ — yet it is not empty, and in fact not
even countable (2.80). This is the most counterintuitive feature of the Cantor set: **its
length is zero while its cardinality equals that of $\mathbb{R}$**.
=== 
**(1) 几何级数为什么恰好等于 $1$。** $\sum_{n\ge1}2^{n-1}/3^n=\frac13\sum_{n\ge0}(2/3)^n=\frac13\cdot\frac{1}{1-2/3}=1$。这个"$1$"不是巧合：它说的是"挖掉的总长度恰好等于原区间长度"。于是剩下的集合测度为 $0$——但它并不空，甚至不可数（2.80）。这是 Cantor 集最反直觉的地方：**长度为零，基数却与 $\mathbb{R}$ 相同**。
:::

::: {.bi}
**(2) The subtractivity of a measure (2.57(b)) is used here.** $\bigcup_n G_n$ is a Borel
set (a countable union of open sets) and $[0,1]$ is a Borel set, so 2.57(b) is legitimate.
Misusing the "subtractivity" of outer measure here would invalidate the argument — exactly
the error that the warning at the start of this section guards against. Note the logical
order: 2.68 (outer measure is a measure on $\mathcal{B}$) must come first, before
subtracting $\bigcup_n G_n$ from $[0,1]$.
=== 
**(2) 这里用到了 2.57(b)，即"测度"的可减性。** $\bigcup_n G_n$ 是 Borel 集（开集的可数并），$[0,1]$ 也是 Borel 集，所以 $C$ 是 Borel 集，2.57(b) 合法。若这里误用外测度的"可减性"，论证就无效——这正是本节开头那句警告要防的错误。注意此处的逻辑次序：我们必须先有 2.68（外测度在 $\mathcal{B}$ 上是测度），才能对 $[0,1]$ 与 $\bigcup_n G_n$ 做减法。
:::

::: {.bi}
**(3) The proof of (c) is one sentence long but cannot be omitted.** "A set of measure $0$
contains no nontrivial interval" rests on "a nontrivial interval has positive measure": if
$I$ is an interval containing $a<b$, then $I\supset[a,b]$ and $|[a,b]|=b-a>0$. So $|I|>0$
and $C$ cannot contain $I$. This property says the Cantor set is **full of holes**: it is
not dense in any open interval (on the contrary, its complement is dense in $[0,1]$). A set
can be simultaneously uncountable, nowhere dense, and of measure zero — the coincidence of
these three facts is the starting point of fractal geometry.
=== 
**(3) (c) 的证明一句话但不能省。** "测度为 $0$ 的集合不含非平凡区间"依赖于"非平凡区间有正测度"：若 $I$ 是含 $a<b$ 的区间，则 $I\supset[a,b]$，而 $|[a,b]|=b-a>0$。所以 $|I|>0$，$C$ 不可能包含 $I$。这条性质说明 Cantor 集**到处是洞**：它在任何开区间里都不稠密（相反，它的补集在 $[0,1]$ 中稠密）。一个集合可以既不可数、又无处稠密、又测度为零——这三件事同时成立，正是分形几何的起点。
:::


### Cantor 函数 / The Cantor function

::: {.bi}
We can now define a remarkable function.
=== 
现在我们可以定义一个惊人的函数。
:::



::: {.callout .definition head="定义 2.77（Cantor 函数 / the Cantor function）"}
::: {.bi}
The **Cantor function** $\Lambda:[0,1]\to[0,1]$ is defined by converting ternary
expansions into binary expansions, as follows:
:::

- If $x\in C$, then $\Lambda(x)$ is computed from the **unique** ternary expansion of $x$
containing only $0$ and $2$: replace every $2$ by $1$, then read the resulting string as a
binary number.
- If $x\in[0,1]\setminus C$, then $\Lambda(x)$ is computed from some ternary expansion of
$x$: truncate after the **first** $1$, replace every $2$ before that first $1$ by $1$, then
read the resulting string as a binary number.

::: {.bi}

=== 
**Cantor 函数** $\Lambda:[0,1]\to[0,1]$ 的定义方式是：把三进制表示转换为二进制表示，具体如下：
:::

- 若 $x\in C$，则 $\Lambda(x)$ 由 $x$ 的**唯一**只含 $0$ 与 $2$ 的三进制表示算出：把每个 $2$ 换成 $1$，再把所得的串解释为二进制数。
- 若 $x\in[0,1]\setminus C$，则 $\Lambda(x)$ 由 $x$ 的某个三进制表示算出：在**第一个** $1$ 之后截断，把第一个 $1$ 之前的每个 $2$ 换成 $1$，再把所得的串解释为二进制数。
:::


::: {.bi}
The two branches of this definition must be read together to see that it is well defined:
=== 
这个定义的两分支必须配合起来看，才能看出它是良定的（well defined）：
:::

::: {.bi}
- For $x\in C$, is the ternary expansion **unique**? If $x$ has two ternary expansions, one
ends in all $2$'s and the other in all $0$'s (e.g. $0.0222\ldots_3=0.1_3$). But an
expansion containing a $1$ cannot be used for a point of $C$, so both expansions must
contain only $0,2$; that can happen only in endpoint cases such as $x=0$ or $x=1$, where
the two expansions coincide. Hence for $x\in C$ the expansion using only $0,2$ is unique.
- For $x\notin C$, at least one ternary digit of $x$ equals $1$ (by the complement
description in 2.75). Truncating at the **first** $1$: does this depend on the expansion
chosen? If $x$ has two expansions, they are $0.\ldots d\,0222\ldots$ and
$0.\ldots d\,1000\ldots$ (for some digit $d$). The position of the first $1$ may differ,
but one checks that the truncated strings (after replacing $2$ by $1$) give the same binary
number — this is the binary non-uniqueness $0.0111\ldots_2=0.1000\ldots_2$ at work. Hence
$\Lambda$ is well defined.
=== 
- 对 $x\in C$，三进制表示**唯一**吗？若 $x$ 有两种三进制表示，那么其中一种以全 $2$ 结尾、另一种以全 $0$ 结尾（如 $0.0222\ldots_3=0.1_3$）。但含 $1$ 的表示不能用于 $C$ 中的点，所以两种表示都必须只含 $0,2$——这只可能发生在 $x=0$（$0.000\ldots$）或 $x=1$（$0.222\ldots$）这类端点情形，而它们的"两种表示"其实相同。故对 $x\in C$，只含 $0,2$ 的表示唯一。
- 对 $x\notin C$，$x$ 的三进制表示中至少有一位是 $1$（由 2.75 的补集描述）。取**第一个** $1$ 的位置截断，这个操作与"选哪一种三进制表示"无关吗？若 $x$ 有两种表示，则它们是 $0.\ldots d\,0222\ldots$ 与 $0.\ldots d\,1000\ldots$（其中 $d$ 是某位）。两种表示中第一个 $1$ 的位置可能不同，但可以验证截断后的串（把 $2$ 换成 $1$ 之后）给出同一个二进制数——这正是"$0.0111\ldots_2=0.1000\ldots_2$"的二进制非唯一性在起作用。所以 $\Lambda$ 良定。
:::



::: {.callout .example head="例 2.78（Cantor 函数的取值 / values of the Cantor function）"}
::: {.bi}

:::

- $\Lambda(0.0202_3)=0.0101_2$; in other words,
$\Lambda\big(\frac{20}{81}\big)=\frac{5}{16}$.
- $\Lambda(0.220121_3)=0.1101_2$; in other words,
$\Lambda\big(\frac{664}{729}\big)=\frac{13}{16}$.
- Let $x\in\big(\frac{1}{3},\frac{2}{3}\big)$. Then $x\notin C$, since $x$ is removed at the
first step of the construction. Every ternary expansion of $x$ begins with $0.1$. So we
truncate and read $0.1$ as a binary number, obtaining $\frac{1}{2}$. Hence the Cantor
function $\Lambda$ equals $\frac{1}{2}$ on all of $\big(\frac{1}{3},\frac{2}{3}\big)$.
- Let $x\in\big(\frac{7}{9},\frac{8}{9}\big)$. Then $x\notin C$, since $x$ is removed at the
second step. Every ternary expansion of $x$ begins with $0.21$. So we truncate, replace
$2$ by $1$, and read $0.11$ as a binary number, obtaining $\frac{3}{4}$. Hence $\Lambda$
equals $\frac{3}{4}$ on all of $\big(\frac{7}{9},\frac{8}{9}\big)$.
- The source reproduces the graph of the Cantor function over the intervals produced by
the first three steps: a horizontal segment of height $\frac12$ over $G_1$, horizontal
segments of height $\frac14$ and $\frac34$ over the two intervals of $G_2$, and segments of
height $\frac18,\frac38,\frac58,\frac78$ over the four intervals of $G_3$, with the
remaining parts joined by ever steeper "steps". The picture is commonly called the devil's
staircase: it is continuous, increasing, rises from $0$ to $1$, is constant inside each
step, and (as shown later) has derivative $0$ almost everywhere on $C$.

::: {.bi}

=== 

:::

- $\Lambda(0.0202_3)=0.0101_2$；换句话说，$\Lambda\big(\frac{20}{81}\big)=\frac{5}{16}$。
- $\Lambda(0.220121_3)=0.1101_2$；换句话说，$\Lambda\big(\frac{664}{729}\big)=\frac{13}{16}$。
- 设 $x\in\big(\frac{1}{3},\frac{2}{3}\big)$。则 $x\notin C$，因为 $x$ 在 Cantor 集定义的第一步就被挖掉了。$x$ 的每个三进制表示都以 $0.1$ 开头。于是我们截断，并把 $0.1$ 解释为二进制数，得到 $\frac{1}{2}$。故 Cantor 函数 $\Lambda$ 在区间 $\big(\frac{1}{3},\frac{2}{3}\big)$ 上恒取值 $\frac{1}{2}$。
- 设 $x\in\big(\frac{7}{9},\frac{8}{9}\big)$。则 $x\notin C$，因为 $x$ 在 Cantor 集定义的第二歩就被挖掉了。$x$ 的每个三进制表示都以 $0.21$ 开头。于是我们截断，把 $2$ 换成 $1$，并把 $0.11$ 解释为二进制数，得到 $\frac{3}{4}$。故 Cantor 函数 $\Lambda$ 在区间 $\big(\frac{7}{9},\frac{8}{9}\big)$ 上恒取值 $\frac{3}{4}$。
- 原文此处附有 Cantor 函数在前三步所产生区间上的图像：在 $G_1$ 上是高度 $\frac12$ 的水平线段，在 $G_2$ 的两个区间上是高度 $\frac14$ 与 $\frac34$ 的水平线段，在 $G_3$ 的四个区间上是高度 $\frac18,\frac38,\frac58,\frac78$ 的水平线段，其余部分由越来越陡的"台阶"连接。这个图像俗称"魔鬼阶梯"（devil's staircase）：它连续、递增、从 $0$ 升到 $1$，却在每个台阶内部恒定，且（如后文所示）在 $C$ 上几乎处处导数为 $0$。
:::


::: {.bi}
The first two items can be checked by hand, and it is worth computing at least the first:
$\frac{20}{81}=0\cdot\frac13+\frac29+0\cdot\frac1{27}+\frac2{81}$, so the ternary expansion
is $0.0202_3$; replacing $2$ by $1$ gives
$0.0101_2=0+\frac14+0+\frac1{16}=\frac{5}{16}$. The second is similar:
$0.220121_3=\frac23+\frac29+0+\frac1{81}+\frac2{243}+\frac1{729}=\frac{664}{729}$, while
$0.1101_2=\frac12+\frac14+0+\frac1{16}=\frac{13}{16}$.
=== 
前两条可以手工验证，建议至少算一遍第一条：$\frac{20}{81}=0\cdot\frac13+\frac29+0\cdot\frac1{27}+\frac2{81}$，故三进制为 $0.0202_3$；把 $2$ 换成 $1$ 得 $0.0101_2=0+\frac14+0+\frac1{16}=\frac{5}{16}$。第二条同理：$0.220121_3=\frac23+\frac29+0+\frac1{81}+\frac2{243}+\frac1{729}=\frac{664}{729}$，而 $0.1101_2=\frac12+\frac14+0+\frac1{16}=\frac{13}{16}$。
:::

::: {.bi}
The last two items reveal the most important feature of the Cantor function: **it is
locally constant on the complement of the Cantor set**. The set $[0,1]\setminus C$ is open,
each of its component intervals has length $3^{-n}$, and $\Lambda$ is constant on each of
them; those constants are exactly the binary rationals $\{k/2^n\}$. Hence all of the
"ascent" of $\Lambda$ happens on the Cantor set — a set of measure zero. This also explains
why $\Lambda$ is continuous but **not** absolutely continuous: it compresses all of its
increment into a null set (compare [501 全变差](501-全变差.html) and [503 Radon–Nikodym 定理](503-Radon–Nikodym-定理.html): $\Lambda$
is the distribution function of a singular measure).
=== 
后两条揭示了 Cantor 函数最重要的特征：**它在 Cantor 集的补集上局部恒定**。$[0,1]\setminus C$ 是开集，每个构成区间的长度是 $3^{-n}$，而 $\Lambda$ 在其上取常值；这些常值恰好是 $\{k/2^n\}$ 这种二进制有理数。于是 $\Lambda$ 的"全部上升"都发生在 Cantor 集上——一个测度为零的集合。这也解释了为什么 $\Lambda$ 是连续但**不是**绝对连续的：它把全部增量压缩到一个零测集上（参见 [501 全变差](501-全变差.html) 与 [503 Radon–Nikodym 定理](503-Radon–Nikodym-定理.html)：$\Lambda$ 是奇异测度的分布函数）。
:::

::: {.bi}
As the next result shows, the Cantor function nevertheless maps $[0,1]$ **onto** $[0,1]$ in
some mysterious way, even though it is constant on every open interval of the complement of
the Cantor set — see the picture in Example 2.78.
=== 
正如下一个结果所示，Cantor 函数以某种神秘的方式竟然把 $[0,1]$ **映满** $[0,1]$，尽管它在 Cantor 集补集的每个开区间上都是常数——见例 2.78 的图像。
:::



::: {.callout .theorem head="2.79（Cantor 函数 / the Cantor function）"}
::: {.bi}
The Cantor function $\Lambda$ is a continuous, increasing function from $[0,1]$ onto
$[0,1]$. Furthermore, $\Lambda(C)=[0,1]$.
=== 
Cantor 函数 $\Lambda$ 是 $[0,1]$ 到 $[0,1]$ 上的连续、递增函数。此外，$\Lambda(C)=[0,1]$。
:::

:::



::: {.callout .proof head="证明 / Proof"}
::: {.bi}
We first prove that $\Lambda(C)=[0,1]$. Let $y\in[0,1]$. In the binary expansion of $y$,
replace every $1$ by $2$ and read the resulting string in base $3$, obtaining a number
$x\in[0,1]$. Since $x$ has a ternary expansion containing only $0$ and $2$, $x$ belongs to
the Cantor set $C$. The definition of the Cantor function shows that $\Lambda(x)=y$. Hence
$y\in\Lambda(C)$, so $\Lambda(C)=[0,1]$, as desired.
:::


Some careful thought about the meaning of ternary and binary expansions, and about the
definition of the Cantor function, shows that $\Lambda$ is increasing. This step is left to
the reader.

If $x\in[0,1]\setminus C$, then $\Lambda$ is constant on some open interval containing
$x$, so $\Lambda$ is continuous at $x$. If $x\in C$, then again some careful thought about
ternary and binary expansions shows that $\Lambda$ is continuous at $x$.

Alternatively, skip the previous paragraph and note that an increasing function on $[0,1]$
whose range equals $[0,1]$ is automatically continuous (though you should think about why).

::: {.bi}

=== 
我们先证 $\Lambda(C)=[0,1]$。为此设 $y\in[0,1]$。在 $y$ 的二进制表示中，把每个 $1$ 换成 $2$，再把所得的串按三进制解释，得到一个数 $x\in[0,1]$。因为 $x$ 有一个只含 $0$ 与 $2$ 的三进制表示，故 $x$ 属于 Cantor 集 $C$。Cantor 函数的定义表明 $\Lambda(x)=y$。故 $y\in\Lambda(C)$。于是 $\Lambda(C)=[0,1]$，正如所愿。
:::


对三进制与二进制表示的含义、以及 Cantor 函数的定义作一些细致的思考，可以看出 $\Lambda$ 是递增函数。这一步留给读者。

若 $x\in[0,1]\setminus C$，则 Cantor 函数 $\Lambda$ 在某个包含 $x$ 的开区间上是常数，故 $\Lambda$ 在 $x$ 处连续。若 $x\in C$，那么同样对三进制与二进制表示作一些细致的思考可以说明 $\Lambda$ 在 $x$ 处连续。

另一种做法是跳过上面这一段，注意 $[0,1]$ 上值域等于 $[0,1]$ 的递增函数自动连续（不过你应当想想这是为什么）。 $\blacksquare$
:::


::: {.bi}
The source leaves the two steps "increasing" and "continuous on $C$" to the reader. By the
conventions of this vault, the complete arguments are supplied below, with no gaps left.
=== 
原文把"递增"与"在 $C$ 上连续"两步留给读者。按本库的规矩，这里补出完整论证，不留空档。
:::



::: {.callout .proof head="补注：$\Lambda$ 递增（逐位比较 / Addendum: $\Lambda$ is increasing (digitwise comparison)）"}
::: {.bi}
First write $\Lambda$ as an explicit formula in digits. Let the ternary digits of
$x\in[0,1]$ be $a_1a_2\ldots\in\{0,1,2\}^{\mathbb{Z}^{+}}$ (take the expansion that does not
end in all $2$'s; the only exception is $x=1$, where $0.222\ldots_3$ is used). Put
=== 
先把 $\Lambda$ 写成一个显式的数字公式。设 $x\in[0,1]$ 的三进制数字为 $a_1a_2\ldots\in\{0,1,2\}^{\mathbb{Z}^{+}}$（取那个不以全 $2$ 结尾的展开；只对 $x=1$ 例外，此时用 $0.222\ldots_3$）。令
$$
p(x)=\min\{k: a_k=1\}
$$
（若不存在则记 $p(x)=\infty$）。则
$$
\Lambda(x)=
\begin{cases}
\displaystyle\sum_{k<p(x)}\frac{a_k}{2}\,2^{-k}+2^{-p(x)}, & p(x)<\infty,\\[8pt]
\displaystyle\sum_{k=1}^{\infty}\frac{a_k}{2}\,2^{-k}, & p(x)=\infty .
\end{cases}
$$
这正是定义 2.77：在第一个 $1$ 处截断（把该 $1$ 记为二进制的 $1$，贡献 $2^{-p}$），其前各位把 $2$ 换成 $1$（即乘 $\tfrac12$ 后当二进制位），其后各位丢弃。对 $x\in C$ 有 $p(x)=\infty$，此时把所有 $2$ 换成 $1$。
:::


现在设 $0\le x<x'$。取两者的展开，设 $k$ 是第一个使 $a_k\neq b_k$ 的位置（$x<x'$ 保证 $a_k<b_k$；若某个展开是另一个的前缀则须用非全 $2$ 的规范展开，此时可验证同样有 $a_k<b_k$）。记公共前缀决定的二进制度量为
$$
P=\sum_{j<k}\frac{a_j}{2}\,2^{-j}=\sum_{j<k}\frac{b_j}{2}\,2^{-j}.
$$
分三种情形。
**情形 A：存在 $j<k$ 使 $a_j=1$。** 则 $b_j=1$ 且 $j=p(x)=p(x')$（公共前缀相同，第一个 $1$ 的位置相同）。由上面的公式，$\Lambda(x)$ 与 $\Lambda(x')$ 都只由公共前缀决定，故 $\Lambda(x)=\Lambda(x')$。
**情形 B：$k$ 之前无 $1$，且 $a_k=1$。** 则 $p(x)=k$，故 $\Lambda(x)=P+2^{-k}$。又 $b_k>a_k=1$ 迫使 $b_k=2$，其贡献 $b_k/2\cdot 2^{-k}=2^{-k}$，故 $\Lambda(x')\ge P+2^{-k}=\Lambda(x)$。
**情形 C：$k$ 之前无 $1$，且 $a_k=0$。** 此时 $b_k\in\{1,2\}$。一方面，$x$ 在 $k$ 位之后（在遇到第一个 $1$ 之前）每位至多贡献 $2^{-j}$，故
$$
\Lambda(x)\le P+\sum_{j>k}2^{-j}=P+2^{-k}.
$$
另一方面，若 $b_k=1$ 则 $\Lambda(x')=P+2^{-k}$，若 $b_k=2$ 则 $\Lambda(x')\ge P+2\cdot 2^{-k}>P+2^{-k}$。两种子情形都有 $\Lambda(x')\ge P+2^{-k}\ge\Lambda(x)$。

三种情形穷尽了 $a_k<b_k\in\{0,1,2\}$ 的全部可能，故 $\Lambda$ 递增。 $\blacksquare$
:::



::: {.callout .proof head="补注：$\Lambda$ 连续（用&quot;递增 + 满射&quot;的捷径 / Addendum: $\Lambda$ is continuous (increasing plus surjective)）"}
::: {.bi}
Let $f:[0,1]\to[0,1]$ be increasing (not necessarily strictly) with $f([0,1])=[0,1]$. Then
$f$ is continuous. Suppose not: say $f$ is discontinuous at some $x_0$. Since $f$ is
increasing, the one-sided limits $f(x_0^-)=\sup_{x<x_0}f(x)$ and
$f(x_0^+)=\inf_{x>x_0}f(x)$ exist, with $f(x_0^-)\le f(x_0)\le f(x_0^+)$; discontinuity
means that one of these inequalities is strict.
:::


If $f(x_0^-)<f(x_0)$, choose $y$ with $f(x_0^-)<y<f(x_0)$. For $x<x_0$ we have
$f(x)\le f(x_0^-)<y$, and for $x\ge x_0$ we have $f(x)\ge f(x_0)>y$. Hence
$y\notin f([0,1])$, contradicting surjectivity.

If $f(x_0^+)>f(x_0)$, similarly choose $f(x_0)<y<f(x_0^+)$; then $f(x)\le f(x_0)<y$ for
$x\le x_0$ and $f(x)\ge f(x_0^+)>y$ for $x>x_0$, so $y$ is not attained, a contradiction.

Hence $f$ is continuous.

::: {.bi}

=== 
设 $f:[0,1]\to[0,1]$ 递增（不必严格）且 $f([0,1])=[0,1]$。断言 $f$ 连续。反设 $f$ 在某点 $x_0$ 不连续。因 $f$ 递增，左右极限 $f(x_0^-)=\sup_{x<x_0}f(x)$ 与 $f(x_0^+)=\inf_{x>x_0}f(x)$ 都存在，且 $f(x_0^-)\le f(x_0)\le f(x_0^+)$，不连续意味着其中一个不等式严格。
若 $f(x_0^-)<f(x_0)$，取 $y$ 使 $f(x_0^-)<y<f(x_0)$。对 $x<x_0$ 有 $f(x)\le f(x_0^-)<y$；对 $x\ge x_0$ 有 $f(x)\ge f(x_0)>y$。故 $y\notin f([0,1])$，与满射矛盾。
若 $f(x_0^+)>f(x_0)$，同理取 $f(x_0)<y<f(x_0^+)$，则 $x\le x_0$ 时 $f(x)\le f(x_0)<y$，$x>x_0$ 时 $f(x)\ge f(x_0^+)>y$，故 $y$ 不被取到，矛盾。
因此 $f$ 连续。 $\blacksquare$
:::

:::


::: {.bi}
This "increasing + surjective implies continuous" argument is worth remembering, because
it dispatches the continuity in 2.79 in one step and completely bypasses the technical
discussion of ternary and binary expansions. It also shows that **the Cantor function is
continuous not because its construction is smooth, but because it has no room to jump** —
the range is already full, so any jump would leave a value unattained.
=== 
这个"递增 + 满射 ⟹ 连续"的论证值得记住，因为它把 2.79 的连续性一步搞定，完全绕开了对三进制/二进制表示的技术性讨论。它同时也说明：**Cantor 函数之所以连续，不是因为它的构造多光滑，而是因为它没有"跳过去"的余地**——值域已经被填满，任何跳跃都会留下一个取不到的值。
:::



::: {.callout .theorem head="2.80（$C$ 不可数 / $C$ is uncountable）"}
::: {.bi}
The Cantor set is uncountable.
=== 
Cantor 集是不可数的。
:::

:::



::: {.callout .proof head="证明 / Proof"}
::: {.bi}
If $C$ were countable, then $\Lambda(C)$ would be countable. But 2.79 shows that
$\Lambda(C)$ is uncountable (it equals $[0,1]$).
=== 
若 $C$ 可数，则 $\Lambda(C)$ 可数。然而 2.79 表明 $\Lambda(C)$ 不可数（它等于 $[0,1]$）。 $\blacksquare$
:::

:::


::: {.bi}
The proof takes two lines, but note that it uses two facts at once: $\Lambda(C)=[0,1]$
(surjectivity, 2.79) and "$[0,1]$ is uncountable" (2.17 of [101 外测度](101-外测度.html)). This is the
modern version of Cantor's original argument: Cantor used a ternary diagonal argument,
whereas here we pass through a continuous surjection.
=== 
证明两行，但请注意它同时用到了两件事：$\Lambda(C)=[0,1]$（满射，2.79）与"$[0,1]$ 不可数"（[101 外测度](101-外测度.html) 中的 2.17）。这个论证是 Cantor 原始论证的现代版本：Cantor 本人用的是三进制对角线法，而这里借道一个连续满射。
:::



::: {.callout .warning head="易错点：测度为零 $\neq$ 可数 / Pitfall: measure zero is not the same as countable"}
::: {.bi}
2.76(b) says $|C|=0$, while 2.80 says $C$ is uncountable. Together: **a null set can be
uncountable**. This answers the question posed at the start of the subsection and refutes
the natural conjecture "outer measure zero $\Leftrightarrow$ countable". Moreover, $C$ has
the same cardinality as $\mathbb{R}$ (since $C\subset\mathbb{R}$ and $\Lambda:C\to[0,1]$
is onto), so a null set can be "as large as all of $\mathbb{R}$". Being "small" in measure
theory and being "small" in set theory are two completely different notions; this note is
where they part ways.
=== 
2.76(b) 说 $|C|=0$，2.80 说 $C$ 不可数。合起来：**零测集可以是不可数集**。这直接回答了本小节开头的问题，也推翻了"外测度为零 $\Leftrightarrow$ 可数"这个自然猜想。进一步地，$C$ 的基数与 $\mathbb{R}$ 相同（因为 $C\subset\mathbb{R}$ 且 $\Lambda:C\to[0,1]$ 满射），所以"零测集"可以"和整个 $\mathbb{R}$ 一样多"。测度论的"小"与集合论的"小"是两个完全不同的概念，本篇是它们分道扬镳的地方。
:::

:::


::: {.bi}
As the next result shows, the Cantor function also demonstrates that even a continuous
function can map a set of Lebesgue measure $0$ to a nonmeasurable set.
=== 
正如下一个结果所示，Cantor 函数还说明：即使是连续函数，也能把 Lebesgue 测度为 $0$ 的集合映成不可测集。
:::



::: {.callout .theorem head="2.81（Lebesgue 可测集的连续像可以不可测 / a continuous image of a Lebesgue measurable set can be nonmeasurable）"}
::: {.bi}
There exists a Lebesgue measurable set $A\subset[0,1]$ such that $|A|=0$ while
$\Lambda(A)$ is not Lebesgue measurable.
=== 
存在 Lebesgue 可测集 $A\subset[0,1]$，使得 $|A|=0$ 而 $\Lambda(A)$ 不是 Lebesgue 可测集。
:::

:::



::: {.callout .proof head="证明 / Proof"}
::: {.bi}
Take a subset $E$ of $[0,1]$ that is not Lebesgue measurable (the existence of such a set
comes from the discussion after 2.72). Let
=== 
取 $[0,1]$ 的一个不是 Lebesgue 可测的子集 $E$（这样的集合的存在性来自 2.72 之后的讨论）。令
$$
A=C\cap\Lambda^{-1}(E).
$$
则 $|A|=0$，因为 $A\subset C$ 且 $|C|=0$（由 2.76）。于是 $A$ 是 Lebesgue 可测的，因为 $\mathbb{R}$ 的每个 Lebesgue 测度为 $0$ 的子集都是 Lebesgue 可测的。
因为 $\Lambda$ 把 $C$ 映满 $[0,1]$（见 2.79），我们有 $\Lambda(A)=E$。 $\blacksquare$
:::

:::


::: {.bi}
The technique of this proof is worth taking apart:
=== 
这个证明的技巧值得拆开：
:::

::: {.bi}
**(1) Why $A$ is measurable while $\Lambda(A)$ is not.** The key asymmetry is that
$\Lambda$ is **many-to-one**. $A$ is the preimage of $E$ inside $C$, hence $A\subset C$ and
$|A|=0$ — a subset of a null set is automatically measurable (the completeness of
$\mathcal{L}$, discussed after 2.72). But $\Lambda(A)=E$: since $\Lambda$ maps $C$ onto
$[0,1]$, every $y\in E$ has a preimage lying in $C$, and all those preimages lie in $A$.
So $\Lambda$ "spreads" a null set into a nonmeasurable set.
=== 
**(1) 为什么 $A$ 可测而 $\Lambda(A)$ 不可测。** 关键的不对称在于 $\Lambda$ 是**多对一**的。$A$ 是"$E$ 在 $C$ 中的原像"，因此 $A\subset C$、测度为 $0$——零测集的子集自动可测（这是 $\mathcal{L}$ 的完备性，2.72 之后讨论过）。但 $\Lambda(A)=E$：因为 $\Lambda$ 在 $C$ 上满射到 $[0,1]$，每个 $y\in E$ 都有原像落在 $C$ 中，而那些原像全在 $A$ 里。于是 $\Lambda$ 把零测集"摊开"成了不可测集。
:::

::: {.bi}
**(2) Why this does not undermine 2.71.** 2.71 is about preimages ($f^{-1}(B)$), not about
images. Is $\Lambda$ somehow not a measurable function in the sense of preimages of Borel
sets? On the contrary: a continuous function is Borel measurable, so
$\Lambda^{-1}(E)$ is certainly a Borel set for Borel $E$. The trouble is that $E$ is not a
Borel set: then $\Lambda^{-1}(E)$ need not be measurable, but
$A=C\cap\Lambda^{-1}(E)$ is automatically measurable because it lies in the null set $C$.
**"Preimage of a measurable set" and "image of a measurable set" are completely different
things** — one of the most important dividing lines in this chapter.
=== 
**(2) 为什么这不动摇 2.71 的结论。** 2.71 说的是"与原像"（$f^{-1}(B)$）的性质，不是"像"的性质。$\Lambda$ **不是** Borel 可测函数到 Borel 集的原像意义下的可测函数吗？恰恰相反，连续函数是 Borel 可测的，所以 $\Lambda^{-1}(E)$ 对 Borel $E$ 一定是 Borel 集。问题出在 $E$ 不是 Borel 集：此时 $\Lambda^{-1}(E)$ 未必可测，但 $A=C\cap\Lambda^{-1}(E)$ 因为落在零测集 $C$ 里而自动可测。**"可测集的原像"与"可测集的像"完全不同**，这是本章最重要的分界线之一。
:::

::: {.bi}
**(3) What this theorem is for.** It is a warning that operations on $\mathcal{L}$ cannot
be pushed forward to images, and it is one of the motivations for the Lebesgue
decomposition in Chapter 5. In graphics terms it corresponds to a practical lesson: **a
change of probability density (change of variables) must demand that the map be
sufficiently regular** (for instance $C^1$ with nonzero Jacobian), since otherwise "pushing
a null set to a non-null set" destroys the meaning of the reparameterized integral.
=== 
**(3) 这条定理的用途。** 它是"不能把 $\mathcal{L}$ 上的运算随便搬到像上"的警告，也是第五章构造 Lebesgue 分解的动机之一。在图形学语境里，它对应一个实际教训：**概率密度变换（change of variables）必须要求映射足够正则**（例如 $C^1$ 且 Jacobian 非零），否则"把零测集推到非零测集"会让重参数化后的积分失去意义。
:::


## 2D-4 习题 2D（原文全译 / Exercises 2D）

::: {.bi}
The 24 problems below are a complete translation of Exercises 2D of the source. Exercises
6, 10, 11 and 13 are necessary complements to 2.71–2.72 (they give, respectively, a
criterion by approximation with finitely many intervals, additivity for a single Lebesgue
measurable summand, the fact that a set of positive measure contains a nonmeasurable
subset, and the criterion "the decomposition over every $(-n,n)$ adds up exactly");
Exercises 17, 19 and 21 are the core exercises on the Cantor function.
=== 
以下 24 道题是原书 Exercises 2D 的完整翻译。其中习题 6、10、11、13 是 2.71–2.72 的必要补充（分别给出"用有限个区间逼近"的判据、可加性对单个 Lebesgue 可测集成立、正测度集必含不可测子集、"与每个 $(-n,n)$ 的分解都恰好相加"的判据），习题 17、19、21 则是 Cantor 函数的核心练习。
:::

::: {.bi}
The exercises of the source: 1. **(a)** Prove that the set of those numbers in $(0,1)$
whose decimal expansion contains one hundred consecutive $4$'s is a Borel subset of
$\mathbb{R}$. **(b)** What is the Lebesgue measure of the set in (a)?
2. Prove that there exists a bounded set $A\subset\mathbb{R}$ such that $|F|\le|A|-1$ for
every closed set $F\subset A$. 3. Prove that there exists a set $A\subset\mathbb{R}$ such
that $|G\setminus A|=\infty$ for every open set $G$ containing $A$. 4. By a "nontrivial
interval" is meant an interval in $\mathbb{R}$ with more than one element; recall that an
interval may be open, closed, or neither. **(a)** Prove that the union of any family of
nontrivial intervals in $\mathbb{R}$ equals the union of some **countable** subfamily.
**(b)** Prove that the union of any family of nontrivial intervals in $\mathbb{R}$ is a
Borel set. **(c)** Prove that there is a family of **closed** intervals in $\mathbb{R}$
whose union is not a Borel set.

5. Prove that if $A\subset\mathbb{R}$ is Lebesgue measurable, then there is an increasing
sequence of closed sets $F_1\subset F_2\subset\cdots$ contained in $A$ such that
$\big|A\setminus\bigcup_{k=1}^{\infty}F_k\big|=0$. 6. Suppose $A\subset\mathbb{R}$ with
$|A|<\infty$. Prove that $A$ is Lebesgue measurable if and only if for every
$\varepsilon>0$ there is a set $G$ that is a finite union of pairwise disjoint bounded open
intervals and satisfies $|A\setminus G|+|G\setminus A|<\varepsilon$. 7. Prove that if
$A\subset\mathbb{R}$ is Lebesgue measurable, then there is a decreasing sequence of open
sets $G_1\supset G_2\supset\cdots$ containing $A$ such that
$\big|\big(\bigcap_{k=1}^{\infty}G_k\big)\setminus A\big|=0$. 8. Prove that the family of
Lebesgue measurable sets is translation invariant: precisely, if $A\subset\mathbb{R}$ is
Lebesgue measurable and $t\in\mathbb{R}$, then $t+A$ is Lebesgue measurable. 9. Prove that
the family of Lebesgue measurable sets is invariant under dilations: precisely, if
$A\subset\mathbb{R}$ is Lebesgue measurable and $t\in\mathbb{R}$, then
$tA=\{ta:a\in A\}$ is Lebesgue measurable.

10. Prove that if $A$ and $B$ are disjoint subsets of $\mathbb{R}$ and $B$ is Lebesgue
measurable, then $|A\cup B|=|A|+|B|$. 11. Prove that if $A\subset\mathbb{R}$ with
$|A|>0$, then $A$ has a subset that is not Lebesgue measurable. 12. Suppose $b<c$ and
$A\subset(b,c)$. Prove that $A$ is Lebesgue measurable if and only if
$|A|+|(b,c)\setminus A|=c-b$. 13. Suppose $A\subset\mathbb{R}$. Prove that $A$ is Lebesgue
measurable if and only if $|(-n,n)\cap A|+|(-n,n)\setminus A|=2n$ for every
$n\in\mathbb{Z}^{+}$. 14. Prove that $\frac{1}{4}$ and $\frac{9}{13}$ both lie in the
Cantor set. 15. Prove that $\frac{13}{17}$ does not lie in the Cantor set. 16. List the
eight open intervals whose union equals $G_4$ in the definition of the Cantor set (2.74).
17. Let $C$ be the Cantor set. Prove that $\frac{1}{2}C+\frac{1}{2}C=[0,1]$.
18. Prove that every open interval in $\mathbb{R}$ either contains infinitely many elements
of the Cantor set or contains none. 19. Compute $\int_0^1\Lambda$, where $\Lambda$ is the
Cantor function. 20. Compute: **(a)** $\Lambda\big(\frac{9}{13}\big)$; **(b)** $\Lambda(0.93)$
(the decimal $0.93$, i.e. $\frac{93}{100}$). 21. Find: **(a)**
$\Lambda^{-1}\big(\big\{\frac{1}{3}\big\}\big)$; **(b)**
$\Lambda^{-1}\big(\big\{\frac{5}{16}\big\}\big)$.

22. **(a)** Let $x$ be a rational number in $[0,1]$. Explain why $\Lambda(x)$ is rational.
**(b)** Let $x\in C$ with $\Lambda(x)$ rational. Explain why $x$ is rational. 23. Prove
that there is a function $f:\mathbb{R}\to\mathbb{R}$ whose image of every nonempty open
interval is $\mathbb{R}$. 24. For $A\subset\mathbb{R}$, the quantity
$\sup\{|F|:\ F\ \text{is a closed bounded subset of}\ \mathbb{R}\ \text{with}\ F\subset
A\}$ is called the **inner measure** of $A$. **(a)** Prove that if $A$ is a Lebesgue
measurable subset of $\mathbb{R}$, then the inner measure of $A$ equals the outer measure of
$A$. **(b)** Prove that inner measure is not a measure on the σ-algebra of all subsets of
$\mathbb{R}$.
=== 
1. **(a)** 证明：$(0,1)$ 中那些"十进制展开含有连续一百个 $4$"的数构成的集合是 $\mathbb{R}$ 的 Borel 子集。**(b)** (a) 中集合的 Lebesgue 测度是多少？
2. 证明存在有界集合 $A\subset\mathbb{R}$，使得对每个闭集 $F\subset A$ 都有 $|F|\le|A|-1$。
3. 证明存在集合 $A\subset\mathbb{R}$，使得对每个包含 $A$ 的开集 $G$ 都有 $|G\setminus A|=\infty$。
4. "非平凡区间"这个说法指 $\mathbb{R}$ 中含有多个元素的区间。回忆区间可以是开的、闭的、或两者都不是。**(a)** 证明：$\mathbb{R}$ 的任一非平凡区间族之并，等于该族某个**可数**子族之并。**(b)** 证明：$\mathbb{R}$ 的任一非平凡区间族之并是 Borel 集。**(c)** 证明：存在 $\mathbb{R}$ 的一族**闭**区间，其并不是 Borel 集。
5. 证明：若 $A\subset\mathbb{R}$ 是 Lebesgue 可测的，则存在含于 $A$ 的闭集的递增序列 $F_1\subset F_2\subset\cdots$，使得
$$
\Big|A\setminus\bigcup_{k=1}^{\infty}F_k\Big|=0 .
$$
6. 设 $A\subset\mathbb{R}$ 且 $|A|<\infty$。证明：$A$ 是 Lebesgue 可测的，当且仅当对每个 $\varepsilon>0$ 存在由有限个两两不交的有界开区间之并构成的集合 $G$，使得
$$
|A\setminus G|+|G\setminus A|<\varepsilon .
$$
7. 证明：若 $A\subset\mathbb{R}$ 是 Lebesgue 可测的，则存在包含 $A$ 的开集的递减序列 $G_1\supset G_2\supset\cdots$，使得
$$
\Big|\Big(\bigcap_{k=1}^{\infty}G_k\Big)\setminus A\Big|=0 .
$$
8. 证明 Lebesgue 可测子集族是平移不变的。更精确地：若 $A\subset\mathbb{R}$ 是 Lebesgue 可测的、$t\in\mathbb{R}$，则 $t+A$ 是 Lebesgue 可测的。
9. 证明 Lebesgue 可测子集族是伸缩不变的。更精确地：若 $A\subset\mathbb{R}$ 是 Lebesgue 可测的、$t\in\mathbb{R}$，则 $tA$（定义为 $\{ta:a\in A\}$）是 Lebesgue 可测的。
10. 证明：若 $A$ 与 $B$ 是 $\mathbb{R}$ 的不交子集且 $B$ 是 Lebesgue 可测的，则 $|A\cup B|=|A|+|B|$。
11. 证明：若 $A\subset\mathbb{R}$ 且 $|A|>0$，则 $A$ 存在一个不是 Lebesgue 可测的子集。
12. 设 $b<c$ 且 $A\subset(b,c)$。证明：$A$ 是 Lebesgue 可测的，当且仅当
$$
|A|+|(b,c)\setminus A|=c-b .
$$
13. 设 $A\subset\mathbb{R}$。证明：$A$ 是 Lebesgue 可测的，当且仅当对每个 $n\in\mathbb{Z}^{+}$ 都有
$$
|(-n,n)\cap A|+|(-n,n)\setminus A|=2n .
$$
14. 证明 $\frac{1}{4}$ 与 $\frac{9}{13}$ 都在 Cantor 集中。
15. 证明 $\frac{13}{17}$ 不在 Cantor 集中。
16. 列出 Cantor 集定义（2.74）中并等于 $G_4$ 的那八个开区间。
17. 记 $C$ 为 Cantor 集。证明 $\frac{1}{2}C+\frac{1}{2}C=[0,1]$。
18. 证明 $\mathbb{R}$ 的每个开区间要么含有 Cantor 集中的无穷多个元素，要么不含 Cantor 集的任何元素。
19. 计算 $\displaystyle\int_0^1\Lambda$，其中 $\Lambda$ 是 Cantor 函数。
20. 计算下列各值：**(a)** $\Lambda\big(\frac{9}{13}\big)$；**(b)** $\Lambda(0.93)$（十进制 $0.93$，即 $\frac{93}{100}$）。
21. 求出下列各集合：**(a)** $\Lambda^{-1}\big(\big\{\frac{1}{3}\big\}\big)$；**(b)** $\Lambda^{-1}\big(\big\{\frac{5}{16}\big\}\big)$。
22. **(a)** 设 $x$ 是 $[0,1]$ 中的有理数。解释为什么 $\Lambda(x)$ 是有理数。**(b)** 设 $x\in C$ 且 $\Lambda(x)$ 是有理数。解释为什么 $x$ 是有理数。
23. 证明存在函数 $f:\mathbb{R}\to\mathbb{R}$，使得每个非空开区间在 $f$ 下的像都是 $\mathbb{R}$。
24. 对 $A\subset\mathbb{R}$，量
$$
\sup\{|F|:\ F\ \text{是}\ \mathbb{R}\ \text{的闭有界子集且}\ F\subset A\}
$$
称为 $A$ 的**内测度**（inner measure）。**(a)** 证明：若 $A$ 是 $\mathbb{R}$ 的 Lebesgue 可测子集，则 $A$ 的内测度等于 $A$ 的外测度。**(b)** 证明内测度不是 $\mathbb{R}$ 的一切子集构成的 $\sigma$-代数上的测度。
:::



::: {.callout .example head="若干题的答案（供自查 / Answers to some of the exercises）"}
**习题 16。** $G_4$ 的八个开区间是
$$
\Big(\tfrac{1}{81},\tfrac{2}{81}\Big),\ \Big(\tfrac{7}{81},\tfrac{8}{81}\Big),\ \Big(\tfrac{19}{81},\tfrac{20}{81}\Big),\ \Big(\tfrac{25}{81},\tfrac{26}{81}\Big),\
\Big(\tfrac{55}{81},\tfrac{56}{81}\Big),\ \Big(\tfrac{61}{81},\tfrac{62}{81}\Big),\ \Big(\tfrac{73}{81},\tfrac{74}{81}\Big),\ \Big(\tfrac{79}{81},\tfrac{80}{81}\Big).
$$
它们分别是第三步剩下的八个闭区间 $\big[\tfrac{3k}{81},\tfrac{3k+3}{81}\big]$（$k=0,2,6,8,18,20,24,26$）的中间三分之一。
**习题 17。** 因为 $C+C=[0,2]$，故 $\frac12C+\frac12C=\frac12(C+C)=[0,1]$。证明 $C+C=[0,2]$ 的办法：对 $y\in[0,2]$，取 $x=\frac{y}{2}$，由 2.79 取 $c\in C$ 使 $\Lambda(c)=x$；把 $c$ 的三进制数字（只含 $0,2$）按奇偶位置拆成两个数 $c_1,c_2\in C$——具体地，$c_1$ 取 $c$ 的奇数位数字、偶数位填 $0$，$c_2$ 取偶数位数字、奇数位填 $0$，则 $c=c_1+c_2$ 且 $c_1,c_2\in C$。再对 $\Lambda$ 的二进制输出做同样的奇偶拆分即可得到 $x=x_1+x_2$ 而 $x_1,x_2\in\Lambda(C)=[0,1]$，于是 $y=2x\in C+C$。
**习题 19。** $\displaystyle\int_0^1\Lambda=\frac12$。关键恒等式是 $\Lambda(1-x)=1-\Lambda(x)$（把三进制数字 $d$ 换成 $2-d$ 即得）。于是作替换 $u=1-x$：
$$
\int_0^1\Lambda(x)\,dx=\int_0^1\Lambda(1-u)\,du=\int_0^1\big(1-\Lambda(u)\big)\,du=1-\int_0^1\Lambda(u)\,du,
$$
故 $2\int_0^1\Lambda=1$。$\Lambda$ 连续，故 Riemann 积分与 Lebesgue 积分一致（见 [204 Riemann 积分与 Lebesgue 积分](204-Riemann-积分与-Lebesgue-积分.html)）。
**习题 20。** **(a)** $\frac{9}{13}=0.\overline{200}_3$（长除法：$9\to2$ 余 $\frac{1}{13}$，$\to0$ 余 $\frac{3}{13}$，$\to0$ 余 $\frac{9}{13}$，循环）。数字只含 $0,2$，故 $\frac{9}{13}\in C$，且
$$
\Lambda\Big(\frac{9}{13}\Big)=0.\overline{100}_2=\sum_{j=0}^{\infty}2^{-(3j+1)}=\frac{1}{2}\cdot\frac{1}{1-\frac18}=\frac47 .
$$
**(b)** $\frac{93}{100}$ 的三进制前三位是 $0.221_3$（$3\cdot\frac{93}{100}=2+\frac{79}{100}$，$3\cdot\frac{79}{100}=2+\frac{37}{100}$，$3\cdot\frac{37}{100}=1+\frac{11}{100}$），第一个 $1$ 在第三位，截断并把两个 $2$ 换成 $1$ 得 $0.111_2=\frac78$。故 $\Lambda(0.93)=\frac{7}{8}$。
**习题 21。** **(a)** $\Lambda^{-1}\big(\{\frac13\}\big)=\big\{\frac14\big\}$。理由：$\frac13=0.\overline{01}_2$ 不是二进制有限小数，故原像点不可能来自定义 2.77 的第二分支（该分支产生二进制有限小数，即 $k/2^p$ 形的二进有理数）。于是原像必在 $C$ 中，且由 $\Lambda|_C$ 是双射（2.79）知原像唯一：把 $0.\overline{01}_2$ 的 $1$ 换成 $2$ 得 $0.\overline{02}_3=\frac{2/9}{1-1/9}=\frac14$。
**(b)** $\Lambda^{-1}\big(\{\frac{5}{16}\}\big)=\big\{\frac{19}{81},\frac{20}{81}\big\}$。理由：$\frac{5}{16}=0.0101_2$。方案一（$C$ 分支）把 $1$ 换 $2$ 得 $0.0202_3=\frac{20}{81}$。方案二（截断分支）要求前四位二进制为 $0,1,0,1$ 而第一处 $1$ 出现在第四位，故三进制前四位为 $0,2,0,1$，即 $\frac{19}{81}$；它是第三步某区间的端点，正好是 $\frac{20}{81}$ 的三进制另一种写法 $0.0200222\ldots_3$。两个点都合法，故原像有两个元素。
**习题 24(b)。** 取 2.18 中不交的 $A,B$ 使 $|A\cup B|\neq|A|+|B|$，并注意内测度不超过外测度。若把内测度记为 $|\cdot|_*$，则 $|A|_*\le|A|$、$|B|_*\le|B|$，而 $|A\cup B|_*$ 可能严格大于 $|A|_*+|B|_*$ 或严格小于——两种破坏可加性的方式都可能发生。具体地，可取 $A$ 与 $B$ 都是"内测度为 $0$（不含闭区间）而外测度为正"的集合（例如把 Cantor 集平移构造），此时 $|A|_*+|B|_*=0$ 而 $|A\cup B|_*>0$，可加性失效。
:::


## 图形学视角 / Why it matters for graphics


::: {.callout .tip head="图形学视角：零测度集为什么在渲染里&quot;看得见&quot; / Why it matters for graphics: why a null set is visible in rendering"}
::: {.bi}
The most counterintuitive conclusion of this note is 2.76 + 2.80: the Cantor set has
measure $0$ yet is uncountable. This has an exact counterpart in rendering, and it is a
problem every path tracer has to handle.
=== 
本篇最反直觉的结论是 2.76 + 2.80：Cantor 集测度为 $0$ 却不可数。这件事在渲染里有一个精确的对应物，而且它是每个路径追踪器都必须处理的问题。
:::

::: {.bi}
**(1) A mirror path is a null set in direction space.** Under the solid-angle measure
([703 立体角与半球测度](703-立体角与半球测度.html)), the set of directions that are "exactly the mirror reflection
direction" is a null set. If a renderer samples only with respect to area or solid angle,
the mirror contribution integrates to $0$ — yet it is plainly visible in the image
(something is reflected). The remedy is not "add a correction factor" but to acknowledge a
second measure: the mirror contribution is described by a **Dirac measure** (the second item
of Example 2.55), where $\delta_{\omega_r}$ gives the singleton $\{\omega_r\}$ measure $1$.
So the BRDF must be written as "continuous part + discrete part", and the sampler must
branch explicitly into an "area sampling" path and a "delta sampling" path. **The sentence
"a null set does not affect the integral" holds only for a fixed measure**; change the
measure and the same set may be everything. This is the most practical lesson about the
relativity of measure.
=== 
**（1）镜面路径是方向空间中的零测集。** 在立体角测度下（[703 立体角与半球测度](703-立体角与半球测度.html)），"恰好沿镜面反射方向"的方向集合是零测集。若渲染器只按面积/立体角测度采样，那么镜面反射的贡献会被积成 $0$——但它在画面上明明可见（镜子里有东西）。解决方法不是"加一个修正系数"，而是承认这里有第二个测度：镜面反射的贡献由 **Dirac 测度**（例 2.55 第二条）描述，$\delta_{\omega_r}$ 给单点集 $\{\omega_r\}$ 测度 $1$。于是 BRDF 必须写成"连续部分 + 离散部分"的和，采样器必须显式地分裂成"面积采样"与"delta 采样"两条路径。**"零测集不影响积分"这句话只对给定的测度成立**；换成另一个测度，同一个集合可能就是全部。这是测度相对性最实用的一课。
:::

::: {.bi}
**(2) The Cantor function = a distribution function with no density.** The $\Lambda$ of 2.77 is
continuous, increasing, and rises from $0$ to $1$, but it is locally constant on
$[0,1]\setminus C$, so all of its growth happens on the null set $C$. Hence the measure
$\mu_\Lambda$ defined by $\mu_\Lambda((a,b])=\Lambda(b)-\Lambda(a)$ is **singular** with
respect to Lebesgue measure and **has no density function** — one cannot write
$\mu_\Lambda(E)=\int_E p\,d\lambda$, because any such $p$ would integrate to $0$ over $C$
while $\mu_\Lambda(C)=1$. In rendering this is a "mixed distribution": if a sampling
strategy contains a delta component (mirrors, point lights, the sun in an environment map),
its "pdf" is not a function but a function plus several atoms. In code the pdf must be
represented as a mixture such as `struct { float pdf_solid_angle; float weight_delta; }`, or
simply split into two independent integration paths. **Trying to write a "very narrow
Gaussian" in place of a delta component amounts to approximating a singular measure by an
absolutely continuous one — convergence is not guaranteed** (which is exactly what
[503 Radon–Nikodym 定理](503-Radon–Nikodym-定理.html) says: a Radon–Nikodym derivative exists precisely when the
measure is absolutely continuous).
=== 
**（2）Cantor 函数 = 没有密度的分布函数。** 2.77 的 $\Lambda$ 连续、递增、从 $0$ 升到 $1$，但它在 $[0,1]\setminus C$ 上局部恒定，全部增长发生在零测集 $C$ 上。于是由 $\Lambda$ 定义的测度 $\mu_\Lambda((a,b])=\Lambda(b)-\Lambda(a)$ 满足：$\mu_\Lambda$ 关于 Lebesgue 测度**奇异**，且**不存在密度函数**——你不能写 $\mu_\Lambda(E)=\int_E p\,d\lambda$，因为任何这样的 $p$ 都会在 $C$ 上积分出 $0$，而 $\mu_\Lambda(C)=1$。在渲染里这就是"混合分布"：一个采样策略若含有 delta 分量（镜面、点光源、环境贴图中的太阳），它的"pdf"就不是一个函数，而是一个函数加若干原子（atoms）。代码实现上必须把 pdf 表示成 `struct { float pdf_solid_angle; float weight_delta; }` 这样的混合体，或者干脆分成两条独立路径来积分。**试图给 delta 分量写一个"很窄的高斯"来近似，就是在用一个绝对连续的测度逼近奇异测度——收敛性没有保证**（这正是 [503 Radon–Nikodym 定理](503-Radon–Nikodym-定理.html) 要说的：Radon–Nikodym 导数存在的充要条件是绝对连续）。
:::

::: {.bi}
**(3) The middle-thirds construction = recursive subdivision / self-similarity.** The
construction of 2.74 is a standard iterated function system (IFS):
$C=\frac13C\cup\big(\frac23+\frac13C\big)$. This is the same pattern as a texture mipmap
pyramid, adaptive mesh subdivision (quadtree/octree), and the recursive partitioning of a
BVH: each step splits every interval in a fixed ratio, giving $2^n$ pieces after $n$ steps.
The difference is that a renderer usually **stops** when there are too many pieces (LOD),
whereas the Cantor set is the "never stops" limit object. That limit has measure $0$, yet
its **cardinality** equals that of $\mathbb{R}$ (2.80) — in other words, "geometric
complexity" (cardinality) and "occupied space" (measure) are two independent quantities.
This explains why a fractal scene can hold infinitely many details while occupying only a
finite measure budget, and why estimating geometric complexity by "area" must fail.
=== 
**（3）三分构造 = 递归细分 / 自相似。** 2.74 的构造是标准的迭代函数系统（IFS）：$C=\frac13C\cup\big(\frac23+\frac13C\big)$。这与纹理的 mipmap 金字塔、自适应网格细分（quadtree/octree）、以及 BVH 的递归划分是同一个模式：每一步把每个区间按固定比例切分，$n$ 步后有 $2^n$ 个片段。区别在于渲染器通常在片段数过多时**停止**（LOD），而 Cantor 集是"永不停止"的极限对象。这个极限的测度是 $0$，但它的**基数**与 $\mathbb{R}$ 相同（2.80）——换句话说，"几何复杂度"（基数）与"占据的空间"（测度）是两个独立的量。这解释了为什么一个分形场景可以有无穷多的细节却只占据有限的内存测度预算，也解释了为什么用"面积"来估计几何复杂度会失效。
:::

::: {.bi}
**(4) Approximating a Borel set by closed sets = approximating visibility by finite
geometry.** 2.65 says any Borel set can be approximated from below by closed sets to
arbitrary accuracy. The rendering counterpart: the visibility function
$V(x,\omega)\in\{0,1\}$ is Borel measurable, while actual intersection tests use a
finite-precision triangle mesh — a closed set. The approximation error is $|B\setminus F|$,
i.e. "the missing part of the solid angle". The $\varepsilon/2^k$ budget of 2.65 tells us
that when approximations are chained, the error can be allocated as a geometric series and
the total stays under control. This conclusion transfers directly to "error budgets for
multi-pass rendering".
=== 
**（4）用闭集逼近 Borel 集 = 用有限几何逼近可见性。** 2.65 说任何 Borel 集都能被闭集从下方逼近到任意精度。渲染里的对应物是：可见性函数 $V(x,\omega)\in\{0,1\}$ 是 Borel 可测的，而实际求交用的是有限精度的三角形网格——一个闭集。逼近误差就是 $|B\setminus F|$，即"漏掉的那部分立体角"。2.65 的 $\varepsilon/2^k$ 预算告诉我们：多级逼近串联时误差可以按几何级数分配，总误差仍可控。这是一个可以直接搬到"多 pass 渲染误差预算"上的结论。
:::

::: {.bi}
**(5) The practical meaning of 2.72: completion lets you ignore null sets.** $\mathcal{L}$ is
the completion of $\mathcal{B}$ with respect to the null sets. Its practical value: any
algorithm that errs **only on a null set** may be used freely — floating-point intersection
error, texture-sampling boundary cases, degenerate triangles all live on null sets and
therefore do not change the value of an integral. **This is the mathematical reason a
renderer can tolerate numerical noise**: as long as the error set has measure zero, the
integral is unchanged. Conversely, 2.81 reminds us that this tolerance holds for preimages
but not for images — a map that sends a null set to a non-null set (for instance a
non-regular projection from directions to screen pixels) must be handled separately.
=== 
**（5）2.72 的实践含义：完成化让你可以忽略零测集。** $\mathcal{L}$ 是 $\mathcal{B}$ 关于零测集的完备化。它的实际价值是：任何"只在零测集上出错"的算法都可以放心使用——浮点求交的误差、纹理采样的边界情形、退化三角形的处理，全都落在零测集上，因此不影响积分值。**这正是渲染器可以容忍数值噪声的数学理由**：只要错误集合的测度为零，积分不变。反过来说，2.81 提醒我们：这个容忍度只对"原像"成立，对"像"不成立——把零测集映到非零测集的映射（例如把方向映射到屏幕像素的非正则投影）必须单独处理。
:::

:::


## 自测 / Self-check


::: {.callout .question head="自测 1：为什么 2.62 的证明里可以假设 $a,b\notin A$，却不能假设 $A$ 是开集或闭集？"}
::: {.bi}
**Self-check 1. Why may the proof of 2.62 assume $a,b\notin A$, but not assume that $A$
is open or closed?** Hint: see what the fact "changing finitely many points does not
change outer measure" can provide.
=== 
提示：看"改变有限个点不改变外测度"这条事实能提供什么。
:::



::: {.callout .success head="答案"}
因为外测度对"增删有限个点"不敏感：若 $A'=A\setminus\{a,b\}$，则 $A'\subset A$ 给 $|A'|\le|A|$；又 $A\subset A'\cup\{a,b\}$，由次可加性 2.8 与 $|\{a,b\}|=0$ 得 $|A|\le|A'|$。故 $|A|=|A'|$；同理 $|A\cup G|=|A'\cup G|$（两者只差 $\{a,b\}$，而 $a,b\in\overline{G}$ 不影响外测度）。所以把 $A$ 换成 $A'$ 不改变待证等式的任何一项。这条技巧之所以合法，是因为它只用了外测度的两条性质（单调性、次可加性），而这两条对**任意**集合成立。相反，"假设 $A$ 是开集"会丢掉一般性——$A$ 本来可以是 Cantor 集这样的病态集合，而 2.62 的结论必须对它也成立（否则 2.63、2.66 的链条断掉）。
:::

:::



::: {.callout .question head="自测 2：说明 2.65 中&quot;$\mathcal{L}$ 对可数交封闭&quot;这一步为什么必须用 $\varepsilon/2^k$ 而不是统一的 $\varepsilon/2$。"}
::: {.bi}
**Self-check 2. Explain why step "$\mathcal{L}$ is closed under countable intersections"
in 2.65 must use $\varepsilon/2^k$ rather than a uniform $\varepsilon/2$.** Hint: write
out the last step of the inequality.
=== 
提示：写出不等式的最后一步。
:::



::: {.callout .success head="答案"}
最后一步是 $|(\bigcap D_k)\setminus(\bigcap F_k)|\le\sum_{k=1}^{\infty}|D_k\setminus F_k|$（由 2.58）。若每项都 $<\varepsilon/2$，则无穷和可能是 $\infty$，得不到 $<\varepsilon$。取 $|D_k\setminus F_k|<\varepsilon/2^k$ 后，和 $\le\varepsilon\sum_k2^{-k}=\varepsilon$，且因每项严格小于而总和严格小于 $\varepsilon$。**关键点**：这里对**可数**多个集合做误差预算，必须让误差可求和；几何级数是唯一"总和有界且可任意小"的简单选择。同一个技巧在 2.4（可数集测度为零）与 2.71 的 (b)$\Rightarrow$(c) 中重复出现。
:::

:::



::: {.callout .question head="自测 3：证明 Cantor 集不含任何开区间，但它的补集在 $[0,1]$ 中稠密。"}
::: {.bi}
**Self-check 3. Prove that the Cantor set contains no open interval, yet its complement
is dense in $[0,1]$.** Hint: use 2.76(c) and the construction of the $G_n$.
=== 
提示：用 2.76(c) 与 $G_n$ 的构造。
:::



::: {.callout .success head="答案"}
**不含开区间**：若开区间 $I\subset C$，则 $|I|\le|C|=0$（单调性 2.5），但任何开区间 $I=(a,b)$（$a<b$）满足 $|I|=b-a>0$，矛盾。故 $C$ 不含任何非空开区间。
**补集稠密**：设 $(a,b)\subset[0,1]$ 非空。取 $n$ 使 $3^{-n}<b-a$。第 $n$ 步剩下的 $2^n$ 个闭区间每个长度 $3^{-n}$，它们的并包含 $C$，且它们之间的空隙恰好是 $G_1\cup\cdots\cup G_n$ 的构成区间。因为 $(a,b)$ 的长度大于单个剩余区间的长度，$(a,b)$ 不可能整体落在某一个剩余闭区间内，故 $(a,b)$ 必与某个空隙相交，即与 $[0,1]\setminus C$ 相交。于是 $[0,1]\setminus C$ 在 $[0,1]$ 中稠密。
这两条合起来说明 $C$ 是**无处稠密**的（nowhere dense），却不可数且测度为零——三个"小"的性质同时成立，而基数意义下它"很大"。
:::

:::



::: {.callout .question head="自测 4：$\Lambda$ 是否绝对连续？它是否把零测集映成零测集？"}
::: {.bi}
**Self-check 4. Is $\Lambda$ absolutely continuous? Does it map null sets to null sets?**
Hint: examine the behaviour of $\Lambda$ on $C$, and 2.81.
=== 
提示：考察 $\Lambda$ 在 $C$ 上的行为，以及 2.81。
:::



::: {.callout .success head="答案"}
**不是绝对连续。** 绝对连续要求：对每个 $\varepsilon>0$ 存在 $\delta>0$，使任意有限个总长 $<\delta$ 的不交区间 $(a_i,b_i)$ 都满足 $\sum|\Lambda(b_i)-\Lambda(a_i)|<\varepsilon$。取 $C$ 的第 $n$ 步构造中的 $2^n$ 个剩余闭区间，它们的总长 $=(2/3)^n\to0$，但 $\Lambda$ 在这些区间上的增量总和 $=1$（因为 $\Lambda$ 在 $C$ 上从 $0$ 升到 $1$，且这些区间覆盖 $C$）。故绝对连续失败。这也说明 $\Lambda$ 在 $C$ 上几乎处处导数为 $0$ 却仍有总增量 $1$——它是"奇异"的。
**不把零测集映成零测集。** 2.81 给出 $|A|=0$ 而 $\Lambda(A)$ 不可测，故 $|\Lambda(A)|$ 不存在（若存在必为正，否则可测）。所以 $\Lambda$ 把某个零测集映成了"非零测度"的集合。这与"连续函数把零测集映成零测集"的错误直觉相反；正确的条件是 Lipschitz 或绝对连续。
:::

:::



::: {.callout .question head="自测 5：为什么 2.68 只证明了外测度在 $\mathcal{B}$ 上可数可加，就足以称它为&quot;测度&quot;？"}
::: {.bi}
**Self-check 5. Why does proving that outer measure is countably additive on
$\mathcal{B}$ suffice to call it a "measure" on $\mathcal{B}$?** Hint: compare the two
requirements of Definition 2.54.
=== 
提示：对照定义 2.54 的两条要求。
:::



::: {.callout .success head="答案"}
定义 2.54 要求两件事：$\mu(\varnothing)=0$ 与不交可数并的可加性。前者由 $|\varnothing|=0$ 给出（[101 外测度](101-外测度.html) 的即时推论）。后者正是 2.68 的结论。此外还需确认 $|\cdot|$ 的值域是 $[0,\infty]$（由定义显然）与定义域是 $\sigma$-代数 $\mathcal{B}$（是）。四条全齐，故 $|\cdot|$ 是 $(\mathbb{R},\mathcal{B})$ 上的测度。**注意一个陷阱**：2.68 的证明里，"有限可加"用了 2.66，而 2.66 又用了 2.63 与 2.62；整条链上没有一步把测度性质用在外测度上，所以逻辑是干净的。
:::

:::



::: {.callout .question head="自测 6：若把 2.70 的定义改成&quot;存在 Borel 集 $B\supset A$ 使 $|B\setminus A|=0$&quot;，可测集族会变吗？"}
::: {.bi}
**Self-check 6. If the definition in 2.70 were changed to "there is a Borel set
$B\supset A$ with $|B\setminus A|=0$", would the family of measurable sets change?**
Hint: this is exactly (a)$\Leftrightarrow$(g) of 2.71.
=== 
提示：这正是 2.71 的 (a)$\Leftrightarrow$(g)。
:::



::: {.callout .success head="答案"}
不会变。2.71 证明 (a)$\Leftrightarrow$(d)$\Leftrightarrow$(b)$\Leftrightarrow\cdots\Leftrightarrow$(g)，其中 (g) 就是"存在 Borel 集 $B\supset A$ 使 $|B\setminus A|=0$"。证明的关键一步是 (g)$\Rightarrow$(b)：把 $A$ 写成 $B\cap(\mathbb{R}\setminus(B\setminus A))$，再用 $\mathcal{L}$ 是 $\sigma$-代数（$B$ 是 Borel 集故在 $\mathcal{L}$ 中；$B\setminus A$ 是零测集故其补在 $\mathcal{L}$ 中）。**注意这个等价不是平凡的**：从下方逼近与从上方逼近给出的是同一个族，这一点依赖于 $\mathcal{L}$ 对补与交封闭——也就是说，依赖于"零测集的子集仍可测"这条完备性。
:::

:::


## 关联 / See also

- [101 外测度](101-外测度.html) —— 本篇的全部原料：定义 2.2 给出 $|A|$，2.5 与 2.8 提供不等式，2.18 提供不可加性的反例（2.67 正是靠它造出非 Borel 集）。
- [103 测度](103-测度.html) —— 2.57(b) 是 2.76(b) 中"$1-1=0$"的依据；2.58 是 2.65 与 2.72 中每一次 $\varepsilon/2^k$ 预算的依据；2.59 与 2.60 在第三章的收敛定理里会与 2.71 的逼近定理合流。
- [102 σ-代数与可测函数](102-σ-代数与可测函数.html) —— $\mathcal{B}$ 的定义与"含一切开集的最小 $\sigma$-代数"这一极小性，是 2.65 与 2.71 证明的骨架；$\mathcal{L}$ 则是 $\mathcal{B}$ 关于零测集的完备化。
- [105 收敛模式](105-收敛模式.html) —— 2.71 的 (b)、(c) 在 Luzin 定理（2.91）的证明里被直接调用：那里需要"闭集 $F_k\subset D_k$ 与开集 $G_k\supset D_k$ 同时逼近 Borel 集 $D_k$"。
- [501 全变差](501-全变差.html) —— Cantor 函数 $\Lambda$ 是奇异测度的分布函数：它连续、递增、几乎处处导数为 $0$，却把 $[0,1]$ 映满 $[0,1]$。它是"绝对连续"与"奇异"这条分界线上最重要的例子。
- [503 Radon–Nikodym 定理](503-Radon–Nikodym-定理.html) —— 2.77 的 $\Lambda$ 没有密度：由它定义的测度关于 Lebesgue 测度奇异，故 Radon–Nikodym 导数不存在。这是"pdf 不存在"的严格模型。
- [703 立体角与半球测度](703-立体角与半球测度.html) —— 2.72 与 2.55 的 Dirac 测度在渲染里的直接对应：镜面方向是立体角测度下的零测集，必须用 delta 分量单独积分。
- [803 定理速查](803-定理速查.html) —— 按编号查 2.62–2.81 的速查条目。