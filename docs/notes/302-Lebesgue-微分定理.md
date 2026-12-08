---
id: 302
title: Lebesgue 微分定理
topics: [measure-theory, differentiation]
sources: ["Axler, Measure, Integration & Real Analysis, §4B, p.127–131"]
lang: zh-en
status: 译完
chapter: Axler 4B
---



::: {.callout .abstract head="本篇讲什么 / What this note covers"}
::: {.bi}
The first result of §4B: the first version of the Lebesgue Differentiation Theorem (4.10). It asserts that for every $f\in L^{1}(\mathbb{R})$, the average of $|f-f(b)|$ over the intervals shrinking to $b$ tends to $0$ for almost every $b$.
=== 
§4B 的第一个结果：Lebesgue 微分定理的第一形式（定理 4.10）。它断言对任意 $f\in L^{1}(\mathbb{R})$，$f$ 与其在 $b$ 处取值之差的局部平均，在区间向 $b$ 收缩时几乎处处趋于 $0$。
:::

::: {.bi}
No derivative appears in this version; the word "differentiation" is reserved for the second version (4.19, see [303 密度点与不定积分](303-密度点与不定积分.html)), yet all the hard work takes place here.
=== 
这一形式里没有任何导数，"微分"二字是为第二形式（定理 4.19，见 [303 密度点与不定积分](303-密度点与不定积分.html)）预留的；但全部硬工作都在这里。
:::

::: {.bi}
The proof is assembled from three pieces: Markov's inequality controls the set where the pointwise values are bad, the Hardy–Littlewood maximal inequality controls the set where the averages are bad on every scale at once, and Theorem 3.48 supplies the continuous approximation.
=== 
证明由三段拼成：Markov 不等式控制点值坏集、Hardy–Littlewood 极大不等式控制所有尺度上的平均坏集、定理 3.48 提供连续逼近。
:::

::: {.bi}
This note carries the three pieces out formula by formula, and records 4.21 (an $L^{1}$ function equals the limit of its local averages almost everywhere), which is the direct source of the density theorem.
=== 
本篇把这三段逐式落地，并给出推论 4.21（$L^{1}$ 函数几乎处处等于其局部平均的极限），它是密度定理的直接来源。
:::

:::


## 0. 读前准备 / Prerequisites

::: {.bi}
Only five ingredients are used below, and the argument stalls without any one of them.
=== 
本篇只用到五样东西，缺一样就读不下去。
:::


**1. $L^{1}(\mathbb{R})$ 与 $\|\cdot\|_{1}$ / $L^{1}(\mathbb{R})$ and $\|\cdot\|_{1}$**

::: {.bi}
Writing $f\in L^{1}(\mathbb{R})$ means that $f:\mathbb{R}\to\mathbb{R}$ is Lebesgue measurable and that $\|f\|_{1}=\int_{\mathbb{R}}|f|<\infty$; see [201 非负函数积分](201-非负函数积分.html). Elements of $L^{1}$ are identified when they agree almost everywhere, but values are never changed on a null set: "$f(b)$" always denotes the value at $b$ of one concrete representative. This point is essential in 4.10, because what gets subtracted is exactly this pointwise value, and pointwise values are sensitive to modification on sets of measure zero.
=== 
**$L^{1}(\mathbb{R})$ 与 $\|\cdot\|_1$**。$f\in L^{1}(\mathbb{R})$ 指 $f:\mathbb{R}\to\mathbb{R}$ Lebesgue 可测且 $\|f\|_1=\int_{\mathbb{R}}|f|<\infty$，见 [201 非负函数积分](201-非负函数积分.html)。注意 $L^{1}$ 的元素按"几乎处处相等"识别，但从不在零测集上改值；因此"$f(b)$"永远指某个具体代表在该点的值。这一点在 4.10 里是本质的：被减去的正是这个点值，而点值对零测集的修改敏感。
:::


**2. 定理 3.25（积分估计）/ Theorem 3.25 (integral estimate)**

::: {.bi}
If $E$ is measurable and $\int_{E}f$ is defined, then $\left|\int_{E}f\right|\le \mu(E)\sup_{E}|f|$. This is the only bridge that translates "small pointwise" into "small on average".
=== 
**定理 3.25（积分估计）**：若 $E$ 可测、$\int_E f$ 有定义，则 $\left|\int_E f\right|\le \mu(E)\sup_E|f|$。这是把"逐点小"翻译成"平均小"的唯一桥梁。
:::


**3. Markov 不等式（4.1）/ Markov's inequality (4.1)**


::: {.callout .theorem head="Markov 不等式（4.1 / Markov's inequality）"}
::: {.bi}
Suppose $(X,\mathcal{S},\mu)$ is a measure space and $h\in L^{1}(\mu)$. Then
$$\mu\left(\{x\in X:|h(x)|\ge c\}\right)\le \frac{1}{c}\|h\|_{1}$$
for every $c>0$.
=== 
设 $(X,\mathcal{S},\mu)$ 是测度空间、$h\in L^{1}(\mu)$。则上式对每个 $c>0$ 成立，即坏点集的测度被 $L^{1}$ 范数除以 $c$ 控制。
:::

::: {.bi}
It says only that the points where $|h|$ is large are few; it knows nothing about how $h$ oscillates elsewhere. The proof is one line, since $c\le|h|$ on the set $\{|h|\ge c\}$. Full proof and consequences are in [301 极大函数与 Vitali 覆盖](301-极大函数与-Vitali-覆盖.html).
=== 
它只说"$|h|$ 大的点不多"，对 $h$ 在别处怎么振荡一无所知。它把 $L^{1}$ 范数换成"坏点集的测度"，证明是一行：在集合 $\{|h|\ge c\}$ 上有 $c\le|h|$。完整证明与推论见 [301 极大函数与 Vitali 覆盖](301-极大函数与-Vitali-覆盖.html)。
:::

:::


**4. Hardy–Littlewood 极大不等式（4.8）/ The Hardy–Littlewood maximal inequality (4.8)**


::: {.callout .theorem head="极大不等式（4.8 / Hardy–Littlewood maximal inequality）"}
::: {.bi}
Suppose $h\in L^{1}(\mathbb{R})$. Then, for every $c>0$,
$$\left|\{b\in\mathbb{R}:\ h^{*}(b)>c\}\right|\le \frac{3}{c}\|h\|_{1},$$
where
$$h^{*}(b)=\sup_{t>0}\frac{1}{2t}\int_{b-t}^{b+t}|h|$$
is the Hardy–Littlewood maximal function of $h$.
=== 
设 $h\in L^{1}(\mathbb{R})$。则对每个 $c>0$，上式成立；其中第二式定义了 $h$ 的 Hardy–Littlewood 极大函数 $h^{*}(b)$，它是 $|h|$ 在一切以 $b$ 为心的区间上的平均的上确界。
:::

::: {.bi}
Its proof runs through the Vitali Covering Lemma (4.4) and the Heine–Borel Theorem (2.12); see [301 极大函数与 Vitali 覆盖](301-极大函数与-Vitali-覆盖.html). **This note uses it as a black box**, but one should know where the constant $3$ comes from: three times each interval covers the original union.
=== 
它的证明经由 Vitali 覆盖引理（4.4）与 Heine–Borel 定理（2.12），见 [301 极大函数与 Vitali 覆盖](301-极大函数与-Vitali-覆盖.html)。**本篇把它当作黑箱使用**，但要知道常数 $3$ 的来源：每个区间被放大三倍后覆盖原并集。
:::

:::


**5. 定理 3.48（连续函数逼近）/ Theorem 3.48 (approximation by continuous functions)**

::: {.bi}
If $f\in L^{1}(\mathbb{R})$, then for every $\varepsilon>0$ there is a continuous function $g:\mathbb{R}\to\mathbb{R}$ with $\|f-g\|_{1}<\varepsilon$ and with $\{x:g(x)\ne 0\}$ bounded.
=== 
**定理 3.48（连续函数逼近）**：若 $f\in L^{1}(\mathbb{R})$，则对每个 $\varepsilon>0$ 存在连续函数 $g:\mathbb{R}\to\mathbb{R}$，使 $\|f-g\|_1<\varepsilon$ 且 $\{x:g(x)\ne 0\}$ 有界。
:::

::: {.bi}
Besides these, "almost everywhere" (a.e.) means "after removing a set of Lebesgue measure $0$", and $|E|$ denotes the Lebesgue measure of $E$. Throughout, $\mathbb{R}$ is the real line and the functional notation follows [020 符号与约定](020-符号与约定.html).
=== 
另外，"几乎处处"（almost everywhere, a.e.）指除去一个 Lebesgue 测度为 $0$ 的集合后成立；$|E|$ 记 $E$ 的 Lebesgue 测度。全篇用 $\mathbb{R}$ 表示实数轴，泛函记号与 [020 符号与约定](020-符号与约定.html) 一致。
:::


## 4B-1 为什么是"局部平均"：从连续情形读出证明的形状 / Why local averages: the shape of the proof read off the continuous case

::: {.bi}
The English heading of this section is *Derivatives of Integrals*, and the theme in one sentence: **integrate first, differentiate afterwards — do we come back to the original function?** Theorem 4.10 answers the "average" version of that question: local averages approach the value of the function at a point arbitrarily well, and the set of points where this fails has measure zero.
=== 
本节英文标题 *Derivatives of Integrals* 直译是"积分的导数"，主题一句话：**先积分再求导，能否回到原函数？** 定理 4.10 回答的是这个问题的"平均"版本：局部平均可以任意好地逼近函数在该点的值，且失败的点集测度为零。
:::

::: {.bi}
The next result states that the average amount by which a function in $L^{1}(\mathbb{R})$ differs from its values is small almost everywhere on small intervals. The $2$ in the denominator of the fraction in the result below could be deleted, but its presence makes the length of the interval of integration nicely match the denominator $2t$.
=== 
下一个结果说：$L^{1}(\mathbb{R})$ 中的函数与其自身取值之差，在小间上的平均量几乎处处很小。下面结果中分式里的 $2$ 本可以删掉，但它在那里使积分区间的长度与分母 $2t$ 恰好对齐。
:::

::: {.bi}
The next result is called the Lebesgue Differentiation Theorem, even though no derivative is in sight. However, we will soon see how another version of this result deals with derivatives. The hard work takes place in the proof of this first version.
=== 
下一个结果被称为 Lebesgue 微分定理，尽管式中看不到任何导数。不过我们很快就会看到这个结果的另一版本如何与导数打交道。全部的硬工作都在第一形式的证明里。
:::

::: {.bi}
Before getting to the formal proof, we pause to provide some motivation. If $b\in\mathbb{R}$ and $t>0$, then 3.25 gives the easy estimate
$$\frac{1}{2t}\int_{b-t}^{b+t}\left|f-f(b)\right|\le \frac{1}{2t}\cdot 2t\cdot \sup_{\{|x-b|\le t\}}\left|f(x)-f(b)\right|=\sup_{\{|x-b|\le t\}}\left|f(x)-f(b)\right| .$$
=== 
原文在正式证明之前先给了一个容易被跳过的观察：设 $b\in\mathbb{R}$、$t>0$，由 3.25 取 $E=(b-t,b+t)$ 就得到上式（中间一步是把 $\mu(E)=2t$ 与上确界相乘，末一步约掉 $2t$）。
<!-- 原文抽取有损，公式按上下文重建 -->
:::

::: {.bi}
If $f$ is continuous at $b$, then the right side of this inequality has limit $0$ as $t\downarrow 0$, proving 4.10 in the special case in which $f$ is continuous on $\mathbb{R}$.
=== 
右端只依赖 $f$ 在 $b$ 附近的一致偏差。若 $f$ 在 $b$ 连续，则 $t\downarrow 0$ 时右端趋于 $0$，于是 4.10 在"$f$ 处处连续"这个特殊情形下成立——而且以比"平均"强得多的方式成立：整段区间上的偏差上确界都趋于 $0$。
:::

::: {.bi}
So where is the difficulty? A function in $L^{1}$ can be discontinuous everywhere. Then $\sup_{|x-b|\le t}|f(x)-f(b)|$ has no reason to become small: $f$ may oscillate violently inside every interval and still be integrable. For a general $f\in L^{1}(\mathbb{R})$ one can therefore only hope for **cancellation in the mean** — which is why an integral rather than a supremum appears in the theorem, and why the differentiation theorem is not trivial.
=== 
那么困难在哪里？在于 $L^{1}$ 函数可以处处不连续。这时 $\sup_{|x-b|\le t}|f(x)-f(b)|$ 没有任何理由变小：$f$ 可以在每个区间里都剧烈振荡而依然可积。所以对一般的 $f\in L^{1}(\mathbb{R})$，只能指望**平均意义**上的抵消——这正是定理里出现积分而不是上确界的原因，也是"微分定理"并不平凡的根源。
:::

::: {.bi}
To prove the Lebesgue Differentiation Theorem, we will approximate an arbitrary function in $L^{1}(\mathbb{R})$ by a continuous function (using 3.48). The previous paragraph shows that the continuous function has the desired behavior. We will use the Hardy–Littlewood maximal inequality (4.8) to show that the approximation produces approximately the desired behavior. Now we are ready for the formal details of the proof.
=== 
证明策略由此确定：先用 3.48 把 $L^{1}(\mathbb{R})$ 中的任意函数逼近为连续函数；上一段说明连续函数有想要的好行为；再用 Hardy–Littlewood 极大不等式（4.8）说明这种逼近"近似地"产生了想要的好行为。于是可以进入正式细节。
:::

::: {.bi}
Written as two steps, the strategy is:
=== 
写成两步，策略是：
:::

::: {.bi}
**Approximation.** Use 3.48 to pick continuous $h_{k}$ with $\|f-h_{k}\|_{1}$ as small as the order $1/(k2^{k})$ (the larger $k$, the better).
=== 
**逼近**：用 3.48 取连续函数 $h_k$，使 $\|f-h_k\|_1$ 按 $1/(k2^k)$ 的量级极小（$k$ 越大越准）。
:::

::: {.bi}
**Transport of error.** Show that "good behavior of $h_{k}$" forces "approximately good behavior of $f$", with the error out of control only on a set of small measure.
=== 
**传递误差**：说明"$h_k$ 有好行为"能推出"$f$ 近似有好行为"，并且误差只在一个小测度集上失控。
:::

::: {.bi}
The second step is the real technical point. The next subsection explains which tools it needs.
=== 
第二步才是真正的技术点。下一小节先交代它需要什么工具。
:::


## 4B-2 定理 4.10（Lebesgue 微分定理，第一形式）/ Theorem 4.10, first version


::: {.callout .theorem head="定理 4.10（Lebesgue 微分定理，第一形式 / Lebesgue Differentiation Theorem, first version）"}
::: {.bi}
Suppose $f\in L^{1}(\mathbb{R})$. Then
$$\lim_{t\downarrow 0}\frac{1}{2t}\int_{b-t}^{b+t}\left|f-f(b)\right|=0$$
for almost every $b\in\mathbb{R}$.
=== 
设 $f\in L^{1}(\mathbb{R})$。则上式对几乎每个 $b\in\mathbb{R}$ 成立：$f$ 与该点取值之差的局部平均，随区间收缩而趋于零，例外点集测度为零。
:::

::: {.bi}
Three comments.
=== 
三点说明。
:::

::: {.bi}
**First, the $2$ in the denominator may be deleted.** If $\frac{1}{2t}\int_{b-t}^{b+t}$ is read as it stands, the interval has length exactly $2t$, so the quantity is the **average** of $|f-f(b)|$ over the interval. Deleting the $2$ merely reparametrizes $t$ as $t/2$ and changes nothing; it is kept so that the length of the interval matches the denominator $2t$ and the quantity reads as an average.
=== 
**其一，分母里的 $2$ 可以删。** 若把 $\frac{1}{2t}\int_{b-t}^{b+t}$ 写成 $\frac{1}{2t}\int_{b-t}^{b+t}$，区间长度恰为 $2t$，于是这个量就是 $|f-f(b)|$ 在区间上的**平均值**。删掉 $2$ 只是把 $t$ 重新参数化为 $t/2$，结论不变；保留它是为了让"区间长度"与"分母"对上，读起来是平均。
:::

::: {.bi}
**Second, why "differentiation" with no derivative in sight.** The left side is the difference between a local average and a pointwise value, the discrete forerunner of a derivative. If $F(x)=\int_{-\infty}^{x}f$ is viewed as the accumulation of $f$, then the difference between $\frac{F(b+t)-F(b-t)}{2t}$ and $f(b)$ is exactly $\frac{1}{2t}\int_{b-t}^{b+t}\left(f-f(b)\right)$, and its vanishing means $F'(b)=f(b)$. Theorem 4.19 completes this translation; see [303 密度点与不定积分](303-密度点与不定积分.html).
=== 
**其二，为什么叫"微分"定理而式中无导数。** 式子左边是"局部平均与点值之差"，是导数的离散前身：若把 $F(x)=\int_{-\infty}^{x}f$ 看作 $f$ 的累积，则 $\frac{F(b+t)-F(b-t)}{2t}$ 与 $f(b)$ 之差正是 $\frac{1}{2t}\int_{b-t}^{b+t}(f-f(b))$，其极限为 $0$ 就意味着 $F'(b)=f(b)$。定理 4.19 会把这个翻译做完，见 [303 密度点与不定积分](303-密度点与不定积分.html)。
:::

::: {.bi}
**Third, "almost everywhere" cannot be improved to "everywhere".** Take $f=\mathbf{1}_{[0,\infty)}$ and $b=0$; then for every $t>0$,
$$\frac{1}{2t}\int_{-t}^{t}f=\frac{1}{2t}\cdot t=\frac{1}{2}\ne 1=f(0),$$
so $b=0$ is a genuine exceptional point. The theorem can only assert that the exceptional set has measure zero.
=== 
**其三，"几乎处处"不可改进为"处处"。** 取 $f=\mathbf{1}_{[0,\infty)}$、$b=0$，则上式对每个 $t>0$ 成立——局部平均恒为 $\frac12$，而 $f(0)=1$，故 $b=0$ 是真正的例外点。定理只能给出例外集的测度为零。
:::

:::


## 4B-3 三件工具，以及它们的分工 / Three tools and the division of labour among them

::: {.bi}
Each of the three inequalities in the proof does one job, and the division of labour must be seen clearly — otherwise one wonders why the two "bad sets" look different.
=== 
证明里三个不等式各管一件事，分工必须看清，否则会觉得"为什么两个坏集长得不一样"。
:::

::: {.bi}
**Markov's inequality (4.1) governs pointwise values.** For $h\in L^{1}(\mu)$ and $c>0$,
$$\mu\left(\{x:|h(x)|\ge c\}\right)\le \frac{1}{c}\|h\|_{1} .$$
It says only that the points where $|h|$ is large are few, and knows nothing about oscillation elsewhere.
=== 
**Markov 不等式（4.1）管点值。** 对 $h\in L^{1}(\mu)$ 与 $c>0$，上式成立。它只说"$|h|$ 大的点不多"，对 $h$ 在别处怎么振荡一无所知。
:::

::: {.bi}
**The maximal inequality (4.8) governs all scales at once.** For $h\in L^{1}(\mathbb{R})$ and $c>0$,
$$\left|\{b\in\mathbb{R}: h^{*}(b)>c\}\right|\le \frac{3}{c}\|h\|_{1} .$$
The key is what $h^{*}(b)>c$ means:
$$h^{*}(b)=\sup_{t>0}\frac{1}{2t}\int_{b-t}^{b+t}|h|>c$$
is equivalent to "for some $t>0$, the average of $|h|$ over the interval centered at $b$ with half-length $t$ exceeds $c$". In other words, $h^{*}(b)\le c$ gives at one stroke an estimate **holding simultaneously for all $t>0$**:
$$\frac{1}{2t}\int_{b-t}^{b+t}|h|\le h^{*}(b)\le c,\qquad \forall\,t>0 .$$
=== 
**极大不等式（4.8）管所有尺度。** 对 $h\in L^{1}(\mathbb{R})$ 与 $c>0$，第一式成立。关键在 $h^{*}(b)>c$ 这句的含义：它等价于"存在某个 $t>0$，使 $|h|$ 在以 $b$ 为中心、半长 $t$ 的区间上的平均超过 $c$"。也就是说，$h^{*}(b)\le c$ 一次性给出了**对全部 $t>0$ 同时成立**的估计，即上面末式。
:::

::: {.bi}
**This is why the maximal function must appear in the proof.** If all we know is the pointwise bound $|h(b)|\le c$, then for any single $t$ the quantity $\frac{1}{2t}\int_{b-t}^{b+t}|h|$ can be large; the maximal function packages "an estimate that must hold for every $t$" into one number, at the price that the packaging succeeds only on a large set — 4.8 guarantees only that the bad set is small. The conclusion can therefore only be "almost everywhere": this is structural, not laziness.
=== 
**这就是为什么证明里必须出现极大函数。** 若我们只知道点值 $|h(b)|\le c$，那么对任何一个具体 $t$，$\frac{1}{2t}\int_{b-t}^{b+t}|h|$ 都可能很大；极大函数把"对每个 $t$ 都要成立的估计"打包成一个数，代价是这种打包只能在一个大集合上成功——4.8 只保证坏集小。于是最终结论只能是"几乎处处"，这是结构性的，不是技术懒惰。
:::

::: {.bi}
**Theorem 3.48 governs approximation.** It supplies continuous $h_{k}$ with $\|f-h_{k}\|_{1}$ small. The good behavior of a continuous function comes from the estimate of 4B-1: at every fixed $b$, once $t$ is small enough, $\frac{1}{2t}\int_{b-t}^{b+t}|h_{k}-h_{k}(b)|$ is small.
=== 
**定理 3.48 管逼近。** 它给出连续 $h_k$ 使 $\|f-h_k\|_1$ 小。连续函数的好行为由 4B-1 的估计提供：在每个固定点 $b$，只要 $t$ 足够小，$\frac{1}{2t}\int_{b-t}^{b+t}|h_k-h_k(b)|$ 就小。
:::

::: {.bi}
The logic of the three pieces together is: $f=(f-h_{k})+h_{k}$. The error term $f-h_{k}$ is small in $L^{1}$, so (Markov) the set where its pointwise values are bad is small, and (maximal inequality) so is the set where all its averages are bad. The remaining part is handled by the continuity of $h_{k}$. All bad sets are small; take unions, take intersections, let $k\to\infty$, and the exceptional set has measure zero.
=== 
三段合起来的逻辑是：$f=(f-h_k)+h_k$。误差项 $f-h_k$ 在 $L^{1}$ 意义下小，于是（Markov）它的点值坏集小、（极大不等式）它"所有尺度上平均都坏"的集合也小；剩下的部分由 $h_k$ 的连续性处理。所有坏集都小，取并、取交、再令 $k\to\infty$，就得到测度为零的例外集。
:::


## 4B-4 定理 4.10 的证明 / Proof of 4.10


::: {.callout .proof head="证明（4.10）/ Proof"}
::: {.bi}
Let $\delta>0$. By 3.48, for each $k\in\mathbb{Z}^{+}$ there exists a continuous function $h_{k}:\mathbb{R}\to\mathbb{R}$ such that
$$\left\|f-h_{k}\right\|_{1}<\frac{\delta}{k\,2^{k}}. \tag{4.11}$$
=== 
设 $\delta>0$ 任给。策略是：构造集合 $B$，使 $|\mathbb{R}\setminus B|<4\delta$，且在 $B$ 上定理的极限为 $0$；最后令 $\delta\downarrow 0$。**第一步（连续逼近）.** 由 3.48，对每个 $k\in\mathbb{Z}^{+}$ 存在连续函数 $h_k:\mathbb{R}\to\mathbb{R}$ 满足上式（4.11）。这里故意让误差随 $k$ 迅速变小；$1/k$ 这个因子下一步会与阈值 $1/k$ 精确配对。
:::

::: {.bi}
Let
$$B_{k}=\left\{b\in\mathbb{R}:\ \left|f(b)-h_{k}(b)\right|\le\frac{1}{k}\ \text{and}\ (f-h_{k})^{*}(b)\le\frac{1}{k}\right\}.$$
Then
$$\mathbb{R}\setminus B_{k}=\left\{b:\left|f(b)-h_{k}(b)\right|>\frac{1}{k}\right\}\cup\left\{b:(f-h_{k})^{*}(b)>\frac{1}{k}\right\}. \tag{4.12}$$
=== 
**第二步（定义"好点集"）.** 对每个 $k\in\mathbb{Z}^{+}$，令 $B_k$ 为上面第一式所定义的集合：它同时要求"点值误差小"和"极大函数小"，正是 4B-3 说的两件事。**第三步（坏集的分解）.** 由定义直接取补集即得上式（4.12），即两个坏集之并。
:::

::: {.bi}
Markov's inequality (4.1) as applied to the function $f-h_{k}$ and 4.11 imply that
$$\left|\left\{b\in\mathbb{R}:\left|f(b)-h_{k}(b)\right|>\frac{1}{k}\right\}\right|\le k\left\|f-h_{k}\right\|_{1}<k\cdot\frac{\delta}{k\,2^{k}}=\frac{\delta}{2^{k}} . \tag{4.13}$$
The Hardy–Littlewood maximal inequality (4.8) as applied to the function $f-h_{k}$ and 4.11 imply that
$$\left|\left\{b\in\mathbb{R}:(f-h_{k})^{*}(b)>\frac{1}{k}\right\}\right|\le \frac{3}{1/k}\left\|f-h_{k}\right\|_{1}=3k\left\|f-h_{k}\right\|_{1}<\frac{3\delta}{2^{k}} . \tag{4.14}$$
=== 
**第四步（两个坏集都小）.** 对 $f-h_k$ 用 Markov 不等式（4.1），阈值取 $c=1/k$，得上述（4.13）；对 $f-h_k$ 用极大不等式（4.8），阈值同样取 $c=1/k$，得上述（4.14）。注意两处都用到了 4.11 里那个额外的 $1/k$：没有它，$k\|\cdot\|_1$ 会随 $k$ 增大而发散。这就是 4.11 写成 $\delta/(k2^{k})$ 而非 $\delta/2^{k}$ 的理由。
:::

::: {.bi}
Now 4.12, 4.13, and 4.14 imply that
$$\left|\mathbb{R}\setminus B_{k}\right|<\frac{\delta}{2^{k}}+\frac{3\delta}{2^{k}}=\frac{4\delta}{2^{k}}=\frac{\delta}{2^{k-2}} .$$
Let
$$B=\bigcap_{k=1}^{\infty}B_{k} .$$
Then
$$\left|\mathbb{R}\setminus B\right|=\left|\bigcup_{k=1}^{\infty}\left(\mathbb{R}\setminus B_{k}\right)\right|\le\sum_{k=1}^{\infty}\left|\mathbb{R}\setminus B_{k}\right|<\sum_{k=1}^{\infty}\frac{\delta}{2^{k-2}}=\delta\sum_{j=-1}^{\infty}\frac{1}{2^{j}}=4\delta. \tag{4.15}$$
=== 
**第五步（坏集的测度）.** 把 4.13、4.14 代入 4.12，用次可加性得上面第一式。**第六步（取交）.** 令 $B$ 为所有 $B_k$ 之交，则 $\mathbb{R}\setminus B=\bigcup_{k=1}^{\infty}(\mathbb{R}\setminus B_k)$，于是得到上式（4.15）。这里换了指标 $j=k-2$，并用到 $\sum_{j=-1}^{\infty}2^{-j}=2+1+\tfrac12+\cdots=4$。
:::

::: {.bi}
Suppose $b\in B$ and $t>0$. Then for each $k\in\mathbb{Z}^{+}$ we have
$$\begin{aligned}
\frac{1}{2t}\int_{b-t}^{b+t}\left|f-f(b)\right|
&\le \frac{1}{2t}\int_{b-t}^{b+t}\Big(\left|f-h_k\right|+\left|h_k-h_k(b)\right|+\left|h_k(b)-f(b)\right|\Big)\\
&\le (f-h_k)^{*}(b)+\left(\frac{1}{2t}\int_{b-t}^{b+t}\left|h_k-h_k(b)\right|\right)+\left|h_k(b)-f(b)\right|\\
&\le \frac{2}{k}+\frac{1}{2t}\int_{b-t}^{b+t}\left|h_k-h_k(b)\right| .
\end{aligned}$$
=== 
**第七步（在 $B$ 上估计）.** 设 $b\in B$、$t>0$。对每个 $k\in\mathbb{Z}^{+}$，把被积函数拆成三段即以得上式：第一行是三角不等式；第二行把第一项按极大函数的定义放大为 $(f-h_k)^{*}(b)$（对一切 $t>0$ 成立），把第三项提出来（它是常数）；第三行用 $b\in B_k$：$(f-h_k)^{*}(b)\le 1/k$ 且 $|h_k(b)-f(b)|\le 1/k$，两项合起来恰是 $2/k$。
:::

::: {.bi}
Because $h_{k}$ is continuous, the last term is less than $1/k$ for all $t>0$ sufficiently close to $0$ (how close is sufficiently close depends upon $k$). In other words, for each $k\in\mathbb{Z}^{+}$ we have
$$\frac{1}{2t}\int_{b-t}^{b+t}\left|f-f(b)\right|<\frac{3}{k}$$
for all $t>0$ sufficiently close to $0$.
=== 
**第八步（用连续性收掉最后一项）.** $h_k$ 在 $b$ 连续，故由 4B-1 的估计，当 $t>0$ 足够接近 $0$ 时，$\frac{1}{2t}\int_{b-t}^{b+t}|h_k-h_k(b)|<1/k$。"足够接近"的门槛依赖 $k$（也依赖 $b$），这不影响结论。于是对每个 $k\in\mathbb{Z}^{+}$，上式对所有足够小的 $t>0$ 成立。
:::

::: {.bi}
Hence we conclude that
$$\lim_{t\downarrow 0}\frac{1}{2t}\int_{b-t}^{b+t}\left|f-f(b)\right|=0$$
for all $b\in B$. Let $A$ denote the set of numbers $a\in\mathbb{R}$ such that
$$\lim_{t\downarrow 0}\frac{1}{2t}\int_{a-t}^{a+t}\left|f-f(a)\right|$$
either does not exist or is nonzero. We have shown that $A\subset(\mathbb{R}\setminus B)$. Thus
$$\left|A\right|\le\left|\mathbb{R}\setminus B\right|<4\delta,$$
where the last inequality comes from 4.15. Because $\delta$ is an arbitrary positive number, the last inequality implies that $|A|=0$, completing the proof. $\blacksquare$
=== 
先令 $t\downarrow 0$ 得 $\limsup_{t\downarrow 0}\le 3/k$，再令 $k\to\infty$，就得到 $B$ 上极限为 $0$。**第九步（收尾）.** 令 $A$ 为那些使定理中的极限不存在或不为 $0$ 的 $a\in\mathbb{R}$ 的全体。第八步说明 $A\subseteq\mathbb{R}\setminus B$，故由 4.15 得 $|A|\le|\mathbb{R}\setminus B|<4\delta$。因 $\delta>0$ 任意，必有 $|A|=0$（若 $|A|>0$，取 $\delta=|A|/8$ 即矛盾）。证毕。
:::

:::


### 读这段证明最容易卡住的三处 / Three places where the proof is easiest to get stuck

::: {.bi}
**First, $\delta$ is fixed first and taken back at the end.** The whole construction ($h_{k}$, $B_{k}$, $B$) depends on $\delta$, so strictly speaking what is proved is: for every $\delta>0$ the bad set $A$ satisfies $|A|<4\delta$. This is not circular — $A$ itself does not depend on $\delta$ (it is determined by $f$ alone in the statement of the theorem); only the tightness of the estimate varies. Hence "for every $\delta>0$, $|A|<4\delta$" immediately yields $|A|=0$. Forgetting that $A$ is independent of $\delta$ makes the conclusion look mysterious.
=== 
**其一，$\delta$ 是"先固定、后收回"的量。** 整个构造（$h_k$、$B_k$、$B$）都依赖 $\delta$，所以严格地说我们证明的是：对每个 $\delta>0$，坏集 $A$ 满足 $|A|<4\delta$。这不是循环论证——$A$ 本身不依赖 $\delta$（它是定理陈述里由 $f$ 唯一确定的集合），变动的只是估计的松紧。于是"对所有 $\delta>0$ 都有 $|A|<4\delta$"就直接推出 $|A|=0$。写证明时如果忘了 $A$ 与 $\delta$ 无关，就会觉得结论来得莫名其妙。
:::

::: {.bi}
**Second, the quantifiers run "$k$ first, $t$ later", but the limits are taken "$t$ first, $k$ later".** Step eight gives: for each fixed $k$ there is $t_{k}(b)>0$ such that the expression is $<3/k$ whenever $0<t<t_{k}(b)$. Hence $\limsup_{t\downarrow0}\le 3/k$ for every $k$; only now may $k$ vary, and letting $k\to\infty$ gives $\limsup\le 0$. The reverse order (let $k\to\infty$ first, then discuss $t$) is wrong: $t_{k}(b)$ degenerates together with $k$.
=== 
**其二，量词顺序是"$k$ 先、$t$ 后"，但取极限是"$t$ 先、$k$ 后"。** 第八步得到的是：对每个固定的 $k$，存在 $t_k(b)>0$，使 $0<t<t_k(b)$ 时式子 $<3/k$。因此对每个 $k$ 都有 $\limsup_{t\downarrow 0}\le 3/k$；这时 $k$ 仍可自由变动，令 $k\to\infty$ 才得到 $\limsup\le 0$。反过来（先令 $k\to\infty$ 再谈 $t$）是错的：$t_k(b)$ 会随 $k$ 一起退化。
:::

::: {.bi}
**Third, why the error must be split into "pointwise value + maximal function".** If only the pointwise error $|f(b)-h_{k}(b)|$ were controlled, the middle term $\frac{1}{2t}\int_{b-t}^{b+t}|f-h_{k}|$ in step seven could not be estimated; if only the maximal function were controlled, the third term $|h_{k}(b)-f(b)|$ could not be extracted. Controlling both yields the clean $2/k$, and the two bad sets are separately measurable (4.13, 4.14), with a union of controlled measure (4.15). This "pairing of two terms" recurs throughout the chapter.
=== 
**其三，为什么误差要拆成"点值 + 极大函数"两项。** 只控制点值 $|f(b)-h_k(b)|$ 时，第七步中间那项 $\frac{1}{2t}\int_{b-t}^{b+t}|f-h_k|$ 无法估计；只控制极大函数时，第三项 $|h_k(b)-f(b)|$ 又无法提出。两项都控制，才能把 $2/k$ 干净地累加出来，而两个坏集各自可测（4.13、4.14），并集测度可控（4.15）。这个"两项配对"是整章反复出现的套路。
:::


## 4B-5 推论 4.21：$L^{1}$ 函数几乎处处等于其局部平均的极限 / 4.21: an $L^{1}$ function equals its local average a.e.

::: {.bi}
4.10 says that "the average of the difference from the pointwise value tends to zero". Moving the absolute value out of the integral gives a prettier statement: the function itself equals the limit of its local averages almost everywhere.
=== 
4.10 说的是"与点值之差的平均趋于零"。把绝对值从积分里挪出来，就得到更漂亮的说法：函数本身几乎处处等于其局部平均的极限。
:::

::: {.bi}
The next result says that a function in $L^{1}(\mathbb{R})$ is equal almost everywhere to the limit of its average over small intervals. These two-sided results generalize more naturally to higher dimensions (take the average over balls centered at $b$) than the one-sided results.
=== 
下一个结果说：$L^{1}(\mathbb{R})$ 中的函数几乎处处等于它在小间上的平均的极限。这类双侧结果比单侧结果更容易推广到高维（在以 $b$ 为心的球上取平均）。
:::



::: {.callout .theorem head="定理 4.21（$L^{1}(\mathbb{R})$ 函数几乎处处等于其局部平均 / $L^{1}(\mathbb{R})$ function equals its local average almost everywhere）"}
::: {.bi}
Suppose $f\in L^{1}(\mathbb{R})$. Then
$$f(b)=\lim_{t\downarrow 0}\frac{1}{2t}\int_{b-t}^{b+t}f$$
for almost every $b\in\mathbb{R}$.
=== 
设 $f\in L^{1}(\mathbb{R})$。则上面的等式对几乎每个 $b\in\mathbb{R}$ 成立，即 $f$ 几乎处处等于其局部平均的极限。
:::

:::



::: {.callout .proof head="证明（4.21）/ Proof"}
::: {.bi}
Suppose $t>0$. Then
$$\left|\left(\frac{1}{2t}\int_{b-t}^{b+t}f\right)-f(b)\right|=\left|\frac{1}{2t}\int_{b-t}^{b+t}\left(f-f(b)\right)\right|\le\frac{1}{2t}\int_{b-t}^{b+t}\left|f-f(b)\right| .$$
The desired result now follows from the first version of the Lebesgue Differentiation Theorem (4.10). $\blacksquare$
=== 
设 $t>0$。把平均与点值之差写成一个积分，就得到上式；右端由定理 4.10 在 $t\downarrow 0$ 时对几乎每个 $b$ 趋于 $0$，于是左端也如此，即局部平均趋于 $f(b)$。证毕。
:::

::: {.bi}
Three remarks.
=== 
三点评注。
:::

::: {.bi}
**First, the conclusion holds automatically at continuity points.** If $f$ is continuous at $b$, the estimate of 4B-1 gives the conclusion directly, with no theorem needed. What is truly striking about 4.21 is that the conclusion still holds for almost every $b$ even when $f$ is discontinuous everywhere (for instance $\mathbf{1}_{\mathbb{Q}}$, or the characteristic function of the bad Borel set constructed in 4.25).
=== 
**其一，连续点处自动成立。** 若 $f$ 在 $b$ 连续，则 4B-1 的估计直接给出结论，无需定理。4.21 真正惊人的地方是：即使 $f$ 处处不连续（例如 $\mathbf{1}_{\mathbb{Q}}$，或后面 4.25 造出的那个坏 Borel 集的示性函数），结论仍对几乎每个 $b$ 成立。
:::

::: {.bi}
**Second, why two-sided intervals.** Both 4.21 and 4.10 use symmetric intervals $(b-t,b+t)$. This is not an aesthetic choice: only the two-sided form transports to higher dimensions — replace the interval by the ball centered at $b$ and $\frac{1}{2t}$ by $\frac{1}{\lambda_{n}(B(b,t))}$, and both the theorem and its proof (Vitali-type covering plus maximal function) carry over verbatim; the one-sided form ($x\to b^{+}$) cannot do this. The thread reappears in [404 R^n 上的 Lebesgue 积分](404-R^n-上的-Lebesgue-积分.html) and [303 密度点与不定积分](303-密度点与不定积分.html).
=== 
**其二，为什么用双侧区间。** 4.21 与 4.10 都用对称区间 $(b-t,b+t)$。这不是审美选择：双侧形式才能推广到高维，把区间换成以 $b$ 为心的球、把 $\frac{1}{2t}$ 换成 $\frac{1}{\lambda_n(B(b,t))}$，定理与证明（Vitali 型覆盖 + 极大函数）逐字照搬；单侧形式（$x\to b^{+}$）做不到这一点。这条线索在 [404 R^n 上的 Lebesgue 积分](404-R^n-上的-Lebesgue-积分.html) 与 [303 密度点与不定积分](303-密度点与不定积分.html) 里都会再用。
:::

::: {.bi}
**Third, the division of labour with 4.10.** 4.10 controls the average of the absolute deviation, hence is insensitive to sign and needs the weakest integrability; 4.21 is its immediate consequence and is handier in form (for example, apply 4.21 directly to $\mathbf{1}_{E}$ when proving the density theorem). They are two faces of one theorem.
=== 
**其三，与 4.10 的分工。** 4.10 控制的是"绝对偏差的平均"，因此对符号不敏感、可积性要求最弱；4.21 是它的直接推论，形式更好用（例如证明密度定理时直接对 $\mathbf{1}_{E}$ 用 4.21）。两者是同一个定理的两张面孔。
:::

:::


## 4B-6 评注：常数、假设、以及"几乎处处"的边界 / Remarks: constants, hypotheses, and the boundary of "a.e."

::: {.bi}
**The constant $3$ is not optimal.** The $3$ in the maximal inequality comes from the geometric loss of the "three times the interval" step in the Vitali Covering Lemma. This is not a shortage of technique: one can show that the inequality fails once $3$ is replaced by any smaller positive constant (Exercise 4A.4), and the **smallest** admissible constant was a longstanding open problem until Antonios Melas proved in 2003 that it is $\frac{11+\sqrt{61}}{12}\approx 1.56752$ (*Annals of Mathematics* 157 (2003), 647–688). The proof of 4.10 uses only that some absolute constant exists, so the particular value of $3$ affects no conclusion.
=== 
**常数 $3$ 不是最优的。** 极大不等式里的 $3$ 来自 Vitali 覆盖引理中"三倍区间"的几何损失。这不是技巧不够：可以证明把 $3$ 换成一个更小的正常数后不等式不再成立（习题 4A.4），而**最小**的可替代常数长期是公开问题，直到 Antonios Melas 于 2003 年证明它是 $\frac{11+\sqrt{61}}{12}\approx 1.56752$（*Annals of Mathematics* 157 (2003), 647–688）。4.10 的证明只用到"存在某个绝对常数"，故 $3$ 的具体值不影响任何结论。
:::

::: {.bi}
**The hypothesis can be weakened.** In Theorem 4.19 (the second version) the hypothesis $\int_{-\infty}^{\infty}|f|<\infty$ can be weakened to "$\int_{-\infty}^{x}|f|<\infty$ for every $x\in\mathbb{R}$" (Exercise 4B.4); the accumulation function $g$ is then still defined and the conclusion is unchanged. So what the theorem really needs is local integrability rather than global integrability — in tune with the local estimate in 4B-1.
=== 
**假设可以减弱。** 定理 4.19（第二形式）里 $\int_{-\infty}^{\infty}|f|<\infty$ 的假设可减弱为"对每个 $x\in\mathbb{R}$ 有 $\int_{-\infty}^{x}|f|<\infty$"（习题 4B.4）；此时累积函数 $g$ 仍有定义，结论不变。这说明定理真正需要的是"局部可积"，而非"全局可积"——与 4B-1 里的局部估计相呼应。
:::

::: {.bi}
**The relation between pointwise values and the maximal function.** From 4.21 and the definition of the maximal function one immediately gets $|f(b)|\le f^{*}(b)$ for almost every $b$ (Exercise 4B.5): the limit of the local averages is $f(b)$, and every average is controlled by $f^{*}(b)$. This inequality puts pointwise values entirely under the jurisdiction of the maximal function and is the starting point of the interpolation theory that follows.
=== 
**点值与极大函数的关系。** 由 4.21 与极大函数的定义立即可得 $|f(b)|\le f^{*}(b)$ 对几乎每个 $b$ 成立（习题 4B.5）：局部平均的极限是 $f(b)$，而每个平均都被 $f^{*}(b)$ 控制。这条不等式把"点值"完全纳入了极大函数的管辖范围，是后面插值理论的起点。
:::

::: {.bi}
**What does "almost everywhere" cost?** Both 4.10 and 4.21 permit a null exceptional set, and that set can be "large": it can be dense (like $\mathbb{Q}$), uncountable (like the Cantor set), or even the most conspicuous part of the whole space. Mathematically a null set is negligible; in engineering, though, the null set may be exactly where all the visible information lives (see the graphics perspective below). This tension is worth remembering, because it forces one to ask, whenever reading an "a.e." conclusion: the exceptional set is null, but does it have structure? In 4B-7 the exceptional set is rewritten as the complement of the set of Lebesgue points precisely in order to retain that structural information — "null" alone is not enough.
=== 
**"几乎处处"的代价是什么。** 4.10 与 4.21 都允许一个零测的例外集，而这个集合可能很"大"：它可以稠密（如 $\mathbb{Q}$）、可以不可数（如 Cantor 集），甚至可以是全测度空间里最"显眼"的部分。数学上零测集可忽略；但在工程上，零测集恰恰可能是全部可见信息所在（见下面的图形学视角）。这个张力值得记住，它提醒我们读"a.e."结论时永远要追问一句：例外集虽然零测，但它有没有结构？4B-7 里把例外集写成 Lebesgue 点集的补，正是为了保留这种结构信息——只知道"零测"是不够用的。
:::


## 4B-7 Lebesgue 点：给"好点"起一个名字 / Lebesgue points: giving the good points a name

::: {.bi}
The points at which 4.10 holds deserve a name of their own, because every later "almost everywhere" conclusion refers to them again and again.
=== 
定理 4.10 成立的那些点值得单独命名，因为后面所有"几乎处处"结论都要反复提到它们。
:::



::: {.callout .definition head="定义（Lebesgue 点 / Lebesgue point）"}
::: {.bi}
Suppose $f\in L^{1}(\mathbb{R})$ and $b\in\mathbb{R}$. If
$$\lim_{t\downarrow 0}\frac{1}{2t}\int_{b-t}^{b+t}\left|f-f(b)\right|=0,$$
then $b$ is called a **Lebesgue point** of $f$. The conclusion of 4.10 can therefore be restated in one sentence: the set of Lebesgue points of a function in $L^{1}(\mathbb{R})$ is a set of full measure.
=== 
设 $f\in L^{1}(\mathbb{R})$、$b\in\mathbb{R}$。若上式成立，则称 $b$ 是 $f$ 的一个 **Lebesgue 点**。定理 4.10 的结论因此可以改写成一句话：$L^{1}(\mathbb{R})$ 中函数的 Lebesgue 点集是余零集（full measure set）。
:::

::: {.bi}
This restatement is not a word game. It turns "the theorem holds at a point" from a statement about a limit into a **set**, and sets can be manipulated: intersections (finitely many functions having good points simultaneously), complements of unions (the union of bad sets is still null), restrictions to subsets (a.e. still holds on a measurable subset). The proof of the density theorem in [303 密度点与不定积分](303-密度点与不定积分.html) works exactly this way: first apply 4.21 to $\mathbf{1}_{E}$ to get "the good set has full measure", then identify "density $1$" and "density $0$" as the two parts of the good set.
=== 
这个改写不是文字游戏。它把"定理在某点成立"从一句极限陈述变成一个**集合**，于是可以做集合运算：取交（有限多个函数同时有好点）、取并的补（坏点集的并仍零测）、限制到子集（在可测子集上仍 a.e. 成立）。[303 密度点与不定积分](303-密度点与不定积分.html) 里密度定理的证明正是这么做的：先对 $\mathbf{1}_{E}$ 用 4.21 得到"好点集余零"，再把"密度为 $1$"与"密度为 $0$"分别认成好点集的两部分。
:::

::: {.bi}
A question that is often skipped: is the set of Lebesgue points measurable? If it were not, the phrase "a set of full measure" would be meaningless. The answer is that it is Lebesgue measurable, for the following reason. For fixed $t>0$ let
$$\psi_t(b)=\frac{1}{2t}\int_{b-t}^{b+t}\left|f-f(b)\right|=\frac{1}{2t}\int_{\mathbb{R}}\mathbf{1}_{[-t,t]}(x-b)\left|f(x)-f(b)\right|dx .$$
The integrand $(x,b)\mapsto \mathbf{1}_{[-t,t]}(x-b)|f(x)-f(b)|$ is $\mathcal{L}\otimes\mathcal{L}$-measurable (it is a composition of the measurable maps $(x,b)\mapsto x-b$, $f(x)$, $f(b)$), so by Tonelli's Theorem $\psi_t$ is a measurable function of $b$.
=== 
一个常被跳过的问题是：Lebesgue 点集可测吗？如果不可测，"余零集"这句话就没有意义。答案是 Lebesgue 可测，理由如下。对固定 $t>0$ 令 $\psi_t$ 由上式定义：被积函数 $(x,b)\mapsto \mathbf{1}_{[-t,t]}(x-b)|f(x)-f(b)|$ 是 $\mathcal{L}\otimes\mathcal{L}$-可测的（它是 $(x,b)\mapsto x-b$、$f(x)$、$f(b)$ 这些可测函数的复合），故由 Tonelli 定理，$\psi_t$ 是 $b$ 的可测函数。
:::

::: {.bi}
Since $\psi_t\ge 0$, "$b$ is a Lebesgue point" is equivalent to $\limsup_{t\downarrow 0}\psi_t(b)=0$, and the $\limsup$ may be taken along rational $t\downarrow 0$ ($\psi_t$ need not be monotone in $t$, but a countable family determines the $\limsup$):
$$\limsup_{t\downarrow 0}\psi_t(b)=\inf_{n\ge 1}\ \sup\left\{\psi_t(b):\ 0<t<1/n,\ t\in\mathbb{Q}\right\}.$$
The right side is a countable infimum of suprema of measurable functions, so the set of Lebesgue points $\{b:\limsup_{t\downarrow0}\psi_t(b)=0\}$ is Lebesgue measurable. The point of the argument is **countable reduction**: the limiting operation itself is uncountable, but as long as a countable subfamily determines the $\limsup$, measurability survives. Whenever real analysis assigns a measure to "the set where a limit holds", this device is used.
=== 
既然 $\psi_t\ge 0$，"$b$ 是 Lebesgue 点"等价于 $\limsup_{t\downarrow 0}\psi_t(b)=0$，而 $\limsup$ 只需沿有理数 $t\downarrow 0$ 取（$\psi_t$ 对 $t$ 无单调性，但 $\limsup$ 可由可数族决定），即上式。右端是可测函数列的下确界与上确界，故 Lebesgue 点集 $\{b:\limsup_{t\downarrow0}\psi_t(b)=0\}$ 是 Lebesgue 可测集。这条论证的要点是"可数化"：极限运算本身不可数，但只要函数族里有一个可数子族决定 $\limsup$，可测性就保住了。实分析里凡是要给"极限成立的集合"赋测度，都用这一招。
:::

:::


## 4B-8 一个可以手算的算例：$f=\mathbf{1}_{[0,1]}$ / A hand-computable example

::: {.bi}
The conclusion of the theorem is "almost everywhere", so what most deserves hand verification is: what do the exceptional points look like, and how far off is the limit? Take $f=\mathbf{1}_{[0,1]}$ and set
$$D(b,t)=\frac{1}{2t}\int_{b-t}^{b+t}\left|\mathbf{1}_{[0,1]}-\mathbf{1}_{[0,1]}(b)\right|,\qquad t>0 .$$
=== 
定理的结论是"几乎处处"，所以最该亲手验证的是：例外点到底长什么样、极限值偏离多少。取 $f=\mathbf{1}_{[0,1]}$，记 $D(b,t)$ 如上式。
:::

::: {.bi}
Four cases.
=== 
分四种情形。
:::

::: {.bi}
**Case 1, $b\in(0,1)$.** Then $\mathbf{1}_{[0,1]}(b)=1$, the integrand is $\mathbf{1}_{[0,1]^{\mathrm{c}}}$, and for $t$ small enough $(b-t,b+t)\subseteq[0,1]$; hence $D(b,t)=0$ and the limit is $0$.
=== 
**其一，$b\in(0,1)$。** 此时 $\mathbf{1}_{[0,1]}(b)=1$，被积函数为 $\mathbf{1}_{[0,1]^{\mathrm{c}}}$，而 $t$ 充分小时 $(b-t,b+t)\subseteq[0,1]$，故 $D(b,t)=0$，极限为 $0$。
:::

::: {.bi}
**Case 2, $b\notin[0,1]$.** Then $\mathbf{1}_{[0,1]}(b)=0$, the integrand is $\mathbf{1}_{[0,1]}$, and for $t$ small enough $(b-t,b+t)\cap[0,1]=\varnothing$; hence $D(b,t)=0$ and the limit is $0$.
=== 
**其二，$b\notin[0,1]$。** 此时 $\mathbf{1}_{[0,1]}(b)=0$，被积函数为 $\mathbf{1}_{[0,1]}$，$t$ 充分小时 $(b-t,b+t)\cap[0,1]=\varnothing$，故 $D(b,t)=0$，极限为 $0$。
:::

::: {.bi}
**Case 3, $b=0$.** Then $f(0)=1$, the integrand is $\mathbf{1}_{[0,1]^{\mathrm{c}}}$, and $(-t,t)\cap[0,1]^{\mathrm{c}}=(-t,0)$; hence
$$D(0,t)=\frac{1}{2t}\left|(-t,0)\right|=\frac{t}{2t}=\frac{1}{2}\ \longrightarrow\ \frac{1}{2}\ne 0 .$$
=== 
**其三，$b=0$。** 此时 $f(0)=1$，被积函数为 $\mathbf{1}_{[0,1]^{\mathrm{c}}}$，而 $(-t,t)\cap[0,1]^{\mathrm{c}}=(-t,0)$，故 $D(0,t)$ 如上式，极限为 $\frac12$，不为 $0$。
:::

::: {.bi}
**Case 4, $b=1$.** Symmetrically $D(1,t)=\frac{1}{2t}|(1,1+t)|=\frac12$, and the limit is again $\frac12$.
=== 
**其四，$b=1$。** 对称地 $D(1,t)=\frac{1}{2t}|(1,1+t)|=\frac12$，极限也是 $\frac12$。
:::

::: {.bi}
Thus the exceptional set is $A=\{0,1\}$, with $|A|=0$, consistent with 4.10. One can also compute the local average appearing in 4.21:
$$\frac{1}{2t}\int_{b-t}^{b+t}\mathbf{1}_{[0,1]}=\frac{\left|(b-t,b+t)\cap[0,1]\right|}{2t},$$
whose limit is $1$ for $b\in(0,1)$, $0$ for $b\notin[0,1]$, and $\frac12$ at $b=0$ and $b=1$ — precisely the density function given in Example 4.23 below. The value of this example is that it exhibits both "a.e. convergence" and "at a jump the average takes the compromise of the two sides", the latter being exactly the behaviour of a filter at an edge (see the graphics perspective).
=== 
于是例外集 $A=\{0,1\}$，$|A|=0$，与 4.10 一致。同时可以算出 4.21 里的局部平均，即上式，它在 $b\in(0,1)$ 处极限为 $1$、在 $b\notin[0,1]$ 处为 $0$、在 $b=0$ 与 $b=1$ 处为 $\frac12$——正是后文例 4.23 给出的密度函数。这个算例的价值在于：它把"a.e. 收敛"与"跳变点处的平均取两侧值的折中"这两件事同时摆出来，后者正是滤波在边缘处的行为（见图形学视角）。
:::


## 4B-9 证明结构总表 / The proof at a glance

::: {.bi}
Compressing the nine steps of 4B-4 into one table makes it easy to look up what each step uses.
=== 
把 4B-4 的九步压缩成一张表，便于回查每一步用了什么。
:::


| 步骤 / Step | 内容 / Content | 用到的工具 / Tool | 产出 / Output |
|---|---|---|---|
| 一 / 1 | 取连续 $h_k$ / pick continuous $h_k$ | 定理 3.48 | 式 4.11：$\|f-h_k\|_1<\delta/(k2^k)$ |
| 二 / 2 | 定义好点集 $B_k$ / define the good set $B_k$ | —— | 点值与极大函数两个条件 |
| 三 / 3 | 分解坏集 / decompose the bad set | 集合运算 | 式 4.12 |
| 四 / 4 | 点值坏集小 / pointwise bad set is small | Markov（4.1），$c=1/k$ | 式 4.13：$<\delta/2^k$ |
| 四 / 4 | 平均坏集小 / average bad set is small | 极大不等式（4.8），$c=1/k$ | 式 4.14：$<3\delta/2^k$ |
| 五 / 5 | 合并 / combine | 次可加性 | $|\mathbb{R}\setminus B_k|<\delta/2^{k-2}$ |
| 六 / 6 | 取交 $B=\bigcap_k B_k$ / intersect | 可数次可加性 | 式 4.15：$|\mathbb{R}\setminus B|<4\delta$ |
| 七 / 7 | 三项分解 / split into three terms | 三角不等式 + $b\in B_k$ | 逐点 $<\frac{2}{k}+\frac{1}{2t}\int|h_k-h_k(b)|$ |
| 八 / 8 | 收掉连续项 / remove the continuity term | $h_k$ 在 $b$ 连续 + 3.25 | 逐点 $<\frac{3}{k}$，再 $k\to\infty$ |
| 九 / 9 | 令 $\delta\downarrow0$ / let $\delta\downarrow0$ | $A$ 与 $\delta$ 无关 | $|A|=0$ |

::: {.bi}
One conceptual question to close: **why not bypass the maximal function and prove 4.10 directly from the Vitali Covering Lemma?** Because the two prove propositions of different shape. The Vitali Covering Lemma gives "the measure of a union of intervals is at most three times the measure of some disjoint subfamily", which handles **one fixed family of intervals**; 4.10 has to discuss, for **every point** $b$, a family of intervals depending on $t$, and needs the limit to hold pointwise. The maximal function converts "a pointwise limit along a family of intervals" into "the level set of a measurable function exceeding a threshold", thereby reducing a pointwise problem to a measure problem — Vitali is only the last ingredient of that reduction (it proves 4.8). In other words: Vitali handles families of intervals, the maximal function handles points, and 4.10 needs the latter.
=== 
最后补一个概念性的问题：**为什么不能绕过极大函数，直接用 Vitali 覆盖引理证明 4.10？** 因为两者证的是不同形状的命题。Vitali 覆盖引理给的是"一族区间之并的测度 $\le 3$ 倍某个不交子族的测度"，它天然处理**一个固定的区间族**；而 4.10 要对**每个点** $b$ 讨论一族随 $t$ 变化的区间，并且要求极限逐点成立。极大函数正是把"逐点的、沿一族区间取的极限"转成"一个可测函数超过阈值的水平集"，从而把逐点问题化归为测度问题——Vitali 只是这个化归里的最后一块拼图（4.8 的证明用）。换句话说：Vitali 管"区间族"，极大函数管"点"，4.10 需要的是后者。
:::


## 4B-10 一个诱人但走不通的朴素想法 / A tempting but hopeless naive idea

::: {.bi}
Seeing 4.10, the first reaction of most people is: since simple functions are dense in $L^{1}$, verify the statement for $f=\mathbf{1}_{E}$ and assemble the general case by linearity. This idea fails, and the reason is instructive.
=== 
看到 4.10，多数人的第一反应是：既然简单函数在 $L^{1}$ 里稠密，先对 $f=\mathbf{1}_{E}$ 验证，再用线性性拼出一般 $f$。这个想法走不通，而且走不通的原因很有教益。
:::

::: {.bi}
For $f=\mathbf{1}_{E}$ and $b\in\mathbb{R}$, the formula to be proved in 4.10 reads
$$\frac{1}{2t}\int_{b-t}^{b+t}\left|\mathbf{1}_{E}-\mathbf{1}_{E}(b)\right|
=\begin{cases}
\dfrac{\left|(b-t,b+t)\setminus E\right|}{2t}, & b\in E,\\[2mm]
\dfrac{\left|(b-t,b+t)\cap E\right|}{2t}, & b\notin E,
\end{cases}$$
and the vanishing of these two quantities is equivalent to "the density of $E$ at $b$ is $1$ (when $b\in E$) or $0$ (when $b\notin E$)". In other words, **the characteristic-function case is exactly the Lebesgue Density Theorem (4.24) itself**, not a simplification of it. Trying to "prove the simple case first" amounts to restating the goal and proving it again — a circle.
=== 
对 $f=\mathbf{1}_{E}$ 与 $b\in\mathbb{R}$，4.10 要证的式子即上式，而这两个量趋于 $0$ 等价于"$E$ 在 $b$ 处的密度为 $1$（当 $b\in E$）或为 $0$（当 $b\notin E$）"。也就是说，**示性函数情形恰好就是 Lebesgue 密度定理（4.24）本身**，而不是它的简化版。试图"先证简单函数"等于把待证命题换个说法又证一遍，循环了。
:::

::: {.bi}
This also explains why the approximation in 3.48 must use **continuous** functions: the good behavior of continuous functions comes from the supremum estimate of 4B-1 and is genuinely free, whereas the good behavior of simple functions is exactly what we want to prove. All the force of the proof comes from the mismatched pairing of "continuous $\Rightarrow$ good behavior" with "$L^{1}$ approximation $\Rightarrow$ controlled error".
=== 
这也解释了为什么 3.48 的逼近必须用**连续**函数：连续函数的好行为来自 4B-1 那个上确界估计，是真正"免费"的；而简单函数的好行为恰恰是我们想证明的东西。证明的所有力量都来自"连续 $\Rightarrow$ 好行为"与"$L^{1}$ 逼近 $\Rightarrow$ 误差可控"这两件事的错位配合。
:::

::: {.bi}
Incidentally, linearity is not enough either: the quantity $(1/2t)\int_{b-t}^{b+t}|f-f(b)|$ in 4.10 is nonlinear in $f$ (both $f(b)$ and the integral sit inside the absolute value), so even if the statement holds for $f$ and for $g$ separately, one cannot add the two to get the case of $f+g$. What is additive is the "error term": the proof splits $f$ into $(f-h_{k})+h_{k}$; only the error $f-h_{k}$ enters the linear $L^{1}$ estimate, while $h_{k}$ is handled separately by continuity.
=== 
顺带说明线性性为什么也不够用：4.10 里 $(1/2t)\int_{b-t}^{b+t}|f-f(b)|$ 对 $f$ 非线性（$f(b)$ 与积分都在绝对值里），即便对 $f,g$ 分别成立，也不能直接相加得到 $f+g$ 的情形。真正可加的是"误差项"：证明里把 $f$ 拆成 $(f-h_k)+h_k$，只有误差 $f-h_k$ 进入线性的 $L^{1}$ 估计，$h_k$ 则单独用连续性处理。
:::


## 4B-11 两道直接相关的习题（给出完整证明）/ Two closely related exercises, proved in full


::: {.callout .example head="习题 4B.1（把点值换成区间平均 / replacing the pointwise value by an interval average）"}
::: {.bi}
Suppose $f\in L^{1}(\mathbb{R})$. Prove that
$$\lim_{t\downarrow 0}\frac{1}{2t}\int_{b-t}^{b+t}\left|f-f_{[b-t,\,b+t]}\right|=0$$
for almost every $b\in\mathbb{R}$, where $f_{I}=\frac{1}{|I|}\int_{I}f$ denotes the average of $f$ on the interval $I$.
=== 
设 $f\in L^{1}(\mathbb{R})$。证明上面的极限式对几乎每个 $b\in\mathbb{R}$ 成立，其中 $f_{I}=\frac{1}{|I|}\int_{I}f$ 表示 $f$ 在区间 $I$ 上的平均。
:::



::: {.callout .proof head="证明 / Proof"}
::: {.bi}
Fix $b$ and $t>0$, put $I=(b-t,b+t)$, so that $|I|=2t$ and $f_{I}=\frac{1}{2t}\int_{I}f$. By the triangle inequality,
$$\left|f(x)-f_{I}\right|\le\left|f(x)-f(b)\right|+\left|f(b)-f_{I}\right|,$$
and integrating over $x\in I$ and dividing by $2t$ gives
$$\frac{1}{2t}\int_{I}\left|f-f_{I}\right|\le\frac{1}{2t}\int_{I}\left|f-f(b)\right|+\left|f(b)-\frac{1}{2t}\int_{I}f\right| .$$
The second term on the right satisfies $\left|f(b)-\frac{1}{2t}\int_{I}f\right|\le\frac{1}{2t}\int_{I}|f-f(b)|$, hence
$$\frac{1}{2t}\int_{I}\left|f-f_{I}\right|\le\frac{2}{2t}\int_{I}\left|f-f(b)\right| .$$
By Theorem 4.10 the right side tends to $0$ as $t\downarrow0$ for almost every $b$, and so does the left side. $\blacksquare$
=== 
固定 $b$ 与 $t>0$，记 $I=(b-t,b+t)$，则 $|I|=2t$ 且 $f_{I}=\frac{1}{2t}\int_{I}f$。由三角不等式得上式；对 $x\in I$ 积分、除以 $2t$ 得第二式。右端第二项 $\left|f(b)-\frac{1}{2t}\int_{I}f\right|\le\frac{1}{2t}\int_{I}|f-f(b)|$，于是第三式成立。由定理 4.10，右端对几乎每个 $b$ 当 $t\downarrow0$ 时趋于 $0$，故左端亦然。证毕。
:::

::: {.bi}
What this exercise means: the "pointwise value" $f(b)$ in 4.10 may be replaced by the "interval average" $f_{I}$. This is more natural physically — the deviation between a filter output and its own average also tends to zero, so the local average is **idempotent** (averaging an average does not change the limit). Numerically, this explains why a multi-level downsampling (a mipmap pyramid) does not accumulate drift: each level averages the previous one.
=== 
这条习题的意义：4.10 里的"点值" $f(b)$ 可以换成"区间平均" $f_I$。物理上更自然——滤波输出与自身平均之间的偏差也趋于零，说明局部平均是**幂等**的（对平均再取平均不改变极限）。数值实现上这解释了为什么多级降采样（mipmap 金字塔）逐级平均不会累积漂移。
:::

:::

:::



::: {.callout .example head="习题 4B.5（点值被极大函数控制 / pointwise values are dominated by the maximal function）"}
::: {.bi}
Suppose $f:\mathbb{R}\to\mathbb{R}$ is a Lebesgue measurable function. Prove that $|f(b)|\le f^{*}(b)$ for almost every $b\in\mathbb{R}$.
=== 
设 $f:\mathbb{R}\to\mathbb{R}$ Lebesgue 可测。证明 $|f(b)|\le f^{*}(b)$ 对几乎每个 $b\in\mathbb{R}$ 成立。
:::



::: {.callout .proof head="证明 / Proof"}
::: {.bi}
First suppose $f\in L^{1}(\mathbb{R})$. By 4.21, for almost every $b$,
$$\left|f(b)\right|=\lim_{t\downarrow0}\left|\frac{1}{2t}\int_{b-t}^{b+t}f\right|\le\liminf_{t\downarrow0}\frac{1}{2t}\int_{b-t}^{b+t}\left|f\right|\le\sup_{t>0}\frac{1}{2t}\int_{b-t}^{b+t}\left|f\right|=f^{*}(b).$$
In the general case ($f$ merely measurable, not necessarily integrable): for each $k\in\mathbb{Z}^{+}$ put $f_{k}=f\,\mathbf{1}_{(-k,k)}\in L^{1}(\mathbb{R})$. From $|f_{k}|\le|f|$ we get $f_{k}^{*}(b)\le f^{*}(b)$ for all $b$, and $f_{k}(b)=f(b)$ for $|b|<k$. Applying the previous paragraph to $f_{k}$ yields $|f(b)|=|f_{k}(b)|\le f_{k}^{*}(b)\le f^{*}(b)$ for almost every $|b|<k$. Varying $k$, a countable union of null sets is null, so $|f(b)|\le f^{*}(b)$ for almost every $b\in\mathbb{R}$. $\blacksquare$
=== 
先设 $f\in L^{1}(\mathbb{R})$。由 4.21，对几乎每个 $b$，上式成立（用极限与 $\liminf$ 的关系、再把 $\liminf$ 换成上确界）。一般情形（$f$ 只可测，未必可积）：对每个 $k\in\mathbb{Z}^{+}$ 令 $f_k=f\,\mathbf{1}_{(-k,k)}\in L^{1}(\mathbb{R})$。由 $|f_k|\le|f|$ 得 $f_k^{*}(b)\le f^{*}(b)$ 对一切 $b$ 成立；而对 $|b|<k$ 有 $f_k(b)=f(b)$。把上一段用于 $f_k$，得 $|f(b)|=|f_k(b)|\le f_k^{*}(b)\le f^{*}(b)$ 对几乎每个 $|b|<k$ 成立。把 $k$ 遍取，可数个零测集之并仍为零测集，故 $|f(b)|\le f^{*}(b)$ 对几乎每个 $b\in\mathbb{R}$ 成立。证毕。
:::

::: {.bi}
This inequality puts pointwise values entirely under the jurisdiction of the maximal function: $f^{*}$ is an a.e. upper bound for $|f|$, and the most economical one (given by the supremum of the averages over all scales). It is the fundamental reason why the maximal function can replace pointwise estimates in harmonic analysis, and it is the starting point of the weak-type estimates in [301 极大函数与 Vitali 覆盖](301-极大函数与-Vitali-覆盖.html).
=== 
这条不等式把"点值"完全纳入极大函数的管辖：$f^{*}$ 是 $|f|$ 的一个 a.e. 上界，且是"最省的"那种（由所有尺度平均的上确界给出）。它是极大函数在调和分析里能替代点值估计的根本原因，也是 [301 极大函数与 Vitali 覆盖](301-极大函数与-Vitali-覆盖.html) 中弱型估计的出发点。
:::

:::

:::


## 图形学视角 / Why it matters for graphics


::: {.callout .tip head="局部平均收敛 = 滤波核的尺度极限 / Converging local averages = the scale limit of a filter kernel"}
::: {.bi}
Read $f$ as a one-dimensional signal (one scanline of an image) and $\frac{1}{2t}\int_{b-t}^{b+t}f$ as the output of a **box filter** at scale $t$. As a convolution:
$$(K_t * f)(b)=\int_{\mathbb{R}}K_t(b-x)f(x)\,dx,\qquad K_t=\frac{1}{2t}\mathbf{1}_{[-t,t]} .$$
Theorem 4.21 says exactly this: as $t\downarrow 0$, the box kernels $\{K_t\}$ form an **approximate identity**, restoring the signal in the $L^{1}$ sense, and the only points where restoration fails form a null set. This is the rigorous version of "a mipmap or a preintegrated environment map returns the original texture at its finest level".
=== 
把 $f$ 看成一条一维信号（图像的某一行亮度），把 $\frac{1}{2t}\int_{b-t}^{b+t}f$ 看成**盒式滤波**（box filter）在尺度 $t$ 下的输出。写成卷积即上式。定理 4.21 说的正是：当 $t\downarrow 0$ 时，盒核族 $\{K_t\}$ 构成**近似恒等核**（approximate identity），在 $L^{1}$ 意义下把信号还原，且还原失败的只是零测集。这与渲染里"mipmap / 预积分环境贴图在最高分辨率下回到原始贴图"是同一件事的严格版本。
:::

::: {.bi}
Three correspondences are worth writing down:
=== 
三点对应关系值得写下来：
:::

::: {.bi}
**1. The normalization $\frac{1}{2t}$ is exactly what makes the DC gain equal to $1$.** The box kernel always integrates to $1$, so a constant signal passes through unchanged. Every "luminance-conserving" filter (energy-preserving bloom, mean-preserving downsampling) must be normalized this way; forget to divide by the measure of the kernel and the overall brightness drifts with the scale. In the language of measure theory this is $\int K_t\,d\lambda=1$ with $K_t\ge 0$.
=== 
1. **归一化因子 $\frac{1}{2t}$ 就是 DC 增益为 $1$ 的保证。** 盒核的积分恒为 $1$，所以常数信号被滤波后不变。任何"亮度守恒"的滤波（能量守恒的 bloom、保均值的降采样）都必须这样归一化；忘了除以核的测度，滤波后的整体亮度就会随尺度漂移。测度论的语言里，这就是 $\int K_t\,d\lambda=1$ 而 $K_t\ge 0$。
:::

::: {.bi}
**2. "Almost everywhere" corresponds to "all pixels are correct except on a null set".** For a continuous signal the filter restores the signal pointwise as $t\to 0$; for a signal with jumps (edges) it fails only at the jump points — and the set of jump points is null. This explains why **point sampling** is exact in the interior of a region and errs only near boundaries, and why aliasing shows up on silhouettes.
=== 
2. **"几乎处处"对应"除零测集外像素都正确"。** 对连续信号，滤波在 $t\to 0$ 时逐点还原；对含跳变（边缘）的信号，还原只在跳变点失败——而跳变点的集合是零测的。这解释了为什么**点采样**在区域内部精确、只在边界附近出错，也正是锯齿（aliasing）只出现在轮廓上的原因。
:::

::: {.bi}
**3. The maximal inequality is an "energy bound after filtering".** $\left|\{h^{*}>c\}\right|\le\frac{3}{c}\|h\|_1$ is a weak-type $(1,1)$ estimate: the area where the filtered output exceeds $c$ is controlled by the total energy of the input divided by $c$. Take $h$ to be the bright-pass residual of an HDR image and it becomes an a priori bound on the bright area after thresholding (the bright-pass of bloom); take $c$ smaller and the bound grows, matching experience.
=== 
3. **极大不等式是"滤波后的能量上界"。** $\left|\{h^{*}>c\}\right|\le\frac{3}{c}\|h\|_1$ 是一条弱型 $(1,1)$ 估计：滤波输出超过阈值 $c$ 的区域面积，被输入的总能量除以 $c$ 控制。把 $h$ 取成高动态范围图像的亮部残差，它就是"阈值提取（bloom 的 bright-pass）后亮区面积"的先验上界；把 $c$ 取小，上界变大，与经验一致。
:::

::: {.bi}
**4. The exceptional set is null, yet it may be exactly the silhouette of the whole screen.** Mathematically $|A|=0$ means negligible; in rendering the outline, though "of zero area", carries most of the human visual verdict (Mach bands, edge contrast). This is not a gap in the theorem but the semantic boundary of the word "null": it guarantees the integral is unchanged, not that the appearance is unchanged. The engineering consequence: any approximation justified by "correct in the measure sense" (preintegration, low-order spherical harmonics, trilinear mipmapping) fails at silhouettes, and must be supplemented with edge detection, supersampling or geometric antialiasing.
=== 
4. **例外集是零测的，但可能正好是全屏的轮廓。** 数学上 $|A|=0$ 意味着可以忽略；渲染上轮廓线虽然"面积为零"，却占据了人类视觉的大部分判据（马赫带、边缘对比）。这不是定理的漏洞，而是"零测"这个词的语义边界：它保证积分不变，不保证观感不变。工程后果是：任何基于"测度意义正确"的近似（预积分、低阶球谐、mipmap 三线性插值）都会在轮廓处失效，必须额外做边缘检测、超采样或几何抗锯齿。
:::

::: {.bi}
One more correspondence is often overlooked: the proof of 4.10 uses "an estimate holding simultaneously for **all** scales $t$" in order to avoid discussing scales one by one, which in engineering is exactly the **preintegration** (prefiltered / preintegrated) idea — instead of recomputing a multi-scale filter at every sample point at render time, the worst case is packed once into a table (here $h^{*}$). The price is the same: a preintegrated table can only be correct "off a small measure set", which in practice shows up as error of the preintegrated approximation at extreme angles or extreme roughness.
=== 
还有一条常被忽略的对应：4.10 的证明用"对**所有**尺度 $t$ 同时成立的估计"来避免逐尺度讨论，这在工程上等价于**预积分**（prefiltered / preintegrated）思路——不是在渲染时对每个采样点现算多尺度滤波，而是一次性把"最坏情况"打包进一张表（这里就是 $h^{*}$）。代价同样存在：预积分表只能保证"除小测度集外"正确，工程上就表现为预积分近似在极端角度/极端粗糙度下的偏差。
:::

::: {.bi}
And a reminder about discretizing the scale: 4.10 is a **continuous limit** $t\downarrow0$, whereas a mipmap has only $\log_{2}$ discrete levels joined by trilinear interpolation. The discretization error is not the theorem's business, but the theorem gives a useful criterion — as long as the kernel is correctly normalized (point 1) and the signal is approximately constant inside a level (i.e. far from edges, point 2), the discrete levels achieve the continuous limit; the error concentrates at edges, which is exactly where the exceptional set lives. So "mipmaps blur at silhouettes" is not an implementation bug but the inevitable exposure of the null exceptional set at finite resolution.
=== 
顺带一个尺度离散化的提醒：定理 4.10 是 $t\downarrow0$ 的**连续极限**，而 mipmap 只有 $\log_2$ 个离散层级，层间靠三线性插值。离散化误差与定理无关，但定理给出了一个重要判据——只要核归一化正确（第 1 点）且信号在层内近似常数（即远离边缘，第 2 点），离散层级就能达到连续极限的效果；误差集中在边缘，恰好是例外集所在。所以"mipmap 在轮廓处模糊"不是实现 bug，而是把"零测例外集"暴露在有限分辨率下的必然结果。
:::

:::


## 自测 / Self-check


::: {.callout .question head="自测 1 / Self-check 1"}
::: {.bi}
If $\frac{1}{2t}\int_{b-t}^{b+t}$ in Theorem 4.10 is replaced by $\frac{1}{t}\int_{b}^{b+t}$ (a one-sided average), does the conclusion still hold? Why cannot the proof be copied verbatim?
=== 
定理 4.10 中若把 $\frac{1}{2t}\int_{b-t}^{b+t}$ 换成 $\frac{1}{t}\int_{b}^{b+t}$（单侧平均），结论还对吗？为什么证明不能照搬？
> [!success]- 答案 / Answer
:::

::: {.bi}
The conclusion still holds (this is the one-sided version of the differentiation theorem, which follows from 4.10: the one-sided average of $|f-f(b)|$ is a constant multiple of the two-sided one). But **the proof cannot be copied**: the Vitali Covering Lemma holds only for a family of intervals, and "tripling" a one-sided interval $(b,b+t_b)$ no longer covers the original union; the maximal inequality would have to be replaced by one for a one-sided maximal function, and the constant changes. 4.10 uses symmetric intervals so that the tripling argument and the higher-dimensional ball covering both work.
=== 
结论仍然成立（这是"单侧"版本的微分定理，可由 4.10 推出：$\frac{1}{t}\int_{b}^{b+t}|f-f(b)|\le\frac{2}{2t}\int_{b-t}^{b+t}|f-f(b)|\cdot\frac{2t}{t}\cdot\frac12$，整理后是同一个量的常数倍）。但**证明不能照搬**：Vitali 覆盖引理只对区间族成立，而单侧区间 $(b,b+t_b)$ 的"三倍放大"不再覆盖原并集，极大不等式要换成单侧极大函数，常数也变。4.10 用对称区间，是为了让"三倍区间"论证与高维球覆盖都能工作。
:::

::: {.bi}
More precisely: the one-sided conclusion follows directly from the two-sided one (at the cost of a factor $2$), so the proof need not be redone; the converse fails, which is why the density theorem in [303 密度点与不定积分](303-密度点与不定积分.html) must use two-sided intervals.
=== 
更准确地说：单侧结论可由双侧结论直接推出（用一个 $2$ 倍的常数），所以不必重做证明；而反过来不行，这就是 [303 密度点与不定积分](303-密度点与不定积分.html) 里密度定理必须用双侧区间的原因。
:::

:::



::: {.callout .question head="自测 2 / Self-check 2"}
::: {.bi}
In the proof of 4.10, why take $\|f-h_k\|_1<\delta/(k2^{k})$ rather than $\delta/2^{k}$?
=== 
证明 4.10 时为什么取 $\|f-h_k\|_1<\delta/(k2^{k})$ 而不是 $\delta/2^{k}$？
> [!success]- 答案 / Answer
:::

::: {.bi}
Because 4.13 and 4.14 both apply threshold $c=1/k$ to $f-h_{k}$, producing $k\|f-h_{k}\|_{1}$ and $3k\|f-h_{k}\|_{1}$ — an extra factor $k$. With only $\|f-h_{k}\|_{1}<\delta/2^{k}$ one gets $k\delta/2^{k}$, which stops being "small" for $k>1$; the series $\sum_{k}k\delta/2^{k}$ still converges (to $2\delta$), but the proof wants $\sum_{k}|\mathbb{R}\setminus B_{k}|<\infty$ and under control. Taking $\delta/(k2^{k})$ cancels the $k$ and yields the clean $\delta/2^{k}$ and $3\delta/2^{k}$, hence finally $\sum_{k}\delta/2^{k-2}=4\delta$. In essence this trades an extra $1/k$ for a uniform estimate valid at every $k$.
=== 
因为 4.13、4.14 两处都要对 $f-h_k$ 用阈值 $c=1/k$，估计出来分别是 $k\|f-h_k\|_1$ 与 $3k\|f-h_k\|_1$，前面多一个因子 $k$。若只要求 $\|f-h_k\|_1<\delta/2^{k}$，则 $k\|f-h_k\|_1<k\delta/2^{k}$，对 $k>1$ 就不再是"小"的，级数 $\sum_k k\delta/2^k$ 虽然收敛（等于 $2\delta$），但证明里想要的是 $\sum_k |\mathbb{R}\setminus B_k|<\infty$ 且可控。取 $\delta/(k2^{k})$ 恰好把 $k$ 消掉，得到干净的 $\delta/2^{k}$ 与 $3\delta/2^{k}$，末了 $\sum_k \delta/2^{k-2}=4\delta$。本质上这是"用 $1/k$ 的额外代价换取对每个 $k$ 都成立的统一估计"。
:::

:::



::: {.callout .question head="自测 3 / Self-check 3"}
::: {.bi}
Why must the proof use the maximal function $h^{*}$ and not merely the pointwise values $|h(b)|$?
=== 
为什么证明必须用极大函数 $h^{*}$，而不能只用点值 $|h(b)|$？
> [!success]- 答案 / Answer
:::

::: {.bi}
Because the theorem discusses the averages $\frac{1}{2t}\int_{b-t}^{b+t}|f-f(b)|$ for **all** $t>0$, and small pointwise values imply nothing about the average over any fixed $t$ ($h$ can be large inside the interval and small only at $b$). The maximal function $h^{*}(b)$ is "the supremum of the averages over all $t$", so one control covers all scales. The price: the maximal inequality only gives that $\{h^{*}>c\}$ has small measure, so one can only work "almost everywhere". This exchange — a uniform supremum for universality, a null exception for feasibility — is the most representative step in all of real analysis.
=== 
因为定理要对**所有** $t>0$ 讨论平均 $\frac{1}{2t}\int_{b-t}^{b+t}|f-f(b)|$，而点值小完全不能推出任何固定 $t$ 上的平均小（$h$ 可以在区间内部很大、只在 $b$ 处小）。极大函数 $h^{*}(b)$ 是"对一切 $t$ 的平均的上确界"，一次控制就覆盖全部尺度。代价是：极大不等式只保证 $\{h^{*}>c\}$ 测度小，所以只能在"几乎处处"意义下工作。这一"用统一上确界换普遍性、用零测例外换可行性"的交换，是整个实分析里最有代表性的一步。
:::

:::



::: {.callout .question head="自测 4 / Self-check 4"}
::: {.bi}
In step nine of the proof of 4.10 one says "because $\delta$ is arbitrary, $|A|=0$". Does $A$ depend on $\delta$?
=== 
证明 4.10 时，第九步说"因 $\delta$ 任意，故 $|A|=0$"。这里的 $A$ 依赖 $\delta$ 吗？
> [!success]- 答案 / Answer
:::

::: {.bi}
No. $A$ is determined by $f$ alone: $A=\{a:\lim_{t\downarrow0}\frac{1}{2t}\int_{a-t}^{a+t}|f-f(a)|\ \text{does not exist or is nonzero}\}$, independent of $\delta$. What depends on $\delta$ is the constructed $B$ (together with $h_{k}$ and $B_{k}$). Hence for each $\delta>0$, $|A|\le|\mathbb{R}\setminus B|<4\delta$; if $|A|>0$, take $\delta=|A|/8$ and get $|A|<|A|/2$, a contradiction. Spelling out "$A$ fixed, $\delta$ variable" is what closes the logic.
=== 
不依赖。$A$ 由 $f$ 唯一确定：$A=\{a:\lim_{t\downarrow0}\frac{1}{2t}\int_{a-t}^{a+t}|f-f(a)|\ \text{不存在或非零}\}$，与 $\delta$ 无关。依赖 $\delta$ 的是构造出来的 $B$（以及 $h_k$、$B_k$）。所以对每个 $\delta>0$ 都有 $|A|\le|\mathbb{R}\setminus B|<4\delta$；若 $|A|>0$，取 $\delta=|A|/8$ 得 $|A|<|A|/2$，矛盾。写证明时把"$A$ 固定、$\delta$ 可变"讲清楚，逻辑才闭合。
:::

:::



::: {.callout .question head="自测 5 / Self-check 5"}
::: {.bi}
Use 4.21 to prove: if $f\in L^{1}(\mathbb{R})$ and $\int_{b-t}^{b+t}f=0$ for all $b,t$, then $f=0$ a.e.
=== 
用 4.21 证明：若 $f\in L^{1}(\mathbb{R})$ 且 $\int_{b-t}^{b+t}f=0$ 对一切 $b,t$ 成立，则 $f=0$ a.e.。
> [!success]- 答案 / Answer
:::

::: {.bi}
By hypothesis, for every $b$ and every $t>0$ the average $\frac{1}{2t}\int_{b-t}^{b+t}f$ equals $0$. Letting $t\downarrow0$, the left side, being a constant function of $t$, has limit $0$; while by 4.21 that same limit equals $f(b)$ for almost every $b$. Hence $f(b)=0$ for almost every $b$, i.e. $f=0$ a.e.
=== 
由假设，对每个 $b$ 与每个 $t>0$ 都有 $\frac{1}{2t}\int_{b-t}^{b+t}f=0$。取 $t\downarrow0$，左端作为常值函数极限为 $0$；而由 4.21，该极限几乎处处等于 $f(b)$。故 $f(b)=0$ 对几乎每个 $b$ 成立，即 $f=0$ a.e.。
:::

::: {.bi}
This is the content of Exercise 4B.6 (where the hypothesis is written as $\int_{-\infty}^{s}h=0$ for all $s$). The point: the limit of local averages translates an "integral condition" into a "pointwise condition", and only the a.e. version of the theorem can do that.
=== 
这正是习题 4B.6 的内容（那里条件写成 $\int_{-\infty}^{s}h=0$ 对一切 $s$）。要点是：局部平均的极限把"积分条件"翻译成"点值条件"，而这一步只有 a.e. 版本的定理才能做。
:::

:::


## 关联 / See also

- [301 极大函数与 Vitali 覆盖](301-极大函数与-Vitali-覆盖.html) —— 本篇的两个输入（Markov 不等式 4.1、极大不等式 4.8）连同证明都在那里；不懂 Vitali 覆盖就不知道常数 $3$ 从哪来。
- [303 密度点与不定积分](303-密度点与不定积分.html) —— §4B 的后半：导数定义（4.16）、微积分基本定理（4.17）、第二形式（4.19）、密度定理（4.24）与坏 Borel 集（4.25），全部由本篇的 4.10 驱动。
- [203 控制收敛定理](203-控制收敛定理.html) —— 4.10 的证明不需要换序，但"$L^1$ 收敛 ⇒ 子列 a.e. 收敛"这条常用配套结论来自那里；也是理解 4B-3 中"逼近如何传递"的另一条路线。
- [404 R^n 上的 Lebesgue 积分](404-R^n-上的-Lebesgue-积分.html) —— 4.21 的双侧形式在 $\mathbb{R}^n$ 中以球平均重现，配合 $\lambda_n$ 与 Fubini 使用；本篇的"为什么必须双侧"在那里兑现。
- [204 Riemann 积分与 Lebesgue 积分](204-Riemann-积分与-Lebesgue-积分.html) —— 若 $f$ 在 $b$ 连续，4.10 退化为微积分里"平均值趋于函数值"的初等事实；对照可看清 Lebesgue 版本多出来的正是"a.e."。
- [702 重要性采样与测度变换](702-重要性采样与测度变换.html) —— 局部平均 = 归一化核的卷积，这条等式是预积分与滤波式重要性采样的数学原型。
- [104 Lebesgue 测度](104-Lebesgue-测度.html) —— 4.10 里的平均用 $|I|=2t$ 归一化，全部测度都是 Lebesgue 测度；换一个测度 $\mu$ 后定理不再成立（Radon–Nikodym 导数会顶替 $f$），这条线索见 [503 Radon–Nikodym 定理](503-Radon–Nikodym-定理.html)。
- [105 收敛模式](105-收敛模式.html) —— "除零测集外处处收敛"即 a.e. 收敛；4.10 的结论是 a.e. 收敛，而不是依测度收敛或 $L^1$ 收敛，这三者的区别在此处最容易混淆。
