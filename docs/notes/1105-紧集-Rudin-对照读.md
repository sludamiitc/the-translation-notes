---
id: 1105
title: 紧集与连通：Rudin §2.31–2.47 对照读
topics: [analysis]
sources: ["Rudin《Principles of Mathematical Analysis》3rd §2.31–§2.47（书页 33–39）", "中文版对照：机械工业出版社《数学分析原理》（译文问题见 §7）"]
lang: zh-en
status: 完成
chapter: 分析
prereq: [1101, 1102]
---


::: {.callout .abstract head="本篇讲什么 / What this note covers"}
::: {.bi}
Rudin §2.31–§2.44 is where Chapter 2 stops describing topology and starts using it. Fourteen numbered items carry compactness from a definition ("every open cover contains a finite subcover") to the two theorems the rest of the book runs on: Heine–Borel (in $\mathbb{R}^{k}$, compact $=$ closed and bounded) and Weierstrass (a bounded infinite set in $\mathbb{R}^{k}$ has a limit point). In between sit the four lemmas every later proof quotes: compact sets are closed (2.34), closed subsets of compact sets are compact (2.35), a family of compact sets whose finite subfamilies all have nonempty intersection has nonempty intersection (2.36), and an infinite subset of a compact set has a limit point inside it (2.37). Chapter 2 ends with perfect sets and the Cantor set (2.43–2.44), and then with the chapter's other half: connected sets (2.45–2.47), read in §6. This note reads all of it side by side, records what breaks when each hypothesis is dropped, and ties the finiteness to what comes later: extreme values, uniform continuity, tightness, and uniform convergence on compacta.
=== 
Rudin 的 §2.31–§2.44 是第 2 章从"描述拓扑"转向"使用拓扑"的地方。十四个编号条目把紧性从一条定义（"每个开覆盖都含有一个有限子覆盖"）推到全书后面都要用的两条定理：Heine–Borel（在 $\mathbb{R}^{k}$ 中，紧 $=$ 有界且闭）与 Weierstrass（$\mathbb{R}^{k}$ 中的有界无限集必有极限点）。夹在中间的是四条被后来每一个证明反复引用的引理：紧集是闭的（2.34）；紧集的闭子集是紧的（2.35）；一族紧集若任意有限子族之交非空，则全族之交非空（2.36）；紧集的无限子集在紧集内部有极限点（2.37）。第 2 章以完全集与 Cantor 集收尾（2.43–2.44），再往后的半章是连通集（2.45–2.47），收在 §6。本篇逐条对照，记下"每条假设去掉会怎样"，并把这种有限性与后面的东西接起来：取极值、一致连续、胎紧、以及在紧集上的一致收敛。
:::
:::


## 0. 编号核对与前置 / Numbering check and prerequisites


::: {.callout .warning head="编号勘误：2.42、2.43、2.44 到底是什么 / Erratum: what 2.42–2.44 actually say"}
::: {.bi}
A widely circulated outline of this section labels 2.42 as "a continuous function on a compact set attains its extrema" and 2.43–2.44 as "the distance from a point to a compact set, and between two compact sets, is attained". Checked against the PDF (PDF pages 45–49, book pages 33–37), that is not what the text says. **2.42** is Weierstrass' limit-point theorem (every bounded infinite subset of $\mathbb{R}^{k}$ has a limit point in $\mathbb{R}^{k}$). **2.43** says every nonempty perfect set in $\mathbb{R}^{k}$ is uncountable. **2.44** constructs the Cantor set. The extreme-value theorem is **Theorem 4.16**, and distance attainment is a corollary of 4.16 that this chapter never states separately.

This note follows the original numbering, and adds the downstream results where they belong: 4.14–4.16 in §4.5, together with the two Chapter-4 definitions they rest on (4.5 continuity, 4.8 open preimages); distance attainment in §5.3. It also reads one section past the brief — 2.45–2.47 on connectedness, in §6 — because the outline stopped at 2.44 and left the other half of the chapter unread.
=== 
流传的提纲把 2.42 记成"紧集上连续函数取到极值"，把 2.43–2.44 记成"点到紧集、两紧集之间的距离可达"。核对 PDF（PDF 第 45–49 页，书页 33–37）后，原文不是这样：**2.42** 是 Weierstrass 极限点定理（$\mathbb{R}^{k}$ 中每个有界无限子集在 $\mathbb{R}^{k}$ 中有极限点）；**2.43** 说 $\mathbb{R}^{k}$ 中非空完全集不可数；**2.44** 构造 Cantor 集。取极值定理是**定理 4.16**；距离可达是 4.16 的推论，本章并没有单列。

本篇按原文编号走，再把下游结论放到该放的位置：4.14–4.16 放在 §4.5，连同它们依赖的两条第 4 章定义（4.5 连续、4.8 开集原像）一并给出；距离可达放在 §5.3。此外多读了一节——2.45–2.47 的连通集，放在 §6——因为提纲停在 2.44，把这一章的另一半留在外面了。
:::
:::


::: {.callout .note head="前置 / Prerequisites"}
::: {.bi}
- [1101 实数完备性与数列](1101-实数完备性与数列.html): $\sup/\inf$, the least-upper-bound property, Cauchy sequences. Theorem 2.38 and hence 2.39–2.41 rest on the existence of $\sup$; nothing else in this note uses completeness.
- [1102 度量空间与紧致性](1102-度量空间与紧致性.html): open and closed sets, closures, limit points, and the first pass over 2.31–2.41. This note is the close reading of that section; 1102 is the survey.
- Continuity is a Chapter-4 notion, defined at 4.5 and recast at 4.8. Both are quoted in the prerequisite box of §4.5, so that 4.14–4.16 and the distance argument of §5.3 do not arrive out of nowhere.
- Reading order: §2 (definitions) → §3 (2.33–2.38) → §4.1–4.4 (2.39–2.42) in one sitting; §4.5 is a forward reference and can be skipped on the first pass; §5 stands alone; §6 (connectedness) also stands alone and needs nothing from §3–§5; §7–§8 are for when the Chinese edition starts to grate; §9 is the bridge to probability and rendering.
=== 
- [1101 实数完备性与数列](1101-实数完备性与数列.html)：$\sup/\inf$、上确界性质、Cauchy 列。定理 2.38 以及由它推出的 2.39–2.41 全靠 $\sup$ 的存在性；本篇别处不再用完备性。
- [1102 度量空间与紧致性](1102-度量空间与紧致性.html)：开集与闭集、闭包、极限点，以及 2.31–2.41 的第一遍通读。那一篇是巡视，本篇是逐句精读。
- 连续是第 4 章的概念，定义在 4.5、改写成开集原像在 4.8。两条都抄在 §4.5 的前置框里，好让 4.14–4.16 与 §5.3 的距离论证不至于凭空冒出来。
- 读法：§2（定义）→ §3（2.33–2.38）→ §4.1–4.4（2.39–2.42）一口气读完；§4.5 是前瞻，第一遍可以跳过；§5 可以独立读；§6（连通集）也可以独立读，不依赖 §3–§5；§7–§8 是"中译本开始硌人"时用的；§9 是通往概率与渲染的桥。
:::
:::


## 0.5 体例与页码对照 / Conventions and page map

::: {.callout .note head="体例：四种文字，一眼分清 / Four kinds of text, and how to tell them apart"}
::: {.bi}
**① Rudin's text.** A callout of type `.theorem` `.definition` or `.example` whose head **begins with a Rudin number** ($2.31$, $4.16$, $\dots$) contains the book's statement and proof. The English side is Rudin's wording, normalised only typographically ($\tfrac12$, $\cup\cdots\cup$, ``the complement of $K$'' in place of $K^{c}$); nothing is added to a statement.

**② My translation.** The right-hand column of every side-by-side block is mine — even where the content is Rudin's. A translation is not a second original: if a sentence there reads oddly, compare it with the left column before blaming Rudin.

**③ My commentary.** Callout heads that begin with 阐释 · 译注 · 反例 · 问题一–五 · 自测 · 命题（自建）· 8.x are written by me. Inside them, bold lead-ins (**机制**, **去掉紧性**, **用在哪**, **更好的写法**, **This is the part that matters**) mark my claims.

**④ Editorial glosses.** In a book-headed callout, whatever sits inside （$\dots$ / $\dots$） **after** the number is my one-line gloss, not Rudin's title: in ``2.34 定理（紧 $\Rightarrow$ 闭）'' the words "Compact subsets of metric spaces are closed" are his, the arrow is mine.

Anything I constructed myself carries （自建） in its head; at present that is one item, the distance-attainment proposition in §5.3.
=== 
**① Rudin 的原文。** 类型为 `.theorem` `.definition` `.example`、且标题**以 Rudin 的编号开头**（$2.31$、$4.16$……）的框，装的是书上的陈述与证明。英文侧是 Rudin 的措辞，只做过排版性规范化（$\tfrac12$、$\cup\cdots\cup$、用"$K$ 的余集"代替 $K^{c}$），陈述本身没有加料。

**② 我的译文。** 每个并排块右边那一栏都是我写的——即使内容属于 Rudin。译文不是第二份原文：那里读着别扭时，先对照左栏，再决定是不是 Rudin 的问题。

**③ 我的评注。** 标题以 阐释 · 译注 · 反例 · 问题一–五 · 自测 · 命题（自建）· 8.x 开头的框，是我写的。框内的粗体小标题（**机制**、**去掉紧性**、**用在哪**、**更好的写法**）标出我的论断。

**④ 括号副题。** 书稿框里，编号**之后**括号（$\dots$ / $\dots$）中的内容是我加的提要，不是 Rudin 的标题：``2.34 定理（紧 $\Rightarrow$ 闭）'' 里，"度量空间的紧子集是闭集"是他的，那个箭头是我的。

凡我自己构造的内容，标题一律写（自建）；目前只有 §5.3 的距离可达命题一条。
:::
:::


::: {.callout .note head="逐条回原文核：编号 → PDF 页 → 本篇节号 / Check every claim against the PDF"}
::: {.bi}
Nothing here asks to be taken on faith. The PDF in `library/books/` (the retyped third edition) carries 2.31–2.44 on **PDF pages 45–49**, book pages 33–37; the correspondence is fixed and can be checked line by line.
=== 
本篇不要求任何"信我"。`library/books/` 里那本重排第三版，2.31–2.44 落在 **PDF 第 45–49 页**（书页 33–37）；对应关系是固定的，可以逐行回核。
:::

| 编号 / Item | PDF 页 | 本篇节号 |
|---|---|---|
| 2.18 极限点、孤立点、闭、完全（定义层） | p41（书 29） | §5 开头 |
| 2.31 开覆盖、2.32 紧 | p45 | §2 |
| 2.33 相对紧 | p45 | §3.1 |
| 2.34 紧 $\Rightarrow$ 闭、2.35 闭子集、2.36 有限交性质 | p46 | §3.2–§3.4 |
| 2.37 极限点、2.38 递减区间、2.39 嵌套 $k$-方体、2.40 方体紧 | p47 | §3.5–§3.6、§4.1–§4.2 |
| 2.41 Heine–Borel | p48 | §4.3 |
| 2.42 Weierstrass、2.43 完全集不可数、2.44 Cantor 集 | p49–50（书 37–38） | §4.4、§5.1–§5.2 |
| 2.45 分离与连通、2.46 注 | p50–51（书 38–39） | §6 |
| 2.47 连通的实轴子集恰是区间 | p51（书 39） | §6 |
| 4.5 连续的定义、4.8 开集原像（Ch.4，本节外） | p90–91（书 78–79） | §4.5 前置 |
| 4.14 连续像紧、4.15 有界闭、4.16 取极值（Ch.4，本节外） | p93–94（书 81–82） | §4.5、§5.3 |
:::


## 1. 一句话直觉 / Intuition


::: {.callout .remark head="紧 = 一种伪装成拓扑条件的有限性 / Compactness is a finiteness condition in disguise"}
::: {.bi}
An open cover records only local information: every point of $K$ sits inside some member of the family, and each member knows nothing about the points far away. Compactness says that finitely many of those local witnesses already suffice for all of $K$. Everything compactness is good for comes from that single word **finite**. A minimum of finitely many positive numbers is positive; a maximum over finitely many indices exists; finitely many $\varepsilon$'s can be minimized. Every "uniform" statement in analysis is a statement obtained this way: local data, finitely many witnesses, one global constant.
=== 
开覆盖记的只是局部信息：$K$ 的每个点落在族中某个成员里，而每个成员对远处的点一无所知。紧性说的是：这些局部见证里，**有限多个**就已经够覆盖整个 $K$ 了。紧性的一切用处都来自"有限"这两个字：有限多个正数的最小值还是正的；有限多个指标上的最大值存在；有限多个 $\varepsilon$ 可以取最小。分析里每一条"一致"的结论都是这样得来的——局部数据、有限个见证、一个整体常数。
:::

::: {.bi}
The counterintuitive part is the equivalence in $\mathbb{R}^{k}$. There, compact $=$ closed and bounded (2.41), so one is tempted to read "compact" as a complicated name for "closed and bounded". That equivalence is a luxury of finite dimension plus completeness, and it fails the moment either is missing: $\mathbb{Q}\cap[0,1]$ is closed and bounded inside $\mathbb{Q}$ and is not compact; the closed unit ball of an infinite-dimensional Hilbert space is closed and bounded and is not compact. Compactness itself, unlike boundedness, survives a change of ambient space (2.33) — which is precisely why it can be exported to function spaces, where "bounded" means nothing until a metric is chosen.
=== 
反直觉的地方在 $\mathbb{R}^{k}$ 里那条等价上。在那里紧 $=$ 有界且闭（2.41），于是很容易把"紧"读成"有界闭"的一个复杂别名。这条等价是"有限维 $+$ 完备"给的福气，缺一样就崩：$\mathbb{Q}\cap[0,1]$ 在 $\mathbb{Q}$ 里既闭又有界，却不紧；无限维 Hilbert 空间的闭单位球既闭又有界，也不紧。而紧性本身——不像有界性——在换环境空间时保持不变（2.33），这正是它能被搬到函数空间去的原因：在那里，不选定度量，"有界"根本没有意义。
:::

::: {.bi}
For a reader coming from Durrett, keep one slogan: compactness is what turns "for each $n$ there is an $\varepsilon_{n}$" into "one $\varepsilon$ works for all". That is uniform continuity (4.19), it is the extraction of a convergent subsequence from a bounded sequence, and, after mass is prevented from escaping to infinity, it is tightness of a family of probability measures.
=== 
对从 Durrett 过来的人，记住一句口号：紧性就是把"对每个 $n$ 存在一个 $\varepsilon_{n}$"变成"一个 $\varepsilon$ 对所有情形都管用"的那件东西。它是一致连续（4.19），是从有界序列里抽出收敛子列，也是——在阻止质量逃向无穷之后——一族概率测度的胎紧性。
:::
:::


::: {.callout .note head="三种说法在度量空间里等价 / Three equivalent readings in a metric space"}
::: {.bi}
In a metric space the following are equivalent, and each proof direction has its own use: (i) $K$ is compact in the sense of 2.32 (open covers); (ii) every infinite subset of $K$ has a limit point in $K$ (2.41(c), the form used by 2.37 and 2.42); (iii) every sequence in $K$ has a subsequence converging to a point of $K$ (sequentially compact). (i) $\Rightarrow$ (ii) is 2.37; (ii) $\Rightarrow$ (i) is Exercise 2.26 and is the only one that needs work; (ii) $\Leftrightarrow$ (iii) is the usual Bolzano–Weierstrass argument. Probability uses (iii): tightness produces convergent subsequences, not finite subcovers.
=== 
在度量空间里下面三件事等价，每个方向各有各的用处：(i) 2.32 意义下的紧（开覆盖）；(ii) $K$ 的每个无限子集在 $K$ 中有极限点（即 2.41(c)，2.37 与 2.42 用的就是这种形式）；(iii) $K$ 中每个序列都有收敛到 $K$ 中某点的子列（列紧）。(i) $\Rightarrow$ (ii) 是 2.37；(ii) $\Rightarrow$ (i) 是习题 2.26，也是唯一需要费力气的一步；(ii) $\Leftrightarrow$ (iii) 就是通常的 Bolzano–Weierstrass 论证。概率论用的是 (iii)：胎紧给出的是收敛子列，而不是有限子覆盖。
:::
:::


## 2. 定义层（2.31–2.32）/ The definitions


::: {.callout .note head="记号与术语 / Notation and terms"}
| 符号 / Notation | 读法 / Reading | 容易踩的坑 / Trap |
|---|---|---|
| $E\subset Y$ | $E$ 包含于 $Y$ | Rudin 的 $\subset$ 是"包含于或等于"，全书不用 $\subseteq$；不要读成真包含 |
| $\{G_{\alpha}\}$ | 一族开集，$\alpha$ 跑遍某个指标集 $A$ | 花括号在这里是"族"，不是"把元素列出来"；$A$ 可以不可数 |
| $E\subset\bigcup_{\alpha}G_{\alpha}$ | 全族之并盖住 $E$ | 并集指标集可以不可数，要紧的是**子**族能取有限 |
| $K$ | 一个集合 | 2.33 之后，才可以把它当成度量空间本身 |
:::


::: {.callout .definition head="2.31 定义（开覆盖 / Open cover）"}
::: {.bi}
**2.31 Definition.** By an open cover of a set $E$ in a metric space $X$ we mean a collection $\{G_{\alpha}\}$ of open subsets of $X$ such that $E\subset\bigcup_{\alpha}G_{\alpha}$.
=== 
**2.31 定义.** 设 $E$ 是度量空间 $X$ 中的一个集合。$E$ 的一个**开覆盖**指的是 $X$ 的一族开子集 $\{G_{\alpha}\}$，满足
$$E\subset\bigcup_{\alpha}G_{\alpha}.$$
:::
:::


::: {.callout .remark head="译注一：开集是“$X$ 的”，不是“$E$ 的” / Where the open sets live"}
::: {.bi}
The words "open subsets of $X$" carry real weight. The family is not required to consist of sets that are open relative to $E$; it is a family drawn from the topology of the ambient space. This is exactly the point that 2.33 will neutralize: whether you test covers by sets open in $X$ or by sets open in a subspace $Y\supset K$ gives the same answer. Until 2.33 is proved, do not silently switch.
=== 
"$X$ 的开子集"这几个字是有分量的：族里的成员不要求相对于 $E$ 开，而是从环境空间的拓扑里取的。这正是 2.33 要消掉的那个差别：用 $X$ 中的开集去检验覆盖，和用子空间 $Y\supset K$ 中的开集去检验，结论一样。在 2.33 证完之前，别悄悄把两者换掉。
:::

::: {.bi}
Also note the direction of the inclusion, $E\subset\bigcup_{\alpha}G_{\alpha}$, and not the other way round: a cover may be far larger than $E$. Covering is a one-sided relation, which is why "subcover" is about throwing members away, not about shrinking sets.
=== 
还要注意包含的方向是 $E\subset\bigcup_{\alpha}G_{\alpha}$，不是反过来：覆盖可以比 $E$ 大得多。"覆盖"是单向关系，所以"子覆盖"说的是**扔掉成员**，而不是把集合缩小。
:::
:::


::: {.callout .definition head="2.32 定义（紧 / Compact）"}
::: {.bi}
**2.32 Definition.** A subset $K$ of a metric space $X$ is said to be **compact** if every open cover of $K$ contains a finite subcover.

More explicitly, this requirement is that if $\{G_{\alpha}\}$ is an open cover of $K$, then there are finitely many indices $\alpha_{1},\dots,\alpha_{n}$ such that
$$K\subset G_{\alpha_{1}}\cup\cdots\cup G_{\alpha_{n}}.$$
=== 
**2.32 定义.** 度量空间 $X$ 的子集 $K$ 叫做**紧的**，如果 $K$ 的每个开覆盖都含有一个有限子覆盖。

说得更明确一些：对 $K$ 的任意开覆盖 $\{G_{\alpha}\}$，都存在有限多个指标 $\alpha_{1},\dots,\alpha_{n}$，使得
$$K\subset G_{\alpha_{1}}\cup\cdots\cup G_{\alpha_{n}}.$$
:::
:::


::: {.callout .remark head="译注二：证明不紧只需一个覆盖，证明紧要处理所有覆盖 / One cover to refute, all covers to prove"}
::: {.bi}
The quantifier structure is the whole definition, so write it out once and keep it:

$$K\ \text{compact}\iff \forall\{G_{\alpha}\}\ \text{open cover of } K\ \ \exists\,\alpha_{1},\dots,\alpha_{n}:\ K\subset G_{\alpha_{1}}\cup\cdots\cup G_{\alpha_{n}}.$$

To **refute** compactness you exhibit one cover with no finite subcover — that is the only technique §8 uses. To **prove** compactness you must start from an arbitrary cover, which is why every proof in §3 and §4 begins with "let $\{G_{\alpha}\}$ be an open cover of $K$" and then manufactures finitely many indices out of the hypotheses.
=== 
整个定义就是它的量词结构，写一次记住：

$$K\ \text{紧}\iff \text{对 } K \text{ 的任意开覆盖 } \{G_{\alpha}\},\ \text{存在 } \alpha_{1},\dots,\alpha_{n} \text{ 使 } K\subset G_{\alpha_{1}}\cup\cdots\cup G_{\alpha_{n}}.$$

要**推翻**紧性，只需拿出一个没有有限子覆盖的覆盖——§8 的反例全是这么造的。要**证明**紧性，必须从任意给定的覆盖出发，所以 §3、§4 里每个证明都以"设 $\{G_{\alpha}\}$ 是 $K$ 的开覆盖"开头，再用假设造出有限多个指标。
:::
:::


::: {.callout .note head="2.32 之后的三句话 / The three remarks Rudin attaches to 2.32"}
::: {.bi}
Rudin adds three comments, and each one is load-bearing. (i) "It is clear that every finite set is compact" — a finite set needs at most one member per point. (ii) "The existence of a large class of infinite compact sets in $\mathbb{R}^{k}$ will follow from Theorem 2.41" — this is the promise that 2.41 pays off; the whole difficulty of §4 is that producing infinite compact sets *from the definition* is hopeless. (iii) Openness and closedness depend on the ambient space, but compactness does not — that is Theorem 2.33.
=== 
Rudin 在 2.32 后面加了三句话，每一句都承重。(i)"每个有限集显然紧"——每个点配一个成员就够了。(ii)"$\mathbb{R}^{k}$ 中存在很大一类无限紧集，这一点将见于定理 2.41"——这是 2.41 要兑现的承诺；§4 的全部困难就在于：想**从定义出发**造出无限紧集是没有指望的。(iii) 开与闭依赖于环境空间，紧性不依赖——这就是定理 2.33。
:::
:::


## 3. 六个定理（2.33–2.38）/ The six theorems


### 3.1 定理 2.33：紧性不看环境 / Compactness is intrinsic


::: {.callout .theorem head="2.33 定理（相对紧性 / Compact relative to a subspace）"}
::: {.bi}
**2.33 Theorem.** Suppose $K\subset Y\subset X$. Then $K$ is compact relative to $X$ if and only if $K$ is compact relative to $Y$.

By virtue of this theorem we are able, in many situations, to regard compact sets as metric spaces in their own right, without paying any attention to any embedding space. In particular, although it makes little sense to talk of open spaces, or of closed spaces (every metric space $X$ is an open subset of itself, and is a closed subset of itself), it does make sense to talk of compact metric spaces.
=== 
**2.33 定理.** 设 $K\subset Y\subset X$。则 $K$ 相对于 $X$ 紧，当且仅当 $K$ 相对于 $Y$ 紧。

靠这条定理，很多场合下我们可以把紧集**本身**当成度量空间来看，完全不必管它被放在哪个环境里。具体说：谈"开空间"或"闭空间"没什么意思（每个度量空间 $X$ 都是自己的开子集，也是自己的闭子集），但谈"紧度量空间"是有意思的。
:::
:::


::: {.callout .remark head="阐释：证明只用了一步，但那一步是 2.30 / Hypothesis check and counterexample"}
::: {.bi}
**Proof in one line.** Sets open relative to $Y$ are exactly traces $Y\cap G$ of sets $G$ open in $X$ (Theorem 2.30). Replace each member of a $Y$-cover by its $X$-witness, extract finitely many by compactness in $X$, intersect back with $Y$: done. The converse is the same computation read right to left.

**Drop what?** Drop "$K\subset Y$" and the phrase "compact relative to $Y$" has no meaning; but the substantive requirement is that $Y$ carries the **restricted metric**. Same set, different metric, different answer: $\mathbb{R}$ with the discrete metric has $[0,1]$ closed and bounded and *not* compact, whereas with the euclidean metric it is compact by 2.41.

**Why it matters.** "Open relative to $Y$ but not open in $X$" really happens (in $Y=[0,1]$, the set $(1/2,1]$), and "closed in $Y$ but not in $X$" happens too ($\mathbb{Q}\cap[0,1]$ is closed in $\mathbb{Q}$, not in $\mathbb{R}$). Compactness is the one of the three that never changes. That is what licenses the phrase "compact metric space" in Chapters 3, 4, 7 and 11.
=== 
**证明一行.** 相对于 $Y$ 开的集，恰好是 $X$ 中开集 $G$ 的迹 $Y\cap G$（定理 2.30）。把 $Y$-覆盖的每个成员换成它在 $X$ 中的见证，用 $X$ 中的紧性取出有限个，再与 $Y$ 取交：完事。反方向是同一个算式倒着读。

**去掉什么会坏？** 去掉"$K\subset Y$"，"相对于 $Y$ 紧"这句话就没有意义了；但实质条件是 $Y$ 带的是**限制度量**。同一个集合、换一个度量、答案就变：$\mathbb{R}$ 配离散度量时，$[0,1]$ 既闭又有界却**不**紧；配欧氏度量时按 2.41 是紧的。

**为什么重要.** "相对于 $Y$ 开而在 $X$ 中不开"是真会发生的（在 $Y=[0,1]$ 里，$(1/2,1]$ 就是），"在 $Y$ 中闭而在 $X$ 中不闭"也会发生（$\mathbb{Q}\cap[0,1]$ 在 $\mathbb{Q}$ 中闭，在 $\mathbb{R}$ 中不闭）。三者之中只有紧性永远不变。正是这一点，让第 3、4、7、11 章可以放心地说"紧度量空间"。
:::
:::


### 3.2 定理 2.34：紧的集合是闭的 / Compact sets are closed


::: {.callout .theorem head="2.34 定理（紧 $\Rightarrow$ 闭 / Compact subsets are closed）"}
::: {.bi}
**2.34 Theorem.** Compact subsets of metric spaces are closed.

*Proof.* Let $K$ be a compact subset of a metric space $X$. We shall prove that the complement of $K$ is open. Suppose $p\in X$, $p\notin K$. If $q\in K$, let $V_{q}$ and $W_{q}$ be neighborhoods of $p$ and $q$, respectively, of radius less than $\tfrac12 d(p,q)$. Since $K$ is compact, there are finitely many points $q_{1},\dots,q_{n}$ in $K$ such that
$$K\subset W_{q_{1}}\cup\cdots\cup W_{q_{n}}=W.$$
If $V=V_{q_{1}}\cap\cdots\cap V_{q_{n}}$, then $V$ is a neighborhood of $p$ which does not intersect $W$.
=== 
**2.34 定理.** 度量空间的紧子集是闭集。

*证明.* 设 $K$ 是度量空间 $X$ 的紧子集，要证 $K$ 的余集是开集。取 $p\in X$，$p\notin K$。对每个 $q\in K$，取 $V_{q}$、$W_{q}$ 分别为 $p$、$q$ 的邻域，半径都小于 $\tfrac12 d(p,q)$。因 $K$ 紧，$K$ 中有有限多个点 $q_{1},\dots,q_{n}$ 使
$$K\subset W_{q_{1}}\cup\cdots\cup W_{q_{n}}=W.$$
令 $V=V_{q_{1}}\cap\cdots\cap V_{q_{n}}$，则 $V$ 是 $p$ 的邻域，且与 $W$ 不相交。于是 $V\subset K^{c}$，$p$ 是 $K^{c}$ 的内点，定理得证。
:::
:::


::: {.callout .remark head="阐释：证明里藏着 Hausdorff，去掉紧只剩单向 / What the proof really uses"}
::: {.bi}
**The mechanism.** For each $q$ you split the distance $d(p,q)$ in half; compactness then lets you do this splitting for **all** $q$ at once, and the finite intersection $V$ of the $p$-neighbourhoods is still a neighbourhood of $p$. Two ingredients: a metric (so that $\tfrac12 d(p,q)>0$) and finiteness (so that a finite intersection of open balls is open and nonempty).

**Drop compactness.** The implication reverses nowhere: $[0,\infty)$ is closed in $\mathbb{R}$ and not compact; $\mathbb{R}$ itself is closed and not compact. Closedness of $K$ says nothing about covers.

**Drop the metric.** In a general topological space 2.34 is false. In the cofinite topology on an infinite set, every subset is compact, while the closed sets are only the finite sets and the whole space: an infinite proper subset is compact and not closed. The metric is doing the work of the Hausdorff separation axiom. Rudin never leaves metric spaces, so 2.34 is safe — but the reason it is safe is worth knowing before you meet non-Hausdorff quotients.

**Where it is used.** 2.41(b) $\Rightarrow$ (a), 4.17 (a continuous bijection on a compact space has continuous inverse), and every "compact $\Rightarrow$ closed" step in the weak-convergence arguments of Chapter 11.
=== 
**机制.** 对每个 $q$ 把距离 $d(p,q)$ 对半分；紧性让你能**一次性**对所有 $q$ 完成这次对半分，而 $p$ 的邻域的**有限**交仍是 $p$ 的邻域。两个部件：度量（保证 $\tfrac12 d(p,q)>0$）与有限性（保证有限个开球的交仍开且非空）。

**去掉紧性.** 反方向一处也不成立：$[0,\infty)$ 在 $\mathbb{R}$ 中闭而不紧；$\mathbb{R}$ 本身闭而不紧。"$K$ 闭"对覆盖什么都没说。

**去掉度量.** 在一般拓扑空间里 2.34 是假的。无限集上的余有限拓扑中每个子集都紧，而闭集只有有限集与全集：一个无限的真正子集紧而不闭。度量的作用等价于 Hausdorff 分离公理。Rudin 不离开度量空间，所以 2.34 安全——但"为什么安全"值得在遇到非 Hausdorff 商空间之前就想清楚。

**用在哪.** 2.41 的 (b) $\Rightarrow$ (a)、4.17（紧空间上的连续双射其逆连续），以及第 11 章弱收敛论证里每一步"紧 $\Rightarrow$ 闭"。
:::
:::


### 3.3 定理 2.35：紧集里的闭块还是紧的 / Closed subsets of compact sets


::: {.callout .theorem head="2.35 定理与推论（把余集加进覆盖再扔掉 / Adjoin the complement, then discard it）"}
::: {.bi}
**2.35 Theorem.** Closed subsets of compact sets are compact.

*Proof.* Suppose $F\subset K\subset X$, $F$ is closed (relative to $X$), and $K$ is compact. Let $\{V_{\alpha}\}$ be an open cover of $F$. If $F^{c}$ is adjoined to $\{V_{\alpha}\}$, we obtain an open cover $\Omega$ of $K$. Since $K$ is compact, there is a finite subcollection $\Phi$ of $\Omega$ which covers $K$, and hence $F$. If $F^{c}$ is a member of $\Phi$, we may remove it from $\Phi$ and still retain an open cover of $F$.

**Corollary.** If $F$ is closed and $K$ is compact, then $F\cap K$ is compact.
=== 
**2.35 定理.** 紧集的闭子集是紧集。

*证明.* 设 $F\subset K\subset X$，$F$（相对于 $X$）闭，$K$ 紧。取 $F$ 的任一开覆盖 $\{V_{\alpha}\}$。把 $F^{c}$ 添进 $\{V_{\alpha}\}$，得到 $K$ 的一个开覆盖 $\Omega$。因 $K$ 紧，$\Omega$ 有有限子族 $\Phi$ 覆盖 $K$，从而覆盖 $F$。若 $F^{c}$ 是 $\Phi$ 的成员，把它从 $\Phi$ 里去掉，剩下的仍然覆盖 $F$。于是 $\{V_{\alpha}\}$ 的有限子族覆盖 $F$。

**推论.** 若 $F$ 闭、$K$ 紧，则 $F\cap K$ 紧。
:::
:::


::: {.callout .remark head="阐释：三个反例各去掉一条 / Three counterexamples, one per hypothesis"}
::: {.bi}
**Why the trick works.** $F^{c}$ is open precisely because $F$ is closed, and it costs nothing: if the finite subcover happens to use it, throw it away, because $F$ never needed it in the first place. The proof is a template for "adjoin the complement, then discard": 2.36 uses the same move on the family $\{K_{\alpha}^{c}\}$.

**Drop "closed".** Take $F=(0,1)\subset K=[0,1]$: $K$ is compact, $F$ is not. The single cover $\{(1/n,1):n\ge2\}$ of $F$ has no finite subcover.

**Drop "compact" in the ambient set.** Take $F=[0,\infty)\subset\mathbb{R}$: $F$ is closed in $\mathbb{R}$ and not compact. Closedness is inherited by subsets and says nothing about covers.

**Drop either hypothesis in the corollary.** $F=\mathbb{Q}\cap[0,1]$ is closed in $\mathbb{Q}$ but not compact, so the corollary fails with $K=\mathbb{Q}\cap[0,1]$. With $F$ closed and $K$ non-compact, take $F=K=[0,\infty)$.

**Where it is used.** 2.41: if $E$ is closed and bounded then $E$ lies in a $k$-cell $I$, which is compact by 2.40, so $E$ is compact by 2.35. This is the entire proof of Heine–Borel in one line.
=== 
**为什么这个技巧成立.** $F^{c}$ 开，正因为 $F$ 闭；而且它不要钱：如果有限子覆盖恰好用到了它，扔掉即可，因为 $F$ 本来就不需要它。这个"添余集、再扔掉"的模板在 2.36 里又用了一次（对族 $\{K_{\alpha}^{c}\}$）。

**去掉"闭".** 取 $F=(0,1)\subset K=[0,1]$：$K$ 紧，$F$ 不紧。覆盖 $\{(1/n,1):n\ge2\}$ 就没有有限子覆盖。

**去掉环境集的紧性.** 取 $F=[0,\infty)\subset\mathbb{R}$：$F$ 在 $\mathbb{R}$ 中闭，却不紧。闭性对子集可继承，对覆盖什么也没说。

**推论里去掉任一条.** $F=\mathbb{Q}\cap[0,1]$ 在 $\mathbb{Q}$ 中闭而不紧，取 $K=\mathbb{Q}\cap[0,1]$ 即见推论失效；若 $F$ 闭、$K$ 不紧，取 $F=K=[0,\infty)$。

**用在哪.** 2.41：若 $E$ 闭且有界，则 $E$ 落在某个 $k$-方体 $I$ 内，而 $I$ 由 2.40 紧，故 $E$ 由 2.35 紧。Heine–Borel 的证明就是这一行。
:::
:::


### 3.4 定理 2.36：有限交性质 / The finite intersection property


::: {.callout .theorem head="2.36 定理与推论（递减紧集之交非空 / Nested compact sets）"}
::: {.bi}
**2.36 Theorem.** If $\{K_{\alpha}\}$ is a collection of compact subsets of a metric space $X$ such that the intersection of every finite subcollection of $\{K_{\alpha}\}$ is nonempty, then $\bigcap_{\alpha}K_{\alpha}$ is nonempty.

*Proof.* Fix a member $K_{1}$ of $\{K_{\alpha}\}$ and put $G_{\alpha}=K_{\alpha}^{c}$. Assume that no point of $K_{1}$ belongs to every $K_{\alpha}$. Then the sets $G_{\alpha}$ form an open cover of $K_{1}$; since $K_{1}$ is compact, there are finitely many indices $\alpha_{1},\dots,\alpha_{n}$ such that $K_{1}\subset G_{\alpha_{1}}\cup\cdots\cup G_{\alpha_{n}}$. But this means that $K_{1}\cap K_{\alpha_{1}}\cap\cdots\cap K_{\alpha_{n}}$ is empty, in contradiction to our hypothesis.

**Corollary.** If $\{K_{n}\}$ is a countable collection of nonempty compact sets such that $K_{n}\supset K_{n+1}$ $(n=1,2,3,\dots)$, then $\bigcap_{n=1}^{\infty}K_{n}$ is not empty.
=== 
**2.36 定理.** 若 $\{K_{\alpha}\}$ 是度量空间 $X$ 的一族紧子集，且其中任意有限个成员之交非空，则 $\bigcap_{\alpha}K_{\alpha}$ 非空。

*证明.* 取定族中一个成员 $K_{1}$，令 $G_{\alpha}=K_{\alpha}^{c}$。假定 $K_{1}$ 中没有点同时属于每个 $K_{\alpha}$，则诸 $G_{\alpha}$ 构成 $K_{1}$ 的开覆盖；因 $K_{1}$ 紧，有有限多个指标 $\alpha_{1},\dots,\alpha_{n}$ 使 $K_{1}\subset G_{\alpha_{1}}\cup\cdots\cup G_{\alpha_{n}}$。但这意味着 $K_{1}\cap K_{\alpha_{1}}\cap\cdots\cap K_{\alpha_{n}}$ 为空，与假设矛盾。

**推论.** 若 $\{K_{n}\}$ 是一列非空紧集，且 $K_{n}\supset K_{n+1}$（$n=1,2,3,\dots$），则 $\bigcap_{n=1}^{\infty}K_{n}$ 非空。
:::
:::


::: {.callout .remark head="阐释：紧换成闭或有界都会垮 / Replace compact by closed or bounded and it dies"}
::: {.bi}
**Read it as a compactness test.** The finite intersection property is the contrapositive of the covering axiom, and it is the form in which compactness is actually used in existence proofs: you build a nested family of nonempty compact sets (each one the set of candidates surviving one more constraint) and conclude that a point survives all constraints at once. 2.43 below is exactly this, and so is every compactness argument in functional analysis.

**Drop "compact" for "closed".** $K_{n}=[n,\infty)$ is closed in $\mathbb{R}$, nested, every finite intersection is nonempty, and $\bigcap_{n}K_{n}=\varnothing$. This is Exercise 2.15.

**Drop "compact" for "bounded".** $K_{n}=(0,1/n)$ is bounded and nested with empty intersection; no amount of boundedness replaces compactness.

**What the hypothesis does not say.** It says *every finite subcollection*, which is strictly stronger than *every pair*: the three sets $\{1,2\}$, $\{2,3\}$, $\{1,3\}$ are pairwise intersecting and have empty total intersection, so pairwise intersection would not suffice. The corollary additionally needs each $K_{n}$ nonempty and needs the nesting; drop the nesting and it dies again (take $K_{n}=\{1/n\}$, compact and nonempty, with empty intersection).

**Where it is used.** 2.43 (perfect sets are uncountable), 2.44 (the Cantor set is nonempty), and the standard "descending compact exhaustion" arguments behind Prokhorov-type compactness.
=== 
**把它当成紧性的检验法.** 有限交性质就是覆盖公理的逆否形式，也是存在性证明里真正用到的形态：你造出一族嵌套的非空紧集（每个都是"多通过一条约束后仍存活的候选点"之集），结论是有一个点同时通过所有约束。下面的 2.43 正是这个套路，泛函分析里每一个紧性论证也是。

**把"紧"换成"闭".** $K_{n}=[n,\infty)$ 在 $\mathbb{R}$ 中闭、嵌套、任意有限交非空，而 $\bigcap_{n}K_{n}=\varnothing$。这就是习题 2.15。

**把"紧"换成"有界".** $K_{n}=(0,1/n)$ 有界、嵌套、交为空；再多的有界性也替代不了紧性。

**假设说的不是“两两相交”.** 它说的是**任意有限子族**，这比“两两相交”严格更强：三个集合 $\{1,2\}$、$\{2,3\}$、$\{1,3\}$ 两两相交，全交却是空，所以“两两相交”不够用。推论还额外要求每个 $K_{n}$ 非空、且族递减；去掉递减同样垮（取 $K_{n}=\{1/n\}$，每个都紧、非空，全交为空）。

**用在哪.** 2.43（完全集不可数）、2.44（Cantor 集非空），以及 Prokhorov 型紧性背后那套"递减紧集穷竭"的论证。
:::
:::


### 3.5 定理 2.37：无限子集必有极限点 / An infinite subset has a limit point inside


::: {.callout .theorem head="2.37 定理（极限点在 $K$ 里 / A limit point in $K$）"}
::: {.bi}
**2.37 Theorem.** If $E$ is an infinite subset of a compact set $K$, then $E$ has a limit point in $K$.

*Proof.* If no point of $K$ were a limit point of $E$, then each $q\in K$ would have a neighborhood $V_{q}$ which contains at most one point of $E$ (namely, $q$, if $q\in E$). It is clear that no finite subcollection of $\{V_{q}\}$ can cover $E$; and the same is true of $K$, since $E\subset K$. This contradicts the compactness of $K$.
=== 
**2.37 定理.** 若 $E$ 是紧集 $K$ 的无限子集，则 $E$ 在 $K$ 中有极限点。

*证明.* 若 $K$ 中没有 $E$ 的极限点，则每个 $q\in K$ 有一个邻域 $V_{q}$，其中至多含 $E$ 的一个点（当 $q\in E$ 时就是 $q$ 自己）。显然 $\{V_{q}\}$ 的任何有限子族都盖不住 $E$；由于 $E\subset K$，它更盖不住 $K$。这与 $K$ 的紧性矛盾。
:::
:::


::: {.callout .remark head="阐释：结论里“在 $K$ 中”不能省 / The words “in $K$” are the content"}
::: {.bi}
**The mechanism.** Compactness forbids an infinite set from being "spread out with a little room around each point". Each $V_{q}$ is allowed to be generous — up to one point of $E$ — and the contradiction is quantitative: infinitely many points cannot be covered by finitely many sets each holding at most one.

**Drop compactness.** $E=\mathbb{N}\subset\mathbb{R}$ is infinite, bounded below, closed, and has no limit point at all. So the hypothesis cannot be weakened to "closed" or to "bounded".

**The conclusion is relative to $K$.** Let $K=\{1/n:n\ge1\}$. This $K$ is infinite, bounded, not closed and not compact, and $E=K$ has no limit point in $K$; the only limit point in $\mathbb{R}$ is $0\notin K$. Adjoin $0$ and the new set $\{0\}\cup\{1/n\}$ is compact, and now $0$ is a limit point *in* $K$. The difference between the two cases is exactly 2.37.

**Where it is used.** 2.41(b) $\Rightarrow$ (c), then 2.42, then the Bolzano–Weierstrass theorem of Chapter 3. Note that 2.37 gives a limit point in the *compact* set; the limit point is not claimed to lie in $E$, and in general it does not.
=== 
**机制.** 紧性禁止一个无限集"在每一点周围都留出余量地摊开"。每个 $V_{q}$ 都允许很宽——可含 $E$ 的一个点——而矛盾是定量的：无限多个点不能被有限多个"至多含一个点"的集盖住。

**去掉紧性.** $E=\mathbb{N}\subset\mathbb{R}$ 无限、有下界、闭，却根本没有极限点。所以假设既不能弱化成"闭"，也不能弱化成"有界"。

**结论是相对于 $K$ 的.** 取 $K=\{1/n:n\ge1\}$。这 $K$ 无限、有界、不闭、不紧，而 $E=K$ 在 $K$ 中没有极限点；它在 $\mathbb{R}$ 中唯一的极限点是 $0\notin K$。把 $0$ 添进去，新集合 $\{0\}\cup\{1/n\}$ 是紧的，此时 $0$ 就是**在 $K$ 中**的极限点。两种情形的差别正好就是 2.37。

**用在哪.** 2.41 的 (b) $\Rightarrow$ (c)，再由 2.42 到第 3 章的 Bolzano–Weierstrass 定理。注意 2.37 给的极限点在**紧集**里，并没有说它在 $E$ 里——一般也确实不在。
:::
:::


### 3.6 定理 2.38：$R^{1}$ 中的递减区间 / Nested intervals in the line


::: {.callout .theorem head="2.38 定理（递减闭区间列 / A nested sequence of intervals）"}
::: {.bi}
**2.38 Theorem.** If $\{I_{n}\}$ is a sequence of intervals in $R^{1}$ such that $I_{n}\supset I_{n+1}$ $(n=1,2,3,\dots)$, then $\bigcap_{n=1}^{\infty}I_{n}$ is not empty.

*Proof.* If $I_{n}=[a_{n},b_{n}]$, let $E$ be the set of all $a_{n}$. Then $E$ is nonempty and bounded above (by $b_{1}$). Let $x$ be the sup of $E$. If $m$ and $n$ are positive integers, then $a_{n}\le a_{m+n}\le b_{m+n}\le b_{m}$, so that $x\le b_{m}$ for each $m$. Since it is obvious that $a_{m}\le x$, we see that $x\in I_{m}$ for $m=1,2,3,\dots$.
=== 
**2.38 定理.** 若 $\{I_{n}\}$ 是 $R^{1}$ 中的一列区间，且 $I_{n}\supset I_{n+1}$（$n=1,2,3,\dots$），则 $\bigcap_{n=1}^{\infty}I_{n}$ 非空。

*证明.* 设 $I_{n}=[a_{n},b_{n}]$，令 $E$ 是全体 $a_{n}$ 之集。$E$ 非空且有上界（$b_{1}$ 就是一个上界）。令 $x=\sup E$。若 $m,n$ 是正整数，则 $a_{n}\le a_{m+n}\le b_{m+n}\le b_{m}$，故对每个 $m$ 有 $x\le b_{m}$。又显然 $a_{m}\le x$，所以 $x\in I_{m}$（$m=1,2,3,\dots$）。
:::
:::


::: {.callout .warning head="译注三：这里的 intervals 只能读成闭区间 / Intervals here must be read as closed"}
::: {.bi}
The statement as printed says "intervals", not "closed intervals"; the proof begins "If $I_{n}=[a_{n},b_{n}]$", which silently narrows the hypothesis. It has to: for the nested open intervals $I_{n}=(0,1/n)$ the intersection is empty. So the theorem is true for closed intervals (and for any nested family of intervals whose endpoints are monotone in the right way), and false for arbitrary intervals. Read the statement with $I_{n}=[a_{n},b_{n}]$ and everything is consistent — Rudin's own proof does exactly that. The Chinese edition translates it as 闭区间, which is the right repair.
=== 
原文印的是 "intervals"（区间），不是 "closed intervals"（闭区间）；而证明一开口就是 "If $I_{n}=[a_{n},b_{n}]$"，悄悄把假设收窄了。非收窄不可：对递减的开区间列 $I_{n}=(0,1/n)$，交是空的。所以这条定理对闭区间成立（更一般地，对端点单调得对劲的区间族成立），对任意区间不成立。按 $I_{n}=[a_{n},b_{n}]$ 去读，一切自洽——Rudin 自己的证明就是这么用的。中译本把它译成"闭区间"，这个修补是对的。
:::
:::


::: {.callout .remark head="阐释：这条定理只用 $\sup$，不用紧性 / Only $\sup$ is used"}
::: {.bi}
**The mechanism.** $x=\sup\{a_{n}\}$ is squeezed between $a_{m}$ and $b_{m}$ for every $m$ at once: the left endpoints increase, the right endpoints decrease, and the gap cannot open up. Nothing here mentions covers; the only ingredient is that $\mathbb{R}$ is complete, i.e. that $\sup$ exists. That is why 2.38 can be used to *prove* that $k$-cells are compact (2.39 → 2.40) without circularity.

**Drop closedness.** $I_{n}=(0,1/n)$: nested, intersection empty.

**Drop nesting.** $I_{n}=[n,n+1]$: each $I_{n}$ is a nonempty closed interval, the intersection of any two is empty. Nesting is not cosmetic.

**Why the line $R^{1}$ matters.** In $\mathbb{R}$ the sup of the left endpoints is a real number. In $\mathbb{Q}$ it need not be, and the theorem fails: $I_{n}=\{q\in\mathbb{Q}: \sqrt2-1/n<q<\sqrt2+1/n\}$ are nested $\mathbb{Q}$-intervals with empty intersection. This is the same failure that makes $\mathbb{Q}\cap[0,1]$ non-compact in §8.
=== 
**机制.** $x=\sup\{a_{n}\}$ 被同时夹在每个 $a_{m}$ 与 $b_{m}$ 之间：左端点上升、右端点下降，缝张不开。这里没有覆盖什么事，唯一的原料是 $\mathbb{R}$ 完备，即 $\sup$ 存在。也正因如此，2.38 才能用来**证明** $k$-方体紧（2.39 → 2.40），而不至于循环。

**去掉闭性.** $I_{n}=(0,1/n)$：递减，交空。

**去掉递减.** $I_{n}=[n,n+1]$：每个都是非空闭区间，任意两个的交却是空。递减不是装饰。

**为什么必须是 $R^{1}$.** 在 $\mathbb{R}$ 里左端点的 sup 是实数；在 $\mathbb{Q}$ 里不一定，定理就失败：$I_{n}=\{q\in\mathbb{Q}:\sqrt2-1/n<q<\sqrt2+1/n\}$ 是递减的 $\mathbb{Q}$-区间列，交为空。这和 §8 里 $\mathbb{Q}\cap[0,1]$ 不紧是同一个病。
:::
:::


## 4. Heine–Borel 与 Weierstrass（2.39–2.42）/ Heine–Borel and Weierstrass


### 4.1 定理 2.39：嵌套 $k$-方体 / Nested $k$-cells


::: {.callout .theorem head="2.39 定理（逐坐标用 2.38 / Apply 2.38 coordinatewise）"}
::: {.bi}
**2.39 Theorem.** Let $k$ be a positive integer. If $\{I_{n}\}$ is a sequence of $k$-cells such that $I_{n}\supset I_{n+1}$ $(n=1,2,3,\dots)$, then $\bigcap_{n=1}^{\infty}I_{n}$ is not empty.
=== 
**2.39 定理.** 设 $k$ 是正整数。若 $\{I_{n}\}$ 是一列 $k$-方体，且 $I_{n}\supset I_{n+1}$（$n=1,2,3,\dots$），则 $\bigcap_{n=1}^{\infty}I_{n}$ 非空。
:::
:::


::: {.callout .remark head="阐释：$k$-方体就是区间之积 / A $k$-cell is a product of intervals"}
::: {.bi}
Write $I_{n}=\{x=(x_{1},\dots,x_{k}): a_{n,j}\le x_{j}\le b_{n,j},\ 1\le j\le k\}$ and put $I_{n,j}=[a_{n,j},b_{n,j}]$. For each fixed $j$ the family $\{I_{n,j}\}$ satisfies 2.38, giving $x_{j}^{*}$ in every $I_{n,j}$; then $x^{*}=(x_{1}^{*},\dots,x_{k}^{*})$ lies in every $I_{n}$. Nothing multi-dimensional happens: the proof runs 2.38 $k$ times and reassembles. The "cell" is an axis-aligned box, not a cube and not a grid square — its sides may have different lengths, and $k$ may be larger than $2$.

**Drop "$k$-cells".** For nested closed sets that are not boxes the statement fails: $F_{n}=\{x\in\mathbb{R}^{2}: |x|\ge n\}$ are closed, nested, with empty intersection. Boxes are what makes the coordinatewise argument possible; and compactness, not box-ness, is what makes it true in general (2.36).
=== 
记 $I_{n}=\{x=(x_{1},\dots,x_{k}): a_{n,j}\le x_{j}\le b_{n,j},\ 1\le j\le k\}$，并令 $I_{n,j}=[a_{n,j},b_{n,j}]$。对每个固定的 $j$，族 $\{I_{n,j}\}$ 满足 2.38，给出落在所有 $I_{n,j}$ 中的 $x_{j}^{*}$；于是 $x^{*}=(x_{1}^{*},\dots,x_{k}^{*})$ 落在每个 $I_{n}$ 里。这里没有任何多维的事情发生：证明就是把 2.38 跑 $k$ 遍再拼起来。"方体"是各边平行于坐标轴的盒子，不是立方体，也不是网格里的小方格——各边长度可以不同，$k$ 也可以大于 $2$。

**换掉"$k$-方体".** 对嵌套的非盒子闭集，命题就失败：$F_{n}=\{x\in\mathbb{R}^{2}: |x|\ge n\}$ 闭、递减、交为空。盒子是"逐坐标论证"能进行的原因；而让命题在一般情形下成立的，是紧性（2.36），不是盒子形状。
:::
:::


### 4.2 定理 2.40：$k$-方体是紧的 / Every $k$-cell is compact


::: {.callout .theorem head="2.40 定理（二分法 / Bisection）"}
::: {.bi}
**2.40 Theorem.** Every $k$-cell is compact.

*Sketch of proof.* Let $I$ be a $k$-cell, and put $\delta=\Big(\sum_{j=1}^{k}(b_{j}-a_{j})^{2}\Big)^{1/2}$, so that $|x-y|\le\delta$ for $x,y\in I$. Suppose, to get a contradiction, that there is an open cover $\{G_{\alpha}\}$ of $I$ containing no finite subcover. Bisect each side: the $2^{k}$ sub-cells $Q_{i}$ have union $I$, so at least one of them, call it $I_{1}$, is still not covered by any finite subcollection of $\{G_{\alpha}\}$; otherwise $I$ would be. Iterate. This produces $I\supset I_{1}\supset I_{2}\supset\cdots$ with (a) $I_{n}\supset I_{n+1}$, (b) $I_{n}$ is not covered by any finite subcollection of $\{G_{\alpha}\}$, (c) $x,y\in I_{n}$ implies $|x-y|\le 2^{-n}\delta$. By 2.39 there is a point $x^{*}$ in every $I_{n}$; for some $\alpha$, $x^{*}\in G_{\alpha}$, and since $G_{\alpha}$ is open there is $r>0$ with $|y-x^{*}|<r$ implying $y\in G_{\alpha}$. For $n$ so large that $2^{-n}\delta<r$ — such an $n$ exists by the archimedean property — (c) gives $I_{n}\subset G_{\alpha}$, contradicting (b).
=== 
**2.40 定理.** 每个 $k$-方体都是紧的。

*证明梗概.* 设 $I$ 是 $k$-方体，令 $\delta=\Big(\sum_{j=1}^{k}(b_{j}-a_{j})^{2}\Big)^{1/2}$，于是 $x,y\in I$ 时 $|x-y|\le\delta$。反设存在 $I$ 的一个开覆盖 $\{G_{\alpha}\}$，它不含 $I$ 的任何有限子覆盖。把每条边二等分：$2^{k}$ 个子方体 $Q_{i}$ 之并是 $I$，故其中至少有一个——记为 $I_{1}$——仍不能被 $\{G_{\alpha}\}$ 的任何有限子族覆盖，否则 $I$ 就能被覆盖了。如此迭代，得到 $I\supset I_{1}\supset I_{2}\supset\cdots$，满足 (a) $I_{n}\supset I_{n+1}$；(b) $I_{n}$ 不能被 $\{G_{\alpha}\}$ 的任何有限子族覆盖；(c) $x,y\in I_{n}$ 蕴含 $|x-y|\le 2^{-n}\delta$。由 2.39，有点 $x^{*}$ 属于每个 $I_{n}$；对某个 $\alpha$ 有 $x^{*}\in G_{\alpha}$，而 $G_{\alpha}$ 开，故存在 $r>0$ 使 $|y-x^{*}|<r$ 时 $y\in G_{\alpha}$。取 $n$ 足够大使 $2^{-n}\delta<r$（由阿基米德性质这样的 $n$ 存在），(c) 便给出 $I_{n}\subset G_{\alpha}$，与 (b) 矛盾。
:::
:::


::: {.callout .remark head="阐释：二分法里“至少有一个”靠的是有限并 / Why at least one works"}
::: {.bi}
**The finite step, again.** $I$ is the union of $2^{k}$ sub-cells — finitely many. If each $Q_{i}$ were covered by finitely many members of $\{G_{\alpha}\}$, their union (still finite) would cover $I$, contradicting the choice of $\{G_{\alpha}\}$. So one child inherits the bad property. Compactness of the *cover* is replaced by finiteness of the *splitting*; the two are the same idea at different scales. The same trick gives the nested-interval proof of Bolzano–Weierstrass in Chapter 3.

**Where each hypothesis enters.** Closed sides: needed for 2.39. Bounded sides: needed for $\delta<\infty$ and for $2^{-n}\delta\to0$. The archimedean property is what turns "$2^{-n}\delta$ eventually smaller than any fixed $r$" into a statement about integers.

**Drop closedness.** $(0,1)^{k}$ is a bounded box with open sides and is not compact: $\{(1/n,1)^{k}:n\ge2\}$ has no finite subcover.

**Drop boundedness.** $[0,\infty)$ is a closed "box" and is not compact: $\{(-1,n):n\ge1\}$ has no finite subcover.
=== 
**又是那一手有限性.** $I$ 是 $2^{k}$ 个子方体之并——有限个。若每个 $Q_{i}$ 都能被 $\{G_{\alpha}\}$ 中有限多个成员覆盖，则它们的并（仍是有限个）会覆盖 $I$，与 $\{G_{\alpha}\}$ 的取法矛盾。于是必有一个孩子继承了这个坏性质。这里用**划分的有限性**替代了**覆盖的紧性**；两者是同一个想法在不同尺度上的样子。第 3 章 Bolzano–Weierstrass 的嵌套区间证明用的是同一招。

**每条假设用在哪.** 边闭：2.39 要用。边有界：$\delta<\infty$ 与 $2^{-n}\delta\to0$ 要用。阿基米德性质负责把"$2^{-n}\delta$ 终将小于任意固定的 $r$"翻译成关于整数的陈述。

**去掉闭.** $(0,1)^{k}$ 是有界的开边盒子，不紧：$\{(1/n,1)^{k}:n\ge2\}$ 没有有限子覆盖。

**去掉有界.** $[0,\infty)$ 是闭的"盒子"，不紧：$\{(-1,n):n\ge1\}$ 没有有限子覆盖。
:::
:::


### 4.3 定理 2.41：Heine–Borel / Heine–Borel


::: {.callout .theorem head="2.41 定理（三条性质等价 / Three equivalent properties）"}
::: {.bi}
**2.41 Theorem.** If a set $E$ in $\mathbb{R}^{k}$ has one of the following three properties, then it has the other two:

(a) $E$ is closed and bounded.
(b) $E$ is compact.
(c) Every infinite subset of $E$ has a limit point in $E$.
=== 
**2.41 定理.** 若 $\mathbb{R}^{k}$ 中的集合 $E$ 具有下列三条性质之一，则它同时具有另外两条：

(a) $E$ 有界且闭；
(b) $E$ 紧；
(c) $E$ 的每个无限子集在 $E$ 中有极限点。
:::
:::


::: {.callout .remark head="阐释：这是全篇最该记的一条 / The one theorem to remember from this section"}
::: {.bi}
**Proof skeleton.** (a) $\Rightarrow$ (b): $E$ lies in a $k$-cell $I$ (boundedness), $I$ is compact (2.40), and $E$ is a closed subset of $I$ (2.35). (b) $\Rightarrow$ (c): 2.37. (c) $\Rightarrow$ (a): if $E$ is unbounded, pick $x_{n}\in E$ with $|x_{n}|>n$; the set $S$ of these points is infinite and has no limit point in $\mathbb{R}^{k}$, hence none in $E$. If $E$ is not closed, take a limit point $x_{0}\notin E$ and points $x_{n}\in E$ with $|x_{n}-x_{0}|<1/n$; then $S=\{x_{n}\}$ is infinite, has $x_{0}$ as a limit point, has no other limit point in $\mathbb{R}^{k}$ (because $|x_{n}-y|\ge|x_{0}-y|-1/n\ge\tfrac12|x_{0}-y|$ eventually), and has no limit point in $E$.

Note what the three properties are *not*: they are not equivalent in a general metric space, and (a) is not even a topological property, since "bounded" depends on the metric. Compactness, by 2.33, does not.
=== 
**证明骨架.** (a) $\Rightarrow$ (b)：由有界性 $E$ 落在某个 $k$-方体 $I$ 里；$I$ 紧（2.40）；$E$ 是 $I$ 的闭子集（2.35）。(b) $\Rightarrow$ (c)：2.37。(c) $\Rightarrow$ (a)：若 $E$ 无界，取 $x_{n}\in E$ 使 $|x_{n}|>n$，这些点构成的 $S$ 无限且在 $\mathbb{R}^{k}$ 中没有极限点，从而在 $E$ 中也没有。若 $E$ 不闭，取极限点 $x_{0}\notin E$ 与点 $x_{n}\in E$ 使 $|x_{n}-x_{0}|<1/n$；则 $S=\{x_{n}\}$ 无限，以 $x_{0}$ 为极限点，在 $\mathbb{R}^{k}$ 中没有别的极限点（因为最终 $|x_{n}-y|\ge|x_{0}-y|-1/n\ge\tfrac12|x_{0}-y|$），于是在 $E$ 中也没有极限点。

注意这三条**不**是什么：在一般度量空间里它们并不等价；而 (a) 甚至不是拓扑性质，因为"有界"依赖度量。紧性按 2.33 则不依赖。
:::
:::


::: {.callout .note head="三条性质在哪一层成立 / Which implication survives where"}
| 蕴含 / Implication | $\mathbb{R}^{k}$ 中 / In $\mathbb{R}^{k}$ | 一般度量空间 / General metric space |
|---|---|---|
| (a) $\Rightarrow$ (b) | 成立：2.40 $+$ 2.35 | 不成立：$\mathbb{Q}\cap[0,1]$、无限离散空间、$\ell^{2}$ 单位球 |
| (b) $\Rightarrow$ (a) | 成立：2.34 $+$ 单位球覆盖 | 成立：同样两步，无需 $\mathbb{R}^{k}$ |
| (b) $\Rightarrow$ (c) | 成立：2.37 | 成立：2.37 |
| (c) $\Rightarrow$ (b) | 成立 | 成立：习题 2.26（唯一的费力方向） |
| (c) $\Rightarrow$ (a) | 成立 | 不成立：$\mathbb{Q}\cap[0,1]$ |
:::


::: {.callout .remark head="两处容易读错的地方 / Two misreadings to avoid"}
::: {.bi}
**"One of the three, then the other two" is not "each implies each".** The theorem is a single three-way equivalence; the compact form is the economical way to say it. If you need a direction, use the proof, not the statement.

**2.41(c) holds the limit point in $E$; 2.42 does not.** Compare: "every infinite subset of $E$ has a limit point in $E$" versus "every bounded infinite subset of $\mathbb{R}^{k}$ has a limit point in $\mathbb{R}^{k}$". The second is weaker exactly where it matters: $E=\{1/n\}$ is bounded and infinite, its only limit point is $0\notin E$, so $E$ fails 2.41(c) and $\{1/n\}$ is not compact. This is why 2.41(a) $\Rightarrow$ (c) cannot be proved from 2.42 alone.
=== 
**"三者之一则其余两个"不是"两两互推".** 定理是一句三向等价；合成一句是最省字的写法。要某个方向，看证明，别盯陈述。

**2.41(c) 把极限点留在 $E$ 里，2.42 没有.** 对比："$E$ 的每个无限子集在 $E$ 中有极限点"与"$\mathbb{R}^{k}$ 中每个有界无限子集在 $\mathbb{R}^{k}$ 中有极限点"。后者恰在要害处更弱：$E=\{1/n\}$ 有界且无限，唯一的极限点是 $0\notin E$，所以 $E$ 不满足 2.41(c)，$\{1/n\}$ 不紧。这就是为什么 2.41 的 (a) $\Rightarrow$ (c) 不能只由 2.42 得到。
:::
:::


### 4.4 定理 2.42：Weierstrass / Weierstrass


::: {.callout .theorem head="2.42 定理（Weierstrass / Bolzano–Weierstrass in R^k）"}
::: {.bi}
**2.42 Theorem (Weierstrass).** Every bounded infinite subset of $\mathbb{R}^{k}$ has a limit point in $\mathbb{R}^{k}$.

*Proof.* Being bounded, the set $E$ in question is a subset of a $k$-cell $I\subset\mathbb{R}^{k}$. By Theorem 2.40, $I$ is compact, and so $E$ has a limit point in $I$, by Theorem 2.37.
=== 
**2.42 定理（Weierstrass）.** $\mathbb{R}^{k}$ 的每个有界无限子集在 $\mathbb{R}^{k}$ 中有极限点。

*证明.* 所论的集 $E$ 有界，故是某个 $k$-方体 $I\subset\mathbb{R}^{k}$ 的子集。由定理 2.40，$I$ 紧；于是由定理 2.37，$E$ 在 $I$ 中有极限点。
:::
:::


::: {.callout .remark head="阐释：有界是全部假设，方体是全部工具 / Boundedness in, cells out"}
::: {.bi}
**What the proof spends.** Boundedness buys a $k$-cell; 2.40 buys compactness of that cell; 2.37 buys the limit point. There is no epsilon in the proof. This is the pattern to imitate: whenever a compactness claim is needed in $\mathbb{R}^{k}$, find the box first.

**Drop boundedness.** $E=\mathbb{N}$: infinite, no limit point. **Drop infinitude.** A finite set has no limit point by definition. **Move the target.** In a general metric space the conclusion can fail even for bounded infinite sets: in $\mathbb{Q}$ take $q_{n}\in\mathbb{Q}$ with $q_{n}\uparrow\sqrt2$ and $E=\{q_{n}:n\ge1\}$; it is infinite and bounded, and its only limit point in $\mathbb{R}$ is $\sqrt2\notin\mathbb{Q}$.

**Name.** Rudin attributes this to Weierstrass; the statement "every bounded sequence in $\mathbb{R}^{k}$ has a convergent subsequence" is usually called Bolzano–Weierstrass, and the two are the same statement read sequentially.
=== 
**证明花了什么.** 有界买来一个 $k$-方体；2.40 买来这个方体的紧性；2.37 买来极限点。整个证明里没有 $\varepsilon$。要模仿的正是这个套路：在 $\mathbb{R}^{k}$ 里需要紧性时，先找盒子。

**去掉有界.** $E=\mathbb{N}$：无限、无极限点。**去掉无限.** 有限集按定义没有极限点。**换空间.** 在一般度量空间里，即使有界无限也可能失败：在 $\mathbb{Q}$ 中取 $q_{n}\in\mathbb{Q}$ 使 $q_{n}\uparrow\sqrt2$，令 $E=\{q_{n}:n\ge1\}$，它无限且有界，而在 $\mathbb{R}$ 中唯一的极限点是 $\sqrt2\notin\mathbb{Q}$。

**名字.** Rudin 把它挂在 Weierstrass 名下；"$\mathbb{R}^{k}$ 中每个有界序列都有收敛子列"通常叫 Bolzano–Weierstrass，两者是同一句话的顺序版。
:::
:::


### 4.5 前瞻：紧 $\Rightarrow$ 取到极值（Rudin 4.14–4.16，第 4 章）/ Forward: compactness gives extreme values


::: {.callout .warning head="前置：这里借用了第 4 章的两个定义 / This block borrows two definitions from Chapter 4"}
::: {.bi}
**Why they are here at all.** Everything above is Chapter 2. These three theorems are §4.4 of the book, "Continuity and Compactness" (PDF p93–94, book p81–82), and they answer one question: what does compactness actually buy? They sit at this point for a bookkeeping reason — a widely circulated outline files the extreme-value theorem under 2.42/2.43, §0 says where it really lives, and this block is the receipt. Everything numbered 4.x below belongs to Chapter 4.

**Borrowed: continuity (4.5 Definition, book p78).** $f$ is continuous at $p\in E$ if for every $\varepsilon>0$ there is a $\delta>0$ such that $d_{Y}(f(x),f(p))<\varepsilon$ for all $x\in E$ with $d_{X}(x,p)<\delta$; continuous on $E$ if continuous at every point of $E$.

**Borrowed: open preimages (4.8 Theorem, book p79).** $f:X\to Y$ is continuous on $X$ if and only if $f^{-1}(V)$ is open in $X$ for every open $V\subset Y$; equivalently, $f^{-1}(C)$ is closed in $X$ for every closed $C\subset Y$.

**What 4.14 costs, in one line.** An open cover $\{V_{\alpha}\}$ of $f(X)$ pulls back, by 4.8, to an open cover $\{f^{-1}(V_{\alpha})\}$ of $X$; compactness leaves finitely many; push them forward with $f(f^{-1}(E))\subset E$. No $\varepsilon$ anywhere.

**Two numbering systems.** "§4.5" is this note's section number; "4.5 Definition" is the book's item number. Same page, two coordinates: a § mark means mine.

**Reading order.** On a first pass through Chapter 2, read only "证明一行" below and skip the three statements. After 4.5 and 4.8, they are the whole point of §2.
=== 
**为什么它在这里.** 到这里为止讲的都是第 2 章。这三条属于书里的 §4.4「连续性与紧性」（PDF 第 93–94 页，书页 81–82），它们回答的是一个很实际的问题：紧性到底买到了什么？之所以摆在这个位置，是记帐上的原因——流传的提纲把取极值定理记在 2.42/2.43 名下，§0 说明它真正的出处，这一段就是收据。下面凡是编号 4.x 的，都属于第 4 章。

**借来的定义：连续性（4.5 Definition，书页 78）.** 若对每个 $\varepsilon>0$ 都存在 $\delta>0$，使得对一切满足 $d_{X}(x,p)<\delta$ 的 $x\in E$ 有 $d_{Y}(f(x),f(p))<\varepsilon$，则称 $f$ 在 $p\in E$ 处连续；在 $E$ 的每一点都连续，就称 $f$ 在 $E$ 上连续。

**借来的定理：开集的原像（4.8 Theorem，书页 79）.** $f:X\to Y$ 在 $X$ 上连续，当且仅当对每个开集 $V\subset Y$，$f^{-1}(V)$ 在 $X$ 中开；等价地，对每个闭集 $C\subset Y$，$f^{-1}(C)$ 在 $X$ 中闭。

**4.14 的代价，一行.** $f(X)$ 的开覆盖 $\{V_{\alpha}\}$ 由 4.8 拉回成 $X$ 的开覆盖 $\{f^{-1}(V_{\alpha})\}$；紧性只留有限个；再用 $f(f^{-1}(E))\subset E$ 推回去。全程没有 $\varepsilon$。

**两套编号.** 「§4.5」是本篇的节号，「4.5 Definition」是书里的条目号。同一页上两套坐标并存：带 § 的是我编的。

**读法.** 第一遍读第 2 章时，只读下面的「证明一行」，三条陈述整段跳过；等读过 4.5 与 4.8 再回来，它们才是 §2 的正题。
:::
:::


::: {.callout .theorem head="4.14–4.16 定理（第 4 章的三连 / The chain that makes compactness pay）"}
::: {.bi}
**4.14 Theorem.** Suppose $f$ is a continuous mapping of a compact metric space $X$ into a metric space $Y$. Then $f(X)$ is compact.

**4.15 Theorem.** If $f$ is a continuous mapping of a compact metric space $X$ into $\mathbb{R}^{k}$, then $f(X)$ is closed and bounded.

**4.16 Theorem.** Suppose $f$ is a continuous real function on a compact metric space $X$, and
$$M=\sup_{p\in X}f(p),\qquad m=\inf_{p\in X}f(p).$$
Then there exist points $p,q\in X$ such that $f(p)=M$ and $f(q)=m$.
=== 
**4.14 定理.** 设 $f$ 是从紧度量空间 $X$ 到度量空间 $Y$ 的连续映射，则 $f(X)$ 紧。

**4.15 定理.** 设 $f$ 是从紧度量空间 $X$ 到 $\mathbb{R}^{k}$ 的连续映射，则 $f(X)$ 有界且闭。

**4.16 定理.** 设 $f$ 是紧度量空间 $X$ 上的连续实函数，令
$$M=\sup_{p\in X}f(p),\qquad m=\inf_{p\in X}f(p).$$
则存在 $p,q\in X$ 使 $f(p)=M$、$f(q)=m$。
:::
:::


::: {.callout .remark head="为什么这条值得单独记 / Why this is the one to keep"}
::: {.bi}
**Proof line.** $f(X)$ is compact (4.14), hence closed and bounded in $\mathbb{R}$ (4.15, using 2.41); a nonempty closed bounded set of reals contains its $\sup$ and $\inf$ (2.28). So $M,m$ are attained, not merely approached.

**Compactness cannot be dropped.** 4.20: for any noncompact $E\subset\mathbb{R}^{1}$ there is a continuous function on $E$ which is unbounded, and a continuous bounded function on $E$ which has no maximum. On $E=(0,1)$: $f(x)=1/x$ is continuous and unbounded; $f(x)=x$ is continuous, bounded, and has no maximum. On $E=\mathbb{R}$: $f(x)=x$ is unbounded, $f(x)=\arctan x$ is bounded with no maximum.

**What this buys downstream.** "The infimum is attained" is the difference between an estimator that exists and a sequence of estimators that only converges; between a minimum-energy configuration and an infimum that is approached at infinity; between a best approximation and a limit of approximations. Every existence statement in optimisation and in KKT-type arguments spends 4.16 somewhere.
=== 
**证明一行.** $f(X)$ 紧（4.14），故在 $\mathbb{R}$ 中有界且闭（4.15，用 2.41）；非空有界闭的实数集含自己的 $\sup$ 与 $\inf$（2.28）。所以 $M,m$ 是**取到**的，不只是逼近。

**紧性丢不得.** 4.20：对 $\mathbb{R}^{1}$ 中任一非紧集 $E$，都存在 $E$ 上连续而无界的函数，也都存在 $E$ 上连续有界但无最大值的函数。在 $E=(0,1)$ 上：$f(x)=1/x$ 连续无界；$f(x)=x$ 连续有界而无最大值。在 $E=\mathbb{R}$ 上：$f(x)=x$ 无界，$f(x)=\arctan x$ 有界而无最大值。

**它换来了什么.** "下确界取到"与"下确界只在无穷远处被逼近"是两件事：前者是一个真的存在的最小值，后者只是一列越来越好的近似。优化里的每个存在性陈述、KKT 型论证的每一步，都在某处花掉了 4.16。
:::
:::


## 5. 完全集、Cantor 集与距离可达（2.43–2.44）/ Perfect sets, the Cantor set, and distance attainment


::: {.callout .warning head="本节与流传提纲的差别 / How this section differs from the circulating outline"}
::: {.bi}
The outline this note was commissioned from puts the two distance theorems at 2.43–2.44. In the book, 2.43–2.44 are perfect sets and the Cantor set; distance attainment is not a numbered theorem of Chapter 2 at all. Both topics are worth having, so §5.1–5.2 give the original text and §5.3 gives the distance statement as a corollary of 4.16, with the counterexample that shows why "closed" is not enough there.
=== 
约稿时给的提纲把两条距离定理放在 2.43–2.44。书里 2.43–2.44 是完全集与 Cantor 集；距离可达在第 2 章根本不是编号定理。两件事都值得有，所以 §5.1–5.2 给原文，§5.3 把距离陈述作为 4.16 的推论给出，并给出"为什么只有闭不够"的反例。
:::
:::


::: {.callout .definition head="2.18 定义（极限点 / 孤立点 / 闭 / 完全集）"}
::: {.bi}
**2.18 Definition (the parts this section uses).** All points and sets are understood to lie in a metric space $X$.

**(b)** A point $p$ is a *limit point* of the set $E$ if every neighborhood of $p$ contains a point $q\neq p$ such that $q\in E$.

**(c)** If $p\in E$ and $p$ is not a limit point of $E$, then $p$ is called an *isolated point* of $E$.

**(d)** $E$ is *closed* if every limit point of $E$ is a point of $E$.

**(h)** $E$ is *perfect* if $E$ is closed and if every point of $E$ is a limit point of $E$.

**(2.26, recorded here so that it is never used undefined)** $E'$ denotes the set of all limit points of $E$ *in* $X$ — the derived set; the closure is $\overline{E}=E\cup E'$.
=== 
**2.18 定义（本书第 29 页；这里只抄本节要用的四项）.** 所论点与集都取在度量空间 $X$ 中。

**(b)** 若 $p$ 的每个邻域都含有 $E$ 中一个 $q\neq p$ 的点，则称 $p$ 是集 $E$ 的**极限点**。

**(c)** 若 $p\in E$ 而 $p$ 不是 $E$ 的极限点，则称 $p$ 是 $E$ 的**孤立点**。

**(d)** 若 $E$ 的每个极限点都是 $E$ 的点，则称 $E$ **闭**。

**(h)** 若 $E$ 闭，且 $E$ 的每一点都是 $E$ 的极限点，则称 $E$ **完全**（perfect）。

**（2.26，一并记下，免得后面凭空用它）** $E'$ 表示 $E$ 在 $X$ 中的**全体极限点之集**，即导集；闭包为 $\overline{E}=E\cup E'$。
:::
:::


::: {.callout .remark head="阐释：完全 = 闭 且 无孤立点 / Perfect = closed and no isolated point"}
::: {.bi}
**Two inclusions.** "Closed" says every limit point is already in $E$, i.e. $E'\subset E$ where $E'$ is the derived set. "Every point of $E$ is a limit point" says the reverse, $E\subset E'$. Together they read $E=E'$: the set is exactly its own derived set, with no lonely points left over.

**Both clauses do work.** $\{0\}$ is closed, but $0$ is not a limit point of itself. $\{1/n:n\ge1\}\cup\{0\}$ is closed and infinite, and every $1/n$ is isolated. $\mathbb{Q}$ has no isolated points but is not closed. A nonempty perfect set is therefore automatically infinite (2.43 opens with exactly this remark).

**Why the hypothesis is exactly what 2.43 spends.** At stage $n$ the proof must fit a small ball inside $V_{n}$, avoid $x_{n}$, and still meet $P$. "No isolated points" is what makes such a ball exist; "closed" is what keeps the remnant $K_{n}=\overline{V_{n}}\cap P$ a closed bounded — hence compact — piece of $P$.
=== 
**两个包含.** "闭"说的是极限点都已收进 $E$，即 $E'\subset E$（$E'$ 是导集）；"每点都是极限点"说的是反方向，$E\subset E'$。合起来就是 $E=E'$：集合恰是自己的导集，一个落单的点都不剩。

**两个条件都在干活.** $\{0\}$ 闭，但 $0$ 不是 $\{0\}$ 的极限点。$\{1/n:n\ge1\}\cup\{0\}$ 闭、无限，而每个 $1/n$ 都是孤立点。$\mathbb{Q}$ 没有孤立点，却不闭。所以非空完全集自动无限——2.43 的证明正是从这句话开场的。

**为什么 2.43 恰好花这条假设.** 第 $n$ 步要在一个小球里扎下去：球含在 $V_{n}$ 内、避开 $x_{n}$、还得与 $P$ 相交。"没有孤立点"保证这样的球存在；"闭"保证残余 $K_{n}=\overline{V_{n}}\cap P$ 是 $P$ 的一块闭且有界、因而紧的部分。
:::
:::



### 5.1 定理 2.43：完全集不可数 / Perfect sets are uncountable


::: {.callout .theorem head="2.43 定理（非空完全集不可数 / A nonempty perfect set is uncountable）"}
::: {.bi}
**2.43 Theorem.** Let $P$ be a nonempty perfect set in $\mathbb{R}^{k}$. Then $P$ is uncountable.

*Proof.* Since $P$ has limit points, $P$ must be infinite. Suppose $P$ is countable, and denote the points of $P$ by $x_{1},x_{2},x_{3},\dots$. We construct a countable collection $\{V_{n}\}$ of neighborhoods as follows. Let $V_{1}$ be any neighborhood of $x_{1}$. Suppose $V_{n}$ has been constructed, so that $V_{n}\cap P$ is not empty. Since every point of $P$ is a limit point of $P$, there is a neighborhood $V_{n+1}$ such that (i) $\overline{V}_{n+1}\subset V_{n}$, (ii) $x_{n}\notin\overline{V}_{n+1}$, (iii) $V_{n+1}\cap P$ is not empty. Put $K_{n}=\overline{V}_{n}\cap P$. Since $\overline{V}_{n}$ is closed and bounded, $\overline{V}_{n}$ is compact. Since $x_{n}\notin K_{n+1}$, no point of $P$ lies in $\bigcap_{n}K_{n}$; since $K_{n}\subset P$, this means $\bigcap_{n}K_{n}$ is empty. But each $K_{n}$ is nonempty and $K_{n}\supset K_{n+1}$, contradicting the corollary to 2.36.

**Corollary.** Every interval $[a,b]$ $(a<b)$ is uncountable. In particular, the set of all real numbers is uncountable.
=== 
**2.43 定理.** 设 $P$ 是 $\mathbb{R}^{k}$ 中的非空完全集，则 $P$ 不可数。

*证明.* 因 $P$ 有极限点，$P$ 必无限。设 $P$ 可数，把 $P$ 的点记作 $x_{1},x_{2},x_{3},\dots$。按如下方式构造一列邻域 $\{V_{n}\}$：取 $V_{1}$ 为 $x_{1}$ 的任一邻域。设 $V_{n}$ 已造好且 $V_{n}\cap P$ 非空。因 $P$ 的每点都是 $P$ 的极限点，存在邻域 $V_{n+1}$ 使 (i) $\overline{V}_{n+1}\subset V_{n}$；(ii) $x_{n}\notin\overline{V}_{n+1}$；(iii) $V_{n+1}\cap P$ 非空。令 $K_{n}=\overline{V}_{n}\cap P$。因 $\overline{V}_{n}$ 有界且闭，$\overline{V}_{n}$ 紧。因 $x_{n}\notin K_{n+1}$，$P$ 中没有点属于 $\bigcap_{n}K_{n}$；又 $K_{n}\subset P$，故 $\bigcap_{n}K_{n}$ 为空。但每个 $K_{n}$ 非空且 $K_{n}\supset K_{n+1}$，与 2.36 的推论矛盾。

**推论.** 每个区间 $[a,b]$（$a<b$）都不可数。特别地，全体实数之集不可数。
:::
:::


::: {.callout .remark head="阐释：这条定理是 2.36 的一次使用 / A single use of 2.36"}
::: {.bi}
**The shape of the argument.** Assume countable, enumerate, and kill the $n$-th point at step $n$ while keeping a nonempty compact remnant. The remnant family $\{K_{n}\}$ is nested and compact with each $K_{n}$ nonempty, so 2.36 says the total intersection is nonempty; but the construction arranged for every $x_{n}$ to be excluded, and there is nothing else in $P$. Contradiction. Note the two separate jobs: "closed and bounded $\Rightarrow$ compact" is 2.41, applied to $\overline{V}_{n}$; "nested nonempty compact $\Rightarrow$ nonempty intersection" is 2.36.

**Drop perfectness.** $P=\{0\}$ is closed and countable, so the conclusion needs "no isolated points". More interesting: $P=\{0\}\cup\{1/n:n\ge1\}$ is closed, infinite and countable, and every point except $0$ is isolated — again the hypothesis fails at the isolated points. Perfectness is exactly the property that lets you "step inside" at every stage without ever being trapped.

**Compactness of the remnants is not optional.** It is what upgrades "every finite stage survives" to "all stages survive at once". Drop it and you get the nested closed sets of §3.4 with empty intersection.
=== 
**论证的形状.** 反设可数，排成一列，在第 $n$ 步杀掉第 $n$ 个点，同时保留一块非空的紧残余。残余族 $\{K_{n}\}$ 递减、紧、每个非空，于是 2.36 说全交非空；但构造已让每个 $x_{n}$ 都被排除，而 $P$ 中没有别的点。矛盾。注意这里有两件不同的活："有界闭 $\Rightarrow$ 紧"是 2.41，用在 $\overline{V}_{n}$ 上；"递减非空紧 $\Rightarrow$ 交非空"是 2.36。

**去掉完全性.** $P=\{0\}$ 闭而可数，所以结论需要"没有孤立点"。更有意思的是 $P=\{0\}\cup\{1/n:n\ge1\}$：闭、无限、可数，除 $0$ 外每点都是孤立点——假设同样在孤立点处失效。完全性恰恰是"每一步都能往里再走一步、且永远不会被逼死"的那条性质。

**残余的紧性不能省.** 它负责把"每个有限阶段都活得下去"升格为"所有阶段同时活得下去"。省掉它，得到的就是 §3.4 里交为空的递减闭集。
:::
:::


::: {.callout .remark head="译注：上划线是闭包，不是补集；以及第 n 步那个球怎么选 / The bar is a closure, and how the ball is picked"}
::: {.bi}
**$\overline{V}_{n+1}$ is a closure, not a complement.** The bar means closure (2.26: $\overline{E}=E\cup E'$); the complement is written $E^{c}$ (2.18(g)). So (i) says the *closed* ball generated by $V_{n+1}$ still sits inside the *open* ball $V_{n}$. Read as a complement, the line would say $V_{n+1}^{c}\subset V_{n}$, which is not merely false but never wanted. In Chinese printings the bar is often set as $V_{n+1}$ with an overline that reads like a bar of negation; that misreading is the single most common place this proof is lost.

**Why a closure and not just $V_{n+1}\subset V_{n}$.** Because the remnant is defined as $K_{n}=\overline{V_{n}}\cap P$: nesting and compactness both live at the level of closures. Asking for $\overline{V}_{n+1}\subset V_{n}$ buys one extra thing for free — since $\overline{V}_{m}\subset\overline{V}_{n+1}$ for every $m>n$, the point $x_{n}$ stays excluded from every later remnant, which is what makes $\bigcap_{n}K_{n}$ miss every $x_{n}$.

**Why such a ball exists.** Write $V_{n}=B(a,r)$ and pick $q\in V_{n}\cap P$ with $q\neq x_{n}$; perfectness is what allows the second half of that choice, since if $x_{n}$ were the only point of $P$ in $V_{n}$ it would be an isolated point of $P$. Set $h=r-d(a,q)>0$ and $\rho=\tfrac12\min\{h,d(q,x_{n})\}>0$, then $V_{n+1}=B(q,\rho)$. Now $\overline{V}_{n+1}$ lies in the closed ball of radius $\rho$ about $q$, and every point of that ball is within $d(a,q)+\rho<r$ of $a$ (so (i) holds) and within $\rho<d(q,x_{n})$ of $q$ (so $x_{n}$ is outside it, (ii)); and $q\in V_{n+1}\cap P$ gives (iii).

**A numerical check.** $V_{n}=(0.2,0.4)$, $q=0.35$, $x_{n}=0.25$: $h=0.05$, $d(q,x_{n})=0.1$, $\rho=0.025$, so $\overline{V}_{n+1}=[0.325,0.375]\subset(0.2,0.4)$ and $0.25$ is outside it.

**The three clauses are three different jobs.** (i) keeps the remnants nested and inside a bounded closed set; (ii) is the kill; (iii) keeps $K_{n+1}$ nonempty so that 2.36 has something to say.
=== 
**$\overline{V}_{n+1}$ 是闭包，不是补集.** 上划线表示闭包（2.26：$\overline{E}=E\cup E'$），补集写作 $E^{c}$（2.18(g)）。所以 (i) 说的是：由 $V_{n+1}$ 生成的**闭**球仍落在**开**球 $V_{n}$ 之内。若读成补集，这一行就变成 $V_{n+1}^{c}\subset V_{n}$——不但不成立，而且整个论证从不需要它。中译本里这条上划线常常印得像个"否"号，这条证明最容易折在这一处。

**为什么要闭包，而不只是 $V_{n+1}\subset V_{n}$.** 因为残余定义为 $K_{n}=\overline{V_{n}}\cap P$：嵌套与紧性都住在闭包这一层。而要求 $\overline{V}_{n+1}\subset V_{n}$ 顺便白送一件事——对每个 $m>n$ 都有 $\overline{V}_{m}\subset\overline{V}_{n+1}$，于是 $x_{n}$ 从这一步起在**所有**后来的残余里都被排除，这正是 $\bigcap_{n}K_{n}$ 能漏掉每一个 $x_{n}$ 的原因。

**这样的球为什么存在.** 记 $V_{n}=B(a,r)$，先取 $q\in V_{n}\cap P$ 且 $q\neq x_{n}$——后半句靠完全性：若 $V_{n}$ 里只有 $x_{n}$ 一个 $P$ 的点，它就是 $P$ 的孤立点。令 $h=r-d(a,q)>0$，取 $\rho=\tfrac12\min\{h,d(q,x_{n})\}>0$，令 $V_{n+1}=B(q,\rho)$。此时 $\overline{V}_{n+1}$ 含在以 $q$ 为心、半径 $\rho$ 的闭球里；该闭球上的点到 $a$ 的距离 $\le d(a,q)+\rho<r$，故含于 $V_{n}$，(i) 成立；到 $q$ 的距离 $\le\rho<d(q,x_{n})$，故 $x_{n}$ 不在其中，(ii) 成立；又 $q\in V_{n+1}\cap P$，(iii) 成立。

**一个数值验算.** $V_{n}=(0.2,0.4)$、$q=0.35$、$x_{n}=0.25$：$h=0.05$、$d(q,x_{n})=0.1$，取 $\rho=0.025$，于是 $\overline{V}_{n+1}=[0.325,0.375]\subset(0.2,0.4)$，而 $0.25$ 在其外。

**三条各管一件事.** (i) 保证残余递减且始终待在一个有界闭集里；(ii) 是"杀点"；(iii) 保证 $K_{n+1}$ 非空，使 2.36 有话说。
:::
:::


::: {.callout .remark head="示例：把 2.43 的构造在 [0,1] 上走三步 / The construction, executed once"}
::: {.bi}
**What is being built.** A sequence of open balls $V_{1},V_{2},\dots$ with $\overline{V}_{n+1}\subset V_{n}$, each still meeting $P$, and with $x_{n}\notin\overline{V}_{n+1}$. Nothing else is produced. The survivor is whatever lies in $\bigcap_{n}\overline{V}_{n}$ — obtained at the end, never at any finite stage.

**The move at step $n$ has only two branches.** If $x_{n}$ is already outside $V_{n}$, shrink freely: pick any $q\in P\cap V_{n}$ and a small radius. If $x_{n}$ is inside, dodge: pick $q\in P\cap V_{n}$ with $q\neq x_{n}$, then take $\rho=\tfrac12\min\{r-d(a,q),\,d(q,x_{n})\}$ and set $V_{n+1}=B(q,\rho)$, where $V_{n}=B(a,r)$.

**Executed on $P=[0,1]$, with the imaginary list $0.5,\,0.25,\,0.75,\dots$.**
1. $V_{1}=(0.4,0.6)$; $x_{1}=0.5$ sits inside, so dodge with $q=0.45$: $\rho=\tfrac12\min\{0.05,0.05\}=0.025$, $V_{2}=(0.425,0.475)$.
2. $x_{2}=0.25$ is already outside $V_{2}$; just shrink to $V_{3}=(0.44,0.46)$.
3. $x_{3}=0.75$ is again outside; shrink to $V_{4}=(0.449,0.451)$.

**What the sequence delivers.** $\bigcap_{n}\overline{V}_{n}=\{0.45\}$, and $0.45$ is not on the list. The point was never computed at a finite stage — it is the residue of an infinite shrinking, and 2.36 is the only reason it exists at all.
=== 
**造的是什么.** 一列开球 $V_{1},V_{2},\dots$，满足 $\overline{V}_{n+1}\subset V_{n}$、每个都与 $P$ 相交、且 $x_{n}\notin\overline{V}_{n+1}$。构造只产出这一列球，不产出别的。幸存者是 $\bigcap_{n}\overline{V}_{n}$ 里的东西——在末尾才拿到，任何有限步都拿不到。

**第 $n$ 步只有两个分支.** 若 $x_{n}$ 已经在 $V_{n}$ 之外，随便缩：在 $P\cap V_{n}$ 任取一点、给一个小半径即可。若 $x_{n}$ 在里面，就躲：取 $q\in P\cap V_{n}$、$q\neq x_{n}$，令 $\rho=\tfrac12\min\{r-d(a,q),\,d(q,x_{n})\}$，取 $V_{n+1}=B(q,\rho)$，其中 $V_{n}=B(a,r)$。

**在 $P=[0,1]$ 上真走一遍，名单取 $0.5,\,0.25,\,0.75,\dots$。**
1. $V_{1}=(0.4,0.6)$；$x_{1}=0.5$ 就在里面，躲：$q=0.45$，$\rho=\tfrac12\min\{0.05,0.05\}=0.025$，得 $V_{2}=(0.425,0.475)$。
2. $x_{2}=0.25$ 本来就在 $V_{2}$ 外，直接缩到 $V_{3}=(0.44,0.46)$。
3. $x_{3}=0.75$ 也在外，缩到 $V_{4}=(0.449,0.451)$。

**这列球交出什么.** $\bigcap_{n}\overline{V}_{n}=\{0.45\}$，而 $0.45$ 不在名单上。这个点从来不是某一步算出来的，它是无穷次缩小的残渣；它之所以存在，唯一的依据就是 2.36。
:::
:::

::: {.callout .remark head="阐释：这个构造的设计说明书 / How the construction was designed"}
::: {.bi}
**The task, stated before any epsilon.** We have assumed $P=\{x_{1},x_{2},\dots\}$ and must produce a point of $P$ that is not on the list. The plan is to keep a shrinking piece of $P$ that has, at stage $n$, already repudiated $x_{1},\dots,x_{n}$; the survivor is whatever is left after infinitely many repudiations. Two separate questions follow, and they are answered by two different hypotheses: **can each single step be taken?** (perfectness) and **does an infinite sequence of steps leave anything?** (compactness). Everything else is bookkeeping.

**Deriving (i)–(iii) from the goal, not the other way round.** The survivor is $\bigcap_{n}K_{n}$, and the only tool that turns "every finite stage survives" into "all stages survive" is 2.36. So 2.36 dictates the shape of $K_{n}$: compact, nonempty, nested. Define $K_{n}=\overline{V_{n}}\cap P$ and each requirement becomes one clause —
- compact: $\overline{V_{n}}$ is closed and bounded, hence compact (2.41), and $K_{n}$ is a closed subset of it (2.35);
- nonempty: witnessed by (iii), since $V_{n}\subset\overline{V_{n}}$;
- nested: witnessed by (i), because closures nest;
and the requirement "the survivor is nobody on the list" becomes (ii): if $x_{n}\notin\overline{V}_{n+1}$, then $x_{n}\notin K_{m}$ for every $m>n$, so $x_{n}\notin\bigcap_{n}K_{n}$.

So the three clauses are not inventions. They are the translation of "nonempty intersection" and "avoid every $x_{n}$" into the language of closed balls.

**The same theorem, proved by growing instead of evicting.** Assume only that $P$ is nonempty and perfect. Attach to each finite word $s$ over $\{0,1\}$ an open ball $B_{s}$ with $P\cap B_{s}\neq\varnothing$ and $B_{s0},B_{s1}$ disjoint inside $B_{s}$. Inductively: given $p\in P\cap B_{s}$, perfectness supplies $q\in P\cap B_{s}$ with $q\neq p$; shrink about both until the two balls are disjoint and still inside $B_{s}$. Each infinite word $\omega$ then gives a nested family $B_{\omega|1}\supset B_{\omega|2}\supset\cdots$ of nonempty pieces of $P$ with radii tending to $0$; compactness makes the intersection a single point $x_{\omega}\in P$, and distinct words give distinct points. Hence $P$ has at least $2^{\aleph_{0}}$ points. Nothing is enumerated, nothing is evicted: the uncountability comes from infinitely many binary decisions, and it is this tree that the Cantor set of 2.44 makes visible.

**What each hypothesis buys, in one table.**

| Hypothesis | Spent on |
|---|---|
| $P$ perfect (no isolated point) | the next ball can always be found — both (i)(ii) in the eviction proof and the split in the growth proof |
| $P$ closed | $K_{n}=\overline{V_{n}}\cap P$ stays inside $P$ and is compact |
| $P\subset\mathbb{R}^{k}$ bounded (bounded closed balls) | 2.41, hence 2.36 applies |
| $P$ countable (assumption) | gives the list of targets — the only place countability is used |

**Drop any one and watch it fail.** Without perfectness the $1/n$ are isolated and step $n$ may have no room to move: in $\{1/n\}\cup\{0\}$ the ball around $1/n$ contains no other point of the set. Without compactness the infinite step is the one that breaks: in $\mathbb{Q}$ take $F_{n}=\mathbb{Q}\cap[\sqrt2,\sqrt2+1/n]$ — closed in $\mathbb{Q}$, nested, nonempty, empty intersection. Each single step is fine; the limit is not there.
=== 
**先立任务书，再谈 $\varepsilon$.** 我们已假设 $P=\{x_{1},x_{2},\dots\}$，要造出 $P$ 中一个不在名单上的点。办法是守住 $P$ 的一块越缩越小的残余，使它在第 $n$ 步已经否认了 $x_{1},\dots,x_{n}$；无穷多次否认之后剩下的就是幸存者。于是有两个分开的问题，分别由两条不同的假设回答：**每一步走得动吗**（完全性）；**走无穷多步之后还剩东西吗**（紧性）。其余都是记账。

**三条是从目标反推出来的.** 幸存者是 $\bigcap_{n}K_{n}$，而把"每个有限阶段都活着"升格成"所有阶段同时活着"的唯一工具是 2.36。所以 2.36 反过来规定了 $K_{n}$ 的形状：紧、非空、递减。取 $K_{n}=\overline{V_{n}}\cap P$，三条要求各自变成一句：
- 紧：$\overline{V_{n}}$ 闭且有界故紧（2.41），$K_{n}$ 是它的闭子集（2.35）；
- 非空：(iii) 保证，因为 $V_{n}\subset\overline{V_{n}}$；
- 递减：(i) 保证，因为闭包会嵌套；
而"幸存者不在名单上"变成 (ii)：若 $x_{n}\notin\overline{V}_{n+1}$，则对每个 $m>n$ 都有 $x_{n}\notin K_{m}$，故 $x_{n}\notin\bigcap_{n}K_{n}$。

所以那三条不是凭空开出的条件，而是把"交非空"与"躲开每个 $x_{n}$"翻译成闭球的语言。

**同一个定理，换成"生长"来证.** 只假设 $P$ 非空且完全。对每个 $\{0,1\}$ 上的有限词 $s$ 配一个开球 $B_{s}$，使 $P\cap B_{s}\neq\varnothing$，且 $B_{s0},B_{s1}$ 在 $B_{s}$ 内互不相交。归纳一步：给定 $p\in P\cap B_{s}$，完全性给出 $q\in P\cap B_{s}$、$q\neq p$；以这两点为心各缩一个小球，使之不交且仍在 $B_{s}$ 内。于是每条无穷词 $\omega$ 给出一族嵌套的非空 $B_{\omega|1}\supset B_{\omega|2}\supset\cdots$，半径趋于 $0$，由紧性交于唯一一点 $x_{\omega}\in P$；不同的词给出不同的点。故 $P$ 至少有 $2^{\aleph_{0}}$ 个点。这里没有枚举、没有驱逐：不可数来自无穷多次二选一，而 2.44 的 Cantor 集正是这棵树显形的样子。

**每条假设花在哪，一张表.**

| 假设 | 花在 |
|---|---|
| $P$ 完全（无孤立点） | 永远找得到下一个球——驱逐版里的 (i)(ii)，生长版里的那次二分 |
| $P$ 闭 | $K_{n}=\overline{V_{n}}\cap P$ 留在 $P$ 里，且紧 |
| $P\subset\mathbb{R}^{k}$ 有界（闭球有界） | 2.41，从而 2.36 可用 |
| $P$ 可数（反证假设） | 提供名单——可数性只用在这一处 |

**少一条就崩.** 没有完全性，$1/n$ 是孤立点，第 $n$ 步可能无处可动：在 $\{1/n\}\cup\{0\}$ 里，$1/n$ 附近的小球不含集合的别的点。没有紧性，崩在无穷那一步：在 $\mathbb{Q}$ 中取 $F_{n}=\mathbb{Q}\cap[\sqrt2,\sqrt2+1/n]$——在 $\mathbb{Q}$ 中闭、递减、非空，交却是空。每一步都走得动，极限不在那儿。
:::
:::


### 5.2 2.44：Cantor 集 / The Cantor set


::: {.callout .example head="2.44 Cantor 集（紧、完全、零测、不可数 / Compact, perfect, null, uncountable）"}
::: {.bi}
**2.44 The Cantor Set.** Let $E_{0}$ be the interval $[0,1]$. Remove the segment $(1/3,2/3)$, and let $E_{1}$ be the union of the intervals $[0,1/3]$, $[2/3,1]$. Remove the middle thirds of these intervals, and let $E_{2}$ be the union of $[0,1/9]$, $[2/9,3/9]$, $[6/9,7/9]$, $[8/9,1]$. Continuing in this way, we obtain a sequence of compact sets $E_{n}$ such that (a) $E_{1}\supset E_{2}\supset E_{3}\supset\cdots$; (b) $E_{n}$ is the union of $2^{n}$ intervals, each of length $3^{-n}$. The set
$$P=\bigcap_{n=1}^{\infty}E_{n}$$
is called the Cantor set. $P$ is clearly compact, and Theorem 2.36 shows that $P$ is not empty. No segment of the form $((3k+1)/3^{m},(3k+2)/3^{m})$ has a point in common with $P$. To show that $P$ is perfect, it is enough to show that $P$ contains no isolated point. Let $x\in P$, and let $S$ be any segment containing $x$. Let $I_{n}$ be that interval of $E_{n}$ which contains $x$. Choose $n$ large enough so that $I_{n}\subset S$. Let $x_{n}$ be an endpoint of $I_{n}$ with $x_{n}\neq x$. Then $x_{n}\in P$, so $x$ is a limit point of $P$.
=== 
**2.44 Cantor 集.** 令 $E_{0}$ 为区间 $[0,1]$。去掉线段 $(1/3,2/3)$，令 $E_{1}$ 为区间 $[0,1/3]$、$[2/3,1]$ 之并。再去掉这两个区间中间的三分之一，令 $E_{2}$ 为 $[0,1/9]$、$[2/9,3/9]$、$[6/9,7/9]$、$[8/9,1]$ 之并。如此继续，得到一列紧集 $E_{n}$，满足 (a) $E_{1}\supset E_{2}\supset E_{3}\supset\cdots$；(b) $E_{n}$ 是 $2^{n}$ 个区间之并，每个区间长为 $3^{-n}$。集合
$$P=\bigcap_{n=1}^{\infty}E_{n}$$
叫做 **Cantor 集**。$P$ 显然紧，且由定理 2.36 知 $P$ 非空。形如 $((3k+1)/3^{m},(3k+2)/3^{m})$ 的线段与 $P$ 没有公共点。要证 $P$ 是完全集，只需证 $P$ 不含孤立点：取 $x\in P$，任取含 $x$ 的线段 $S$，令 $I_{n}$ 为 $E_{n}$ 中含 $x$ 的那个区间；取 $n$ 足够大使 $I_{n}\subset S$，再取 $I_{n}$ 的一个端点 $x_{n}\neq x$。由构造 $x_{n}\in P$，故 $x$ 是 $P$ 的极限点。
:::
:::


::: {.callout .remark head="阐释：它是反例机器 / Why this set keeps getting used"}
::: {.bi}
**Four properties at once.** $P$ is compact (closed and bounded, or 2.36 applied to the nested $E_{n}$), perfect (no isolated points), has empty interior (no segment survives), and has measure zero: the total length left at stage $n$ is $2^{n}3^{-n}=(2/3)^{n}\to0$. By 2.43 it is uncountable. So $P$ is an uncountable set of measure zero, and its cardinality is that of $\mathbb{R}$ — the standard example showing that "uncountable" and "positive measure" are independent notions.

**What it is used for later.** Every function with a pathological behaviour is either built on $P$ or tested against it: the Cantor function (continuous, nondecreasing, derivative $0$ off $P$, yet not constant), indicator functions of fat Cantor sets (measurable, Riemann-integrable answers differ), and counterexamples about uniform convergence. Expect to meet it again in [1402 积分与收敛定理](1402-积分与收敛定理.html).

**One reading tip.** $P$ is the set of points in $[0,1]$ whose base-3 expansion uses only the digits $0$ and $2$ (with the usual convention about expansions ending in all $2$'s). This makes "remove the middle third" and "forbid the digit $1$" obviously the same operation, and makes the product structure $P\cong\{0,2\}^{\mathbb{N}}$ visible — which is the shortest proof that $P$ is uncountable.
=== 
**四个性质同时到手.** $P$ 紧（闭且有界，或直接对递减的 $E_{n}$ 用 2.36）、完全（无孤立点）、内部为空（没有线段活下来）、测度为零：第 $n$ 步剩下的总长是 $2^{n}3^{-n}=(2/3)^{n}\to0$。由 2.43 它不可数。于是 $P$ 是一个零测的不可数集，其基数与 $\mathbb{R}$ 相同——这是"不可数"与"正测度"互相独立的标准例子。

**后面拿它干什么.** 每个病态函数要么以 $P$ 为底造，要么拿 $P$ 去检验：Cantor 函数（连续、不减、在 $P$ 外导数为 $0$，却不常值）、胖 Cantor 集的示性函数（可测，但 Riemann 可积性随构造而变）、以及关于一致收敛的种种反例。在 [1402 积分与收敛定理](1402-积分与收敛定理.html) 里还会再见。

**一个读法提示.** $P$ 就是 $[0,1]$ 中三进制展开只含数字 $0$ 与 $2$ 的点之集（约定不以全 $2$ 结尾）。这让"去掉中间三分之一"与"禁止数字 $1$"显然是同一个操作，也让乘积结构 $P\cong\{0,2\}^{\mathbb{N}}$ 直接可见——这是 $P$ 不可数的最短证明。
:::
:::


### 5.3 距离可达：为什么这里必须是"紧"而不是"闭" / Distance attainment: compact, not merely closed


::: {.callout .proposition head="命题（自建）：点到紧集的距离取到 / Distance to a compact set is attained"}
::: {.bi}
**Proposition.** Let $X$ be a metric space, $K\subset X$ nonempty and compact, $p\in X$. Put
$$\operatorname{dist}(p,K)=\inf_{q\in K}d(p,q).$$
Then there is $q_{0}\in K$ with $d(p,q_{0})=\operatorname{dist}(p,K)$.

*Proof.* The function $f(q)=d(p,q)$ is continuous on $K$, since $|d(p,q)-d(p,q')|\le d(q,q')$. By 4.16 applied to the compact metric space $K$, $f$ attains its infimum at some $q_{0}\in K$.
=== 
**命题.** 设 $X$ 是度量空间，$K\subset X$ 非空且紧，$p\in X$。令
$$\operatorname{dist}(p,K)=\inf_{q\in K}d(p,q).$$
则存在 $q_{0}\in K$ 使 $d(p,q_{0})=\operatorname{dist}(p,K)$。

*证明.* 函数 $f(q)=d(p,q)$ 在 $K$ 上连续，因为 $|d(p,q)-d(p,q')|\le d(q,q')$。对紧度量空间 $K$ 用 4.16，$f$ 在某个 $q_{0}\in K$ 处取到下确界。
:::
:::


::: {.callout .remark head="反例：两端都闭，距离却取不到 / Two closed sets, distance zero, no nearest pair"}
::: {.bi}
**The counterexample.** In $\mathbb{R}^{2}$ take
$$F=\{(x,0):x\in\mathbb{R}\},\qquad G=\{(x,1/x):x>0\}.$$
Both are closed in $\mathbb{R}^{2}$: $F$ is a line, and $G$ is the graph of a continuous function on the closed-in-itself set $(0,\infty)$ which escapes to infinity as $x\to0^{+}$, so it contains all its limit points. They are disjoint. And
$$\operatorname{dist}(F,G)=\inf_{t>0}\Big|\Big(t,0\Big)-\Big(t,\frac1t\Big)\Big|=\inf_{t>0}\frac1t=0,$$
approached along the vertical pairs $(t,0)$ and $(t,1/t)$ as $t\to\infty$. Yet no pair $(p,q)\in F\times G$ has $d(p,q)=0$, since $G$ never meets the $x$-axis. So the infimum is not attained. Neither set is compact ($F$ is unbounded; $G$ is unbounded and, one checks, not contained in any compact set).

**Where compactness enters.** In the proof above, compactness of $K$ is exactly what turns "inf" into "min". With only closedness, the minimising sequence may drift to infinity, and that is precisely what happens here.
=== 
**反例.** 在 $\mathbb{R}^{2}$ 中取
$$F=\{(x,0):x\in\mathbb{R}\},\qquad G=\{(x,1/x):x>0\}.$$
两者在 $\mathbb{R}^{2}$ 中都闭：$F$ 是直线；$G$ 是连续函数在 $(0,\infty)$ 上的图像，$x\to0^{+}$ 时函数值逃向无穷，所以 $G$ 含自己所有的极限点。两者不交。而
$$\operatorname{dist}(F,G)=\inf_{t>0}\Big|\Big(t,0\Big)-\Big(t,\frac1t\Big)\Big|=\inf_{t>0}\frac1t=0,$$
沿竖直线对 $(t,0)$ 与 $(t,1/t)$ 在 $t\to\infty$ 时逼近 $0$。但没有一对 $(p,q)\in F\times G$ 使 $d(p,q)=0$，因为 $G$ 从不与 $x$ 轴相交。所以下确界取不到。两个集合都不紧（$F$ 无界；$G$ 无界，且容易看出不含于任何紧集）。

**紧性在哪里起作用.** 上面证明里，$K$ 的紧性正是把"inf"变成"min"的那一步。只有闭性时，极小化序列可以漂向无穷——这里就漂了。
:::
:::


::: {.callout .note head="单点对闭集：看起来“闭就够”，其实还是紧在干活 / Point versus closed set: compactness in disguise"}
::: {.bi}
In $\mathbb{R}^{k}$ the point-to-closed-set version does hold with only "closed": given closed nonempty $F$ and $p$, the set $F\cap\overline{B}(p,\operatorname{dist}(p,F)+1)$ is closed and bounded, hence compact by 2.41, and 4.16 applies to it. So "closed" alone looks sufficient — but the step that makes it sufficient **is** Heine–Borel. The honest statement is: in $\mathbb{R}^{k}$, compactness of the bounded closed shell does the work; in a general metric space, even point-to-closed-set can fail, and in infinite-dimensional spaces it does (certain closed hyperplanes in $C[0,1]$ have no nearest point). Nothing here is a special virtue of closedness.

**This is the practical answer to "why compact, not closed".** A closed set only promises that limits of *convergent* sequences stay inside. A compact set promises that the minimising sequence has a convergent subsequence at all — which is what an infimum needs.
=== 
在 $\mathbb{R}^{k}$ 里，"点对闭集"确实只用"闭"就成立：给定闭的非空 $F$ 与点 $p$，集合 $F\cap\overline{B}(p,\operatorname{dist}(p,F)+1)$ 闭且有界，由 2.41 紧，再对它用 4.16。于是"闭"看起来够了——但让"闭"够用的那一步**就是** Heine–Borel。诚实的说法是：在 $\mathbb{R}^{k}$ 里是那块有界闭壳的紧性在干活；在一般度量空间里连"点对闭集"都可能失败，在无限维空间里确实会失败（$C[0,1]$ 中某些闭超平面没有最近点）。这里没有哪一步是"闭"本身的功劳。

**这就是"为什么是紧不是闭"的实用回答.** 闭集只保证**收敛**序列的极限留在里面；紧集保证极小化序列**存在收敛子列**——而下确界要的正是这个。
:::
:::


## 6. 连通集：紧之外的另一根柱子（2.45–2.47）/ Connected sets, the other pillar


::: {.callout .note head="为什么这一节也被收了进来 / Why connectedness is here at all"}
::: {.bi}
The commissioned outline stopped at 2.44, and so did §2–§5 of this note. But 2.45–2.47 are the other half of Chapter 2's topological vocabulary: compactness says a cover can be cut down to finitely many sets, connectedness says a set cannot be cut into two. Neither implies the other — the Cantor set is compact, perfect and totally disconnected, while $(0,1)$ is connected and not compact — and almost every "tame versus pathological" verdict later in the book spends one of the two. So they are read here, in the book's order, under the same conventions.

**A note on the text layer.** In the retyped PDF used throughout, the overlines in 2.45 and in the proof of 2.47 are lost: it prints "$A\cap B$ and $A\cap B$" where the page reads $A\cap\overline{B}$ and $\overline{A}\cap B$, and it prints "A ad B" for "A and B". The quotations below restore them; both fixes are checked against the printed page (PDF p50–51, book p38–39).
=== 
约稿提纲到 2.44 为止，本篇 §2–§5 也停在那里。但 2.45–2.47 是第 2 章拓扑词汇的另一半：紧性说覆盖可以砍到有限多个，连通性说集合没法被切成两块。两者谁也不推谁——Cantor 集紧、完全、却完全不连通；$(0,1)$ 连通却不紧——而全书后面几乎每一条"温顺还是病态"的判断，都要花掉其中一条。所以按原文顺序也读一遍，体例不变。

**关于文字层的一点说明.** 本篇一直用的那本重排 PDF 里，2.45 与 2.47 证明中的上划线丢了：它把 $A\cap\overline{B}$ 与 $\overline{A}\cap B$ 都印成 $A\cap B$，还把 "A and B" 印成 "A ad B"。下面引文把上划线补回，两处都与纸面核对过（PDF 第 50–51 页，书页 38–39）。
:::
:::


::: {.callout .definition head="2.45 定义（分离 / separated）"}
::: {.bi}
**2.45 Definition.** Two subsets $A$ and $B$ of a metric space $X$ are said to be *separated* if both $A\cap\overline{B}$ and $\overline{A}\cap B$ are empty, i.e., if no point of $A$ lies in the closure of $B$ and no point of $B$ lies in the closure of $A$.

**(The unnumbered sentence that follows.)** A set $E\subset X$ is said to be *connected* if $E$ is not a union of two nonempty separated sets.
=== 
**2.45 定义.** 度量空间 $X$ 的两个子集 $A,B$ 称为**分离的**，若 $A\cap\overline{B}$ 与 $\overline{A}\cap B$ 都空，即 $A$ 中没有点落在 $B$ 的闭包里，$B$ 中也没有点落在 $A$ 的闭包里。

**（紧接定义的一句，原文未编号）** 若 $E$ 不是两个非空分离集之并，则称 $E$ **连通**。
:::
:::


::: {.callout .remark head="2.46 注（分离强于不交 / separated is stronger than disjoint）"}
::: {.bi}
**2.46 Remark.** Separated sets are of course disjoint, but disjoint sets need not be separated. For example, the interval $[0,1]$ and the segment $(1,2)$ are *not* separated, since $1$ is a limit point of $(1,2)$. However, the segments $(0,1)$ and $(1,2)$ *are* separated.
=== 
**2.46 注.** 分离的集合当然不交，但不交的集合未必分离。例如区间 $[0,1]$ 与线段 $(1,2)$ **不**分离，因为 $1$ 是 $(1,2)$ 的极限点；而线段 $(0,1)$ 与 $(1,2)$ 是分离的。
:::
:::


::: {.callout .theorem head="2.47 定理（实轴的连通子集恰是区间 / connected iff it has the interval property）"}
::: {.bi}
**2.47 Theorem.** A subset $E$ of the real line $\mathbb{R}^{1}$ is connected if and only if it has the following property: If $x\in E$, $y\in E$, and $x<z<y$, then $z\in E$.

*Proof.* If there exist $x\in E$, $y\in E$, and some $z\in(x,y)$ such that $z\notin E$, then $E=A_{z}\cup B_{z}$ where
$$A_{z}=E\cap(-\infty,z),\qquad B_{z}=E\cap(z,\infty).$$
Since $x\in A_{z}$ and $y\in B_{z}$, $A$ and $B$ are nonempty. Since $A_{z}\subset(-\infty,z)$ and $B_{z}\subset(z,\infty)$, they are separated. Hence $E$ is not connected.

To prove the converse, suppose $E$ is not connected. Then there are nonempty separated sets $A$ and $B$ such that $A\cup B=E$. Pick $x\in A$, $y\in B$, and assume (without loss of generality) that $x<y$. Define
$$z=\sup\,(A\cap[x,y]).$$
By Theorem 2.28, $z\in\overline{A}$; hence $z\notin B$. In particular, $x\le z<y$.

If $z\notin A$, it follows that $x<z<y$ and $z\notin E$.

If $z\in A$, then $z\notin\overline{B}$, hence there exists $z_{1}$ such that $z<z_{1}<y$ and $z_{1}\notin B$. Then $x<z_{1}<y$ and $z_{1}\notin E$.
=== 
**2.47 定理.** 实轴 $\mathbb{R}^{1}$ 的子集 $E$ 连通，当且仅当它具有下述性质：若 $x\in E$、$y\in E$ 且 $x<z<y$，则 $z\in E$。

*证明.* 若存在 $x\in E$、$y\in E$ 与某个 $z\in(x,y)$ 使 $z\notin E$，则 $E=A_{z}\cup B_{z}$，其中
$$A_{z}=E\cap(-\infty,z),\qquad B_{z}=E\cap(z,\infty).$$
因 $x\in A_{z}$、$y\in B_{z}$，故二者非空。又 $A_{z}\subset(-\infty,z)$、$B_{z}\subset(z,\infty)$，故它们分离。于是 $E$ 不连通。

反之，设 $E$ 不连通。则有非空的分离集 $A,B$ 使 $A\cup B=E$。取 $x\in A$、$y\in B$，不妨设 $x<y$。令
$$z=\sup\,(A\cap[x,y]).$$
由定理 2.28，$z\in\overline{A}$；故 $z\notin B$。特别地 $x\le z<y$。

若 $z\notin A$，则 $x<z<y$ 且 $z\notin E$。

若 $z\in A$，则 $z\notin\overline{B}$，于是存在 $z_{1}$ 使 $z<z_{1}<y$ 且 $z_{1}\notin B$。此时 $x<z_{1}<y$ 且 $z_{1}\notin E$。
:::
:::


::: {.callout .remark head="阐释：两种「分不开」的写法，以及它们与紧的关系 / Two ways of saying it, and the relation to compactness"}
::: {.bi}
**Topological versus order-theoretic.** Separatedness is topological: two pieces that never touch each other's closure — no metric, no order, nothing but closures. The interval property is arithmetic: between any two points of $E$ nothing is missing. 2.47 says that on the line these are the same condition, which is why "connected" on $\mathbb{R}$ can simply be read as "interval", and why the theorem needs no picture at all.

**Why closures, and not merely "no shared limit points".** Since $\overline{B}=B\cup B'$, the condition splits in two: $A\cap\overline{B}=(A\cap B)\cup(A\cap B')$ is empty exactly when $A$ misses $B$ *and* $A$ misses every limit point of $B$. Disjointness is therefore one half of the definition, not a theorem about it — a point of $A\cap B$ would already be a point of $\overline{B}$. Read instead as the weaker "neither set contains a limit point of the other", the condition fails: $A=B=\{0\}$ has no limit points at all, so the weak version would call $\{0\}$ and $\{0\}$ separated, hence $\{0\}$ disconnected. Sharing a point is exactly what "not split" means.

**A corollary worth keeping.** If $A$ and $B$ are both closed, then $\overline{B}=B$, so $A\cap\overline{B}=A\cap B$ and separated $\iff$ disjoint. The two notions part company exactly when one of the sets is not closed — which is what 2.46 exhibits: $[0,1]$ is closed, $(1,2)$ is not, and $1$ is where the two closures meet.

**Where 2.28 does the work.** The converse half assumes a cut and hunts for a hole. It takes $z=\sup(A\cap[x,y])$ — the rightmost position at which the cut is still glued to $A$ — then splits into two cases: either $z$ fell out of $E$, and the hole is $z$ itself; or $z\in A$, and then the fact that $z\notin\overline{B}$ leaves a gap $(z,z_{1})$ containing no point of $B$, which is again a hole. Closure gives $z\in\overline{A}$; separatedness gives $z\notin B$; 2.28 gives the sup inside the closure. It is the same 2.28 that 4.16 spends later.

**The second case, line by line — and why the closure is not decoration.** Suppose $z\in A$. First, $z\notin\overline{B}$: separatedness says $A\cap\overline{B}=\varnothing$ and $z\in A$. Second, $z<y$: we have $z\le y$ because $z$ is the sup of a subset of $[x,y]$, and $z\neq y$ because $y\in B$ while $z\notin B$. So there is room strictly to the right of $z$. Third, "not in the closure" is a statement about a *neighbourhood*, not a point: $z\notin\overline{B}$ means some ball $B(z,r)$ misses $B$, so every $z_{1}\in(z,\min\{y,z+r\})$ satisfies $z_{1}\notin B$. Fourth, such a $z_{1}$ is not in $A$ either: $z_{1}>z=\sup(A\cap[x,y])$ while $z_{1}<y$, so $z_{1}\in[x,y]$, and an element of $A\cap[x,y]$ above the sup is impossible. Hence $z_{1}\notin A\cup B=E$ — the hole is just to the right of $z$.

Note what this step would look like with mere disjointness instead of separatedness: $z\notin B$ would be all we know, and $B$ could accumulate at $z$ from the right, leaving no room to pick $z_{1}$. That is precisely the gap between 2.46's two notions, and the reason 2.45 is stated with closures.

**Compactness and connectedness are independent.** $(0,1)$ is connected and not compact. The Cantor set is compact, perfect, and *totally* disconnected: split it into $P\cap(-\infty,1/3]$ and $P\cap[2/3,\infty)$, and both halves are closed, nonempty and separated — indeed every point of $P$ has arbitrarily small neighborhoods that are again disconnected. What the two properties give together is sharper: in $\mathbb{R}$, a nonempty set is compact and connected exactly when it is a closed interval $[a,b]$ (a single point included); in $\mathbb{R}^{k}$, connected open sets are path connected, while connected sets need not be — the topologist's sine curve is the standard witness, and that distinction only shows up from dimension two onwards.
=== 
**拓扑的与序的.** 分离是纯拓扑的说法：两块互不落在对方的闭包里，不涉及度量、不涉及次序。区间性质是算术说法：`E` 里任意两点之间不缺东西。2.47 说在实轴上这两件事是同一个条件——这就是为什么在直线上"连通"可以直接读成"区间"，也是为什么这条定理全程不需要画图。

**为什么用闭包，而不是只写「互不含对方的极限点」.** 因 $\overline{B}=B\cup B'$，条件正好拆成两半：$A\cap\overline{B}=(A\cap B)\cup(A\cap B')$ 为空，等价于 $A$ 不含 $B$ 的点**且**不含 $B$ 的极限点。所以「不交」是定义的一半，不是关于定义的定理——$A\cap B$ 里若有点，那个点本来就落在 $\overline{B}$ 里。若改写成弱版「互不含对方的极限点」，会立即失效：$A=B=\{0\}$ 根本没有极限点，弱版就会判 $\{0\}$ 与 $\{0\}$ 分离，从而判 $\{0\}$ 不连通。共享一个点，恰恰就是「没被切开」的意思。

**一条值得记住的推论.** 若 $A,B$ 都闭，则 $\overline{B}=B$，于是 $A\cap\overline{B}=A\cap B$，分离 $\iff$ 不交。两个概念只在有一方不闭时才分家——2.46 的例子正是这个结构：$[0,1]$ 闭、$(1,2)$ 不闭，而 $1$ 正是两个闭包相接的地方。

**出力的是 2.28.** 反方向假设 `E` 被切开，然后去找洞。它取 `z = sup(A ∩ [x,y])`——切口上仍然粘着 `A` 的最右位置——再分两种情形：`z` 掉出了 `E`，那 `z` 本身就是洞；或者 `z` 仍在 `A` 里，此时 `z ∉ closure B` 意味着 `(z, z₁)` 这段里没有 `B` 的点，也是洞。闭包给出 `z ∈ closure A`，分离性给出 `z ∉ B`，2.28 给出那个 sup 落在闭包里。这正是后来 4.16 花掉的同一条 2.28。

**第二种情形，逐句拆开——以及为什么闭包不是装饰.** 设 `z ∈ A`。其一，`z ∉ closure B`：分离性说 `A ∩ closure B = ∅`，而 `z ∈ A`。其二，`z < y`：因 `z` 是 `[x,y]` 某子集的上确界，故 `z ≤ y`；又 `y ∈ B` 而 `z ∉ B`，故 `z ≠ y`。于是 `z` 右边确有空间。其三，"不在闭包里"是关于**邻域**的判断，不是关于一个点的判断：`z ∉ closure B` 意味着存在球 `B(z,r)` 与 `B` 不交，于是任何 `z₁ ∈ (z, min{y, z+r})` 都满足 `z₁ ∉ B`。其四，这样的 `z₁` 也不在 `A` 里：`z₁ > z = sup(A ∩ [x,y])` 而 `z₁ < y`，故 `z₁ ∈ [x,y]`，而 `A ∩ [x,y]` 里不可能有高于上确界的元素。因此 `z₁ ∉ A ∪ B = E`——洞就在 `z` 右边一点。

注意这一步若换成"只是不交"会怎样：那时只知道 `z ∉ B`，而 `B` 完全可以从右侧向 `z` 聚集，取不到 `z₁`。这正是 2.46 那两个概念的落差，也是 2.45 必须用闭包陈述的原因。

**紧与连通互不包含.** `(0,1)` 连通、不紧。Cantor 集紧、完全、却**完全不连通**：把它切成 `P ∩ (-∞, 1/3]` 与 `P ∩ [2/3, ∞)`，两半都闭、非空、分离；而且 `P` 的每一点都有任意小的邻域仍然不连通。两条合起来才有更硬的结论：在 `ℝ` 里，非空集合既紧又连通，当且仅当它是闭区间 `[a,b]`（退化为一点也算）；在 `ℝ^k` 里，连通的开集必道路连通，而连通集不必——拓扑正弦曲线是标准反例，这个区别要到二维以上才出现。
:::
:::


## 7. 中文版为什么难读 / Why the Chinese edition grates


::: {.callout .note head="说明 / Scope of this section"}
::: {.bi}
The quotations below are from the Chinese edition of Rudin in `library/books/` (book pages 31–35, the section 紧集 / 完全集). Only rendering choices are discussed, not the translator's competence: every item below is a place where a different wording would cost the reader less. Each item ends with a suggested rendering.
=== 
下面引的都是 `library/books/` 里那本中译本的原文（书页 31–35，"紧集 / 完全集"两节）。只谈译法，不谈译者水平：每一条都是"换一种写法读者能少费点力"的地方。每条末尾给出建议写法。
:::
:::


::: {.callout .remark head="问题一：紧的 / 紧集 / 紧空间，三层没有分开 / Three levels of compact collapsed"}
::: {.bi}
The edition writes 2.32 as "子集 $K$ 叫做紧的" (adjective), 2.34 as "紧子集", but 2.35 as "凡紧集的闭子集都是紧集" — where the conclusion is about $F$, a *subset*, and calling it 紧集 invites the reader to hear "compact space". Then 2.33 introduces "紧度量空间", a third thing again. The English has the same three levels but marks them with prepositions: compact, compact subset, compact relative to $X$, compact metric space.

**Better.** Fix 紧 as the adjective, and write the relativised form explicitly: "$K$ 作为 $X$ 的子集是紧的（compact relative to $X$）"; after 2.33, add one sentence: "由 2.33，此后不再区分'紧子集'与'紧空间'——$K$ 紧即指 $K$ 自身作为度量空间紧。"
=== 
中译本 2.32 写"子集 $K$ 叫做紧的"（形容词），2.34 写"紧子集"，到 2.35 却写"凡紧集的闭子集都是紧集"——这里的结论说的是 $F$，一个**子集**，叫它"紧集"会让读者听成"紧空间"。接着 2.33 又引入"紧度量空间"，那是第三层。英文同样有三层，但用介词标住了：compact、compact subset、compact relative to $X$、compact metric space。

**更好的写法.** 把"紧"固定为形容词，相对紧写全："$K$ 作为 $X$ 的子集是紧的（compact relative to $X$）"；在 2.33 之后补一句："由 2.33，此后不再区分'紧子集'与'紧空间'——说 $K$ 紧，即指 $K$ 自身作为度量空间紧。"
:::
:::


::: {.callout .remark head="问题二：'含有'一个'子覆盖'，族包含族被读成元素包含 / A family containing a family"}
::: {.bi}
2.32 reads "如果 $K$ 的每个开覆盖总含有一个有限子覆盖". The verb 含有 suggests "contains some members", but what is claimed is that one **family** is contained in another family. A reader who parses 含有 element-wise will think a finite subcover is a finite subset of $K$, and 2.33 will then be unreadable.

**Better.** "对 $K$ 的任意开覆盖 $\{G_{\alpha}\}$，都可从其中挑出有限多个成员 $G_{\alpha_{1}},\dots,G_{\alpha_{n}}$，使 $K\subset G_{\alpha_{1}}\cup\cdots\cup G_{\alpha_{n}}$。" Putting 挑出 in place of 含有 makes the operation concrete, and the displayed formula says what "covers" means without relying on the word.
=== 
2.32 写"如果 $K$ 的每个开覆盖总含有一个有限子覆盖"。"含有"这个动词听起来是"包含若干成员"，而命题说的是一个**族**包含于另一个族。按元素方式理解"含有"的读者，会以为有限子覆盖是 $K$ 的有限子集，接着 2.33 就读不下去了。

**更好的写法.** "对 $K$ 的任意开覆盖 $\{G_{\alpha}\}$，都可从其中挑出有限多个成员 $G_{\alpha_{1}},\dots,G_{\alpha_{n}}$，使 $K\subset G_{\alpha_{1}}\cup\cdots\cup G_{\alpha_{n}}$。"用"挑出"替掉"含有"，操作就具体了；再让式子自己说明"覆盖"是什么意思，不必依赖这个词。
:::
:::


::: {.callout .remark head="问题三：子覆盖 / 子组 / 盖住，同一个东西三个名字 / Three names for one object"}
::: {.bi}
The edition says 有限子覆盖 in 2.32, "$\Omega$ 的一个有限子组 $\Phi$" in the proof of 2.35, and "不能被 $\{G_{\alpha}\}$ 的任何子组盖住" in 2.40. The reader has to guess that 子组 $=$ 子覆盖, and 盖住 $=$ 覆盖. Worse, 组 (group) collides with the algebraic meaning in a book that will later discuss groups of transformations.

**Better.** Pick 子族 for "subcollection" and 有限子覆盖 for the property, and define once: "覆盖 $\{G_{\alpha}\}$ 的一个**子族**，若它仍然覆盖 $K$，就称为 $K$ 的一个**子覆盖**；成员只有有限多个时叫**有限子覆盖**。" Thereafter use 覆盖 as the only verb, and drop 盖住.
=== 
中译本 2.32 用"有限子覆盖"，2.35 的证明里用"$\Omega$ 的一个有限子组 $\Phi$"，2.40 里又用"不能被 $\{G_{\alpha}\}$ 的任何子组盖住"。读者得自己猜出 子组 $=$ 子覆盖、盖住 $=$ 覆盖。更麻烦的是"组"（group）会与代数里的群撞车，而这本书后面真要讨论变换群。

**更好的写法.** 用"子族"对译 subcollection，"有限子覆盖"留给性质本身，并定义一次："覆盖 $\{G_{\alpha}\}$ 的一个**子族**若仍然覆盖 $K$，就称为 $K$ 的一个**子覆盖**；成员只有有限多个时叫**有限子覆盖**。"此后动词只用"覆盖"，不要"盖住"。
:::
:::


::: {.callout .remark head="问题四：完全集 vs 完备，一字之差两件事 / Perfect versus complete"}
::: {.bi}
2.43 reads "令 $P$ 是 $\mathbb{R}^{k}$ 中的非空完全集", while Chapter 3 renders "complete" as 完备. 完全 (perfect: closed with no isolated points) and 完备 (complete: every Cauchy sequence converges) are orthogonal notions, and 2.43's proof uses compactness, which in $\mathbb{R}^{k}$ does imply both — so the two words sit one line apart in the reader's mind with no warning. This is the single most expensive collision in the section.

**Better.** Translate perfect set as 完全集 and add, at first occurrence, "（perfect；与第 3 章的'完备'（complete）无关：完全集说的是'闭且无孤立点'，完备说的是'Cauchy 列收敛'）". If a different word is acceptable, 无孤立点的闭集 is unambiguous, at the cost of length.
=== 
2.43 写"令 $P$ 是 $\mathbb{R}^{k}$ 中的非空完全集"，而第 3 章把 complete 译作"完备"。完全（perfect：闭且无孤立点）与完备（complete：Cauchy 列收敛）是两件正交的事，而 2.43 的证明用的紧性在 $\mathbb{R}^{k}$ 里恰好蕴含这两者——于是两个词在读者脑里只隔一行，却没有任何提醒。这是全节里最贵的一处撞车。

**更好的写法.** perfect set 译"完全集"，首次出现处补一句："（perfect；与第 3 章的'完备'（complete）无关：完全集说的是'闭且无孤立点'，完备说的是'Cauchy 列收敛'）。"若能换词，"无孤立点的闭集"没有歧义，代价是长。
:::
:::


::: {.callout .remark head="问题五：$k$-方格不是方格 / A $k$-cell is a box, not a grid square"}
::: {.bi}
2.40 reads "每个 $k$-方格是紧集". A cell is a product of intervals, $[a_{1},b_{1}]\times\cdots\times[a_{k},b_{k}]$: its sides may have different lengths, and $k$ may be any positive integer. 方格 suggests a square in a grid — two-dimensional, unit-sized, part of a tessellation — and none of that is intended. For the record, this repository already renders $k$-cell two ways: 1102 uses 胞腔, and this note follows the agreed term 方体; they denote the same object.

**Better.** "K-方体（$k$-cell）：$[a_{1},b_{1}]\times\cdots\times[a_{k},b_{k}]$"，与术语表统一。若要保留"格"字，至少写明"各边不必等长，$k$ 为任意正整数"。
=== 
2.40 写"每个 $k$-方格是紧集"。cell 是区间之积 $[a_{1},b_{1}]\times\cdots\times[a_{k},b_{k}]$：各边长度可以不同，$k$ 可以是任意正整数。"方格"暗示网格里的小正方形——二维、单位大小、属于某个剖分——这些都不是原意。顺便记一笔：本库里 $k$-cell 已有两种译法——[1102 度量空间与紧致性](1102-度量空间与紧致性.html)用“胞腔”，本篇按约定用“方体”，两者指同一个对象。

**更好的写法.** "K-方体（$k$-cell）：$[a_{1},b_{1}]\times\cdots\times[a_{k},b_{k}]$"，与术语表统一。若一定要保留"格"字，至少注明"各边不必等长，$k$ 为任意正整数"。
:::
:::


::: {.callout .note head="一处好译法值得记 / One good decision worth recording"}
::: {.bi}
2.38 in English says "intervals"; the Chinese edition says 闭区间. That is a repair, not a literal rendering: as §3.6 shows, the statement is false for nested open intervals, and the printed proof only handles $[a_{n},b_{n}]$. The translator closed a hole in the original. This note follows that reading.
=== 
2.38 的英文只说 "intervals"，中译本写"闭区间"。这是修补，不是直译：如 §3.6 所示，命题对递减开区间是假的，而印出来的证明只处理 $[a_{n},b_{n}]$。译者替原文堵了一个洞。本篇沿用这个读法。
:::
:::


## 8. 反例清单 / Counterexamples


::: {.callout .note head="怎么用这张表 / How to use the table"}
::: {.bi}
Every row is an open cover with no finite subcover — that is the only way to disprove compactness. Read the table as a checklist: when a proof seems to need only "closed" or only "bounded", find the row where that hypothesis alone fails.
=== 
每一行都是一个没有有限子覆盖的开覆盖——这是推翻紧性的唯一办法。把这张表当检查清单用：当某个证明看起来只需要"闭"或只需要"有界"时，就到表里找那一行，看单靠这条假设是怎么垮的。
:::
:::


| 反例 / Counterexample | 所处空间 / Space | 有界？闭？ / Bounded, closed | 打穿它的开覆盖 / The cover that kills it |
|---|---|---|---|
| $(0,1)$ | $\mathbb{R}$ | 有界、不闭 | $\{(1/n,1):n\ge2\}$，无有限子覆盖 |
| $[0,\infty)$ | $\mathbb{R}$ | 闭、无界 | $\{(-1,n):n\ge1\}$ |
| $\mathbb{R}$ | $\mathbb{R}$ | 闭、无界 | $\{(-n,n):n\ge1\}$ |
| $(0,1]$ | $\mathbb{R}$ | 有界、不闭 | $\{(1/n,2):n\ge2\}$ |
| $\{1/n:n\ge1\}$ | $\mathbb{R}$ | 有界、不闭 | $\{B_{r_{n}}(1/n)\}$，$r_{n}=\frac{1}{2n(n+1)}$，每个球只含一个点；亦可由 2.37 反证 |
| $\mathbb{N}$ | $\mathbb{R}$ | 闭、无界 | $\{(-1,n):n\ge1\}$；也无极限点，故 2.37、2.42 同时失效 |
| $\mathbb{Q}\cap[0,1]$ | $\mathbb{Q}$ | 有界、在 $\mathbb{Q}$ 中闭 | $\{G_{n}\}$，$G_{n}=\{p:|p-1/\sqrt2|>1/n\}$，见下 |
| 无限集 + 离散度量 | 自身 | 有界（$d\le1$）、闭 | 单点集族 $\{\{x\}\}$ |
| 单位球 $\{x:\|x\|\le1\}$ | 无限维 Hilbert 空间 | 有界、闭 | 半径 $1/2$ 的全体开球（直径 $1<\sqrt2$，每个至多含一个正交基元 $e_n$） |


::: {.callout .warning head="最重要的一行：有理数撞上无理数 / The row that matters"}
::: {.bi}
Inside $\mathbb{Q}$ with $d(p,q)=|p-q|$, let $E=\mathbb{Q}\cap[0,1]$. It is closed in $\mathbb{Q}$ and bounded. It is not compact. The cover is
$$G_{n}=\Big\{p\in E:\Big|p-\frac{1}{\sqrt2}\Big|>\frac1n\Big\},\qquad n=1,2,3,\dots$$
Each $G_{n}$ is open in $\mathbb{Q}$ (it is $E$ minus a closed-in-$\mathbb{Q}$ piece, and $1/\sqrt2\notin\mathbb{Q}$). The family covers $E$, because no rational equals $1/\sqrt2$, so each $p$ is at positive distance from it. But a finite subfamily has a largest index $N$, and misses every rational $p$ with $|p-1/\sqrt2|<1/N$ — and such rationals exist by density. So no finite subcover.

Where does it break? Exactly at the missing point. Pass to $\mathbb{R}$ and the same family $\{G_{n}\}$ stops being a cover: the point $1/\sqrt2$ itself now belongs to the set $[0,1]$, and it lies in no $G_{n}$. The set $[0,1]$ is closed and bounded, hence compact by 2.41 — note that 2.41 is **not contradicted** by what follows: $[0,1]$ satisfies its hypotheses, $E=\mathbb{Q}\cap[0,1]$ does not (it is not closed in $\mathbb{R}$), and the proposition that actually fails is the extension "closed and bounded $\Rightarrow$ compact in any metric space". What $\mathbb{R}$ has and $\mathbb{Q}$ lacks is **completeness, not closedness**. Equivalently, $E$ is not complete as a metric space, and compact spaces are complete (a Cauchy sequence with no convergent subsequence would produce an infinite set with no limit point, contradicting 2.37).
=== 
在 $\mathbb{Q}$ 中取 $d(p,q)=|p-q|$，令 $E=\mathbb{Q}\cap[0,1]$。它在 $\mathbb{Q}$ 中闭且有界，却不紧。覆盖取
$$G_{n}=\Big\{p\in E:\Big|p-\frac{1}{\sqrt2}\Big|>\frac1n\Big\},\qquad n=1,2,3,\dots$$
每个 $G_{n}$ 在 $\mathbb{Q}$ 中开（它是 $E$ 挖掉一块在 $\mathbb{Q}$ 中闭的部分，而 $1/\sqrt2\notin\mathbb{Q}$）。这族覆盖 $E$：没有有理数等于 $1/\sqrt2$，故每个 $p$ 与它都有正距离。但任一有限子族有最大指标 $N$，它漏掉所有满足 $|p-1/\sqrt2|<1/N$ 的有理数 $p$——由稠密性这样的 $p$ 存在。所以没有有限子覆盖。

断层在哪？正好在那个缺失的点上。换到 $\mathbb{R}$ 里，同一族 $\{G_{n}\}$ 就不再是覆盖了：点 $1/\sqrt2$ 本身属于集合 $[0,1]$，而它不在任何 $G_{n}$ 里。$[0,1]$ 闭且有界，按 2.41 紧——注意下面这件事**并不与 2.41 冲突**：$[0,1]$ 满足它的假设，$E=\mathbb{Q}\cap[0,1]$ 不满足（它在 $\mathbb{R}$ 中不闭），真正失效的是那个推广"在任意度量空间中闭且有界 $\Rightarrow$ 紧"。$\mathbb{R}$ 有而 $\mathbb{Q}$ 没有的是**完备性，不是闭性**。等价地说，$E$ 作为度量空间不完备，而紧空间必完备（若有 Cauchy 列无收敛子列，就会造出一个没有极限点的无限集，与 2.37 矛盾）。
:::
:::


::: {.callout .remark head="两句话把这张表收起来 / The table in two sentences"}
::: {.bi}
In $\mathbb{R}^{k}$: closed and bounded is exactly compact, so all failures are failures of closedness or of boundedness — rows 1–6. Outside $\mathbb{R}^{k}$: closed and bounded stops implying compact as soon as the space is incomplete ($\mathbb{Q}$), discretely metric, or infinite-dimensional (the Hilbert ball) — rows 7–9. Compactness is never a consequence of set-theoretic size or of a shape drawn on paper; it is a property of the pair (set, ambient metric).
=== 
在 $\mathbb{R}^{k}$ 中：有界闭恰好就是紧，所以一切失败都是闭性或是有界性失败——第 1–6 行。出了 $\mathbb{R}^{k}$：只要空间不完备（$\mathbb{Q}$）、度量离散、或维数无限（Hilbert 球），"有界闭"就不再蕴含紧——第 7–9 行。紧性从来不是集合大小或纸上形状的推论，它是（集合，环境度量）这一对的属性。
:::
:::


## 9. 和后面的东西怎么接 / Where it gets used


::: {.callout .abstract head="一条链条 / One chain"}
::: {.bi}
compactness $\Rightarrow$ continuous image is compact (4.14) $\Rightarrow$ a continuous real function attains its extrema (4.16) $\Rightarrow$ uniform continuity on compact sets (4.19, Heine–Cantor) $\Rightarrow$ uniform convergence on compacta for series of functions (Chapter 7) $\Rightarrow$ in probability, tightness: the compact $K$ of §8 become the compact sets that must hold the mass uniformly in $n$.
=== 
紧性 $\Rightarrow$ 连续像紧（4.14）$\Rightarrow$ 连续实函数取到极值（4.16）$\Rightarrow$ 紧集上一致连续（4.19，Heine–Cantor）$\Rightarrow$ 函数级数在紧集上一致收敛（第 7 章）$\Rightarrow$ 概率里：胎紧——§8 里那些紧集 $K$，正是必须一致地关住全部质量的紧集。
:::
:::


::: {.callout .remark head="8.1 一致连续：有限性的第一次兑现 / Uniform continuity: the first payoff"}
::: {.bi}
4.19 (Heine–Cantor): a continuous map on a compact metric space is uniformly continuous. The proof is the purest illustration of §1's slogan. Continuity hands you, for each $p$, a radius $\phi(p)>0$ that works near $p$; the balls of radius $\phi(p)/2$ cover $X$; compactness extracts finitely many centres $p_{1},\dots,p_{n}$; then $\delta=\tfrac12\min\{\phi(p_{1}),\dots,\phi(p_{n})\}$ is positive **because the minimum is over finitely many positive numbers**. Replace "compact" by "closed bounded" in a non-complete space and the minimum may be over infinitely many numbers tending to $0$: on $(0,1)$, $f(x)=1/x$ is continuous and not uniformly continuous.

This is the step that makes "uniform on compacta" the right notion of convergence for power series and for characteristic functions: on each compact set you get one $\varepsilon$ for all points.
=== 
4.19（Heine–Cantor）：紧度量空间上的连续映射一致连续。这个证明是 §1 那句口号最纯的示范。连续性对每个 $p$ 给你一个在 $p$ 附近管用的半径 $\phi(p)>0$；半径 $\phi(p)/2$ 的球覆盖 $X$；紧性抽出有限多个中心 $p_{1},\dots,p_{n}$；于是 $\delta=\tfrac12\min\{\phi(p_{1}),\dots,\phi(p_{n})\}$ 是正的，**因为最小值取自有限多个正数**。把"紧"换成非完备空间里的"有界闭"，最小值就可能取自一列趋于 $0$ 的数：在 $(0,1)$ 上，$f(x)=1/x$ 连续却不一致连续。

正是这一步，让"在紧集上一致"成为幂级数与特征函数正确的收敛口径：在每个紧集上，一个 $\varepsilon$ 对所有点同时管用。
:::
:::


::: {.callout .remark head="8.2 紧支撑与卷积 / Compact support and convolution"}
::: {.bi}
For functions on $\mathbb{R}^{k}$, $\operatorname{supp}f=\overline{\{x:f(x)\neq0\}}$, and "compact support" means that closure is compact — which by 2.41 means closed and bounded, i.e. the function vanishes outside a large box. Two payoffs. First, convolution: if $f$ and $g$ have compact support then
$$\operatorname{supp}(f*g)\subset\overline{\operatorname{supp}f+\operatorname{supp}g},$$
a compact set, so $f*g$ is again compactly supported and the integral defining it is over a bounded region. Second, smoothness: differentiating under the integral sign is legitimate when the integration variable ranges over a compact set and the integrand is continuously differentiable there, which is why $f*\rho_{\varepsilon}$ is smooth for a smooth compactly supported mollifier $\rho_{\varepsilon}$. Compactness is what turns "the integral is over all of $\mathbb{R}^{k}$" into "the integral is over a compact set", and finiteness of that set is what makes the bounds uniform.
=== 
对 $\mathbb{R}^{k}$ 上的函数，$\operatorname{supp}f=\overline{\{x:f(x)\neq0\}}$，"紧支撑"是说这个闭包紧——由 2.41 即闭且有界，也就是函数在一个大盒子外为零。两处收益。其一，卷积：若 $f,g$ 紧支撑，则
$$\operatorname{supp}(f*g)\subset\overline{\operatorname{supp}f+\operatorname{supp}g},$$
仍是紧集，故 $f*g$ 也紧支撑，定义它的积分只在一个有界区域上进行。其二，光滑性：当积分变量跑在紧集上、被积函数在该紧集上连续可微时，积分号下求导是合法的——这正是 $f*\rho_{\varepsilon}$ 对光滑紧支撑的磨光核 $\rho_{\varepsilon}$ 光滑的原因。紧性把"积分跑遍整个 $\mathbb{R}^{k}$"变成"积分跑在一个紧集上"，而这个集的有限性让估计一致成立。
:::
:::


::: {.callout .remark head="8.3 生成函数、特征函数、胎紧 / Generating functions, characteristic functions, tightness"}
::: {.bi}
**Power series and generating functions.** A power series converges uniformly on every compact subset of its disc of convergence; that is the hypothesis under which you may differentiate and integrate term by term. When the reader meets probability generating functions $G(z)=\sum p_{n}z^{n}$ and their analytic continuation, "uniform on compacta" is the working notion, and it comes from Weierstrass' M-test plus compactness of the closed subdisc.

**Characteristic functions.** $\varphi(t)=E[e^{itX}]$ is uniformly continuous on $\mathbb{R}$ (dominated convergence, no compactness needed), but the compactness enters elsewhere: in Lévy's continuity theorem. If $\varphi_{n}\to\varphi$ pointwise and $\varphi$ is continuous at $0$, then $\{\mu_{n}\}$ is **tight** — for every $\varepsilon>0$ there is a compact $K$ with $\sup_{n}\mu_{n}(K^{c})<\varepsilon$ — and on a Polish space tightness is exactly relative compactness of the family of measures (Prokhorov). Then every subsequence has a weakly convergent sub-subsequence; uniqueness of the characteristic function identifies the limit; hence $\mu_{n}\Rightarrow\mu$. The compact sets $K$ here are the closed bounded intervals of §8, produced by 2.41.

**The translation table.** compact subset of $\mathbb{R}^{k}$ $\leftrightarrow$ closed bounded set; tightness $\leftrightarrow$ "no mass escapes to infinity", i.e. mass can be trapped in one compact set uniformly in $n$. In both cases the content is a finite amount of information controlling everything.
=== 
**幂级数与生成函数.** 幂级数在收敛圆盘的每个紧子集上一致收敛；这正是可以逐项求导、逐项积分的假设。读到概率生成函数 $G(z)=\sum p_{n}z^{n}$ 及其解析延拓时，"在紧集上一致"就是工作口径，它来自 Weierstrass 判别法加上闭子圆盘的紧性。

**特征函数.** $\varphi(t)=E[e^{itX}]$ 在 $\mathbb{R}$ 上一致连续（控制收敛，不用紧性），但紧性在别处登场：Lévy 连续性定理。若 $\varphi_{n}\to\varphi$ 逐点且 $\varphi$ 在 $0$ 连续，则 $\{\mu_{n}\}$ **胎紧**——对每个 $\varepsilon>0$ 存在紧集 $K$ 使 $\sup_{n}\mu_{n}(K^{c})<\varepsilon$——而在 Polish 空间上胎紧恰好就是测度族的相对紧性（Prokhorov）。于是每个子列都有弱收敛的子子列；特征函数的唯一性认出极限；故 $\mu_{n}\Rightarrow\mu$。这里的紧集 $K$ 就是 §8 里的有界闭区间，由 2.41 产出。

**对照表.** $\mathbb{R}^{k}$ 的紧子集 $\leftrightarrow$ 有界闭集；胎紧 $\leftrightarrow$ "质量不逃向无穷"，即质量能被一致地关进一个紧集。两处的内容都是：有限的信息控制住全部。
:::
:::


::: {.callout .note head="8.4 渲染那边 / On the rendering side"}
::: {.bi}
Three places where this section is spent directly. (i) Arzelà–Ascoli: a family of continuous functions on a compact set is relatively compact in $C(K)$ iff it is uniformly bounded and equicontinuous — the theorem behind "fit a BRDF by a compact family of basis functions and a convergent subsequence exists". (ii) Partitions of unity: subordinate to a locally finite open cover of a compact manifold, finitely many functions suffice, and the finiteness is again compactness. (iii) Spherical harmonics and Fourier series: convergence is asserted uniformly on compact subsets, never uniformly on the whole domain, and 4.19 is what makes that statement usable.
=== 
三个直接花掉本节的地方。(i) Arzelà–Ascoli：紧集上的一族连续函数在 $C(K)$ 中相对紧，当且仅当它一致有界且等度连续——"用一族紧的基函数拟合 BRDF，且存在收敛子列"背后的定理就是它。(ii) 单位分解：从属于紧流形的局部有限开覆盖，有限多个函数就够，这里的有限性又是紧性。(iii) 球谐与 Fourier 级数：收敛性总是断言在紧子集上一致，而不是在整个定义域上一致，而让这句话可用的是 4.19。
:::
:::


## 10. 自测 / Self-check


::: {.callout .question head="自测 1（3 分钟）/ Check 1"}
::: {.bi}
Using only Definition 2.32, prove that $K=\{0\}\cup\{1/n:n\ge1\}$ is compact in $\mathbb{R}$. Say exactly where the finiteness of the subcover comes from.
=== 
只用定义 2.32 证明 $K=\{0\}\cup\{1/n:n\ge1\}$ 在 $\mathbb{R}$ 中紧。并确切指出：子覆盖的有限性是从哪里来的？
:::
:::


::: {.callout .note head="自测 1 答案 / Answer 1"}
::: {.bi}
Let $\{G_{\alpha}\}$ be an open cover of $K$. Choose $\alpha_{0}$ with $0\in G_{\alpha_{0}}$; since $G_{\alpha_{0}}$ is open there is $r>0$ with $(-r,r)\subset G_{\alpha_{0}}$. For $n>1/r$ we have $1/n<r$, so all those points of $K$ lie in $G_{\alpha_{0}}$ — infinitely many points handled by **one** member. Only the finitely many indices $n\le1/r$ remain; each is in $K$, hence in some $G_{\alpha_{n}}$. So $G_{\alpha_{0}},G_{\alpha_{1}},\dots,G_{\alpha_{N}}$ with $N=\lfloor1/r\rfloor$ cover $K$.

The finiteness has two sources, and both matter: one open set swallows a whole tail (this is where the geometry of $K$ is used — it is the point $0$ that pulls the tail in), and what is left is finite (this is arithmetic: $\{n:n\le1/r\}$ is finite). The same argument fails for $K'=\{1/n:n\ge1\}$, which is not compact: the isolated balls $B_{r_{n}}(1/n)$, $r_{n}=1/(2n(n+1))$, cover $K'$ and no finite subfamily does.
=== 
设 $\{G_{\alpha}\}$ 是 $K$ 的开覆盖。取 $\alpha_{0}$ 使 $0\in G_{\alpha_{0}}$；$G_{\alpha_{0}}$ 开，故存在 $r>0$ 使 $(-r,r)\subset G_{\alpha_{0}}$。当 $n>1/r$ 时 $1/n<r$，于是这些 $K$ 中的点全落在 $G_{\alpha_{0}}$ 里——无限多个点由**一个**成员解决。只剩有限多个指标 $n\le1/r$；每个都在 $K$ 中，故各属于某个 $G_{\alpha_{n}}$。于是 $G_{\alpha_{0}},G_{\alpha_{1}},\dots,G_{\alpha_{N}}$（$N=\lfloor1/r\rfloor$）覆盖 $K$。

有限性有两个来源，两者都要紧：一个开集吞掉整条尾巴（这里用了 $K$ 的几何——是 $0$ 把尾巴拉住了），剩下的部分有限（这里是算术：$\{n:n\le1/r\}$ 有限）。同样的论证对 $K'=\{1/n:n\ge1\}$ 失效，它不紧：把每个点用孤立小球 $B_{r_{n}}(1/n)$（$r_{n}=1/(2n(n+1))$）隔开，这族覆盖 $K'$，而没有有限子族覆盖它。
:::
:::


::: {.callout .question head="自测 2（5 分钟）/ Check 2"}
::: {.bi}
Give a set that is closed and bounded but not compact, and say which **hypothesis** of 2.41 it violates. (The theorem itself is not in question.)
=== 
举出一个闭且有界但不紧的集合，并指出 2.41 的哪条**假设**对它不成立。（定理本身不在被质疑之列。）
:::
:::


::: {.callout .note head="自测 2 答案 / Answer 2"}
::: {.bi}
**One line.** $E=\mathbb{Q}\cap[0,1]$ is closed and bounded in $\mathbb{Q}$ but not compact, and the shortest reason does not mention covers at all: compactness does not depend on the ambient space (2.33), so a compact $E$ would be compact in $\mathbb{R}$ and hence closed in $\mathbb{R}$ (2.34) — but $\overline{E}^{\,\mathbb{R}}=[0,1]\neq E$. So $E$ fails to be compact in $\mathbb{Q}$ for the same reason it fails in $\mathbb{R}$: its closure adds the irrational point it is missing.

**Which hypothesis of 2.41 fails — not the theorem.** 2.41 is true on its own domain, $K\subset\mathbb{R}^{k}$ closed and bounded. It is simply **not applicable** here, and one checks this by testing the hypotheses, never by doubting the proof. As a subset of $\mathbb{R}^{1}$ the set $E$ is bounded but **not closed** ($\overline{E}^{\,\mathbb{R}}=[0,1]$), so the hypothesis fails outright. If instead the ambient space is taken to be $\mathbb{Q}$, then no $k$-cell exists inside that space at all: $\mathbb{Q}$ contains no compact interval, and the proof of that fact would end at 2.40 → 2.38 with $x=\sup\{a_{n}\}$, a real number that need not lie in $\mathbb{Q}$. What the example refutes is only the *extension* "closed and bounded $\Rightarrow$ compact in any metric space" — a sentence nobody proved.

**The cover, if one wants it visible.** $G_{n}=\{p\in E:|p-1/\sqrt2|>1/n\}$ is open in $\mathbb{Q}$ and covers $E$ (no rational equals $1/\sqrt2$), while any finite subfamily has a largest index $N$ and misses the rationals within $1/N$ of $1/\sqrt2$ — which exist by density. In $\mathbb{R}$ the same family stops covering, because $1/\sqrt2$ now belongs to the set.
=== 
**一行.** $E=\mathbb{Q}\cap[0,1]$ 在 $\mathbb{Q}$ 中闭且有界，却不紧；最短的理由根本不提覆盖：紧性不看环境（2.33），所以 $E$ 若紧，在 $\mathbb{R}$ 中也紧，从而在 $\mathbb{R}$ 中闭（2.34）——但 $\overline{E}^{\,\mathbb{R}}=[0,1]\neq E$。也就是说，它在 $\mathbb{Q}$ 里不紧和在 $\mathbb{R}$ 里不紧是同一个原因：**闭包多出了它缺的那个无理点。**

**2.41 哪条假设不成立（定理本身没错）.** 2.41 在自己的论域上是对的：$K\subset\mathbb{R}^{k}$ 闭且有界。它对 $E$ 只是**不适用**，而检验不适用只能去核假设，不能去怀疑证明。$E$ 作为 $\mathbb{R}^{1}$ 的子集有界却**不闭**（$\overline{E}^{\,\mathbb{R}}=[0,1]$），假设当场不成立。若改把环境空间取成 $\mathbb{Q}$，则那个空间里根本不存在 $k$-方体：$\mathbb{Q}$ 不含任何紧区间，而这件事的证明会终结在 2.40 → 2.38，取到的 $x=\sup\{a_{n}\}$ 是实数，未必落在 $\mathbb{Q}$ 里。这个例子驳倒的只是**推广**"在任意度量空间中闭且有界 $\Rightarrow$ 紧"——一句谁也没证过的命题。

**想要看得见的覆盖.** $G_{n}=\{p\in E:|p-1/\sqrt2|>1/n\}$ 在 $\mathbb{Q}$ 中开、覆盖 $E$（没有有理数等于 $1/\sqrt2$）；而任一有限子族有最大指标 $N$，漏掉与 $1/\sqrt2$ 距离小于 $1/N$ 的有理数——由稠密性这样的数存在。换到 $\mathbb{R}$ 里同一族就不再覆盖，因为 $1/\sqrt2$ 现在属于集合。
:::
:::


::: {.callout .question head="自测 3（8 分钟）/ Check 3"}
::: {.bi}
Let $K$ be compact and $F$ closed in a metric space $X$, with $K\cap F=\varnothing$. Prove $d(K,F)>0$. Then show that "compact" cannot be weakened to "closed" by giving two disjoint closed sets in $\mathbb{R}^{2}$ at distance $0$.
=== 
设 $X$ 是度量空间，$K$ 紧、$F$ 闭，且 $K\cap F=\varnothing$。证明 $d(K,F)>0$。再说明"紧"不能弱化成"闭"：在 $\mathbb{R}^{2}$ 中给出两个距离为 $0$ 的不交闭集。
:::
:::


::: {.callout .note head="自测 3 答案 / Answer 3"}
::: {.bi}
**First part.** The function $f(x)=d(x,F)=\inf_{y\in F}d(x,y)$ is continuous ($|d(x,F)-d(x',F)|\le d(x,x')$), and positive on $K$: if $f(x)=0$ for some $x\in K$, then $x$ is a limit point of $F$, so $x\in\overline{F}=F$, contradicting $K\cap F=\varnothing$. By 4.16 on the compact set $K$, $f$ attains its infimum at some $x_{0}\in K$, and $d(K,F)=f(x_{0})>0$. So the two sets are separated by a positive gap — which is why a compact set and a disjoint closed set can be separated by open sets, the step behind Urysohn-type arguments.

**Second part.** $F=\{(x,0):x\in\mathbb{R}\}$ and $G=\{(x,1/x):x>0\}$ from §5.3: both closed, disjoint, distance $0$, not attained. Neither is compact. A single compact set on either side would force the distance to be positive by the first part, so at least one side must be non-compact — consistent with both being non-compact here.
=== 
**第一部分.** 函数 $f(x)=d(x,F)=\inf_{y\in F}d(x,y)$ 连续（$|d(x,F)-d(x',F)|\le d(x,x')$），且在 $K$ 上恒正：若某个 $x\in K$ 有 $f(x)=0$，则 $x$ 是 $F$ 的极限点，故 $x\in\overline{F}=F$，与 $K\cap F=\varnothing$ 矛盾。对紧集 $K$ 用 4.16，$f$ 在某个 $x_{0}\in K$ 处取到下确界，于是 $d(K,F)=f(x_{0})>0$。所以两个集合之间有一条正宽度的缝——这正是"紧集与不交闭集可被开集分离"的来源，也是 Urysohn 型论证背后的那一步。

**第二部分.** 取 §5.3 的 $F=\{(x,0):x\in\mathbb{R}\}$ 与 $G=\{(x,1/x):x>0\}$：都闭、不交、距离为 $0$ 且取不到。两者都不紧。由第一部分，只要有一边紧，距离就必须为正，所以至少一边非紧——与这里两边都非紧相容。
:::
:::


## 11. 关联 / See also


::: {.callout .note head="紧接着读 / Read next"}
::: {.bi}
- [1101 实数完备性与数列](1101-实数完备性与数列.html): the least-upper-bound property behind 2.38, and the Bolzano–Weierstrass theorem that 2.42 feeds.
- [1102 度量空间与紧致性](1102-度量空间与紧致性.html): the survey this note reads closely; its Chapter 4 half contains 4.14–4.19 used in §4.5 and §9.1.
- [1402 积分与收敛定理](1402-积分与收敛定理.html): where the Cantor set of §5.2 reappears as a measure-zero set, and where compactness turns into "uniform on compacta" for the convergence theorems.
=== 
- [1101 实数完备性与数列](1101-实数完备性与数列.html)：2.38 背后的上确界性质，以及 2.42 所喂养的 Bolzano–Weierstrass 定理。
- [1102 度量空间与紧致性](1102-度量空间与紧致性.html)：本篇精读的那篇综述；它的第 4 章部分含 §4.5 与 §9.1 用到的 4.14–4.19。
- [1402 积分与收敛定理](1402-积分与收敛定理.html)：§5.2 的 Cantor 集在那里以零测集的身份再出现；紧性在那里变成收敛定理里的"在紧集上一致"。
:::
:::
