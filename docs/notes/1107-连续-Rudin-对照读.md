---
id: 1107
title: 连续：Rudin §4.1–4.34 对照读
topics: [analysis]
sources: ["Rudin《Principles of Mathematical Analysis》3rd §4.1–§4.34（书页 76–90 / PDF 88–102）"]
lang: zh-en
status: 完成
chapter: 分析
prereq: [1102, 1105, 1106]
---


::: {.callout .abstract head="本篇讲什么 / What this note covers"}
::: {.bi}
Chapter 4 is where the topology of Chapter 2 and 3 finally gets a verb: continuity. Six numbered sections carry it — limits of functions (4.1–4.4), continuous functions and the open-preimage characterisation (4.5–4.12), continuity with compactness (4.13–4.20), continuity with connectedness (4.21–4.22), discontinuities (4.23–4.27), monotonic functions (4.28–4.30), and infinite limits (4.31–4.34). Everything in it is quoted and translated here sentence by sentence: 34 items, no omissions, no paraphrase in the English column.

**Why another translation.** The Chinese edition in `library/books/` has no text layer, so it cannot be checked mechanically; more to the point, several of its renderings flatten distinctions the proof actually uses (see §9). This note keeps the book's own words on the left and a translation that preserves those distinctions on the right.
=== 
第 4 章是第 2、3 章那套拓扑第一次有了动词的地方：连续。六个小节把它推完——函数的极限（4.1–4.4）、连续函数与开集原像刻画（4.5–4.12）、连续与紧性（4.13–4.20）、连续与连通性（4.21–4.22）、间断点（4.23–4.27）、单调函数（4.28–4.30）、无穷极限（4.31–4.34）。全章 34 条逐句录出并翻译，英文侧不删、不改、不释。

**为什么要再译一遍.** `library/books/` 里的中译本没有文字层，没法机检；更要紧的是它有几处译法把证明真正用到的区别抹平了（见 §9）。本篇左栏保留原书措辞，右栏的译文则刻意保住那些区别。
:::
:::


## 0. 体例与页码 / Conventions and page map


::: {.callout .note head="体例：四层文字，一眼分清 / Four kinds of text"}
::: {.bi}
**(1) The book.** A callout whose head begins with a Rudin number holds the book's statement and proof, English verbatim. Only typography is normalised: $R^{k}$ becomes $\mathbb{R}^{k}$, $\varepsilon$ is written as a command, and the retyped PDF's flattened subscripts are restored ($f^{-1}$, $d_{X}$, $V_{\alpha_{1}}$).

**(2) The translation.** The right column of every side-by-side block, always mine.

**(3) My commentary.** Heads beginning 阐释 · 译法 · 自测, and the bold lead-ins inside them.

**(4) Editorial glosses.** The parenthetical after a book number in a head is my one-line summary, not Rudin's title.
=== 
**（1）原书.** 标题以 Rudin 编号开头的框，装的是书上的陈述与证明，英文逐字。只做排版规范化：$R^{k}$ 写作 $\mathbb{R}^{k}$，$\varepsilon$ 用命令书写，重排本压平的上下标一律还原（$f^{-1}$、$d_{X}$、$V_{\alpha_{1}}$）。

**（2）译文.** 并排块右栏，全部是我译的。

**（3）我的评注.** 标题以 阐释 · 译法 · 自测 开头的框，以及框内的粗体小标题。

**（4）括号副题.** 书稿框标题里编号之后括号中的内容，是我加的一句提要，不是 Rudin 的标题。
:::
:::


::: {.callout .note head="页码对照：PDF 页 = 书页 + 12 / Page map"}
::: {.bi}
The retyped PDF carries Chapter 4 on PDF pages 88–102, book pages 76–90; the offset is constant. Every claim in this note can be checked against the page given.
=== 
重排本把第 4 章放在 PDF 第 88–102 页，书页 76–90，偏移恒定。本篇每条都能按给出的页码回核。
:::
:::

| 条目 / Item | PDF 页 | 书页 |
|---|---|---|
| 4.1 极限的定义 | 88 | 76 |
| 4.2 极限与序列 | 89 | 77 |
| 4.3 代数运算的定义、4.4 四则运算 | 89–90 | 77–78 |
| 4.5 在一点连续、4.6 连续与极限 | 90 | 78 |
| 4.7 复合、4.8 开集原像 | 91 | 79 |
| 4.9 和积商、4.10 向量值函数 | 92 | 80 |
| 4.11 例（多项式）、4.12 定义域之外 | 92–93 | 80–81 |
| 4.13 有界映射、4.14 紧像紧 | 93 | 81 |
| 4.15 闭且有界、4.16 取极值、4.17 逆映射 | 94 | 82 |
| 4.18 一致连续、4.19 Heine–Cantor | 95–96 | 83–84 |
| 4.20 紧性不可去 | 96–97 | 84–85 |
| 4.21 例（半开区间）、4.22 连通像连通 | 97 | 85 |
| 4.23 中间值、4.24–4.27 间断点 | 98 | 86 |
| 4.28 单调的定义、4.29 单侧极限 | 99–100 | 87–88 |
| 4.30 间断点至多可数、4.31 注（稠密可数间断集） | 100–101 | 88–89 |
| 4.32 无穷远点的邻域、4.33 广义极限、4.34 代数运算 | 102 | 90 |


## 1. 一句话直觉 / Intuition


::: {.callout .remark head="连续的四句话 / Four sentences that cover the chapter"}
::: {.bi}
1. **Continuity is a distance estimate**: for every $\varepsilon$ there is a $\delta$ that works at that point (4.5). This is the definition, and it is local.
2. **Continuity is also a set condition**: $f$ is continuous on $X$ exactly when every open set pulls back to an open set (4.8). This is the form that composes, and the only one that survives when there is no metric.
3. **Compactness turns "pointwise" into "uniform"**: on a compact space the $\delta$ can be chosen once for all points (4.19), and this is the archetype of every "finite subcover buys uniformity" argument in the book.
4. **Connectedness preserves intermediate values**: a continuous image of a connected set is connected (4.22), and on the line connected sets are intervals (2.47), so the image fills in everything between two of its points.
=== 
1. **连续是一个距离估计**：对每个 $\varepsilon$ 存在一个在该点管用的 $\delta$（4.5）。这是定义，而且是局部的。
2. **连续也是一个集合条件**：$f$ 在 $X$ 上连续，当且仅当每个开集的原像开（4.8）。这是能复合的形式，也是没有度量时唯一还活着的形式。
3. **紧性把"逐点"变成"一致"**：在紧空间上，$\delta$ 可以对所有点一次选定（4.19）。这是全书每一个"有限子覆盖买到一致性"的论证的原型。
4. **连通性保住中间值**：连通集的连续像连通（4.22），而实轴上连通集就是区间（2.47），所以像把两点之间的东西全填满。
:::
:::


## 2. 极限：4.1–4.4 / Limits of functions

::: {.callout .definition head="4.1 定义（函数在一点的极限 / limit of a function）"}
::: {.bi}
**4.1 Definition.** Let $X$ and $Y$ be metric spaces; suppose $E \subset X$, $f$ maps $E$ into $Y$, and $p$ is a limit point of $E$. We write $f(x) \to q$ as $x \to p$, or

$$(4.1)\qquad \lim_{x\to p} f(x) = q$$

if there is a point $q \in Y$ with the following property: For every $\varepsilon > 0$ there exists a $\delta > 0$ such that

$$(4.2)\qquad d_{Y}(f(x), q) < \varepsilon$$

for all points $x \in E$ for which

$$(4.3)\qquad 0 < d_{X}(x, p) < \delta.$$

The symbols $d_{X}$ and $d_{Y}$ refer to the distances in $X$ and $Y$, respectively.

If $X$ and/or $Y$ are replaced by the real line, the complex plane, or by some euclidean space $\mathbb{R}^{k}$, the distances $d_{X}$, $d_{Y}$ are of course replaced by absolute values, or by norms of differences (see Example 2.16).

It should be noted that $p \in X$, but that $p$ need not be a point of $E$ in the above definition. Moreover, even if $p \in E$, we may very well have $f(p) \neq \lim_{x\to p} f(x)$.

We can recast this definition in terms of limits of sequences:
=== 
**4.1 定义.** 设 $X$ 与 $Y$ 是度量空间；设 $E \subset X$，$f$ 把 $E$ 映入 $Y$，且 $p$ 是 $E$ 的极限点。我们说当 $x \to p$ 时 $f(x) \to q$，或

$$(4.1)\qquad \lim_{x\to p} f(x) = q,$$

如果存在一点 $q \in Y$ 具有下述性质：对每个 $\varepsilon > 0$ 都存在一个 $\delta > 0$，使得

$$(4.2)\qquad d_{Y}(f(x), q) < \varepsilon$$

对所有满足

$$(4.3)\qquad 0 < d_{X}(x, p) < \delta$$

的点 $x \in E$ 成立。

记号 $d_{X}$ 与 $d_{Y}$ 分别指 $X$ 与 $Y$ 中的距离。

若把 $X$ 或 $Y$（或两者）换成实轴、复平面、或某个欧几里得空间 $\mathbb{R}^{k}$，则距离 $d_{X}$、$d_{Y}$ 当然要换成绝对值，或换成差的范数（见例 2.16）。

应当注意，在上述定义中 $p \in X$，但 $p$ 不必是 $E$ 的点。此外，即使 $p \in E$，也完全可能 $f(p) \neq \lim_{x\to p} f(x)$。

我们可以用序列极限重新表述这个定义：
:::
:::

::: {.callout .theorem head="4.2 定理（极限与序列极限等价 / sequential characterisation）"}
::: {.bi}
**4.2 Theorem.** Let $X$, $Y$, $E$, $f$, and $p$ be as in Definition 4.1. Then

$$(4.4)\qquad \lim_{x\to p} f(x) = q$$

if and only if

$$(4.5)\qquad \lim_{n\to\infty} f(p_{n}) = q$$

for every sequence $(p_{n})$ in $E$ such that

$$(4.6)\qquad p_{n} \neq p, \qquad \lim_{n\to\infty} p_{n} = p.$$

*Proof.* Suppose (4.4) holds. Choose $(p_{n})$ in $E$ satisfying (4.6). Let $\varepsilon > 0$ be given. Then there exists $\delta > 0$ such that $d_{Y}(f(x), q) < \varepsilon$ if $x \in E$ and $0 < d_{X}(x, p) < \delta$. Also, there exists $N$ such that $n > N$ implies $0 < d_{X}(p_{n}, p) < \delta$. Thus, for $n > N$, we have $d_{Y}(f(p_{n}), q) < \varepsilon$, which shows that (4.5) holds.

Conversely, suppose (4.4) is false. Then there exists some $\varepsilon > 0$ such that for every $\delta > 0$ there exists a point $x \in E$ (depending on $\delta$), for which $d_{Y}(f(x), q) \geq \varepsilon$ but $0 < d_{X}(x, p) < \delta$. Taking $\delta_{n} = 1/n$ ($n = 1, 2, 3, \dots$), we thus find a sequence in $E$ satisfying (4.6) for which (4.5) is false.

**Corollary.** If $f$ has a limit at $p$, this limit is unique.

This follows from Theorems 3.2(b) and 4.2.
=== 
**4.2 定理.** 设 $X$、$Y$、$E$、$f$、$p$ 如定义 4.1。则

$$(4.4)\qquad \lim_{x\to p} f(x) = q$$

当且仅当

$$(4.5)\qquad \lim_{n\to\infty} f(p_{n}) = q$$

对 $E$ 中每个满足

$$(4.6)\qquad p_{n} \neq p, \qquad \lim_{n\to\infty} p_{n} = p$$

的序列 $(p_{n})$ 成立。

*证明.* 设 (4.4) 成立。取 $E$ 中满足 (4.6) 的序列 $(p_{n})$。给定 $\varepsilon > 0$。则存在 $\delta > 0$，使得当 $x \in E$ 且 $0 < d_{X}(x, p) < \delta$ 时 $d_{Y}(f(x), q) < \varepsilon$。又存在 $N$，使得 $n > N$ 时有 $0 < d_{X}(p_{n}, p) < \delta$。于是当 $n > N$ 时 $d_{Y}(f(p_{n}), q) < \varepsilon$，这说明 (4.5) 成立。

反之，设 (4.4) 不成立。则存在某个 $\varepsilon > 0$，使得对每个 $\delta > 0$ 都存在一点 $x \in E$（依赖于 $\delta$），满足 $d_{Y}(f(x), q) \geq \varepsilon$ 而 $0 < d_{X}(x, p) < \delta$。取 $\delta_{n} = 1/n$（$n = 1, 2, 3, \dots$），我们就得到 $E$ 中一个满足 (4.6) 而使 (4.5) 不成立的序列。

**推论.** 若 $f$ 在 $p$ 处有极限，则该极限唯一。

这由定理 3.2(b) 与 4.2 推出。
:::
:::

::: {.callout .definition head="4.3 定义（函数的代数运算与常函数 / algebra of functions）"}
::: {.bi}
**4.3 Definition.** Suppose we have two complex functions, $f$ and $g$, both defined on $E$. By $f + g$ we mean the function which assigns to each point $x$ of $E$ the number $f(x) + g(x)$. Similarly we define the difference $f - g$, the product $fg$, and the quotient $f/g$ of two functions, with the understanding that the quotient is defined only at those points $x$ of $E$ at which $g(x) \neq 0$. If $f$ assigns to each point $x$ of $E$ the same number $c$, then $f$ is said to be a constant function, or simply a constant, and we write $f = c$. If $f$ and $g$ are real functions, and if $f(x) \geq g(x)$ for every $x \in E$, we shall sometimes write $f \geq g$ for brevity.

Similarly, if $f$ and $g$ map $E$ into $\mathbb{R}^{k}$, we define $f + g$ and $f \cdot g$ by

$$(f + g)(x) = f(x) + g(x), \qquad (f \cdot g)(x) = f(x) \cdot g(x);$$

and if $\lambda$ is a real number, $(\lambda f)(x) = \lambda f(x)$.
=== 
**4.3 定义.** 设 $f$ 与 $g$ 是 $E$ 上的两个复函数。所谓 $f + g$，指的是使 $E$ 的每个点 $x$ 对应数 $f(x) + g(x)$ 的那个函数。类似地定义两个函数的差 $f - g$、积 $fg$、商 $f/g$，但要理解：商只在 $E$ 中那些满足 $g(x) \neq 0$ 的点 $x$ 处有定义。若 $f$ 使 $E$ 的每个点 $x$ 对应同一个数 $c$，则称 $f$ 为常函数，或简称常数，并写作 $f = c$。若 $f$ 与 $g$ 是实函数，且对每个 $x \in E$ 有 $f(x) \geq g(x)$，我们有时为简便起见写作 $f \geq g$。

类似地，若 $f$ 与 $g$ 把 $E$ 映入 $\mathbb{R}^{k}$，我们用

$$(f + g)(x) = f(x) + g(x), \qquad (f \cdot g)(x) = f(x) \cdot g(x)$$

定义 $f + g$ 与 $f \cdot g$；又若 $\lambda$ 是实数，则 $(\lambda f)(x) = \lambda f(x)$。
:::
:::

::: {.callout .theorem head="4.4 定理（极限的四则运算 / limits of sums, products, quotients）"}
::: {.bi}
**4.4 Theorem.** Suppose $E \subset X$, a metric space, $p$ is a limit point of $E$, $f$ and $g$ are complex functions on $E$, and

$$\lim_{x\to p} f(x) = A, \qquad \lim_{x\to p} g(x) = B.$$

Then

(a) $\lim_{x\to p} (f + g)(x) = A + B$;

(b) $\lim_{x\to p} (fg)(x) = AB$;

(c) $\lim_{x\to p} \left(\frac{f}{g}\right)(x) = \frac{A}{B}$, if $B \neq 0$.

*Proof.* In view of Theorem 4.2, these assertions follow immediately from the analogous properties of sequences (Theorem 3.3).

*Remark.* If $f$ and $g$ map $E$ into $\mathbb{R}^{k}$, then (a) remains true, and (b) becomes

(b') $\lim_{x\to p} (f \cdot g)(x) = A \cdot B$.

(Compare Theorem 3.4.)
=== 
**4.4 定理.** 设 $E \subset X$，$X$ 是度量空间，$p$ 是 $E$ 的极限点，$f$ 与 $g$ 是 $E$ 上的复函数，且

$$\lim_{x\to p} f(x) = A, \qquad \lim_{x\to p} g(x) = B.$$

则

(a) $\lim_{x\to p} (f + g)(x) = A + B$；

(b) $\lim_{x\to p} (fg)(x) = AB$；

(c) $\lim_{x\to p} \left(\frac{f}{g}\right)(x) = \frac{A}{B}$，若 $B \neq 0$。

*证明.* 由定理 4.2，这些断语立刻由序列的相应性质（定理 3.3）推出。

*注.* 若 $f$ 与 $g$ 把 $E$ 映入 $\mathbb{R}^{k}$，则 (a) 仍然成立，而 (b) 变成

(b') $\lim_{x\to p} (f \cdot g)(x) = A \cdot B$。

（比较定理 3.4。）
:::
:::


## 3. 连续：4.5–4.12 / Continuous functions

::: {.callout .definition head="4.5 定义（在一点连续 / continuity at a point）"}
::: {.bi}
**4.5 Definition.** Suppose $X$ and $Y$ are metric spaces, $E \subset X$, $p \in E$, and $f$ maps $E$ into $Y$. Then $f$ is said to be continuous at $p$ if for every $\varepsilon > 0$ there exists a $\delta > 0$ such that

$$d_{Y}(f(x), f(p)) < \varepsilon$$

for all points $x \in E$ for which $d_{X}(x, p) < \delta$.

If $f$ is continuous at every point of $E$, then $f$ is said to be continuous on $E$.

It should be noted that $f$ has to be defined at the point $p$ in order to be continuous at $p$. (Compare this with the remark following Definition 4.1.)

If $p$ is an isolated point of $E$, then our definition implies that every function $f$ which has $E$ as its domain of definition is continuous at $p$. For, no matter which $\varepsilon > 0$ we choose, we can pick $\delta > 0$ so that the only point $x \in E$ for which $d_{X}(x, p) < \delta$ is $x = p$; then

$$d_{Y}(f(x), f(p)) = 0 < \varepsilon.$$
=== 
**4.5 定义.** 设 $X$ 与 $Y$ 是度量空间，$E \subset X$，$p \in E$，$f$ 把 $E$ 映入 $Y$。如果对每个 $\varepsilon > 0$ 都存在 $\delta > 0$，使得对所有满足 $d_{X}(x, p) < \delta$ 的点 $x \in E$ 都有

$$d_{Y}(f(x), f(p)) < \varepsilon,$$

则称 $f$ 在 $p$ 处连续。

若 $f$ 在 $E$ 的每一点处都连续，则称 $f$ 在 $E$ 上连续。

应当注意，为了使 $f$ 在 $p$ 处连续，$f$ 必须在点 $p$ 处有定义。（把这一点与定义 4.1 之后的那段话比较。）

若 $p$ 是 $E$ 的孤立点，则我们的定义蕴涵：每个以 $E$ 为定义域的函数 $f$ 都在 $p$ 处连续。因为无论我们取怎样的 $\varepsilon > 0$，都能取到 $\delta > 0$，使得 $E$ 中满足 $d_{X}(x, p) < \delta$ 的点只有 $x = p$；于是

$$d_{Y}(f(x), f(p)) = 0 < \varepsilon.$$
:::
:::

::: {.callout .theorem head="4.6 定理（连续与极限的关系 / continuity via the limit）"}
::: {.bi}
**4.6 Theorem.** In the situation given in Definition 4.5, assume also that $p$ is a limit point of $E$. Then $f$ is continuous at $p$ if and only if $\lim_{x\to p} f(x) = f(p)$.

*Proof.* This is clear if we compare Definitions 4.1 and 4.5.

We now turn to compositions of functions. A brief statement of the following theorem is that a continuous function of a continuous function is continuous.
=== 
**4.6 定理.** 在定义 4.5 所给的情形下，再设 $p$ 是 $E$ 的极限点。则 $f$ 在 $p$ 处连续当且仅当 $\lim_{x\to p} f(x) = f(p)$。

*证明.* 只要把定义 4.1 与定义 4.5 比较一下，这就清楚了。

下面转向函数的复合。下面这条定理可以简略地这样表述：连续函数的连续函数是连续的。
:::
:::

::: {.callout .theorem head="4.7 定理（复合函数的连续性 / composition of continuous functions）"}
::: {.bi}
**4.7 Theorem.** Suppose $X$, $Y$, $Z$ are metric spaces, $E \subset X$, $f$ maps $E$ into $Y$, $g$ maps the range of $f$, $f(E)$, into $Z$, and $h$ is the mapping of $E$ into $Z$ defined by

$$h(x) = g(f(x)) \qquad (x \in E).$$

If $f$ is continuous at a point $p \in E$ and if $g$ is continuous at the point $f(p)$, then $h$ is continuous at $p$.

This function $h$ is called the composition or the composite of $f$ and $g$. The notation

$$h = g \circ f$$

is frequently used in this context.

*Proof.* Let $\varepsilon > 0$ be given. Since $g$ is continuous at $f(p)$, there exists $\eta > 0$ such that $d_{Z}(g(y), g(f(p))) < \varepsilon$ if $d_{Y}(y, f(p)) < \eta$ and $y \in f(E)$. Since $f$ is continuous at $p$, there exists $\delta > 0$ such that

$$d_{Y}(f(x), f(p)) < \eta \quad \text{if } d_{X}(x, p) < \delta \text{ and } x \in E.$$

It follows that

$$d_{Z}(h(x), h(p)) = d_{Z}(g(f(x)), g(f(p))) < \varepsilon$$

if $d_{X}(x, p) < \delta$ and $x \in E$. Thus $h$ is continuous at $p$.
=== 
**4.7 定理.** 设 $X$、$Y$、$Z$ 是度量空间，$E \subset X$，$f$ 把 $E$ 映入 $Y$，$g$ 把 $f$ 的值域 $f(E)$ 映入 $Z$，而 $h$ 是由

$$h(x) = g(f(x)) \qquad (x \in E)$$

定义的 $E$ 到 $Z$ 的映射。若 $f$ 在点 $p \in E$ 处连续，且 $g$ 在点 $f(p)$ 处连续，则 $h$ 在 $p$ 处连续。

这个函数 $h$ 叫做 $f$ 与 $g$ 的复合，或复合函数。这时常用记号

$$h = g \circ f.$$

*证明.* 给定 $\varepsilon > 0$。因 $g$ 在 $f(p)$ 处连续，存在 $\eta > 0$，使得当 $d_{Y}(y, f(p)) < \eta$ 且 $y \in f(E)$ 时 $d_{Z}(g(y), g(f(p))) < \varepsilon$。因 $f$ 在 $p$ 处连续，存在 $\delta > 0$，使得

$$d_{Y}(f(x), f(p)) < \eta \quad \text{当 } d_{X}(x, p) < \delta \text{ 且 } x \in E.$$

于是当 $d_{X}(x, p) < \delta$ 且 $x \in E$ 时

$$d_{Z}(h(x), h(p)) = d_{Z}(g(f(x)), g(f(p))) < \varepsilon.$$

故 $h$ 在 $p$ 处连续。
:::
:::

::: {.callout .theorem head="4.8 定理（连续当且仅当开集的原像开 / open preimages）"}
::: {.bi}
**4.8 Theorem.** A mapping $f$ of a metric space $X$ into a metric space $Y$ is continuous on $X$ if and only if $f^{-1}(V)$ is open in $X$ for every open set $V$ in $Y$.

(Inverse images are defined in Definition 2.2.) This is a very useful characterization of continuity.

*Proof.* Suppose $f$ is continuous on $X$ and $V$ is an open set in $Y$. We have to show that every point of $f^{-1}(V)$ is an interior point of $f^{-1}(V)$. So, suppose $p \in X$ and $f(p) \in V$. Since $V$ is open, there exists $\varepsilon > 0$ such that $y \in V$ if $d_{Y}(f(p), y) < \varepsilon$; and since $f$ is continuous at $p$, there exists $\delta > 0$ such that $d_{Y}(f(x), f(p)) < \varepsilon$ if $d_{X}(x, p) < \delta$. Thus $x \in f^{-1}(V)$ as soon as $d_{X}(x, p) < \delta$.

Conversely, suppose $f^{-1}(V)$ is open in $X$ for every open set $V$ in $Y$. Fix $p \in X$ and $\varepsilon > 0$, let $V$ be the set of all $y \in Y$ such that $d_{Y}(y, f(p)) < \varepsilon$. Then $V$ is open; hence $f^{-1}(V)$ is open; hence there exists $\delta > 0$ such that $x \in f^{-1}(V)$ as soon as $d_{X}(p, x) < \delta$. But if $x \in f^{-1}(V)$, then $f(x) \in V$, so that $d_{Y}(f(x), f(p)) < \varepsilon$.

This completes the proof.

**Corollary.** A mapping $f$ of a metric space $X$ into a metric space $Y$ is continuous if and only if $f^{-1}(C)$ is closed in $X$ for every closed set $C$ in $Y$.

This follows from the theorem, since a set is closed if and only if its complement is open, and since $f^{-1}(E^{c}) = [f^{-1}(E)]^{c}$ for every $E \subset Y$.

We now turn to complex-valued and vector-valued functions, and to functions defined on subsets of $\mathbb{R}^{k}$.
=== 
**4.8 定理.** 度量空间 $X$ 到度量空间 $Y$ 的映射 $f$ 在 $X$ 上连续，当且仅当对 $Y$ 中每个开集 $V$，$f^{-1}(V)$ 在 $X$ 中是开集。

（原像的定义见定义 2.2。）这是连续性的一个非常有用的刻画。

*证明.* 设 $f$ 在 $X$ 上连续，$V$ 是 $Y$ 中的开集。我们要证 $f^{-1}(V)$ 的每一点都是 $f^{-1}(V)$ 的内点。取 $p \in X$ 且 $f(p) \in V$。因 $V$ 是开集，存在 $\varepsilon > 0$，使得当 $d_{Y}(f(p), y) < \varepsilon$ 时 $y \in V$；又因 $f$ 在 $p$ 处连续，存在 $\delta > 0$，使得当 $d_{X}(x, p) < \delta$ 时 $d_{Y}(f(x), f(p)) < \varepsilon$。于是只要 $d_{X}(x, p) < \delta$ 就有 $x \in f^{-1}(V)$。

反之，设对 $Y$ 中每个开集 $V$，$f^{-1}(V)$ 在 $X$ 中都是开集。固定 $p \in X$ 与 $\varepsilon > 0$，令 $V$ 为一切满足 $d_{Y}(y, f(p)) < \varepsilon$ 的点 $y \in Y$ 之集。则 $V$ 是开集；于是 $f^{-1}(V)$ 是开集；于是存在 $\delta > 0$，使得只要 $d_{X}(p, x) < \delta$ 就有 $x \in f^{-1}(V)$。但若 $x \in f^{-1}(V)$，则 $f(x) \in V$，从而 $d_{Y}(f(x), f(p)) < \varepsilon$。

证毕。

**推论.** 度量空间 $X$ 到度量空间 $Y$ 的映射 $f$ 连续，当且仅当对 $Y$ 中每个闭集 $C$，$f^{-1}(C)$ 在 $X$ 中是闭集。

这由上述定理推出：一个集合是闭集当且仅当其余集是开集，且对每个 $E \subset Y$ 有 $f^{-1}(E^{c}) = [f^{-1}(E)]^{c}$。

下面转向复值函数与向量值函数，以及定义在 $\mathbb{R}^{k}$ 的某些子集上的函数。
:::
:::


::: {.callout .remark head="阐释：为什么「原像开」是最有用的刻画 / Why the preimage form is the one to keep"}
::: {.bi}
**It quantifies once instead of at every point.** 4.5 says "for every $p$, for every $\varepsilon$, there is $\delta$" — three nested quantifiers. 4.8 replaces all of it with one statement about sets, which is why proofs from here on can start with "let $V$ be open" and never write an $\varepsilon$.

**It composes.** $(g\circ f)^{-1}(V)=f^{-1}(g^{-1}(V))$, so composition of continuous maps is continuous by pure substitution — 4.7 reproves this with $\varepsilon$, and 4.8 does it in one line.

**It is what survives without a metric.** In a general topological space there is no $\varepsilon$ to write; "the preimage of every open set is open" is still a sentence. Every later use of continuity in this book — 4.14, 4.17, 4.22 — goes through 4.8 precisely for that reason.

**What it does not give.** 4.8 is a statement about continuity *on $X$*, not at a point. Pointwise continuity keeps needing 4.5.
=== 
**它只量词一次，而不是每点一次.** 4.5 是"对每个 $p$、对每个 $\varepsilon$，存在 $\delta$"——三层嵌套量词。4.8 把这一切换成一句关于集合的话，所以从此以后的证明可以开口就说"设 $V$ 开"，全程不写 $\varepsilon$。

**它能复合.** $(g\circ f)^{-1}(V)=f^{-1}(g^{-1}(V))$，于是连续映射的复合由纯粹的代换得到——4.7 用 $\varepsilon$ 重证了一遍，4.8 一行就完。

**它是没有度量时唯一活下来的形式.** 一般拓扑空间里没有 $\varepsilon$ 可写，"每个开集的原像开"仍然是一句有意义的话。全书后面每一次用连续——4.14、4.17、4.22——都走 4.8，原因就在这里。

**它不给什么.** 4.8 讲的是"在 $X$ 上连续"，不是"在某点连续"。逐点连续仍然要用 4.5。
:::
:::

::: {.callout .theorem head="4.9 定理（连续函数的和、积、商 / sums, products, quotients）"}
::: {.bi}
**4.9 Theorem.** Let $f$ and $g$ be complex continuous functions on a metric space $X$. Then $f + g$, $fg$, and $f/g$ are continuous on $X$.

In the last case, we must of course assume that $g(x) \neq 0$, for all $x \in X$.

*Proof.* At isolated points of $X$ there is nothing to prove. At limit points, the statement follows from Theorems 4.4 and 4.6.
=== 
**4.9 定理.** 设 $f$ 与 $g$ 是度量空间 $X$ 上的复连续函数。则 $f + g$、$fg$、$f/g$ 都在 $X$ 上连续。

在后一种情形，我们当然必须假设对一切 $x \in X$ 有 $g(x) \neq 0$。

*证明.* 在 $X$ 的孤立点处没有什么要证的。在极限点处，结论由定理 4.4 与定理 4.6 推出。
:::
:::

::: {.callout .theorem head="4.10 定理（向量值函数的连续性 / vector-valued functions）"}
::: {.bi}
**4.10 Theorem.**

(a) Let $f_{1}, \dots, f_{k}$ be real functions on a metric space $X$, and let $f$ be the mapping of $X$ into $\mathbb{R}^{k}$ defined by

$$(4.7)\qquad f(x) = (f_{1}(x), \dots, f_{k}(x)) \qquad (x \in X);$$

then $f$ is continuous if and only if each of the functions $f_{1}, \dots, f_{k}$ is continuous.

(b) If $f$ and $g$ are continuous mappings of $X$ into $\mathbb{R}^{k}$, then $f + g$ and $f \cdot g$ are continuous on $X$.

The functions $f_{1}, \dots, f_{k}$ are called the components of $f$. Note that $f + g$ is a mapping into $\mathbb{R}^{k}$, whereas $f \cdot g$ is a real function on $X$.

*Proof.* Part (a) follows from the inequalities

$$|f_{j}(x) - f_{j}(y)| \leq |f(x) - f(y)| = \left( \sum_{i=1}^{k} |f_{j}(x) - f_{j}(y)|^{2} \right)^{1/2},$$

for $j = 1, \dots, k$. Part (b) follows from (a) and Theorem 4.9.
=== 
**4.10 定理.**

(a) 设 $f_{1}, \dots, f_{k}$ 是度量空间 $X$ 上的实函数，而 $f$ 是由

$$(4.7)\qquad f(x) = (f_{1}(x), \dots, f_{k}(x)) \qquad (x \in X)$$

定义的 $X$ 到 $\mathbb{R}^{k}$ 的映射；则 $f$ 连续当且仅当 $f_{1}, \dots, f_{k}$ 中每个函数都连续。

(b) 若 $f$ 与 $g$ 是 $X$ 到 $\mathbb{R}^{k}$ 的连续映射，则 $f + g$ 与 $f \cdot g$ 在 $X$ 上连续。

函数 $f_{1}, \dots, f_{k}$ 叫做 $f$ 的分量。注意 $f + g$ 是到 $\mathbb{R}^{k}$ 的映射，而 $f \cdot g$ 是 $X$ 上的实函数。

*证明.* (a) 由下列不等式推出

$$|f_{j}(x) - f_{j}(y)| \leq |f(x) - f(y)| = \left( \sum_{i=1}^{k} |f_{j}(x) - f_{j}(y)|^{2} \right)^{1/2},$$

其中 $j = 1, \dots, k$。(b) 由 (a) 与定理 4.9 推出。
:::
:::

::: {.callout .example head="4.11 例（坐标函数、单项式、多项式 / coordinate functions and polynomials）"}
::: {.bi}
**4.11 Examples.** If $x_{1}, \dots, x_{k}$ are the coordinates of the point $x \in \mathbb{R}^{k}$, the functions $\varphi_{i}$ defined by

$$(4.8)\qquad \varphi_{i}(x) = x_{i} \qquad (x \in \mathbb{R}^{k})$$

are continuous on $\mathbb{R}^{k}$, since the inequality

$$|\varphi_{i}(x) - \varphi_{i}(y)| \leq |x - y|$$

shows that we may take $\delta = \varepsilon$ in Definition 4.5. The functions $\varphi_{i}$ are sometimes called the coordinate functions.

Repeated application of Theorem 4.9 then shows that every monomial

$$(4.9)\qquad x_{1}^{n_{1}} x_{2}^{n_{2}} \cdots x_{k}^{n_{k}}$$

where $n_{1}, \dots, n_{k}$ are nonnegative integers, is continuous on $\mathbb{R}^{k}$. The same is true of constant multiples of (4.9), since constants are evidently continuous. It follows that every polynomial $P$, given by

$$(4.10)\qquad P(x) = \sum c_{n_{1}\cdots n_{k}} x_{1}^{n_{1}} \cdots x_{k}^{n_{k}} \qquad (x \in \mathbb{R}^{k}),$$

is continuous on $\mathbb{R}^{k}$. Here the coefficients $c_{n_{1}\cdots n_{k}}$ are complex numbers, $n_{1}, \dots, n_{k}$ are nonnegative integers, and the sum in (4.10) has finitely many terms.

Furthermore, every rational function in $x_{1}, \dots, x_{k}$, that is, every quotient of two polynomials of the form (4.10), is continuous on $\mathbb{R}^{k}$ wherever the denominator is different from zero.

From the triangle inequality one sees easily that

$$(4.11)\qquad \big| |x| - |y| \big| \leq |x - y| \qquad (x, y \in \mathbb{R}^{k}).$$

Hence the mapping $x \to |x|$ is a continuous real function on $\mathbb{R}^{k}$.

If now $f$ is a continuous mapping from a metric space $X$ into $\mathbb{R}^{k}$, and if $\varphi$ is defined on $X$ by setting $\varphi(p) = |f(p)|$, it follows, by Theorem 4.7, that $\varphi$ is a continuous real function on $X$.
=== 
**4.11 例.** 若 $x_{1}, \dots, x_{k}$ 是点 $x \in \mathbb{R}^{k}$ 的坐标，则由

$$(4.8)\qquad \varphi_{i}(x) = x_{i} \qquad (x \in \mathbb{R}^{k})$$

定义的函数 $\varphi_{i}$ 在 $\mathbb{R}^{k}$ 上连续，因为不等式

$$|\varphi_{i}(x) - \varphi_{i}(y)| \leq |x - y|$$

表明在定义 4.5 中可取 $\delta = \varepsilon$。函数 $\varphi_{i}$ 有时叫做坐标函数。

反复应用定理 4.9 就得到：每个单项式

$$(4.9)\qquad x_{1}^{n_{1}} x_{2}^{n_{2}} \cdots x_{k}^{n_{k}}$$

（其中 $n_{1}, \dots, n_{k}$ 是非负整数）都在 $\mathbb{R}^{k}$ 上连续。(4.9) 的常数倍也如此，因为常数显然连续。由此可知，每个多项式 $P$

$$(4.10)\qquad P(x) = \sum c_{n_{1}\cdots n_{k}} x_{1}^{n_{1}} \cdots x_{k}^{n_{k}} \qquad (x \in \mathbb{R}^{k})$$

都在 $\mathbb{R}^{k}$ 上连续。这里系数 $c_{n_{1}\cdots n_{k}}$ 是复数，$n_{1}, \dots, n_{k}$ 是非负整数，且 (4.10) 中的和只有有限多项。

此外，$x_{1}, \dots, x_{k}$ 的每个有理函数，即形如 (4.10) 的两个多项式之商，在分母不为零的一切点处都在 $\mathbb{R}^{k}$ 上连续。

由三角不等式容易看出

$$(4.11)\qquad \big| |x| - |y| \big| \leq |x - y| \qquad (x, y \in \mathbb{R}^{k}).$$

因此映射 $x \to |x|$ 是 $\mathbb{R}^{k}$ 上的连续实函数。

现在设 $f$ 是度量空间 $X$ 到 $\mathbb{R}^{k}$ 的连续映射，而 $\varphi$ 由 $\varphi(p) = |f(p)|$ 定义在 $X$ 上，则由定理 4.7 可知，$\varphi$ 是 $X$ 上的连续实函数。
:::
:::

::: {.callout .remark head="4.12 注（定义域之外的余集不起作用 / the complement of the domain plays no role）"}
::: {.bi}
**4.12 Remark.** We defined the notion of continuity for functions defined on a subset $E$ of a metric space $X$. However, the complement of $E$ in $X$ plays no role whatever in this definition (note that the situation was somewhat different for limits of functions). Accordingly, we lose nothing of interest by discarding the complement of the domain of $f$. This means that we may just as well talk only about continuous mappings of one metric space into another, rather than of mappings of subsets. This simplifies statements and proofs of some theorems. We have already made use of this principle in Theorems 4.8 to 4.10, and will continue to do so in the following section on compactness.
=== 
**4.12 注.** 我们是对定义在度量空间 $X$ 的子集 $E$ 上的函数定义连续性的。然而，$E$ 在 $X$ 中的余集在这个定义里完全不起作用（注意，函数极限的情形与此有些不同）。因此，把 $f$ 的定义域的余集扔掉，我们不会失掉任何有意思的东西。这意味着，我们不妨只谈一个度量空间到另一个度量空间的连续映射，而不谈子集上的映射。这简化了一些定理的陈述与证明。我们在定理 4.8 至 4.10 中已经用过这条原则，在下面讨论紧性的一节中还将继续使用。
:::
:::


## 4. 紧性与连续：4.13–4.20 / Continuity and compactness

::: {.callout .definition head="4.13 定义（有界映射 / bounded mapping）"}
::: {.bi}
**4.13 Definition.** A mapping $f$ of a set $E$ into $\mathbb{R}^{k}$ is said to be *bounded* if there is a real number $M$ such that $|f(x)| \leq M$ for all $x \in E$.
=== 
**4.13 定义.** 集合 $E$ 到 $\mathbb{R}^{k}$ 的映射 $f$ 称为**有界**的，如果存在一个实数 $M$，使得对一切 $x \in E$ 都有 $|f(x)| \leq M$。
:::
:::

::: {.callout .theorem head="4.14 定理（紧集的连续像仍紧 / continuous image of a compact set）"}
::: {.bi}
**4.14 Theorem.** Suppose $f$ is a continuous mapping of a compact metric space $X$ into a metric space $Y$. Then $f(X)$ is compact.

*Proof.* Let $\{V_{\alpha}\}$ be an open cover of $f(X)$. Since $f$ is continuous, Theorem 4.8 shows that each of the sets $f^{-1}(V_{\alpha})$ is open. Since $X$ is compact, there are finitely many indices, say $\alpha_1, \dots, \alpha_n$, such that

$$(4.12)\qquad X \subset f^{-1}(V_{\alpha_1}) \cup \cdots \cup f^{-1}(V_{\alpha_n}).$$

Since $f(f^{-1}(E)) \subset E$ for every $E \subset Y$, (4.12) implies that

$$(4.13)\qquad f(X) \subset V_{\alpha_1} \cup \cdots \cup V_{\alpha_n}.$$

This completes the proof.

*Note:* We have used the relation $f(f^{-1}(E)) \subset E$, valid for $E \subset Y$. If $E \subset X$, then $f^{-1}(f(E)) \supset E$; equality need not hold in either case.

We shall now deduce some consequences of Theorem 4.14.
=== 
**4.14 定理.** 设 $f$ 是紧度量空间 $X$ 到度量空间 $Y$ 的连续映射，则 $f(X)$ 是紧的。

*证明.* 设 $\{V_{\alpha}\}$ 是 $f(X)$ 的一个开覆盖。由于 $f$ 连续，定理 4.8 说明每个集合 $f^{-1}(V_{\alpha})$ 都是开集。由于 $X$ 紧，存在有限多个指标，比如 $\alpha_1, \dots, \alpha_n$，使得

$$(4.12)\qquad X \subset f^{-1}(V_{\alpha_1}) \cup \cdots \cup f^{-1}(V_{\alpha_n}).$$

由于对每个 $E \subset Y$ 都有 $f(f^{-1}(E)) \subset E$，(4.12) 蕴含

$$(4.13)\qquad f(X) \subset V_{\alpha_1} \cup \cdots \cup V_{\alpha_n}.$$

这就完成了证明。

*注.* 我们用到了关系 $f(f^{-1}(E)) \subset E$，它对 $E \subset Y$ 成立。若 $E \subset X$，则 $f^{-1}(f(E)) \supset E$；两种情形下等号都未必成立。

下面我们从定理 4.14 推出一些推论。
:::
:::

::: {.callout .theorem head="4.15 定理（值域闭且有界 / closed and bounded image）"}
::: {.bi}
**4.15 Theorem.** If $f$ is a continuous mapping of a compact metric space $X$ into $\mathbb{R}^{k}$, then $f(X)$ is closed and bounded. Thus, $f$ is bounded.

This follows from Theorem 2.41. The result is particularly important when $f$ is real:
=== 
**4.15 定理.** 若 $f$ 是紧度量空间 $X$ 到 $\mathbb{R}^{k}$ 的连续映射，则 $f(X)$ 是闭的且是有界的。于是 $f$ 是有界的。

这由定理 2.41 推出。当 $f$ 是实函数时，这个结果尤其重要：
:::
:::

::: {.callout .theorem head="4.16 定理（紧集上连续实函数取到最大最小值 / maximum and minimum are attained）"}
::: {.bi}
**4.16 Theorem.** Suppose $f$ is a continuous real function on a compact metric space $X$, and

$$(4.14)\qquad M = \sup_{p \in X} f(p), \qquad m = \inf_{p \in X} f(p).$$

Then there exist points $p, q \in X$ such that $f(p) = M$ and $f(q) = m$.

The notation in (4.14) means that $M$ is the least upper bound of the set of all numbers $f(p)$, where $p$ ranges over $X$, and that $m$ is the greatest lower bound of this set of numbers.

The conclusion may also be stated as follows: *There exist points $p$ and $q$ in $X$ such that $f(q) \leq f(x) \leq f(p)$ for all $x \in X$*; that is, $f$ attains its maximum (at $p$) and its minimum (at $q$).

*Proof.* By Theorem 4.15, $f(X)$ is a closed and bounded set of real numbers; hence $f(X)$ contains

$$M = \sup f(X) \qquad \text{and} \qquad m = \inf f(X),$$

by Theorem 2.28.
=== 
**4.16 定理.** 设 $f$ 是紧度量空间 $X$ 上的连续实函数，并且

$$(4.14)\qquad M = \sup_{p \in X} f(p), \qquad m = \inf_{p \in X} f(p).$$

则存在点 $p, q \in X$，使得 $f(p) = M$ 且 $f(q) = m$。

(4.14) 中的记号表示：$M$ 是当 $p$ 取遍 $X$ 时一切数 $f(p)$ 所成集合的最小上界，而 $m$ 是这个数集的最大下界。

结论也可以这样陈述：*存在 $X$ 中的点 $p$ 与 $q$，使得对一切 $x \in X$ 都有 $f(q) \leq f(x) \leq f(p)$*；也就是说，$f$ 取到它的最大值（在 $p$ 处）与最小值（在 $q$ 处）。

*证明.* 由定理 4.15，$f(X)$ 是实数的一个闭且有界的集合；因此由定理 2.28，$f(X)$ 含有

$$M = \sup f(X) \qquad \text{与} \qquad m = \inf f(X).$$

:::
:::

::: {.callout .theorem head="4.17 定理（紧集上连续一一映射的逆映射连续 / inverse of a continuous bijection）"}
::: {.bi}
**4.17 Theorem.** Suppose $f$ is a continuous 1-1 mapping of a compact metric space $X$ onto a metric space $Y$. Then the inverse mapping $f^{-1}$ defined on $Y$ by

$$f^{-1}(f(x)) = x \qquad (x \in X)$$

is a continuous mapping of $Y$ onto $X$.

*Proof.* Applying Theorem 4.8 to $f^{-1}$ in place of $f$, we see that it suffices to prove that $f(V)$ is an open set in $Y$ for every open set $V$ in $X$. Fix such a set $V$.

The complement $V^{c}$ of $V$ is closed in $X$, hence compact (Theorem 2.35); hence $f(V^{c})$ is a compact subset of $Y$ (Theorem 4.14) and so is closed in $Y$ (Theorem 2.34). Since $f$ is one-to-one and onto, $f(V)$ is the complement of $f(V^{c})$. Hence $f(V)$ is open.
=== 
**4.17 定理.** 设 $f$ 是紧度量空间 $X$ 到度量空间 $Y$ 上的连续一一映射。则由

$$f^{-1}(f(x)) = x \qquad (x \in X)$$

在 $Y$ 上定义的逆映射 $f^{-1}$ 是 $Y$ 到 $X$ 上的连续映射。

*证明.* 把定理 4.8 施于 $f^{-1}$ 以代替 $f$，可见只需证明：对 $X$ 的每个开集 $V$，$f(V)$ 都是 $Y$ 中的开集。固定这样一个集合 $V$。

$V$ 的余集 $V^{c}$ 在 $X$ 中是闭的，因而是紧的（定理 2.35）；于是 $f(V^{c})$ 是 $Y$ 的紧子集（定理 4.14），从而是 $Y$ 中的闭集（定理 2.34）。由于 $f$ 是一一的并且是到上的，$f(V)$ 是 $f(V^{c})$ 的余集。故 $f(V)$ 是开集。
:::
:::

::: {.callout .definition head="4.18 定义（一致连续 / uniform continuity）"}
::: {.bi}
**4.18 Definition.** Let $f$ be a mapping of a metric space $X$ into a metric space $Y$. We say that $f$ is *uniformly continuous* on $X$ if for every $\varepsilon > 0$ there exists $\delta > 0$ such that

$$(4.15)\qquad d_{Y}(f(p), f(q)) < \varepsilon$$

for all $p$ and $q$ in $X$ for which $d_{X}(p, q) < \delta$.

Let us consider the differences between the concepts of continuity and of uniform continuity. First, uniform continuity is a property of a function on a set, whereas continuity can be defined at a single point. To ask whether a given function is uniformly continuous at a certain point is meaningless. Second, if $f$ is continuous on $X$, then it is possible to find, for each $\varepsilon > 0$ and for each point $p$ of $X$, a number $\delta > 0$ having the property specified in Definition 4.5. This $\delta$ depends on $\varepsilon$ *and* on $p$. If $f$ is, however, uniformly continuous on $X$, then it is possible, for each $\varepsilon > 0$, to find *one* number $\delta > 0$ which will do for *all* points $p$ of $X$.

Evidently, every uniformly continuous function is continuous. That the two concepts are equivalent on compact sets follows from the next theorem.
=== 
**4.18 定义.** 设 $f$ 是度量空间 $X$ 到度量空间 $Y$ 的映射。若对每个 $\varepsilon > 0$ 都存在 $\delta > 0$，使得对 $X$ 中一切满足 $d_{X}(p, q) < \delta$ 的 $p$ 与 $q$ 都有

$$(4.15)\qquad d_{Y}(f(p), f(q)) < \varepsilon$$

则称 $f$ 在 $X$ 上**一致连续**。

我们来看看连续与一致连续这两个概念的差别。第一，一致连续是函数在一个集合上的性质，而连续可以在单个点上定义。问一个给定函数在某一点处是否一致连续，是没有意义的。第二，若 $f$ 在 $X$ 上连续，则对每个 $\varepsilon > 0$ 与 $X$ 的每个点 $p$，都能找到具有定义 4.5 所指定性质的一个数 $\delta > 0$。这个 $\delta$ 依赖于 $\varepsilon$，*也*依赖于 $p$。然而若 $f$ 在 $X$ 上一致连续，则对每个 $\varepsilon > 0$，都能找到*一个*数 $\delta > 0$，它对 $X$ 的*所有*点 $p$ 都管用。

显然，每个一致连续函数都是连续的。这两个概念在紧集上等价，这一点由下一定理推出。
:::
:::

::: {.callout .theorem head="4.19 定理（紧集上连续即一致连续 / Heine–Cantor）"}
::: {.bi}
**4.19 Theorem.** Let $f$ be a continuous mapping of a compact metric space $X$ into a metric space $Y$. Then $f$ is uniformly continuous on $X$.

*Proof.* Let $\varepsilon > 0$ be given. Since $f$ is continuous, we can associate to each point $p \in X$ a positive number $\phi(p)$ such that

$$(4.16)\qquad q \in X,\ d_{X}(p, q) < \phi(p) \quad \text{implies} \quad d_{Y}(f(p), f(q)) < \frac{\varepsilon}{2}.$$

Let $J(p)$ be the set of all $q \in X$ for which

$$(4.17)\qquad d_{X}(p, q) < \frac{1}{2}\phi(p).$$

Since $p \in J(p)$, the collection of all sets $J(p)$ is an open cover of $X$; since $X$ is compact, there is a finite set of points $p_1, \dots, p_n$ in $X$, such that

$$(4.18)\qquad X \subset J(p_1) \cup \cdots \cup J(p_n).$$

We put

$$(4.19)\qquad \delta = \frac{1}{2} \min\{\phi(p_1), \dots, \phi(p_n)\}.$$

Then $\delta > 0$. (This is one point where the finiteness of the covering, inherent in the definition of compactness, is essential. The minimum of a finite set of positive numbers is positive, whereas the inf of an infinite set of positive numbers may very well be $0$.)

Now let $q$ and $p$ be points of $X$ such that $d_{X}(p, q) < \delta$. By (4.18), there is an integer $m$, $1 \leq m \leq n$, such that $p \in J(p_m)$; hence

$$(4.20)\qquad d_{X}(p, p_m) < \frac{1}{2}\phi(p_m),$$

and we also have

$$d_{X}(q, p_m) \leq d_{X}(p, q) + d_{X}(p, p_m) < \delta + \frac{1}{2}\phi(p_m) \leq \phi(p_m).$$

Finally, (4.16) shows that therefore

$$d_{Y}(f(p), f(q)) \leq d_{Y}(f(p), f(p_m)) + d_{Y}(f(q), f(p_m)) < \varepsilon.$$

This completes the proof.

An alternative proof is sketched in Exercise 4.10.

We now proceed to show that compactness is essential in the hypotheses of Theorems 4.14, 4.15, 4.16, and 4.19.
=== 
**4.19 定理.** 设 $f$ 是紧度量空间 $X$ 到度量空间 $Y$ 的连续映射，则 $f$ 在 $X$ 上一致连续。

*证明.* 给定 $\varepsilon > 0$。由于 $f$ 连续，我们可以对每个点 $p \in X$ 配上一个正数 $\phi(p)$，使得

$$(4.16)\qquad q \in X,\ d_{X}(p, q) < \phi(p) \quad \text{蕴含} \quad d_{Y}(f(p), f(q)) < \frac{\varepsilon}{2}.$$

令 $J(p)$ 为一切满足下式的 $q \in X$ 所成之集：

$$(4.17)\qquad d_{X}(p, q) < \frac{1}{2}\phi(p).$$

由于 $p \in J(p)$，一切集合 $J(p)$ 之族是 $X$ 的开覆盖；而 $X$ 紧，故 $X$ 中存在有限个点 $p_1, \dots, p_n$，使得

$$(4.18)\qquad X \subset J(p_1) \cup \cdots \cup J(p_n).$$

令

$$(4.19)\qquad \delta = \frac{1}{2} \min\{\phi(p_1), \dots, \phi(p_n)\}.$$

则 $\delta > 0$。（这是覆盖的有限性——紧性的定义所固有的那种有限性——真正不可缺少的一点。有限多个正数的最小值是正的，而无限多个正数的下确界很可能就是 $0$。）

现在设 $q$ 与 $p$ 是 $X$ 中的点，满足 $d_{X}(p, q) < \delta$。由 (4.18)，存在整数 $m$，$1 \leq m \leq n$，使得 $p \in J(p_m)$；于是

$$(4.20)\qquad d_{X}(p, p_m) < \frac{1}{2}\phi(p_m),$$

并且我们还有

$$d_{X}(q, p_m) \leq d_{X}(p, q) + d_{X}(p, p_m) < \delta + \frac{1}{2}\phi(p_m) \leq \phi(p_m).$$

最后，(4.16) 表明因此

$$d_{Y}(f(p), f(q)) \leq d_{Y}(f(p), f(p_m)) + d_{Y}(f(q), f(p_m)) < \varepsilon.$$

这就完成了证明。

另一个证明的概要见习题 4.10。

现在我们来证明，在定理 4.14、4.15、4.16 与 4.19 的假设中，紧性是必不可少的。
:::
:::


::: {.callout .remark head="阐释：紧性把「逐点」升格为「一致」 / Compactness upgrades pointwise to uniform"}
::: {.bi}
**The proof is the slogan in §1.** Continuity gives, for each $p$, a radius $\varphi(p)$ that works near $p$; the balls of radius $\varphi(p)/2$ cover $X$; compactness extracts finitely many centres $p_{1},\dots,p_{n}$; and $\delta=\tfrac12\min\varphi(p_{i})$ works everywhere. The finiteness is spent exactly once, and it is indispensable: an infinite family has no positive minimum.

**4.20 is its converse.** For every noncompact $E\subset\mathbb{R}$ there is a continuous function on $E$ that fails to be uniformly continuous — $f(x)=1/x$ on $(0,1)$ is the standard witness. So "compact" is not a convenience in 4.19; it is the hypothesis.

**The same mechanism elsewhere.** Uniform convergence on compacta (Chapter 7), equicontinuity in Arzelà–Ascoli, tightness in Prokhorov: each is "a compactness assumption turns a family of local choices into one global choice".
=== 
**证明就是 §1 那句口号.** 连续给每点 $p$ 一个在 $p$ 附近管用的半径 $\varphi(p)$；以 $\varphi(p)/2$ 为半径的球覆盖 $X$；紧性抽出有限个中心 $p_{1},\dots,p_{n}$；于是 $\delta=\tfrac12\min\varphi(p_{i})$ 到处管用。有限性只用了一次，而且不能省：无限族没有正的最小值。

**4.20 是它的逆否.** 对每个非紧的 $E\subset\mathbb{R}$，都存在 $E$ 上连续却不一致连续的函数——$(0,1)$ 上的 $f(x)=1/x$ 是标准见证。所以 4.19 里的"紧"不是图方便，而是假设本身。

**同一机制在别处.** 紧集上的一致收敛（第 7 章）、Arzelà–Ascoli 的等度连续、Prokhorov 的胎紧：都是"一条紧性假设，把一族局部选择变成一个整体选择"。
:::
:::

::: {.callout .theorem head="4.20 定理（4.14–4.19 中紧性不可去掉 / compactness cannot be dropped）"}
::: {.bi}
**4.20 Theorem.** Let $E$ be a noncompact set in $\mathbb{R}^{1}$. Then

(a) there exists a continuous function on $E$ which is not bounded;

(b) there exists a continuous and bounded function on $E$ which has no maximum.

If, in addition, $E$ is bounded, then

(c) there exists a continuous function on $E$ which is not uniformly continuous.

*Proof.* Suppose first that $E$ is bounded, so that there exists a limit point $x_0$ of $E$ which is not a point of $E$. Consider

$$(4.21)\qquad f(x) = \frac{1}{x - x_0} \qquad (x \in E).$$

This is continuous on $E$ (Theorem 4.9), but evidently unbounded. To see that (4.21) is not uniformly continuous, let $\varepsilon > 0$ and $\delta > 0$ be arbitrary, and choose a point $x \in E$ such that $|x - x_0| < \delta$. Taking $t$ close enough to $x_0$, we can then make the difference $|f(t) - f(x)|$ greater than $\varepsilon$, although $|t - x| < \delta$. Since this is true for every $\delta > 0$, $f$ is not uniformly continuous on $E$.

The function $g$ given by

$$(4.22)\qquad g(x) = \frac{1}{1 + (x - x_0)^{2}} \qquad (x \in E)$$

is continuous on $E$ and is bounded, since $0 < g(x) < 1$. It is clear that

$$\sup_{x \in E} g(x) = 1,$$

whereas $g(x) < 1$ for all $x \in E$. Thus $g$ has no maximum on $E$.

Having proved the theorem for bounded sets $E$, let us now suppose that $E$ is unbounded. Then $f(x) = x$ establishes (a), whereas

$$(4.23)\qquad h(x) = \frac{x^{2}}{1 + x^{2}} \qquad (x \in E)$$

establishes (b), since

$$\sup_{x \in E} h(x) = 1$$

and $h(x) < 1$ for all $x \in E$.

Assertion (c) would be false if boundedness were omitted from the hypotheses. For, let $E$ be the set of all integers. Then every function defined on $E$ is uniformly continuous on $E$. To see this, we need merely take $\delta < 1$ in Definition 4.18.

We conclude this section by showing that compactness is also essential in Theorem 4.17.
=== 
**4.20 定理.** 设 $E$ 是 $\mathbb{R}^{1}$ 中的非紧集。则

(a) 存在 $E$ 上的连续函数，它无界；

(b) 存在 $E$ 上的连续有界函数，它没有最大值。

又若 $E$ 还是有界的，则

(c) 存在 $E$ 上的连续函数，它不一致连续。

*证明.* 先设 $E$ 有界，于是存在 $E$ 的一个极限点 $x_0$，它不是 $E$ 的点。考虑

$$(4.21)\qquad f(x) = \frac{1}{x - x_0} \qquad (x \in E).$$

它在 $E$ 上连续（定理 4.9），但显然无界。为看出 (4.21) 不一致连续，任取 $\varepsilon > 0$ 与 $\delta > 0$，并选一点 $x \in E$ 使 $|x - x_0| < \delta$。再取 $t$ 充分接近 $x_0$，就能使差 $|f(t) - f(x)|$ 大于 $\varepsilon$，尽管 $|t - x| < \delta$。既然这对每个 $\delta > 0$ 都成立，$f$ 在 $E$ 上不一致连续。

由

$$(4.22)\qquad g(x) = \frac{1}{1 + (x - x_0)^{2}} \qquad (x \in E)$$

给出的函数 $g$ 在 $E$ 上连续且有界，因为 $0 < g(x) < 1$。显然

$$\sup_{x \in E} g(x) = 1,$$

而对一切 $x \in E$ 有 $g(x) < 1$。所以 $g$ 在 $E$ 上没有最大值。

对有界集 $E$ 证明了定理之后，现在设 $E$ 无界。此时 $f(x) = x$ 给出 (a)，而

$$(4.23)\qquad h(x) = \frac{x^{2}}{1 + x^{2}} \qquad (x \in E)$$

给出 (b)，因为

$$\sup_{x \in E} h(x) = 1$$

且对一切 $x \in E$ 有 $h(x) < 1$。

若从假设中去掉有界性，断言 (c) 就是假的。因为取 $E$ 为一切整数之集，则定义在 $E$ 上的每个函数都在 $E$ 上一致连续：为看出这一点，只需在定义 4.18 中取 $\delta < 1$。

本节最后，我们说明在定理 4.17 中紧性同样是必不可少的。
:::
:::


## 5. 连通性与连续：4.21–4.22 / Continuity and connectedness

::: {.callout .example head="4.21 例（半开区间上的角度映射 / the angle map on a half-open interval）"}
::: {.bi}
**4.21 Example.** Let $X$ be the half-open interval $[0, 2\pi)$ on the real line, and let $f$ be the mapping of $X$ onto the circle $Y$ consisting of all points whose distance from the origin is $1$, given by

$$(4.24)\qquad f(t) = (\cos t, \sin t) \qquad (0 \leq t < 2\pi).$$

The continuity of the trigonometric functions cosine and sine, as well as their periodicity properties, will be established in Chap. 8. These results show that $f$ is a continuous 1-1 mapping of $X$ onto $Y$.

However, the inverse mapping (which exists, since $f$ is one-to-one and onto) fails to be continuous at the point $(1, 0) = f(0)$. Of course, $X$ is not compact in this example. (It may be of interest to observe that $f^{-1}$ fails to be continuous in spite of the fact that $Y$ *is* compact!)
=== 
**4.21 例.** 设 $X$ 是实轴上的半开区间 $[0, 2\pi)$，并设 $f$ 是由

$$(4.24)\qquad f(t) = (\cos t, \sin t) \qquad (0 \leq t < 2\pi).$$

给出的、$X$ 到圆 $Y$ 上的映射，其中 $Y$ 由到原点距离为 $1$ 的一切点组成。

三角函数余弦与正弦的连续性，以及它们的周期性，将在第 8 章建立。这些结果表明 $f$ 是 $X$ 到 $Y$ 上的连续一一映射。

然而，逆映射（它存在，因为 $f$ 是一一且到上的）在点 $(1, 0) = f(0)$ 处不连续。当然，在这个例子里 $X$ 不是紧的。（值得注意的是：尽管 $Y$ *是*紧的，$f^{-1}$ 仍然不连续！）
:::
:::

::: {.callout .theorem head="4.22 定理（连通集的连续像连通 / continuous image of a connected set）"}
::: {.bi}
**4.22 Theorem.** If $f$ is a continuous mapping of a metric space $X$ into a metric space $Y$, and if $E$ is a connected subset of $X$, then $f(E)$ is connected.

*Proof.* Assume, on the contrary, that $f(E) = A \cup B$, where $A$ and $B$ are nonempty separated subsets of $Y$. Put $G = E \cap f^{-1}(A)$, $H = E \cap f^{-1}(B)$.

Then $E = G \cup H$, and neither $G$ nor $H$ is empty.

Since $A \subset \overline{A}$ (the closure of $A$), we have $G \subset f^{-1}(\overline{A})$; the latter set is closed, since $f$ is continuous; hence $\overline{G} \subset f^{-1}(\overline{A})$. It follows that $f(\overline{G}) \subset \overline{A}$. Since $f(H) = B$ and $\overline{A} \cap B$ is empty, we conclude that $\overline{G} \cap H$ is empty.

The same argument shows that $G \cap \overline{H}$ is empty. Thus $G$ and $H$ are separated. This is impossible if $E$ is connected.
=== 
**4.22 定理.** 若 $f$ 是度量空间 $X$ 到度量空间 $Y$ 的连续映射，且 $E$ 是 $X$ 的连通子集，则 $f(E)$ 连通。

*证明.* 反设 $f(E) = A \cup B$，其中 $A$ 与 $B$ 是 $Y$ 的非空分离子集。令 $G = E \cap f^{-1}(A)$，$H = E \cap f^{-1}(B)$。

则 $E = G \cup H$，且 $G$ 与 $H$ 都不空。

由于 $A \subset \overline{A}$（$A$ 的闭包），我们有 $G \subset f^{-1}(\overline{A})$；后一集合是闭的，因为 $f$ 连续；故 $\overline{G} \subset f^{-1}(\overline{A})$。由此推出 $f(\overline{G}) \subset \overline{A}$。又因 $f(H) = B$ 且 $\overline{A} \cap B$ 为空，我们断定 $\overline{G} \cap H$ 为空。

同样的论证表明 $G \cap \overline{H}$ 为空。因此 $G$ 与 $H$ 分离。这与 $E$ 连通矛盾。
:::
:::


::: {.callout .remark head="阐释：连通性给出的不只是中间值 / Connectedness gives more than the IVT"}
::: {.bi}
**The statement is about images, not about values.** 4.22 says the image of a connected set is connected. The intermediate value theorem is only the shadow of this on the line, where connected $=$ interval (2.47): an interval containing $f(a)$ and $f(b)$ contains everything between them.

**It also forbids splitting.** The same theorem says the image cannot be two separated pieces, which is the statement used when one argues that a continuous function on a connected domain cannot jump between two level sets.

**Why 2.47 has to be quoted.** Without it, 4.22 only says "$f(E)$ is connected", and a reader who does not know that connected subsets of $\mathbb{R}$ are intervals has learned nothing usable. This is also why 4.22 sits after Chapter 2 rather than before it.
=== 
**这条定理讲的是像，不是取值.** 4.22 说连通集的像连通。中间值定理只是它在实轴上的影子——那里连通 $=$ 区间（2.47）：一个含 $f(a)$ 与 $f(b)$ 的区间，自然含两者之间的一切。

**它同时禁止分裂.** 同一条定理还说像不能分成两块分离的部分；当你要论证"连通区域上的连续函数不能从一条水平集跳到另一条"时，用的就是这句话。

**为什么必须引 2.47.** 没有它，4.22 只说了"$f(E)$ 连通"，而不知道"实轴的连通子集就是区间"的读者等于什么都没得到。这也是 4.22 排在第 2 章之后而不是之前的原因。
:::
:::


## 6. 间断点：4.23–4.27 / Discontinuities

::: {.callout .theorem head="4.23 定理（连续函数取到一切中间值 / a continuous function assumes all intermediate values）"}
::: {.bi}
**4.23 Theorem.** Let $f$ be a continuous real function on the interval $[a,b]$. If $f(a)<f(b)$ and if $c$ is a number such that $f(a)<c<f(b)$, then there exists a point $x\in(a,b)$ such that $f(x)=c$.

A similar result holds, of course, if $f(a)>f(b)$. Roughly speaking, the theorem says that a continuous real function assumes all intermediate values on an interval.

*Proof.* By Theorem 2.47, $[a,b]$ is connected; hence Theorem 4.22 shows that $f([a,b])$ is a connected subset of $\mathbb{R}^{1}$, and the assertion follows if we appeal once more to Theorem 2.47.
=== 
**4.23 定理.** 设 $f$ 是区间 $[a,b]$ 上的连续实函数。若 $f(a)<f(b)$，且 $c$ 是满足 $f(a)<c<f(b)$ 的数，则存在点 $x\in(a,b)$ 使 $f(x)=c$。

当然，若 $f(a)>f(b)$，有类似的结论。粗略地说，这定理是说：连续实函数在区间上取到一切中间值。

*证明.* 由定理 2.47，$[a,b]$ 连通；于是定理 4.22 表明 $f([a,b])$ 是 $\mathbb{R}^{1}$ 的连通子集，再引用一次定理 2.47 即得结论。
:::
:::

::: {.callout .remark head="4.24 注（4.23 并没有逆命题 / Theorem 4.23 has no converse）"}
::: {.bi}
**4.24 Remark.** At first glance, it might seem that Theorem 4.23 has a converse. That is, one might think that if for any two points $x_{1}<x_{2}$ and for any number $c$ between $f(x_{1})$ and $f(x_{2})$ there is a point $x$ in $(x_{1},x_{2})$ such that $f(x)=c$, then $f$ must be continuous.

That this is not so may be concluded from Example 4.27(d).
=== 
**4.24 注.** 初看之下，定理 4.23 似乎有逆命题。也就是说，人们可能以为：若对任意两点 $x_{1}<x_{2}$、任意介于 $f(x_{1})$ 与 $f(x_{2})$ 之间的数 $c$，都存在 $x\in(x_{1},x_{2})$ 使 $f(x)=c$，那么 $f$ 必定连续。

由例 4.27(d) 可以看出并非如此。
:::
:::

::: {.callout .definition head="4.25 定义（右极限与左极限 / right-hand and left-hand limits）"}
::: {.bi}
If $x$ is a point in the domain of definition of the function $f$ at which $f$ is not continuous, we say that $f$ is discontinuous at $x$, or that $f$ has a discontinuity at $x$. If $f$ is defined on an interval or on a segment, it is customary to divide discontinuities into two types. Before giving this classification, we have to define the right-hand and the left-hand limits of $f$ at $x$, which we denote by $f(x+)$ and $f(x-)$, respectively.

**4.25 Definition.** Let $f$ be defined on $(a,b)$. Consider any point $x$ such that $a\le x<b$. We write
$$f(x+)=q$$
if $f(t_{n})\to q$ as $n\to\infty$, for all sequences $(t_{n})$ in $(x,b)$ such that $t_{n}\to x$. To obtain the definition of $f(x-)$, for $a<x\le b$, we restrict ourselves to sequences $(t_{n})$ in $(a,x)$.

It is clear that for any point $x$ of $(a,b)$, $\lim_{t\to x} f(t)$ exists if and only if $f(x+)=f(x-)=\lim_{t\to x} f(t)$.
=== 
若 $x$ 是函数 $f$ 定义域中使 $f$ 不连续的点，则说 $f$ 在 $x$ 处不连续，或称 $f$ 在 $x$ 处有间断点。若 $f$ 定义在一个区间或一个线段上，习惯上把间断点分成两类。在给出这种分类之前，必须定义 $f$ 在 $x$ 处的右极限与左极限，它们分别记作 $f(x+)$ 与 $f(x-)$。

**4.25 定义.** 设 $f$ 定义在 $(a,b)$ 上。考虑满足 $a\le x<b$ 的任意点 $x$。若对 $(x,b)$ 中一切满足 $t_{n}\to x$ 的序列 $(t_{n})$，都有 $f(t_{n})\to q$（当 $n\to\infty$ 时），则记
$$f(x+)=q.$$
对 $a<x\le b$，要得到 $f(x-)$ 的定义，只需把序列 $(t_{n})$ 限制在 $(a,x)$ 内即可。

显然，对 $(a,b)$ 中任意点 $x$，$\lim_{t\to x} f(t)$ 存在当且仅当 $f(x+)=f(x-)=\lim_{t\to x} f(t)$。
:::
:::

::: {.callout .definition head="4.26 定义（第一类与第二类间断点 / discontinuities of the first and second kind）"}
::: {.bi}
**4.26 Definition.** Let $f$ be defined on $(a,b)$. If $f$ is discontinuous at a point $x$, and if $f(x+)$ and $f(x-)$ exist, then $f$ is said to have a discontinuity of the first kind, or a simple discontinuity, at $x$. Otherwise the discontinuity is said to be of the second kind.

There are two ways in which a function can have a simple discontinuity: either $f(x+)\neq f(x-)$ [in which case the value $f(x)$ is immaterial], or $f(x+)=f(x-)\neq f(x)$.
=== 
**4.26 定义.** 设 $f$ 定义在 $(a,b)$ 上。若 $f$ 在点 $x$ 处不连续，而 $f(x+)$ 与 $f(x-)$ 都存在，则说 $f$ 在 $x$ 处有第一类间断点，或称 $f$ 在 $x$ 处有简单间断点。否则，该间断点称为第二类间断点。

函数可以有简单间断点的方式有两种：或者 $f(x+)\neq f(x-)$，此时值 $f(x)$ 无关紧要；或者 $f(x+)=f(x-)\neq f(x)$。
:::
:::

::: {.callout .example head="4.27 例（四种间断 / four specimens of discontinuity）"}
::: {.bi}
**4.27 Example.** (a) Define
$$f(x)=\begin{cases}1 & (x \text{ rational}),\\ 0 & (x \text{ irrational}).\end{cases}$$
Then $f$ has a discontinuity of the second kind at every point $x$ since neither $f(x+)$ nor $f(x-)$ exists.

(b) Define
$$f(x)=\begin{cases}x & (x \text{ rational}),\\ 0 & (x \text{ irrational}).\end{cases}$$
Then $f$ is continuous at $x=0$ and has a discontinuity of the second kind at every other point.

(c) Define
$$f(x)=\begin{cases}x+2 & (-3<x<-2),\\ -x-2 & (-2\le x<0),\\ x+2 & (0\le x<1).\end{cases}$$
Then $f$ has a simple discontinuity at $x=0$ and is continuous at every other point of $(-3,1)$.

(d) Define
$$f(x)=\begin{cases}\sin\frac{1}{x} & (x\neq 0),\\ 0 & (x=0).\end{cases}$$
Since neither $f(0+)$ nor $f(0-)$ exists, $f$ has a discontinuity of the second kind at $x=0$. We have not yet shown that $\sin x$ is a continuous function. If we assume this result for the moment, Theorem 4.7 implies that $f$ is continuous at every point $x\neq 0$.
=== 
**4.27 例.** (a) 定义
$$f(x)=\begin{cases}1 & (x \text{ 为有理数}),\\ 0 & (x \text{ 为无理数}).\end{cases}$$
则 $f$ 在每一点 $x$ 处都有第二类间断点，因为 $f(x+)$ 与 $f(x-)$ 都不存在。

(b) 定义
$$f(x)=\begin{cases}x & (x \text{ 为有理数}),\\ 0 & (x \text{ 为无理数}).\end{cases}$$
则 $f$ 在 $x=0$ 处连续，而在其余每一点处有第二类间断点。

(c) 定义
$$f(x)=\begin{cases}x+2 & (-3<x<-2),\\ -x-2 & (-2\le x<0),\\ x+2 & (0\le x<1).\end{cases}$$
则 $f$ 在 $x=0$ 处有简单间断点，而在 $(-3,1)$ 的其他点都连续。

(d) 定义
$$f(x)=\begin{cases}\sin\frac{1}{x} & (x\neq 0),\\ 0 & (x=0).\end{cases}$$
因为 $f(0+)$ 与 $f(0-)$ 都不存在，所以 $f$ 在 $x=0$ 处有第二类间断点。我们还不曾证明 $\sin x$ 是连续函数。若暂时假定这个结论，则由定理 4.7 可知 $f$ 在每一点 $x\neq 0$ 处连续。
:::
:::


## 7. 单调函数：4.28–4.31 / Monotonic functions

::: {.callout .definition head="4.28 定义（单调递增与单调递减 / monotonically increasing and decreasing）"}
::: {.bi}
**4.28 Definition.** Let $f$ be real on $(a,b)$. Then $f$ is said to be monotonically increasing on $(a,b)$ if $a<x<y<b$ implies $f(x)\le f(y)$. If the last inequality is reversed, we obtain the definition of a monotonically decreasing function. The class of monotonic functions consists of both the increasing and the decreasing functions.
=== 
**4.28 定义.** 设 $f$ 是 $(a,b)$ 上的实函数。若 $a<x<y<b$ 蕴含 $f(x)\le f(y)$，则说 $f$ 在 $(a,b)$ 上单调递增。若把上述不等号反向，就得到单调递减函数的定义。单调函数这一类由递增函数与递减函数共同组成。
:::
:::

::: {.callout .theorem head="4.29 定理（单调函数的单侧极限 / one-sided limits of a monotone function）"}
::: {.bi}
**4.29 Theorem.** Let $f$ be monotonically increasing on $(a,b)$. Then $f(x+)$ and $f(x-)$ exist at every point $x$ of $(a,b)$. More precisely,
$$(4.25)\qquad \sup_{a<t<x} f(t)=f(x-)\le f(x)\le f(x+)=\inf_{x<t<b} f(t).$$
Furthermore, if $a<x<y<b$, then
$$(4.26)\qquad f(x+)\le f(y-).$$
Analogous results evidently hold for monotonically decreasing functions.

*Proof.* By hypothesis, the set of numbers $f(t)$, where $a<t<x$, is bounded above by the number $f(x)$, and therefore has a least upper bound which we shall denote by $A$. Evidently $A\le f(x)$. We have to show that $A=f(x-)$.

Let $\varepsilon>0$ be given. It follows from the definition of $A$ as a least upper bound that there exists $\delta>0$ such that $a<x-\delta<x$ and
$$(4.27)\qquad A-\varepsilon<f(x-\delta)\le A.$$
Since $f$ is monotonic, we have
$$(4.28)\qquad f(x-\delta)\le f(t)\le A \qquad (x-\delta<t<x).$$
Combining (4.27) and (4.28), we see that
$$|f(t)-A|<\varepsilon \qquad (x-\delta<t<x).$$
Hence $f(x-)=A$.

The second half of (4.25) is proved in precisely the same way.

Next, if $a<x<y<b$, we see from (4.25) that
$$(4.29)\qquad f(x+)=\inf_{x<t<b} f(t)=\inf_{x<t<y} f(t).$$
The last equality is obtained by applying (4.25) to $(a,y)$ in place of $(a,b)$. Similarly,
$$(4.30)\qquad f(y-)=\sup_{a<t<y} f(t)=\sup_{x<t<y} f(t).$$
Comparison of (4.29) and (4.30) gives (4.26).

*Corollary.* Monotonic functions have no discontinuities of the second kind.

This corollary implies that every monotonic function is discontinuous at a countable set of points at most. Instead of appealing to the general theorem whose proof is sketched in Exercise 4.17, we give here a simple proof which is applicable to monotonic functions.
=== 
**4.29 定理.** 设 $f$ 在 $(a,b)$ 上单调递增。则对 $(a,b)$ 中每一点 $x$，$f(x+)$ 与 $f(x-)$ 都存在。更确切地说，
$$(4.25)\qquad \sup_{a<t<x} f(t)=f(x-)\le f(x)\le f(x+)=\inf_{x<t<b} f(t).$$
此外，若 $a<x<y<b$，则
$$(4.26)\qquad f(x+)\le f(y-).$$
对单调递减函数，显然有类似的结论。

*证明.* 由假设，诸数 $f(t)$（$a<t<x$）所成之集以数 $f(x)$ 为上界，因而有上确界，记作 $A$。显然 $A\le f(x)$。要证 $A=f(x-)$。

任给 $\varepsilon>0$。由 $A$ 为上确界这一定义可知，存在 $\delta>0$，使 $a<x-\delta<x$，且
$$(4.27)\qquad A-\varepsilon<f(x-\delta)\le A.$$
因 $f$ 单调，故有
$$(4.28)\qquad f(x-\delta)\le f(t)\le A \qquad (x-\delta<t<x).$$
把 (4.27) 与 (4.28) 结合起来，即见
$$|f(t)-A|<\varepsilon \qquad (x-\delta<t<x).$$
于是 $f(x-)=A$。

(4.25) 的后半部分用完全相同的方法证明。

其次，若 $a<x<y<b$，由 (4.25) 可见
$$(4.29)\qquad f(x+)=\inf_{x<t<b} f(t)=\inf_{x<t<y} f(t).$$
最后一个等式是把 (4.25) 用 $(a,y)$ 代替 $(a,b)$ 而得到的。同理，
$$(4.30)\qquad f(y-)=\sup_{a<t<y} f(t)=\sup_{x<t<y} f(t).$$
比较 (4.29) 与 (4.30) 即得 (4.26)。

*推论.* 单调函数没有第二类间断点。

这条推论说明：每个单调函数的间断点集至多是可数的。这里不去引用习题 4.17 中所勾勒的那条一般定理，而是给出一个适用于单调函数的简单证明。
:::
:::

::: {.callout .theorem head="4.30 定理（单调函数的间断点至多可数 / monotone functions have countably many discontinuities）"}
::: {.bi}
**4.30 Theorem.** Let $f$ be monotonic on $(a,b)$. Then the set of points of $(a,b)$ at which $f$ is discontinuous is at most countable.

*Proof.* Suppose, for the sake of definiteness, that $f$ is increasing, and let $E$ be the set of points at which $f$ is discontinuous.

With every point $x$ of $E$ we associate a rational number $r(x)$ such that
$$f(x-)<r(x)<f(x+).$$
Since $x_{1}<x_{2}$ implies $f(x_{1}+)\le f(x_{2}-)$, we see that $r(x_{1})\neq r(x_{2})$ if $x_{1}\neq x_{2}$.

We have thus established a 1-1 correspondence between the set $E$ and a subset of the set of rational numbers. The latter, as we know, is countable.
=== 
**4.30 定理.** 设 $f$ 在 $(a,b)$ 上单调。则 $(a,b)$ 中使 $f$ 不连续的点所成之集至多可数。

*证明.* 为确定起见，设 $f$ 递增，并令 $E$ 为使 $f$ 不连续的点所成之集。

对 $E$ 的每一点 $x$，配以一个有理数 $r(x)$，使
$$f(x-)<r(x)<f(x+).$$
由于 $x_{1}<x_{2}$ 蕴含 $f(x_{1}+)\le f(x_{2}-)$，可见当 $x_{1}\neq x_{2}$ 时 $r(x_{1})\neq r(x_{2})$。

这样我们就建立了集 $E$ 与有理数集的某个子集之间的一一对应。而后者，如我们所知，是可数的。
:::
:::


::: {.callout .remark head="阐释：单调函数的间断点为什么至多可数 / Why the jumps are countable"}
::: {.bi}
**The mechanism.** 4.29 supplies the one-sided limits, and 4.30 turns them into a countable family: at each $x$ the left and right limits $f(x-)\le f(x+)$ exist, and the interval $(f(x-),f(x+))$ is nonempty exactly at the discontinuities. These intervals are pairwise disjoint, and each contains a rational. A pairwise disjoint family of nonempty open intervals is therefore at most countable.

**Why it matters.** A bounded function is Riemann integrable exactly when its discontinuities form a set of measure zero; 4.30 puts monotone functions on the good side of that test, and 4.31 shows the countable set can be arbitrary — even dense. The Cantor function — continuous, nondecreasing, derivative zero off the Cantor set — is the extreme case: no jumps at all, yet it is not constant.

**Where it fails for general functions.** The discontinuity set of an arbitrary function can be any $F_{\sigma}$ set, countable or not: the indicator of $\mathbb{Q}$ is discontinuous everywhere.
=== 
**机制.** 4.29 提供单侧极限，4.30 把它们变成一个可数族：在每个 $x$ 处左右极限 $f(x-)\le f(x+)$ 存在，而区间 $(f(x-),f(x+))$ 恰在间断点处非空。这些区间两两不交，每个含一个有理数。两两不交的非空开区间族因而至多可数。

**为什么重要.** 有界函数 Riemann 可积，当且仅当其不连续点集测度为零；4.30 把单调函数放到了这个判据的好的一边，而 4.31 说明那个可数集可以是任意的——甚至稠密。Cantor 函数——连续、单调不减、在 Cantor 集外导数为零——是极端情形：根本没有跳跃，却不常值。

**一般函数为何不行.** 任意函数的不连续点集可以是任意的 $F_{\sigma}$ 集，可数或不可数：$\mathbb{Q}$ 的示性函数处处不连续。
:::
:::

::: {.callout .remark head="4.31 注（间断点集可以是任意可数集 / any countable set can be the set of jumps）"}
::: {.bi}
**4.31 Remark.** It should be noted that the discontinuities of a monotonic function need not be isolated. In fact, given any countable subset $E$ of $(a,b)$, which may even be dense, we can construct a function $f$, monotonic on $(a,b)$, discontinuous at every point of $E$, and at no other point of $(a,b)$.

To show this, let the points of $E$ be arranged in a sequence $(x_{n})$, $n=1,2,3,\dots$. Let $(c_{n})$ be a sequence of positive numbers such that $\sum c_{n}$ converges. Define
$$(4.31)\qquad f(x)=\sum_{x_{n}<x} c_{n} \qquad (a<x<b).$$
The summation is to be understood as follows: Sum over those indices $n$ for which $x_{n}<x$. If there are no points $x_{n}$ to the left of $x$, the sum is empty; following the usual convention, we define it to be zero. Since (4.31) converges absolutely, the order in which the terms are arranged is immaterial.

We leave the verification of the following properties of $f$ to the reader:

(a) $f$ is monotonically increasing on $(a,b)$;
(b) $f$ is discontinuous at every point of $E$; in fact,
$$f(x_{n}+)-f(x_{n}-)=c_{n}.$$
(c) $f$ is continuous at every other point of $(a,b)$.

Moreover, it is not hard to see that $f(x-)=f(x)$ at all points of $(a,b)$. If a function satisfies this condition, we say that $f$ is continuous from the left. If the summation in (4.31) were taken over all indices $n$ for which $x_{n}\le x$, we would have $f(x+)=f(x)$ at every point of $(a,b)$; that is, $f$ would be continuous from the right.

Functions of this sort can also be defined by another method; for an example we refer to Theorem 6.16.
=== 
**4.31 注.** 应当注意，单调函数的间断点不必是孤立的。事实上，任给 $(a,b)$ 的一个可数子集 $E$，它甚至可以是稠密的，我们都能构造出一个在 $(a,b)$ 上单调、在 $E$ 的每一点间断、而在 $(a,b)$ 的其他点都不间断的函数 $f$。

为说明这一点，把 $E$ 的点排成一个序列 $(x_{n})$，$n=1,2,3,\dots$。取正数列 $(c_{n})$，使 $\sum c_{n}$ 收敛。定义
$$(4.31)\qquad f(x)=\sum_{x_{n}<x} c_{n} \qquad (a<x<b).$$
求和的意义如下：对一切满足 $x_{n}<x$ 的指标 $n$ 求和。若 $x$ 的左边没有点 $x_{n}$，则和是空的；按通常的约定，我们把它定义为零。由于 (4.31) 绝对收敛，各项的排列次序无关紧要。

下列性质，其验证留给读者：

(a) $f$ 在 $(a,b)$ 上单调递增；
(b) $f$ 在 $E$ 的每一点间断；事实上，
$$f(x_{n}+)-f(x_{n}-)=c_{n}.$$
(c) $f$ 在 $(a,b)$ 的其他点都连续。

此外，不难看出，在 $(a,b)$ 的一切点上都有 $f(x-)=f(x)$。若函数满足这一条件，我们就说 $f$ 是左连续的。若 (4.31) 中的求和改为对所有满足 $x_{n}\le x$ 的指标 $n$ 进行，则在 $(a,b)$ 的每一点上都有 $f(x+)=f(x)$；也就是说，$f$ 是右连续的。

这类函数也可以用另一种方法定义；例子见定理 6.16。
:::
:::


## 8. 无穷极限与无穷远处的极限：4.32–4.34 / Infinite limits

::: {.callout .definition head="4.32 定义（无穷远点的邻域 / neighborhoods of infinity）"}
::: {.bi}
**4.32 Definition.** For any real $c$, the set of real numbers $x$ such that $x>c$ is called a neighborhood of $+\infty$ and is written $(c,+\infty)$. Similarly, the set $(-\infty,c)$ is a neighborhood of $-\infty$.
=== 
**4.32 定义.** 对任意实数 $c$，满足 $x>c$ 的实数 $x$ 所成之集称为 $+\infty$ 的邻域，记作 $(c,+\infty)$。类似地，集 $(-\infty,c)$ 是 $-\infty$ 的邻域。
:::
:::

::: {.callout .definition head="4.33 定义（广义实数系中的极限 / limits in the extended real number system）"}
::: {.bi}
**4.33 Definition.** Let $f$ be a real function defined on $E\subset\mathbb{R}$. We say that
$$f(t)\to A \quad \text{as } t\to x,$$
where $A$ and $x$ are in the extended real number system, if for every neighborhood $U$ of $A$ there is a neighborhood $V$ of $x$ such that $V\cap E$ is not empty, and such that $f(t)\in U$ for all $t\in V\cap E$, $t\neq x$.

A moment's consideration will show that this coincides with Definition 4.1 when $A$ and $x$ are real.
=== 
**4.33 定义.** 设 $f$ 是定义在 $E\subset\mathbb{R}$ 上的实函数。我们说
$$f(t)\to A \quad (t\to x),$$
其中 $A$ 与 $x$ 都在广义实数系中，若对 $A$ 的每个邻域 $U$，都存在 $x$ 的邻域 $V$，使 $V\cap E$ 非空，且对所有 $t\in V\cap E$、$t\neq x$ 都有 $f(t)\in U$。

稍加思索便知，当 $A$ 与 $x$ 都是实数时，这与定义 4.1 一致。
:::
:::

::: {.callout .theorem head="4.34 定理（极限的代数运算，推广形式 / the algebra of limits, extended）"}
::: {.bi}
**4.34 Theorem.** Let $f$ and $g$ be defined on $E\subset\mathbb{R}$. Suppose
$$f(t)\to A, \qquad g(t)\to B$$
as $t\to x$. Then

(a) $f(t)\to A'$ implies $A'=A$,
(b) $(f+g)(t)\to A+B$,
(c) $(fg)(t)\to AB$,
(d) $(f/g)(t)\to A/B$,

provided the right members of (b), (c), and (d) are defined.

Note that $\infty-\infty$, $0\cdot\infty$, $\infty/\infty$, and $A/0$ are not defined (see 1.23).
=== 
**4.34 定理.** 设 $f$ 与 $g$ 定义在 $E\subset\mathbb{R}$ 上。设当 $t\to x$ 时
$$f(t)\to A, \qquad g(t)\to B.$$
则

(a) $f(t)\to A'$ 蕴含 $A'=A$，
(b) $(f+g)(t)\to A+B$，
(c) $(fg)(t)\to AB$，
(d) $(f/g)(t)\to A/B$，

只要 (b)、(c)、(d) 的右端有定义。

注意 $\infty-\infty$、$0\cdot\infty$、$\infty/\infty$ 与 $A/0$ 没有定义（见 1.23）。
:::
:::


::: {.callout .remark head="阐释：无穷极限不是极限 / An infinite limit is a manner of speaking"}
::: {.bi}
**It is shorthand for a growth statement.** 4.31–4.34 do not add $\infty$ to $\mathbb{R}$ as a point. "$\lim_{x\to p}f(x)=+\infty$" means: for every $M$ there is a $\delta$ such that $f(x)>M$ whenever $0<|x-p|<\delta$. No limit object is introduced, and the uniqueness theorem for limits is not being extended — it is being paraphrased.

**If one does add the points.** In the extended real line (1.9) the same sentences become genuine convergence statements in a compact space $[-\infty,+\infty]$, where $\lim$ exists exactly when the extended-valued function has a limit at the compactified point. The algebra then breaks: $\infty-\infty$ and $0\cdot\infty$ have no definition.

**The two-sided definition matters.** 4.33 separates "$x\to\infty$" from "$x\to p$" because the domain end is compactified, not the range. Both are the same construction applied at different ends.

=== 
**它是关于增长的一句话的缩写.** 4.31–4.34 并没有把 $\infty$ 当作 $\mathbb{R}$ 里的点加进来。"$\lim_{x\to p}f(x)=+\infty$" 的意思是：对每个 $M$ 存在 $\delta$，使 $0<|x-p|<\delta$ 时 $f(x)>M$。没有引入任何极限对象，也没有把极限唯一性定理推广——只是把一句话换个说法。

**若真的把端点加进来.** 在扩张实数系（1.9）里，同样这些句子变成紧空间 $[-\infty,+\infty]$ 中真正的收敛陈述：$\lim$ 存在，恰当地说就是扩张值函数在紧化点处有极限。但代数立刻破裂：$\infty-\infty$ 与 $0\cdot\infty$ 没有定义。

**两侧的定义都要.** 4.33 把"$x\to\infty$"与"$x\to p$"分开写，因为紧化的是定义域那一端，不是值域。两者是同一个构造用在不同端点。
:::
:::


## 9. 译法：九处最容易走样，以及重排本的五处硬伤 / Translation traps and five textual faults


::: {.callout .remark head="译法：九个必须保住的区别 / Nine distinctions the translation must keep"}
::: {.bi}
| Term | Ours | Why the obvious rendering fails |
|---|---|---|
| open relative to $Y$ | 相对 $Y$ 开 | Dropping "relative" turns 2.30 into nonsense: $(a,b)$ is open in $\mathbb{R}$, not in $\mathbb{R}^{2}$ |
| continuous at $p$ / on $E$ | 在 $p$ 处连续 / 在 $E$ 上连续（逐点） | The parenthetical is mine; without it "on $E$" is read as uniform |
| uniformly continuous | 一致连续 | Never 均匀; 均匀 is a measure-theoretic word in Chinese |
| bounded mapping | 有界映射（像集有界） | 4.13 defines it by $\lvert f(x)\rvert \le M$, not by the domain |
| one-to-one onto | 一一到上 | 一一对应 is *bijection*; Rudin separates the two words on purpose in 4.17 |
| monotonically increasing | 单调递增（不严格） | Chinese 递增 is often read as strict; Rudin's is $x<y\Rightarrow f(x)\le f(y)$ |
| infinite limit | 无穷极限（是缩写） | Writing 极限存在且为无穷 smuggles in a limit object that 4.31 does not define |
| if and only if | 当且仅当 | 充要条件 is fine in prose, but the proof structure is what the reader needs to see |
| neighborhood $N_{r}(p)$ | 邻域 $N_{r}(p)$ | Do not silently replace by $B(p,r)$: the book's $N$ carries the radius in the notation |
=== 
| 术语 | 我们的译法 | 常见译法为什么会坏 |
|---|---|---|
| open relative to $Y$ | 相对 $Y$ 开 | 丢掉"相对"，2.30 立刻变成胡话：$(a,b)$ 在 $\mathbb{R}$ 中开，在 $\mathbb{R}^{2}$ 中不开 |
| continuous at $p$ / on $E$ | 在 $p$ 处连续 / 在 $E$ 上连续（逐点） | 括号是我加的；不写出来，"在 $E$ 上连续"常被读成一致连续 |
| uniformly continuous | 一致连续 | 不写"均匀"；"均匀"在中文里是测度论词 |
| bounded mapping | 有界映射（像集有界） | 4.13 的定义是 $\lvert f(x)\rvert \le M$，与定义域无关 |
| one-to-one onto | 一一到上 | "一一对应"是双射；4.17 里 Rudin 故意把两个词分开写 |
| monotonically increasing | 单调递增（不严格） | 中文"递增"常被读成严格；Rudin 的是 $x<y\Rightarrow f(x)\le f(y)$ |
| infinite limit | 无穷极限（是缩写） | 写成"极限存在且为无穷"会塞进一个 4.31 根本没定义的极限对象 |
| if and only if | 当且仅当 | 散文里"充要条件"也行，但读者要看见的是证明结构 |
| neighborhood $N_{r}(p)$ | 邻域 $N_{r}(p)$ | 不要悄悄换成 $B(p,r)$：书里的 $N$ 把半径写进了记号 |
:::
:::


::: {.callout .warning head="重排本的五处硬伤：不是译法问题，是电子文本问题 / Five faults in the retyped PDF"}
::: {.bi}
These are not translation issues; they are properties of the PDF this note is built from, and every one of them can silently corrupt a quotation.

1. **$\sum$ is extracted as the letter $X$** (sometimes $P$). The font maps the summation glyph onto a capital letter, so a naive extraction reads "such that $X\,c_{n}$ converges" — and $X$ is also the name of the metric space. Two occurrences in 4.10 alone.
2. **Overlines are vector strokes, not characters.** In 2.43 the bar over $V_{n}$ is drawn with four-pixel lines and appears zero times as U+0305; the text layer prints "$\overline{V}_{n}$" as "$V_{n}$". This note restores every bar by hand.
3. **$\ne$ is stored as two glyphs** (a combining slash before the equals), so it extracts as `=/` and reads as an equality in several proofs.
4. **$\varphi$ is the wrong codepoint** (U+03D5 phi symbol rather than U+03C6), consistent across the whole book.
5. **Hyphenation and running heads leak into sentences**: `def-inition`, `contin-uous`, and page headers such as `CONTINUITY AND COMPACTNESS` appear mid-sentence; page numbers alternate between the top of odd pages and the bottom of even pages.

**One probable misprint, reported not repaired.** In the proof of 4.10 the summation index is $i$ but the summand is printed $f_{j}$; Rudin's original has $f_{i}$ throughout. The English column here keeps the printed $f_{j}$ (verbatim rule), and this box is the record.
=== 
这些不是翻译问题，而是本篇所据 PDF 的性质；每一条都能悄悄污染引文。

1. **$\sum$ 被提取成字母 $X$**（有时是 $P$）。字体把求和号映射成了大写字母，于是 naive 提取读成"使得 $X\,c_{n}$ 收敛"——而 $X$ 恰好又是度量空间的名字。仅 4.10 就有两处。
2. **上划线是矢量笔画，不是字符。** 2.43 里 $V_{n}$ 上的横线是四条几像素的线画出来的，U+0305 在全书中出现零次；文字层把 $\overline{V}_{n}$ 印成 $V_{n}$。本篇所有上划线都是手工补回的。
3. **$\ne$ 存成两个字形**（组合斜杠在等号之前），提取成 `=/`，在几处证明里会被读成等号。
4. **$\varphi$ 的码位不对**（是 U+03D5 phi symbol 而非 U+03C6），全书一致。
5. **连字符断词与书眉混入句子**：`def-inition`、`contin-uous`，以及 `CONTINUITY AND COMPACTNESS` 这类页眉插在句子中间；页码在奇数页顶部、偶数页底部交替。

**一处疑似重排错误，只报不改.** 4.10 的证明里求和指标写的是 $i$，被求和项却印成 $f_{j}$；Rudin 原文通篇是 $f_{i}$。英文栏按"逐字"规则保留印出来的 $f_{j}$，记录在这个框里。
:::
:::


::: {.callout .note head="中译本：为什么这次另起一译 / Why a fresh translation"}
::: {.bi}
The three Chinese PDFs in `library/books/` carry no text layer at all (zero extractable characters on pages 80–100 of each), so a mechanical diff is impossible; and no OCR language pack is installed here. What can be said without them is the part that matters for reading proofs: the nine distinctions in the table above are exactly the ones a sentence-by-sentence translation tends to drop, and dropping any of them changes what a proof is allowed to conclude.

If you paste a page of the Chinese edition, I can align it line by line against the English column here and add a fourth column with the differences.
=== 
`library/books/` 里的三个中文 PDF 完全没有文字层（各自第 80–100 页可提取字符数为 0），机检无从谈起；这台机器上也没装 OCR 语言包。能说而且与读证明相关的是：上面那张表里的九个区别，正是一句一句翻译时最容易丢的九个，而丢掉任何一个都会改变一个证明被允许得出的结论。

你把中译本的某一页贴过来，我就能把它与这里的英文栏逐行对齐，加上第四栏列出差异。
:::
:::


## 10. 自测 / Self-check


::: {.callout .note head="五问 / Five questions"}
::: {.bi}
1. Prove that $f(x)=x$ is continuous using 4.8 only — no $\varepsilon$, no $\delta$.
2. Give a function continuous on $(0,1)$ that is not uniformly continuous there, and name the hypothesis of 4.19 that fails.
3. Derive the intermediate value theorem from 4.22 and 2.47, and say which of the two does the real work.
4. Prove 4.30: a monotone function has at most countably many discontinuities, and explain why 4.29 is needed first.
5. Why is "$\lim_{x\to p}f(x)=+\infty$" not the same as "$f$ is unbounded near $p$"? Give $f$ with the second property and not the first.
=== 
1. 只用 4.8 证明 $f(x)=x$ 连续——不许用 $\varepsilon$、$\delta$。
2. 给出一个在 $(0,1)$ 上连续却不一致连续的函数，并指出 4.19 的哪条假设失败。
3. 由 4.22 与 2.47 推出中间值定理，并说明两者谁在真正出力。
4. 证明 4.30：单调函数的间断点至多可数；并说明为什么必须先有 4.29。
5. 为什么"$\lim_{x\to p}f(x)=+\infty$"与"$f$ 在 $p$ 附近无界"不是一回事？给出只有后者成立的 $f$。
:::
:::


## 11. 关联 / See also


::: {.callout .note head="前后篇 / Where this sits"}
::: {.bi}
- [1106 闭包与开闭运算](1106-闭包与开闭运算-Rudin-对照读.html): the closure machinery 4.8 and 4.22 lean on.
- [1105 紧集与连通](1105-紧集-Rudin-对照读.html): 2.31–2.47; its §6 is the connectedness that 4.22 spends, and its §4.5 previewed 4.14–4.16.
- [1102 度量空间与紧致性](1102-度量空间与紧致性.html): the survey whose Chapter 4 half overlaps this note.
- [1101 实数完备性与数列](1101-实数完备性与数列.html): completeness, which 4.29 and 4.30 use through 2.28 and 3.14.
=== 
- [1106 闭包与开闭运算](1106-闭包与开闭运算-Rudin-对照读.html)：4.8 与 4.22 依赖的闭包机器。
- [1105 紧集与连通](1105-紧集-Rudin-对照读.html)：2.31–2.47；它的 §6 正是 4.22 花掉的连通性，§4.5 则预告过 4.14–4.16。
- [1102 度量空间与紧致性](1102-度量空间与紧致性.html)：那篇综述的第 4 章部分与本篇重叠。
- [1101 实数完备性与数列](1101-实数完备性与数列.html)：完备性，4.29 与 4.30 通过 2.28 与 3.14 用到它。
:::
:::
