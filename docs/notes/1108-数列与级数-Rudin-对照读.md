---
id: 1108
title: 数列与级数：Rudin §3.1–3.55 对照读
topics: [analysis]
sources: ["Rudin《Principles of Mathematical Analysis》3rd §3.1–§3.55（书页 43–71 / PDF 55–83）"]
lang: zh-en
status: 完成
chapter: 分析
prereq: [1101, 1102, 1107]
---


::: {.callout .abstract head="本篇讲什么 / What this note covers"}
::: {.bi}
Chapter 3 is the chapter measure theory leans on hardest: convergence of sequences in metric spaces (3.1–3.4), subsequences and the Bolzano–Weierstrass property (3.5–3.7), Cauchy sequences and completeness (3.8–3.12), monotone sequences (3.13–3.14), upper and lower limits (3.15–3.20), series and the tests for nonnegative terms (3.21–3.29), the number $e$ and the root/ratio tests (3.30–3.37), power series and summation by parts (3.38–3.44), absolute convergence and products of series (3.45–3.51), and rearrangements (3.52–3.55). Fifty-five items, quoted and translated in full.

**Why this chapter matters for what comes next.** $\limsup$ and $\liminf$ (3.16–3.17) are the language in which almost-everywhere convergence, Borel–Cantelli and the Cauchy criterion for series are written; 3.24 turns every convergence test into a boundedness question; 3.45 and 3.55 are what make a series have a sum that does not depend on the order of summation — the discrete shadow of countable additivity.
=== 
第 3 章是测度论吃得最狠的一章：度量空间中的收敛（3.1–3.4）、子列与 Bolzano–Weierstrass 性质（3.5–3.7）、Cauchy 列与完备性（3.8–3.12）、单调序列（3.13–3.14）、上下极限（3.15–3.20）、级数与非负项判别法（3.21–3.29）、数 $e$ 与根值/比值检验（3.30–3.37）、幂级数与分部求和（3.38–3.44）、绝对收敛与级数乘法（3.45–3.51）、重排（3.52–3.55）。五十五条，全录全译。

**这一章对后面为什么关键.** 上下极限（3.16–3.17）是"几乎处处收敛"、Borel–Cantelli、级数 Cauchy 判据的书写语言；3.24 把一切收敛判别法变成有界性问题；3.45 与 3.55 才使一个级数拥有不依赖求和次序的"和"——那是可数可加性的离散影子。
:::
:::


## 0. 体例与页码 / Conventions and page map


::: {.callout .note head="体例与页码：PDF 页 = 书页 + 12 / Conventions and page map"}
::: {.bi}
A callout whose head begins with a Rudin number holds the book's statement and proof, English verbatim; only typography is normalised. The right column of every side-by-side block is my translation. Undirected paraphrases live only in heads beginning 阐释 · 译法 · 自测. Chapter 3 occupies PDF pages 55–83, book pages 43–71, with a constant offset of twelve.
=== 
标题以 Rudin 编号开头的框，装的是书上的陈述与证明，英文逐字，只做排版规范化。并排块右栏是我的译文。凡属我的评注，只在以 阐释 · 译法 · 自测 开头的框里出现。第 3 章位于 PDF 第 55–83 页、书页 43–71，偏移恒为十二。
:::
:::

| 条目 / Item | PDF 页 | 书页 |
|---|---|---|
| 3.1 收敛的定义 | 55 | 43 |
| 3.2 收敛序列的性质、3.3 四则运算、3.4 坐标收敛 | 56–58 | 44–46 |
| 3.5 子列、3.6 Bolzano–Weierstrass、3.7 子列极限集 | 59–60 | 47–48 |
| 3.8 Cauchy 列、3.9 直径、3.10 闭包与递减紧集 | 60–61 | 48–49 |
| 3.11 收敛与 Cauchy、紧即完备 | 61–62 | 49–50 |
| 3.12 完备、3.13 单调、3.14 单调收敛 | 62–63 | 50–51 |
| 3.15 趋向正负无穷、3.16 上下极限、3.17 两个性质 | 63–64 | 51–52 |
| 3.18 三个例子、3.19 比较、3.20 五个特殊数列 | 64–65 | 52–53 |
| 3.21 级数与部分和、3.22 Cauchy 判据、3.23 通项趋零 | 66–67 | 54–55 |
| 3.24 非负项级数、3.25 比较判别法、3.26 几何级数 | 67–68 | 55–56 |
| 3.27 凝聚判别法、3.28 p-级数、3.29 对数级数 | 68–70 | 56–58 |
| 3.30 数 e、3.31 e 的性质、3.32 e 是无理数 | 70–72 | 58–60 |
| 3.33 根值检验、3.34 比值检验、3.35 例子、3.36 注记、3.37 比较 | 72–74 | 60–62 |
| 3.38 幂级数、3.39 收敛半径、3.40 五个半径 | 75–76 | 63–64 |
| 3.41 分部求和、3.42 Dirichlet 检验、3.43 交错级数、3.44 收敛圆上 | 76–77 | 64–65 |
| 3.45 绝对收敛蕴含收敛、3.46 注记 | 78 | 66 |
| 3.47 加法与数乘、3.48 Cauchy 乘积、3.49 反例、3.50 Mertens、3.51 Abel | 78–81 | 66–69 |
| 3.52 重排、3.53 重排改变和、3.54 Riemann 重排、3.55 绝对收敛的重排 | 81–83 | 69–71 |


## 1. 一句话直觉 / Intuition


::: {.callout .remark head="四句话覆盖全章 / Four sentences that cover the chapter"}
::: {.bi}
1. **Convergence is tail control.** A sequence converges iff it is Cauchy (3.11) and the space is complete (3.12); in $\mathbb{R}^{k}$ this is automatic, and that is 3.4 plus 3.11.
2. **Upper and lower limits always exist** (3.16–3.17), in the extended reals, and $\limsup=\liminf$ is exactly convergence. This is the form in which convergence survives being only "almost" true.
3. **A series is its sequence of partial sums**, and for nonnegative terms monotonicity makes convergence equal to boundedness (3.24) — which is why every test (comparison, geometric, condensation, $p$-series, root, ratio) is a hunt for a comparable geometric series.
4. **A sum is order-free only under absolute convergence** (3.45, 3.55). Without it, rearrangements can realise any prescribed $\liminf$ and $\limsup$ (3.54).
=== 
1. **收敛就是尾部可控.** 一个序列收敛当且仅当它是 Cauchy 列（3.11）且空间完备（3.12）；在 $\mathbb{R}^{k}$ 里后者自动成立，这就是 3.4 加 3.11。
2. **上下极限永远存在**（3.16–3.17），在扩张实数系里；而 $\limsup=\liminf$ 恰好就是收敛。收敛只在"几乎"成立时，就靠这个形式活下来。
3. **级数就是它的部分和数列**；非负项时单调性使收敛等价于有界（3.24）——所以一切判别法（比较、几何、凝聚、$p$-级数、根值、比值）都是在找可比的几何级数。
4. **只有在绝对收敛时，"和"才与次序无关**（3.45、3.55）。没有它，重排可以让 $\liminf$ 与 $\limsup$ 取任意预定值（3.54）。
:::
:::


## 2. 收敛、子列与 Cauchy 列：3.1–3.14 / Convergence, subsequences, Cauchy sequences

::: {.callout .definition head="3.1 定义（度量空间中的收敛 / convergence in a metric space）"}
::: {.bi}
**3.1 Definition.** A sequence $(p_{n})$ in a metric space $X$ is said to converge if there is a point $p \in X$ with the following property: For every $\varepsilon > 0$ there is an integer $N$ such that $n \geq N$ implies that $d(p_{n}, p) < \varepsilon$. (Here $d$ denotes the distance in $X$.)

In this case, we also say that $(p_{n})$ converges to $p$, or that $p$ is the limit of $(p_{n})$ [see Theorem 3.2(b)], and we write $p_{n} \to p$, or

$$\lim_{n\to\infty} p_{n} = p.$$

If $(p_{n})$ does not converge, it is said to diverge.

It might be well to point out that our definition of "convergent sequence" depends not only on $(p_{n})$ but also on $X$; for instance, the sequence $(1/n)$ converges in $\mathbb{R}^{1}$ (to 0), but fails to converge in the set of all positive real numbers [with $d(x, y) = |x - y|$]. In cases of possible ambiguity, we can be more precise and specify "convergent in $X$" rather than "convergent."

We recall that the set of points $p_{n}$ ($n = 1, 2, 3, \dots$) is the range of $(p_{n})$. The range of a sequence may be a finite set, or it may be infinite. The sequence $(p_{n})$ is said to be bounded if its range is bounded.

As examples, consider the following sequences of complex numbers (that is, $X = \mathbb{R}^{2}$):

(a) If $s_{n} = 1/n$, then $\lim_{n\to\infty} s_{n} = 0$; the range is infinite, and the sequence is bounded.

(b) If $s_{n} = n^{2}$, the sequence $s_{n}$ is unbounded, is divergent, and has infinite range.

(c) If $s_{n} = 1 + [(-1)^{n}/n]$, the sequence $(s_{n})$ converges to 1, is bounded, and has infinite range.

(d) If $s_{n} = i^{n}$, the sequence $(s_{n})$ is divergent, is bounded, and has finite range.

(e) If $s_{n} = 1$ ($n = 1, 2, 3, \dots$), then $(s_{n})$ converges to 1, is bounded, and has finite range.

We now summarize some important properties of convergent sequences in metric spaces.
=== 
**3.1 定义.** 设 $X$ 是度量空间，若 $X$ 中的序列 $(p_{n})$ 具有下述性质，则称它收敛：存在一点 $p \in X$，使得对每个 $\varepsilon > 0$ 都有整数 $N$，当 $n \geq N$ 时 $d(p_{n}, p) < \varepsilon$。（这里 $d$ 表示 $X$ 中的距离。）

此时我们也说 $(p_{n})$ 收敛于 $p$，或者说 $p$ 是 $(p_{n})$ 的极限［见定理 3.2(b)］，并写作 $p_{n} \to p$，或

$$\lim_{n\to\infty} p_{n} = p.$$

若 $(p_{n})$ 不收敛，则称它发散。

值得指出的是，我们关于"收敛序列"的定义不仅依赖于 $(p_{n})$，还依赖于 $X$；例如序列 $(1/n)$ 在 $\mathbb{R}^{1}$ 中收敛（于 0），但在一切正实数之集［以 $d(x, y) = |x - y|$ 为距离］中却不收敛。在可能含混的场合，我们可以说得更确切些，指明"在 $X$ 中收敛"而不是"收敛"。

我们记得，点集 $p_{n}$（$n = 1, 2, 3, \dots$）就是 $(p_{n})$ 的值域。序列的值域可以是有限集，也可以是无限集。若 $(p_{n})$ 的值域有界，则称序列 $(p_{n})$ 有界。

作为例子，考虑下面这些复数序列（即 $X = \mathbb{R}^{2}$）：

(a) 若 $s_{n} = 1/n$，则 $\lim_{n\to\infty} s_{n} = 0$；值域无限，且序列有界。

(b) 若 $s_{n} = n^{2}$，则序列 $s_{n}$ 无界、发散，且值域无限。

(c) 若 $s_{n} = 1 + [(-1)^{n}/n]$，则序列 $(s_{n})$ 收敛于 1，有界，且值域无限。

(d) 若 $s_{n} = i^{n}$，则序列 $(s_{n})$ 发散、有界，且值域有限。

(e) 若 $s_{n} = 1$（$n = 1, 2, 3, \dots$），则 $(s_{n})$ 收敛于 1，有界，且值域有限。

下面我们总结度量空间中收敛序列的若干重要性质。
:::
:::

::: {.callout .theorem head="3.2 定理（收敛序列的基本性质 / properties of convergent sequences）"}
::: {.bi}
**3.2 Theorem.** Let $(p_{n})$ be a sequence in a metric space $X$.

(a) $(p_{n})$ converges to $p \in X$ if and only if every neighborhood of $p$ contains $p_{n}$ for all but finitely many $n$.

(b) If $p \in X$, $p' \in X$, and if $(p_{n})$ converges to $p$ and to $p'$, then $p' = p$.

(c) If $(p_{n})$ converges, then $(p_{n})$ is bounded.

(d) If $E \subset X$ and if $p$ is a limit point of $E$, then there is a sequence $(p_{n})$ in $E$ such that $p = \lim_{n\to\infty} p_{n}$.

*Proof.* (a) Suppose $p_{n} \to p$ and let $V$ be a neighborhood of $p$. For some $\varepsilon > 0$, the conditions $d(q, p) < \varepsilon$, $q \in X$ imply $q \in V$. Corresponding to this $\varepsilon$, there exists $N$ such that $n \geq N$ implies $d(p_{n}, p) < \varepsilon$. Thus $n \geq N$ implies $p_{n} \in V$.

Conversely, suppose every neighborhood of $p$ contains all but finitely many of the $p_{n}$. Fix $\varepsilon > 0$ and let $V$ be the set of all $q \in X$ such that $d(p, q) < \varepsilon$. By assumption, there exists $N$ (corresponding to this $V$) such that $p_{n} \in V$ if $n \geq N$. Thus $d(p_{n}, p) < \varepsilon$ if $n \geq N$; hence $p_{n} \to p$.

(b) Let $\varepsilon > 0$ be given. There exist integers $N$, $N'$ such that

$$n \geq N \quad \text{implies} \quad d(p_{n}, p) < \frac{\varepsilon}{2},$$

$$n \geq N' \quad \text{implies} \quad d(p_{n}, p') < \frac{\varepsilon}{2}.$$

Hence if $n \geq \max\{N, N'\}$, we have

$$d(p, p') \leq d(p, p_{n}) + d(p_{n}, p') < \varepsilon.$$

Since $\varepsilon$ was arbitrary, we conclude that $d(p, p') = 0$.

(c) Suppose $p_{n} \to p$. Then there is an integer $N$ such that $n > N$ implies $d(p_{n}, p) < 1$. Put

$$r = \max\{1, d(p_{1}, p), \dots, d(p_{N}, p)\}.$$

Then $d(p_{n}, p) \leq r$ for $n = 1, 2, 3, \dots$.

(d) For each positive integer $n$, there is a point $p_{n} \in E$ such that $d(p_{n}, p) < 1/n$. Given $\varepsilon > 0$, choose $N$ so that $N\varepsilon > 1$. If $n > N$, it follows that $d(p_{n}, p) < \varepsilon$. Hence $p_{n} \to p$.

This completes the proof.

For sequences in $\mathbb{R}^{k}$ we can study the relation between congruence, on the one hand, and the algebraic operations on the other. We first consider sequences of complex numbers.
=== 
**3.2 定理.** 设 $(p_{n})$ 是度量空间 $X$ 中的序列。

(a) $(p_{n})$ 收敛于 $p \in X$，当且仅当 $p$ 的每个邻域都含有除有限多个之外的所有 $p_{n}$。

(b) 若 $p \in X$，$p' \in X$，且 $(p_{n})$ 收敛于 $p$ 又收敛于 $p'$，则 $p' = p$。

(c) 若 $(p_{n})$ 收敛，则 $(p_{n})$ 有界。

(d) 若 $E \subset X$ 且 $p$ 是 $E$ 的极限点，则存在 $E$ 中的序列 $(p_{n})$，使 $p = \lim_{n\to\infty} p_{n}$。

*证明.* (a) 设 $p_{n} \to p$，并设 $V$ 是 $p$ 的邻域。对某个 $\varepsilon > 0$，条件 $d(q, p) < \varepsilon$、$q \in X$ 蕴含 $q \in V$。对应于这个 $\varepsilon$，存在 $N$，使得 $n \geq N$ 蕴含 $d(p_{n}, p) < \varepsilon$。于是 $n \geq N$ 蕴含 $p_{n} \in V$。

反之，设 $p$ 的每个邻域都含有除有限多个之外的所有 $p_{n}$。取定 $\varepsilon > 0$，令 $V$ 为一切满足 $d(p, q) < \varepsilon$ 的 $q \in X$ 之集。按假设，存在 $N$（对应于这个 $V$），使得当 $n \geq N$ 时 $p_{n} \in V$。于是当 $n \geq N$ 时 $d(p_{n}, p) < \varepsilon$；故 $p_{n} \to p$。

(b) 给定 $\varepsilon > 0$。存在整数 $N$、$N'$，使得

$$n \geq N \quad \text{蕴含} \quad d(p_{n}, p) < \frac{\varepsilon}{2},$$

$$n \geq N' \quad \text{蕴含} \quad d(p_{n}, p') < \frac{\varepsilon}{2}.$$

于是当 $n \geq \max\{N, N'\}$ 时，有

$$d(p, p') \leq d(p, p_{n}) + d(p_{n}, p') < \varepsilon.$$

既然 $\varepsilon$ 是任意的，我们断定 $d(p, p') = 0$。

(c) 设 $p_{n} \to p$。则有整数 $N$，使得 $n > N$ 时 $d(p_{n}, p) < 1$。置

$$r = \max\{1, d(p_{1}, p), \dots, d(p_{N}, p)\}.$$

则对 $n = 1, 2, 3, \dots$ 有 $d(p_{n}, p) \leq r$。

(d) 对每个正整数 $n$，存在一点 $p_{n} \in E$ 使 $d(p_{n}, p) < 1/n$。给定 $\varepsilon > 0$，取 $N$ 使 $N\varepsilon > 1$。若 $n > N$，则 $d(p_{n}, p) < \varepsilon$。故 $p_{n} \to p$。

证毕。

对于 $\mathbb{R}^{k}$ 中的序列，我们可以研究同余（congruence）与代数运算之间的关系。我们先考虑复数序列。
:::
:::

::: {.callout .theorem head="3.3 定理（复序列的四则运算 / algebra of complex sequences）"}
::: {.bi}
**3.3 Theorem.** Suppose $(s_{n})$, $(t_{n})$ are complex sequences and $\lim_{n\to\infty} s_{n} = s$, $\lim_{n\to\infty} t_{n} = t$. Then

(a) $\lim_{n\to\infty} (s_{n} + t_{n}) = s + t$;

(b) $\lim_{n\to\infty} c s_{n} = c s$, $\lim_{n\to\infty} (c + s_{n}) = c + s$ for any number $c$;

(c) $\lim_{n\to\infty} s_{n} t_{n} = s t$;

(d) $\lim_{n\to\infty} (1/s_{n}) = 1/s$, provided $s_{n} \neq 0$ ($n = 1, 2, 3, \dots$) and $s \neq 0$.

*Proof.* (a) Given $\varepsilon > 0$, there exist integers $N_{1}$, $N_{2}$ such that

$$n \geq N_{1} \quad \text{implies} \quad |s_{n} - s| < \frac{\varepsilon}{2},$$

$$n \geq N_{2} \quad \text{implies} \quad |t_{n} - t| < \frac{\varepsilon}{2}.$$

If $N = \max\{N_{1}, N_{2}\}$, then $n \geq N$ implies

$$|(s_{n} + t_{n}) - (s + t)| \leq |s_{n} - s| + |t_{n} - t| < \varepsilon.$$

This proves (a). The proof of (b) is trivial.

(c) We use the identity

$$(3.1)\qquad s_{n} t_{n} - s t = (s_{n} - s)(t_{n} - t) + s(t_{n} - t) + t(s_{n} - s).$$

Given $\varepsilon > 0$, there are integers $N_{1}$, $N_{2}$ such that

$$n \geq N_{1} \quad \text{implies} \quad |s_{n} - s| < \sqrt{\varepsilon},$$

$$n \geq N_{2} \quad \text{implies} \quad |t_{n} - t| < \sqrt{\varepsilon}.$$

If we take $N = \max\{N_{1}, N_{2}\}$, $n \geq N$ implies

$$|(s_{n} - s)(t_{n} - t)| < \varepsilon,$$

so that

$$\lim_{n\to\infty} (s_{n} - s)(t_{n} - t) = 0.$$

We now apply (a) and (b) to (3.1) and conclude that

$$\lim_{n\to\infty} (s_{n} t_{n} - s t) = 0.$$

(d) Choosing $m$ such that $|s_{n} - s| < |s|/2$ if $n \geq m$, we see that

$$|s_{n}| > \frac{1}{2}|s| \qquad (n \geq m).$$

Given $\varepsilon > 0$, there is an integer $N > m$ such that $n \geq N$ implies

$$|s_{n} - s| < \frac{1}{2}|s|^{2}\varepsilon.$$

Hence, for $n \geq N$,

$$\left|\frac{1}{s_{n}} - \frac{1}{s}\right| = \left|\frac{s_{n} - s}{s_{n} s}\right| < \frac{2}{|s|^{2}}|s_{n} - s| < \varepsilon.$$

=== 
**3.3 定理.** 设 $(s_{n})$、$(t_{n})$ 是复序列，且 $\lim_{n\to\infty} s_{n} = s$，$\lim_{n\to\infty} t_{n} = t$。则

(a) $\lim_{n\to\infty} (s_{n} + t_{n}) = s + t$；

(b) 对任何数 $c$，$\lim_{n\to\infty} c s_{n} = c s$，$\lim_{n\to\infty} (c + s_{n}) = c + s$；

(c) $\lim_{n\to\infty} s_{n} t_{n} = s t$；

(d) $\lim_{n\to\infty} (1/s_{n}) = 1/s$，只要 $s_{n} \neq 0$（$n = 1, 2, 3, \dots$）且 $s \neq 0$。

*证明.* (a) 给定 $\varepsilon > 0$，存在整数 $N_{1}$、$N_{2}$，使得

$$n \geq N_{1} \quad \text{蕴含} \quad |s_{n} - s| < \frac{\varepsilon}{2},$$

$$n \geq N_{2} \quad \text{蕴含} \quad |t_{n} - t| < \frac{\varepsilon}{2}.$$

若 $N = \max\{N_{1}, N_{2}\}$，则 $n \geq N$ 时

$$|(s_{n} + t_{n}) - (s + t)| \leq |s_{n} - s| + |t_{n} - t| < \varepsilon.$$

这证明了 (a)。(b) 的证明是平凡的。

(c) 我们用恒等式

$$(3.1)\qquad s_{n} t_{n} - s t = (s_{n} - s)(t_{n} - t) + s(t_{n} - t) + t(s_{n} - s).$$

给定 $\varepsilon > 0$，有整数 $N_{1}$、$N_{2}$，使得

$$n \geq N_{1} \quad \text{蕴含} \quad |s_{n} - s| < \sqrt{\varepsilon},$$

$$n \geq N_{2} \quad \text{蕴含} \quad |t_{n} - t| < \sqrt{\varepsilon}.$$

若取 $N = \max\{N_{1}, N_{2}\}$，则 $n \geq N$ 时

$$|(s_{n} - s)(t_{n} - t)| < \varepsilon,$$

从而

$$\lim_{n\to\infty} (s_{n} - s)(t_{n} - t) = 0.$$

现在对 (3.1) 应用 (a) 与 (b)，便得出

$$\lim_{n\to\infty} (s_{n} t_{n} - s t) = 0.$$

(d) 取 $m$ 使当 $n \geq m$ 时 $|s_{n} - s| < |s|/2$，则可见

$$|s_{n}| > \frac{1}{2}|s| \qquad (n \geq m).$$

给定 $\varepsilon > 0$，存在整数 $N > m$，使得 $n \geq N$ 时

$$|s_{n} - s| < \frac{1}{2}|s|^{2}\varepsilon.$$

于是当 $n \geq N$ 时，

$$\left|\frac{1}{s_{n}} - \frac{1}{s}\right| = \left|\frac{s_{n} - s}{s_{n} s}\right| < \frac{2}{|s|^{2}}|s_{n} - s| < \varepsilon.$$

:::
:::

::: {.callout .theorem head="3.4 定理（欧氏空间中的收敛与坐标收敛 / convergence in euclidean space）"}
::: {.bi}
**3.4 Theorem.** (a) Suppose $x_{n} \in \mathbb{R}^{k}$ ($n = 1, 2, 3, \dots$) and

$$x_{n} = (\alpha_{1,n}, \dots, \alpha_{k,n}).$$

Then $(x_{n})$ converges to $x = (\alpha_{1}, \dots, \alpha_{k})$ if and only if

$$(3.2)\qquad \lim_{n\to\infty} \alpha_{j,n} = \alpha_{j} \qquad (1 \leq j \leq k).$$

(b) Suppose $(x_{n})$, $(y_{n})$ are sequences in $\mathbb{R}^{k}$, $(\beta_{n})$ is a sequence of real numbers, and $x_{n} \to x$, $y_{n} \to y$, $\beta_{n} \to \beta$. Then

$$\lim_{n\to\infty} (x_{n} + y_{n}) = x + y, \qquad \lim_{n\to\infty} x_{n} \cdot y_{n} = x \cdot y, \qquad \lim_{n\to\infty} \beta_{n} x_{n} = \beta x.$$

*Proof.* (a) If $x_{n} \to x$, the inequalities

$$|\alpha_{j,n} - \alpha_{j}| \leq |x_{n} - x|,$$

which follow immediately from the definition of the norm in $\mathbb{R}^{k}$, show that (3.2) holds.

Conversely, if (3.2) holds, then to each $\varepsilon > 0$, there corresponds an integer $N$ such that $n \geq N$ implies

$$|\alpha_{j,n} - \alpha_{j}| < \frac{\varepsilon}{\sqrt{k}} \qquad (1 \leq j \leq k).$$

Hence $n \geq N$ implies

$$|x_{n} - x| = \left\{\sum_{j=1}^{k} |\alpha_{j,n} - \alpha_{j}|^{2}\right\}^{1/2} < \varepsilon,$$

so that $x_{n} \to x$. This proves (a).

Part (b) follows from (a) and Theorem 3.3.
=== 
**3.4 定理.** (a) 设 $x_{n} \in \mathbb{R}^{k}$（$n = 1, 2, 3, \dots$）且

$$x_{n} = (\alpha_{1,n}, \dots, \alpha_{k,n}).$$

则 $(x_{n})$ 收敛于 $x = (\alpha_{1}, \dots, \alpha_{k})$ 当且仅当

$$(3.2)\qquad \lim_{n\to\infty} \alpha_{j,n} = \alpha_{j} \qquad (1 \leq j \leq k).$$

(b) 设 $(x_{n})$、$(y_{n})$ 是 $\mathbb{R}^{k}$ 中的序列，$(\beta_{n})$ 是实数列，且 $x_{n} \to x$，$y_{n} \to y$，$\beta_{n} \to \beta$。则

$$\lim_{n\to\infty} (x_{n} + y_{n}) = x + y, \qquad \lim_{n\to\infty} x_{n} \cdot y_{n} = x \cdot y, \qquad \lim_{n\to\infty} \beta_{n} x_{n} = \beta x.$$

*证明.* (a) 若 $x_{n} \to x$，则由 $\mathbb{R}^{k}$ 中范数的定义立即可得的不等式

$$|\alpha_{j,n} - \alpha_{j}| \leq |x_{n} - x|$$

表明 (3.2) 成立。

反之，若 (3.2) 成立，则对每个 $\varepsilon > 0$ 都对应一个整数 $N$，使得 $n \geq N$ 时

$$|\alpha_{j,n} - \alpha_{j}| < \frac{\varepsilon}{\sqrt{k}} \qquad (1 \leq j \leq k).$$

于是 $n \geq N$ 时

$$|x_{n} - x| = \left\{\sum_{j=1}^{k} |\alpha_{j,n} - \alpha_{j}|^{2}\right\}^{1/2} < \varepsilon,$$

故 $x_{n} \to x$。这证明了 (a)。

(b) 部分由 (a) 与定理 3.3 推出。
:::
:::

::: {.callout .definition head="3.5 定义（子列与子列的极限 / subsequences and subsequential limits）"}
::: {.bi}
**3.5 Definition.** Given a sequence $(p_{n})$, consider a sequence $(n_{k})$ of positive integers such that $n_{1} < n_{2} < n_{3} < \cdots$. Then the sequence $(p_{n_{i}})$ is called a subsequence of $(p_{n})$. If $(p_{n_{i}})$ converges, its limit is called a subsequential limit of $(p_{n})$.

It is clear that $(p_{n})$ converges to $p$ if and only if every subsequence of $(p_{n})$ converges to $p$. We leave the details of the proof to the reader.
=== 
**3.5 定义.** 给定序列 $(p_{n})$，考虑正整数序列 $(n_{k})$，满足 $n_{1} < n_{2} < n_{3} < \cdots$。则序列 $(p_{n_{i}})$ 称为 $(p_{n})$ 的子列。若 $(p_{n_{i}})$ 收敛，则其极限称为 $(p_{n})$ 的子列的极限。

显然，$(p_{n})$ 收敛于 $p$ 当且仅当 $(p_{n})$ 的每个子列都收敛于 $p$。证明的细节留给读者。
:::
:::


::: {.callout .remark head="阐释：子列、划分，以及「有限个」为什么省不掉 / Subsequences, partitions, and why finiteness is needed"}
::: {.bi}
**The remark is lopsided.** "Every subsequence converges to $p$" includes the subsequence $n_{i}=i$, which is the sequence itself, so one direction is free. The content is the other one: if $p_{n}\to p$ then every subsequence does, because $n_{i}\ge i$ — the subsequence cannot run ahead of the index.

**What the remark is actually used for.** Its contrapositive: to refute convergence it suffices to exhibit **one** subsequence with a wrong limit, or **two** subsequences with different limits. Combined with 3.6 and 3.7 this becomes the standard test: a bounded sequence converges iff it has exactly one subsequential limit; the set of subsequential limits is closed (3.7), so two distinct cluster points are enough to kill convergence.

**Partitions, finite.** If $\mathbb{N}=N_{1}\cup\cdots\cup N_{m}$ is a finite partition into infinite sets and each $(p_{n})_{n\in N_{k}}$ converges to $p$, then $p_{n}\to p$: choose $J_{k}$ for each $k$, then $J=\max_{k}J_{k}$.

**Partitions, infinite — false.** Enumerate $\mathbb{N}$ as pairs $(k,j)$ and put $p_{(k,j)}=1$ when $j=1$ and $p_{(k,j)}=0$ otherwise. Each piece $N_{k}=\{(k,j):j\ge1\}$ gives the subsequence $1,0,0,0,\dots$, which converges to $0$; but the whole sequence is $1$ along $j=1$, so it does not converge at all. The failure is exactly a failure of uniformity: each piece is eventually small, but the "eventually" depends on the piece, and there are infinitely many pieces.

**The honest hypothesis.** Not finiteness but a uniform eventual bound: if for every $\varepsilon$ there is $N$ that works for *all* pieces at once, the conclusion holds with no cardinality restriction. Finiteness is merely the cheapest way to manufacture uniformity — the same motif as 4.19, where compactness turns "for each point a $\delta$" into "one $\delta$".
=== 
**这句话是偏的.** "每个子列都收敛于 $p$" 里包含 $n_{i}=i$ 这个子列，也就是序列本身，所以有一个方向是白送的。内容在另一方向：若 $p_{n}\to p$，则每个子列也是，因为 $n_{i}\ge i$——子列的指标跑不到序列前面去。

**这句话真正的用处**是它的逆否：要否定收敛，只需拿出**一个**极限不对的子列，或**两个**极限不同的子列。配上 3.6 与 3.7 就是标准判据：有界序列收敛当且仅当它只有一个子列极限；而子列极限之集是闭的（3.7），所以两个不同的聚点就足以否定收敛。

**划分成有限块：成立.** 若 $\mathbb{N}=N_{1}\cup\cdots\cup N_{m}$ 是有限个无限集之划分，且每个 $(p_{n})_{n\in N_{k}}$ 都收敛于 $p$，则 $p_{n}\to p$：对每个 $k$ 取一个 $J_{k}$，再取 $J=\max_{k}J_{k}$。

**划分成无限块：不成立.** 把 $\mathbb{N}$ 枚举成对 $(k,j)$，令 $j=1$ 时 $p_{(k,j)}=1$，其余 $p_{(k,j)}=0$。每个块 $N_{k}=\{(k,j):j\ge1\}$ 给子列 $1,0,0,0,\dots$，收敛到 $0$；但整列沿 $j=1$ 恒等于 $1$，根本不收敛。失效之处正是**一致性**：每一块最终都变小，但"最终"依赖于是哪一块，而块有无穷多。

**诚实的假设**不是"有限"，而是"一致的最后界"：若对每个 $\varepsilon$ 存在一个 $N$ 同时对**所有**块管用，则结论成立，且与基数无关。有限只是制造一致性最便宜的办法——这与 4.19 是同一个母题：紧性把"对每点一个 $\delta$"变成"一个 $\delta$ 管全部"。
:::
:::

::: {.callout .theorem head="3.6 定理（紧空间中的收敛子列 / Bolzano–Weierstrass）"}
::: {.bi}
**3.6 Theorem.** (a) If $(p_{n})$ is a sequence in a compact metric space $X$, then some subsequence of $(p_{n})$ converges to a point of $X$.

(b) Every bounded sequence in $\mathbb{R}^{k}$ contains a convergent subsequence.

*Proof.* (a) Let $E$ be the range of $(p_{n})$. If $E$ is finite then there is a $p \in E$ and a sequence $(n_{i})$ with $n_{1} < n_{2} < n_{3} < \cdots$ such that

$$p_{n_{1}} = p_{n_{2}} = \cdots = p.$$

The subsequence $(p_{n_{i}})$ so obtained converges evidently to $p$.

If $E$ is infinite, Theorem 2.37 shows that $E$ has a limit point $p \in X$. Choose $n_{1}$ so that $d(p, p_{n_{1}}) < 1$. Having chosen $n_{1}, \dots, n_{i-1}$, we see from Theorem 2.20 that there is an integer $n_{i} > n_{i-1}$ such that $d(p, p_{n_{i}}) < 1/i$. Then $(p_{n_{i}})$ converges to $p$.

(b) This follows from (a) since Theorem 2.41 implies that every bounded subset of $\mathbb{R}^{k}$ lies in a compact subset of $\mathbb{R}^{k}$.
=== 
**3.6 定理.** (a) 若 $(p_{n})$ 是紧度量空间 $X$ 中的序列，则 $(p_{n})$ 的某个子列收敛于 $X$ 的某一点。

(b) $\mathbb{R}^{k}$ 中每个有界序列都含有收敛子列。

*证明.* (a) 设 $E$ 是 $(p_{n})$ 的值域。若 $E$ 有限，则有 $p \in E$ 以及序列 $(n_{i})$，满足 $n_{1} < n_{2} < n_{3} < \cdots$，使得

$$p_{n_{1}} = p_{n_{2}} = \cdots = p.$$

这样得到的子列 $(p_{n_{i}})$ 显然收敛于 $p$。

若 $E$ 无限，定理 2.37 表明 $E$ 有极限点 $p \in X$。取 $n_{1}$ 使 $d(p, p_{n_{1}}) < 1$。取定 $n_{1}, \dots, n_{i-1}$ 之后，由定理 2.20 可见存在整数 $n_{i} > n_{i-1}$ 使 $d(p, p_{n_{i}}) < 1/i$。于是 $(p_{n_{i}})$ 收敛于 $p$。

(b) 这由 (a) 推出，因为定理 2.41 蕴含 $\mathbb{R}^{k}$ 的每个有界子集都落在 $\mathbb{R}^{k}$ 的某个紧子集之内。
:::
:::


::: {.callout .remark head="阐释：3.6(a) 的有限情形就是抽屉原理 / The finite case of 3.6 is pigeonhole"}
::: {.bi}
**The fibres.** For $p$ in the finite range $E$, put $E_{p}=\{n:p_{n}=p\}$. These sets are disjoint and their union is $\mathbb{N}$: they are the pigeonholes, and the indices are the pigeons.

**The counting step.** If every $E_{p}$ were finite, then $\mathbb{N}$ would be a finite union of finite sets, hence finite — impossible. So some $E_{p}$ is infinite; enumerating it increasingly gives $n_{1}<n_{2}<\cdots$ with $p_{n_{i}}=p$, and that subsequence is constant.

**What is used, and what is not.** Two ZF facts carry the step: a finite union of finite sets is finite, and $\mathbb{N}$ is well ordered. The second is what turns "$E_{p}$ is infinite" into a listing $n_{1}<n_{2}<\cdots$ — take the least element, then the least of the rest, by recursion on the position. From that listing, "E_{p} is in bijection with $\mathbb{N}$" follows as a **conclusion**, not as a hypothesis. What is *not* used is the choice-flavoured statement "every infinite set has a countably infinite subset": it is not provable in ZF, and it is only needed when the set being listed is not already a subset of $\mathbb{N}$. It is exactly there that a genuine extra assumption would be required.

**Inclusion–exclusion is not the tool either.** What is used is only its inequality corollary $|A_{1}\cup\cdots\cup A_{m}|\le|A_{1}|+\cdots+|A_{m}|$, which is all the counting this step needs.

**Where it breaks.** For infinite range there are no finitely many fibres and the argument dies at once; that is exactly why the second half of the proof switches to 2.37 and 2.20. The finite case is pigeonhole, the infinite case is compactness — the same hinge as in the box after 3.5.
=== 
**纤维.** 对有限值域 $E$ 中的 $p$，令 $E_{p}=\{n:p_{n}=p\}$。这些集合互不相交、并为 $\mathbb{N}$：它们是抽屉，指标是要放的鸽子。

**计数一步.** 若每个 $E_{p}$ 都有限，则 $\mathbb{N}$ 是有限个有限集之并，因而有限——矛盾。故某个 $E_{p}$ 无限；按递增顺序枚举它，得 $n_{1}<n_{2}<\cdots$ 且 $p_{n_{i}}=p$，该子列是常数列。

**用到了什么，没用到什么.** 这一步由两条 ZF 事实抬着：有限个有限集之并仍有限；以及 $\mathbb{N}$ 是良序集。后者才把"$E_{p}$ 无限"变成一份清单 $n_{1}<n_{2}<\cdots$——先取最小元，再取剩下的最小元，按位置递归。有了这份清单，"$E_{p}$ 与 $\mathbb{N}$ 等势"是**结论**，不是假设。真正用不到的，是那条带选择味道的陈述"每个无穷集都含可数子集"：它在 ZF 中不可证，而且只有当被列举的集合不再是 $\mathbb{N}$ 的子集时才需要它。**需要额外假设的正是那个场合。**

**容斥也不是这里的工具.** 用到的只是它的不等式推论 $|A_{1}\cup\cdots\cup A_{m}|\le|A_{1}|+\cdots+|A_{m}|$，这一步需要的就是这点计数。

**失效处.** 值域无限时没有有限个纤维，论证当场失效；这正是证明后半段改用 2.37 与 2.20 的原因。有限情形是抽屉原理，无限情形是紧性——与 3.5 之后那个框是同一个铰链。
:::
:::

::: {.callout .theorem head="3.7 定理（子列的极限之集是闭集 / the set of subsequential limits is closed）"}
::: {.bi}
**3.7 Theorem.** The subsequential limits of a sequence $(p_{n})$ in a metric space form a closed subset of $X$.

*Proof.* Let $E^{*}$ be the set of all subsequential limits of $(p_{n})$ and let $q$ be a limit point of $E^{*}$. We have to show that $q \in E^{*}$.

Choose $n_{1}$ so that $p_{n_{1}} \neq q$. (If no such $n_{1}$ exists, then $E^{*}$ has only one point, and there is nothing to prove.) Put $\delta = d(q, p_{n_{1}})$. Suppose $n_{1}, \dots, n_{i-1}$ are chosen. Since $q$ is a limit point of $E^{*}$, there is an $x \in E^{*}$ with $d(x, q) < 2^{-i}\delta$. Since $x \in E^{*}$, there is an $n_{i} > n_{i-1}$ such that $d(x, p_{n_{i}}) < 2^{-i}\delta$. Thus

$$d(q, p_{n_{i}}) \leq 2^{1-i}\delta$$

for $i = 1, 2, 3, \dots$. This says that $(p_{n_{i}})$ converges to $q$. Hence $q \in E^{*}$.
=== 
**3.7 定理.** 度量空间中序列 $(p_{n})$ 的子列的极限构成 $X$ 的闭子集。

*证明.* 设 $E^{*}$ 是 $(p_{n})$ 的一切子列的极限之集，$q$ 是 $E^{*}$ 的极限点。我们要证 $q \in E^{*}$。

取 $n_{1}$ 使 $p_{n_{1}} \neq q$。（若不存在这样的 $n_{1}$，则 $E^{*}$ 只有一个点，无须证明。）置 $\delta = d(q, p_{n_{1}})$。设 $n_{1}, \dots, n_{i-1}$ 已经取定。既然 $q$ 是 $E^{*}$ 的极限点，就有 $x \in E^{*}$ 使 $d(x, q) < 2^{-i}\delta$。既然 $x \in E^{*}$，就有 $n_{i} > n_{i-1}$ 使 $d(x, p_{n_{i}}) < 2^{-i}\delta$。于是

$$d(q, p_{n_{i}}) \leq 2^{1-i}\delta$$

对 $i = 1, 2, 3, \dots$ 成立。这说明 $(p_{n_{i}})$ 收敛于 $q$。故 $q \in E^{*}$。
:::
:::

::: {.callout .definition head="3.8 定义（Cauchy 列 / Cauchy sequence）"}
::: {.bi}
**3.8 Definition.** A sequence $(p_{n})$ in a metric space $X$ is said to be a Cauchy sequence if for every $\varepsilon > 0$ there is an integer $N$ such that $d(p_{n}, p_{m}) < \varepsilon$ if $n \geq N$ and $m \geq N$.

In our discussion of Cauchy sequences, as well as other situations which will arise later, the following geometric concept will be useful.
=== 
**3.8 定义.** 设 $X$ 是度量空间。若对每个 $\varepsilon > 0$ 都有整数 $N$，使得当 $n \geq N$ 且 $m \geq N$ 时 $d(p_{n}, p_{m}) < \varepsilon$，则称 $X$ 中的序列 $(p_{n})$ 为 Cauchy 列。

在我们讨论 Cauchy 列时，以及在以后将会出现的其他情形中，下述几何概念会有用。
:::
:::

::: {.callout .definition head="3.9 定义（集合的直径 / diameter of a set）"}
::: {.bi}
**3.9 Definition.** Let $E$ be a nonempty subset of a metric space $X$ and let $S$ be the set of all real numbers of the form $d(p, q)$ with $p \in E$ and $q \in E$. The sup of $S$ is called the diameter of $E$.

If $(p_{n})$ is a sequence in $X$ and if $E_{N}$ consists of the points $p_{N}, p_{N+1}, p_{N+2}, \dots$, it is clear from the two preceding definitions that $(p_{n})$ is a Cauchy sequence if and only if

$$\lim_{N\to\infty} \operatorname{diam} E_{N} = 0.$$

=== 
**3.9 定义.** 设 $E$ 是度量空间 $X$ 的非空子集，$S$ 是一切形如 $d(p, q)$（$p \in E$，$q \in E$）的实数之集。$S$ 的上确界称为 $E$ 的直径。

若 $(p_{n})$ 是 $X$ 中的序列，而 $E_{N}$ 由点 $p_{N}, p_{N+1}, p_{N+2}, \dots$ 组成，则由前两个定义显然可见，$(p_{n})$ 是 Cauchy 列当且仅当

$$\lim_{N\to\infty} \operatorname{diam} E_{N} = 0.$$

:::
:::

::: {.callout .theorem head="3.10 定理（闭包的直径与递减紧集之交 / closures and nested compact sets）"}
::: {.bi}
**3.10 Theorem.** (a) If $\overline{E}$ is the closure of a set $E$ in a metric space $X$, then

$$\operatorname{diam} \overline{E} = \operatorname{diam} E.$$

(b) If $(K_{n})$ is a sequence of compact sets in $X$ such that $K_{n} \supset K_{n+1}$ ($n = 1, 2, 3, \dots$) and if

$$\lim_{n\to\infty} \operatorname{diam} K_{n} = 0,$$

then $\bigcap_{n=1}^{\infty} K_{n}$ consists of exactly one point.

*Proof.* (a) Since $E \subset \overline{E}$, it is clear that

$$\operatorname{diam} E \leq \operatorname{diam} \overline{E}.$$

Fix $\varepsilon > 0$, and choose $p \in \overline{E}$, $q \in \overline{E}$. By the definition of $\overline{E}$, there are points $p'$, $q'$ in $E$ such that $d(p, p') < \varepsilon$, $d(q, q') < \varepsilon$. Hence

$$d(p, q) \leq d(p, p') + d(p', q') + d(q', q) < 2\varepsilon + d(p', q') \leq 2\varepsilon + \operatorname{diam} E.$$

It follows that

$$\operatorname{diam} \overline{E} \leq 2\varepsilon + \operatorname{diam} E,$$

and since $\varepsilon$ was arbitrary, (a) is proved.

(b) Put $K = \bigcap_{n=1}^{\infty} K_{n}$. By Theorem 2.36, $K$ is not empty. If $K$ contains more than one point, then $\operatorname{diam} K > 0$. But for each $n$, $K_{n} \supset K$ so that $\operatorname{diam} K_{n} \geq \operatorname{diam} K$. This contradicts the assumption that $\operatorname{diam} K_{n} \to 0$.
=== 
**3.10 定理.** (a) 若 $\overline{E}$ 是度量空间 $X$ 中集合 $E$ 的闭包，则

$$\operatorname{diam} \overline{E} = \operatorname{diam} E.$$

(b) 若 $(K_{n})$ 是 $X$ 中的紧集列，满足 $K_{n} \supset K_{n+1}$（$n = 1, 2, 3, \dots$），且

$$\lim_{n\to\infty} \operatorname{diam} K_{n} = 0,$$

则 $\bigcap_{n=1}^{\infty} K_{n}$ 恰由一个点组成。

*证明.* (a) 由于 $E \subset \overline{E}$，显然有

$$\operatorname{diam} E \leq \operatorname{diam} \overline{E}.$$

固定 $\varepsilon > 0$，取 $p \in \overline{E}$，$q \in \overline{E}$。按 $\overline{E}$ 的定义，存在 $E$ 中的点 $p'$、$q'$，使 $d(p, p') < \varepsilon$，$d(q, q') < \varepsilon$。于是

$$d(p, q) \leq d(p, p') + d(p', q') + d(q', q) < 2\varepsilon + d(p', q') \leq 2\varepsilon + \operatorname{diam} E.$$

由此可得

$$\operatorname{diam} \overline{E} \leq 2\varepsilon + \operatorname{diam} E,$$

而 $\varepsilon$ 是任意的，故 (a) 得证。

(b) 置 $K = \bigcap_{n=1}^{\infty} K_{n}$。由定理 2.36，$K$ 非空。若 $K$ 含有多于一个点，则 $\operatorname{diam} K > 0$。但对每个 $n$ 都有 $K_{n} \supset K$，故 $\operatorname{diam} K_{n} \geq \operatorname{diam} K$。这与 $\operatorname{diam} K_{n} \to 0$ 的假设矛盾。
:::
:::

::: {.callout .theorem head="3.11 定理（收敛与 Cauchy 列 / convergent sequences and Cauchy sequences）"}
::: {.bi}
**3.11 Theorem.** (a) In any metric space $X$, every convergent sequence is a Cauchy sequence.

(b) If $X$ is a compact metric space and if $(p_{n})$ is a Cauchy sequence in $X$, then $(p_{n})$ converges to some point of $X$.

(c) In $\mathbb{R}^{k}$, every Cauchy sequence converges.

*Note:* The difference between the definition of convergence and the definition of a Cauchy sequence is that the limit is explicitly involved in the former, but not in the latter. Thus Theorem 3.11(b) may enable us to decide whether or not a given sequence converges without knowledge of the limit to which it may converge.

The fact (contained in Theorem 3.11) that a sequence converges in $\mathbb{R}^{k}$ if and only if it is a Cauchy sequence is usually called the Cauchy criterion for convergence.

*Proof.* (a) If $p_{n} \to p$ and if $\varepsilon > 0$, there is an integer $N$ such that $d(p, p_{n}) < \varepsilon$ for all $n \geq N$. Hence

$$d(p_{n}, p_{m}) \leq d(p_{n}, p) + d(p, p_{m}) < 2\varepsilon$$

as soon as $n \geq N$ and $m \geq N$. Thus $(p_{n})$ is a Cauchy sequence.

(b) Let $(p_{n})$ be a Cauchy sequence in the compact space $X$. For $N = 1, 2, 3, \dots$, let $E_{N}$ be the set consisting of $p_{N}, p_{N+1}, p_{N+2}, \dots$. Then

$$(3.3)\qquad \lim_{N\to\infty} \operatorname{diam} E_{N} = 0,$$

by Definition 3.9 and Theorem 3.10(a). Being a closed subset of a compact space $X$, each $\overline{E_{N}}$ is compact (Theorem 2.35). Also, $E_{N} \supset E_{N+1}$, so that $\overline{E_{N}} \supset \overline{E_{N+1}}$.

Theorem 3.10(b) shows now that there is a unique $p \in X$ which lies in every $\overline{E_{N}}$.

Let $\varepsilon > 0$ be given. By (3.3) there is an integer $N_{0}$ such that $\operatorname{diam} \overline{E_{N}} < \varepsilon$ if $N \geq N_{0}$. Since $p \in \overline{E_{N}}$, it follows that $d(p, q) < \varepsilon$ for every $q \in E_{N}$, hence for every $q \in \overline{E_{N}}$. In other words, $d(p, p_{n}) < \varepsilon$ if $n \geq N_{0}$. This says precisely that $p_{n} \to p$.

(c) Let $(x_{n})$ be a Cauchy sequence in $\mathbb{R}^{k}$. Define $E_{N}$ as in (b), with $x_{i}$ in place of $p_{i}$. For some $N$, $\operatorname{diam} E_{N} < 1$. The range of $(x_{n})$ is the union of $E_{N}$ and the finite set $\{x_{1}, \dots, x_{N-1}\}$. Hence $(x_{n})$ is bounded. Since every bounded subset of $\mathbb{R}^{k}$ has compact closure in $\mathbb{R}^{k}$ (Theorem 2.41), (c) follows from (b).
=== 
**3.11 定理.** (a) 在任何度量空间 $X$ 中，每个收敛序列都是 Cauchy 列。

(b) 若 $X$ 是紧度量空间，且 $(p_{n})$ 是 $X$ 中的 Cauchy 列，则 $(p_{n})$ 收敛于 $X$ 的某一点。

(c) 在 $\mathbb{R}^{k}$ 中，每个 Cauchy 列都收敛。

*注：* 收敛的定义与 Cauchy 列的定义的区别在于：前者的定义中明显地含有极限，后者则没有。因此定理 3.11(b) 可能使我们无须知道序列所可能收敛到的极限，就能判断给定的序列是否收敛。

序列在 $\mathbb{R}^{k}$ 中收敛当且仅当它是 Cauchy 列，这个事实（包含在定理 3.11 中）通常称为收敛的 Cauchy 判别法。

*证明.* (a) 若 $p_{n} \to p$ 且 $\varepsilon > 0$，则有整数 $N$，使得对所有 $n \geq N$ 有 $d(p, p_{n}) < \varepsilon$。于是只要 $n \geq N$ 且 $m \geq N$，就有

$$d(p_{n}, p_{m}) \leq d(p_{n}, p) + d(p, p_{m}) < 2\varepsilon.$$

故 $(p_{n})$ 是 Cauchy 列。

(b) 设 $(p_{n})$ 是紧空间 $X$ 中的 Cauchy 列。对 $N = 1, 2, 3, \dots$，令 $E_{N}$ 为由 $p_{N}, p_{N+1}, p_{N+2}, \dots$ 组成的集。则由定义 3.9 与定理 3.10(a)，

$$(3.3)\qquad \lim_{N\to\infty} \operatorname{diam} E_{N} = 0.$$

作为紧空间 $X$ 的闭子集，每个 $\overline{E_{N}}$ 都是紧的（定理 2.35）。又 $E_{N} \supset E_{N+1}$，故 $\overline{E_{N}} \supset \overline{E_{N+1}}$。

定理 3.10(b) 现在表明：存在唯一的 $p \in X$，它属于每个 $\overline{E_{N}}$。

给定 $\varepsilon > 0$。由 (3.3) 存在整数 $N_{0}$，使得当 $N \geq N_{0}$ 时 $\operatorname{diam} \overline{E_{N}} < \varepsilon$。由于 $p \in \overline{E_{N}}$，可见对每个 $q \in E_{N}$ 都有 $d(p, q) < \varepsilon$，因此对每个 $q \in \overline{E_{N}}$ 也有 $d(p, q) < \varepsilon$。换言之，当 $n \geq N_{0}$ 时 $d(p, p_{n}) < \varepsilon$。这恰好说明 $p_{n} \to p$。

(c) 设 $(x_{n})$ 是 $\mathbb{R}^{k}$ 中的 Cauchy 列。照 (b) 定义 $E_{N}$，只是把 $p_{i}$ 换成 $x_{i}$。对某个 $N$ 有 $\operatorname{diam} E_{N} < 1$。$(x_{n})$ 的值域是 $E_{N}$ 与有限集 $\{x_{1}, \dots, x_{N-1}\}$ 的并。故 $(x_{n})$ 有界。既然 $\mathbb{R}^{k}$ 的每个有界子集在 $\mathbb{R}^{k}$ 中都有紧闭包（定理 2.41），(c) 便由 (b) 推出。
:::
:::

::: {.callout .definition head="3.12 定义（完备度量空间 / complete metric space）"}
::: {.bi}
**3.12 Definition.** A metric space in which every Cauchy sequence converges is said to be complete.

Thus Theorem 3.11 says that all compact metric spaces and all euclidean spaces are complete. Theorem 3.11 implies also that every closed subset $E$ of a complete metric space $X$ is complete. (Every Cauchy sequence in $E$ is a Cauchy sequence in $X$, hence it converges to some $p \in X$, and actually $p \in E$ since $E$ is closed.) An example of a metric space which is not complete is the space of all rational numbers with $d(x, y) = |x - y|$.

Theorem 3.2(c) and example (d) after Definition 3.1 show that convergent sequences are bounded, but that bounded sequences in $\mathbb{R}^{k}$ need not converge. However, there is one important case in which convergence is equivalent to boundedness; this happens for monotonic sequences in $\mathbb{R}^{1}$.
=== 
**3.12 定义.** 若度量空间中每个 Cauchy 列都收敛，则称该度量空间为完备的。

因此定理 3.11 说：一切紧度量空间与一切欧几里得空间都是完备的。定理 3.11 还蕴含：完备度量空间 $X$ 的每个闭子集 $E$ 都完备。（$E$ 中每个 Cauchy 列都是 $X$ 中的 Cauchy 列，故它收敛于某点 $p \in X$；又因 $E$ 闭，实际上 $p \in E$。）一个不完备的度量空间的例子是：以 $d(x, y) = |x - y|$ 为距离的一切有理数之空间。

定理 3.2(c) 与定义 3.1 之后的例 (d) 表明：收敛序列有界，但 $\mathbb{R}^{k}$ 中的有界序列不必收敛。然而有一种重要情形，其中收敛与有界等价；这发生在 $\mathbb{R}^{1}$ 的单调序列上。
:::
:::

::: {.callout .definition head="3.13 定义（单调序列 / monotonic sequences）"}
::: {.bi}
**3.13 Definition.** A sequence $(s_{n})$ of real numbers is said to be

(a) monotonically increasing if $s_{n} \leq s_{n+1}$ ($n = 1, 2, 3, \dots$);

(b) monotonically decreasing if $s_{n} \geq s_{n+1}$ ($n = 1, 2, 3, \dots$).

The class of monotonic sequences consists of the increasing and decreasing sequences.
=== 
**3.13 定义.** 实数列 $(s_{n})$ 称为

(a) 单调递增的，若 $s_{n} \leq s_{n+1}$（$n = 1, 2, 3, \dots$）；

(b) 单调递减的，若 $s_{n} \geq s_{n+1}$（$n = 1, 2, 3, \dots$）。

单调序列类由递增序列与递减序列组成。
:::
:::

::: {.callout .theorem head="3.14 定理（单调序列的收敛判别 / monotonic sequences）"}
::: {.bi}
**3.14 Theorem.** Suppose $(s_{n})$ is monotonic. Then $(s_{n})$ converges if and only if it is bounded.

*Proof.* Suppose $s_{n} \leq s_{n+1}$ (the proof is analogous in the other case). Let $E$ be the range of $(s_{n})$. If $(s_{n})$ is bounded, let $s$ be the upper bound of $E$. Then

$$s_{n} \leq s \qquad (n = 1, 2, 3, \dots).$$

For every $\varepsilon > 0$, there is an integer $N$ such that

$$s - \varepsilon < s_{N} \leq s,$$

for otherwise $s - \varepsilon$ would be an upper bound of $E$. Since $(s_{n})$ increases $n \geq N$ therefore implies

$$s - \varepsilon < s_{n} \leq s,$$

which shows that $(s_{n})$ converges (to $s$).

The converse follows from Theorem 3.2(c).
=== 
**3.14 定理.** 设 $(s_{n})$ 单调。则 $(s_{n})$ 收敛当且仅当它有界。

*证明.* 设 $s_{n} \leq s_{n+1}$（另一情形的证明类似）。设 $E$ 是 $(s_{n})$ 的值域。若 $(s_{n})$ 有界，令 $s$ 为 $E$ 的上界。则

$$s_{n} \leq s \qquad (n = 1, 2, 3, \dots).$$

对每个 $\varepsilon > 0$ 都有整数 $N$，使得

$$s - \varepsilon < s_{N} \leq s,$$

否则 $s - \varepsilon$ 就是 $E$ 的上界。由于 $(s_{n})$ 递增，故 $n \geq N$ 蕴含

$$s - \varepsilon < s_{n} \leq s,$$

这说明 $(s_{n})$ 收敛（于 $s$）。

逆命题由定理 3.2(c) 推出。
:::
:::


## 3. 上下极限：3.15–3.20 / Upper and lower limits

::: {.callout .definition head="3.15 定义（趋向正负无穷的数列 / divergence to plus or minus infinity）"}
::: {.bi}
**3.15 Definition.** Let $(s_{n})$ be a sequence of real numbers with the following property: For every real $M$ there is an integer $N$ such that $n \geq N$ implies $s_{n} \geq M$. We then write

$$s_{n} \to +\infty.$$

Similarly, if for every real $M$ there exists an integer $N$ such that $n \geq N$ implies $s_{n} \leq M$, we write

$$s_{n} \to -\infty.$$

It should be noted that we now use the symbol $\to$ (introduced in Definition 3.1) for certain types of divergent sequences, as well as for convergent sequences, but that the definitions of convergence and of limit, given in Definition 3.1 are unchanged.
=== 
**3.15 定义.** 设 $(s_{n})$ 是实数列，具有以下性质：对每个实数 $M$ 都存在整数 $N$，使得 $n \geq N$ 时 $s_{n} \geq M$。此时我们写作

$$s_{n} \to +\infty.$$

类似地，若对每个实数 $M$ 都存在整数 $N$，使得 $n \geq N$ 时 $s_{n} \leq M$，则写作

$$s_{n} \to -\infty.$$

应当注意，我们现在把符号 $\to$（定义 3.1 引入的）既用于某些类型的发散数列，也用于收敛数列，但定义 3.1 所给的收敛与极限的定义并无改变。
:::
:::

::: {.callout .definition head="3.16 定义（上极限与下极限 / upper and lower limits）"}
::: {.bi}
**3.16 Definition.** Let $(s_{n})$ be a sequence of real numbers. Let $E$ be the set of numbers $x$ (in the extended real number system) such that $s_{n_{k}} \to x$ for some subsequence $(s_{n_{k}})$. This set $E$ contains all subsequential limits as defined in Definition 3.5, plus possibly the numbers $+\infty$, $-\infty$.

We now recall Definitions 1.8 and 1.23 and put

$$s^{*} = \sup E, \qquad s_{*} = \inf E.$$

The numbers $s^{*}$, $s_{*}$ are called the upper and lower limits of $(s_{n})$; we use the notation

$$\limsup_{n\to\infty} s_{n} = s^{*}, \qquad \liminf_{n\to\infty} s_{n} = s_{*}.$$
=== 
**3.16 定义.** 设 $(s_{n})$ 是实数列。设 $E$ 是由这样一些数 $x$（在广义实数系中）组成的集合：对某个子列 $(s_{n_{k}})$ 有 $s_{n_{k}} \to x$。这个集合 $E$ 包含定义 3.5 中所定义的一切部分极限，还可能包含数 $+\infty$、$-\infty$。

现在回顾定义 1.8 与 1.23，并置

$$s^{*} = \sup E, \qquad s_{*} = \inf E.$$

数 $s^{*}$、$s_{*}$ 称为 $(s_{n})$ 的上极限与下极限；我们使用记号

$$\limsup_{n\to\infty} s_{n} = s^{*}, \qquad \liminf_{n\to\infty} s_{n} = s_{*}.$$
:::
:::

::: {.callout .theorem head="3.17 定理（上极限的两个刻画性质 / two characterising properties of the upper limit）"}
::: {.bi}
**3.17 Theorem.** Let $(s_{n})$ be a sequence of real numbers. Let $E$ and $s^{*}$ have the same meaning as in Definition 3.16. Then $s^{*}$ has the following two properties:

(a) $s^{*} \in E$.

(b) If $x > s^{*}$, there is an integer $N$ such that $n \geq N$ implies $s_{n} < x$.

Moreover, $s^{*}$ is the only number with the properties (a) and (b).

Of course, an analogous result is true for $s_{*}$.

*Proof.* (a) If $s^{*} = +\infty$, then $E$ is not bounded above; hence $(s_{n})$ is not bounded above, and there is a subsequence $(s_{n_{k}})$ such that $s_{n_{k}} \to +\infty$.

If $s^{*}$ is real, then $E$ is bounded above, and at least one subsequential limit exists, so that (a) follows from Theorems 3.7 and 2.28.

If $s^{*} = -\infty$, then $E$ contains only one element, namely $-\infty$, and there is no subsequential limit. Hence, for any real $M$, $s_{n} > M$ for at most a finite number of values of $n$, so that $s_{n} \to -\infty$.

This establishes (a) in all cases.

(b) Suppose there is a number $x > s^{*}$ such that $s_{n} \geq x$ for infinitely many values of $n$. In that case, there is a number $y \in E$ such that $y \geq x > s^{*}$, contradicting the definition of $s^{*}$.

Thus $s^{*}$ satisfies (a) and (b). To show the uniqueness, suppose there are two numbers, $p$ and $q$, which satisfy (a) and (b), and suppose $p < q$. Choose $x$ such that $p < x < q$. Since $p$ satisfies (b), we have $s_{n} < x$ for $n \geq N$. But then $q$ cannot satisfy (a).
=== 
**3.17 定理.** 设 $(s_{n})$ 是实数列。设 $E$ 与 $s^{*}$ 的含义与定义 3.16 中相同。则 $s^{*}$ 具有以下两条性质：

(a) $s^{*} \in E$。

(b) 若 $x > s^{*}$，则存在整数 $N$，使得 $n \geq N$ 时 $s_{n} < x$。

此外，$s^{*}$ 是唯一具有性质 (a) 与 (b) 的数。

当然，对 $s_{*}$ 有类似的结论。

*证明.* (a) 若 $s^{*} = +\infty$，则 $E$ 无上界；于是 $(s_{n})$ 无上界，且存在子列 $(s_{n_{k}})$ 使 $s_{n_{k}} \to +\infty$。

若 $s^{*}$ 是实数，则 $E$ 有上界，且至少存在一个部分极限，于是 (a) 由定理 3.7 与定理 2.28 推出。

若 $s^{*} = -\infty$，则 $E$ 只含一个元素，即 $-\infty$，并且不存在部分极限。因此，对任何实数 $M$，满足 $s_{n} > M$ 的 $n$ 至多有有限个，于是 $s_{n} \to -\infty$。

这在一切情形下都确立了 (a)。

(b) 设有数 $x > s^{*}$，使 $s_{n} \geq x$ 对无穷多个 $n$ 成立。此时存在 $y \in E$ 使 $y \geq x > s^{*}$，这与 $s^{*}$ 的定义矛盾。

于是 $s^{*}$ 满足 (a) 与 (b)。为证明唯一性，设有两个数 $p$ 与 $q$ 都满足 (a) 与 (b)，且设 $p < q$。取 $x$ 使 $p < x < q$。因 $p$ 满足 (b)，故当 $n \geq N$ 时有 $s_{n} < x$。但这样 $q$ 就不可能满足 (a)。
:::
:::


::: {.callout .remark head="阐释：上下极限是收敛的「残差形式」 / Upper and lower limits as the two ends of a sequence"}
::: {.bi}
**Two definitions, one object.** 3.16 sets $s^{*}=\sup E$ and $s_{*}=\inf E$ where $E$ is the set of subsequential limits; 3.17 shows $s^{*}=\limsup s_{n}=\inf_{m}\sup_{n\ge m}s_{n}$ and the mirror formula for $s_{*}$. The second form is the one used in proofs, because it is a limit of a monotone sequence and therefore already known to exist.

**Why the extended reals.** $s^{*}=+\infty$ and $s_{*}=-\infty$ are allowed, so every sequence has both, with no exception. That totality is the point: one can write $\limsup a_{n}$ for any sequence at all, and only afterwards ask whether the two ends agree.

**Where it is spent.** The ratio and root tests compare $\limsup$ of the coefficients (3.33–3.37); Borel–Cantelli and almost-everywhere convergence are statements about $\limsup$ of sets; and the Cauchy criterion for series is the statement that the tails have $\limsup$ zero.
=== 
**两个定义，一个对象.** 3.16 取 $s^{*}=\sup E$、$s_{*}=\inf E$，其中 $E$ 是子列极限之集；3.17 证明 $s^{*}=\limsup s_{n}=\inf_{m}\sup_{n\ge m}s_{n}$，以及 $s_{*}$ 的对称公式。证明里用第二种形式，因为它是单调序列的极限，存在性已经知道。

**为什么要扩张实数.** 允许 $s^{*}=+\infty$、$s_{*}=-\infty$，于是**每个**序列都有这两个端点，无一例外。这份"全有"正是要点：任何序列都可以写 $\limsup a_{n}$，之后再问两端是否相等。

**它花在哪.** 比值与根值检验比较系数的 $\limsup$（3.33–3.37）；Borel–Cantelli 与几乎处处收敛是关于集合的 $\limsup$ 的陈述；级数的 Cauchy 判据则是"尾部 $\limsup$ 为零"。
:::
:::

::: {.callout .example head="3.18 例（上下极限的三个例子 / three examples）"}
::: {.bi}
**3.18 Examples.**

(a) Let $(s_{n})$ be a sequence containing all rationals. Then every real number is a subsequential limit, and

$$\limsup_{n\to\infty} s_{n} = +\infty, \qquad \liminf_{n\to\infty} s_{n} = -\infty.$$

(b) Let $s_{n} = (-1)^{n}/[1 + (1/n)]$. Then

$$\limsup_{n\to\infty} s_{n} = 1, \qquad \liminf_{n\to\infty} s_{n} = -1.$$

(c) For a real-valued sequence $(s_{n})$, $\lim_{n\to\infty} s_{n} = s$ if and only if

$$\limsup_{n\to\infty} s_{n} = \liminf_{n\to\infty} s_{n} = s.$$

We close this section with a theorem which is useful and whose proof is quite trivial:
=== 
**3.18 例.**

(a) 设 $(s_{n})$ 是包含一切有理数的数列。则每个实数都是部分极限，并且

$$\limsup_{n\to\infty} s_{n} = +\infty, \qquad \liminf_{n\to\infty} s_{n} = -\infty.$$

(b) 设 $s_{n} = (-1)^{n}/[1 + (1/n)]$。则

$$\limsup_{n\to\infty} s_{n} = 1, \qquad \liminf_{n\to\infty} s_{n} = -1.$$

(c) 对实值数列 $(s_{n})$，$\lim_{n\to\infty} s_{n} = s$ 当且仅当

$$\limsup_{n\to\infty} s_{n} = \liminf_{n\to\infty} s_{n} = s.$$

我们用一条有用而证明颇为平凡的定理来结束本节：
:::
:::

::: {.callout .theorem head="3.19 定理（上下极限的比较 / comparison of upper and lower limits）"}
::: {.bi}
**3.19 Theorem.** If $s_{n} \leq t_{n}$ for $n \geq N$, where $N$ is fixed, then

$$\liminf_{n\to\infty} s_{n} \leq \liminf_{n\to\infty} t_{n}, \qquad \limsup_{n\to\infty} s_{n} \leq \limsup_{n\to\infty} t_{n}.$$

We shall now compute the limits of some sequences which occur frequently. The proofs will all be based on the following remark: If $0 \leq x_{n} \leq s_{n}$ for $n \geq N$, where $N$ is some fixed number, and if $s_{n} \to 0$, then $x_{n} \to 0$.
=== 
**3.19 定理.** 若当 $n \geq N$ 时 $s_{n} \leq t_{n}$，其中 $N$ 固定，则

$$\liminf_{n\to\infty} s_{n} \leq \liminf_{n\to\infty} t_{n}, \qquad \limsup_{n\to\infty} s_{n} \leq \limsup_{n\to\infty} t_{n}.$$

下面我们计算一些经常出现的数列的极限。这些证明都基于下面这个注记：若当 $n \geq N$ 时 $0 \leq x_{n} \leq s_{n}$，其中 $N$ 是某个固定的数，且 $s_{n} \to 0$，则 $x_{n} \to 0$。
:::
:::

::: {.callout .theorem head="3.20 定理（五个特殊数列的极限 / limits of five special sequences）"}
::: {.bi}
**3.20 Theorem.**

(a) If $p > 0$, then $\lim_{n\to\infty} 1/n^{p} = 0$.

(b) If $p > 0$, then $\lim_{n\to\infty} \sqrt[n]{p} = 1$.

(c) $\lim_{n\to\infty} \sqrt[n]{n} = 1$.

(d) If $p > 0$ and $\alpha$ is real, then $\lim_{n\to\infty} n^{\alpha}/(1+p)^{n} = 0$.

(e) If $|x| < 1$, then $\lim_{n\to\infty} x^{n} = 0$.

*Proof.* (a) Take $n > (1/\varepsilon)^{1/p}$. (Note that the archimedean property of the real number system is used here.)

(b) If $p > 1$, put $x_{n} = \sqrt[n]{p} - 1$. Then $x_{n} > 0$ and, by the binomial theorem,

$$1 + nx_{n} \leq (1 + x_{n})^{n} = p,$$

so that

$$0 < x_{n} \leq \frac{p - 1}{n}.$$

Hence $x_{n} \to 0$. If $p = 1$, (b) is trivial, and if $0 < p < 1$, the result is obtained by taking reciprocals.

(c) Put $x_{n} = \sqrt[n]{n} - 1$. Then $x_{n} \geq 0$ and, by the binomial theorem,

$$n = (1 + x_{n})^{n} \geq \frac{n(n - 1)}{2}x_{n}^{2}.$$

Hence

$$0 \leq x_{n} \leq \sqrt{\frac{2}{n - 1}} \qquad (n \geq 2).$$

(d) Let $k$ be an integer such that $k > \alpha$, $k > 0$. For $n > 2k$,

$$(1 + p)^{n} > \binom{n}{k} p^{k} = \frac{n(n - 1) \cdots (n - k + 1)}{k!}p^{k} > \frac{n^{k}p^{k}}{2^{k}k!}.$$

Hence

$$0 < \frac{n^{\alpha}}{(1 + p)^{n}} < \frac{2^{k}k!}{p^{k}}n^{\alpha - k} \qquad (n > 2k).$$

Since $\alpha - k < 0$, $n^{\alpha - k} \to 0$, by (a).

(e) Take $\alpha = 0$ in (d).

In the remainder of this chapter, all sequences and series under consideration will be complex-valued, unless the contrary is explicitly stated. Extensions of some of the theorems which follow, to series with terms in $\mathbb{R}^{k}$, are mentioned in Exercise 3.15.
=== 
**3.20 定理.**

(a) 若 $p > 0$，则 $\lim_{n\to\infty} 1/n^{p} = 0$。

(b) 若 $p > 0$，则 $\lim_{n\to\infty} \sqrt[n]{p} = 1$。

(c) $\lim_{n\to\infty} \sqrt[n]{n} = 1$。

(d) 若 $p > 0$ 且 $\alpha$ 是实数，则 $\lim_{n\to\infty} n^{\alpha}/(1+p)^{n} = 0$。

(e) 若 $|x| < 1$，则 $\lim_{n\to\infty} x^{n} = 0$。

*证明.* (a) 取 $n > (1/\varepsilon)^{1/p}$。（注意这里用到了实数系的阿基米德性质。）

(b) 若 $p > 1$，置 $x_{n} = \sqrt[n]{p} - 1$。则 $x_{n} > 0$，且由二项式定理，

$$1 + nx_{n} \leq (1 + x_{n})^{n} = p,$$

于是

$$0 < x_{n} \leq \frac{p - 1}{n}.$$

故 $x_{n} \to 0$。若 $p = 1$，(b) 显然成立；若 $0 < p < 1$，取倒数即得结果。

(c) 置 $x_{n} = \sqrt[n]{n} - 1$。则 $x_{n} \geq 0$，且由二项式定理，

$$n = (1 + x_{n})^{n} \geq \frac{n(n - 1)}{2}x_{n}^{2}.$$

于是

$$0 \leq x_{n} \leq \sqrt{\frac{2}{n - 1}} \qquad (n \geq 2).$$

(d) 取整数 $k$ 使 $k > \alpha$，$k > 0$。当 $n > 2k$ 时，

$$(1 + p)^{n} > \binom{n}{k} p^{k} = \frac{n(n - 1) \cdots (n - k + 1)}{k!}p^{k} > \frac{n^{k}p^{k}}{2^{k}k!}.$$

于是

$$0 < \frac{n^{\alpha}}{(1 + p)^{n}} < \frac{2^{k}k!}{p^{k}}n^{\alpha - k} \qquad (n > 2k).$$

因 $\alpha - k < 0$，由 (a) 得 $n^{\alpha - k} \to 0$。

(e) 在 (d) 中取 $\alpha = 0$。

在本章余下的部分，所考虑的一切数列与级数都是复值的，除非另有明确的说明。下面一些定理对 $\mathbb{R}^{k}$ 中取值的级数的推广，在习题 3.15 中提到。
:::
:::


## 4. 级数与非负项判别法：3.21–3.29 / Series and the tests

::: {.callout .definition head="3.21 定义（级数与部分和 / infinite series and partial sums）"}
::: {.bi}
**3.21 Definition.** Given a sequence $(a_{n})$, we use the notation

$$\sum_{n=p}^{q} a_{n} \qquad (p \leq q)$$

to denote the sum $a_{p} + a_{p+1} + \cdots + a_{q}$. With $(a_{n})$, we associate a sequence $(s_{n})$, where

$$s_{n} = \sum_{k=1}^{n} a_{k}.$$

For $(s_{n})$ we also use the symbolic expression

$$a_{1} + a_{2} + a_{3} + \cdots$$

or, more concisely,

$$(3.4)\qquad \sum_{n=1}^{\infty} a_{n}.$$

The symbol in (3.4) we call an infinite series or just a series. The numbers $s_{n}$ are called the partial sums of the series. If $(s_{n})$ converges to $s$, we say that the series converges, and write

$$\sum_{n=1}^{\infty} a_{n} = s.$$

The number $s$ is called the sum of the series; but it should be clearly understood that $s$ is the limit of a sequence of sums, and is not obtained simply by addition. If $(s_{n})$ diverges, the series is said to diverge.

Sometimes, for convenience of notation, we shall consider series of the form

$$(3.5)\qquad \sum_{n=0}^{\infty} a_{n}.$$

And frequently, when there is no possible ambiguity, or when the distinction is immaterial, we shall simply write $\Sigma a_{n}$ in place of (3.4) or (3.5).

It is clear that every theorem about sequences can be stated in terms of series (putting $a_{1} = s_{1}$ and $a_{n} = s_{n} - s_{n-1}$ for $n > 1$), and vice versa. But it is nevertheless useful to consider both concepts.

The Cauchy criterion (Theorem 3.11) can be restated in the following form:
=== 
**3.21 定义.** 给定数列 $(a_{n})$，我们用记号

$$\sum_{n=p}^{q} a_{n} \qquad (p \leq q)$$

表示和 $a_{p} + a_{p+1} + \cdots + a_{q}$。对 $(a_{n})$，我们联系一个数列 $(s_{n})$，其中

$$s_{n} = \sum_{k=1}^{n} a_{k}.$$

对 $(s_{n})$ 我们也使用符号表达式

$$a_{1} + a_{2} + a_{3} + \cdots$$

或者更简洁地，

$$(3.4)\qquad \sum_{n=1}^{\infty} a_{n}.$$

(3.4) 中的符号，我们称为无穷级数，或简称级数。数 $s_{n}$ 称为该级数的部分和。若 $(s_{n})$ 收敛于 $s$，我们说该级数收敛，并写作

$$\sum_{n=1}^{\infty} a_{n} = s.$$

数 $s$ 称为该级数的和；但应当清楚理解：$s$ 是一列和的极限，并不是简单地由加法得到的。若 $(s_{n})$ 发散，则称该级数发散。

有时为了记号方便，我们考虑形如

$$(3.5)\qquad \sum_{n=0}^{\infty} a_{n}$$

的级数。而且常常在不可能有歧义、或区别无关紧要时，我们干脆写 $\Sigma a_{n}$ 来代替 (3.4) 或 (3.5)。

显然，关于数列的每条定理都能用级数来叙述（令 $a_{1} = s_{1}$，$n > 1$ 时令 $a_{n} = s_{n} - s_{n-1}$），反之亦然。但尽管如此，同时考虑这两个概念仍是有用的。

Cauchy 判据（定理 3.11）可以重新叙述成下面的形式：
:::
:::

::: {.callout .theorem head="3.22 定理（级数的 Cauchy 判据 / Cauchy criterion for series）"}
::: {.bi}
**3.22 Theorem.** $\Sigma a_{n}$ converges if and only if for every $\varepsilon > 0$ there is an integer $N$ such that

$$(3.6)\qquad \left| \sum_{k=n}^{m} a_{k} \right| \leq \varepsilon$$

if $m \geq n \geq N$.

In particular, by taking $m = n$, (3.6) becomes

$$|a_{n}| \leq \varepsilon \qquad (n \geq N).$$

In other words:
=== 
**3.22 定理.** $\Sigma a_{n}$ 收敛当且仅当对每个 $\varepsilon > 0$ 都存在整数 $N$，使得当 $m \geq n \geq N$ 时恒有

$$(3.6)\qquad \left| \sum_{k=n}^{m} a_{k} \right| \leq \varepsilon.$$

特别地，取 $m = n$，(3.6) 就变成

$$|a_{n}| \leq \varepsilon \qquad (n \geq N).$$

换句话说：
:::
:::

::: {.callout .theorem head="3.23 定理（收敛级数的通项趋于零 / the general term of a convergent series）"}
::: {.bi}
**3.23 Theorem.** If $\Sigma a_{n}$ converges, then $\lim_{n\to\infty} a_{n} = 0$.

The condition $a_{n} \to 0$ is not, however, sufficient to ensure convergence of $\Sigma a_{n}$. For instance, the series

$$\sum_{n=1}^{\infty} \frac{1}{n}$$

diverges; for the proof, we refer to Theorem 3.28.

Theorem 3.14, concerning monotonic sequences, also has an immediate counterpart for series.
=== 
**3.23 定理.** 若 $\Sigma a_{n}$ 收敛，则 $\lim_{n\to\infty} a_{n} = 0$。

然而条件 $a_{n} \to 0$ 并不足以保证 $\Sigma a_{n}$ 收敛。例如，级数

$$\sum_{n=1}^{\infty} \frac{1}{n}$$

发散；其证明见定理 3.28。

关于单调数列的定理 3.14，对级数也有直接的对应物。
:::
:::

::: {.callout .theorem head="3.24 定理（非负项级数 / series of nonnegative terms）"}
::: {.bi}
**3.24 Theorem.** A series of nonnegative$^{1}$ terms converges if and only if its partial sums form a bounded sequence.

$^{1}$The expression "nonnegative" always refers to real numbers.

We now turn to a convergence test of a different nature, the so-called "comparison test."
=== 
**3.24 定理.** 非负$^{1}$项级数收敛当且仅当其部分和构成有界数列。

$^{1}$“非负”一词总是指实数。

下面转向一种性质不同的收敛判别法，即所谓的“比较判别法”。
:::
:::


::: {.callout .remark head="阐释：所有判别法都是在找几何级数 / Every test is a hunt for a geometric series"}
::: {.bi}
**3.24 is the hinge.** For $a_{n}\ge 0$ the partial sums increase, so by 3.14 they converge iff they are bounded. Everything after it is a device for transferring boundedness from a series one already understands to the series at hand.

**The chain of tests.** Comparison (3.25) transfers directly; the geometric series (3.26) is the one series everybody knows; condensation (3.27) converts $\sum f(n)$ into $\sum 2^{k}f(2^{k})$, which is why the $p$-series (3.28) and the logarithmic series (3.29) come out in one line; the root and ratio tests (3.33–3.34) compare against a geometric series with ratio $\alpha<1$.

**The boundary is genuine.** 3.29's proof continues into the observation that no matter how fine the comparison, there are pairs of series differing by less than any proposed threshold, one convergent and one divergent — so no "boundary" of convergence exists among monotone coefficients.
=== 
**3.24 是铰链.** 对 $a_{n}\ge 0$，部分和递增，于是由 3.14，它收敛当且仅当有界。此后的一切都是把"有界"从一个已懂的级数搬到手上的级数的装置。

**判别法的链条.** 比较判别法（3.25）直接搬运；几何级数（3.26）是人人都会算的那一个；凝聚判别法（3.27）把 $\sum f(n)$ 变成 $\sum 2^{k}f(2^{k})$，于是 $p$-级数（3.28）与对数级数（3.29）一行就出；根值与比值检验（3.33–3.34）则是拿公比 $\alpha<1$ 的几何级数来比。

**"边界"是真的不存在.** 3.29 的证明接着指出：无论把比较做得多细，总有成对的级数，其项之差比任何预设阈值都小，却一个收敛一个发散——所以单调系数之间不存在一条收敛的"分界线"。
:::
:::

::: {.callout .theorem head="3.25 定理（比较判别法 / comparison test）"}
::: {.bi}
**3.25 Theorem.**

(a) If $|a_{n}| \leq c_{n}$ for $n \geq N_{0}$, where $N_{0}$ is some fixed integer, and if $\Sigma c_{n}$ converges, then $\Sigma a_{n}$ converges.

(b) If $a_{n} \geq d_{n} \geq 0$ for $n \geq N_{0}$ and if $\Sigma d_{n}$ diverges, then $\Sigma a_{n}$ diverges.

Note that (b) applies only to series of nonnegative terms $a_{n}$.

*Proof.* Given $\varepsilon > 0$, there exists $N \geq N_{0}$ such that $m \geq n \geq N$ implies

$$\sum_{k=n}^{m} c_{k} \leq \varepsilon$$

by the Cauchy criterion. Hence

$$\left| \sum_{k=n}^{m} a_{k} \right| \leq \sum_{k=n}^{m} |a_{k}| \leq \sum_{k=n}^{m} c_{k} \leq \varepsilon,$$

and (a) follows.

Next, (b) follows from (a), for if $\Sigma a_{n}$ converges, so must $\Sigma d_{n}$ [note that (b) also follows from Theorem 3.24].

The comparison test is a very useful one; to use it efficiently, we have to become familiar with a number of series of nonnegative terms whose convergence or divergence is known.

The simplest of all is perhaps the geometric series.
=== 
**3.25 定理.**

(a) 若当 $n \geq N_{0}$ 时 $|a_{n}| \leq c_{n}$，其中 $N_{0}$ 是某个固定的整数，且若 $\Sigma c_{n}$ 收敛，则 $\Sigma a_{n}$ 收敛。

(b) 若当 $n \geq N_{0}$ 时 $a_{n} \geq d_{n} \geq 0$，且若 $\Sigma d_{n}$ 发散，则 $\Sigma a_{n}$ 发散。

注意 (b) 只适用于非负项级数 $a_{n}$。

*证明.* 给定 $\varepsilon > 0$，由 Cauchy 判据，存在 $N \geq N_{0}$，使得当 $m \geq n \geq N$ 时恒有

$$\sum_{k=n}^{m} c_{k} \leq \varepsilon.$$

于是

$$\left| \sum_{k=n}^{m} a_{k} \right| \leq \sum_{k=n}^{m} |a_{k}| \leq \sum_{k=n}^{m} c_{k} \leq \varepsilon,$$

(a) 由此成立。

其次，(b) 由 (a) 推出，因为若 $\Sigma a_{n}$ 收敛，则 $\Sigma d_{n}$ 也必收敛［注意 (b) 也可由定理 3.24 推出］。

比较判别法是非常有用的；为了有效地使用它，我们必须熟悉一些收敛或发散性已知的非负项级数。

其中最简单的也许要算几何级数。
:::
:::

::: {.callout .theorem head="3.26 定理（几何级数 / geometric series）"}
::: {.bi}
**3.26 Theorem.** If $0 \leq x < 1$, then

$$\sum_{n=0}^{\infty} x^{n} = \frac{1}{1 - x}.$$

If $x \geq 1$, the series diverges.

*Proof.* If $x \neq 1$,

$$s_{n} = \sum_{k=0}^{n} x^{k} = \frac{1 - x^{n+1}}{1 - x}.$$

The result follows if we let $n \to \infty$. For $x = 1$, we get

$$1 + 1 + 1 + \cdots,$$

which evidently diverges.

In many cases which occur in applications, the terms of the series decrease monotonically. The following theorem of Cauchy is therefore of a particular interest. The striking feature of the theorem is that a rather "thin" subsequence of $(a_{n})$ determines the convergence or divergence of $\Sigma a_{n}$.
=== 
**3.26 定理.** 若 $0 \leq x < 1$，则

$$\sum_{n=0}^{\infty} x^{n} = \frac{1}{1 - x}.$$

若 $x \geq 1$，则该级数发散。

*证明.* 若 $x \neq 1$，则

$$s_{n} = \sum_{k=0}^{n} x^{k} = \frac{1 - x^{n+1}}{1 - x}.$$

令 $n \to \infty$ 即得结果。对 $x = 1$，我们得到

$$1 + 1 + 1 + \cdots,$$

它显然发散。

在许多应用中出现的情形里，级数的项是单调递减的。因此下面这条 Cauchy 的定理具有特别的意义。这条定理的引人注目之处在于：$(a_{n})$ 的一个相当“稀疏”的子列决定了 $\Sigma a_{n}$ 的收敛或发散。
:::
:::

::: {.callout .theorem head="3.27 定理（Cauchy 凝聚判别法 / Cauchy condensation）"}
::: {.bi}
**3.27 Theorem.** Suppose $a_{1} \geq a_{2} \geq a_{3} \geq \cdots \geq 0$. Then the series $\sum_{n=1}^{\infty} a_{n}$ converges if and only if the series

$$(3.7)\qquad \sum_{k=0}^{\infty} 2^{k}a_{2^{k}} = a_{1} + 2a_{2} + 4a_{4} + 8a_{8} + \cdots$$

converges.

*Proof.* By Theorem 3.24, it suffices to consider the boundedness of the partial sums. Let

$$s_{n} = a_{1} + a_{2} + \cdots + a_{n}, \qquad t_{k} = a_{1} + 2a_{2} + \cdots + 2^{k}a_{2^{k}}.$$

For $n < 2^{k}$,

$$s_{n} \leq a_{1} + (a_{2} + a_{3}) + \cdots + (a_{2^{k}} + \cdots + a_{2^{k+1}-1}) \leq a_{1} + 2a_{2} + \cdots + 2^{k}a_{2^{k}} = t_{k},$$

so that

$$(3.8)\qquad s_{n} \leq t_{k}.$$

On the other hand, if $n > 2^{k}$,

$$s_{n} \geq a_{1} + a_{2} + (a_{3} + a_{4}) + \cdots + (a_{2^{k-1}+1} + \cdots + a_{2^{k}}) \geq \frac{1}{2}a_{1} + a_{2} + 2a_{4} + \cdots + 2^{k-1}a_{2^{k}} = \frac{1}{2}t_{k},$$

so that

$$(3.9)\qquad 2s_{n} \geq t_{k}.$$

By (3.8) and (3.9), the sequences $(s_{n})$ and $(t_{n})$ are either both bounded or both unbounded. This completes the proof.
=== 
**3.27 定理.** 设 $a_{1} \geq a_{2} \geq a_{3} \geq \cdots \geq 0$。则级数 $\sum_{n=1}^{\infty} a_{n}$ 收敛当且仅当级数

$$(3.7)\qquad \sum_{k=0}^{\infty} 2^{k}a_{2^{k}} = a_{1} + 2a_{2} + 4a_{4} + 8a_{8} + \cdots$$

收敛。

*证明.* 由定理 3.24，只需考虑部分和的有界性。置

$$s_{n} = a_{1} + a_{2} + \cdots + a_{n}, \qquad t_{k} = a_{1} + 2a_{2} + \cdots + 2^{k}a_{2^{k}}.$$

当 $n < 2^{k}$ 时，

$$s_{n} \leq a_{1} + (a_{2} + a_{3}) + \cdots + (a_{2^{k}} + \cdots + a_{2^{k+1}-1}) \leq a_{1} + 2a_{2} + \cdots + 2^{k}a_{2^{k}} = t_{k},$$

于是

$$(3.8)\qquad s_{n} \leq t_{k}.$$

另一方面，若 $n > 2^{k}$，则

$$s_{n} \geq a_{1} + a_{2} + (a_{3} + a_{4}) + \cdots + (a_{2^{k-1}+1} + \cdots + a_{2^{k}}) \geq \frac{1}{2}a_{1} + a_{2} + 2a_{4} + \cdots + 2^{k-1}a_{2^{k}} = \frac{1}{2}t_{k},$$

于是

$$(3.9)\qquad 2s_{n} \geq t_{k}.$$

由 (3.8) 与 (3.9)，数列 $(s_{n})$ 与 $(t_{n})$ 或者都有界，或者都无界。证毕。
:::
:::

::: {.callout .theorem head="3.28 定理（p-级数 / the p-series）"}
::: {.bi}
**3.28 Theorem.** $\sum \frac{1}{n^{p}}$ converges if $p > 1$ and diverges if $p \leq 1$.

*Proof.* If $p \leq 0$, divergence follows from Theorem 3.23. If $p > 0$, Theorem 3.27 is applicable, and we are led to the series

$$\sum_{k=0}^{\infty} 2^{k} \cdot \frac{1}{2^{kp}} = \sum_{k=0}^{\infty} 2^{(1-p)k}.$$

Now, $2^{1-p} < 1$ if and only if $1 - p < 0$, and the result follows by comparison with the geometric series (take $x = 2^{1-p}$ in Theorem 3.26).

As a further application of Theorem 3.27, we prove:
=== 
**3.28 定理.** 若 $p > 1$，$\sum \frac{1}{n^{p}}$ 收敛；若 $p \leq 1$，则发散。

*证明.* 若 $p \leq 0$，发散性由定理 3.23 推出。若 $p > 0$，定理 3.27 适用，于是归结到级数

$$\sum_{k=0}^{\infty} 2^{k} \cdot \frac{1}{2^{kp}} = \sum_{k=0}^{\infty} 2^{(1-p)k}.$$

现在，$2^{1-p} < 1$ 当且仅当 $1 - p < 0$，于是与几何级数比较即得结果（在定理 3.26 中取 $x = 2^{1-p}$）。

作为定理 3.27 的又一应用，我们证明：
:::
:::

::: {.callout .theorem head="3.29 定理（对数级数 / the logarithmic series，附 Remark）"}
::: {.bi}
**3.29 Theorem.** If $p > 1$,

$$(3.10)\qquad \sum_{n=2}^{\infty} \frac{1}{n(\log n)^{p}}$$

converges; if $p \leq 1$, the series diverges.

*Remark.* "log $n$" denotes the logarithm of $n$ to the base $e$ (compare Exercise 1.7); the number $e$ will be defined in a moment (see Definition 3.30). We let the series start with $n = 2$ since $\log 1 = 0$.

*Proof.* The monotonicity of the logarithmic function (which will be discussed in more detail in Chap. 8) implies that $(\log n)_{n=1}^{\infty}$ increases. Hence $(1/[n(\log n)^{p}])_{n=1}^{\infty}$ decreases, and we can apply Theorem 3.27 to (3.10); this leads us to the series
$$\sum_{k=1}^{\infty}2^{k}\cdot\frac{1}{2^{k}(\log 2^{k})^{p}}=\sum_{k=1}^{\infty}\frac{1}{(k\log 2)^{p}}=\frac{1}{(\log 2)^{p}}\sum_{k=1}^{\infty}\frac{1}{k^{p}},$$
and Theorem 3.29 follows from Theorem 3.28.

This procedure may evidently be continued. For instance,
$$\sum_{n=3}^{\infty}\frac{1}{n\log n\log\log n}$$
diverges, whereas
$$\sum_{n=3}^{\infty}\frac{1}{n\log n(\log\log n)^{2}}$$
converges.

We may now observe that the terms of the series (3.12) differ very little from those of (3.13). Still, one diverges, the other converges. If we continue the process which led us from Theorem 3.28 to Theorem 3.29, and then to (3.12) and (3.13), we get pairs of convergent and divergent series whose terms differ even less than those of (3.12) and (3.13). One might thus be led to the conjecture that there is a limiting situation of some sort, a "boundary" with all convergent series on one side, all divergent series on the other side — at least as far as series with monotonic coefficients are concerned. This notion of a "boundary" is of course quite vague. The point we wish to make is this: No matter how we make this notion precise, the conjecture is false. Exercises 3.11(b) and 3.12(b) may serve as illustrations.

We do not wish to go any deeper into this aspect of convergence theory, and refer the reader to Knopp's "Theory and Application of Infinite Series," Chap. IX, particularly Sec. 41.
=== 
**3.29 定理.** 若 $p > 1$，则

$$(3.10)\qquad \sum_{n=2}^{\infty} \frac{1}{n(\log n)^{p}}$$

收敛；若 $p \leq 1$，则该级数发散。

*注.* “$\log n$”指 $n$ 的以 $e$ 为底的对数（比较习题 1.7）；数 $e$ 稍后就会定义（见定义 3.30）。我们让级数从 $n = 2$ 开始，因为 $\log 1 = 0$。

*证明.* 对数函数的单调性（第 8 章会详细讨论）说明 $(\log n)_{n=1}^{\infty}$ 递增。于是 $(1/[n(\log n)^{p}])_{n=1}^{\infty}$ 递减，可以对 (3.10) 应用定理 3.27；这把我们引向级数
$$\sum_{k=1}^{\infty}2^{k}\cdot\frac{1}{2^{k}(\log 2^{k})^{p}}=\sum_{k=1}^{\infty}\frac{1}{(k\log 2)^{p}}=\frac{1}{(\log 2)^{p}}\sum_{k=1}^{\infty}\frac{1}{k^{p}},$$
而定理 3.29 由定理 3.28 得出。

这个过程显然可以继续下去。例如
$$\sum_{n=3}^{\infty}\frac{1}{n\log n\log\log n}$$
发散，而
$$\sum_{n=3}^{\infty}\frac{1}{n\log n(\log\log n)^{2}}$$
收敛。

现在可以注意到，(3.12) 与 (3.13) 的项差别很小。但一个发散、一个收敛。若把从定理 3.28 到定理 3.29、再到 (3.12) 与 (3.13) 的过程继续下去，我们得到成对的收敛级数与发散级数，其项的差别比 (3.12) 与 (3.13) 的还要小。于是人们可能猜：存在某种极限情形，一条"边界"，一边全是收敛级数，另一边全是发散级数——至少就单调系数的级数而言。这条"边界"的想法当然相当模糊。我们要指出的是：无论把这个想法精确化到何种程度，猜想都是错的。习题 3.11(b) 与 3.12(b) 可以作例证。

我们不打算深入收敛理论的这一方面，请读者参阅 Knopp《Theory and Application of Infinite Series》第九章，特别是第 41 节。
:::
:::


## 5. 数 e 与两种检验：3.30–3.37 / The number e, root and ratio tests

::: {.callout .definition head="3.30 定义（数 e / the number e）"}
::: {.bi}
**3.30 Definition.** $e = \sum_{n=0}^{\infty} \frac{1}{n!}$.

Here, $n! = 1 \cdot 2 \cdot 3 \cdots n$ if $n \geq 1$, and $0! = 1$. Since

$$\begin{aligned} s_{n} &= 1 + 1 + \frac{1}{1\cdot 2} + \frac{1}{1\cdot 2\cdot 3} + \cdots + \frac{1}{1\cdot 2 \cdots n} \\ &< 1 + 1 + \frac{1}{2} + \frac{1}{2^{2}} + \cdots + \frac{1}{2^{n-1}} < 3, \end{aligned}$$

the series converges and the definition makes sense. In fact, the series converges very rapidly and allows us to compute $e$ with great accuracy.
=== 
**3.30 定义.** $e = \sum_{n=0}^{\infty} \frac{1}{n!}$。

这里，若 $n \geq 1$ 则 $n! = 1 \cdot 2 \cdot 3 \cdots n$，而 $0! = 1$。由于

$$\begin{aligned} s_{n} &= 1 + 1 + \frac{1}{1\cdot 2} + \frac{1}{1\cdot 2\cdot 3} + \cdots + \frac{1}{1\cdot 2 \cdots n} \\ &< 1 + 1 + \frac{1}{2} + \frac{1}{2^{2}} + \cdots + \frac{1}{2^{n-1}} < 3, \end{aligned}$$

所以该级数收敛，这个定义有意义。事实上，此级数收敛极快，使我们能极精确地算出 $e$。
:::
:::

::: {.callout .theorem head="3.31 定理（e 是 1+1/n 的 n 次幂的极限 / e as a limit）"}
::: {.bi}
It is of interest to note that $e$ can also be defined by means of another limit process; the proof provides a good illustration of operations with limits:

**3.31 Theorem.** $\lim_{n\to\infty} \left(1 + \frac{1}{n}\right)^{n} = e$.

*Proof.* Let

$$s_{n} = \sum_{k=0}^{n} \frac{1}{k!}, \qquad t_{n} = \left(1 + \frac{1}{n}\right)^{n}.$$

By the binomial theorem,

$$\begin{aligned} t_{n} &= 1 + 1 + \frac{1}{2!}\left(1 - \frac{1}{n}\right) + \frac{1}{3!}\left(1 - \frac{1}{n}\right)\left(1 - \frac{2}{n}\right) + \cdots \\ &\quad + \frac{1}{n!}\left(1 - \frac{1}{n}\right)\left(1 - \frac{2}{n}\right)\cdots\left(1 - \frac{n-1}{n}\right). \end{aligned}$$

Hence $t_{n} \leq s_{n}$, so that

$$(3.14)\qquad \limsup_{n\to\infty} t_{n} \leq e,$$

by Theorem 3.19. Next, if $n \geq m$,

$$t_{n} \geq 1 + 1 + \frac{1}{2!}\left(1 - \frac{1}{n}\right) + \cdots + \frac{1}{m!}\left(1 - \frac{1}{n}\right)\cdots\left(1 - \frac{m-1}{n}\right).$$

Let $n \to \infty$, keeping $m$ fixed. We get

$$\liminf_{n\to\infty} t_{n} \geq 1 + 1 + \frac{1}{2!} + \cdots + \frac{1}{m!},$$

so that

$$s_{m} \leq \liminf_{n\to\infty} t_{n}.$$

Letting $m \to \infty$, we finally get

$$(3.15)\qquad e \leq \liminf_{n\to\infty} t_{n}.$$

The theorem follows from (3.14) and (3.15).

The rapidity with which the series $\sum 1/n!$ converges can be estimated as follows: If $s_{n}$ has the same meaning as above, we have

$$\begin{aligned} e - s_{n} &= \frac{1}{(n+1)!} + \frac{1}{(n+2)!} + \frac{1}{(n+3)!} + \cdots \\ &< \frac{1}{(n+1)!}\left\{1 + \frac{1}{n+1} + \frac{1}{(n+1)^{2}} + \cdots\right\} = \frac{1}{n!\,n} \end{aligned}$$

so that

$$(3.16)\qquad 0 < e - s_{n} < \frac{1}{n!\,n}.$$

Thus $s_{10}$, for instance, approximates $e$ with an error less than $10^{-7}$. The inequality (3.16) is of theoretical interest as well since it enables us to prove the irrationality of $e$ very easily.
=== 
值得一提的是，$e$ 也可以用另一种极限过程来定义；其证明很好地演示了极限的运算：

**3.31 定理.** $\lim_{n\to\infty} \left(1 + \frac{1}{n}\right)^{n} = e$。

*证明.* 设

$$s_{n} = \sum_{k=0}^{n} \frac{1}{k!}, \qquad t_{n} = \left(1 + \frac{1}{n}\right)^{n}.$$

由二项式定理，

$$\begin{aligned} t_{n} &= 1 + 1 + \frac{1}{2!}\left(1 - \frac{1}{n}\right) + \frac{1}{3!}\left(1 - \frac{1}{n}\right)\left(1 - \frac{2}{n}\right) + \cdots \\ &\quad + \frac{1}{n!}\left(1 - \frac{1}{n}\right)\left(1 - \frac{2}{n}\right)\cdots\left(1 - \frac{n-1}{n}\right). \end{aligned}$$

于是 $t_{n} \leq s_{n}$，从而由定理 3.19 得

$$(3.14)\qquad \limsup_{n\to\infty} t_{n} \leq e.$$

其次，若 $n \geq m$，则

$$t_{n} \geq 1 + 1 + \frac{1}{2!}\left(1 - \frac{1}{n}\right) + \cdots + \frac{1}{m!}\left(1 - \frac{1}{n}\right)\cdots\left(1 - \frac{m-1}{n}\right).$$

令 $n \to \infty$，保持 $m$ 固定，得到

$$\liminf_{n\to\infty} t_{n} \geq 1 + 1 + \frac{1}{2!} + \cdots + \frac{1}{m!},$$

于是

$$s_{m} \leq \liminf_{n\to\infty} t_{n}.$$

再令 $m \to \infty$，最终得到

$$(3.15)\qquad e \leq \liminf_{n\to\infty} t_{n}.$$

定理由 (3.14) 与 (3.15) 推出。

级数 $\sum 1/n!$ 收敛的快慢可估计如下：若 $s_{n}$ 的意义同上，则

$$\begin{aligned} e - s_{n} &= \frac{1}{(n+1)!} + \frac{1}{(n+2)!} + \frac{1}{(n+3)!} + \cdots \\ &< \frac{1}{(n+1)!}\left\{1 + \frac{1}{n+1} + \frac{1}{(n+1)^{2}} + \cdots\right\} = \frac{1}{n!\,n} \end{aligned}$$

从而

$$(3.16)\qquad 0 < e - s_{n} < \frac{1}{n!\,n}.$$

于是，例如 $s_{10}$ 逼近 $e$ 的误差小于 $10^{-7}$。不等式 (3.16) 在理论上也有意义，因为它使我们能极容易地证明 $e$ 的无理性。
:::
:::

::: {.callout .theorem head="3.32 定理（e 是无理数 / e is irrational）"}
::: {.bi}
**3.32 Theorem.** $e$ is irrational.

*Proof.* Suppose $e$ is rational. Then $e = p/q$, where $p$ and $q$ are positive integers. By (3.16),

$$(3.17)\qquad 0 < q!(e - s_{q}) < \frac{1}{q}.$$

By our assumption, $q!e$ is an integer. Since

$$q!s_{q} = q!\left(1 + 1 + \frac{1}{2!} + \cdots + \frac{1}{q!}\right)$$

is an integer, we see that $q!(e - s_{q})$ is an integer.

Since $q \geq 1$, (3.17) implies the existence of an integer between 0 and 1. We have thus reached a contradiction.

Actually, $e$ is not even an algebraic number. For a simple proof of this, see page 25 of Niven's book [Niv65], or page 176 of Herstein's [Her64] cited in the Bibliography.
=== 
**3.32 定理.** $e$ 是无理数。

*证明.* 假设 $e$ 是有理数。则 $e = p/q$，其中 $p$ 与 $q$ 是正整数。由 (3.16)，

$$(3.17)\qquad 0 < q!(e - s_{q}) < \frac{1}{q}.$$

按我们的假设，$q!e$ 是整数。由于

$$q!s_{q} = q!\left(1 + 1 + \frac{1}{2!} + \cdots + \frac{1}{q!}\right)$$

是整数，可见 $q!(e - s_{q})$ 是整数。

由于 $q \geq 1$，(3.17) 表明存在一个介于 0 与 1 之间的整数。我们于是得到矛盾。

其实，$e$ 甚至不是代数数。关于这一点的简单证明，见 Niven 的书 [Niv65] 第 25 页，或参考文献中引用的 Herstein 的书 [Her64] 第 176 页。
:::
:::

::: {.callout .theorem head="3.33 定理（根值检验 / root test）"}
::: {.bi}
**3.33 Theorem.** Given $\sum a_{n}$, put $\alpha = \limsup_{n\to\infty} \sqrt[n]{|a_{n}|}$.

(a) If $\alpha < 1$, $\sum a_{n}$ converges;

(b) If $\alpha > 1$, $\sum a_{n}$ diverges;

(c) If $\alpha = 1$, the test gives no information.

*Proof.* If $\alpha < 1$, we can choose $\beta$ so that $\alpha < \beta < 1$, and an integer $N$ such that

$$\sqrt[n]{|a_{n}|} < \beta$$

for $n \geq N$ [by Theorem 3.17(b)]. That is, $n \geq N$ implies

$$|a_{n}| < \beta^{n}.$$

Since $0 < \beta < 1$, $\sum \beta^{n}$ converges. Convergence of $\sum a_{n}$ follows now from the comparison test.

If $\alpha > 1$, then, again by Theorem 3.17, there is a sequence $(n_{k})$ such that

$$\sqrt[n_{k}]{|a_{n_{k}}|} \to \alpha.$$

Hence $|a_{n}| > 1$ for infinitely many values of $n$, so that the condition $a_{n} \to 0$, necessary for convergence of $\sum a_{n}$, does not hold (Theorem 3.23).

To prove (c), we consider the series

$$\sum \frac{1}{n}, \qquad \sum \frac{1}{n^{2}}.$$

For each of these series, $\alpha = 1$, but the first diverges and the second converges.
=== 
**3.33 定理.** 给定 $\sum a_{n}$，令 $\alpha = \limsup_{n\to\infty} \sqrt[n]{|a_{n}|}$。

（a）若 $\alpha < 1$，$\sum a_{n}$ 收敛；

（b）若 $\alpha > 1$，$\sum a_{n}$ 发散；

（c）若 $\alpha = 1$，此检验不给出任何信息。

*证明.* 若 $\alpha < 1$，可取 $\beta$ 使 $\alpha < \beta < 1$，并取整数 $N$ 使

$$\sqrt[n]{|a_{n}|} < \beta$$

对 $n \geq N$ 成立（由定理 3.17(b)）。也就是说，$n \geq N$ 蕴含

$$|a_{n}| < \beta^{n}.$$

由于 $0 < \beta < 1$，$\sum \beta^{n}$ 收敛。于是由比较检验即得 $\sum a_{n}$ 收敛。

若 $\alpha > 1$，则再次由定理 3.17，存在序列 $(n_{k})$ 使

$$\sqrt[n_{k}]{|a_{n_{k}}|} \to \alpha.$$

于是对无穷多个 $n$ 有 $|a_{n}| > 1$，所以 $\sum a_{n}$ 收敛所必需的条件 $a_{n} \to 0$ 不成立（定理 3.23）。

为证明（c），考察级数

$$\sum \frac{1}{n}, \qquad \sum \frac{1}{n^{2}}.$$

对这两个级数都有 $\alpha = 1$，但前者发散，后者收敛。
:::
:::

::: {.callout .theorem head="3.34 定理（比值检验 / ratio test）"}
::: {.bi}
**3.34 Theorem.** The series $\sum a_{n}$

(a) converges if $\limsup_{n\to\infty} \left|\frac{a_{n+1}}{a_{n}}\right| < 1$,

(b) diverges if $\left|\frac{a_{n+1}}{a_{n}}\right| \geq 1$ for all $n \geq n_{0}$, where $n_{0}$ is some fixed integer.

*Proof.* If condition (a) holds, we can find $\beta < 1$, and an integer $N$ such that

$$\left|\frac{a_{n+1}}{a_{n}}\right| < \beta$$

for $n \geq N$. In particular,

$$|a_{N+1}| < \beta |a_{N}|, \quad |a_{N+2}| < \beta |a_{N+1}| < \beta^{2} |a_{N}|, \quad \ldots, \quad |a_{N+p}| < \beta^{p} |a_{N}|.$$

That is,

$$|a_{n}| < |a_{N}| \beta^{-N} \cdot \beta^{n}$$

for $n \geq N$, and (a) follows from the comparison test, since $\sum \beta^{n}$ converges.

If $|a_{n+1}| \geq |a_{n}|$ for $n \geq n_{0}$, it is easily seen that the condition $a_{n} \to 0$ does not hold, and (b) follows.

*Note:* the knowledge that $\lim a_{n+1}/a_{n} = 1$ implies nothing about the convergence of $\sum a_{n}$. The series $\sum 1/n$ and $\sum 1/n^{2}$ demonstrate this.
=== 
**3.34 定理.** 级数 $\sum a_{n}$

（a）若 $\limsup_{n\to\infty} \left|\frac{a_{n+1}}{a_{n}}\right| < 1$，则收敛；

（b）若存在某个固定整数 $n_{0}$，使对一切 $n \geq n_{0}$ 都有 $\left|\frac{a_{n+1}}{a_{n}}\right| \geq 1$，则发散。

*证明.* 若条件（a）成立，可取 $\beta < 1$ 及整数 $N$，使

$$\left|\frac{a_{n+1}}{a_{n}}\right| < \beta$$

对 $n \geq N$ 成立。特别地，

$$|a_{N+1}| < \beta |a_{N}|, \quad |a_{N+2}| < \beta |a_{N+1}| < \beta^{2} |a_{N}|, \quad \ldots, \quad |a_{N+p}| < \beta^{p} |a_{N}|.$$

也就是说，

$$|a_{n}| < |a_{N}| \beta^{-N} \cdot \beta^{n}$$

对 $n \geq N$ 成立，而（a）由比较检验推出，因为 $\sum \beta^{n}$ 收敛。

若对 $n \geq n_{0}$ 有 $|a_{n+1}| \geq |a_{n}|$，则易见条件 $a_{n} \to 0$ 不成立，于是（b）得证。

*注.* 知道 $\lim a_{n+1}/a_{n} = 1$ 并不能说明 $\sum a_{n}$ 的收敛性。级数 $\sum 1/n$ 与 $\sum 1/n^{2}$ 就说明了这一点。
:::
:::

::: {.callout .example head="3.35 例（根值检验强于比值检验 / the root test is the wider one）"}
::: {.bi}
**3.35 Examples.**

(a) Consider the series

$$\frac{1}{2} + \frac{1}{3} + \frac{1}{2^{2}} + \frac{1}{3^{2}} + \frac{1}{2^{3}} + \frac{1}{3^{3}} + \frac{1}{2^{4}} + \frac{1}{3^{4}} + \cdots,$$

for which

$$\liminf_{n\to\infty} \frac{a_{n+1}}{a_{n}} = \lim_{n\to\infty} \left(\frac{2}{3}\right)^{n} = 0,$$

$$\liminf_{n\to\infty} \sqrt[n]{a_{n}} = \lim_{n\to\infty} \sqrt[2n]{\frac{1}{3^{n}}} = \frac{1}{\sqrt{3}},$$

$$\limsup_{n\to\infty} \sqrt[n]{a_{n}} = \lim_{n\to\infty} \sqrt[2n]{\frac{1}{2^{n}}} = \frac{1}{\sqrt{2}},$$

$$\limsup_{n\to\infty} \frac{a_{n+1}}{a_{n}} = \lim_{n\to\infty} \frac{1}{2}\left(\frac{3}{2}\right)^{n} = +\infty.$$

The root test indicates convergence; the ratio test does not apply.

(b) The same is true for the series

$$\frac{1}{2} + 1 + \frac{1}{8} + \frac{1}{4} + \frac{1}{32} + \frac{1}{16} + \frac{1}{128} + \frac{1}{64} + \cdots,$$

where

$$\liminf_{n\to\infty} \frac{a_{n+1}}{a_{n}} = \frac{1}{8},$$

$$\limsup_{n\to\infty} \frac{a_{n+1}}{a_{n}} = 2,$$

but

$$\lim_{n\to\infty} \sqrt[n]{a_{n}} = \frac{1}{2}.$$
=== 
**3.35 例.**

（a）考察级数

$$\frac{1}{2} + \frac{1}{3} + \frac{1}{2^{2}} + \frac{1}{3^{2}} + \frac{1}{2^{3}} + \frac{1}{3^{3}} + \frac{1}{2^{4}} + \frac{1}{3^{4}} + \cdots,$$

对它，

$$\liminf_{n\to\infty} \frac{a_{n+1}}{a_{n}} = \lim_{n\to\infty} \left(\frac{2}{3}\right)^{n} = 0,$$

$$\liminf_{n\to\infty} \sqrt[n]{a_{n}} = \lim_{n\to\infty} \sqrt[2n]{\frac{1}{3^{n}}} = \frac{1}{\sqrt{3}},$$

$$\limsup_{n\to\infty} \sqrt[n]{a_{n}} = \lim_{n\to\infty} \sqrt[2n]{\frac{1}{2^{n}}} = \frac{1}{\sqrt{2}},$$

$$\limsup_{n\to\infty} \frac{a_{n+1}}{a_{n}} = \lim_{n\to\infty} \frac{1}{2}\left(\frac{3}{2}\right)^{n} = +\infty.$$

根值检验表明收敛；比值检验不适用。

（b）对级数

$$\frac{1}{2} + 1 + \frac{1}{8} + \frac{1}{4} + \frac{1}{32} + \frac{1}{16} + \frac{1}{128} + \frac{1}{64} + \cdots$$

也同样如此，其中

$$\liminf_{n\to\infty} \frac{a_{n+1}}{a_{n}} = \frac{1}{8},$$

$$\limsup_{n\to\infty} \frac{a_{n+1}}{a_{n}} = 2,$$

但

$$\lim_{n\to\infty} \sqrt[n]{a_{n}} = \frac{1}{2}.$$
:::
:::

::: {.callout .remark head="3.36 注（两个检验的分工 / scope of the two tests）"}
::: {.bi}
**3.36 Remarks.** The ratio test is frequently easier to apply than the root test since it is usually easier to compute ratios than $n$th roots. However, the root test has wider scope. More precisely: Whenever the ratio test shows convergence, the root test does too; whenever the root test is inconclusive, the ratio test is too. This is a consequence of Theorem 3.37 and is illustrated by the above examples.

Neither of the two tests is subtle with regard to divergence. Both deduce divergence from the fact that $a_{n}$ does not tend to zero as $n \to \infty$.
=== 
**3.36 注.** 比值检验往往比根值检验更便于使用，因为算比值通常比算 $n$ 次根容易。然而根值检验的适用范围更宽。更确切地说：凡比值检验能判明收敛的，根值检验也能；凡根值检验不能判定的，比值检验也不能。这是定理 3.37 的推论，上面的例子已作了说明。

这两个检验在发散方面都不精细。它们都从 $a_{n}$ 当 $n \to \infty$ 时不趋于零这一事实推出发散。
:::
:::

::: {.callout .theorem head="3.37 定理（根值与比值的上下极限比较 / comparing limsup and liminf）"}
::: {.bi}
**3.37 Theorem.** For any sequence $(c_{n})$ of positive numbers,

$$\liminf_{n\to\infty} \frac{c_{n+1}}{c_{n}} \leq \liminf_{n\to\infty} \sqrt[n]{c_{n}},$$

$$\limsup_{n\to\infty} \sqrt[n]{c_{n}} \leq \limsup_{n\to\infty} \frac{c_{n+1}}{c_{n}}.$$

*Proof.* We shall prove the second inequality; the proof of the first is quite similar. Put

$$\alpha = \limsup_{n\to\infty} \frac{c_{n+1}}{c_{n}}.$$

If $\alpha = +\infty$, there is nothing to prove. If $\alpha$ is finite, choose $\beta > \alpha$. There is an integer $N$ such that

$$\frac{c_{n+1}}{c_{n}} \leq \beta$$

for $n \geq N$. In particular, for any $p > 0$,

$$c_{N+k+1} \leq \beta c_{N+k} \qquad (k = 0, 1, \dots, p-1).$$

Multiplying these inequalities, we obtain

$$c_{N+p} \leq \beta^{p} c_{N},$$

or

$$c_{n} \leq c_{N} \beta^{-N} \cdot \beta^{n} \qquad (n \geq N).$$

Hence

$$\sqrt[n]{c_{n}} \leq \sqrt[n]{c_{N} \beta^{-N}} \cdot \beta,$$

so that

$$(3.18)\qquad \limsup_{n\to\infty} \sqrt[n]{c_{n}} \leq \beta,$$

by Theorem 3.20(b). Since (3.18) is true for every $\beta > \alpha$, we have

$$\limsup_{n\to\infty} \sqrt[n]{c_{n}} \leq \alpha.$$
=== 
**3.37 定理.** 对任何正数序列 $(c_{n})$，

$$\liminf_{n\to\infty} \frac{c_{n+1}}{c_{n}} \leq \liminf_{n\to\infty} \sqrt[n]{c_{n}},$$

$$\limsup_{n\to\infty} \sqrt[n]{c_{n}} \leq \limsup_{n\to\infty} \frac{c_{n+1}}{c_{n}}.$$

*证明.* 我们证明第二个不等式；第一个的证明十分相似。令

$$\alpha = \limsup_{n\to\infty} \frac{c_{n+1}}{c_{n}}.$$

若 $\alpha = +\infty$，则无需证明。若 $\alpha$ 有限，取 $\beta > \alpha$。存在整数 $N$ 使

$$\frac{c_{n+1}}{c_{n}} \leq \beta$$

对 $n \geq N$ 成立。特别地，对任何 $p > 0$，

$$c_{N+k+1} \leq \beta c_{N+k} \qquad (k = 0, 1, \dots, p-1).$$

把这些不等式相乘，得到

$$c_{N+p} \leq \beta^{p} c_{N},$$

或

$$c_{n} \leq c_{N} \beta^{-N} \cdot \beta^{n} \qquad (n \geq N).$$

于是

$$\sqrt[n]{c_{n}} \leq \sqrt[n]{c_{N} \beta^{-N}} \cdot \beta,$$

从而由定理 3.20(b) 得

$$(3.18)\qquad \limsup_{n\to\infty} \sqrt[n]{c_{n}} \leq \beta.$$

由于 (3.18) 对每个 $\beta > \alpha$ 都成立，我们有

$$\limsup_{n\to\infty} \sqrt[n]{c_{n}} \leq \alpha.$$
:::
:::


## 6. 幂级数与分部求和：3.38–3.44 / Power series and summation by parts

::: {.callout .definition head="3.38 定义（幂级数 / power series）"}
::: {.bi}
**3.38 Definition.** Given a sequence $(c_{n})$ of complex numbers, the series

$$(3.19)\qquad \sum_{n=0}^{\infty} c_{n}z^{n}$$

is called a *power series*. The numbers $c_{n}$ are called the *coefficients* of the series; $z$ is a complex number.

In general, the series will converge or diverge depending on the choice of $z$. More specifically, with every power series there is associated a circle, the *circle of convergence*, such that (3.19) converges if $z$ is in the interior of the circle and diverges if $z$ is in the exterior of the circle (to cover all cases, we have to consider the plane as the interior of a circle with infinite radius, and a point as a circle with radius zero). The behavior on the circle of convergence is much more varied and cannot be described so simply.
=== 
**3.38 定义.** 给定复数序列 $(c_{n})$，级数

$$(3.19)\qquad \sum_{n=0}^{\infty} c_{n}z^{n}$$

称为**幂级数**。数 $c_{n}$ 称为该级数的**系数**；$z$ 是复数。

一般说来，级数收敛还是发散取决于 $z$ 的选取。更具体地说，每个幂级数都伴随一个圆，即**收敛圆**，使得 (3.19) 在 $z$ 位于圆内时收敛，在 $z$ 位于圆外时发散（为了涵盖所有情形，我们必须把平面看作半径无穷大的圆的内部，而把一点看作半径为零的圆）。在收敛圆上的行为要复杂得多，无法这样简单地描述。
:::
:::

::: {.callout .theorem head="3.39 定理（幂级数的收敛半径 / radius of convergence）"}
::: {.bi}
**3.39 Theorem.** Given the power series $\sum c_{n}z^{n}$, put

$$\alpha = \limsup_{n\to\infty} \sqrt[n]{|c_{n}|}, \qquad R = \frac{1}{\alpha}.$$

(If $\alpha = 0$, $R = +\infty$; if $\alpha = +\infty$, $R = 0$.) Then $\sum c_{n}z^{n}$ converges if $|z| < R$ and diverges if $|z| > R$.

*Proof.* Put $a_{n} = c_{n}z^{n}$ and apply the root test:

$$\limsup_{n\to\infty} \sqrt[n]{|a_{n}|} = |z| \limsup_{n\to\infty} \sqrt[n]{|c_{n}|} = \frac{|z|}{R}.$$

*Note:* $R$ is called the radius of convergence of $\sum c_{n}z^{n}$.
=== 
**3.39 定理.** 给定幂级数 $\sum c_{n}z^{n}$，令

$$\alpha = \limsup_{n\to\infty} \sqrt[n]{|c_{n}|}, \qquad R = \frac{1}{\alpha}.$$

（若 $\alpha = 0$，则 $R = +\infty$；若 $\alpha = +\infty$，则 $R = 0$。）则当 $|z| < R$ 时 $\sum c_{n}z^{n}$ 收敛，当 $|z| > R$ 时发散。

*证明.* 令 $a_{n} = c_{n}z^{n}$，应用根值检验：

$$\limsup_{n\to\infty} \sqrt[n]{|a_{n}|} = |z| \limsup_{n\to\infty} \sqrt[n]{|c_{n}|} = \frac{|z|}{R}.$$

*注.* $R$ 称为 $\sum c_{n}z^{n}$ 的收敛半径。
:::
:::


::: {.callout .remark head="阐释：收敛半径与三种行为 / Radius of convergence, and the three behaviours"}
::: {.bi}
**The formula.** 3.39 sets $\alpha=\limsup|c_{n}|^{1/n}$ and $R=1/\alpha$ (with the conventions $1/0=\infty$, $1/\infty=0$): the series converges absolutely for $|z|<R$ and diverges for $|z|>R$. This is Cauchy–Hadamard, and it is a direct corollary of the root test applied to $|c_{n}z^{n}|$.

**Inside, outside, and on the circle.** Inside: absolute convergence, hence unconditional summation. Outside: the terms do not even tend to zero. On $|z|=R$ nothing is decided by the formula, and 3.44 shows how delicate that boundary is — with $R=1$ and coefficients decreasing to $0$, the series converges at every point of the circle except possibly $z=1$.

**Why $\limsup$ and not $\lim$.** Because $|c_{n}|^{1/n}$ need not converge; the radius is still defined. This is the first place in the book where $\limsup$ is not a convenience but a necessity.
=== 
**公式.** 3.39 取 $\alpha=\limsup|c_{n}|^{1/n}$、$R=1/\alpha$（约定 $1/0=\infty$、$1/\infty=0$）：级数在 $|z|<R$ 内绝对收敛、在 $|z|>R$ 外发散。这就是 Cauchy–Hadamard 公式，是根值检验作用于 $|c_{n}z^{n}|$ 的直接推论。

**圆内、圆外、圆上.** 圆内：绝对收敛，因而求和与次序无关。圆外：通项甚至不趋于零。在 $|z|=R$ 上公式什么也没说，而 3.44 说明这条边界有多微妙——当 $R=1$ 且系数单调降到 $0$ 时，级数在圆周上除 $z=1$ 外处处收敛。

**为什么用 $\limsup$ 而不是 $\lim$.** 因为 $|c_{n}|^{1/n}$ 未必收敛；半径照样有定义。这是全书第一次 $\limsup$ 不是图方便，而是非它不可。
:::
:::

::: {.callout .example head="3.40 例（几个幂级数的收敛半径 / radii of convergence）"}
::: {.bi}
**3.40 Examples.**

(a) The series $\sum n^{n}z^{n}$ has $R = 0$.

(b) The series $\sum z^{n}/n!$ has $R = +\infty$. (In this case the ratio test is easier to apply than the root test.)

(c) The series $\sum z^{n}$ has $R = 1$. If $|z| = 1$, the series diverges, since $(z^{n})$ does not tend to 0 as $n \to \infty$.

(d) The series $\sum z^{n}/n$ has $R = 1$. It diverges if $z = 1$. It converges for all other $z$ with $|z| = 1$. (The last assertion will be proved in Theorem 3.44.)

(e) The series $\sum z^{n}/n^{2}$ has $R = 1$. It converges for all $z$ with $|z| = 1$, by the comparison test, since $|z^{n}/n^{2}| = 1/n^{2}$.
=== 
**3.40 例.**

（a）级数 $\sum n^{n}z^{n}$ 的 $R = 0$。

（b）级数 $\sum z^{n}/n!$ 的 $R = +\infty$。（此时比值检验比根值检验更易应用。）

（c）级数 $\sum z^{n}$ 的 $R = 1$。若 $|z| = 1$，则级数发散，因为 $(z^{n})$ 当 $n \to \infty$ 时不趋于 0。

（d）级数 $\sum z^{n}/n$ 的 $R = 1$。它在 $z = 1$ 时发散。它对 $|z| = 1$ 的其他一切 $z$ 都收敛。（最后一个断言将在定理 3.44 中证明。）

（e）级数 $\sum z^{n}/n^{2}$ 的 $R = 1$。由比较检验，它对一切满足 $|z| = 1$ 的 $z$ 都收敛，因为 $|z^{n}/n^{2}| = 1/n^{2}$。
:::
:::

::: {.callout .theorem head="3.41 定理（分部求和 / summation by parts）"}
::: {.bi}
**3.41 Theorem.** Given two sequences $(a_{n})$ and $(b_{n})$, put

$$A_{n} = \sum_{k=0}^{n} a_{k}$$

if $n \geq 0$; put $A_{-1} = 0$. Then, if $0 \leq p \leq q$, we have

$$(3.20)\qquad \sum_{n=p}^{q} a_{n}b_{n} = \sum_{n=p}^{q-1} A_{n}(b_{n} - b_{n+1}) + A_{q}b_{q} - A_{p-1}b_{p}.$$

*Proof.*

$$\sum_{n=p}^{q} a_{n}b_{n} = \sum_{n=p}^{q} (A_{n} - A_{n-1})b_{n} = \sum_{n=p}^{q} A_{n}b_{n} - \sum_{n=p-1}^{q-1} A_{n}b_{n+1},$$

and the last expression on the right is clearly equal to the right side of (3.20).

Formula (3.20), the so-called “partial summation formula,” is useful in the investigation of series of the form $\sum a_{n}b_{n}$, particularly when $b_{n}$ is monotonic. We shall now give applications.
=== 
**3.41 定理.** 给定两个序列 $(a_{n})$ 与 $(b_{n})$，令

$$A_{n} = \sum_{k=0}^{n} a_{k}$$

（$n \geq 0$）；令 $A_{-1} = 0$。则当 $0 \leq p \leq q$ 时，有

$$(3.20)\qquad \sum_{n=p}^{q} a_{n}b_{n} = \sum_{n=p}^{q-1} A_{n}(b_{n} - b_{n+1}) + A_{q}b_{q} - A_{p-1}b_{p}.$$

*证明.*

$$\sum_{n=p}^{q} a_{n}b_{n} = \sum_{n=p}^{q} (A_{n} - A_{n-1})b_{n} = \sum_{n=p}^{q} A_{n}b_{n} - \sum_{n=p-1}^{q-1} A_{n}b_{n+1},$$

而右端最后一个表达式显然等于 (3.20) 的右端。

公式 (3.20)，即所谓的“分部求和公式”，在研究形如 $\sum a_{n}b_{n}$ 的级数时很有用，特别是当 $b_{n}$ 单调时。下面我们给出一些应用。
:::
:::

::: {.callout .theorem head="3.42 定理（Dirichlet 检验 / Dirichlet test）"}
::: {.bi}
**3.42 Theorem.** Suppose

(a) the partial sums $A_{n}$ of $\sum a_{n}$ form a bounded sequence;

(b) $b_{0} \geq b_{1} \geq b_{2} \geq \cdots$;

(c) $\lim_{n\to\infty} b_{n} = 0$.

Then $\sum a_{n}b_{n}$ converges.

*Proof.* Choose $M$ such that $|A_{n}| \leq M$ for all $n$. Given $\varepsilon > 0$, there is an integer $N$ such that $b_{N} \leq \varepsilon/(2M)$. For $N \leq p \leq q$, we have

$$\begin{aligned} \left|\sum_{n=p}^{q} a_{n}b_{n}\right| &= \left|\sum_{n=p}^{q-1} A_{n}(b_{n} - b_{n+1}) + A_{q}b_{q} - A_{p-1}b_{p}\right| \\ &\leq M\left|\sum_{n=p}^{q-1} (b_{n} - b_{n+1} + b_{q} + b_{p})\right| \\ &= 2Mb_{p} \leq 2Mb_{N} \leq \varepsilon. \end{aligned}$$

Convergence now follows from the Cauchy criterion. We now that the first inequality in the above chain depends of course on the fact that $b_{n} - b_{n+1} \geq 0$.
=== 
**3.42 定理.** 设

（a）$\sum a_{n}$ 的部分和 $A_{n}$ 组成有界序列；

（b）$b_{0} \geq b_{1} \geq b_{2} \geq \cdots$；

（c）$\lim_{n\to\infty} b_{n} = 0$。

则 $\sum a_{n}b_{n}$ 收敛。

*证明.* 取 $M$ 使对一切 $n$ 都有 $|A_{n}| \leq M$。给定 $\varepsilon > 0$，存在整数 $N$ 使 $b_{N} \leq \varepsilon/(2M)$。当 $N \leq p \leq q$ 时，有

$$\begin{aligned} \left|\sum_{n=p}^{q} a_{n}b_{n}\right| &= \left|\sum_{n=p}^{q-1} A_{n}(b_{n} - b_{n+1}) + A_{q}b_{q} - A_{p-1}b_{p}\right| \\ &\leq M\left|\sum_{n=p}^{q-1} (b_{n} - b_{n+1} + b_{q} + b_{p})\right| \\ &= 2Mb_{p} \leq 2Mb_{N} \leq \varepsilon. \end{aligned}$$

于是由 Cauchy 判据即得收敛。我们现在知道，上面这串式子中的第一个不等号当然依赖于 $b_{n} - b_{n+1} \geq 0$ 这一事实。
:::
:::

::: {.callout .theorem head="3.43 定理（交错级数、Leibnitz / alternating series）"}
::: {.bi}
**3.43 Theorem.** Suppose

(a) $|c_{1}| \geq |c_{2}| \geq |c_{3}| \geq \cdots$;

(b) $c_{2m-1} \geq 0$, $c_{2m} \leq 0$ $(m = 1, 2, 3, \dots)$;

(c) $\lim_{n\to\infty} c_{n} = 0$.

Then $\sum c_{n}$ converges.

Series for which (b) holds are called “alternating series”; the theorem was known to Leibnitz.

*Proof.* Apply Theorem 3.42 with $a_{n} = (-1)^{n+1}$, $b_{n} = |c_{n}|$.
=== 
**3.43 定理.** 设

（a）$|c_{1}| \geq |c_{2}| \geq |c_{3}| \geq \cdots$；

（b）$c_{2m-1} \geq 0$，$c_{2m} \leq 0$（$m = 1, 2, 3, \dots$）；

（c）$\lim_{n\to\infty} c_{n} = 0$。

则 $\sum c_{n}$ 收敛。

满足（b）的级数称为“交错级数”；这个定理 Leibniz 已经知道。

*证明.* 在定理 3.42 中取 $a_{n} = (-1)^{n+1}$，$b_{n} = |c_{n}|$。
:::
:::

::: {.callout .theorem head="3.44 定理（收敛圆上的收敛性 / convergence on the circle of convergence）"}
::: {.bi}
**3.44 Theorem.** Suppose the radius of convergence of $\sum c_{n}z^{n}$ is 1, and suppose $c_{0} \geq c_{1} \geq c_{2} \geq \cdots$, $\lim_{n\to\infty} c_{n} = 0$. Then $\sum c_{n}z^{n}$ converges at every point on the circle $|z| = 1$, except possibly at $z = 1$.

*Proof.* Put $a_{n} = z^{n}$, $b_{n} = c_{n}$. The hypotheses of Theorem 3.42 are then satisfied, since

$$|A_{n}| = \left|\sum_{m=0}^{n} z^{m}\right| = \left|\frac{1 - z^{n+1}}{1 - z}\right| \leq \frac{2}{|1 - z|},$$

if $|z| = 1$ and $z \neq 1$.
=== 
**3.44 定理.** 设 $\sum c_{n}z^{n}$ 的收敛半径为 1，且 $c_{0} \geq c_{1} \geq c_{2} \geq \cdots$，$\lim_{n\to\infty} c_{n} = 0$。则 $\sum c_{n}z^{n}$ 在圆 $|z| = 1$ 上的每一点都收敛，可能除 $z = 1$ 之外。

*证明.* 令 $a_{n} = z^{n}$，$b_{n} = c_{n}$。定理 3.42 的假设此时满足，因为

$$|A_{n}| = \left|\sum_{m=0}^{n} z^{m}\right| = \left|\frac{1 - z^{n+1}}{1 - z}\right| \leq \frac{2}{|1 - z|},$$

只要 $|z| = 1$ 且 $z \neq 1$。
:::
:::

::: {.callout .definition head="绝对收敛（本节无编号 / absolute convergence）"}
::: {.bi}
The series $\sum a_{n}$ is said to converge absolutely if the series $\sum|a_{n}|$ converges.
=== 
若级数 $\sum|a_{n}|$ 收敛，则称级数 $\sum a_{n}$ 绝对收敛。
:::
:::


## 7. 绝对收敛与级数乘法：3.45–3.51 / Absolute convergence and products

::: {.callout .theorem head="3.45 定理（绝对收敛蕴含收敛 / absolute convergence implies convergence）"}
::: {.bi}
**3.45 Theorem.** If $\sum a_{n}$ converges absolutely, then $\sum a_{n}$ converges.

*Proof.* The assertion follows from the inequality

$$\left|\sum_{k=n}^{m}a_{k}\right|\leq\sum_{k=n}^{m}|a_{k}|,$$

plus the Cauchy criterion.
=== 
**3.45 定理.** 若 $\sum a_{n}$ 绝对收敛，则 $\sum a_{n}$ 收敛。

*证明.* 断言由不等式

$$\left|\sum_{k=n}^{m}a_{k}\right|\leq\sum_{k=n}^{m}|a_{k}|$$

连同 Cauchy 判据推出。
:::
:::

::: {.callout .remark head="3.46 注记（条件收敛与绝对收敛 / absolute and conditional convergence）"}
::: {.bi}
**3.46 Remarks.** For series of positive terms, absolute convergence is the same as convergence.

If $\sum a_{n}$ converges, but $\sum|a_{n}|$ diverges, we say that $\sum a_{n}$ converges conditionally [[nonabsolutely]]. For instance, the series

$$\sum_{n=1}^{\infty}\frac{(-1)^{n}}{n}$$

converges conditionally (Theorem 3.43).

The comparison test, as well as the root and ratio tests, is really a test for absolute convergence and therefore cannot give any information about conditionally convergent series. Summation by parts can sometimes be used to handle the latter. In particular, power series converge absolutely in the interior of the circle of convergence.

We shall see that we may operate with absolutely convergent series very much as with finite sums. We may multiply them term by term and we may change the order in which the additions are carried out, without affecting the sum of the series. But for conditionally convergent series, this is no longer true, and more care has to be taken when dealing with them.
=== 
**3.46 注记.** 对正项级数而言，绝对收敛与收敛是一回事。

若 $\sum a_{n}$ 收敛，但 $\sum|a_{n}|$ 发散，则称 $\sum a_{n}$ 条件收敛 [[非绝对收敛]]。例如级数

$$\sum_{n=1}^{\infty}\frac{(-1)^{n}}{n}$$

条件收敛（定理 3.43）。

比较判别法以及根值判别法、比值判别法，实质上都是绝对收敛的判别法，因此对条件收敛级数提供不出任何信息。分部求和有时可用来处理后者。特别地，幂级数在收敛圆内部绝对收敛。

我们将会看到，对绝对收敛级数，可以像对待有限和那样来运算：可以把它们逐项相乘，也可以改变进行相加的次序，而不影响级数的和。但对条件收敛级数，这不再成立，处理它们时必须更加小心。
:::
:::

::: {.callout .theorem head="3.47 定理（级数的加法与数乘 / addition and scalar multiplication of series）"}
::: {.bi}
**3.47 Theorem.** If $\sum a_{n}=A$ and $\sum b_{n}=B$, then $\sum(a_{n}+b_{n})=A+B$ and $\sum(ca_{n})=cA$ for any fixed $c$.

*Proof.* Let

$$A_{n}=\sum_{k=0}^{n}a_{k},\qquad B_{n}=\sum_{k=0}^{n}b_{k}.$$

Then

$$A_{n}+B_{n}=\sum_{k=0}^{n}(a_{k}+b_{k}).$$

Since $\lim_{n\to\infty}A_{n}=A$ and $\lim_{n\to\infty}B_{n}=B$, we see that

$$\lim_{n\to\infty}(A_{n}+B_{n})=A+B.$$

The proof of the second assertion is even simpler.

Thus two convergent series may be added term by term, and the resulting series converges to the sum of the two series. The situation becomes more complicated when we consider multiplication of two series. To begin with, we have to define the product. This can be done in several ways; we shall consider the so-called "Cauchy product."
=== 
**3.47 定理.** 若 $\sum a_{n}=A$ 且 $\sum b_{n}=B$，则 $\sum(a_{n}+b_{n})=A+B$，且对任意固定的 $c$ 有 $\sum(ca_{n})=cA$。

*证明.* 令

$$A_{n}=\sum_{k=0}^{n}a_{k},\qquad B_{n}=\sum_{k=0}^{n}b_{k}.$$

则

$$A_{n}+B_{n}=\sum_{k=0}^{n}(a_{k}+b_{k}).$$

由于 $\lim_{n\to\infty}A_{n}=A$、$\lim_{n\to\infty}B_{n}=B$，可见

$$\lim_{n\to\infty}(A_{n}+B_{n})=A+B.$$

第二个断言的证明更加简单。

于是，两个收敛级数可以逐项相加，所得级数收敛到这两个级数之和。考虑两个级数相乘时，情形就复杂得多。首先必须定义乘积。这可以有几种做法；我们将考虑所谓的"Cauchy 乘积"。
:::
:::

::: {.callout .definition head="3.48 定义（Cauchy 乘积 / Cauchy product）"}
::: {.bi}
**3.48 Definition.** Given $\sum a_{n}$ and $\sum b_{n}$, we put

$$c_{n}=\sum_{k=0}^{n}a_{k}b_{n-k}\qquad (n=0,1,2,\dots)$$

and call $\sum c_{n}$ the product of the two given series.

This definition may be motivated as follows. If we take two power series $\sum a_{n}z^{n}$ and $\sum b_{n}z^{n}$, multiply them term by term, and collect terms containing the same power of $z$, we get

$$\sum_{n=0}^{\infty}a_{n}z^{n}\cdot\sum_{n=0}^{\infty}b_{n}z^{n}=(a_{0}+a_{1}z+a_{2}z^{2}+\cdots)(b_{0}+b_{1}z+b_{2}z^{2}+\cdots)$$

$$=a_{0}b_{0}+(a_{0}b_{1}+a_{1}b_{0})z+(a_{0}b_{2}+a_{1}b_{1}+a_{2}b_{0})z^{2}+\cdots$$

$$=c_{0}+c_{1}z+c_{2}z^{2}+\cdots.$$

Setting $z=1$, we arrive at the above definition.
=== 
**3.48 定义.** 给定 $\sum a_{n}$ 与 $\sum b_{n}$，令

$$c_{n}=\sum_{k=0}^{n}a_{k}b_{n-k}\qquad (n=0,1,2,\dots),$$

并称 $\sum c_{n}$ 为这两个给定级数的乘积。

这个定义的动机如下。若取两个幂级数 $\sum a_{n}z^{n}$ 与 $\sum b_{n}z^{n}$，把它们逐项相乘，并把含 $z$ 的同次幂的项归并起来，就得到

$$\sum_{n=0}^{\infty}a_{n}z^{n}\cdot\sum_{n=0}^{\infty}b_{n}z^{n}=(a_{0}+a_{1}z+a_{2}z^{2}+\cdots)(b_{0}+b_{1}z+b_{2}z^{2}+\cdots)$$

$$=a_{0}b_{0}+(a_{0}b_{1}+a_{1}b_{0})z+(a_{0}b_{2}+a_{1}b_{1}+a_{2}b_{0})z^{2}+\cdots$$

$$=c_{0}+c_{1}z+c_{2}z^{2}+\cdots.$$

令 $z=1$，就得到上述定义。
:::
:::

::: {.callout .example head="3.49 例（两个收敛级数之积可以发散 / the product of two convergent series may diverge）"}
::: {.bi}
**3.49 Example.** If

$$A_{n}=\sum_{k=0}^{n}a_{k},\qquad B_{n}=\sum_{k=0}^{n}b_{k},\qquad C_{n}=\sum_{k=0}^{n}c_{k},$$

and $A_{n}\to A$, $B_{n}\to B$, then it is not at all clear that $(C_{n})$ will converge to $AB$, since we do not have $C_{n}=A_{n}B_{n}$. The dependence of $(C_{n})$ on $(A_{n})$ and $(B_{n})$ is quite a complicated one (see the proof of Theorem 3.50). We shall now show that the product of two convergent series may actually diverge.

The series

$$\sum_{n=0}^{\infty}\frac{(-1)^{n}}{\sqrt{n+1}}=1-\frac{1}{\sqrt{2}}+\frac{1}{\sqrt{3}}-\frac{1}{\sqrt{4}}+\cdots$$

converges (Theorem 3.43). We form the product of this series with itself and obtain

$$\sum_{n=0}^{\infty}c_{n}=1-\left(\frac{1}{\sqrt{2}}+\frac{1}{\sqrt{2}}\right)+\left(\frac{1}{\sqrt{3}}+\frac{1}{\sqrt{2}\sqrt{2}}+\frac{1}{\sqrt{3}}\right)-\left(\frac{1}{\sqrt{4}}+\frac{1}{\sqrt{3}\sqrt{2}}+\frac{1}{\sqrt{2}\sqrt{3}}+\frac{1}{\sqrt{4}}\right)+\cdots,$$

so that

$$c_{n}=(-1)^{n}\sum_{k=0}^{n}\frac{1}{\sqrt{(n-k+1)(k+1)}}.$$

Since

$$(n-k+1)(k+1)=\left(\frac{n}{2}+1\right)^{2}-\left(\frac{n}{2}-k\right)^{2}\leq\left(\frac{n}{2}+1\right)^{2},$$

we have

$$|c_{n}|\geq\sum_{k=0}^{n}\frac{2}{n+2}=\frac{2(n+1)}{n+2},$$

so that the condition $c_{n}\to0$, which is necessary for the convergence of $\sum c_{n}$, is not satisfied.

In view of the next theorem, due to Mertens, we note that we have here considered the product of two conditionally convergent series.
=== 
**3.49 例.** 若

$$A_{n}=\sum_{k=0}^{n}a_{k},\qquad B_{n}=\sum_{k=0}^{n}b_{k},\qquad C_{n}=\sum_{k=0}^{n}c_{k},$$

且 $A_{n}\to A$、$B_{n}\to B$，那么 $(C_{n})$ 是否收敛到 $AB$ 就完全不清楚了，因为我们并没有 $C_{n}=A_{n}B_{n}$。$(C_{n})$ 对 $(A_{n})$ 与 $(B_{n})$ 的依赖关系相当复杂（见定理 3.50 的证明）。下面将说明，两个收敛级数的乘积确实可能发散。

级数

$$\sum_{n=0}^{\infty}\frac{(-1)^{n}}{\sqrt{n+1}}=1-\frac{1}{\sqrt{2}}+\frac{1}{\sqrt{3}}-\frac{1}{\sqrt{4}}+\cdots$$

收敛（定理 3.43）。把这个级数与它自身相乘，得到

$$\sum_{n=0}^{\infty}c_{n}=1-\left(\frac{1}{\sqrt{2}}+\frac{1}{\sqrt{2}}\right)+\left(\frac{1}{\sqrt{3}}+\frac{1}{\sqrt{2}\sqrt{2}}+\frac{1}{\sqrt{3}}\right)-\left(\frac{1}{\sqrt{4}}+\frac{1}{\sqrt{3}\sqrt{2}}+\frac{1}{\sqrt{2}\sqrt{3}}+\frac{1}{\sqrt{4}}\right)+\cdots,$$

从而

$$c_{n}=(-1)^{n}\sum_{k=0}^{n}\frac{1}{\sqrt{(n-k+1)(k+1)}}.$$

由于

$$(n-k+1)(k+1)=\left(\frac{n}{2}+1\right)^{2}-\left(\frac{n}{2}-k\right)^{2}\leq\left(\frac{n}{2}+1\right)^{2},$$

我们有

$$|c_{n}|\geq\sum_{k=0}^{n}\frac{2}{n+2}=\frac{2(n+1)}{n+2},$$

所以 $\sum c_{n}$ 收敛所必需的 $c_{n}\to0$ 这一条件并不成立。

鉴于下一个定理（它属于 Mertens），我们注意到：这里所考虑的是两个条件收敛级数的乘积。
:::
:::

::: {.callout .theorem head="3.50 定理（Mertens 定理：级数的乘法 / Mertens theorem on the Cauchy product）"}
::: {.bi}
**3.50 Theorem.** Suppose

(a) $\sum_{n=0}^{\infty}a_{n}$ converges absolutely,

(b) $\sum_{n=0}^{\infty}a_{n}=A$,

(c) $\sum_{n=0}^{\infty}b_{n}=B$,

(d) $c_{n}=\sum_{k=0}^{n}a_{k}b_{n-k}$ $(n=0,1,2,\dots)$.

Then

$$\sum_{n=0}^{\infty}c_{n}=AB.$$

That is, the product of two convergent series converges, and to the right value, if at least one of the two series converges absolutely.

*Proof.* Put

$$A_{n}=\sum_{k=0}^{n}a_{k},\qquad B_{n}=\sum_{k=0}^{n}b_{k},\qquad C_{n}=\sum_{k=0}^{n}c_{k},\qquad \beta_{n}=B_{n}-B.$$

Then

$$C_{n}=a_{0}b_{0}+(a_{0}b_{1}+a_{1}b_{0})+\cdots+(a_{0}b_{n}+a_{1}b_{n-1}+\cdots+a_{n}b_{0})$$

$$=a_{0}B_{n}+a_{1}B_{n-1}+\cdots+a_{n}B_{0}$$

$$=a_{0}(B+\beta_{n})+a_{1}(B+\beta_{n-1})+\cdots+a_{n}(B+\beta_{0})$$

$$=A_{n}B+a_{0}\beta_{n}+a_{1}\beta_{n-1}+\cdots+a_{n}\beta_{0}.$$

Put

$$\gamma_{n}=a_{0}\beta_{n}+a_{1}\beta_{n-1}+\cdots+a_{n}\beta_{0}.$$

We wish to show that $C_{n}\to AB$. Since $A_{n}B\to AB$, it suffices to show that

$$(3.21)\qquad \lim_{n\to\infty}\gamma_{n}=0.$$

Put

$$\alpha=\sum_{n=0}^{\infty}|a_{n}|.$$

[It is here that we use (a).] Let $\varepsilon>0$ be given. By (c), $\beta_{n}\to0$. Hence we can choose $N$ such that $|\beta_{n}|\leq\varepsilon$ for $n\geq N$, in which case

$$|\gamma_{n}|\leq|\beta_{0}a_{n}+\cdots+\beta_{N}a_{n-N}|+|\beta_{N+1}a_{n-N-1}+\cdots+\beta_{n}a_{0}|$$

$$\leq|\beta_{0}a_{n}+\cdots+\beta_{N}a_{n-N}|+\varepsilon\alpha.$$

Keeping $N$ fixed and letting $n\to\infty$, we get

$$\limsup_{n\to\infty}|\gamma_{n}|\leq\varepsilon\alpha,$$

since $a_{k}\to0$ as $k\to\infty$. Since $\varepsilon$ is arbitrary, (3.21) follows.

Another question which may be asked is whether the series $\sum c_{n}$, if convergent, must have the sum $AB$. Abel showed that the answer is in the affirmative.
=== 
**3.50 定理.** 设

(a) $\sum_{n=0}^{\infty}a_{n}$ 绝对收敛，

(b) $\sum_{n=0}^{\infty}a_{n}=A$，

(c) $\sum_{n=0}^{\infty}b_{n}=B$，

(d) $c_{n}=\sum_{k=0}^{n}a_{k}b_{n-k}$（$n=0,1,2,\dots$）。

则

$$\sum_{n=0}^{\infty}c_{n}=AB.$$

也就是说，只要两个级数中至少有一个绝对收敛，两个收敛级数的乘积就收敛，并且收敛到正确的值。

*证明.* 令

$$A_{n}=\sum_{k=0}^{n}a_{k},\qquad B_{n}=\sum_{k=0}^{n}b_{k},\qquad C_{n}=\sum_{k=0}^{n}c_{k},\qquad \beta_{n}=B_{n}-B.$$

则

$$C_{n}=a_{0}b_{0}+(a_{0}b_{1}+a_{1}b_{0})+\cdots+(a_{0}b_{n}+a_{1}b_{n-1}+\cdots+a_{n}b_{0})$$

$$=a_{0}B_{n}+a_{1}B_{n-1}+\cdots+a_{n}B_{0}$$

$$=a_{0}(B+\beta_{n})+a_{1}(B+\beta_{n-1})+\cdots+a_{n}(B+\beta_{0})$$

$$=A_{n}B+a_{0}\beta_{n}+a_{1}\beta_{n-1}+\cdots+a_{n}\beta_{0}.$$

令

$$\gamma_{n}=a_{0}\beta_{n}+a_{1}\beta_{n-1}+\cdots+a_{n}\beta_{0}.$$

我们要证 $C_{n}\to AB$。由于 $A_{n}B\to AB$，只需证明

$$(3.21)\qquad \lim_{n\to\infty}\gamma_{n}=0.$$

令

$$\alpha=\sum_{n=0}^{\infty}|a_{n}|.$$

［此处用到了 (a)。］给定 $\varepsilon>0$。由 (c)，$\beta_{n}\to0$。故可取 $N$，使得 $n\geq N$ 时 $|\beta_{n}|\leq\varepsilon$，此时

$$|\gamma_{n}|\leq|\beta_{0}a_{n}+\cdots+\beta_{N}a_{n-N}|+|\beta_{N+1}a_{n-N-1}+\cdots+\beta_{n}a_{0}|$$

$$\leq|\beta_{0}a_{n}+\cdots+\beta_{N}a_{n-N}|+\varepsilon\alpha.$$

固定 $N$ 而令 $n\to\infty$，得到

$$\limsup_{n\to\infty}|\gamma_{n}|\leq\varepsilon\alpha,$$

因为 $k\to\infty$ 时 $a_{k}\to0$。由 $\varepsilon$ 的任意性，(3.21) 成立。

还可以问另一个问题：级数 $\sum c_{n}$ 若收敛，是否必定以 $AB$ 为和？Abel 证明了答案是肯定的。
:::
:::


::: {.callout .remark head="阐释：级数乘法为什么难，以及它和卷积的关系 / Products of series are convolutions"}
::: {.bi}
**The product is a convolution.** 3.48 defines the Cauchy product with $c_{n}=\sum_{k=0}^{n}a_{k}b_{n-k}$: that is exactly the convolution of the two coefficient sequences on $\mathbb{N}$. Adding two series is easy; multiplying them is where all the difficulty lives, and it is the same difficulty as convolution.

**What is needed.** 3.50 (Mertens) needs only that one factor converge absolutely; 3.51 (Abel) upgrades the conclusion to continuity in $x$ when both converge. 3.49 is the warning: two convergent series can have a divergent Cauchy product. So "convergent times convergent" is simply false for series, and absolute convergence is the price of an algebra.

**Where this goes.** On a group, the same definition with $c_{g}=\sum_{hk=g}a_{h}b_{k}$ gives the convolution of functions on the group; absolute summability makes it an associative algebra, and the Fourier transform turns it into pointwise multiplication. Chapter 3 is the $\mathbb{N}$ case of that story.
=== 
**乘积就是卷积.** 3.48 用 $c_{n}=\sum_{k=0}^{n}a_{k}b_{n-k}$ 定义 Cauchy 乘积：这正是两个系数序列在 $\mathbb{N}$ 上的卷积。级数相加容易，相乘才是全部困难所在，而这份困难与卷积是同一份。

**需要什么.** 3.50（Mertens）只要求其中一个因子绝对收敛；3.51（Abel）在两个都收敛时把结论加强为关于 $x$ 的连续性。3.49 是警告：两个收敛级数的 Cauchy 乘积可以发散。所以对级数而言"收敛乘收敛"根本不成立，绝对收敛是一个代数结构要付的价钱。

**这通向哪里.** 在群上，同样的定义 $c_{g}=\sum_{hk=g}a_{h}b_{k}$ 给出函数在群上的卷积；绝对可和使它成为结合代数，而傅里叶变换把它变成逐点乘法。第 3 章就是这件事在 $\mathbb{N}$ 上的情形。
:::
:::

::: {.callout .theorem head="3.51 定理（乘积级数收敛时的和 / Abel theorem on the Cauchy product）"}
::: {.bi}
**3.51 Theorem.** If the series $\sum a_{n}$, $\sum b_{n}$, $\sum c_{n}$ converge to $A$, $B$, $C$, and $c_{n}=a_{0}b_{n}+\cdots+a_{n}b_{0}$, then $C=AB$.

Here no assumption is made concerning absolute convergence. We shall give a simple proof (which depends on the continuity of power series) after Theorem 8.2.
=== 
**3.51 定理.** 若级数 $\sum a_{n}$、$\sum b_{n}$、$\sum c_{n}$ 分别收敛到 $A$、$B$、$C$，且 $c_{n}=a_{0}b_{n}+\cdots+a_{n}b_{0}$，则 $C=AB$。

这里对绝对收敛不作任何假设。我们将在定理 8.2 之后给出一个简单的证明（它依赖于幂级数的连续性）。
:::
:::


## 8. 重排：3.52–3.55 / Rearrangements

::: {.callout .definition head="3.52 定义（重排 / rearrangement）"}
::: {.bi}
**3.52 Definition.** Let $(k_{n})$, $n=1,2,3,\dots$ be a sequence in which every positive integer appears once and only once (that is, $(k_{n})$ is a 1-1 function from $\mathbb{N}$ onto $\mathbb{N}$, in the notation of Definition 2.2). Putting

$$a'_{n}=a_{k_{n}}\qquad (n=1,2,3,\dots),$$

we say that $\sum a'_{n}$ is a rearrangement of $\sum a_{n}$.

If $(s_{n})$, $(s'_{n})$ are the sequences of the partial sums of $\sum a_{n}$, $\sum a'_{n}$, it is easily seen that, in general, these two sequences consist of entirely different numbers. We are thus lead to the problem of determining under what conditions all rearrangements of a convergent series will converge and whether the sums are necessarily the same.
=== 
**3.52 定义.** 设 $(k_{n})$，$n=1,2,3,\dots$，是一个每个正整数在其中恰好出现一次的序列（也就是说，按定义 2.2 的记法，$(k_{n})$ 是从 $\mathbb{N}$ 到 $\mathbb{N}$ 的一一映射）。令

$$a'_{n}=a_{k_{n}}\qquad (n=1,2,3,\dots),$$

我们说 $\sum a'_{n}$ 是 $\sum a_{n}$ 的一个重排。

若 $(s_{n})$、$(s'_{n})$ 分别是 $\sum a_{n}$、$\sum a'_{n}$ 的部分和序列，那么容易看出，一般说来这两个序列由完全不同的数组成。于是我们就被引到这样的问题：在什么条件下，一个收敛级数的所有重排都收敛，以及它们的和是否必然相同。
:::
:::

::: {.callout .example head="3.53 例（重排改变级数的和 / a rearrangement changes the sum）"}
::: {.bi}
**3.53 Example.** Consider the convergent series

$$(3.22)\qquad 1-\frac{1}{2}+\frac{1}{3}-\frac{1}{4}+\frac{1}{5}-\frac{1}{6}+\cdots$$

and one of its rearrangements

$$(3.23)\qquad 1+\frac{1}{3}-\frac{1}{2}+\frac{1}{5}+\frac{1}{7}-\frac{1}{4}+\frac{1}{9}+\frac{1}{11}-\frac{1}{6}+\cdots$$

in which two positive terms are always followed by one negative. If $s$ is the sum of (3.22), then

$$s<1-\frac{1}{2}+\frac{1}{3}=\frac{5}{6}.$$

Since

$$\frac{1}{4k-3}+\frac{1}{4k-1}-\frac{1}{2k}>0$$

for $k\geq1$, we see that $s'_{3}<s'_{6}<s'_{9}<\cdots$, where $s'_{n}$ is the $n$th partial sum of (3.23). Hence

$$\limsup_{n\to\infty}s'_{n}>s'_{3}=\frac{5}{6},$$

so that (3.23) certainly does not converge to $s$ [we leave it to the reader to verify that (3.23) does, however, converge].

This example illustrates the following theorem, due to Riemann.
=== 
**3.53 例.** 考察收敛级数

$$(3.22)\qquad 1-\frac{1}{2}+\frac{1}{3}-\frac{1}{4}+\frac{1}{5}-\frac{1}{6}+\cdots$$

以及它的一个重排

$$(3.23)\qquad 1+\frac{1}{3}-\frac{1}{2}+\frac{1}{5}+\frac{1}{7}-\frac{1}{4}+\frac{1}{9}+\frac{1}{11}-\frac{1}{6}+\cdots$$

其中总是两个正项后面跟一个负项。若 $s$ 是 (3.22) 的和，则

$$s<1-\frac{1}{2}+\frac{1}{3}=\frac{5}{6}.$$

由于

$$\frac{1}{4k-3}+\frac{1}{4k-1}-\frac{1}{2k}>0$$

对 $k\geq1$ 成立，我们看到 $s'_{3}<s'_{6}<s'_{9}<\cdots$，其中 $s'_{n}$ 是 (3.23) 的第 $n$ 个部分和。于是

$$\limsup_{n\to\infty}s'_{n}>s'_{3}=\frac{5}{6},$$

所以 (3.23) 肯定不收敛到 $s$［至于 (3.23) 确实收敛，我们留给读者去验证］。

这个例子说明了下面这个属于 Riemann 的定理。
:::
:::

::: {.callout .theorem head="3.54 定理（条件收敛级数的重排 / rearrangement of conditionally convergent series）"}
::: {.bi}
**3.54 Theorem.** Let $\sum a_{n}$ be a series of real numbers which converges, but not absolutely. Suppose

$$-\infty\leq\alpha\leq\beta\leq\infty.$$

Then there exists a rearrangement $\sum a'_{n}$ with partial sums $s'_{n}$ such that

$$(3.24)\qquad \liminf_{n\to\infty}s'_{n}=\alpha,\qquad \limsup_{n\to\infty}s'_{n}=\beta.$$

*Proof.* Let

$$p_{n}=\frac{|a_{n}|+a_{n}}{2},\qquad q_{n}=\frac{|a_{n}|-a_{n}}{2}\qquad (n=1,2,3,\dots).$$

Then $p_{n}-q_{n}=a_{n}$, $p_{n}+q_{n}=|a_{n}|$, $p_{n}\geq0$, $q_{n}\geq0$. The series $\sum p_{n}$, $\sum q_{n}$ must both diverge, for if both were convergent, then

$$\sum(p_{n}+q_{n})=\sum|a_{n}|$$

would converge, contrary to hypothesis. Since

$$\sum_{n=1}^{N}a_{n}=\sum_{n=1}^{N}(p_{n}-q_{n})=\sum_{n=1}^{N}p_{n}-\sum_{n=1}^{N}q_{n},$$

divergence of $\sum p_{n}$ and convergence $\sum q_{n}$ (or vice versa) implies divergence of $\sum a_{n}$, again contrary to hypothesis.

Now let $P_{1},P_{2},P_{3},\dots$ denote the nonnegative terms of $\sum a_{n}$, in the order in which they occur, and let $Q_{1},Q_{2},Q_{3},\dots$ be the absolute values of the negative terms of $\sum a_{n}$, also in their original order.

The series $\sum P_{n}$, $\sum Q_{n}$ differ from $\sum p_{n}$, $\sum q_{n}$ only by zero terms, and are therefore divergent.

We shall construct sequences $(m_{n})$, $(k_{n})$ such that the series

$$(3.25)\qquad P_{1}+\cdots+P_{m_{1}}-Q_{1}-\cdots-Q_{k_{1}}+P_{m_{1}+1}+\cdots+P_{m_{2}}-Q_{k_{1}+1}-\cdots-Q_{k_{2}}+\cdots,$$

which clearly is a rearrangement of $\sum a_{n}$, satisfies (3.24).

Choose real-valued sequences $(\alpha_{n})$, $(\beta_{n})$ such that $\alpha_{n}\to\alpha$, $\beta_{n}\to\beta$, $\alpha_{n}<\beta_{n}$, $\beta_{1}>0$.

Let $m_{1},k_{1}$ be the smallest positive integers such that

$$P_{1}+\cdots+P_{m_{1}}>\beta_{1},$$

$$P_{1}+\cdots+P_{m_{1}}-Q_{1}-\cdots-Q_{k_{1}}<\alpha_{1};$$

let $m_{2},k_{2}$ be the smallest positive integers such that

$$P_{1}+\cdots+P_{m_{1}}-Q_{1}-\cdots-Q_{k_{1}}+P_{m_{1}+1}+\cdots+P_{m_{2}}>\beta_{2},$$

$$P_{1}+\cdots+P_{m_{1}}-Q_{1}-\cdots-Q_{k_{1}}+P_{m_{1}+1}+\cdots+P_{m_{2}}-Q_{k_{1}+1}-\cdots-Q_{k_{2}}<\alpha_{2},$$

and continue in this way. This is possible since $\sum P_{n}$ and $\sum Q_{n}$ diverge.

If $x_{n}$, $y_{n}$ denote the partial sums of (3.25) whose last terms are $P_{m_{n}}$ and $-Q_{k_{n}}$, then

$$|x_{n}-\beta_{n}|\leq P_{m_{n}},\qquad |y_{n}-\alpha_{n}|\leq Q_{k_{n}}.$$

Since $P_{n}\to0$ and $Q_{n}\to0$ as $n\to\infty$, we see that $x_{n}\to\beta$, $y_{n}\to\alpha$.

Finally, it is clear that no number less than $\alpha$ or greater than $\beta$ can be a subsequential limit of the partial sums (3.25).
=== 
**3.54 定理.** 设 $\sum a_{n}$ 是收敛但非绝对收敛的实级数。设

$$-\infty\leq\alpha\leq\beta\leq\infty.$$

则存在一个重排 $\sum a'_{n}$，其部分和 $s'_{n}$ 满足

$$(3.24)\qquad \liminf_{n\to\infty}s'_{n}=\alpha,\qquad \limsup_{n\to\infty}s'_{n}=\beta.$$

*证明.* 令

$$p_{n}=\frac{|a_{n}|+a_{n}}{2},\qquad q_{n}=\frac{|a_{n}|-a_{n}}{2}\qquad (n=1,2,3,\dots).$$

则 $p_{n}-q_{n}=a_{n}$，$p_{n}+q_{n}=|a_{n}|$，$p_{n}\geq0$，$q_{n}\geq0$。级数 $\sum p_{n}$、$\sum q_{n}$ 必定都发散，因为若两者都收敛，则

$$\sum(p_{n}+q_{n})=\sum|a_{n}|$$

会收敛，与假设矛盾。又由

$$\sum_{n=1}^{N}a_{n}=\sum_{n=1}^{N}(p_{n}-q_{n})=\sum_{n=1}^{N}p_{n}-\sum_{n=1}^{N}q_{n},$$

$\sum p_{n}$ 发散而 $\sum q_{n}$ 收敛（或反之）会蕴含 $\sum a_{n}$ 发散，这同样与假设矛盾。

现在记 $\sum a_{n}$ 的非负项按它们出现的次序为 $P_{1},P_{2},P_{3},\dots$，并记 $\sum a_{n}$ 的负项的绝对值同样按原来的次序为 $Q_{1},Q_{2},Q_{3},\dots$。

级数 $\sum P_{n}$、$\sum Q_{n}$ 与 $\sum p_{n}$、$\sum q_{n}$ 只相差一些零项，因此也是发散的。

我们将构造序列 $(m_{n})$、$(k_{n})$，使得级数

$$(3.25)\qquad P_{1}+\cdots+P_{m_{1}}-Q_{1}-\cdots-Q_{k_{1}}+P_{m_{1}+1}+\cdots+P_{m_{2}}-Q_{k_{1}+1}-\cdots-Q_{k_{2}}+\cdots,$$

（它显然是 $\sum a_{n}$ 的一个重排）满足 (3.24)。

取实数列 $(\alpha_{n})$、$(\beta_{n})$，使 $\alpha_{n}\to\alpha$、$\beta_{n}\to\beta$、$\alpha_{n}<\beta_{n}$、$\beta_{1}>0$。

令 $m_{1},k_{1}$ 是使

$$P_{1}+\cdots+P_{m_{1}}>\beta_{1},$$

$$P_{1}+\cdots+P_{m_{1}}-Q_{1}-\cdots-Q_{k_{1}}<\alpha_{1}$$

成立的最小正整数；令 $m_{2},k_{2}$ 是使

$$P_{1}+\cdots+P_{m_{1}}-Q_{1}-\cdots-Q_{k_{1}}+P_{m_{1}+1}+\cdots+P_{m_{2}}>\beta_{2},$$

$$P_{1}+\cdots+P_{m_{1}}-Q_{1}-\cdots-Q_{k_{1}}+P_{m_{1}+1}+\cdots+P_{m_{2}}-Q_{k_{1}+1}-\cdots-Q_{k_{2}}<\alpha_{2}$$

成立的最小正整数；如此继续下去。这是可以做到的，因为 $\sum P_{n}$ 与 $\sum Q_{n}$ 发散。

若 $x_{n}$、$y_{n}$ 表示 (3.25) 中末项分别为 $P_{m_{n}}$ 与 $-Q_{k_{n}}$ 的部分和，则

$$|x_{n}-\beta_{n}|\leq P_{m_{n}},\qquad |y_{n}-\alpha_{n}|\leq Q_{k_{n}}.$$

由于 $n\to\infty$ 时 $P_{n}\to0$、$Q_{n}\to0$，我们看到 $x_{n}\to\beta$，$y_{n}\to\alpha$。

最后，显然没有任何小于 $\alpha$ 或大于 $\beta$ 的数能成为 (3.25) 的部分和的子列极限。
:::
:::

::: {.callout .theorem head="3.55 定理（绝对收敛级数的重排 / rearrangement of absolutely convergent series）"}
::: {.bi}
**3.55 Theorem.** If $\sum a_{n}$ is a series of complex numbers which converges absolutely, then every rearrangement of $\sum a_{n}$ converges, and they all converge to the same sum.

*Proof.* Let $\sum a'_{n}$ be a rearrangement, with partial sums $s'_{n}$. Given $\varepsilon>0$, there exists an integer $N$ such that $m\geq n\geq N$ implies

$$(3.26)\qquad \sum_{i=n}^{m}|a_{i}|\leq\varepsilon.$$

Now choose $p$ such that the integers $1,2,\dots,N$ are all contained in the set $k_{1},k_{2},\dots,k_{p}$ (we use the notation of Definition 3.52). Then if $n>p$, the numbers $a_{1},\dots,a_{N}$ will cancel in the difference $s_{n}-s'_{n}$, so that $|s_{n}-s'_{n}|\leq\varepsilon$, by (3.26). Hence $(s'_{n})$ converges to the same sum as $(s_{n})$.
=== 
**3.55 定理.** 若 $\sum a_{n}$ 是绝对收敛的复数级数，则 $\sum a_{n}$ 的每个重排都收敛，而且它们都收敛到同一个和。

*证明.* 设 $\sum a'_{n}$ 是一个重排，其部分和为 $s'_{n}$。给定 $\varepsilon>0$，存在一个整数 $N$，使得 $m\geq n\geq N$ 时

$$(3.26)\qquad \sum_{i=n}^{m}|a_{i}|\leq\varepsilon.$$

现在取 $p$，使整数 $1,2,\dots,N$ 全都被包含在集合 $k_{1},k_{2},\dots,k_{p}$ 之中（我们用定义 3.52 的记法）。于是当 $n>p$ 时，数 $a_{1},\dots,a_{N}$ 在差 $s_{n}-s'_{n}$ 中相互抵消，从而由 (3.26) 得 $|s_{n}-s'_{n}|\leq\varepsilon$。故 $(s'_{n})$ 收敛到与 $(s_{n})$ 相同的和。
:::
:::


::: {.callout .remark head="阐释：重排定理与「和」的定义 / Rearrangements, and what a sum means"}
::: {.bi}
**3.54 is the demolition.** For a conditionally convergent real series, the positive and negative parts both diverge, so one can pad and cancel at will: for any $-\infty\le\alpha\le\beta\le+\infty$ there is a rearrangement whose $\liminf$ is $\alpha$ and $\limsup$ is $\beta$. The number attached to the series is an artefact of the order.

**3.55 is the repair.** If the series converges absolutely, every rearrangement converges to the same sum. Absolute convergence is therefore exactly the condition under which "the sum" is a property of the series rather than of the listing — and the proof is a two-line $\varepsilon/3$ argument on finite partial sums.

**The discrete shadow.** A series is an integral against counting measure, and a rearrangement is a bijection of $\mathbb{N}$. So 3.45 and 3.55 say: for $\sigma$-finite counting measure, absolute integrability makes the integral independent of the enumeration. That is the discrete version of the statement that Lebesgue integration does not care how you order the domain.
=== 
**3.54 是拆毁.** 对条件收敛的实级数，正部与负部都发散，于是可以随意垫高与抵消：对任意 $-\infty\le\alpha\le\beta\le+\infty$，存在重排使其 $\liminf$ 为 $\alpha$、$\limsup$ 为 $\beta$。附在这个级数上的数，是次序的产物。

**3.55 是修复.** 若级数绝对收敛，则每个重排都收敛到同一个和。于是绝对收敛恰好是"和"属于级数而不属于罗列方式的条件——证明只是对有限部分和做的两行 $\varepsilon/3$ 估计。

**离散的影子.** 级数是对计数测度的积分，重排是 $\mathbb{N}$ 的一个双射。所以 3.45 与 3.55 说的是：对 $\sigma$-有限的计数测度，绝对可积使积分与枚举方式无关。这正是"Lebesgue 积分不关心定义域怎么排序"的离散版本。
:::
:::


## 9. 译法：十个必须保住的区别 / Ten distinctions the translation must keep


::: {.callout .remark head="译法：十个词 / Ten words"}
::: {.bi}
| Term | Ours | Why the obvious rendering fails |
|---|---|---|
| sequence / series | 数列 / 级数 | Chinese prose mixes them constantly; a series is not a sequence, it is the sequence of its partial sums |
| subsequence | 子列 | 子序列 is acceptable but 子列 is the analysis idiom; subsequential limit is 子列的极限 |
| $\limsup$ / $\liminf$ | 上极限 / 下极限 | Never 上确界极限: the sup is taken over tails, not over the set |
| eventually / infinitely often | 终将 / 无穷多次 | The two quantifiers that make 3.16–3.17 readable |
| partial sum | 部分和 | Not 局部和 |
| absolutely / conditionally convergent | 绝对收敛 / 条件收敛 | 3.45 versus 3.54 is the whole point of the chapter |
| rearrangement | 重排 | 重新排列 loses the technical sense of a bijection of $\mathbb{N}$ |
| summation by parts | 分部求和 | Not 部分求和 |
| Cauchy product | Cauchy 乘积 | The same object as a convolution on $\mathbb{N}$ (see the box after 3.50) |
| test | 判别法 | 检验 is fine inside a sentence, but 判别法 is what the section titles mean |
=== 
| 术语 | 我们的译法 | 常见译法为什么会坏 |
|---|---|---|
| sequence / series | 数列 / 级数 | 中文散文里两者常混；级数不是数列，是它的部分和数列 |
| subsequence | 子列 | "子序列"也能懂，但"子列"是分析里的习惯；subsequential limit 是子列的极限 |
| $\limsup$ / $\liminf$ | 上极限 / 下极限 | 不写"上确界极限"：上确界是对尾部取的，不是对集合取的 |
| eventually / infinitely often | 终将 / 无穷多次 | 让 3.16–3.17 可读的两个量词 |
| partial sum | 部分和 | 不写"局部和" |
| absolutely / conditionally convergent | 绝对收敛 / 条件收敛 | 3.45 与 3.54 的对比就是这一章的全部要点 |
| rearrangement | 重排 | "重新排列"丢掉了"$\mathbb{N}$ 的双射"这层技术含义 |
| summation by parts | 分部求和 | 不写"部分求和" |
| Cauchy product | Cauchy 乘积 | 与 $\mathbb{N}$ 上的卷积是同一个对象（见 3.50 后的框） |
| test | 判别法 | 句子里用"检验"无妨，但小节标题用的是"判别法" |
:::
:::


::: {.callout .warning head="重排本的硬伤，以及五处录入缺陷 / Faults in the retyped PDF"}
::: {.bi}
**Text-layer faults** (they corrupt quotations silently): $\sum$ extracted as the letter $X$ or $P$; $\bigcap$ as $T$ and $\bigcup$ as $S$; every superscript and subscript flattened ($a_{n+1}$ becomes `an+1`, $2^{k}$ becomes `2k`); roots printed as a bare radical with the index detached; fractions split across two lines; $|{\cdot}|$ dropped entirely; $\ne$ stored as two glyphs and read as `=/`; overlines drawn as vector strokes (2.43's $\overline{V}_{n}$, 3.10's $\overline{E}$); running heads and page numbers inserted mid-sentence; hyphenated words cut (`prop- erty`, `con- verges`).

**Five defects in the retyped text itself** (restored from the page image, and recorded here rather than silently): 3.42's proof reads "We now that" where the original has "note"; 3.44 prints $\sum_{n=0}^{n}z^{m}$ with a repeated index (read as $\sum_{m=0}^{n}z^{m}$); 3.49 drops the "$C_{n}=$" that opens the third displayed sum; 3.50's second inequality prints $\beta_{n}$ for $\beta_{N}$; 3.54 drops the word "and" in "whose last terms are $P_{m_{n}}$ and $-Q_{k_{n}}$". Each restoration is one character wide and each is flagged here so the change is auditable.
=== 
**文字层毛病**（会悄悄污染引文）：$\sum$ 被抽成字母 $X$ 或 $P$；$\bigcap$ 抽成 $T$、$\bigcup$ 抽成 $S$；所有上下标被压平（$a_{n+1}$ 变成 `an+1`，$2^{k}$ 变成 `2k`）；根号只剩裸符号、根指数被拆到别处；分式断成两行；$|{\cdot}|$ 整段丢失；$\ne$ 存成两个字形、读成 `=/`；上划线是矢量笔画（2.43 的 $\overline{V}_{n}$、3.10 的 $\overline{E}$）；书眉与页码插进句子中间；连字符断词（`prop- erty`、`con- verges`）。

**重排本自身的五处录入缺陷**（按版面图像还原，一律在此记录而不偷偷改）：3.42 的证明印成 "We now that"，原文是 "note"；3.44 印成 $\sum_{n=0}^{n}z^{m}$（指标重复，按 $\sum_{m=0}^{n}z^{m}$ 读）；3.49 第三个显示式漏了开头的 "$C_{n}=$"；3.50 第二处不等式把 $\beta_{N}$ 印成 $\beta_{n}$；3.54 在 "whose last terms are $P_{m_{n}}$ and $-Q_{k_{n}}$" 里漏了 "and"。每处还原都只有一个字符宽，逐一记录以便复核。
:::
:::


## 10. 自测 / Self-check


::: {.callout .note head="五问 / Five questions"}
::: {.bi}
1. Prove $\limsup\,(x_{n}+y_{n})\le\limsup x_{n}+\limsup y_{n}$ from 3.17, and give an example where the inequality is strict.
2. Using 3.24 only, show that a series of nonnegative terms diverges iff its partial sums are unbounded.
3. Compute the radius of convergence of $\sum n^{n}z^{n}$ and of $\sum z^{n}/n!$, and say which test is the honest one in each case.
4. Prove 3.55: every rearrangement of an absolutely convergent series converges to the same sum. Where exactly does absolute convergence enter?
5. Exhibit a conditionally convergent series and two rearrangements: one summing to $0$, one diverging to $+\infty$.
=== 
1. 由 3.17 证明 $\limsup\,(x_{n}+y_{n})\le\limsup x_{n}+\limsup y_{n}$，并举出不等式严格的例子。
2. 只用 3.24 证明：非负项级数发散，当且仅当其部分和无界。
3. 求 $\sum n^{n}z^{n}$ 与 $\sum z^{n}/n!$ 的收敛半径，并说明各自哪一种判别法才是老实的那一个。
4. 证明 3.55：绝对收敛级数的每个重排都收敛到同一个和。绝对收敛究竟用在哪一步？
5. 给出一个条件收敛级数与两个重排：一个和为 $0$，一个发散到 $+\infty$。
:::
:::


## 11. 关联 / See also


::: {.callout .note head="前后篇 / Where this sits"}
::: {.bi}
- [1101 实数完备性与数列](1101-实数完备性与数列.html): completeness, sup/inf, and the first pass over 3.11–3.14.
- [1102 度量空间与紧致性](1102-度量空间与紧致性.html): the metric-space language 3.1–3.10 is written in.
- [1107 连续](1107-连续-Rudin-对照读.html): Chapter 4, whose 4.7 and 4.19 quote the sequence results of this chapter.
- [1501 傅里叶级数](1501-傅里叶级数.html) and [1502 傅里叶变换](1502-傅里叶变换.html): the places where 3.45–3.50 reappear as convolutions and products.
=== 
- [1101 实数完备性与数列](1101-实数完备性与数列.html)：完备性、上下确界，以及 3.11–3.14 的第一遍通读。
- [1102 度量空间与紧致性](1102-度量空间与紧致性.html)：3.1–3.10 所写的度量空间语言。
- [1107 连续](1107-连续-Rudin-对照读.html)：第 4 章，其中 4.7 与 4.19 引用了本章的序列结论。
- [1501 傅里叶级数](1501-傅里叶级数.html) 与 [1502 傅里叶变换](1502-傅里叶变换.html)：3.45–3.50 在这里以卷积与乘积的面目重新出现。
:::
:::
