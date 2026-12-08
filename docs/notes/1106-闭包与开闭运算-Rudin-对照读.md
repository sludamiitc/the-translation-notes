---
id: 1106
title: 闭包与开闭运算：Rudin §2.19–2.30 对照读
topics: [analysis]
sources: ["Rudin《Principles of Mathematical Analysis》3rd §2.19–§2.30（书页 29–32 / PDF 41–44）"]
lang: zh-en
status: 完成
chapter: 分析
prereq: [1102]
next: [1105]
---


::: {.callout .abstract head="本篇讲什么 / What this note covers"}
::: {.bi}
Rudin puts the closure where the topology becomes computable: 2.26 defines $\overline{E}=E\cup E'$, 2.27 gives the three properties every later proof quotes (the closure is closed; it equals $E$ exactly when $E$ is closed; it is the smallest closed set containing $E$), and 2.28 is the only tool for computing closures on the line. The two lemmas underneath are 2.19 (a neighborhood is open) and 2.20 (a limit point forces infinitely many points into every neighborhood). Around them sit 2.22–2.25: De Morgan, open $\Leftrightarrow$ complement closed, and the union/intersection rules whose failure for infinite collections is the point of 2.25. This note quotes all of it verbatim, adds the two closure identities Rudin leaves to the exercises, and keeps a five-line summary for review.
=== 
Rudin 把闭包放在"拓扑开始可计算"的位置：2.26 定义 $\overline{E}=E\cup E'$，2.27 给出后面每个证明都要引的三条性质（闭包是闭的；它等于 $E$ 当且仅当 $E$ 闭；它是包含 $E$ 的最小闭集），2.28 是实轴上算闭包的唯一工具。底下撑着的两条是 2.19（邻域是开集）与 2.20（极限点把无穷多个点塞进每个邻域）。周边是 2.22–2.25：De Morgan、开 $\Leftrightarrow$ 补闭，以及并交运算规则——它们在无限族上失效，而 2.25 的全部要点就是这个。本篇逐条引原文，补上 Rudin 留给习题的两条闭包恒等式，末尾留一份五行复习。
:::
:::


::: {.callout .warning head="文字层：上划线在重排本里丢了 / The text layer drops the overlines"}
::: {.bi}
The retyped PDF used here prints "$E$ is closed" for "$\overline{E}$ is closed" and "$E = E \cup E'$" for "$\overline{E}=E\cup E'$": every overline in 2.26–2.28 is lost in the text layer, and one proof even capitalises the point $p$ as $P$. The quotations below restore the overlines; all of them were checked against the printed page (PDF p41–44, book p29–32).
=== 
本篇所用的重排 PDF 把 2.26–2.28 里的上划线全丢了："$\overline{E}$ 是闭的"印成"$E$ 是闭的"，"$\overline{E}=E\cup E'$"印成"$E=E\cup E'$"；2.27(a) 的证明里还有一处把点 $p$ 印成了 $P$。下面的引文把上划线补回，全部与纸面核对过（PDF 第 41–44 页，书页 29–32）。
:::
:::


## 1. 两条底料：2.19 与 2.20


::: {.callout .theorem head="2.19 定理（邻域是开集 / every neighborhood is open）"}
::: {.bi}
**2.19 Theorem.** Every neighborhood is an open set.

*Proof.* Consider a neighborhood $E=N_{r}(p)$, and let $q$ be any point of $E$. Then there is a positive real number $h$ such that $d(p,q)=r-h$. For all points $s$ such that $d(q,s)<h$, we have then
$$d(p,s)\le d(p,q)+d(q,s)<r-h+h=r,$$
so that $s\in E$. Thus $q$ is an interior point of $E$.
=== 
**2.19 定理.** 每个邻域都是开集。

*证明.* 取邻域 $E=N_{r}(p)$，设 $q$ 是 $E$ 中任一点。则有正数 $h$ 使 $d(p,q)=r-h$。于是对一切满足 $d(q,s)<h$ 的 $s$，有
$$d(p,s)\le d(p,q)+d(q,s)<r-h+h=r,$$
故 $s\in E$。所以 $q$ 是 $E$ 的内点。
:::
:::


::: {.callout .remark head="阐释：这一条凭什么要先证 / Why this one comes first"}
::: {.bi}
**Because "closed" is defined by neighbourhoods.** 2.27(a) proves that the complement of $\overline{E}$ is open by producing, for each $p\notin\overline{E}$, a neighborhood of $p$ that misses $E$ — and it needs that neighborhood itself to be open in order to conclude. Without 2.19 the argument would show only that every point of the complement has *some* subset, not a neighborhood of interior points.

**The proof is one triangle inequality.** That is the whole content: the ball of radius $h$ around $q$ fits inside the ball of radius $r$ around $p$. Everything else about open sets in metric spaces is this estimate, iterated.
=== 
**因为"闭"就是靠邻域定义的.** 2.27(a) 要证 $\overline{E}$ 的补集开：对每个 $p\notin\overline{E}$ 造一个不含 $E$ 的邻域，而"开"的结论要求这个邻域本身是开的。没有 2.19，只能得到"补集里每点都有某个子集"，而不是"每点都是内点"。

**证明只有一次三角不等式.** 全部内容就是：以 $q$ 为心、半径 $h$ 的球整个落在以 $p$ 为心、半径 $r$ 的球里。度量空间里关于开集的一切，都是这个估计的反复使用。
:::
:::


::: {.callout .theorem head="2.20 定理（极限点逼出无穷多点 / a limit point forces infinitely many）"}
::: {.bi}
**2.20 Theorem.** If $p$ is a limit point of a set $E$, then every neighborhood of $p$ contains infinitely many points of $E$.

*Proof.* Suppose there is a neighborhood $N$ of $p$ which contains only a finite number of points of $E$. Let $q_{1},\dots,q_{n}$ be those points of $N\cap E$ which are distinct from $p$, and put
$$r=\min_{1\le m\le n}d(p,q_{m}).$$
[We use this notation to denote the smallest of the numbers $d(p,q_{1}),\dots,d(p,q_{n})$.] The minimum of a finite set of positive numbers is clearly positive, so that $r>0$. The neighborhood $N_{r}(p)$ contains no point $q$ of $E$ such that $q\neq p$, so that $p$ is not a limit point of $E$. This contradiction establishes the theorem.

**Corollary.** A finite point set has no limit points.
=== 
**2.20 定理.** 若 $p$ 是集 $E$ 的极限点，则 $p$ 的每个邻域都含有 $E$ 的无穷多个点。

*证明.* 设有 $p$ 的邻域 $N$ 只含 $E$ 的有限多个点。令 $q_{1},\dots,q_{n}$ 为 $N\cap E$ 中异于 $p$ 的那些点，取
$$r=\min_{1\le m\le n}d(p,q_{m}).$$
[此记号表示 $d(p,q_{1}),\dots,d(p,q_{n})$ 中最小的那个。] 有限个正数的最小值显然为正，故 $r>0$。邻域 $N_{r}(p)$ 不含 $E$ 中任何 $q\neq p$ 的点，于是 $p$ 不是 $E$ 的极限点。矛盾，定理得证。

**推论.** 有限点集没有极限点。
:::
:::


## 2. 2.26：闭包的定义


::: {.callout .definition head="2.26 定义（闭包 / the closure of E）"}
::: {.bi}
**2.26 Definition.** If $X$ is a metric space, if $E\subset X$, and if $E'$ denotes the set of all limit points of $E$ in $X$, then the closure of $E$ is the set
$$\overline{E}=E\cup E'.$$
=== 
**2.26 定义.** 设 $X$ 是度量空间，$E\subset X$，$E'$ 表示 $E$ 在 $X$ 中全体极限点之集，则 $E$ 的**闭包**是集合
$$\overline{E}=E\cup E'.$$
:::
:::


::: {.callout .remark head="阐释：三种等价的读法 / Three equivalent readings"}
::: {.bi}
**By points.** $x\in\overline{E}$ iff every neighborhood of $x$ meets $E$. This is the form used in every proof, and it is immediate from the definition: $x\notin\overline{E}$ means $x\notin E$ and $x\notin E'$, i.e. some neighborhood of $x$ misses $E$.

**By sets.** $\overline{E}$ is the intersection of all closed sets containing $E$ — that is 2.27(c), and it is the form used in every *computation*.

**By complements.** $x\in\overline{E}$ iff $x$ is not an interior point of $E^{c}$. So closure and interior are dual, and 2.27 has an exact mirror image for interiors.

**The trap.** $E'$ is not "the points outside $E$ that $E$ accumulates to": a point of $E$ may be a limit point of $E$ (all of $[0,1]$ is), and $E'$ is defined relative to the ambient space $X$, not to $E$ as a space.
=== 
**按点.** $x\in\overline{E}$ 当且仅当 $x$ 的每个邻域都与 $E$ 相交。这是所有证明里实际使用的形式，也是定义的同义反复：$x\notin\overline{E}$ 意味着 $x\notin E$ 且 $x\notin E'$，即存在一个不含 $E$ 的邻域。

**按集合.** $\overline{E}$ 是包含 $E$ 的一切闭集之交——这就是 2.27(c)，也是所有**计算**里使用的形式。

**按补集.** $x\in\overline{E}$ 当且仅当 $x$ 不是 $E^{c}$ 的内点。所以闭包与内部是对偶的，2.27 就有一条逐字对应的"内部"版本。

**陷阱.** $E'$ 不是"$E$ 收敛到的、$E$ 外面的那些点"：$E$ 中的点也可以是 $E$ 的极限点（$[0,1]$ 每一点都是），而且 $E'$ 是相对环境空间 $X$ 定义的，不是把 $E$ 自身当作空间。
:::
:::


## 3. 2.27：闭包的三条性质


::: {.callout .theorem head="2.27 定理（闭包是闭的、是不动点、是最小闭超集 / closed, idempotent, smallest）"}
::: {.bi}
**2.27 Theorem.** If $X$ is a metric space and $E\subset X$, then
(a) $\overline{E}$ is closed,
(b) $\overline{E}=E$ if and only if $E$ is closed,
(c) $\overline{E}\subset F$ for every closed set $F\subset X$ such that $E\subset F$.

By (a) and (c), $\overline{E}$ is the smallest closed subset of $X$ that contains $E$.

*Proof.* (a) If $p\in X$ and $p\notin\overline{E}$ then $p$ is neither a point of $E$ nor a limit point of $E$. Hence $p$ has a neighborhood which does not intersect $E$. The complement of $\overline{E}$ is therefore open. Hence $\overline{E}$ is closed.

(b) If $\overline{E}=E$, (a) implies that $E$ is closed. If $E$ is closed, then $E'\subset E$ [by Definitions 2.18(d) and 2.26], hence $\overline{E}=E$.

(c) If $F$ is closed and $F\supset E$, then $F\supset F'$, hence $F\supset E'$. Thus $F\supset\overline{E}$.
=== 
**2.27 定理.** 设 $X$ 是度量空间，$E\subset X$，则
(a) $\overline{E}$ 闭；
(b) $\overline{E}=E$ 当且仅当 $E$ 闭；
(c) 对每个满足 $E\subset F$ 的闭集 $F\subset X$，有 $\overline{E}\subset F$。

由 (a) 与 (c)，$\overline{E}$ 是 $X$ 中包含 $E$ 的最小闭子集。

*证明.* (a) 若 $p\in X$、$p\notin\overline{E}$，则 $p$ 既不是 $E$ 的点也不是 $E$ 的极限点。故存在不含 $E$ 的邻域。于是 $\overline{E}$ 的补集开，从而 $\overline{E}$ 闭。

(b) 若 $\overline{E}=E$，由 (a) 知 $E$ 闭。若 $E$ 闭，则 $E'\subset E$（由定义 2.18(d) 与 2.26），故 $\overline{E}=E$。

(c) 若 $F$ 闭且 $F\supset E$，则 $F\supset F'$，从而 $F\supset E'$。于是 $F\supset\overline{E}$。
:::
:::


::: {.callout .remark head="阐释：三条各管什么 / What each part is for"}
::: {.bi}
**(a) is the licence.** It is the only reason one may say "the closed set $\overline{E}$" at all: 2.27(a) is what turns a construction into an object.

**(b) is the test.** In practice one proves a set closed by showing $\overline{E}\subset E$ — equivalently "every limit point is in it", which is 2.18(d). The other direction, $\overline{E}=E$ whenever $E$ is closed, is what makes the word "closed" mean "unchanged by closure".

**(c) is the workhorse.** Every computation of a closure in this book goes through (c): to prove $\overline{E}\subset$ something, prove that something is closed and contains $E$. In particular $A\cup B$ closed and $\supset A$ gives $\overline{A}\subset A\cup B$ — the step used in the exercise-level identities of §5.

**A one-line version of (a), for reuse.** $x\notin\overline{E}$ implies the existence of $r>0$ with $B(x,r)\cap E=\varnothing$; taking the contrapositive, $x\in\overline{E}$ iff every ball about $x$ meets $E$. Both directions are used constantly and neither is worth reproving.
=== 
**(a) 是许可证.** 它是唯一让人有资格说"闭集 $\overline{E}$"的东西：2.27(a) 把一个构造变成了对象。

**(b) 是判据.** 实践中证明"某集闭"就是证 $\overline{E}\subset E$——等价于"每个极限点都在里面"，即 2.18(d)。反方向（闭集的闭包等于自己）则是让"闭"这个词真正等于"取闭包不改"。

**(c) 是干活的那条.** 全书每一次闭包计算都走 (c)：要证 $\overline{E}\subset$ 某集合，就证那个集合闭且包含 $E$。特别地，$A\cup B$ 闭且 $\supset A$ 就给出 $\overline{A}\subset A\cup B$——§5 那两条恒等式用的正是这一步。

**(a) 的可复用一行版.** $x\notin\overline{E}$ 意味着存在 $r>0$ 使 $B(x,r)\cap E=\varnothing$；取逆否即"$x\in\overline{E}$ 当且仅当 $x$ 的每个球都与 $E$ 相交"。两个方向天天用，都不值得重新证。
:::
:::


## 4. 2.28：实轴上算闭包的工具


::: {.callout .theorem head="2.28 定理（sup 落在闭包里 / the sup lies in the closure）"}
::: {.bi}
**2.28 Theorem.** Let $E$ be a nonempty set of real numbers which is bounded above. Let $y=\sup E$. Then $y\in\overline{E}$. Hence $y\in E$ if $E$ is closed.

Compare this with the examples in Sec. 1.9.

*Proof.* If $y\in E$ then $y\in\overline{E}$. Assume $y\notin E$. For every $h>0$ there exists then a point $x\in E$ such that $y-h<x<y$, for otherwise $y-h$ would be an upper bound of $E$. Thus $y$ is a limit point of $E$. Hence $y\in\overline{E}$.
=== 
**2.28 定理.** 设 $E$ 是非空、有上界的实数集，$y=\sup E$。则 $y\in\overline{E}$。于是若 $E$ 闭，则 $y\in E$。

可与 §1.9 中的例子对照。

*证明.* 若 $y\in E$ 则 $y\in\overline{E}$。设 $y\notin E$。此时对每个 $h>0$ 都存在 $x\in E$ 使 $y-h<x<y$，否则 $y-h$ 就是 $E$ 的上界。故 $y$ 是 $E$ 的极限点，从而 $y\in\overline{E}$。
:::
:::


::: {.callout .remark head="阐释：实轴上闭包只剩两个数可算 / On the line, a closure costs one sup and one inf"}
::: {.bi}
**The recipe.** For $E\subset\mathbb{R}$: $\overline{E}=E\cup\{\text{limit points}\}$, and every limit point of $E$ is a limit of a sequence in $E$ (2.46 of the exercises, or just: pick $x_{n}\in E\cap B(p,1/n)$). So on the line the closure is determined by the sup and inf of $E$ together with the endpoints of its "gaps". 2.28 is the half that needs completeness: it is exactly where $\mathbb{Q}$ fails and $\mathbb{R}$ works.

**Where it is spent.** 2.47 (a connected subset of $\mathbb{R}$ is an interval) takes $z=\sup(A\cap[x,y])$ and needs $z\in\overline{A}$ — that is 2.28, verbatim. The same step appears in the proof that a monotone sequence converges, and in every "the sup is attained or approached" argument in optimisation.

**The failure it prevents.** In $\mathbb{Q}$: $E=\{q\in\mathbb{Q}:q^{2}<2\}$ is nonempty and bounded above *inside* $\mathbb{Q}$, but $\sup_{\mathbb{Q}}E$ does not exist; and the set $\{q\in\mathbb{Q}:q<\sqrt2\}$ has no least upper bound in $\mathbb{Q}$ at all. So 2.28 is a theorem about $\mathbb{R}$, not about ordered fields in general.
=== 
**配方.** 对 $E\subset\mathbb{R}$，$\overline{E}=E\cup\{$极限点$\}$，而 $E$ 的每个极限点都是 $E$ 中某列的极限（练习 2.46，或者干脆取 $x_{n}\in E\cap B(p,1/n)$）。所以实轴上的闭包由 $E$ 的 sup、inf 以及各个"缺口"的端点决定。2.28 是需要完备性的那一半：$\mathbb{Q}$ 在这里失败，$\mathbb{R}$ 在这里成功。

**花在哪.** 2.47（实轴的连通子集是区间）取 $z=\sup(A\cap[x,y])$ 后需要 $z\in\overline{A}$——那就是 2.28，一字不差。同一步也出现在"单调有界列收敛"的证明里，以及优化里每一次"上确界取到或被逼近"的论证中。

**它防的是什么.** 在 $\mathbb{Q}$ 中：$E=\{q\in\mathbb{Q}:q^{2}<2\}$ 在 $\mathbb{Q}$ 内部非空且有上界，但 $\sup_{\mathbb{Q}}E$ 不存在；而 $\{q\in\mathbb{Q}:q<\sqrt2\}$ 在 $\mathbb{Q}$ 中根本没有上确界。所以 2.28 是关于 $\mathbb{R}$ 的定理，不是关于一般序域的定理。
:::
:::


::: {.callout .remark head="阐释：ℝ 与 ℚ——是闭包，还是完备化 / Closure versus completion"}
::: {.bi}
**The true statement.** $\mathbb{Q}$ is dense in $\mathbb{R}$ — 1.20(b): between any two reals there is a rational — and density in the sense of 2.18(j) is exactly $\overline{\mathbb{Q}}^{\,\mathbb{R}}=\mathbb{R}$. But $\overline{\mathbb{Q}}^{\,\mathbb{Q}}=\mathbb{Q}$: every space is closed in itself. So "the closure of $\mathbb{Q}$" is meaningless until an ambient space is named, and that relativity is what 2.29–2.30 is about.

**Why it cannot be the construction.** A closure needs the ambient space to exist already, so "take the closure of $\mathbb{Q}$" would presuppose $\mathbb{R}$. Rudin's appendix does something else: *"Theorem 1.19 will be proved in this appendix by constructing $\mathbb{R}$ from $\mathbb{Q}$. Step 1 — The members of $\mathbb{R}$ will be certain subsets of $\mathbb{Q}$, called cuts"* (PDF p28, book p16). A cut is a nonempty proper $\alpha\subset\mathbb{Q}$ that is downward closed and has no largest member; $\alpha<\beta$ means $\alpha\subsetneq\beta$; and Step 3 gets the least-upper-bound property by taking $\gamma=\bigcup_{\alpha\in A}\alpha$. The l.u.b. property is **proved**, not inherited from any closure.

**The right analogue: completion.** "Closed" says: contains every limit of a sequence in it. "Complete" says: contains every limit of a *Cauchy* sequence in it. Same gesture one level up — and completion can literally be written as a closure. Let $S\subset\mathbb{Q}^{\mathbb{N}}$ be the bounded Cauchy sequences with the sup metric and $N\subset S$ the null sequences; then $S/N$ is a complete space in which the constant sequences give a dense copy of $\mathbb{Q}$. So $\overline{\mathbb{Q}}=\mathbb{R}$ holds verbatim there, but what was built is the completion.

**One line.** Closure is relative, completion is intrinsic. "$\mathbb{R}$ is the closure of $\mathbb{Q}$" presupposes $\mathbb{R}$ and drops the property that actually pins it down — minimality: $\mathbb{R}$ is the smallest complete ordered field containing $\mathbb{Q}$.
=== 
**命题本身是对的.** $\mathbb{Q}$ 在 $\mathbb{R}$ 中稠密——1.20(b)：任意两实数之间都有有理数——而 2.18(j) 的"稠密"正是 $\overline{\mathbb{Q}}^{\,\mathbb{R}}=\mathbb{R}$。但 $\overline{\mathbb{Q}}^{\,\mathbb{Q}}=\mathbb{Q}$：任何空间在自身中都是闭的。所以不指定环境空间，"$\mathbb{Q}$ 的闭包"没有意义；这种相对性正是 2.29–2.30 讲的东西。

**为什么它不可能是构造.** 闭包要求环境空间已经存在，所以"取 $\mathbb{Q}$ 的闭包"会预设 $\mathbb{R}$。Rudin 的附录做的是另一件事：*"定理 1.19 将在本附录中由 $\mathbb{Q}$ 构造 $\mathbb{R}$ 来证明。第一步——$\mathbb{R}$ 的元素将是 $\mathbb{Q}$ 的某些子集，称为分割（cut）"*（PDF 第 28 页，书页 16）。分割是 $\mathbb{Q}$ 的非空真子集，向下封闭且无最大元；$\alpha<\beta$ 定义为 $\alpha\subsetneq\beta$；第三步取 $\gamma=\bigcup_{\alpha\in A}\alpha$ 得到最小上界性。上确界性质是**证出来的**，不是从某个闭包继承来的。

**正确的对应物是完备化.** "闭"说：含自己在其中取极限的每个点列之极限。"完备"说：含自己在其中取极限的每个 **Cauchy 列**之极限。同一动作升一级——而完备化真的可以写成取闭包：令 $S\subset\mathbb{Q}^{\mathbb{N}}$ 为有界 Cauchy 列、带上确界度量，$N\subset S$ 为零列，则 $S/N$ 是完备空间，常数列在其中给出 $\mathbb{Q}$ 的一个稠密拷贝。于是 $\overline{\mathbb{Q}}=\mathbb{R}$ 在那里逐字成立，但造出来的东西是完备化。

**一句话.** 闭包是相对的，完备化是内蕴的。"$\mathbb{R}$ 是 $\mathbb{Q}$ 的闭包"这句话既预设了 $\mathbb{R}$，又丢掉了真正钉住它的那条性质——最小性：$\mathbb{R}$ 是包含 $\mathbb{Q}$ 的最小完备有序域。
:::
:::


## 5. 2.22–2.25：开与闭的运算，以及有限性为什么不可去


::: {.callout .theorem head="2.22–2.24（De Morgan、补集对偶、并交 / De Morgan, duality, unions and intersections）"}
::: {.bi}
**2.22 Theorem.** Let $\{E_{\alpha}\}$ be a (finite or infinite) collection of sets $E_{\alpha}$. Then
$$\left(\bigcup_{\alpha}E_{\alpha}\right)^{c}=\bigcap_{\alpha}\left(E_{\alpha}^{c}\right).$$

**2.23 Theorem.** A set $E$ is open if and only if its complement is closed. (Corollary: $F$ is closed iff $F^{c}$ is open.)

**2.24 Theorem.** (a) For any collection $\{G_{\alpha}\}$ of open sets, $\bigcup_{\alpha}G_{\alpha}$ is open. (b) For any collection $\{F_{\alpha}\}$ of closed sets, $\bigcap_{\alpha}F_{\alpha}$ is closed. (c) For any finite collection $G_{1},\dots,G_{n}$ of open sets, $\bigcap_{i=1}^{n}G_{i}$ is open. (d) For any finite collection $F_{1},\dots,F_{n}$ of closed sets, $\bigcup_{i=1}^{n}F_{i}$ is closed.
=== 
**2.22 定理.** 设 $\{E_{\alpha}\}$ 是（有限或无限的）集族，则
$$\left(\bigcup_{\alpha}E_{\alpha}\right)^{c}=\bigcap_{\alpha}\left(E_{\alpha}^{c}\right).$$

**2.23 定理.** 集 $E$ 开，当且仅当其补集闭。（推论：$F$ 闭当且仅当 $F^{c}$ 开。）

**2.24 定理.** (a) 任意多个开集之并开；(b) 任意多个闭集之交闭；(c) 有限多个开集之交开；(d) 有限多个闭集之并闭。
:::
:::


::: {.callout .example head="2.25 例（有限性丢不得 / finiteness is essential）"}
::: {.bi}
**2.25 Example.** In parts (c) and (d) of the preceding theorem, the finiteness of the collections is essential. For let $G_{n}$ be the segment $(-1/n,1/n)$ $(n=1,2,3,\dots)$. Then $G_{n}$ is an open subset of $\mathbb{R}^{1}$. Put $G=\bigcap_{n=1}^{\infty}G_{n}$. Then $G$ consists of a single point (namely, $x=0$) and is therefore not an open subset of $\mathbb{R}^{1}$. Thus the intersection of an infinite collection of open sets need not be open. Similarly, the union of an infinite collection of closed sets need not be closed.
=== 
**2.25 例.** 上一定理的 (c)、(d) 两条里，族的有限性是本质的。取线段 $G_{n}=(-1/n,1/n)$ $(n=1,2,3,\dots)$，每个 $G_{n}$ 都是 $\mathbb{R}^{1}$ 的开子集。令 $G=\bigcap_{n=1}^{\infty}G_{n}$，则 $G$ 只含一点（即 $x=0$），故不是 $\mathbb{R}^{1}$ 的开子集。所以无限多个开集之交未必开。同样，无限多个闭集之并未必闭。
:::
:::


## 6. 原文放到习题里的两条闭包恒等式


::: {.callout .remark head="命题（自建）：并的闭包 = 闭包的并，交的闭包 ⊆ 闭包的交 / Closure commutes with finite unions only"}
::: {.bi}
**Proposition (mine).** Let $\{E_{\alpha}\}$ be any collection of subsets of a metric space $X$, and $A,B\subset X$. Then
(1) $\overline{\bigcup_{\alpha}E_{\alpha}}=\bigcup_{\alpha}\overline{E_{\alpha}}$;
(2) $\overline{A\cap B}\subset\overline{A}\cap\overline{B}$, and the inclusion may be strict.

*Proof of (1).* "$\supset$": each $\overline{E_{\alpha}}$ is closed and contains $E_{\alpha}$, so $\bigcup_{\alpha}\overline{E_{\alpha}}$ is closed (2.24(b) applied to complements, or directly) and contains $\bigcup_{\alpha}E_{\alpha}$; by 2.27(c), $\overline{\bigcup_{\alpha}E_{\alpha}}\subset\bigcup_{\alpha}\overline{E_{\alpha}}$. "$\subset$": $\bigcup_{\alpha}E_{\alpha}\supset E_{\beta}$ for each $\beta$, hence $\overline{\bigcup_{\alpha}E_{\alpha}}\supset\overline{E_{\beta}}$ for each $\beta$.

*Proof of (2).* $A\cap B\subset A$ gives $\overline{A\cap B}\subset\overline{A}$, and likewise into $\overline{B}$.

*Strictness.* $A=(0,1)$, $B=(1,2)$ in $\mathbb{R}$: $A\cap B=\varnothing$, so the left side is empty, while $\overline{A}\cap\overline{B}=\{1\}$.

**Why this is the right pair to remember.** (1) has no finiteness restriction; (2) does — replace the intersection by a finite one and equality still fails, so intersection simply never commutes. And (2)'s strictness is exactly the phenomenon behind separated sets: 2.45 asks that both $A\cap\overline{B}$ and $\overline{A}\cap B$ be empty, which is stronger than $A\cap B=\varnothing$ precisely because closures can meet where the sets do not.
=== 
**命题（自建）.** 设 $\{E_{\alpha}\}$ 是度量空间 $X$ 的任意子集族，$A,B\subset X$，则
(1) $\overline{\bigcup_{\alpha}E_{\alpha}}=\bigcup_{\alpha}\overline{E_{\alpha}}$；
(2) $\overline{A\cap B}\subset\overline{A}\cap\overline{B}$，且包含可能是严格的。

*(1) 的证明.* "$\supset$"：每个 $\overline{E_{\alpha}}$ 闭且含 $E_{\alpha}$，故 $\bigcup_{\alpha}\overline{E_{\alpha}}$ 闭（对补集用 2.24(b)，或直接验证）且含 $\bigcup_{\alpha}E_{\alpha}$；由 2.27(c) 得 $\overline{\bigcup_{\alpha}E_{\alpha}}\subset\bigcup_{\alpha}\overline{E_{\alpha}}$。"$\subset$"：对每个 $\beta$ 有 $\bigcup_{\alpha}E_{\alpha}\supset E_{\beta}$，故 $\overline{\bigcup_{\alpha}E_{\alpha}}\supset\overline{E_{\beta}}$。

*(2) 的证明.* 由 $A\cap B\subset A$ 得 $\overline{A\cap B}\subset\overline{A}$，同理含于 $\overline{B}$。

*严格性.* 在 $\mathbb{R}$ 中取 $A=(0,1)$、$B=(1,2)$：$A\cap B=\varnothing$，左边是空集，而 $\overline{A}\cap\overline{B}=\{1\}$。

**为什么这一对值得记.** (1) 没有有限性限制；(2) 有——而且把交换成有限的，等号依然不成立，所以交根本不可交换。而 (2) 的严格性正是分离集那件事的根源：2.45 要求 $A\cap\overline{B}$ 与 $\overline{A}\cap B$ 都空，这比 $A\cap B=\varnothing$ 更强，恰恰因为闭包可以在两个集合不相交的地方相遇。
:::
:::


## 7. 五行复习 / Five lines to keep


::: {.callout .note head="复习卡 / Review card"}
::: {.bi}
1. $\overline{E}=E\cup E'$ — closure is "the set plus its limit points".
2. $\overline{E}$ is closed, and it is the **smallest** closed set containing $E$; this minimality (2.27(c)) is what every computation uses.
3. $E$ closed $\iff\overline{E}=E\iff E^{c}$ open $\iff$ every limit point of $E$ lies in $E$.
4. $\overline{\bigcup}=\bigcup\overline{\phantom{E}}$ (any family); $\overline{\bigcap}\subset\bigcap\overline{\phantom{E}}$ (strictly, even for two sets).
5. On $\mathbb{R}$: $\sup E\in\overline{E}$ (2.28) — the only place completeness enters, and the step 2.47 spends.
=== 
1. $\overline{E}=E\cup E'$——闭包 = 自己 + 极限点。
2. $\overline{E}$ 闭，且是含 $E$ 的**最小**闭集；干活的全是这条最小性（2.27(c)）。
3. $E$ 闭 $\iff\overline{E}=E\iff E^{c}$ 开 $\iff E$ 的每个极限点都在 $E$ 里。
4. $\overline{\bigcup}=\bigcup\overline{\phantom{E}}$（任意族）；$\overline{\bigcap}\subset\bigcap\overline{\phantom{E}}$（即使两个集合也可能严格）。
5. 在 $\mathbb{R}$ 上：$\sup E\in\overline{E}$（2.28）——完备性唯一的入口，也是 2.47 花掉的那一步。
:::
:::


## 8. 自测 / Self-check


::: {.callout .note head="自测：五问 / Five questions"}
::: {.bi}
1. Prove $\overline{A\cup B}=\overline{A}\cup\overline{B}$ without quoting 2.24, using only 2.27(c).
2. Give $A,B$ with $\overline{A\cap B}\subsetneq\overline{A}\cap\overline{B}$ and identify the point that the closures add.
3. Why does 2.20 need the minimum of finitely many positive numbers, and what fails if $E$ is replaced by a set with infinitely many points in the neighborhood? (Answer: nothing fails; the point of the finite minimum is that it is positive.)
4. Show that in $\mathbb{Q}$ the set $\{q:q^{2}<2\}$ has no supremum, and state which line of 2.28's proof breaks.
5. Where does 2.27(b) get used in the proof of 2.47, and in which direction?
=== 
1. 不用 2.24，只用 2.27(c)，证明 $\overline{A\cup B}=\overline{A}\cup\overline{B}$。
2. 举出 $A,B$ 使 $\overline{A\cap B}\subsetneq\overline{A}\cap\overline{B}$，并指出闭包多出来的那个点是哪一个。
3. 2.20 为什么需要"有限个正数的最小值"，若邻域里有 $E$ 的无穷多点，哪一步会坏？（答：不会坏；有限最小值的用处只在于它为正。）
4. 证明在 $\mathbb{Q}$ 中 $\{q:q^{2}<2\}$ 没有上确界，并指出 2.28 证明的哪一行崩掉。
5. 2.27(b) 在 2.47 的证明里用在哪里，用的哪个方向？
:::
:::


## 9. 关联 / See also


::: {.callout .note head="前后篇 / Where this sits"}
::: {.bi}
- [1102 度量空间与紧致性](1102-度量空间与紧致性.html): the survey that first passes over 2.18–2.30; this note is the close reading of the closure half.
- [1105 紧集与连通](1105-紧集-Rudin-对照读.html): the companion note; its §5 uses 2.28 and its §6 uses 2.45–2.47, both of which depend on 2.26–2.27 quoted here.
- [1101 实数完备性与数列](1101-实数完备性与数列.html): where $\sup$ comes from; 2.28 is the point where that completeness turns into topology.
=== 
- [1102 度量空间与紧致性](1102-度量空间与紧致性.html)：第一次通读 2.18–2.30 的那篇综述；本篇是其中闭包部分的精读。
- [1105 紧集与连通](1105-紧集-Rudin-对照读.html)：姊妹篇；它的 §5 用 2.28、§6 用 2.45–2.47，两者都依赖本篇引的 2.26–2.27。
- [1101 实数完备性与数列](1101-实数完备性与数列.html)：$\sup$ 从哪来；2.28 正是把完备性换成拓扑的那一步。
:::
:::
