---
id: 301
title: 极大函数与 Vitali 覆盖
topics: [measure-theory, differentiation]
sources: ["Axler, Measure, Integration & Real Analysis, §4A, PDF p.121–126（书页 102–107）"]
lang: zh-en
status: 译完
chapter: Axler 4A
---



::: {.callout .abstract head="本篇讲什么 / What this note covers"}
::: {.bi}
§4A of Axler builds the two tools that the Lebesgue Differentiation Theorem of §4B needs. The first is **Markov's inequality (4.1)**, which uses an $L^{1}$ integral to control the measure of a level set. The second is the **Hardy–Littlewood maximal function (4.6)** $h^{*}(b)=\sup_{t>0}\frac{1}{2t}\int_{b-t}^{b+t}|h|$, which takes the supremum of the averages of $|h|$ over *all* scales centered at $b$, hence is the "local average in the worst scale".
The central result is the **Hardy–Littlewood maximal inequality (4.8)**, $|\{b:h^{*}(b)>c\}|\le\frac3c\|h\|_1$. It is considerably deeper than Markov's inequality: the set on the left is "the points where *some* scale has average exceeding $c$", while the right still pays only $3/c$ out of the $L^{1}$ budget. The proof rests on the **Vitali Covering Lemma (4.4)**: from any finite list of intervals one can extract a pairwise disjoint sublist whose triples cover everything.
=== 
§4A 为 §4B 的 Lebesgue 微分定理准备两件工具。第一件是 **Markov 不等式（4.1）**：$\mu(\{|h|\ge c\})\le\frac1c\|h\|_1$，用积分控制水平集的测度。第二件是 **Hardy–Littlewood 极大函数（4.6）** $h^{*}(b)=\sup_{t>0}\frac{1}{2t}\int_{b-t}^{b+t}|h|$，它把"$|h|$ 在以 $b$ 为中心的所有尺度上的平均"取上确界，因此是"最坏尺度下的局部平均"。
核心结论是**极大不等式（4.8）**：$|\{b:h^{*}(b)>c\}|\le\frac3c\|h\|_1$。它比 Markov 不等式深得多：左边是"某个尺度上平均值超过 $c$"的点集，右边仍只花 $3/c$ 的 $L^{1}$ 预算。证明靠 **Vitali 覆盖引理（4.4）**：任意有限个区间中总能挑出一族互不相交的区间，使原来所有区间都被"放大三倍"后的这族区间覆盖。
这两件工具在 §4B 的用法是：把 $f$ 换成连续函数 $h_k$（用 3.48），用 Markov 控制"$|f-h_k|$ 大的点"，用极大不等式控制"$(f-h_k)^{*}$ 大的点"，两类坏点集测度都小，剩下的点上局部平均收敛。
:::

:::


## 0. 读前准备 / Prerequisites

::: {.bi}
Before reading this note, have the following items at hand. If one of them is missing, some line of a proof below will stall.
=== 
读这一篇之前，手上要有下面这些东西。缺一个就会在某一行证明里卡住：
:::


- **EN**  **$L^{1}(\mu)$ and the norm $\|h\|_1$** ([204 Riemann 积分与 Lebesgue 积分](204-Riemann-积分与-Lebesgue-积分.html), definition 3.40): everything in this note happens inside $L^{1}(\mathbb{R})$, where $\|h\|_1=\int_{\mathbb{R}}|h|\,d\lambda$.
  **ZH**  **$L^{1}(\mu)$ 与 $\|h\|_1$**（[204 Riemann 积分与 Lebesgue 积分](204-Riemann-积分与-Lebesgue-积分.html)，定义 3.40）：本篇从头到尾只处理 $L^{1}(\mathbb{R})$ 里的函数，$\|h\|_1=\int_{\mathbb{R}}|h|\,d\lambda$。
- **EN**  **Monotonicity of the integral and "integrals over small sets are small"** ([203 控制收敛定理](203-控制收敛定理.html), 3.28): the proof of Markov's inequality needs only "the integral over a subset is at most the integral over the whole space"; the proof in §4B also calls on 3.28.
  **ZH**  **积分的单调性与"小集上积分小"**（[203 控制收敛定理](203-控制收敛定理.html)，3.28）：Markov 不等式的证明只用到"在子集上积分不超过全积分"；4B 的证明里还会用到 3.28。
- **EN**  **Approximation by continuous functions** ([204 Riemann 积分与 Lebesgue 积分](204-Riemann-积分与-Lebesgue-积分.html), 3.48): 4.10 in §4B uses it to replace an arbitrary $L^{1}$ function by a continuous one; 4.8 here is exactly the estimate "the bad set has small measure" needed at that step.
  **ZH**  **连续函数逼近**（[204 Riemann 积分与 Lebesgue 积分](204-Riemann-积分与-Lebesgue-积分.html)，3.48）：§4B 的 4.10 用它把任意 $L^{1}$ 函数换成连续函数，本篇的 4.8 正是为那一步准备"坏点集测度小"的估计。
- **EN**  **The Heine–Borel Theorem** (2.12 in Axler): every open cover of a closed bounded subset of $\mathbb{R}$ has a finite subcover. The proof of 4.8 uses it to turn "choose one $t_b$ for each $b$" into "finitely many intervals".
  **ZH**  **Heine–Borel 定理**（原文 2.12）：$\mathbb{R}$ 中闭有界集的每个开覆盖都有有限子覆盖。4.8 的证明用它把"对每个 $b$ 选一个 $t_b$"变成"有限多个区间"。
- **EN**  **Inner regularity of Lebesgue measure** (Exercise 24(a) in §2D): for a Lebesgue measurable set $A$, $|A|=\sup\{|F|:F\subseteq A,\ F\ \text{closed and bounded}\}$. The proof of 4.8 first estimates closed bounded subsets $F$, then passes to the whole level set by this fact.
  **ZH**  **测度的内正则性**（原文 §2D 习题 24(a)）：对 Lebesgue 可测集 $A$，$|A|=\sup\{|F|:F\subseteq A,\ F\ \text{闭有界}\}$。4.8 的证明先对闭有界子集 $F$ 证明估计，再用这条推广到整个水平集。
- **EN**  **Notation**: $|E|$ denotes $\lambda(E)$; $\mathbf{1}_E$ is the characteristic function (Axler writes $\chi_E$); the "length" of an interval $I$ is also written $|I|$, since for intervals the two agree. The symbol $3*I$ is new in this note, see definition 4.2.
  **ZH**  **符号**：$|E|$ 表示 $\lambda(E)$；$\mathbf{1}_E$ 是指示函数（原文用 $\chi_E$）；区间 $I$ 的"长度"记作 $|I|$，与测度记号一致，因为对区间而言两者相同。$3*I$ 是本篇新记号，见定义 4.2。


::: {.callout .warning head="一条必须先记住的对比 / One contrast to memorize first"}
::: {.bi}
3.28 says: "if $g$ is integrable, then its integral over a small set is small." Markov's inequality below runs the same fact backwards: **a finite integral forces the level set where the values are large to have small measure**. These are two readings of one statement — both are consequences of "the $L^{1}$ budget is finite". The maximal inequality is the "all scales simultaneously" version of that statement, which is why it needs a covering argument and why the constant grows from $1$ to $3$.
=== 
3.28 说："$g$ 可积 $\Rightarrow$ 小测度集上的积分小。"本篇的 Markov 不等式把它反过来用：**积分有限 $\Rightarrow$ 大数值的水平集测度小**。两者是同一件事的两种读法——都是"$L^{1}$ 预算有限"的推论。极大不等式则是这件事的"所有尺度同时成立"版本，因此需要覆盖论证，常数从 $1$ 变成 $3$。
:::

:::


## 4A-1 Markov 不等式 / Markov's Inequality（4.1）


::: {.callout .theorem head="定理 4.1（Markov 不等式 / Markov's inequality）"}
::: {.bi}
Suppose $(X,\mathcal{S},\mu)$ is a measure space and $h\in L^{1}(\mu)$. Then
$$
\mu\big(\{x\in X:|h(x)|\ge c\}\big)\le\frac1c\,\|h\|_1
\tag{4.1}
$$
for every $c>0$.
=== 
设 $(X,\mathcal{S},\mu)$ 是测度空间，$h\in L^{1}(\mu)$。则对每个 $c>0$，水平集 $\{|h|\ge c\}$ 的测度不超过 $1/c$ 乘以 $L^{1}$ 范数，即上式 $(4.1)$。
:::

:::



::: {.callout .proof head="证明 / Proof"}
::: {.bi}
Suppose $c>0$. Then
$$
\begin{aligned}
\mu\big(\{x\in X:|h(x)|\ge c\}\big)
&=\frac1c\int_{\{x\in X:|h(x)|\ge c\}}c\,d\mu\\
&\le\frac1c\int_{\{x\in X:|h(x)|\ge c\}}|h|\,d\mu\\
&\le\frac1c\,\|h\|_1,
\end{aligned}
$$
as desired.
=== 
设 $c>0$。第一行把测度写成常数的积分（在集合上 $c$ 的积分等于 $c$ 乘测度）；第二行用集合上的不等式 $c\le|h|$（这是集合的定义）；第三行用"在子集上积分不超过全空间积分"。三行合起来即为所需。
$\blacksquare$
:::

:::



::: {.callout .tip head="为什么说这个证明&quot;sweet and short&quot; / Why the proof is &quot;sweet and short&quot;"}
::: {.bi}
The proof uses no measure-theoretic trick at all, only two things: **characteristic functions** (which translate "measure" into "integral") and **monotonicity** (which replaces $c$ by $|h|$). The germ of every concentration inequality is here: to control the size of a "large deviation set", write its measure as the integral of some nonnegative function, then pay for it with the total integral of that function.
Axler notes that Markov's inequality also yields **Chebyshev's inequality** (Exercise 2 of this section): if $\mu(X)=1$ and $h\in L^{1}(\mu)$, then
$$
\mu\Big(\Big\{x\in X:\Big|h(x)-\int h\,d\mu\Big|\ge c\Big\}\Big)\le\frac{1}{c^{2}}\Big(\int h^{2}\,d\mu-\Big(\int h\,d\mu\Big)^{2}\Big),
$$
obtained by applying 4.1 to $h-\int h\,d\mu$ (and requiring $h^{2}\in L^{1}$, otherwise the right side is meaningless). This is the rigorous form of "the mean plus or minus a few standard deviations".
=== 
它没有用任何测度论技巧，只用了两件事：**指示函数**（把"测度"翻译成"积分"）与**单调性**（把"$c$"换成"$|h|$"）。所有集中不等式（concentration inequality）的雏形都在这里：想控制"大偏差集合"的大小，就把它的测度写成某个非负函数的积分，再用该函数的积分总量付账。
原文提示：Markov 不等式还导出了 **Chebyshev 不等式**（本篇习题 4A.2）：当 $\mu(X)=1$、$h\in L^{1}(\mu)$ 时，上式成立。做法是把 4.1 应用到 $h-\int h\,d\mu$ 上（并要求 $h^{2}\in L^{1}$，否则右边无意义），这正是概率论里"均值 $\pm$ 若干倍标准差"的严格版本。
:::

:::



::: {.callout .warning head="常数 $1/c$ 不能改进 / The constant $1/c$ cannot be improved"}
::: {.bi}
Take $X=\{0,1\}$, $\mu$ counting measure, $h=c\,\mathbf{1}_{\{0\}}$ with $c>0$. The left side equals $\mu(\{0\})=1$ and the right side equals $\frac1c\cdot c=1$, so equality holds for every $c>0$. Hence the constant $1$ in 4.1 is pointwise optimal, and every attempt to replace $1/c$ by a smaller function dies on this example. Exercise 3 of this section sharpens the picture: given $h$ with $\|h\|_1>0$, there is at most one $c$ for which equality holds — equality is "isolated" and cannot persist over an interval of parameters.
=== 
取 $X=\{0,1\}$、$\mu$ 为计数测度、$h=c\,\mathbf{1}_{\{0\}}$、$c>0$。则左边 $=\mu(\{0\})=1$，右边 $=\frac1c\cdot c=1$，等号成立（对每个 $c>0$ 都成立）。所以 4.1 的常数 $1$ 逐点最优，任何"把 $1/c$ 换成更小的函数"的尝试都会在这个例子上失败。习题 4A.3 进一步说明：给定 $h$ 与 $\|h\|_1>0$，使等号成立的 $c$ 至多一个——也就是说等号是"孤立"的，不能指望它在参数区间上持续。
:::

:::



::: {.callout .note head="译者注：名称上的混乱 / Translator's note: a naming tangle"}
::: {.bi}
In Chinese textbooks the first-moment statement 4.1 is often called **Chebyshev's inequality** outright, while the "mean plus or minus a few standard deviations" statement (Exercise 2 of this section) is called Chebyshev's inequality or the Bienaymé–Chebyshev inequality; in probability texts 4.1 is usually called **Markov's inequality**. Axler's convention, which this vault follows, is: 4.1 is Markov, and the second-moment version obtained by applying 4.1 to $h-\int h$ is Chebyshev. When reading other sources, just distinguish "first moment / second moment" and do not be tripped up by the names.
=== 
中文教材里，一阶矩的 4.1 常被直接称为**切比雪夫不等式**，而把"均值 $\pm$ 若干倍标准差"那条（本篇习题 4A.2）称为**切比雪夫不等式**或"比恩内梅-切比雪夫不等式"；概率论里还常把 4.1 叫作**马尔可夫不等式**。Axler 的用法是：4.1 叫 Markov，4.1 应用于 $h-\int h$ 得到的二阶矩版本叫 Chebyshev。本库沿用 Axler 的命名，遇到别处文献时按"一阶 / 二阶"区分即可，不要被名字绊住。
:::

:::


## 4A-2 三倍区间与 Vitali 覆盖引理 / Three Times an Interval & the Vitali Covering Lemma（4.2–4.5）


::: {.callout .definition head="定义 4.2（有界非空开区间的三倍 / 3 times a bounded nonempty open interval）"}
::: {.bi}
Suppose $I$ is a bounded nonempty open interval of $\mathbb{R}$. Then $3*I$ denotes the open interval with the same center as $I$ and three times the length of $I$.
=== 
设 $I$ 是 $\mathbb{R}$ 的有界非空开区间。则 $3*I$ 表示与 $I$ 同心、长度为 $I$ 的三倍的开区间。
:::

:::



::: {.callout .example head="例 4.3（区间的三倍 / 3 times an interval）"}
::: {.bi}
If $I=(0,10)$, then $3*I=(-10,20)$.
=== 
若 $I=(0,10)$，则 $3*I=(-10,20)$。
:::

:::


::: {.bi}
The point of the notation $3*I$ is that it compresses "dilate by a factor three about the same center" into a single symbol, so that the covering conclusion below can be written as $I_1\cup\cdots\cup I_n\subseteq(3*I_{k_1})\cup\cdots\cup(3*I_{k_m})$.
=== 
记号 $3*I$ 的用法是：它把"同心放大三倍"这件事压缩成一个符号，使得后面的覆盖结论可以写成 $I_1\cup\cdots\cup I_n\subseteq(3*I_{k_1})\cup\cdots\cup(3*I_{k_m})$。
:::



::: {.callout .theorem head="定理 4.4（Vitali 覆盖引理 / Vitali Covering Lemma）"}
::: {.bi}
Suppose $I_1,\dots,I_n$ is a list of bounded nonempty open intervals of $\mathbb{R}$. Then there exists a disjoint sublist $I_{k_1},\dots,I_{k_m}$ such that
$$
I_1\cup\cdots\cup I_n\subseteq(3*I_{k_1})\cup\cdots\cup(3*I_{k_m}).
\tag{4.4}
$$
=== 
设 $I_1,\dots,I_n$ 是 $\mathbb{R}$ 的一列有界非空开区间。则存在互不相交的子列 $I_{k_1},\dots,I_{k_m}$，使得上式 $(4.4)$ 成立，即原来的并包含在三倍区间的并里。
:::

:::



::: {.callout .proof head="证明（贪心算法 + 一个几何小引理）/ Proof"}
::: {.bi}
Let $k_1$ be such that
$$
|I_{k_1}|=\max\{|I_1|,\dots,|I_n|\}.
$$
Suppose $k_1,\dots,k_j$ have been chosen. Let $k_{j+1}$ be such that $|I_{k_{j+1}}|$ is as large as possible subject to the condition that $I_{k_1},\dots,I_{k_{j+1}}$ are disjoint. If there is no choice of $k_{j+1}$ such that $I_{k_1},\dots,I_{k_{j+1}}$ are disjoint, then the procedure terminates. Because we start with a finite list, the procedure must eventually terminate after some number $m$ of choices. The technique used here is called a **greedy algorithm**, because at each stage we select the largest remaining interval that is disjoint from the previously selected intervals.
:::


Suppose $j\in\{1,\dots,n\}$. To complete the proof, we must show that $I_j\subseteq(3*I_{k_1})\cup\cdots\cup(3*I_{k_m})$. If $j\in\{k_1,\dots,k_m\}$, then the inclusion above obviously holds. Thus assume that $j\notin\{k_1,\dots,k_m\}$. Because the process terminated without selecting $j$, the interval $I_j$ is not disjoint from all of $I_{k_1},\dots,I_{k_m}$. Let $I_{k_L}$ be the first interval on this list not disjoint from $I_j$; thus $I_j$ is disjoint from $I_{k_1},\dots,I_{k_{L-1}}$. Because $j$ was not chosen in step $L$, we conclude that $|I_{k_L}|\ge|I_j|$. Because $I_{k_L}\cap I_j\ne\varnothing$, this last inequality implies (easy exercise) that $I_j\subseteq3*I_{k_L}$, completing the proof.

::: {.bi}

=== 
**选法。** 取 $k_1$ 使 $|I_{k_1}|$ 是所有 $|I_1|,\dots,|I_n|$ 中的最大值。设已选好 $k_1,\dots,k_j$。取 $k_{j+1}$ 使 $|I_{k_{j+1}}|$ 在"$I_{k_1},\dots,I_{k_{j+1}}$ 互不相交"这一约束下尽可能大。若不存在这样的 $k_{j+1}$，则过程终止。由于开始时的区间列有限，过程必在选出某 $m$ 个之后终止。原文称这种手法为**贪心算法（greedy algorithm）**：每一步都在剩余区间中挑出"与已选区间都不相交"的最大者。
**验证覆盖。** 设 $j\in\{1,\dots,n\}$。要证 $I_j$ 包含在三倍区间的并里。若 $j\in\{k_1,\dots,k_m\}$，包含式显然成立。故设 $j\notin\{k_1,\dots,k_m\}$。因为过程终止时没有选中 $j$，$I_j$ 不可能与 $I_{k_1},\dots,I_{k_m}$ 全都互不相交。设 $I_{k_L}$ 是这个列表中**第一个**与 $I_j$ 不相交的区间（即 $I_j$ 与 $I_{k_1},\dots,I_{k_{L-1}}$ 都互不相交）。由于第 $L$ 步没有选中 $j$，必有 $|I_{k_L}|\ge|I_j|$（否则第 $L$ 步可以选 $j$：它当时与已选的 $I_{k_1},\dots,I_{k_{L-1}}$ 都不相交，而长度更大）。又 $I_{k_L}\cap I_j\ne\varnothing$。**两个相交的区间，若一个的长度不小于另一个，则短的整个落在长的三倍区间里**——这条"小习题"给出 $I_j\subseteq3*I_{k_L}$，从而完成证明。
$\blacksquare$
:::

:::



::: {.callout .warning head="补上原文留作练习的那个几何事实 / The geometric fact left as an exercise"}
::: {.bi}
Let $I,J$ be bounded nonempty open intervals with $I\cap J\ne\varnothing$ and $|J|\le|I|$. Then $J\subseteq3*I$.
:::


Proof: let $c_I,c_J$ be the centers. Since $I\cap J\ne\varnothing$, we have $|c_I-c_J|\le\frac{|I|+|J|}{2}\le|I|$. For $x\in J$,
$$
|x-c_I|\le|x-c_J|+|c_J-c_I|\le\frac{|J|}{2}+|I|\le\frac{|I|}{2}+|I|=\frac{3|I|}{2},
$$
so $x$ lies in the open interval with the same center as $I$ and length $3|I|$, i.e. $x\in3*I$.

Note where the factor three comes from: **half the length $|I|/2$ plus the bound $|I|$ on the displacement of the centers is exactly $3|I|/2$.** That is why the constant in Vitali-type covering lemmas on $\mathbb{R}$ is $3$; on $\mathbb{R}^{d}$ the same argument gives $3^{d}$ (with cubes) or other constants (with balls one uses the finer Wiener-type lemma).

::: {.bi}

=== 
设 $I,J$ 是有界非空开区间，$I\cap J\ne\varnothing$，$|J|\le|I|$。则 $J\subseteq3*I$。
证明：记两区间中心为 $c_I,c_J$。因 $I\cap J\ne\varnothing$，有 $|c_I-c_J|\le\frac{|I|+|J|}{2}\le|I|$。任取 $x\in J$，则由上式得 $|x-c_I|\le\frac{3|I|}{2}$，即 $x$ 落在与 $I$ 同心、长度为 $3|I|$ 的开区间内，故 $x\in3*I$。
注意这里"三倍"的来历：**半长 $|I|/2$ 加上中心偏移的上界 $|I|$，正好是 $3|I|/2$**。这也是为什么 Vitali 型覆盖引理的常数在 $\mathbb{R}$ 上是 $3$；在 $\mathbb{R}^{d}$ 上同样的论证给出 $3^{d}$（用立方体）或其他常数（用球时有更精细的 Wiener 型引理）。
$\blacksquare$
:::

:::



::: {.callout .example head="例 4.5（Vitali 覆盖引理的具体样子 / Vitali Covering Lemma）"}
::: {.bi}
Suppose $n=4$ and
$$
I_1=(0,10),\quad I_2=(9,15),\quad I_3=(14,22),\quad I_4=(21,31).
$$
Then
$$
3*I_1=(-10,20),\quad 3*I_2=(3,21),\quad 3*I_3=(6,30),\quad 3*I_4=(11,41).
$$
Thus $I_1\cup I_2\cup I_3\cup I_4\subseteq(3*I_1)\cup(3*I_4)$. In this example, $I_1,I_4$ is the only sublist of $I_1,I_2,I_3,I_4$ that produces the conclusion of the Vitali Covering Lemma.
=== 
设 $n=4$，且 $I_1,I_2,I_3,I_4$ 如上。则四个三倍区间如上式；于是 $I_1\cup I_2\cup I_3\cup I_4\subseteq(3*I_1)\cup(3*I_4)$。在这个例子里，$I_1,I_4$ 是 $I_1,I_2,I_3,I_4$ 中**唯一**能得到引理结论的子列。
验证"唯一"：$I_1$ 与 $I_4$ 长度都是 $10$，其余两个短于 $10$。若子列不含 $I_4$，则 $I_4$ 的右端 $31$ 必须被某个 $3*I_k$ 覆盖，而 $3*I_1$ 只到 $20$、$3*I_3$ 只到 $30$（且 $I_1,I_3$ 不相交但是两者中必有一个与另一个相交）——仔细检查可知 $31$ 只能由 $3*I_4$ 覆盖。同理 $I_1$ 的左端 $0$ 只能由 $3*I_1$ 覆盖（$3*I_2$ 从 $3$ 开始，$3*I_3$ 从 $6$ 开始，$3*I_4$ 从 $11$ 开始）。故 $I_1$ 与 $I_4$ 都必须出现，而它们已经互不相交，于是子列就是 $\{I_1,I_4\}$。
:::

:::



::: {.callout .tip head="常数 3 是最优的（习题 4A.4）/ The constant 3 is optimal"}
::: {.bi}
Replace $3$ in 4.4 by a positive number $\alpha<3$ and the conclusion fails. The idea of the counterexample: take three intervals of equal length that overlap pairwise but do not overlap all together, so that any covering must "skip the middle one". For instance
$$
I_1=(0,1),\qquad I_2=(0.9,1.9),\qquad I_3=(1.8,2.8).
$$
The longest, $I_1$, is disjoint from $I_3$ (a gap of $0.8$) but meets $I_2$; a greedy choice takes $I_1$ (or $I_3$). If it takes $I_1,I_3$, then $I_2$ must be covered by $\alpha*I_1$ or $\alpha*I_3$. The right endpoint $1.9$ of $I_2$ is at distance $1.4$ from the center $0.5$ of $I_1$, while $\alpha*I_1$ has half-length $\alpha/2$, so covering requires $\alpha/2\ge1.4$, i.e. $\alpha\ge2.8$; the left endpoint gives the same bound. Making the three intervals tighter (centers approaching distance $1$, lengths approaching $1$) pushes the required $\alpha$ towards $3$ without reaching it — which is precisely where the $3$ in the lemma comes from: **it is the strongest dilation implied by "intersecting and no longer than"** (see the proof of the geometric fact above: displacement bound $|I|$ plus half-length $|I|/2$ gives $3|I|/2$; any smaller factor is defeated by a configuration in which two intervals almost touch).
=== 
把 4.4 中的 $3$ 换成正数 $\alpha<3$，结论就失效。反例的思路：取三个等长、两两相交但整体不重叠的区间，让覆盖必须"跳过中间那个"。例如上面那三个区间。最长者 $I_1$ 与 $I_3$ 不相交（间隔 $0.8$），但与 $I_2$ 相交；贪心会选 $I_1$（或 $I_3$）。若选 $I_1,I_3$，则 $I_2$ 必须被 $\alpha*I_1$ 或 $\alpha*I_3$ 覆盖。$I_2$ 的右端 $1.9$ 相对 $I_1$ 的中心 $0.5$ 的距离是 $1.4$，而 $\alpha*I_1$ 的半长是 $\alpha/2$，要覆盖需 $\alpha/2\ge1.4$，即 $\alpha\ge2.8$；同理左端给出 $\alpha\ge2.8$。把三个区间取得更"挤"（中心间距趋近于 $1$，长度趋于 $1$）可把所需 $\alpha$ 推近 $3$ 而不能达到 $3$——这正是引理里 $3$ 的来源：**它是"相交 + 长度不增"能推出的最强放大倍数**（见上面那条几何事实的证明：偏移上界 $|I|$ 与半长 $|I|/2$ 相加得 $3|I|/2$，任何更小的倍数都会被"两区间几乎相切"的构型击破）。
:::

:::


## 4A-3 Hardy–Littlewood 极大函数 / The Hardy–Littlewood Maximal Function（4.6、4.7）

::: {.bi}
Now we come to a brilliant definition that turns out to be extraordinarily useful.
=== 
下面这个定义很漂亮，而且极其有用。
:::



::: {.callout .definition head="定义 4.6（Hardy–Littlewood 极大函数 / Hardy–Littlewood maximal function）"}
::: {.bi}
Suppose $h:\mathbb{R}\to\mathbb{R}$ is a Lebesgue measurable function. Then the **Hardy–Littlewood maximal function** of $h$ is the function $h^{*}:\mathbb{R}\to[0,\infty]$ defined by
$$
h^{*}(b)=\sup_{t>0}\frac{1}{2t}\int_{b-t}^{b+t}|h|.
\tag{4.6}
$$
In other words, $h^{*}(b)$ is the supremum over all bounded intervals centered at $b$ of the average of $|h|$ on those intervals.
=== 
设 $h:\mathbb{R}\to\mathbb{R}$ 是 Lebesgue 可测函数。则 $h$ 的 **Hardy–Littlewood 极大函数**是函数 $h^{*}:\mathbb{R}\to[0,\infty]$，由上式 $(4.6)$ 定义。换言之，$h^{*}(b)$ 是 $|h|$ 在所有以 $b$ 为中心的有界区间上的平均值的上确界。
:::

:::


::: {.bi}
Three properties worth memorizing at once:

1. **$h^{*}\ge0$, and it may take the value $+\infty$** — the target is written $[0,\infty]$, not $[0,\infty)$. For example $h(x)=1/|x|$ (not integrable near $0$) gives $h^{*}(0)=\infty$.
2. **$h^{*}$ depends only on $|h|$** — every trace of sign is thrown away. That is the price of the supremum: the maximal function does not distinguish "cancellation of signs" from "addition of absolute values", so what it produces is a **conservative upper bound**.
3. **$h^{*}$ is the average in the worst scale** — not the average at some fixed scale, but the supremum over all scales. That is exactly what separates it from an ordinary filter (see the graphics view below).
=== 
三个立刻要记住的性质：

1. **$h^{*}\ge0$，且可以取 $+\infty$**：定义域写的是 $[0,\infty]$，不是 $[0,\infty)$。例如 $h(x)=1/|x|$（在 $0$ 附近不可积）就有 $h^{*}(0)=\infty$。
2. **$h^{*}$ 只依赖 $|h|$**：相位（正负）完全被丢掉。这是极大的代价：极大函数不区分"正负抵消"与"绝对值叠加"，因此它给出的是**保守的上界**。
3. **$h^{*}$ 是"最坏尺度"的平均**：不是某个固定尺度的平均，而是所有尺度平均的上确界。这一点是它与普通滤波的本质区别（见下面的图形学视角）。
:::



::: {.callout .example head="例 4.7（$\mathbf{1}_{[0,1]}$ 的极大函数 / Hardy–Littlewood maximal function of $\chi_{[0,1]}$）"}
::: {.bi}
As usual, let $\chi_{[0,1]}$ denote the characteristic function of the interval $[0,1]$. Then
$$
\big(\chi_{[0,1]}\big)^{*}(b)=
\begin{cases}
\dfrac{1}{2(1-b)}, & b\le0,\\[2mm]
1, & 0<b<1,\\[2mm]
\dfrac{1}{2b}, & b\ge1,
\end{cases}
$$
as you should verify. (The original text shows a graph of $(\chi_{[0,1]})^{*}$ on $[-2,3]$.)
=== 
记 $\mathbf{1}_{[0,1]}$ 为区间 $[0,1]$ 的特征函数。则上式成立（原文说"as you should verify"，验证见下）。
（原文此处配图：$(\mathbf{1}_{[0,1]})^{*}$ 在 $[-2,3]$ 上的图像，形状是一条在 $(-\infty,0]$ 上从 $1/2$ 上升到 $1$、在 $(0,1)$ 上恒等于 $1$、在 $[1,\infty)$ 上从 $1$ 衰减到 $0$ 的曲线。）
:::

:::



::: {.callout .proof head="验证（原文说&quot;as you should verify&quot;，这里补全）/ Verification"}
::: {.bi}
Write $A_t=(b-t,b+t)$. Then
$$
\frac{1}{2t}\int_{b-t}^{b+t}\chi_{[0,1]}\,d\lambda=\frac{|A_t\cap[0,1]|}{2t}.
$$
**Case $b\le0$.** If $t\le-b$, then $A_t\cap[0,1]=\varnothing$ and the average is $0$. If $-b<t\le1-b$, then $A_t\cap[0,1]=(0,b+t]$ and the average is $\frac{b+t}{2t}$, whose derivative in $t$ is $\frac{2t-2(b+t)}{4t^{2}}=\frac{-2b}{4t^{2}}\ge0$ (because $b\le0$), so the maximum is attained at $t=1-b$ and equals $\frac{1}{2(1-b)}$. If $t>1-b$ the average is $\frac{1}{2t}<\frac{1}{2(1-b)}$. Hence for $b\le0$ the maximal function equals $\frac{1}{2(1-b)}$.
**Case $0<b<1$.** Take $t>0$ small enough that $A_t\subseteq(0,1)$ (e.g. $t\le\min\{b,1-b\}$); then the average is $1$. The supremum cannot exceed $1$ because $|A_t\cap[0,1]|\le|A_t|=2t$, so the maximal function equals $1$.
**Case $b\ge1$.** Symmetric to the first case: for $t\le b-1$ the average is $0$; for $b-1<t\le b$ we have $A_t\cap[0,1]=[b-t,1)$ and the average is $\frac{1-b+t}{2t}$, maximal at $t=b$ where it equals $\frac{1}{2b}$; for $t>b$ the average is $\frac{1}{2t}<\frac{1}{2b}$. Hence the maximal function equals $\frac{1}{2b}$.
=== 
记 $A_t=(b-t,b+t)$，则平均等于 $\frac{|A_t\cap[0,1]|}{2t}$。
**情形 $b\le0$。** 若 $t\le-b$，则 $A_t\cap[0,1]=\varnothing$，平均为 $0$。若 $-b<t\le1-b$，则 $A_t\cap[0,1]=(0,b+t]$，平均为 $\frac{b+t}{2t}$，它对 $t$ 的导数为 $\frac{-2b}{4t^{2}}\ge0$（因 $b\le0$），故在 $t=1-b$ 处取最大值 $\frac{1}{2(1-b)}$。若 $t>1-b$，平均为 $\frac{1}{2t}<\frac{1}{2(1-b)}$。故 $b\le0$ 时 $(\mathbf{1}_{[0,1]})^{*}(b)=\frac{1}{2(1-b)}$。
**情形 $0<b<1$。** 取 $t>0$ 足够小使 $A_t\subseteq(0,1)$（例如 $t\le\min\{b,1-b\}$），则平均 $=1$。上确界不超过 $1$（因为 $|A_t\cap[0,1]|\le|A_t|=2t$），故 $(\mathbf{1}_{[0,1]})^{*}(b)=1$。
**情形 $b\ge1$。** 与第一种情形对称：$t\le b-1$ 时平均为 $0$；$b-1<t\le b$ 时 $A_t\cap[0,1]=[b-t,1)$，平均为 $\frac{1-b+t}{2t}$，在 $t=b$ 处取最大 $\frac{1}{2b}$；$t>b$ 时平均 $=\frac{1}{2t}<\frac{1}{2b}$。故 $(\mathbf{1}_{[0,1]})^{*}(b)=\frac{1}{2b}$。
$\blacksquare$
:::

:::



::: {.callout .warning head="注意 $b=0$ 与 $b=1$ 处的跳变 / Jumps at $b=0$ and $b=1$"}
::: {.bi}
By the formula above, $(\chi_{[0,1]})^{*}(0)=\frac12$ while the limit as $b\to0^{+}$ is $1$; and $(\chi_{[0,1]})^{*}(1)=\frac12$ while the limit as $b\to1^{-}$ is $1$. **The maximal function jumps downward at the endpoints of the interval**, hence it is lower semicontinuous. This is no accident: for every Lebesgue measurable $h$, the set $\{b\in\mathbb{R}:h^{*}(b)>c\}$ is open (Exercise 9 of this section). The reason: each map $b\mapsto\frac{1}{2t}\int_{b-t}^{b+t}|h|$ is continuous in $b$ (continuity of translation in $L^{1}$, Exercise 3B.16), and a supremum of an open family still makes "$>c$" open. It follows that $h^{*}$ is Borel measurable.
=== 
按上式，$(\mathbf{1}_{[0,1]})^{*}(0)=\frac12$，而 $b\to0^{+}$ 时极限是 $1$；$(\mathbf{1}_{[0,1]})^{*}(1)=\frac12$，而 $b\to1^{-}$ 时极限是 $1$。**极大函数在区间端点处向下跳**，因而是下半连续的。这不是偶然：对任意 Lebesgue 可测的 $h$，集合 $\{b\in\mathbb{R}:h^{*}(b)>c\}$ 都是开集（习题 4A.9）。理由：每个 $b\mapsto\frac{1}{2t}\int_{b-t}^{b+t}|h|$ 关于 $b$ 连续（平移的 $L^{1}$ 连续性，见习题 3B.16），而开集族的上确界仍使"$>c$"成为开集。由此 $h^{*}$ 是 Borel 可测的。
:::

:::



::: {.callout .note head="译者注：为什么坚持&quot;对称区间&quot; / Why symmetric intervals"}
::: {.bi}
4.6 uses the **symmetric** intervals $(b-t,b+t)$ centered at $b$. One could equally define a one-sided version $h^{*}_{+}(b)=\sup_{t>0}\frac1t\int_{b}^{b+t}|h|$ and prove the same weak-type inequality for it (the proof is copied verbatim, with the Vitali lemma replaced by a one-sided version; the constant is still $3$). Axler chooses the two-sided version because **two-sided results generalize more naturally to higher dimensions**: in $\mathbb{R}^{d}$ "one side" has no natural meaning, while "balls centered at $b$" do (the original text says exactly this when discussing 4.21 in §4B). The one-sided version is more natural in one-dimensional problems such as "differentiation of monotone functions", where only the right of $b$ matters.
=== 
4.6 用的是以 $b$ 为中心的**对称**区间 $(b-t,b+t)$。完全可以定义单侧版本 $h^{*}_{+}(b)=\sup_{t>0}\frac{1}{t}\int_{b}^{b+t}|h|$，并为它证同样的弱型不等式（证明逐字照抄，只需把 Vitali 引理换成"单侧区间"版本，常数仍然是 $3$）。$\S4$ 之所以选对称版本，是因为**两侧版本更容易推广到高维**：在 $\mathbb{R}^{d}$ 里"一侧"没有自然含义，而"以 $b$ 为中心的球"有（原文在 §4B 讨论 4.21 时明确提到这一点）。单侧版本则在"单调函数的微分"这类一维问题里更自然——那里 $b$ 的右侧才有意义。
:::

:::


## 4A-4 Hardy–Littlewood 极大不等式 / The Hardy–Littlewood Maximal Inequality（4.8）

::: {.bi}
If $h:\mathbb{R}\to\mathbb{R}$ is Lebesgue measurable and $c\in\mathbb{R}$, then $\{b\in\mathbb{R}:h^{*}(b)>c\}$ is an open subset of $\mathbb{R}$, as you are asked to prove in Exercise 9 of this section; thus $h^{*}$ is a Borel measurable function.
Suppose $h\in L^{1}(\mathbb{R})$ and $c>0$. Markov's inequality (4.1) estimates the size of the set on which $|h|$ is larger than $c$. Our next result estimates the size of the set on which $h^{*}$ is larger than $c$. The Hardy–Littlewood maximal inequality proved in the next result is a key ingredient in the proof of the Lebesgue Differentiation Theorem (4.10). Note that this next result is considerably deeper than Markov's inequality.
=== 
Markov 不等式估计的是"$|h|$ 超过 $c$"的集合大小。下面这条估计的是"$h^{*}$ 超过 $c$"的集合大小——也就是"**存在某个尺度，使 $|h|$ 在该尺度上的平均超过 $c$**"的点集。它比 Markov 不等式深得多，因为"存在某个尺度"是一个对所有 $t>0$ 的上确界条件，无法直接写成单个积分。原文同时提醒：若 $h:\mathbb{R}\to\mathbb{R}$ 是 Lebesgue 可测函数，则 $\{b\in\mathbb{R}:h^{*}(b)>c\}$ 是开集（习题 4A.9），故 $h^{*}$ 是 Borel 可测的。
:::



::: {.callout .theorem head="定理 4.8（Hardy–Littlewood 极大不等式 / Hardy–Littlewood maximal inequality）"}
::: {.bi}
Suppose $h\in L^{1}(\mathbb{R})$. Then
$$
\big|\{b\in\mathbb{R}:h^{*}(b)>c\}\big|\le\frac3c\,\|h\|_1
\tag{4.8}
$$
for every $c>0$.
=== 
设 $h\in L^{1}(\mathbb{R})$。则对每个 $c>0$，水平集 $\{h^{*}>c\}$ 的测度不超过 $3/c$ 乘以 $\|h\|_1$，即上式 $(4.8)$。
:::

:::



::: {.callout .proof head="证明（完整）/ Proof"}
::: {.bi}
**Step 1: prove it first for closed bounded subsets.**
:::


Suppose $F$ is a closed bounded subset of $\{b\in\mathbb{R}:h^{*}(b)>c\}$. We will show that $|F|\le\frac3c\int_{-\infty}^{\infty}|h|$, which implies our desired result [see Exercise 24(a) in §2D].

**Step 2: choose a witnessing scale for each $b\in F$.**

For each $b\in F$, there exists $t_b>0$ such that
$$
\frac{1}{2t_b}\int_{b-t_b}^{b+t_b}|h|>c.
\tag{4.9}
$$
Clearly $F\subseteq\bigcup_{b\in F}(b-t_b,b+t_b)$.

**Step 3: Heine–Borel gives a finite subcover.**

The Heine–Borel Theorem (2.12) tells us that this open cover of a closed bounded set has a finite subcover. In other words, there exist $b_1,\dots,b_n\in F$ such that
$$
F\subseteq(b_1-t_{b_1},b_1+t_{b_1})\cup\cdots\cup(b_n-t_{b_n},b_n+t_{b_n}).
$$
To make the notation cleaner, relabel the open intervals above as $I_1,\dots,I_n$.

**Step 4: Vitali covering.**

Now apply the Vitali Covering Lemma (4.4) to the list $I_1,\dots,I_n$, producing a disjoint sublist $I_{k_1},\dots,I_{k_m}$ such that $I_1\cup\cdots\cup I_n\subseteq(3*I_{k_1})\cup\cdots\cup(3*I_{k_m})$.

**Step 5: estimate the measure.**

Thus
$$
\begin{aligned}
|F|
&\le|I_1\cup\cdots\cup I_n|
\le\big|(3*I_{k_1})\cup\cdots\cup(3*I_{k_m})\big|\\
&\le|3*I_{k_1}|+\cdots+|3*I_{k_m}|
=3\big(|I_{k_1}|+\cdots+|I_{k_m}|\big)\\
&<\frac3c\Big(\int_{I_{k_1}}|h|+\cdots+\int_{I_{k_m}}|h|\Big)
\le\frac3c\int_{-\infty}^{\infty}|h|,
\end{aligned}
$$
where the second-to-last inequality comes from 4.9 (note that $|I_{k_j}|=2t_b$ for the choice of $b$ corresponding to $I_{k_j}$) and the last inequality holds because $I_{k_1},\dots,I_{k_m}$ are disjoint.

**Step 6: pass from closed bounded subsets to the whole level set.**

We have shown $|F|\le\frac3c\|h\|_1$ for every closed bounded $F\subseteq\{h^{*}>c\}$; taking the supremum and using inner regularity gives $|\{h^{*}>c\}|\le\frac3c\|h\|_1$. The last inequality completes the proof.

::: {.bi}

=== 
**第一步：先对闭有界子集证明。** 设 $F$ 是 $\{b\in\mathbb{R}:h^{*}(b)>c\}$ 的闭有界子集。我们将证明 $|F|\le\frac3c\int_{-\infty}^{\infty}|h|$，由此即得所要结论（见 §2D 习题 24(a)：Lebesgue 测度在内部正则，$|A|=\sup\{|F|:F\subseteq A,\ F\ \text{闭有界}\}$）。
**第二步：对每个 $b\in F$ 选一个"见证尺度"。** 对每个 $b\in F$，由 $h^{*}(b)>c$ 及上确界的定义，存在 $t_b>0$ 使上式 $(4.9)$ 成立。显然 $F$ 被这些区间 $(b-t_b,b+t_b)$ 覆盖。
**第三步：Heine–Borel 取有限子覆盖。** 由 Heine–Borel 定理（2.12），这个闭有界集的开覆盖有有限子覆盖：存在 $b_1,\dots,b_n\in F$ 使 $F$ 被对应的 $n$ 个区间覆盖。为记号简洁，把上面这些开区间重新记作 $I_1,\dots,I_n$。
**第四步：Vitali 覆盖引理。** 对 $I_1,\dots,I_n$ 应用 Vitali 覆盖引理（4.4），得到互不相交的子列 $I_{k_1},\dots,I_{k_m}$，使得原来的并包含在三倍区间的并里。
**第五步：算测度。** 于是如上的六行估计成立，其中倒数第二行来自 4.9（注意对相应的 $b$ 有 $|I_{k_j}|=2t_b$，故 $|I_{k_j}|<\frac1c\int_{I_{k_j}}|h|$），最后一行成立是因为 $I_{k_1},\dots,I_{k_m}$ **互不相交**（这是 Vitali 引理的全部价值：它把"覆盖"换成了"互不相交"，从而积分可以相加而不重复计数）。
**第六步：从闭有界子集推广到整个水平集。** 上面证明了：对 $\{h^{*}>c\}$ 的每个闭有界子集 $F$ 都有 $|F|\le\frac3c\|h\|_1$。由内正则性取上确界即得 $|\{h^{*}>c\}|\le\frac3c\|h\|_1$。证毕。
$\blacksquare$
:::

:::



::: {.callout .warning head="证明的骨架只有两句话 / The skeleton of the proof in two sentences"}
::: {.bi}
1. **Instantiate "supremum $>c$" as "some scale has average $>c$"** (Step 2, using the definition of the supremum to pick $t_b$). This step throws away the information "for all scales", which is precisely what turns the problem into a problem about a **family of intervals**.
2. **Replace the family of intervals by a disjoint subfamily, paying a factor three** (Step 4, Vitali). Disjointness makes "$\sum\int_{I_{k_j}}|h|\le\int|h|$" true, and the factor three only changes the constant from $1$ to $3$.
:::


Compare with Markov's inequality (4.1): there the constant is $1$, because the level set $\{|h|\ge c\}$ can be written directly as an integral; here the constant is $3$, because we are forced to cover a more complicated set by the union of tripled intervals. **The $3$ is the service charge of the covering argument.**

::: {.bi}

=== 
1. **把"上确界 $>c$"实例化为"某个尺度上的平均 $>c$"**（第二步，用上确界的定义选 $t_b$）。这一步丢掉了"对所有尺度"的信息，但也正因此才可能把问题变成一个关于**区间族**的问题。
2. **把区间族换成互不相交的子族，代价是放大三倍**（第四步，Vitali）。互不相交让"$\sum\int_{I_{k_j}}|h|\le\int|h|$"成立，而放大三倍只让常数从 $1$ 变成 $3$。
与 Markov 不等式（4.1）对比：那里常数是 $1$，因为水平集 $\{|h|\ge c\}$ 本身可以直接写成积分；这里常数是 $3$，因为我们被迫用"三倍区间"的并去覆盖一个更复杂的集合。**$3$ 是覆盖论证的"手续费"。**
:::

:::



::: {.callout .tip head="几个立即的推论 / Immediate corollaries"}
::: {.bi}
- **$h^{*}$ is finite almost everywhere**: take $c\to0$ along a sequence of positive numbers; $\{h^{*}=\infty\}\subseteq\{h^{*}>c\}$ for every $c>0$, so $|\{h^{*}=\infty\}|\le\frac3c\|h\|_1$ for all $c>0$, and letting $c\to\infty$ gives $|\{h^{*}=\infty\}|=0$ (Exercise 12 of this section).
:::

- **A weak $(1,1)$ estimate**: 4.8 says that the maximal operator maps $L^{1}$ into weak $L^{1}$, i.e. $h\in L^{1}$ does not force $h^{*}\in L^{1}$, but it does force the level sets of $h^{*}$ to have measure decaying like $1/c$. On $\mathbb{R}$ this is optimal: for $h=\mathbf{1}_{[0,1]}$ we have $h^{*}(b)\approx\frac{1}{2|b|}$ at infinity, and $\int h^{*}=\infty$ (Exercise 11 pushes this to the extreme).
- **The constant can be improved**: Exercise 14 notes that in 2003 Antonios Melas proved that $3$ may be replaced by the smallest constant $\frac{11+\sqrt{61}}{12}\approx1.56752$ (Annals of Mathematics 157 (2003), 647–688), settling a long-standing open question. This vault uses $3$ only, because it suffices and its proof is elementary.

::: {.bi}

=== 
- **$h^{*}$ 有限 a.e.**：取 $c\to0$ 沿一列正数，$\{h^{*}=\infty\}\subseteq\{h^{*}>c\}$ 对每个 $c>0$ 成立，故 $|\{h^{*}=\infty\}|\le\frac3c\|h\|_1$ 对一切 $c>0$，令 $c\to\infty$ 得 $|\{h^{*}=\infty\}|=0$（习题 4A.12）。
:::

- **弱 $(1,1)$ 型估计**：4.8 说的是"极大算子把 $L^{1}$ 送到弱 $L^{1}$"，即 $h\in L^{1}$ 不保证 $h^{*}\in L^{1}$，但保证 $h^{*}$ 的水平集测度按 $1/c$ 衰减。这一点在 $\mathbb{R}$ 上是最优的：$h=\mathbf{1}_{[0,1]}$ 的 $h^{*}(b)\approx\frac{1}{2|b|}$ 在无穷远处衰减，$\int h^{*}=\infty$（习题 4A.11 的构造把这一点推到极端）。
- **常数可以改进**：习题 4A.14 指出，$2003$ 年 Antonios Melas 证明了 4.8 中 $3$ 可替换为最小常数 $\dfrac{11+\sqrt{61}}{12}\approx1.56752$（Annals of Mathematics 157 (2003), 647–688），解决了一个长期公开问题。本库只用 $3$，因为它足够且证明初等。
:::


## 4A-5 习题（§4A）/ Exercises 4A


::: {.callout .question head="习题 4A.1（Markov 的 $p$ 次版本 / Markov for $p$-th powers）"}
::: {.bi}
Suppose $(X,\mathcal{S},\mu)$ is a measure space and $h:X\to\mathbb{R}$ is an $\mathcal{S}$-measurable function. Prove that
$$
\mu\big(\{x\in X:|h(x)|\ge c\}\big)\le\frac{1}{c^{p}}\int|h|^{p}\,d\mu
$$
for all positive numbers $c$ and $p$.
=== 
设 $(X,\mathcal{S},\mu)$ 是测度空间，$h:X\to\mathbb{R}$ 是 $\mathcal{S}$-可测函数。证明：对一切正数 $c$ 与 $p$，上式成立。
> [!success]- 提示 / Hint
:::

::: {.bi}
On the set $\{|h|\ge c\}$ we have $c^{p}\le|h|^{p}$; copy the three-line proof of 4.1. For $p=2$ this is the second-moment Chebyshev bound; formally $p\to\infty$ gives "$\mu(\{|h|\ge c\})\le\|h\|_\infty^{p}/c^{p}$", which is useless here because $L^{\infty}$ is not yet defined.
=== 
在集合 $\{|h|\ge c\}$ 上 $c^{p}\le|h|^{p}$，照抄 4.1 的三行证明即可。当 $p=2$ 时就是 Chebyshev 的"二阶矩"版本；$p\to\infty$ 时形式上给出"$\mu(\{|h|\ge c\})\le\|h\|_\infty^{p}/c^{p}$"，对本库无用（$L^{\infty}$ 尚未定义）。
:::

:::



::: {.callout .question head="习题 4A.2（Chebyshev 不等式 / Chebyshev's inequality）"}
::: {.bi}
Suppose $(X,\mathcal{S},\mu)$ is a measure space with $\mu(X)=1$ and $h\in L^{1}(\mu)$. Prove that
$$
\mu\Big(\Big\{x\in X:\Big|h(x)-\int h\,d\mu\Big|\ge c\Big\}\Big)\le\frac{1}{c^{2}}\Big(\int h^{2}\,d\mu-\Big(\int h\,d\mu\Big)^{2}\Big)
$$
for all $c>0$. [The result above is called Chebyshev's inequality; it plays an important role in probability theory. Pafnuty Chebyshev (1821–1894) was Markov's thesis advisor.]
=== 
设 $(X,\mathcal{S},\mu)$ 是测度空间，$\mu(X)=1$，$h\in L^{1}(\mu)$。证明上式对一切 $c>0$ 成立。（原文注：这条叫 Chebyshev 不等式；它在概率论里很重要。Pafnuty Chebyshev（1821–1894）是 Markov 的学位论文导师。）
> [!success]- 提示 / Hint
:::

::: {.bi}
Write $m=\int h\,d\mu$ and apply 4.1 to $h-m$ (this needs $h^{2}\in L^{1}$ to be meaningful): $\mu(\{|h-m|\ge c\})\le\frac{1}{c^{2}}\int(h-m)^{2}d\mu$. Then expand $\int(h-m)^{2}=\int h^{2}-2m\int h+m^{2}\mu(X)=\int h^{2}-m^{2}$, using $\mu(X)=1$.
=== 
记 $m=\int h\,d\mu$，把 4.1 用于函数 $h-m$（需要 $h^{2}\in L^{1}$ 才有意义）：$\mu(\{|h-m|\ge c\})\le\frac{1}{c^{2}}\int(h-m)^{2}d\mu$。再展开 $\int(h-m)^{2}=\int h^{2}-2m\int h+m^{2}\mu(X)=\int h^{2}-m^{2}$，其中用到 $\mu(X)=1$。
:::

:::



::: {.callout .question head="习题 4A.3（等号至多一次 / Equality at most once）"}
::: {.bi}
Suppose $(X,\mathcal{S},\mu)$ is a measure space. Suppose $h\in L^{1}(\mu)$ and $\|h\|_1>0$. Prove that there is at most one number $c\in(0,\infty)$ such that
$$
\mu\big(\{x\in X:|h(x)|\ge c\}\big)=\frac1c\|h\|_1.
$$
=== 
设 $(X,\mathcal{S},\mu)$ 是测度空间，$h\in L^{1}(\mu)$，$\|h\|_1>0$。证明至多存在一个数 $c\in(0,\infty)$ 使上式成立。
> [!success]- 提示 / Hint
:::

::: {.bi}
Let $\varphi(c)=\mu(\{|h|\ge c\})$. Then $\varphi$ is nonincreasing and right-continuous, while $c\mapsto\frac1c\|h\|_1$ is strictly decreasing. If equality held at $c_1<c_2$, monotonicity would give $\frac{1}{c_1}\|h\|_1\ge\frac{1}{c_2}\|h\|_1$, contradicting $c_1<c_2$ (note $\|h\|_1>0$).
=== 
令 $\varphi(c)=\mu(\{|h|\ge c\})$。$\varphi$ 单调不增、右连续；而 $c\mapsto\frac1c\|h\|_1$ 严格递减。若在 $c_1<c_2$ 两处等号成立，则由 $\varphi$ 单调得 $\varphi(c_1)\ge\varphi(c_2)$，即 $\frac{1}{c_1}\|h\|_1\ge\frac{1}{c_2}\|h\|_1$，与 $c_1<c_2$ 矛盾（注意 $\|h\|_1>0$）。
:::

:::



::: {.callout .question head="习题 4A.4（常数 3 不能改小 / The constant 3 cannot be lowered）"}
::: {.bi}
Show that the constant $3$ in the Vitali Covering Lemma (4.4) cannot be replaced by a smaller positive constant.
=== 
证明 Vitali 覆盖引理（4.4）中的常数 $3$ 不能被更小的正数替换。
> [!success]- 提示 / Hint
:::

::: {.bi}
Take $0<\varepsilon<\frac12$ and
$$
I_1=(0,1),\qquad I_2=(1-\varepsilon,2-\varepsilon),\qquad I_3=(2-2\varepsilon,3-2\varepsilon).
$$
The three have length $1$; $I_1\cap I_2\ne\varnothing$, $I_2\cap I_3\ne\varnothing$, while $I_1\cap I_3=\varnothing$ (since $2-2\varepsilon>1$). A greedy choice can only pick two disjoint intervals, and must leave one out; whichever two are picked, the omitted interval has an endpoint at distance about $\frac32-\varepsilon$ from the center of a picked interval, so $\alpha\ge3-2\varepsilon$. Letting $\varepsilon\to0$ gives $\alpha\ge3$.
=== 
取 $0<\varepsilon<\frac12$ 与上面那三个区间。三者等长 $1$，$I_1\cap I_2\ne\varnothing$、$I_2\cap I_3\ne\varnothing$，而 $I_1\cap I_3=\varnothing$（因 $2-2\varepsilon>1$）。贪心只能选出两个互不相交的区间，且必含 $I_2$ 之外的某一对——无论选 $\{I_1,I_3\}$ 还是 $\{I_1\}$、$\{I_3\}$，被漏掉的区间总有一个端点距离选中区间的中心 $\frac32-\varepsilon$，故需要 $\alpha\ge3-2\varepsilon$。令 $\varepsilon\to0$ 得 $\alpha\ge3$。
:::

:::



::: {.callout .question head="习题 4A.5（补全 Vitali 证明中的几何事实 / Filling in the geometric fact）"}
::: {.bi}
Prove the assertion left as an exercise in the last sentence of the proof of the Vitali Covering Lemma (4.4).
=== 
证明 4.4 证明最后一句留作练习的断言（即相交且长度不增 $\Rightarrow$ 短区间落在长区间的三倍区间内）。
> [!success]- 提示 / Hint
:::

::: {.bi}
See "the geometric fact left as an exercise" at the end of 4A-2: $|c_I-c_J|\le\frac{|I|+|J|}{2}\le|I|$, then the triangle inequality for $x\in J$ gives $|x-c_I|\le\frac{|J|}{2}+|I|\le\frac{3|I|}{2}$.
=== 
见本篇 4A-2 末尾的"补上原文留作练习的那个几何事实"：$|c_I-c_J|\le\frac{|I|+|J|}{2}\le|I|$，再对 $x\in J$ 用三角不等式得 $|x-c_I|\le\frac{|J|}{2}+|I|\le\frac{3|I|}{2}$。
:::

:::



::: {.callout .question head="习题 4A.6（验证例 4.7 / Verify Example 4.7）"}
::: {.bi}
Verify the formula in Example 4.7 for the Hardy–Littlewood maximal function of $\chi_{[0,1]}$.
=== 
验证例 4.7 中 $\mathbf{1}_{[0,1]}$ 的 Hardy–Littlewood 极大函数公式。
> [!success]- 提示 / Hint
:::

::: {.bi}
See the verification supplied after Example 4.7: split into $b\le0$, $0<b<1$, $b\ge1$, write $\frac{|A_t\cap[0,1]|}{2t}$ as a function of $t$, then take the supremum.
=== 
见本篇例 4.7 后补全的验证：分 $b\le0$、$0<b<1$、$b\ge1$ 三种情形，把 $\frac{|A_t\cap[0,1]|}{2t}$ 写成 $t$ 的函数再求上确界。
:::

:::



::: {.callout .question head="习题 4A.7（$\mathbf{1}_{[0,1]\cup[2,3]}$ 的极大函数 / Maximal function of $\chi_{[0,1]\cup[2,3]}$）"}
::: {.bi}
Find a formula for the Hardy–Littlewood maximal function of the characteristic function of $[0,1]\cup[2,3]$.
=== 
求 $[0,1]\cup[2,3]$ 的特征函数的 Hardy–Littlewood 极大函数的公式。
> [!success]- 提示 / Hint
:::

::: {.bi}
Same structure as Example 4.7, but a "plateau" appears in the middle. Let $h=\mathbf{1}_{[0,1]}+\mathbf{1}_{[2,3]}$. Inside $[0,3]$ (far enough from both ends) the average reaches $1$; for $b\in(1,2)$ the largest average comes from an interval that captures as much of both $[0,1]$ and $[2,3]$ as possible, varies linearly in $b$, and is symmetric at $b=\frac32$; for $b<0$, $h^{*}(b)=\frac{1}{2(1-b)}$; for $b>3$, symmetrically $h^{*}(b)=\frac{1}{2(b-2)}$.
=== 
结构与例 4.7 相同，但中间出现"平台"。设 $h=\mathbf{1}_{[0,1]}+\mathbf{1}_{[2,3]}$。在 $[0,3]$ 内部（离两端足够远）平均可达 $1$；在 $b\in(1,2)$ 上，最大平均出现在把 $[0,1]$ 与 $[2,3]$ 都尽量纳入的区间，随 $b$ 线性变化，$b=\frac32$ 处对称取最小值 $\frac{1}{2}$（此时 $t=\frac32$，区间 $[0,3]$，平均 $\frac{2}{3}$——注意还要与只纳入一段的区间比较，取较大者）；在 $b<0$ 上 $h^{*}(b)=\frac{1}{2(1-b)}$（只可能用到 $[0,1]$ 这一段，$t$ 小时还够不到 $[2,3]$；$t$ 大时纳入两段反而摊薄）；在 $b>3$ 上对称地 $h^{*}(b)=\frac{1}{2(b-2)}$。
:::

:::



::: {.callout .question head="习题 4A.8（斜三角的极大函数 / Maximal function of a ramp）"}
::: {.bi}
Find a formula for the Hardy–Littlewood maximal function of the function $h:\mathbb{R}\to[0,\infty)$ defined by
$$
h(x)=\begin{cases}x, & 0\le x\le1,\\ 0, & \text{otherwise}.\end{cases}
$$
=== 
求 $h:\mathbb{R}\to[0,\infty)$ 的极大函数公式，其中 $h$ 如上式（在 $[0,1]$ 上等于 $x$，其余为 $0$）。
> [!success]- 提示 / Hint
:::

::: {.bi}
For $b\in[0,1]$ the average is largest when the interval is exactly $[0,2b]$ (if $b\le\frac12$) or $[2b-1,1]$ (if $b\ge\frac12$), giving $h^{*}(b)=\frac{b}{2}$ for $0\le b\le\frac12$ and an expression of the form $\frac{1}{4b}$ for $b\ge\frac12$; for $b<0$ and $b>1$ compute $\int_0^{b+t}x\,dx=\frac{(b+t)^{2}}{2}$, divide by $2t$, and optimize in $t$. The technique is exactly that of Example 4.7: **write the average as a function of $t$ and differentiate or complete the square**.
=== 
在 $b\in[0,1]$ 上取 $t$ 使区间正好是 $[0,2b]$（当 $b\le\frac12$）或 $[2b-1,1]$（当 $b\ge\frac12$）时平均最大，得到 $h^{*}(b)=\frac{b}{2}$（$0\le b\le\frac12$）与 $h^{*}(b)=\frac{1}{4b}$ 型的表达式；在 $b<0$ 与 $b>1$ 上分别由"截取一段"的积分 $\int_0^{b+t}x\,dx=\frac{(b+t)^{2}}{2}$ 除以 $2t$ 后对 $t$ 求极值。关键技巧与例 4.7 完全一样：**把平均写成 $t$ 的函数，求导或配方**。
:::

:::



::: {.callout .question head="习题 4A.9（水平集是开集 / Level sets are open）"}
::: {.bi}
Suppose $h:\mathbb{R}\to\mathbb{R}$ is Lebesgue measurable. Prove that $\{b\in\mathbb{R}:h^{*}(b)>c\}$ is an open subset of $\mathbb{R}$ for every $c\in\mathbb{R}$.
=== 
设 $h:\mathbb{R}\to\mathbb{R}$ 是 Lebesgue 可测函数。证明对每个 $c\in\mathbb{R}$，$\{b\in\mathbb{R}:h^{*}(b)>c\}$ 是 $\mathbb{R}$ 的开子集。
> [!success]- 提示 / Hint
:::

::: {.bi}
For fixed $t>0$, $b\mapsto\frac{1}{2t}\int_{b-t}^{b+t}|h|$ is continuous (continuity of translation in $L^{1}$, Exercise 3B.16(a)). If $h^{*}(b_0)>c$, pick $t$ making that average exceed $c$; by continuity the average with the same $t$ still exceeds $c$ for $b$ near $b_0$, hence $h^{*}(b)>c$. So the level set is open (note that for $c<0$ it is all of $\mathbb{R}$, also open).
=== 
对固定 $t>0$，$b\mapsto\frac{1}{2t}\int_{b-t}^{b+t}|h|$ 连续（平移的 $L^{1}$ 连续性，习题 3B.16(a)）。若 $h^{*}(b_0)>c$，取 $t$ 使该平均 $>c$；由连续性，$b$ 在 $b_0$ 附近时同一 $t$ 的平均仍 $>c$，故 $h^{*}(b)>c$。于是水平集是开集（注意 $c<0$ 时水平集是全集，也是开集）。
:::

:::



::: {.callout .question head="习题 4A.10（递增函数的极大函数 / Maximal function of an increasing function）"}
::: {.bi}
Prove or give a counterexample: If $h:\mathbb{R}\to[0,\infty)$ is an increasing function, then $h^{*}$ is an increasing function.
=== 
证明或给出反例：若 $h:\mathbb{R}\to[0,\infty)$ 是递增函数，则 $h^{*}$ 也是递增函数。
> [!success]- 提示 / Hint
:::

::: {.bi}
The statement is **false**. Take $h=\mathbf{1}_{[0,\infty)}$ (increasing). For $b<0$ the maximal function is a bounded quantity of the shape $\frac{1}{2(1-b)}$, while for $b>0$ a tiny $t$ gives average $1$, so $h^{*}(b)=1$ for $b>0$; but as $b\to0^{-}$ we get $h^{*}(b)\to\frac12$, so the value jumps up at $0$. For a genuine counterexample let $h$ grow slowly on $(-\infty,0)$ and jump at $0$: $h^{*}$ then picks up large values on the left of the jump by taking a large interval straddling the jump, hence is **larger** to the left of the jump. The reason: $h^{*}$ uses symmetric intervals, looking left as far as right, so monotonicity is destroyed by the symmetric window.
=== 
结论**不成立**。取 $h=\mathbf{1}_{[0,\infty)}$（递增）。则 $b<0$ 时 $h^{*}(b)=\frac{1}{2(1-b)}$ 型的有界值，而 $b>0$ 时取 $t$ 很小可得平均 $1$，故 $h^{*}(b)=1$ 于 $b>0$；但在 $b\to0^{-}$ 时 $h^{*}(b)\to\frac12$，在 $b\to0^{+}$ 时 $h^{*}(b)=1$——仍然是"跳上去"的。要找真正的反例，取 $h$ 在 $(-\infty,0)$ 上缓慢增长、在 $0$ 处有一个大跳跃：$h^{*}$ 会因"跨越跳跃点的大区间"而在跳跃点左侧取到很大的值，从而在跳跃点左边**高于**右边。核心原因：$h^{*}$ 用的是对称区间，向左看得和向右一样远，递增性被"对称窗口"破坏。
:::

:::



::: {.callout .question head="习题 4A.11（处处有限但上确界无穷 / Finite everywhere, unbounded overall）"}
::: {.bi}
Give an example of a Borel measurable function $h:\mathbb{R}\to[0,\infty)$ such that $h^{*}(b)<\infty$ for all $b\in\mathbb{R}$ but $\sup\{h^{*}(b):b\in\mathbb{R}\}=\infty$.
=== 
给出 Borel 可测函数 $h:\mathbb{R}\to[0,\infty)$ 的例子，使 $h^{*}(b)<\infty$ 对一切 $b\in\mathbb{R}$ 成立，但 $\sup\{h^{*}(b):b\in\mathbb{R}\}=\infty$。
> [!success]- 提示 / Hint
:::

::: {.bi}
Put taller and narrower triangles further and further out: $h=\sum_k h_k$, where $h_k$ is a triangle of height $k$ and half-width $2^{-k}/k$ centered at $x_k$ (with $x_k$ growing extremely fast). Every fixed $b$ is "seen" by only finitely many triangles, so $h^{*}(b)<\infty$; but at $b=x_k$ we have $h^{*}(b)\ge k$, so the supremum is $\infty$. Note $h\in L^{1}$ (total area $\sum k\cdot2^{-k}/k=\sum2^{-k}<\infty$), so this is also an example of "$h\in L^{1}$ but $h^{*}$ unbounded" — no contradiction with 4.8, which controls only the **measure** of level sets, not their **height**.
=== 
取一列越来越高的"窄三角"放在越来越远的位置：$h=\sum_{k}h_k$，其中 $h_k$ 是高度 $k$、半宽 $2^{-k}/k$ 的三角，中心在 $x_k$（$x_k$ 增长极快）。每个固定 $b$ 只被有限个三角"看到"（$x_k\to\infty$ 且 $\sum$ 宽度有限），故 $h^{*}(b)<\infty$；但在 $b=x_k$ 处 $h^{*}(b)\ge k$，故上确界为 $\infty$。注意 $h\in L^{1}$（总面积为 $\sum k\cdot2^{-k}/k=\sum2^{-k}<\infty$），所以这也是"$h\in L^{1}$ 但 $h^{*}$ 无界"的例子——与 4.8 不矛盾，因为 4.8 只控制水平集的**测度**，不控制**高度**。
:::

:::



::: {.callout .question head="习题 4A.12（$h^{*}=\infty$ 的集合是零测集 / The set where $h^{*}=\infty$ is null）"}
::: {.bi}
Show that $|\{b\in\mathbb{R}:h^{*}(b)=\infty\}|=0$ for every $h\in L^{1}(\mathbb{R})$.
=== 
证明对每个 $h\in L^{1}(\mathbb{R})$ 都有 $|\{b\in\mathbb{R}:h^{*}(b)=\infty\}|=0$。
> [!success]- 提示 / Hint
:::

::: {.bi}
$\{h^{*}=\infty\}\subseteq\{h^{*}>c\}$ for every $c>0$, so $|\{h^{*}=\infty\}|\le\frac3c\|h\|_1$; let $c\to\infty$. **Note that the argument uses only 4.8 and needs neither continuity nor boundedness of $h$.**
=== 
$\{h^{*}=\infty\}\subseteq\{h^{*}>c\}$ 对每个 $c>0$ 成立，故 $|\{h^{*}=\infty\}|\le\frac3c\|h\|_1$；令 $c\to\infty$ 即得 $0$。**注意这个论证只用到 4.8，不需要 $h$ 连续或有界。**
:::

:::



::: {.callout .question head="习题 4A.13（在稠密集上取 $\infty$ / Infinite on a dense set）"}
::: {.bi}
Show that there exists $h\in L^{1}(\mathbb{R})$ such that $h^{*}(b)=\infty$ for every $b\in\mathbb{Q}$.
=== 
证明存在 $h\in L^{1}(\mathbb{R})$ 使得 $h^{*}(b)=\infty$ 对每个 $b\in\mathbb{Q}$ 成立。
> [!success]- 提示 / Hint
:::

::: {.bi}
List $\mathbb{Q}$ as $q_1,q_2,\dots$ and place at $q_k$ a spike of height $k$ and half-width $\delta_k$, choosing $\delta_k$ so that the total integral $\sum_k k\delta_k<\infty$. Then for each $q_k$ we have $h^{*}(q_k)\ge k$ (the spike itself is a witness), so $h^{*}(q_k)=\infty$. By Exercise 12, $\{h^{*}=\infty\}$ is a null set — **which shows how dense a null set can be** ($\mathbb{Q}$ is dense and null).
=== 
把 $\mathbb{Q}$ 排成一列 $q_1,q_2,\dots$，在第 $k$ 个有理数处放一个高度 $k$、半宽 $\delta_k$ 的尖峰，取 $\delta_k$ 使总积分 $\sum_k k\delta_k<\infty$。则对每个 $q_k$，$h^{*}(q_k)\ge k$（用该尖峰自身作见证），故 $h^{*}(q_k)=\infty$。而由习题 4A.12，$\{h^{*}=\infty\}$ 是零测集——**这正说明"零测集"可以很稠密**（$\mathbb{Q}$ 稠密且零测）。
:::

:::



::: {.callout .question head="习题 4A.14（把 $>$ 换成 $\ge$；以及最优常数 / From $>$ to $\ge$; the optimal constant）"}
::: {.bi}
Suppose $h\in L^{1}(\mathbb{R})$. Prove that
$$
\big|\{b\in\mathbb{R}:h^{*}(b)\ge c\}\big|\le\frac3c\|h\|_1
$$
for every $c>0$. [This result slightly strengthens the Hardy–Littlewood maximal inequality (4.8) because the set on the left side above includes those $b\in\mathbb{R}$ such that $h^{*}(b)=c$. A much deeper strengthening comes from replacing the constant $3$ in the Hardy–Littlewood maximal inequality with a smaller constant. In 2003, Antonios Melas answered what had been an open question about the best constant. He proved that the smallest constant that can replace $3$ in the Hardy–Littlewood maximal inequality is $(11+\sqrt{61})/12\approx1.56752$; see Annals of Mathematics 157 (2003), 647–688.]
=== 
设 $h\in L^{1}(\mathbb{R})$。证明对每个 $c>0$，上式成立。（原文注：这比 4.8 略强，因为左边包含了 $h^{*}(b)=c$ 的点。更深的加强是把常数 $3$ 换小；2003 年 Antonios Melas 证明了能替换 $3$ 的最小常数是 $\frac{11+\sqrt{61}}{12}\approx1.56752$。）
> [!success]- 提示 / Hint
:::

::: {.bi}
For each $j\in\mathbb{Z}^{+}$ apply 4.8 to $c-\frac1j$ (note $\{h^{*}\ge c\}\subseteq\{h^{*}>c-\frac1j\}$), obtaining $|\{h^{*}\ge c\}|\le\frac{3}{c-\frac1j}\|h\|_1$, then let $j\to\infty$. **One cannot apply 4.8 directly to $c$**: the extra part $\{h^{*}=c\}$ may have positive measure.
=== 
对每个 $j\in\mathbb{Z}^{+}$ 用 4.8 于 $c-\frac1j$（注意 $\{h^{*}\ge c\}\subseteq\{h^{*}>c-\frac1j\}$），得 $|\{h^{*}\ge c\}|\le\frac{3}{c-\frac1j}\|h\|_1$，令 $j\to\infty$ 即得。**这里不能直接把 4.8 用在 $c$ 上**：$\{h^{*}\ge c\}$ 比 $\{h^{*}>c\}$ 多出的那部分（$h^{*}=c$ 的点）测度可能为正。
:::

:::


## 图形学视角 / Why it matters for graphics


::: {.callout .tip head="局部平均 = 盒式滤波，极大函数 = &quot;最坏尺度&quot;的滤波响应 / Local average = box filter, maximal function = the worst-scale response"}
::: {.bi}
The quantity $\dfrac{1}{2t}\int_{b-t}^{b+t}|h|$ in 4.6 is exactly the response at $b$ of a **box filter** of width $2t$, normalized by the window length instead of by a pixel count. Thus $h^{*}(b)=\sup_{t>0}(\text{box filter of width }2t)$ reads as:
:::


**"Over all filter scales, the largest average brightness this pixel can take on."**

This matches the multi-scale filtering intuition in rendering: mipmap pyramids, Gaussian pyramids, and picking a mip level from the pixel footprint are all "an average at some scale". $h^{*}$ extracts the **upper envelope** of the whole pyramid, hence is a "worst-case map" — at each pixel position, the brightest value over all mip levels.

::: {.bi}

=== 
4.6 里的 $\dfrac{1}{2t}\int_{b-t}^{b+t}|h|$ 就是宽度为 $2t$ 的**盒式滤波（box filter）**在 $b$ 处的响应，只不过归一化用的是窗口长度而不是像素数。于是 $h^{*}(b)=\sup_{t>0}(\text{宽度 }2t\text{ 的盒式滤波})$ 可以读成：
:::


**"在所有滤波尺度上，这个像素可能取到的最大平均亮度。"**

这与渲染里"多尺度滤波"的直觉一致：mipmap 金字塔、高斯金字塔、以及按像素足迹（pixel footprint）选 mip 层，都是在做"某个尺度上的平均"。$h^{*}$ 把整条金字塔的**上包络**取出来，因此它是一张"最坏情况图"——每个像素位置上，所有 mip 层里最亮的那个值。
:::



::: {.callout .warning head="朴素直觉在这里失效：三个典型反例 / Where naive intuition fails: three examples"}
::: {.bi}
The naive engineering claim most often heard is: "the smaller the filter window, the closer the average to the true value at that point; point sampling is therefore right and filtering is a stopgap." In the measure-theoretic sense this is **only half true**; three examples show how it fails:
:::


1. **Delta lights / thin occluders**: put the energy on a null set (a point light, an infinitely thin glossy sheet, the alpha edge of a decal). The average over any window of positive width is $O(\text{energy}/\text{window length})$, so the smaller the window the larger the average and there is no limit: $h^{*}(b)=\infty$. "Point sampling" then returns a value that depends on whether the sample happens to land on the singularity, i.e. it is **not well defined**. The right move is to treat such objects as measures (solid-angle measure, area measure) rather than as functions (the approach of [703 立体角与半球测度](703-立体角与半球测度.html)).
2. **Blow-up on a dense set only**: Exercise 13 constructs $h\in L^{1}$ with $h^{*}(b)=\infty$ for every $b\in\mathbb{Q}$. That is, the supremum of averages can be infinite on a dense null set. Any algorithm that "checks pointwise whether the average is finite" will, on a floating-point grid, almost surely hit such points (rationals are exactly the "common" numbers in floating point). **This is the practical reason convergence theorems must be stated "almost everywhere" rather than "everywhere".**
3. **Support mismatch between kernel and function**: a box filter gives a monotone transition across a step edge, which looks "safe"; but for $h(x)=1/\sqrt{x}$, which has a weak singularity near $0$, one has $h^{*}(b)\sim c/\sqrt{b}$, and no shrinking of the window helps: the average blows up like $1/\sqrt{b}$. **Filtering cannot "repair" a non-integrable singularity**, it only moves the singularity to a larger scale.

::: {.bi}

=== 
工程上最常听到的朴素说法是："滤波窗口越小，平均值越接近该点的真实值；所以点采样是对的，滤波只是权宜之计。"这句话在测度论意义下**只对了一半**，三个反例说明它怎么坏：
:::


1. **delta 光/薄遮挡**：把能量放在零测集上（点光、无限薄的高光片、贴花的 alpha 边缘）。任何正宽度窗口的平均都是 $O(\text{能量}/\text{窗口长度})$，窗口越小平均值越大，没有极限——$h^{*}(b)=\infty$。此时"点采样"取到的值依赖于采样点是否恰好落在奇点上，是**没有良定义**的。正确做法是把这类对象当测度处理（立体角测度、面积测度），而不是当函数（[703 立体角与半球测度](703-立体角与半球测度.html) 的思路）。
2. **只在稠密集上爆炸**：习题 4A.13 构造出 $h\in L^{1}$ 使 $h^{*}(b)=\infty$ 于每个 $b\in\mathbb{Q}$。也就是说"平均值的上确界"可以在一个稠密但零测的集合上无穷大。任何基于"逐点检查平均是否有限"的算法，在浮点网格上几乎必然踩到这些点（有理数在浮点里恰恰是"常见"的）。**这正是必须用"几乎处处"而不是"处处"来陈述收敛定理的实际理由。**
3. **卷积核的支撑与函数支撑不匹配**：盒式滤波对阶跃边缘给出单调过渡，看起来很"安全"；但对 $h(x)=1/\sqrt{x}$ 这类在 $0$ 附近有弱奇性的函数，$h^{*}(b)\sim c/\sqrt{b}$，无论怎么缩小窗口，平均值都以 $1/\sqrt{b}$ 的速率爆炸。**滤波不能"修好"不可积的奇性**，它只能把奇性搬到更大的尺度上。
:::



::: {.callout .tip head="极大不等式 = 自适应采样的原则性阈值 / The maximal inequality as a principled adaptive-sampling threshold"}
::: {.bi}
4.8 says:
$$
\big|\{h^{*}>c\}\big|\le\frac3c\|h\|_1.
$$
In rendering language: **if the total (absolute) radiant energy in the scene is finite, then the set of pixels for which "some scale has local average exceeding $c$" has area fraction at most $3\|h\|_1/c$.** This gives firefly detection and adaptive subdivision a criterion that does not depend on heuristics:
:::


- The threshold $c$ is not guesswork: given an allowed "fraction of anomalous pixel area" $\eta$, taking $c=3\|h\|_1/\eta$ guarantees the offending area is at most $\eta$.
- The criterion is **multi-scale**: $h^{*}$ looks at all scales, so it raises the alarm both when "a small window is already bright" and when "only a large window averages bright", which single-scale variance tests cannot do.
- The constant $3$ is the service charge of the covering argument; in practice a Gaussian-filter version (replacing the box by a Gaussian kernel) yields a maximal operator comparable to $h^{*}$ up to a dimension-only constant, so implementing $h^{*}$ with a Gaussian pyramid is a legitimate approximation.

Conversely the **weak-type** nature of 4.8 warns us that $h\in L^{1}$ does not imply $h^{*}\in L^{1}$ (Exercise 11 gives an $L^{1}$ function with $\sup h^{*}=\infty$). So "use the $L^{1}$ norm of $h^{*}$ as a global error metric" has no theoretical basis; the only available information is weak-type, i.e. the measure of level sets.

::: {.bi}

=== 
4.8 说的是上式。换成渲染语言：**若场景的（绝对）辐射能量总量有限，则"存在某个尺度使局部平均超过 $c$"的像素，其面积占比不超过 $3\|h\|_1/c$。** 这句话给"firefly 检测/自适应细分"提供了一个不依赖启发式的判据：
:::


- 阈值 $c$ 不是拍脑袋定的：给定允许的"异常像素面积占比" $\eta$，取 $c=3\|h\|_1/\eta$ 就能保证超标的面积不超过 $\eta$。
- 判据是**多尺度**的：$h^{*}$ 看的是所有尺度，所以它能在"小窗口里已经很亮"和"大窗口平均起来才亮"两种情形下同时报警，而单一尺度的方差检测做不到这一点。
- 常数 $3$ 是覆盖论证的手续费；实践中的高斯滤波版本（把盒式换成高斯核）极大算子与 $h^{*}$ 可比（相差一个只依赖维数的常数），所以用高斯金字塔实现 $h^{*}$ 是合规的近似。

反过来，4.8 的**弱型**性质也警告我们：$h\in L^{1}$ 并不能推出 $h^{*}\in L^{1}$（习题 4A.11 给出 $\sup h^{*}=\infty$ 的 $L^{1}$ 函数）。所以"用 $h^{*}$ 的 $L^{1}$ 范数做全局误差度量"这种做法没有理论依据；能用的只有"水平集测度"这种弱型信息。
:::



::: {.callout .tip head="Vitali 覆盖 = 多尺度窗口的贪心合并 / Vitali covering = greedy merging of multi-scale windows"}
::: {.bi}
The greedy algorithm of 4.4 has a blunt engineering counterpart: **when a pile of sampling windows overlap, keep only the largest pairwise disjoint ones and pay by dilating each kept window threefold.** This is the rigorous version of "approximate a pile of small windows by a few large mip levels": the cover is complete (no region is missed) and the price is the constant $3$ (area inflates by at most $9$). Every argument in multiresolution analysis that "approximates a union of fine levels by a coarse level" is repeating this step; and the optimality of $3$ (Exercise 4) says no cleverer greedy strategy lowers the price — to lower it one must change the geometry of the cover (balls, anisotropic kernels), which is another set of constants.
=== 
4.4 的贪心算法在工程上有一个直白的对应：**当一堆采样窗口互相重叠时，只保留其中最大的那些互不重叠的窗口，代价是把每个保留窗口向外扩三倍。** 这就是"用少数几个大 mip 层近似一堆小窗口的并"的严格版本：覆盖是完备的（不漏区域），代价是常数 $3$（面积最多膨胀 $9$ 倍）。多分辨率分析里"用粗层近似细层并"的所有论证，本质上都在重复这一步；而 $3$ 的最优性（习题 4A.4）说明这个代价无法用更聪明的贪心策略降下来——要降只能改覆盖的几何（用球、用各向异性核），那是另一套常数。
:::

:::



::: {.callout .warning head="与&quot;滤波即预滤波&quot;的关系 / Relation to &quot;filtering as prefiltering&quot;"}
::: {.bi}
The next note proves 4.10: $\lim_{t\downarrow0}\frac{1}{2t}\int_{b-t}^{b+t}|f-f(b)|=0$ for almost every $b$. That is exactly the theoretical basis of prefiltering: **as long as $b$ is a Lebesgue point, the box average converges to the point value**, so "area sampling = point sampling in the limit". But 4.10 holds only a.e., and $h^{*}$ measures precisely how bad the bad points are. Hence the correct engineering statement is not "the smaller the window the more accurate", but: "**at almost every point the average converges as the window shrinks; on the remaining null set convergence can fail at an arbitrary rate, and the failure is quantified by $h^{*}$.**" (Rigorous definitions of density points and Lebesgue points are in [303 密度点与不定积分](303-密度点与不定积分.html).)
=== 
4.10（下一篇）会说 $\lim_{t\downarrow0}\frac{1}{2t}\int_{b-t}^{b+t}|f-f(b)|=0$ 对几乎每个 $b$ 成立。这正是"预滤波（prefiltering）"的理论依据：**只要 $b$ 是 Lebesgue 点，盒式平均就收敛到点值**，所以"面积采样 = 点采样在极限下的等价物"。但 4.10 是 a.e. 的，$h^{*}$ 恰好度量了"坏点有多坏"。因此工程上正确的说法不是"窗口越小越准"，而是："**在几乎每个点上，窗口趋于零时平均收敛；而在剩下的零测集上，收敛性可能以任意速度失败，且失败程度由 $h^{*}$ 刻画。**"（密度点与 Lebesgue 点的严格定义见 [303 密度点与不定积分](303-密度点与不定积分.html)。）
:::

:::


## 自测 / Self-check


::: {.callout .question head="自测 1：Markov 不等式证明中哪一步用到 $h\in L^{1}$？若 $h\notin L^{1}$ 会怎样？"}
::: {.bi}
Which step of the proof of Markov's inequality uses $h\in L^{1}$? What happens if $h\notin L^{1}$?
=== 
第三步"$\int_{\{|h|\ge c\}}|h|\le\|h\|_1$"用到 $\|h\|_1<\infty$（否则右边是 $\infty$，不等式空洞）。若 $h\notin L^{1}$，结论只能是"左边 $\le\infty$"，毫无信息。取 $h(x)=1/x$ 于 $(0,1)$、$c=1$：左边 $=\lambda((0,1))=1$，右边 $=\infty$。
> [!success]- 答案 / Answer
:::

::: {.bi}
The whole content of Markov's inequality is "a finite $L^{1}$ budget forces large-value sets to be small". Without a finite budget there is no estimate.
=== 
Markov 不等式的全部内容就是"$L^{1}$ 预算有限 $\Rightarrow$ 大值集合小"。没有有限预算，就没有估计。
:::

:::



::: {.callout .question head="自测 2：为什么 Vitali 引理里的 $3$ 不能换成 $3/2$？请给出具体反例的思路。"}
::: {.bi}
Why can the $3$ in the Vitali lemma not be replaced by $3/2$? Give the idea of a concrete counterexample.
=== 
取三个等长区间 $I_1=(0,1)$、$I_2=(1-\varepsilon,2-\varepsilon)$、$I_3=(2-2\varepsilon,3-2\varepsilon)$，$\varepsilon$ 很小。$I_1$ 与 $I_3$ 不交，但与 $I_2$ 都相交，所以任何互不相交的子列最多取两个，且必有一个区间被漏掉。被漏掉的区间端点到选中区间中心的距离约为 $\frac32-\varepsilon$，故覆盖倍数至少 $3-2\varepsilon\to3$。
> [!success]- 答案 / Answer
:::

::: {.bi}
Geometric root: if two intervals of equal length intersect, the shorter can reach at most $\frac{|I|}{2}+\frac{|I|}{2}=|I|$ past the center of the longer, so the required half-length is $\frac{|I|}{2}+|I|=\frac{3|I|}{2}$, a factor of $3$. A smaller factor requires either allowing an incomplete cover or changing the shape of the cover.
=== 
几何根源：两个相交区间若长度相同，短的那个最多能伸出长的那个中心 $\frac{|I|}{2}+\frac{|I|}{2}=|I|$ 的距离，故需要的半长是 $\frac{|I|}{2}+|I|=\frac{3|I|}{2}$，倍数 $3$。要更小的倍数，必须允许"不完全覆盖"或改换覆盖的形状。
:::

:::



::: {.callout .question head="自测 3：$h^{*}$ 与 $|h|$ 的关系是什么？$h^{*}(b)\ge|h(b)|$ 是否总成立？"}
::: {.bi}
How is $h^{*}$ related to $|h|$? Does $h^{*}(b)\ge|h(b)|$ always hold?
=== 
$h^{*}$ 只依赖 $|h|$，且 $h^{*}(b)\ge\frac{1}{2t}\int_{b-t}^{b+t}|h|\to|h(b)|$（若 $b$ 是 Lebesgue 点），故 $h^{*}(b)\ge|h(b)|$ 对几乎每个 $b$ 成立（习题 4B.5）。但它**不**对每个 $b$ 成立：若 $h$ 在某点取值很大而附近很小（尖峰），$h^{*}$ 在该点当然 $\ge|h(b)|$；问题出在 $|h(b)|=\infty$ 或 $h$ 不可积的场合，此时 $h^{*}$ 也可能有限。
> [!success]- 答案 / Answer
:::

::: {.bi}
More precisely: $h^{*}(b)\ge\limsup_{t\downarrow0}\frac{1}{2t}\int_{b-t}^{b+t}|h|$, and the latter equals $|h(b)|$ at a Lebesgue point. So "pointwise $\ge$" must be discounted to "a.e. $\ge$", which is exactly the content of 4.10 in §4B.
=== 
更准确的说法：$h^{*}(b)\ge\limsup_{t\downarrow0}\frac{1}{2t}\int_{b-t}^{b+t}|h|$，而后者在 Lebesgue 点等于 $|h(b)|$。所以"逐点 $\ge$"要打折成"a.e. $\ge$"，这正是 §4B 要证的 4.10 的内容。
:::

:::



::: {.callout .question head="自测 4：4.8 的证明为什么必须先用 Heine–Borel？"}
::: {.bi}
Why must the proof of 4.8 invoke Heine–Borel first?
=== 
因为 Vitali 引理（4.4）只对**有限**个区间成立。对每个 $b\in F$ 选出的 $t_b$ 给出一个开覆盖，一般有无穷多个区间；Heine–Borel 把闭有界集的开覆盖缩成有限子覆盖，才能对有限族用 4.4，进而用"有限和 $\le$ 全积分"。
> [!success]- 答案 / Answer
:::

::: {.bi}
Logic chain: $F$ closed and bounded $\Rightarrow$ the open cover has a finite subcover $\Rightarrow$ the finite family obeys Vitali $\Rightarrow$ the selected intervals are disjoint $\Rightarrow$ the integrals add up. If $F$ is not closed and bounded the first step collapses (a general set's open cover need not have a finite subcover), which is why the proof first treats closed bounded $F$ and then passes to the general case by inner regularity.
=== 
逻辑链条：$F$ 闭有界 $\Rightarrow$ 开覆盖有有限子覆盖 $\Rightarrow$ 有限族用 Vitali $\Rightarrow$ 互不相交 $\Rightarrow$ 积分可加。若 $F$ 不闭有界，第一步就断（一般集合的开覆盖未必有有限子覆盖），这也是为什么证明先对闭有界 $F$ 做、再用内正则性推广。
:::

:::



::: {.callout .question head="自测 5：把 4.8 里的 $>$ 换成 $\ge$ 为什么需要额外论证？"}
::: {.bi}
Why does replacing $>$ by $\ge$ in 4.8 require an extra argument?
=== 
因为 $\{h^{*}\ge c\}$ 比 $\{h^{*}>c\}$ 多出 $\{h^{*}=c\}$，而后者测度可能为正（$h^{*}$ 只保证下半连续，水平集 $\{h^{*}=c\}$ 可以是区间）。做法是对 $c-\frac1j$ 用 4.8 再令 $j\to\infty$（习题 4A.14）。
> [!success]- 答案 / Answer
:::

::: {.bi}
This is a typical "open set versus closed set" technical point: the proof of 4.8 is really "open cover + compactness", hence naturally yields the strict-inequality version. To get $\ge$ one must approximate from the inside.
=== 
这是一个"开集 vs 闭集"的典型技术点：4.8 的证明本质上是"开覆盖 + 紧性"，因此天然给出严格不等式版本。要用 $\ge$，必须从内侧逼近。
:::

:::



::: {.callout .question head="自测 6：若 $h\in L^{1}$ 但 $h\notin L^{2}$，4.8 还能用吗？4.1 的 $p=2$ 版本呢？"}
::: {.bi}
If $h\in L^{1}$ but $h\notin L^{2}$, is 4.8 still applicable? What about the $p=2$ version of 4.1?
=== 
4.8 可以用，它只要求 $h\in L^{1}$；4.1 的 $p=2$ 版本（习题 4A.1）要求 $\int|h|^{2}<\infty$，对 $h\notin L^{2}$ 无意义（右边 $=\infty$）。所以极大不等式是"$L^{1}$ 层面的工具"，而 $p=2$ 的 Markov 是"$L^{2}$ 层面的工具"，两者服务不同的函数类。
> [!success]- 答案 / Answer
:::

::: {.bi}
This also explains why the proof in §4B chooses $L^{1}$ rather than $L^{2}$: the differentiation theorem should hold for as general a function $f\in L^{1}$ as possible, and $L^{2}$ is only a subset of $L^{1}$ (on sets of finite measure).
=== 
这也解释了为什么 4B 的证明选 $L^{1}$ 而不是 $L^{2}$：微分定理要对尽可能一般的 $f\in L^{1}$ 成立，而 $L^{2}$ 只是 $L^{1}$ 的子集（在有限测度集上）。
:::

:::


## 关联 / See also

::: {.bi}
Six threads lead out of §4A; the first two are the ones this section was written for.
=== 
从 §4A 向外有六条线索，前两条正是本篇存在的理由。
:::


- **EN**  [302 Lebesgue 微分定理](302-Lebesgue-微分定理.html) — uses 4.8 directly: the proof splits points into "$|f-h_k|$ large" and "$(f-h_k)^{*}$ large", the former controlled by Markov (4.1), the latter by the maximal inequality (4.8).
  **ZH**  [302 Lebesgue 微分定理](302-Lebesgue-微分定理.html) —— 下一篇直接使用本篇的 4.8：证明中把点分成"$|f-h_k|$ 大"与"$(f-h_k)^{*}$ 大"两类坏点，前者用 Markov（4.1）控制，后者用极大不等式（4.8）控制，两类测度都小。
- **EN**  [303 密度点与不定积分](303-密度点与不定积分.html) — the final form of "local averages converge to the point value"; the a.e. conclusion of 4.10 is translated there into the language of density points, and the bad set of $h^{*}$ is exactly the set of non-Lebesgue points.
  **ZH**  [303 密度点与不定积分](303-密度点与不定积分.html) —— "局部平均收敛到点值"的最终形态；4.10 的 a.e. 结论在那里被翻译成"密度点"的语言，$h^{*}$ 的坏点集正是非 Lebesgue 点集。
- **EN**  [204 Riemann 积分与 Lebesgue 积分](204-Riemann-积分与-Lebesgue-积分.html) — 3.48 (continuous $L^{1}$ approximation) is step one of the proof of 4.10; 4.8 here is step two.
  **ZH**  [204 Riemann 积分与 Lebesgue 积分](204-Riemann-积分与-Lebesgue-积分.html) —— 3.48（连续函数 $L^{1}$ 逼近）是 4.10 证明的第一步；本篇的 4.8 是第二步。
- **EN**  [203 控制收敛定理](203-控制收敛定理.html) — 3.28 (integrals over small sets are small) and 4.1 are two readings of one fact; both appear in the proof of 4.10.
  **ZH**  [203 控制收敛定理](203-控制收敛定理.html) —— 3.28（小集上积分小）与 4.1 是同一件事的两种读法；4.10 的证明里两者都会出现。
- **EN**  [105 收敛模式](105-收敛模式.html) — the difference between "almost everywhere" and "almost uniformly" matters again in the proof of 4.10: the bad set is null but may be dense (Exercise 13).
  **ZH**  [105 收敛模式](105-收敛模式.html) —— "几乎处处"与"几乎一致"的区别在 4.10 的证明里再次起作用：坏点集是零测集，但它可以稠密（习题 4A.13）。
- **EN**  [803 定理速查](803-定理速查.html) — a one-page lookup for 4.1–4.8, including Melas' optimal constant.
  **ZH**  [803 定理速查](803-定理速查.html) —— 4.1–4.8 的一页速查，含 Melas 最优常数。