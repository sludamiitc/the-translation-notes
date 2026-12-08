---
title: Hahn 与 Jordan 分解
chapter: Axler 9B
source: "Axler, Measure, Integration & Real Analysis, §9B, p.286–289"
tags:
  - 测度论
  - Hahn 分解
  - Jordan 分解
  - Lebesgue 分解
  - 卷三/符号测度
prereq:
  - "[[501 全变差]]"
next:
  - "[[503 Radon–Nikodym 定理]]"
status: 译完
---

# Hahn 与 Jordan 分解

> [!abstract] 本篇讲什么
> 上一篇造出了 $|\nu|$ 这个「绝对质量」的度量，但没有回答一个更基本的问题：**一个实测度到底长什么样？** 本篇给出三个层层递进的答案。
> **Hahn 分解**（9.23）说：任何实测度都把全空间劈成两块，一块上处处非负、另一块上处处非正。
> **Jordan 分解**（9.30）说：任何实测度都是两个相互奇异的有限非负测度之差 $\nu=\nu^{+}-\nu^{-}$，而且这个分解唯一，还满足 $|\nu|=\nu^{+}+\nu^{-}$。于是「符号」被彻底消掉，全部化归到第 2 章的（非负）测度。
> **Lebesgue 分解**（9.35）说：给定（非负）测度 $\mu$，任何复测度都能唯一拆成「关于 $\mu$ 绝对连续的部分」加「关于 $\mu$ 奇异的部分」。这个分解是 [[503 Radon–Nikodym 定理]] 的直接铺垫：绝对连续的那一半马上就有一个密度。

## 0. 读前准备

1. **全变差测度与全变差范数**（[[501 全变差]]）。本篇的三个定理全部以 $|\nu|$ 为工具：9.23 的证明第一行要写 $a\le\|\nu\|<\infty$（用 9.17），9.30 的结论要写 $|\nu|=\nu^{+}+\nu^{-}$（用 9.10 与定义 9.8），9.35 的证明要在 $|\nu|(B)$ 上取上确界。
2. **可数加性的极限形式**（9.7(c)(d)）。Hahn 分解的证明把「对有限 $n$ 的归纳估计」升级为「对 $n\to\infty$ 的极限估计」，靠的就是 9.7(c)；把「沿递增序列」升级为「沿递减序列」靠的是 9.7(d)。这两步若换成（非负）测度的版本，就要额外验证有限性。
3. **上确界的可达性**。9.23 定义 $a=\sup\{\nu(E):E\in\mathcal{S}\}$，然后**不假设可达**，而是选 $A_{j}$ 使 $\nu(A_{j})\ge a-2^{-j}$，误差按几何级数累加。这个技巧（「$\varepsilon$-最优 + 可求和误差」）在本篇出现两次，也是全章最值得学的证明手法。
4. **相互奇异与绝对连续是两种「极端关系」**。读之前先建立直觉：$\nu\perp\mu$ 是「两者活在不交的集合上」，$\nu\ll\mu$ 是「$\mu$ 的零集也是 $\nu$ 的零集」。9.34 说这两种极端只能同时发生在零测度上，9.35 说任何测度都是这两种极端的和。

记号沿用 [[020 符号与约定]]。本篇新增：

- $\nu^{+},\nu^{-}$ 指 Jordan 分解的正部与负部（都是有限非负测度）。
- $\nu\perp\mu$ 读作「$\nu$ 与 $\mu$ 相互奇异」。
- $\nu\ll\mu$ 读作「$\nu$ 关于 $\mu$ 绝对连续」。
- 「$\nu$ 活在 $A$ 上」是非正式说法，精确含义是 $\nu(E)=\nu(E\cap A)$ 对一切 $E\in\mathcal{S}$ 成立。

## 9B-1 Hahn 分解定理

先看定理要说什么。给定可测空间 $(X,\mathcal{S})$ 上的实测度 $\nu$，我们要把 $X$ 劈成两个不交的可测集 $A$ 与 $B$，使得 $A$ 的**每个**可测子集都带非负质量、$B$ 的**每个**可测子集都带非正质量。「每个子集」这个要求很强：不是「$\nu(A)\ge0$」，而是「$A$ 内部没有任何一小块是负的」。

这个分解**不唯一**：若 $D\subseteq X$ 满足 $|\nu|(D)=0$，则把 $D$ 从 $A$ 挪到 $B$ 或从 $B$ 挪到 $A$ 都仍满足三条要求。但除此之外没有别的自由度——习题 9B.1 证明 Hahn 分解「几乎唯一」：任意两个 Hahn 分解 $(A,B)$ 与 $(A',B')$ 满足
$$|\nu|(A\setminus A')=|\nu|(A'\setminus A)=|\nu|(B\setminus B')=|\nu|(B'\setminus B)=0.$$
也就是说，两个分解只可能在 $|\nu|$-零集上不同。

> [!theorem] 9.23（Hahn 分解定理，Hahn Decomposition Theorem）
> 设 $\nu$ 是可测空间 $(X,\mathcal{S})$ 上的实测度。则存在集合 $A,B\in\mathcal{S}$ 使
> (a) $A\cup B=X$ 且 $A\cap B=\varnothing$；
> (b) 对每个满足 $E\subseteq A$ 的 $E\in\mathcal{S}$ 都有 $\nu(E)\ge0$；
> (c) 对每个满足 $E\subseteq B$ 的 $E\in\mathcal{S}$ 都有 $\nu(E)\le0$。

> [!example] 例 9.24（Hahn 分解的具体样子）
> 设 $\mu$ 是可测空间 $(X,\mathcal{S})$ 上的（非负）测度，$h\in L^{1}(\mu)$ 是**实值**函数，$d\nu=h\,d\mu$。则实测度 $\nu$ 的一个 Hahn 分解由
> $$A=\{x\in X:h(x)\ge0\},\qquad B=\{x\in X:h(x)<0\}$$
> 给出。
>
> 验证：$A,B$ 显然不交且并为 $X$。若 $E\subseteq A$ 可测，则 $h\ge0$ 在 $E$ 上处处成立，故 $\nu(E)=\int_{E}h\,d\mu\ge0$；若 $E\subseteq B$，则 $h<0$ 在 $E$ 上，故 $\nu(E)\le0$。三条全部满足。
>
> 这个例子说明 Hahn 分解在「有密度」的情形下就是「按密度的符号分区」。9.23 的功绩在于：**即使 $\nu$ 没有密度、甚至 $X$ 上根本没有参考测度，这样的分区仍然存在。**

### 9.23 的证明

证明的核心是把「$\nu$ 的最大可能取值」$a=\sup_{E}\nu(E)$ 抓住，然后构造一个集合 $A$ 使 $\nu(A)=a$ 且 $A$ 内部没有负块。

> [!proof]- 证明（9.23）
> 令
> $$a=\sup\{\nu(E):E\in\mathcal{S}\}.$$
> 于是 $a\le\|\nu\|<\infty$，最后一个不等号来自 9.17（对每个 $E$，$\nu(E)\le|\nu(E)|\le|\nu|(E)\le|\nu|(X)=\|\nu\|$）。注意 $a$ 可能取不到，所以下面只能选「$\varepsilon$-最优」的集合。
>
> 对每个 $j\in\mathbb{Z}^{+}$，取 $A_{j}\in\mathcal{S}$ 使
> $$\nu(A_{j})\ge a-\frac{1}{2^{j}}. \tag{9.25}$$
>
> **第一步：对固定 $k$ 作归纳。** 暂时固定 $k\in\mathbb{Z}^{+}$。我们用对 $n$ 的归纳证明：若 $n\in\mathbb{Z}^{+}$ 且 $n\ge k$，则
> $$\nu\Big(\bigcup_{j=k}^{n}A_{j}\Big)\ge a-\sum_{j=k}^{n}\frac{1}{2^{j}}. \tag{9.26}$$
>
> *归纳起点* $n=k$：此时 9.26 就是 9.25（单集情形）。
>
> *归纳步*：设 $n\ge k$ 且 9.26 成立。由 9.7(b)（取 $D=\bigcup_{j=k}^{n}A_{j}$、$E=A_{n+1}$），
> $$
> \begin{aligned}
> \nu\Big(\bigcup_{j=k}^{n+1}A_{j}\Big)
> &=\nu\Big(\bigcup_{j=k}^{n}A_{j}\Big)+\nu(A_{n+1})-\nu\Big(\Big(\bigcup_{j=k}^{n}A_{j}\Big)\cap A_{n+1}\Big)\\
> &\ge\Big(a-\sum_{j=k}^{n}\frac{1}{2^{j}}\Big)+\Big(a-\frac{1}{2^{n+1}}\Big)-a\\
> &=a-\sum_{j=k}^{n+1}\frac{1}{2^{j}},
> \end{aligned}
> $$
> 其中第一行用 9.7(b)，第二行的三个括号依次用归纳假设 9.26、9.25（对 $j=n+1$）、以及**关键估计**
> $$\nu\Big(\Big(\bigcup_{j=k}^{n}A_{j}\Big)\cap A_{n+1}\Big)\le a,$$
> 它成立是因为 $\big(\bigcup_{j=k}^{n}A_{j}\big)\cap A_{n+1}\in\mathcal{S}$，而 $a$ 是 $\nu$ 在所有可测集上的上确界。
>
> 至此验证了把 $n$ 换成 $n+1$ 后 9.26 仍成立，归纳完成。
>
> **第二步：令 $n\to\infty$。** 集合序列 $A_{k},\ A_{k}\cup A_{k+1},\ A_{k}\cup A_{k+1}\cup A_{k+2},\dots$ 是**递增**的。故对 9.26 两端取 $n\to\infty$ 并用 9.7(c) 得
> $$\nu\Big(\bigcup_{j=k}^{\infty}A_{j}\Big)\ge a-\sum_{j=k}^{\infty}\frac{1}{2^{j}}=a-\frac{1}{2^{k-1}}. \tag{9.27}$$
>
> **第三步：交起来。** 令
> $$A=\bigcap_{k=1}^{\infty}\bigcup_{j=k}^{\infty}A_{j}.$$
> 集合序列 $\bigcup_{j=1}^{\infty}A_{j},\ \bigcup_{j=2}^{\infty}A_{j},\ \dots$ 是**递减**的。于是 9.27 与 9.7(d) 蕴含
> $$\nu(A)=\lim_{k\to\infty}\nu\Big(\bigcup_{j=k}^{\infty}A_{j}\Big)\ge\lim_{k\to\infty}\Big(a-\frac{1}{2^{k-1}}\Big)=a.$$
> 另一方面由 $a$ 的定义，$\nu(A)\le a$。故
> $$\nu(A)=a.$$
> 特别地 $a$ 有限且可达（尽管我们一开始并不假设这一点），并且 $a$ 是 $\nu$ 在所有可测集上的**最大值**。
>
> **第四步：$A$ 内部没有负块。** 设 $E\in\mathcal{S}$ 且 $E\subseteq A$。则 $A\setminus E\in\mathcal{S}$，故 $\nu(A\setminus E)\le a=\nu(A)$。由 9.7(a)（$E\subseteq A$），
> $$\nu(E)=\nu(A)-\nu(A\setminus E)\ge0.$$
> 这证明了 (b)。
>
> **第五步：$B$ 内部没有正块。** 令 $B=X\setminus A$；于是 (a) 成立（$A,B$ 不交且并为 $X$）。设 $E\in\mathcal{S}$ 且 $E\subseteq B$。则 $A\cup E\in\mathcal{S}$，故 $\nu(A\cup E)\le a=\nu(A)$。由 9.7(a)（$A\subseteq A\cup E$），
> $$\nu(E)=\nu(A\cup E)-\nu(A)\le0.$$
> 这证明了 (c)。$\blacksquare$

> [!tip] 9.23 证明的三个可迁移技巧
> **技巧一：用几何级数吸收误差。** 每一步只保证 $\nu(A_{j})\ge a-2^{-j}$，单看很弱；但因为 $\sum 2^{-j}<\infty$，累积误差有界，取极限后仍能得到 $\ge a-2^{-k+1}$。若把 $2^{-j}$ 换成 $1/j$，9.27 就变成 $\ge a-\infty$，证明崩溃。**任何「$\varepsilon$-最优 + 无穷多步」的论证都必须让误差可求和。**
>
> **技巧二：用 9.7(b) 而不是可加性作递推。** 因为 $\bigcup_{j\le n}A_{j}$ 与 $A_{n+1}$ **不交**这个前提不成立（$A_{j}$ 之间可以重叠），所以不能用简单的可加性。9.7(b) 的「加两减交」公式正是为重叠情形准备的。这是本章使用频率最高的恒等式。
>
> **技巧三：limsup 型集合 $\bigcap_k\bigcup_{j\ge k}A_{j}$。** 这个集合是「属于无穷多个 $A_{j}$ 的点」全体。它的作用是：对每个固定的 $k$，它含于 $\bigcup_{j\ge k}A_{j}$（因此 $\nu$ 值 $\ge a-2^{-k+1}$），同时又与 $k$ 无关。这样一步就同时拿到了「极限存在」与「极限值 $\ge a$」。这个集合在概率论里就是 $\limsup A_{j}$，在 [[105 收敛模式]] 的 Borel–Cantelli 论证里也出现过。

> [!warning] 常见误解：$a$ 一定是 $\|\nu\|$ 吗？
> 不是。$a=\sup_{E}\nu(E)$ 是**带符号**的上确界，而 $\|\nu\|=|\nu|(X)$ 是**绝对质量**。二者的关系是
> $$a=\nu^{+}(X),\qquad \|\nu\|=\nu^{+}(X)+\nu^{-}(X),$$
> 故一般 $a\le\|\nu\|$，等号当且仅当 $\nu\ge0$。例：$\nu(\{1\})=1$、$\nu(\{2\})=-1$，则 $a=1$ 而 $\|\nu\|=2$。
>
> 9.23 的证明只用到 $a\le\|\nu\|<\infty$，用不到 $a$ 与 $\|\nu\|$ 的精确关系。但 9.30 会补上这个关系：$\nu^{+}(E)=\sup\{\nu(D):D\subseteq E\}$（习题 9B.8），即 $a=\nu^{+}(X)$。

## 9B-2 Jordan 分解定理

Hahn 分解把空间劈成两块。Jordan 分解把**测度**劈成两个。后者是前者的直接产物，但因为「唯一性」而变得更有用。

先把「相互奇异」讲清楚。直觉上，两个测度相互奇异就是**它们活在不同的集合上**——存在一个可测分划，使得一个测度只看其中一半、另一个只看另一半。

> [!definition] 定义 9.28（相互奇异的测度，singular measures）
> 设 $\nu$ 与 $\mu$ 是可测空间 $(X,\mathcal{S})$ 上的复测度或（非负）测度。若存在集合 $A,B\in\mathcal{S}$ 使
> - $A\cup B=X$ 且 $A\cap B=\varnothing$；
> - 对一切 $E\in\mathcal{S}$ 都有 $\nu(E)=\nu(E\cap A)$ 且 $\mu(E)=\mu(E\cap B)$，
>
> 则称 $\nu$ 与 $\mu$ **相互奇异**（singular with respect to each other），记作 $\nu\perp\mu$。

条件「$\nu(E)=\nu(E\cap A)$ 对一切 $E$」的等价说法是「$\nu$ 把 $B$ 的**所有**可测子集送到 $0$」：若 $F\subseteq B$ 可测，则 $F\cap A=\varnothing$，故 $\nu(F)=\nu(\varnothing)=0$。反之若 $\nu$ 在 $B$ 的一切可测子集上为零，则 $\nu(E)=\nu(E\cap A)+\nu(E\cap B)=\nu(E\cap A)$。所以

$$\nu\perp\mu\iff\exists A,B\ \text{不交},\ A\cup B=X,\ \nu\ \text{在}\ B\ \text{的全部可测子集上为}\ 0,\ \mu\ \text{在}\ A\ \text{的全部可测子集上为}\ 0.$$

注意定义 9.28 允许 $\nu,\mu$ 是（非负）测度，这时「$\nu(E)=\nu(E\cap A)$」要求 $\nu$ 把 $B$ 内的可测集送到 $0$，与 $\infty$ 相容（只要那些集合的 $\nu$ 值确实是 $0$）。

> [!example] 例 9.29（相互奇异的测度）
> 设 $\lambda$ 是 $\mathbb{R}$ 的 Borel 子集 σ-代数 $\mathcal{B}$ 上的 Lebesgue 测度。
>
> **第一例：两个区间上的 Lebesgue 测度。** 在 $(\mathbb{R},\mathcal{B})$ 上定义（非负）测度
> $$\nu(E)=\big|E\cap(-\infty,0)\big|,\qquad \mu(E)=\big|E\cap(2,3)\big|$$
> 对 $E\in\mathcal{B}$。则 $\nu\perp\mu$：取 $A=(-\infty,0)$、$B=[0,\infty)$，则 $\nu$ 活在 $A$ 上、$\mu$ 活在 $B$ 上（因为 $(2,3)\subseteq B$），条件满足。
>
> 但**$\nu$ 与 $\mu$ 都不与 $\lambda$ 奇异**：任何满足 $\lambda(B)=0$ 的 Borel 集 $B$ 都满足 $|B\cap(-\infty,0)|=0$，故 $\nu(B)=0$；这说明 $\nu$ 在 $\lambda$ 的零集上全为零，即 $\nu\ll\lambda$，而 $\nu\neq0$。由 9.34（绝对连续 + 奇异只能同时成立于零测度），$\nu\not\perp\lambda$。同理 $\mu\not\perp\lambda$。
>
> 教训：**奇异性不是传递的**。$\nu\perp\mu$ 且 $\nu\ll\lambda$、$\mu\ll\lambda$ 完全可以并存。
>
> **第二例：有理点上的加权质量。** 设 $r_{1},r_{2},\dots$ 是全体有理数的一个枚举，$w_{1},w_{2},\dots$ 是有界复数列。在 $(\mathbb{R},\mathcal{B})$ 上定义复测度
> $$\nu(E)=\sum_{\{k\in\mathbb{Z}^{+}:\,r_{k}\in E\}}\frac{w_{k}}{2^{k}}$$
> 对 $E\in\mathcal{B}$。这个级数绝对收敛（因为 $|w_{k}/2^{k}|\le\sup_{j}|w_{j}|/2^{k}$ 且 $\sum2^{-k}<\infty$），故 $\nu$ 是复测度（可数加性来自「绝对收敛级数可按任意方式重排」）。
>
> 则 $\nu\perp\lambda$：取 $A=\mathbb{Q}$、$B=\mathbb{R}\setminus\mathbb{Q}$。$\nu$ 活在 $\mathbb{Q}$ 上（$\nu(E)=\nu(E\cap\mathbb{Q})$，因为求和中只涉及有理点），而 $\lambda$ 活在 $\mathbb{R}\setminus\mathbb{Q}$ 上（$\lambda(\mathbb{Q})=0$）。条件满足。
>
> 注意这一例中 $\nu(\{r_{k}\})=w_{k}/2^{k}\neq0$（当 $w_{k}\neq0$），所以它不是「无原子的奇异测度」。习题 9B.7 用 Cantor 集构造出真正无原子的奇异测度（关于 $\lambda$ 奇异、总质量非零、但每个单点质量为 $0$），那才是奇异测度的「典型」形态。

> [!warning] 奇异 ≠ 支集不交（在拓扑意义上）
> 定义 9.28 的「活在不同集合上」是**测度论**意义的分割，不要求两个集合在拓扑上分离。第二例中 $\mathbb{Q}$ 在 $\mathbb{R}$ 中稠密，$\nu$ 的拓扑支集是整个 $\mathbb{R}$，但它与 $\lambda$ 奇异。同样，Cantor 测度与 $\lambda$ 奇异，而 Cantor 集的拓扑支集是它自己（一个不可数、完全集）。
>
> 正确的心智图像：奇异性说的是「存在一个 $\mu$-零集承载了 $\nu$ 的全部质量」，与两个集合在空间中是否挨着无关。

> [!theorem] 9.30（Jordan 分解定理，Jordan Decomposition Theorem）
> - 每个实测度都是两个相互奇异的有限（非负）测度之差。
> - 更精确地：设 $\nu$ 是可测空间 $(X,\mathcal{S})$ 上的实测度。则存在**唯一**的有限（非负）测度 $\nu^{+}$ 与 $\nu^{-}$ 使
>   $$\nu=\nu^{+}-\nu^{-} \tag{9.31}$$
>   且
>   $$\nu^{+}\perp\nu^{-}.$$
>   此外，
>   $$|\nu|=\nu^{+}+\nu^{-}.$$

> [!proof]- 证明（9.30）
> 设 $X=A\cup B$ 是 $\nu$ 的一个 Hahn 分解（如 9.23）。定义函数 $\nu^{+}:\mathcal{S}\to[0,\infty)$ 与 $\nu^{-}:\mathcal{S}\to[0,\infty)$ 为
> $$\nu^{+}(E)=\nu(E\cap A),\qquad \nu^{-}(E)=-\nu(E\cap B).$$
>
> **第一步：$\nu^{+},\nu^{-}$ 是有限非负测度。** 非负性来自 Hahn 分解的 (b)(c)：$E\cap A\subseteq A$ 故 $\nu(E\cap A)\ge0$；$E\cap B\subseteq B$ 故 $\nu(E\cap B)\le0$，取负号后非负。可数加性来自 $\nu$ 的可数加性：若 $E_{1},E_{2},\dots$ 不交，则 $E_{k}\cap A$ 也不交且并为 $\big(\bigcup_{k}E_{k}\big)\cap A$，故 $\nu^{+}\big(\bigcup_{k}E_{k}\big)=\nu\big(\big(\bigcup_{k}E_{k}\big)\cap A\big)=\sum_{k}\nu(E_{k}\cap A)=\sum_{k}\nu^{+}(E_{k})$。有限性：$\nu^{+}(X)=\nu(A)\in\mathbb{R}$、$\nu^{-}(X)=-\nu(B)\in\mathbb{R}$（因为 $\nu$ 是实测度）。
>
> **第二步：$\nu=\nu^{+}-\nu^{-}$ 且 $\nu^{+}\perp\nu^{-}$。** 对 $E\in\mathcal{S}$，由 $E=(E\cap A)\sqcup(E\cap B)$ 与可数加性，
> $$\nu(E)=\nu(E\cap A)+\nu(E\cap B)=\nu^{+}(E)-\nu^{-}(E).$$
> 这就是 9.31。奇异性：取 $A,B$ 为 Hahn 分解的两个集合，则 $\nu^{+}(E)=\nu(E\cap A)=\nu^{+}(E\cap A)$（因为 $(E\cap A)\cap A=E\cap A$），故 $\nu^{+}$ 活在 $A$ 上；同理 $\nu^{-}(E)=-\nu(E\cap B)=\nu^{-}(E\cap B)$，故 $\nu^{-}$ 活在 $B$ 上。按定义 9.28，$\nu^{+}\perp\nu^{-}$。
>
> **第三步：$|\nu|=\nu^{+}+\nu^{-}$。** 这一步原书写作「as you should verify」，完整验证如下。
>
> 先证 $|\nu|\le\nu^{+}+\nu^{-}$。设 $E_{1},\dots,E_{n}$ 是 $\mathcal{S}$ 中不交集合且 $\bigcup_{j}E_{j}\subseteq E$。则
> $$\sum_{j=1}^{n}\big|\nu(E_{j})\big|=\sum_{j=1}^{n}\big|\nu^{+}(E_{j})-\nu^{-}(E_{j})\big|\le\sum_{j=1}^{n}\big(\nu^{+}(E_{j})+\nu^{-}(E_{j})\big)\le\nu^{+}(E)+\nu^{-}(E),$$
> 第二个不等号用三角不等式 $|a-b|\le|a|+|b|=a+b$（$\nu^{\pm}\ge0$），第三个用 $\nu^{\pm}$ 作为测度的可加性与单调性。取 sup 得 $|\nu|(E)\le(\nu^{+}+\nu^{-})(E)$。
>
> 再证 $\nu^{+}+\nu^{-}\le|\nu|$。对 $E\in\mathcal{S}$，取候选 $E_{1}=E\cap A$、$E_{2}=E\cap B$（不交，并为 $E\subseteq E$）：
> $$\nu^{+}(E)+\nu^{-}(E)=\nu(E\cap A)-\nu(E\cap B)=\big|\nu(E\cap A)\big|+\big|\nu(E\cap B)\big|\le|\nu|(E),$$
> 中间等号成立是因为 $\nu(E\cap A)\ge0$ 而 $\nu(E\cap B)\le0$，故各自等于自己的绝对值。取 sup 之前已经得到对每个 $E$ 的逐点不等式，合并即得 $|\nu|=\nu^{+}+\nu^{-}$。
>
> **第四步：唯一性。** 设 $\mu^{+},\mu^{-}$ 是另一对满足 9.31 与 $\mu^{+}\perp\mu^{-}$ 的有限非负测度。由第三步（对 $\nu$ 成立）以及 $\nu=\mu^{+}-\mu^{-}$ 同法可证 $|\nu|=\mu^{+}+\mu^{-}$。于是
> $$\nu^{+}=\frac{|\nu|+\nu}{2},\qquad \nu^{-}=\frac{|\nu|-\nu}{2},$$
> 并且同样地 $\mu^{+}=\frac{|\nu|+\nu}{2}$、$\mu^{-}=\frac{|\nu|-\nu}{2}$。故 $\nu^{+}=\mu^{+}$、$\nu^{-}=\mu^{-}$。
>
> 这两个显式公式（也叫 **Jordan 公式**）本身就有用：它们说明 $\nu^{\pm}$ 完全由 $\nu$ 决定，不依赖于 Hahn 分解的具体选择。$\blacksquare$

> [!tip] Jordan 公式是「把符号测度转成非负测度」的通用转换器
> $$\nu^{+}=\frac{|\nu|+\nu}{2},\qquad \nu^{-}=\frac{|\nu|-\nu}{2}.$$
> 这两个式子在功能上等价于实数的 $x^{+}=\max(x,0)=\frac{|x|+x}{2}$ 与 $x^{-}=\max(-x,0)=\frac{|x|-x}{2}$。**Jordan 分解就是「逐点取正部/负部」在测度层面的推广。** 记住这个类比，9.41 的证明（$d\nu=h\,d|\nu|$，$|h|=1$）就变得显然：那时 $h$ 扮演「符号函数」$\operatorname{sgn}$ 的角色，$\nu^{+}=\frac{1+h}{2}\,|\nu|$ 就是「在 $h=1$ 的地方取 $|\nu|$」。
>
> 另外注意：$\nu^{+}\perp\nu^{-}$ 这个条件在唯一性证明中是**必需的**。若去掉它，$\nu=\mu^{+}-\mu^{-}$ 的分解有无穷多组（例如任意加一个共同的非负测度到两边）。

> [!warning] $\nu^{+}$ 不是「$\nu$ 的正部」的逐点定义
> $\nu^{+}(E)=\nu(E\cap A)$ 依赖 Hahn 分解中的 $A$。虽然最终 $\nu^{+}$ 与 $A$ 的选取无关（第四步），但**在证明过程中**它是通过 $A$ 定义的。若你换一个 Hahn 分解 $A'$，中间量 $\nu(E\cap A')$ 可能不同——只是在 $|\nu|$-零集上不同，故作为测度相同。
>
> 另一种等价的、不依赖 $A$ 的定义（习题 9B.8）：
> $$\nu^{+}(E)=\sup\{\nu(D):D\in\mathcal{S},\ D\subseteq E\},\qquad \nu^{-}(E)=-\inf\{\nu(D):D\in\mathcal{S},\ D\subseteq E\}.$$
> 这个定义更「内蕴」，但用它验证可数加性比用 Hahn 分解麻烦得多。

## 9B-3 Lebesgue 分解定理

Hahn/Jordan 处理的是「一个测度内部的正负」。Lebesgue 分解处理的是「两个测度之间的关系」。先定义「一个测度比另一个有更多的零集」。

> [!definition] 定义 9.32（绝对连续，absolutely continuous；记号 $\ll$）
> 设 $\nu$ 是可测空间 $(X,\mathcal{S})$ 上的复测度，$\mu$ 是 $(X,\mathcal{S})$ 上的（非负）测度。若
> $$\nu(E)=0\qquad\text{对每个满足}\ \mu(E)=0\ \text{的}\ E\in\mathcal{S},$$
> 则称 $\nu$ **关于 $\mu$ 绝对连续**（absolutely continuous with respect to $\mu$），记作 $\nu\ll\mu$。

> [!example] 例 9.33（绝对连续的例子的清单）
> 以下各条都应当逐一验证：
> - **$h\,d\mu\ll\mu$**：若 $\mu(E)=0$，则 $\int_{E}h\,d\mu=0$（因为 $E$ 上的积分被 $|h|\cdot\chi_{E}$ 控制，而后者 $\mu$-a.e. 为零）。
> - **$\nu^{+}\ll|\nu|$ 与 $\nu^{-}\ll|\nu|$**（$\nu$ 为实测度）：若 $|\nu|(E)=0$，则由 501 篇 9A-2 的例 (iii)，$\nu$ 在 $E$ 的一切可测子集上为零，特别地 $\nu^{+}(E)=\nu(E\cap A)=0$、$\nu^{-}(E)=-\nu(E\cap B)=0$。
> - **$\nu\ll|\nu|$**（$\nu$ 为复测度）：同上，$|\nu|(E)=0$ 蕴含 $\nu$ 在 $E$ 的子集上全为零，取 $E$ 本身即可。
> - **$\operatorname{Re}\nu\ll|\nu|$ 与 $\operatorname{Im}\nu\ll|\nu|$**：由上一行与「$|\nu|(E)=0\Rightarrow\nu(E)=0\Rightarrow$ 实部虚部都为 $0$」。
> - **任何 $(X,\mathcal{S})$ 上的测度关于计数测度绝对连续**：计数测度的零集只有 $\varnothing$，条件空洞成立。
>
> 注意第一行是「$L^{1}$ 密度蕴含绝对连续」，而 [[503 Radon–Nikodym 定理]] 的 9.36 证明的是**逆命题**（在 $\mu$ 为 σ-有限时）。这个往返是本章的主轴。

> [!theorem] 9.34（绝对连续 + 奇异 ⟹ 零测度）
> 设 $\mu$ 是可测空间 $(X,\mathcal{S})$ 上的（非负）测度。则 $(X,\mathcal{S})$ 上同时关于 $\mu$ 绝对连续又关于 $\mu$ 奇异的复测度只有零测度。

> [!proof]- 证明
> 设 $\nu$ 是 $(X,\mathcal{S})$ 上的复测度，满足 $\nu\ll\mu$ 且 $\nu\perp\mu$。由奇异性，存在 $A,B\in\mathcal{S}$ 使 $A\cup B=X$、$A\cap B=\varnothing$，且 $\nu(E)=\nu(E\cap A)$、$\mu(E)=\mu(E\cap B)$ 对一切 $E\in\mathcal{S}$ 成立。
>
> 设 $E\in\mathcal{S}$。则
> $$\mu(E\cap A)=\mu\big((E\cap A)\cap B\big)=\mu(\varnothing)=0,$$
> 第一个等号用的是「$\mu(F)=\mu(F\cap B)$ 对一切 $F$」取 $F=E\cap A$。
>
> 因为 $\nu\ll\mu$，由 $\mu(E\cap A)=0$ 得 $\nu(E\cap A)=0$。于是
> $$\nu(E)=\nu(E\cap A)=0.$$
> 故 $\nu$ 是零测度。$\blacksquare$

> [!warning] 9.34 的证明只用了两个条件各一次
> 逻辑骨架极简：奇异性给出「$\mu$ 看不见 $A$」（$\mu(E\cap A)=0$），绝对连续性把这个信息传给 $\nu$（$\nu(E\cap A)=0$），而奇异性又说「$\nu$ 只看见 $A$」（$\nu(E)=\nu(E\cap A)$）。三步串起来就是 $\nu\equiv0$。
>
> 记住这个三段论，因为 9.35 的唯一性证明正是它的直接应用：把两个分解相减，得到的差既绝对连续又奇异，于是只能是零。

> [!theorem] 9.35（Lebesgue 分解定理，Lebesgue Decomposition Theorem）
> 设 $\mu$ 是可测空间 $(X,\mathcal{S})$ 上的（非负）测度。
> - $(X,\mathcal{S})$ 上每个复测度都是「关于 $\mu$ 绝对连续的复测度」与「关于 $\mu$ 奇异的复测度」之和。
> - 更精确地：设 $\nu$ 是 $(X,\mathcal{S})$ 上的复测度。则存在**唯一**的复测度 $\nu_{a}$ 与 $\nu_{s}$ 使
>   $$\nu=\nu_{a}+\nu_{s},\qquad \nu_{a}\ll\mu,\qquad \nu_{s}\perp\mu.$$

> [!proof]- 证明
> **构造。** 令
> $$b=\sup\big\{|\nu|(B):B\in\mathcal{S}\ \text{且}\ \mu(B)=0\big\}.$$
> 由 9.17，$b\le\|\nu\|<\infty$。对每个 $k\in\mathbb{Z}^{+}$，取 $B_{k}\in\mathcal{S}$ 使
> $$|\nu|(B_{k})\ge b-\frac{1}{k}\qquad\text{且}\qquad \mu(B_{k})=0.$$
> 令
> $$B=\bigcup_{k=1}^{\infty}B_{k}.$$
> 则 $\mu(B)=0$（可数次可加性：$\mu(B)\le\sum_{k}\mu(B_{k})=0$）且
> $$|\nu|(B)=b.$$
> 后一个等式：一方面 $|\nu|(B)\le b$ 由 $b$ 的定义与 $\mu(B)=0$；另一方面 $|\nu|(B)\ge|\nu|(B_{k})\ge b-1/k$ 对一切 $k$ 成立，取 $k\to\infty$ 得 $|\nu|(B)\ge b$。
>
> 令 $A=X\setminus B$。定义 $(X,\mathcal{S})$ 上的复测度
> $$\nu_{a}(E)=\nu(E\cap A),\qquad \nu_{s}(E)=\nu(E\cap B).$$
> 显然 $\nu=\nu_{a}+\nu_{s}$（把 $E$ 拆成 $E\cap A$ 与 $E\cap B$）。
>
> **$\nu_{s}\perp\mu$。** 若 $E\in\mathcal{S}$，则
> $$\mu(E)=\mu(E\cap A)+\mu(E\cap B)=\mu(E\cap A),$$
> 最后一个等号用 $\mu(B)=0$（于是 $\mu(E\cap B)\le\mu(B)=0$）。上式正是定义 9.28 要求的第二个条件（取定义中的 $A,B$ 为本段的 $A,B$），故 $\nu_{s}\perp\mu$。
>
> **$\nu_{a}\ll\mu$。** 设 $E\in\mathcal{S}$ 且 $\mu(E)=0$。则 $\mu(B\cup E)=0$，因而
> $$b\ge|\nu|(B\cup E)=|\nu|(B)+|\nu|(E\setminus B)=b+|\nu|(E\setminus B),$$
> 其中第一个不等号来自 $b$ 的定义（$B\cup E$ 是 $\mu$-零集），等号来自 $|\nu|$ 是测度（9.11）且 $B$ 与 $E\setminus B$ 不交。于是 $|\nu|(E\setminus B)=0$，由 501 篇 9A-2 的例 (iii)，$\nu$ 在 $E\setminus B$ 的一切可测子集上为零。特别地
> $$\nu_{a}(E)=\nu(E\cap A)=\nu(E\setminus B)=0,$$
> 第一个等号用 $A=X\setminus B$ 故 $E\cap A=E\setminus B$。这证明了 $\nu_{a}\ll\mu$。
>
> **唯一性。** 设 $\nu_{1},\nu_{2}$ 是 $(X,\mathcal{S})$ 上的复测度，满足 $\nu_{1}\ll\mu$、$\nu_{2}\perp\mu$、$\nu=\nu_{1}+\nu_{2}$。则
> $$\nu_{1}-\nu_{a}=\nu_{s}-\nu_{2}.$$
> 左端关于 $\mu$ 绝对连续（两个绝对连续的复测度之差仍绝对连续），右端关于 $\mu$ 奇异（两个奇异的复测度之差仍奇异）。故两端**既**绝对连续**又**奇异。由 9.34，两端都是零测度，即 $\nu_{1}=\nu_{a}$、$\nu_{2}=\nu_{s}$。$\blacksquare$

> [!tip] 9.35 的构造读法：把「$\mu$ 看不见的最大质量」全部挖出来
> $b$ 的定义是「在所有 $\mu$-零集上 $|\nu|$ 能取到的最大值」。$B$ 是把这些零集全部并起来得到的集合——它仍然是 $\mu$-零集，却承载了 $|\nu|$ 的**全部奇异质量**。剩下的 $A=X\setminus B$ 上，$|\nu|$ 在 $\mu$-零子集上必然为 $0$（否则可以并进 $B$ 使 $b$ 变大），这正是绝对连续性。
>
> 一句话：**奇异部分 = 「$\mu$ 认为无关紧要、但 $\nu$ 全部集中在那里」的那块。** 这个描述在图形学里极其形象（见下节）。
>
> 另外注意原书的一条旁注：$\nu_{a}$ 与 $\nu_{s}$ 的构造显示，若 $\nu$ 是非负（或实）测度，则 $\nu_{a}$ 与 $\nu_{s}$ 也是。

## 习题 9B（1–12）

> [!question] 习题 9B.1（Hahn 分解几乎唯一）
> 设 $\nu$ 是可测空间 $(X,\mathcal{S})$ 上的实测度。证明 $\nu$ 的 Hahn 分解几乎唯一：若 $(A,B)$ 与 $(A',B')$ 是两对满足 Hahn 分解定理（9.23）的集合，则
> $$|\nu|(A\setminus A')=|\nu|(A'\setminus A)=|\nu|(B\setminus B')=|\nu|(B'\setminus B)=0.$$
>
> > [!success]- 答案
> > **第一步：$A\cap B'$ 上 $\nu$ 双向为零。** 设 $E\subseteq A\cap B'$ 可测。因 $E\subseteq A$，由 9.23(b) 得 $\nu(E)\ge0$；因 $E\subseteq B'$，由 9.23(c) 得 $\nu(E)\le0$。故 $\nu(E)=0$。由 501 篇 9A-2 的例 (iii)（$|\nu|(E)=0\iff\nu$ 在 $E$ 的所有可测子集上为零），得
> > $$|\nu|(A\cap B')=0.$$
> > 同理 $|\nu|(A'\cap B)=0$。
> >
> > **第二步：把差集写成这样的交集。** 注意
> > $$A\setminus A'=A\cap(X\setminus A')=A\cap B',$$
> > 最后一个等号用 $B'=X\setminus A'$。同理 $A'\setminus A=A'\cap B$、$B\setminus B'=B\cap A'=A'\cap B$、$B'\setminus B=A\cap B'$。
> >
> > 于是四个量分别是 $|\nu|(A\cap B')$ 或 $|\nu|(A'\cap B)$，由第一步全部为 $0$。$\blacksquare$
> >
> > **几何图像**：两个 Hahn 分解的差别只在「$A$ 与 $B'$ 的交」以及「$A'$ 与 $B$ 的交」上，而在这两块交集上 $\nu$ 双向夹逼为零，于是 $|\nu|$ 也为零。这与「$|\nu|$-零集可以在 $A,B$ 之间任意搬运」的说法完全一致。

> [!question] 习题 9B.2
> 设 $\mu$ 是（非负）测度，$g,h\in L^{1}(\mu)$。证明
> $$g\,d\mu\perp h\,d\mu\iff g(x)h(x)=0\ \text{对几乎每个}\ x\in X.$$
>
> > [!success]- 答案
> > **（$\Leftarrow$）** 设 $g h=0$ $\mu$-a.e.。令 $A=\{x:g(x)\neq0\}$、$B=\{x:h(x)\neq0\}$。则在 $A\cap B$ 上 $gh\neq0$，故 $\mu(A\cap B)=0$。取 $A'=A$、$B'=X\setminus A$，则 $A'\cup B'=X$、$A'\cap B'=\varnothing$，且对 $E\in\mathcal{S}$，
> > $$(g\,d\mu)(E)=\int_{E}g\,d\mu=\int_{E\cap A}g\,d\mu=(g\,d\mu)(E\cap A'),$$
> > $$(h\,d\mu)(E)=\int_{E}h\,d\mu=\int_{E\setminus A}h\,d\mu=(h\,d\mu)(E\cap B'),$$
> > 第二个等式成立是因为 $E\setminus A\subseteq B$ 上 $h$ 可能非零，而 $E\cap A$ 上 $gh=0$ 且 $g\neq0$ 迫使 $h=0$ $\mu$-a.e.，故 $\int_{E\cap A}h\,d\mu=0$。于是 $(h\,d\mu)(E)=(h\,d\mu)(E\cap B')$，条件满足，故 $g\,d\mu\perp h\,d\mu$。
> >
> > **（$\Rightarrow$）** 设 $g\,d\mu\perp h\,d\mu$。由定义 9.28，存在不交的 $A,B$ 覆盖 $X$ 使 $g\,d\mu$ 活在 $A$、$h\,d\mu$ 活在 $B$。于是
> > $$\int_{B}|g|\,d\mu=(|g|\,d\mu)(B)=(|g|\,d\mu)(B\cap A)=0,$$
> > 故 $g=0$ $\mu$-a.e. 于 $B$；同理 $h=0$ $\mu$-a.e. 于 $A$。在 $A$ 上 $h=0$、在 $B$ 上 $g=0$，故 $gh=0$ 处处（$\mu$-a.e.）。$\blacksquare$

> [!question] 习题 9B.3
> 设 $\nu,\mu$ 是可测空间 $(X,\mathcal{S})$ 上的复测度。证明下列条件等价：
> (a) $\nu\perp\mu$；(b) $|\nu|\perp|\mu|$；(c) $\operatorname{Re}\nu\perp\mu$ 且 $\operatorname{Im}\nu\perp\mu$。
>
> > [!success]- 答案（要点）
> > **(a)$\Rightarrow$(b)**：取 $A,B$ 见证 $\nu\perp\mu$（$\nu$ 活在 $A$、$\mu$ 活在 $B$）。则对 $E\subseteq B$ 可测，$\nu(E)=\nu(E\cap A)=\nu(\varnothing)=0$（用 $E\cap A\subseteq B\cap A=\varnothing$），故 $\nu$ 在 $B$ 的一切可测子集上为零，于是 $|\nu|(B)=0$（501 篇 9A-2 的例 (iii)）。同理 $|\mu|(A)=0$。故 $|\nu|$ 活在 $A$、$|\mu|$ 活在 $B$，即 $|\nu|\perp|\mu|$。
> >
> > **(b)$\Rightarrow$(a)**：由 $|\nu|(B)=0$ 与 $|\nu(E)|\le|\nu|(E)$ 得 $\nu$ 在 $B$ 的可测子集上为零；同法得 $\mu$ 在 $A$ 上为零。
> >
> > **(a)$\Rightarrow$(c)**：$\operatorname{Re}\nu(E)=\operatorname{Re}\nu(E\cap A)$（因为两者相等），故 $\operatorname{Re}\nu$ 也活在 $A$；$\operatorname{Im}\nu$ 同理。
> >
> > **(c)$\Rightarrow$(a)**：设 $\operatorname{Re}\nu$ 与 $\operatorname{Im}\nu$ 都活在 $A$（取两个见证集的交，仍覆盖）。则对 $E\subseteq B$，$\operatorname{Re}\nu(E)=\operatorname{Im}\nu(E)=0$，故 $\nu(E)=0$，即 $\nu$ 活在 $A$。$\blacksquare$

> [!question] 习题 9B.4
> 设 $\nu,\mu$ 是可测空间 $(X,\mathcal{S})$ 上的复测度。证明若 $\nu\perp\mu$，则
> $$|\nu+\mu|=|\nu|+|\mu|\qquad\text{且}\qquad \|\nu+\mu\|=\|\nu\|+\|\mu\|.$$
>
> > [!success]- 答案
> > 取不交的 $A,B$ 覆盖 $X$，使 $\nu$ 活在 $A$、$\mu$ 活在 $B$。设 $E_{1},\dots,E_{n}$ 是 $\mathcal{S}$ 中不交集合且 $\bigcup_{j}E_{j}\subseteq E$。则
> > $$\sum_{j}\big|(\nu+\mu)(E_{j})\big|=\sum_{j}\big|\nu(E_{j}\cap A)+\mu(E_{j}\cap B)\big|.$$
> > 注意 $\nu(E_{j})=\nu(E_{j}\cap A)$ 而 $\mu(E_{j})=\mu(E_{j}\cap B)$，且这两项分别落在「复平面上由 $\nu$ 与 $\mu$ 决定的区域」，**不能**直接说它们同向。正确的做法是对**不交的**两块分别求和：
> > $$\sum_{j}\big|\nu(E_{j})\big|\le|\nu|(E),\qquad \sum_{j}\big|\mu(E_{j})\big|\le|\mu|(E).$$
> > 但我们需要的是**等式** $|\nu+\mu|=|\nu|+|\mu|$。关键观察：把候选族拆成两族 $\{E_{j}\cap A\}$ 与 $\{E_{j}\cap B\}$ 后，它们仍是 $E$ 内的不交族，且
> > $$\sum_{j}\big|(\nu+\mu)(E_{j})\big|\le\sum_{j}\big|\nu(E_{j}\cap A)\big|+\sum_{j}\big|\mu(E_{j}\cap B)\big|\le|\nu|(E)+|\mu|(E).$$
> > 取 sup 得 $|\nu+\mu|(E)\le(|\nu|+|\mu|)(E)$。
> >
> > 反向：给定 $E$ 内的不交族 $\{F_{j}\}$ 与 $\{G_{j}\}$（分别用于 $\nu$ 与 $\mu$），把两族都交上 $A$ 或 $B$ 后合并为一个不交族 $\{F_{j}\cap A\}\cup\{G_{j}\cap B\}$（它们两两不交，因为 $A\cap B=\varnothing$），于是
> > $$\sum_{j}\big|\nu(F_{j})\big|+\sum_{j}\big|\mu(G_{j})\big|=\sum_{j}\big|(\nu+\mu)(F_{j}\cap A)\big|+\sum_{j}\big|(\nu+\mu)(G_{j}\cap B)\big|\le|\nu+\mu|(E).$$
> > 对两族分别取 sup 得 $(|\nu|+|\mu|)(E)\le|\nu+\mu|(E)$。合并即得逐集合等式。
> >
> > 取 $E=X$ 即得 $\|\nu+\mu\|=\|\nu\|+\|\mu\|$。$\blacksquare$
> >
> > **意义**：这条说明 $\mathcal{M}_{\mathbb{F}}(\mathcal{S})$ 的全变差范数在「奇异方向」上是**严格可加的**，与 $\ell^{1}$ 的行为一致（$\ell^{1}$ 的范数在支集不交时严格可加）。这是 $\|\cdot\|$ 不来自内积的又一个证据（对比平行四边形恒等式）。

> [!question] 习题 9B.5
> 设 $\nu,\mu$ 是有限（非负）测度（或复测度）。证明
> $$\nu\perp\mu\iff\|\nu-\mu\|=\|\nu\|+\|\mu\|.$$
>
> > [!success]- 答案（要点）
> > **（$\Rightarrow$）** 直接由习题 9B.4（把 $\mu$ 换成 $-\mu$，注意 $|-\mu|=|\mu|$）。
> >
> > **（$\Leftarrow$）** 设 $\|\nu-\mu\|=\|\nu\|+\|\mu\|$。在 $X$ 上取分划 $\{A,B\}$ 见证「$\nu-\mu$ 的质量主要在 $A$、$-\nu-\mu$…」——更干净的证法：由 9.10 与 Jordan 分解，若 $\nu,\mu\ge0$ 有限，则
> > $$|\nu-\mu|=(\nu-\mu)^{+}+(\mu-\nu)^{+},$$
> > 且 $(\nu-\mu)^{+}\le\nu$、$(\mu-\nu)^{+}\le\mu$。于是
> > $$\|\nu-\mu\|=\int(\nu-\mu)^{+}d\lambda+\int(\mu-\nu)^{+}d\lambda\le\nu(X)+\mu(X)=\|\nu\|+\|\mu\|,$$
> > 等号成立当且仅当 $(\nu-\mu)^{+}=\nu$ 且 $(\mu-\nu)^{+}=\mu$，即在 $\nu$ 的正质量处 $\mu$ 为零、在 $\mu$ 的正质量处 $\nu$ 为零。令 $A=\{x:d\nu/d\lambda>0\}$、$B=X\setminus A$，则 $\nu$ 活在 $A$、$\mu$ 活在 $B$，故 $\nu\perp\mu$。$\blacksquare$

> [!question] 习题 9B.6
> 设 $\mu$ 是可测空间 $(X,\mathcal{S})$ 上的复测度或（非负）测度。证明
> $$\{\nu\in\mathcal{M}_{\mathbb{F}}(\mathcal{S}):\nu\perp\mu\}$$
> 是 $\mathcal{M}_{\mathbb{F}}(\mathcal{S})$ 的闭子空间。
>
> > [!success]- 答案（要点）
> > **子空间**：设 $\nu_{1}\perp\mu$ 与 $\nu_{2}\perp\mu$，分别有见证 $(A_{1},B_{1})$ 与 $(A_{2},B_{2})$（$\nu_{j}$ 活在 $A_{j}$、$\mu$ 在 $A_{j}$ 上为零）。令 $A=A_{1}\cap A_{2}$、$B=X\setminus A$。则 $\mu(A)\le\mu(A_{1})=0$，且 $\nu_{1}$ 在 $B$ 的一切可测子集上为零（因为 $B\subseteq B_{1}$，而 $\nu_{1}$ 活在 $A_{1}$ 上）。于是对 $E\subseteq B$，$(\nu_{1}+\nu_{2})(E)=0$，故 $\nu_{1}+\nu_{2}$ 活在 $A$ 上，与 $\mu$ 奇异。数乘显然。
> >
> > **闭**：设 $\nu_{j}\perp\mu$、$\|\nu_{j}-\nu\|\to0$。不失一般性设每个 $\nu_{j}$ 的见证集是同一个 $\mu$-零集 $A_{0}$（否则令 $A_{0}=\bigcup_{j}A_{j}$，仍 $\mu(A_{0})=0$，而每个 $\nu_{j}$ 在 $X\setminus A_{0}\subseteq X\setminus A_{j}$ 上仍为零）。设 $E\subseteq X\setminus A_{0}$ 可测。对每个 $j$ 有 $\nu_{j}(E)=0$，而
> > $$|\nu(E)|=|\nu(E)-\nu_{j}(E)|\le\|\nu-\nu_{j}\|\to0,$$
> > 故 $\nu(E)=0$。即 $\nu$ 在 $X\setminus A_{0}$ 的一切可测子集上为零，故 $\nu$ 活在 $A_{0}$ 上，而 $\mu(A_{0})=0$，于是 $\nu\perp\mu$。$\blacksquare$

> [!question] 习题 9B.7（Cantor 测度）
> 用 Cantor 集证明：存在 $(\mathbb{R},\mathcal{B})$ 上的（非负）测度 $\nu$ 使 $\nu\perp\lambda$、$\nu(\mathbb{R})\neq0$，但 $\nu(\{x\})=0$ 对每个 $x\in\mathbb{R}$；这里 $\lambda$ 是 Borel 子集 σ-代数 $\mathcal{B}$ 上的 Lebesgue 测度。
> （例 9.29 第二个例子不提供所需行为，因为那里 $\nu(\{r_{k}\})\neq0$ 对所有满足 $w_{k}\neq0$ 的 $k$ 成立。）
>
> > [!success]- 答案
> > 取标准的**Cantor 测度**（也叫 Cantor–Lebesgue 测度）。构造：令 $C_{0}=[0,1]$，$C_{n+1}$ 由 $C_{n}$ 的每个连通分支去掉中间三分之一得到，$C=\bigcap_{n}C_{n}$ 是 Cantor 集。定义一个 Borel 测度 $\nu$ 为「在 $C_{n}$ 的每个长度为 $3^{-n}$ 的分支上均匀分配质量 $2^{-n}$」的弱极限。等价地：把 $x\in[0,1]$ 展成三进制 $x=\sum_{k}2b_{k}3^{-k}$（$b_{k}\in\{0,1\}$），令 $\nu$ 为「$(b_{k})$ 是独立公平 Bernoulli 序列」时 $x$ 的分布。则
> > - $\nu(\mathbb{R})=\nu([0,1])=1\neq0$；
> > - $\nu(\{x\})=0$ 对每个 $x$：单个点对应一个确定的 $(b_{k})$ 序列，概率为零；
> > - $\nu(C)=1$ 而 $\lambda(C)=0$。
> >
> > 由最后一条，$\lambda$ 的零集 $C$ 承载了 $\nu$ 的全部质量，即 $\nu$ 活在 $C$ 上、$\lambda$ 活在 $\mathbb{R}\setminus C$ 上（因为 $\lambda(C)=0$ 故 $\lambda(E)=\lambda(E\setminus C)$）。按定义 9.28，$\nu\perp\lambda$。$\blacksquare$
> >
> > **为什么这个例子重要**：它说明「奇异」与「有原子」是两件独立的事。奇异测度可以完全没有原子（$\nu(\{x\})=0$），却仍与 $\lambda$ 完全分离。在图形学里，这一类的对应物是「支集在分形集上的光传输」（例如粗糙表面的多重散射在某些极限下），而不是简单的点光源。

> [!question] 习题 9B.8
> 设 $\nu$ 是可测空间 $(X,\mathcal{S})$ 上的实测度。证明
> $$\nu^{+}(E)=\sup\{\nu(D):D\in\mathcal{S},\ D\subseteq E\},\qquad \nu^{-}(E)=-\inf\{\nu(D):D\in\mathcal{S},\ D\subseteq E\}.$$
>
> > [!success]- 答案（要点）
> > 取 Hahn 分解 $X=A\cup B$，则 $\nu^{+}(E)=\nu(E\cap A)$、$\nu^{-}(E)=-\nu(E\cap B)$。
> >
> > **第一式**：对任意 $D\subseteq E$，$\nu(D)=\nu(D\cap A)+\nu(D\cap B)\le\nu(D\cap A)\le\nu(E\cap A)=\nu^{+}(E)$（第二个不等号用 $D\cap A\subseteq E\cap A$ 与 $\nu^{+}\ge0$ 的单调性）。故 $\sup\le\nu^{+}(E)$；取 $D=E\cap A$ 得等号。
> >
> > **第二式**：对任意 $D\subseteq E$，$\nu(D)\ge\nu(D\cap B)\ge\nu(E\cap B)=-\nu^{-}(E)$，故 $\inf\ge-\nu^{-}(E)$；取 $D=E\cap B$ 得等号。$\blacksquare$
> >
> > **意义**：这两个公式给出 $\nu^{\pm}$ 的**不依赖 Hahn 分解**的定义，从而把「Hahn 分解的不唯一性」与「$\nu^{\pm}$ 的唯一性」这两件事彻底分开。

> [!question] 习题 9B.9
> 设 $\mu$ 是可测空间 $(X,\mathcal{S})$ 上的有限（非负）测度，$h$ 是 $L^{1}(\mu)$ 中的非负函数。于是 $h\,d\mu\ll\mu$。求 $h$ 上的一个合理条件，使之等价于 $d\mu\ll h\,d\mu$。
>
> > [!success]- 答案
> > 条件是：**$h(x)>0$ 对 $\mu$-几乎每个 $x\in X$ 成立**。
> >
> > **（$\Leftarrow$）** 设 $h>0$ $\mu$-a.e.。若 $(h\,d\mu)(E)=\int_{E}h\,d\mu=0$，则 $h=0$ $\mu$-a.e. 于 $E$，而 $h>0$ $\mu$-a.e. 于 $X$，故 $\mu(E)=0$。这证明了 $\mu\ll h\,d\mu$。
> >
> > **（$\Rightarrow$）** 设 $\mu\ll h\,d\mu$。令 $Z=\{x:h(x)=0\}$。则 $(h\,d\mu)(Z)=\int_{Z}h\,d\mu=0$，故由 $\mu\ll h\,d\mu$ 得 $\mu(Z)=0$，即 $h>0$ $\mu$-a.e.。$\blacksquare$
> >
> > **术语**：这个条件说 $h\,d\mu$ 与 $\mu$ **等价**（等价测度 = 互相绝对连续）。在图形学里，$h$ 扮演「概率密度」的角色，条件 $h>0$ a.e. 正是 **重要性采样必须覆盖整个支集** 的严格表述：若某个区域 $h=0$ 而 $\mu$ 在那里不为零，那么用 $h$ 采样永远采不到那块，估计量就有系统性偏差，且 $\mu\ll h\,d\mu$ 失效（无法用 $\frac{d\mu}{dh\,d\mu}$ 做重加权修正）。

> [!question] 习题 9B.10
> 设 $\mu$ 是可测空间 $(X,\mathcal{S})$ 上的（非负）测度，$\nu$ 是 $(X,\mathcal{S})$ 上的复测度。证明下列条件等价：
> (a) $\nu\ll\mu$；(b) $|\nu|\ll\mu$；(c) $\operatorname{Re}\nu\ll\mu$ 且 $\operatorname{Im}\nu\ll\mu$。
>
> > [!success]- 答案（要点）
> > **(a)$\Rightarrow$(b)**：设 $\mu(E)=0$。由 $\nu\ll\mu$ 得 $\nu$ 在 $E$ 的一切可测子集上为零（因为每个子集也是 $\mu$-零集）。由 501 篇 9A-2 的例 (iii)，$|\nu|(E)=0$。
> >
> > **(b)$\Rightarrow$(a)**：由 $|\nu(E)|\le|\nu|(E)$，$|\nu|(E)=0$ 蕴涵 $\nu(E)=0$。
> >
> > **(a)$\Leftrightarrow$(c)**：$\nu(E)=0\iff\operatorname{Re}\nu(E)=\operatorname{Im}\nu(E)=0$（复数等于零的充要条件）。$\blacksquare$

> [!question] 习题 9B.11
> 设 $\mu$ 是可测空间 $(X,\mathcal{S})$ 上的（非负）测度，$\nu$ 是 $(X,\mathcal{S})$ 上的实测度。证明
> $$\nu\ll\mu\iff\nu^{+}\ll\mu\ \text{且}\ \nu^{-}\ll\mu.$$
>
> > [!success]- 答案（要点）
> > **（$\Leftarrow$）** $\nu=\nu^{+}-\nu^{-}$，两个关于 $\mu$ 绝对连续的实测度之差仍绝对连续：若 $\mu(E)=0$ 则 $\nu^{+}(E)=\nu^{-}(E)=0$，故 $\nu(E)=0$。
> >
> > **（$\Rightarrow$）** 设 $\nu\ll\mu$ 且 $\mu(E)=0$。则对 $E$ 的任意可测子集 $D$ 有 $\mu(D)=0$，故 $\nu(D)=0$。由习题 9B.8，$\nu^{+}(E)=\sup_{D\subseteq E}\nu(D)=0$、$\nu^{-}(E)=-\inf_{D\subseteq E}\nu(D)=0$。$\blacksquare$

> [!question] 习题 9B.12
> 设 $\mu$ 是可测空间 $(X,\mathcal{S})$ 上的（非负）测度。证明
> $$\{\nu\in\mathcal{M}_{\mathbb{F}}(\mathcal{S}):\nu\ll\mu\}$$
> 是 $\mathcal{M}_{\mathbb{F}}(\mathcal{S})$ 的闭子空间。
>
> > [!success]- 答案（要点）
> > **子空间**：$\nu_{1}\ll\mu$、$\nu_{2}\ll\mu$ $\Rightarrow$ $\nu_{1}+\nu_{2}\ll\mu$（若 $\mu(E)=0$ 则两者在 $E$ 上为零）；$\alpha\nu_{1}\ll\mu$ 显然。
> >
> > **闭**：设 $\nu_{j}\ll\mu$、$\|\nu_{j}-\nu\|\to0$。设 $\mu(E)=0$。则对每个 $j$，$\nu_{j}(E)=0$，且
> > $$|\nu(E)|=|\nu(E)-\nu_{j}(E)|\le\|\nu-\nu_{j}\|\to0,$$
> > 故 $\nu(E)=0$。即 $\nu\ll\mu$。$\blacksquare$
> >
> > **与习题 9A.6 的关系**：$\{h\,d\mu:h\in L^{1}(\mu)\}$ 也是闭子空间（9A.6）。由 Radon–Nikodym 定理（在 $\mu$ σ-有限时）两者**相等**，所以 9B.12 与 9A.6 在 σ-有限情形下是同一个结论的两种说法。这也解释了为什么 σ-有限假设在 9.36 中不可去：去掉它，两个闭子空间可能不相等（习题 9B.13）。

## 9B-4 三条分解定理的关系与一个算例

在进入图形学视角前，先把三个分解的位置摆清楚。它们回答的是三个不同层次的问题：

```mermaid
graph TD
  A["给定实测度 ν"] --> B["Hahn 分解 9.23<br/>X = A ⊔ B<br/>A 上处处 ≥0，B 上处处 ≤0"]
  B --> C["Jordan 分解 9.30<br/>ν = ν⁺ − ν⁻<br/>|ν| = ν⁺ + ν⁻，且 ν⁺ ⊥ ν⁻"]
  C --> D["绝对连续 / 奇异 9.28, 9.32<br/>两个测度之间的关系"]
  D --> E["Lebesgue 分解 9.35<br/>ν = ν_a + ν_s<br/>ν_a ≪ μ，ν_s ⊥ μ"]
  E --> F["Radon–Nikodym 9.36<br/>ν_a = h dμ"]
```

要点：

1. **Hahn → Jordan 是「空间的分解 → 测度的分解」。** 一旦有了 $A,B$，$\nu^{+}(E)=\nu(E\cap A)$ 与 $\nu^{-}(E)=-\nu(E\cap B)$ 就自动是测度，且自动奇异。这一步没有任何分析难度，全部难度在 9.23。
2. **Jordan 唯一，Hahn 不唯一。** 原因：Hahn 分解可以搬运 $|\nu|$-零集，而 $\nu^{\pm}$ 作为测度对这些搬运不敏感（它们在零集上取值为零）。
3. **Lebesgue 分解与 Jordan 分解是正交的两件事。** Jordan 分解的是「一个测度的符号」，Lebesgue 分解的是「两个测度的相对位置」。二者可以叠加：任何复测度可先做 Lebesgue 分解，再对 $\nu_{a}$ 与 $\nu_{s}$ 各做 Jordan 分解（若它们是实测度）。
4. **绝对连续与奇异是「互补的两极」。** 9.34 说两极的交只有零；9.35 说任何测度都是两极之和。这与「向量分解为平行分量 + 垂直分量」是同一种结构，只不过这里的「投影」是由 $\mu$ 决定的。

> [!example] 算例：把三条分解全部算一遍
> 取 $X=[-2,2]$、$\mathcal{S}$ 为 Borel σ-代数、$\lambda$ 为 Lebesgue 测度。定义
> $$\nu(E)=\int_{E}h\,d\lambda+w\cdot\delta_{1}(E),\qquad h(x)=\begin{cases}x+1, & x\in[-1,1],\\ 0,&\text{否则},\end{cases}$$
> 其中 $w=3$、$\delta_{1}$ 是 $1$ 处的点质量。则 $\nu$ 是 $(\mathbb{R},\mathcal{B})$ 上的实测度（两个实测度之和），且 $\nu([-2,2])=\int_{-1}^{1}(x+1)dx+3=2+3=5$。
>
> **(a) Hahn 分解。** 密度的符号：$h(x)\ge0$ 当 $x\in[-1,1]$（因为 $x+1\ge0$），$h=0$ 在 $[-2,-1)\cup(1,2]$。点质量在 $x=1$ 处为正。故取
> $$A=[-1,2],\qquad B=[-2,-1).$$
> 验证：$E\subseteq A$ 时 $\nu(E)=\int_{E}h\,d\lambda+w\delta_{1}(E)\ge0$（$h\ge0$ 于 $A$，且 $w>0$）；$E\subseteq B$ 时 $h=0$ 于 $B$ 且 $1\notin B$，故 $\nu(E)=0\le0$。满足 9.23 的三条。
>
> **(b) Jordan 分解。**
> $$\nu^{+}(E)=\nu(E\cap A)=\int_{E\cap[-1,1]}(x+1)\,d\lambda+3\delta_{1}(E),\qquad \nu^{-}(E)=-\nu(E\cap B)=0.$$
> 于是 $\nu=\nu^{+}-\nu^{-}=\nu^{+}$，即 $\nu$ 本身已经是非负的（本例特意让密度非负），Jordan 分解退化为 $\nu^{-}=0$。此时 $|\nu|=\nu^{+}+\nu^{-}=\nu$。**这正是 501 篇 9A-2 例 (ii) 的逆向确认**：非负测度满足 $|\nu|=\nu$。
>
> 为看到非平凡情形，把 $h$ 改成 $h(x)=x$（在 $[-1,1]$ 上）。则 $A=[0,2]$、$B=[-2,0)$，且
> $$\nu^{+}(E)=\int_{E\cap[0,1]}x\,d\lambda+3\delta_{1}(E),\qquad \nu^{-}(E)=\int_{E\cap[-1,0)}(-x)\,d\lambda,$$
> $$|\nu|(E)=\int_{E\cap[-1,1]}|x|\,d\lambda+3\delta_{1}(E).$$
> 注意 $|\nu|$ 不是 $\nu$ 的「绝对值」逐点取模那么随便——它等于 $\nu^{+}+\nu^{-}$，把两块的质量**相加**，正是 501 篇 9.10 的结论（$d|\nu|=|h|\,d\lambda$ 加上点质量的绝对质量）。
>
> **(c) Lebesgue 分解（关于 $\mu=\lambda$）。** 密度的部分显然绝对连续；点质量 $3\delta_{1}$ 与 $\lambda$ 奇异（$\lambda(\{1\})=0$ 但 $\delta_{1}(\{1\})=1$）。故
> $$\nu_{a}=h\,d\lambda,\qquad \nu_{s}=3\delta_{1},\qquad B_{\text{Leb}}=\{1\}.$$
> 对照 9.35 的构造：$b=\sup\{|\nu|(B):\lambda(B)=0\}$。所有 $\lambda$-零集的 $|\nu|$-测度中，最大者显然由含 $1$ 的零集取得，值 $b=3$。取 $B_{k}=\{1\}$ 即达。于是 $B=\{1\}$、$A=[-2,2]\setminus\{1\}$，与上面一致。
>
> **本例的教学价值**：三条分解在同一个对象上各司其职，且互相校验。特别是 (c) 中 $b$ 的可达性一目了然（点质量给出精确的 $\sup$），而 9.35 的证明之所以要取可数并，是为了处理「$\sup$ 不可达」的一般情形（例如奇异部分支集在 Cantor 集上时，需要一列零集逼近）。

## 图形学视角

> [!tip] 核心对应：Lebesgue 分解 = 「连续 BRDF 部分」+「奇异（delta）部分」
> 渲染方程写成测度形式才正确：
> $$L_{o}(x,\omega_{o})=\int_{\Omega}L_{i}(x,\omega_{i})\,f_{r}(x,\omega_{i},\omega_{o})\,\cos\theta_{i}\,d\sigma(\omega_{i})+\underbrace{\int_{\Omega}L_{i}\,\delta_{\omega_{r}}(\omega_{i})\,d\sigma(\omega_{i})}_{\text{镜面项}}.$$
> 这里 $d\sigma$ 是半球上的立体角测度。**9.35 说的是**：给定参考测度 $\sigma$，任何光传输测度 $\nu$ 都能唯一写成
> $$\nu=\underbrace{\nu_{a}}_{\ll\sigma}+\underbrace{\nu_{s}}_{\perp\sigma}.$$
> 而这两半在渲染里各有一个名字、各有一套算法。

### 1. $\nu_{a}$ = 「有密度的部分」，$\nu_{s}$ = 「delta 部分」

- **$\nu_{a}\ll\sigma$**：这部分关于立体角测度绝对连续，因此**有 Radon–Nikodym 导数** $f=\frac{d\nu_{a}}{d\sigma}$。这个 $f$ 就是你代码里写的 `brdf`。Lambertian、Phong、GGX、Beckmann——所有有「函数形式」的 BRDF 部属于这一半。它们可以用 pdf 采样，可以做 MIS，可以做 denoiser。
- **$\nu_{s}\perp\sigma$**：这部分与立体角测度奇异。典型例子：**完美镜面**（$\delta$ 函数）、**点光源**、**方向光**、**理想折射**。它们的「BRDF」不是函数，$\frac{d\nu_{s}}{d\sigma}$ 不存在（形式上是 $\delta$ 分布，但 $\delta$ 不在 $L^{1}(\sigma)$ 里）。所以**
  你无法用 pdf 采样一个 delta**——不是数值技巧问题，是数学上不存在。

这就是 9.35 的构造 $B=\bigcup_{k}B_{k}$ 的物理含义：$B$ 是「$\sigma$-零集」的并，而点光源（立体角测度为零的方向）与镜面方向正是这样的零集。渲染器把 $B$ 上的质量单独提出来，用**显式的确定性求值**（NEE、specular bounce）处理，把 $A=X\setminus B$ 上的质量交给**随机采样**。这个「显式 + 随机」的分工，就是 Lebesgue 分解的工程实现。

> [!warning] 「delta 光源为什么不能用 pdf 表示」的严格理由
> 设点光源在方向 $\omega_{L}$ 上发光，其辐射亮度测度是 $c\,\delta_{\omega_{L}}$。若存在密度 $h\in L^{1}(\sigma)$ 使 $c\,\delta_{\omega_{L}}=h\,d\sigma$，则对任意不含 $\omega_{L}$ 的 Borel 集 $E$ 有 $\int_{E}h\,d\sigma=0$，故 $h=0$ $\sigma$-a.e.；于是 $c\,\delta_{\omega_{L}}=0$，矛盾。
>
> 更结构性的说法：$c\,\delta_{\omega_{L}}\perp\sigma$ 而 $h\,d\sigma\ll\sigma$，由 9.34 二者的交只有零测度。**这就是为什么「给点光源一个 pdf」在数学上不可能**，只能在代码里用「按概率 $p$ 直接选这个光源」的离散分布来近似——而那个离散分布活在一个**不同的**测度空间上（对光源索引的计数测度），它关于计数测度**有**密度，这正是 9.36 在有密度时的应用。

### 2. Hahn 分解 = 「正贡献区域 / 负贡献区域」

在标准的正向渲染里所有量非负，Hahn 分解是平凡的（$A=X$、$B=\varnothing$）。但下列三种情形会出现真正的符号测度：

1. **差分渲染 / 重参数化（reparameterization）**：对像素滤波核求导、或对几何参数求导时，$\frac{\partial}{\partial\theta}\int f\,d\mu$ 里会出现负权重的测度项（尤其在使用边界项、或 divergence theorem 处理 discontinuous integrand 时）。
2. **控制变量法（control variates）**：估计量写成 $f-\hat{f}+\mathbb{E}\hat{f}$，差值部分天然带符号。
3. **双向路径追踪的 MIS 权重**：若使用了非标准的权重函数（例如某些「平衡启发式」的推广），在某些光路配置下权重可为负。

此时 Hahn 分解告诉你：**总是存在一个可测的划分，把场景分成「正贡献区」与「负贡献区」**。工程含义是：你可以把两块的累积缓冲分开（$+$ 缓冲与 $-$ 缓冲），各自跑 denoiser，最后相减。若不分开，denoiser 会把正负样本混在一起平滑，产生严重偏差（因为绝大多数 denoiser 的先验假设是「信号非负」）。

### 3. Jordan 分解 = 「正部缓冲 + 负部缓冲」，$|\nu|$ = 「绝对贡献总量」

$$\nu^{+}=\frac{|\nu|+\nu}{2},\qquad \nu^{-}=\frac{|\nu|-\nu}{2},\qquad |\nu|=\nu^{+}+\nu^{-}.$$

这三条式子在渲染管线里的对应一目了然：

| 数学对象 | 渲染中的量 |
|---|---|
| $\nu$ | 带符号的像素贡献（净值） |
| $\nu^{+}$ | 正贡献缓冲 |
| $\nu^{-}$ | 负贡献缓冲 |
| $|\nu|$ | 绝对贡献总量（用于自适应采样、误差估计、收敛判据） |
| $\nu^{+}\perp\nu^{-}$ | 两块缓冲的支集不交（同一点不会既正又负，除零集外） |

**最后一行「$\nu^{+}\perp\nu^{-}$」不是废话**：它保证了 $|\nu|=\nu^{+}+\nu^{-}$ 是**无抵消**的加法。若没有奇异性，$\nu^{+}$ 与 $\nu^{-}$ 可能在同一个集合上都非零，此时 $\nu^{+}+\nu^{-}\neq|\nu|$，而 501 篇里 $\|\nu\|=|\nu|(X)$ 的所有结论都会失效。

收敛判据的具体用法：像素的相对误差应写成
$$\text{err}=\frac{\||\nu_{\text{MC}}|-|\nu_{\text{ref}}|\|}{\|\nu_{\text{ref}}\|},$$
而不是用净值 $\nu_{\text{MC}}(X)-\nu_{\text{ref}}(X)$。后者可能因为正负抵消而虚假地小。这是 501 篇「$|\nu|(E)=0$ 当且仅当 $\nu$ 在 $E$ 的所有子集上为零」的工程版本。

### 4. Lebesgue 分解的唯一性 = 「为什么渲染器不会双重计数」

9.35 的唯一性证明用 9.34：若 $\nu_{1}+\nu_{2}=\nu_{1}'+\nu_{2}'$ 是两种分解，则 $\nu_{1}-\nu_{1}'=\nu_{2}'-\nu_{2}$ 既绝对连续又奇异，故为零。

工程含义：**「显式处理 delta + 随机采样连续部分」这个分工是唯一的。** 如果你同时用 NEE 处理了镜面方向又用 BSDF 采样采到了同一个方向，你会**双重计数**——这在实际代码里是经典 bug（例如把 delta 光源也当成有 pdf 的发光面加入光源列表）。数学上，这个 bug 的形态正是「把 $\nu_{s}$ 的一部分错放进 $\nu_{a}$」，而唯一性定理说这样的错误分解不存在，所以你的代码必然在某处违反了某个假设（通常是 pdf 在 delta 方向上取了非零值）。

### 5. 与 Radon–Nikodym 的衔接

9.35 只给出分解，没给出 $\nu_{a}$ 的**表达式**。下一章 9.36 补上：存在 $h\in L^{1}(\mu)$ 使 $d\nu_{a}=h\,d\mu$。于是
$$\nu=\underbrace{h\,d\mu}_{\text{连续部分}}+\underbrace{\nu_{s}}_{\text{delta 部分}},\qquad \frac{d\nu}{d\mu}=h\ \text{（形式记法，仅对}\ \nu_{a}\ \text{有意义）}.$$
渲染器里 `pdf`、`brdf` 这些「函数」全部只描述 $h$；而 $h$ 的存在性由 RN 定理保证。**没有 9.36，「概率密度」这个概念在数学上是悬空的。** 详见 [[503 Radon–Nikodym 定理]]。

## 自测

> [!question]- 自测 1：Hahn 分解与 Jordan 分解的关系是什么？能否互相推出？
> Hahn 分解把**空间**分成 $A\cup B$，Jordan 分解把**测度**分成 $\nu^{+}-\nu^{-}$。由 Hahn 分解立即可得 Jordan 分解（9.30 的证明就是如此）。反过来也能推（见 503 篇 9.41 后的评注）：若 $d\nu=h\,d|\nu|$ 且 $|h|=1$，取 $A=\{h=1\}$、$B=\{h=-1\}$ 就得 Hahn 分解。故两者等价。但**唯一性**只有 Jordan 分解有（Hahn 分解只在 $|\nu|$-零集意义下唯一）。

> [!question]- 自测 2：$a=\sup_{E}\nu(E)$ 与 $\nu^{+}(X)$ 是什么关系？为什么 9.23 的证明不能直接取到 $a$？
> 由习题 9B.8，$\nu^{+}(X)=\sup\{\nu(D):D\subseteq X\}=a$，两者相等。之所以不能直接取到，是因为 $\sup$ 只保证对每个 $\varepsilon$ 存在 $E$ 使 $\nu(E)>a-\varepsilon$，不保证存在 $E$ 使 $\nu(E)=a$。原书的处理是选 $A_{j}$ 使误差 $2^{-j}$，再用几何级数求和 + 单调极限（9.7(c)(d)）把「近似可达」升级为「精确可达」。

> [!question]- 自测 3：为什么 9.23 的递推要用 9.7(b)（加两减交）而不用可加性？
> 因为 $A_{k},A_{k+1},\dots$ 之间**可以重叠**，$\bigcup_{j\le n}A_{j}$ 与 $A_{n+1}$ 不交这个前提不成立。若强行把它当成不交并，会得到 $\nu\big(\bigcup_{j\le n+1}A_{j}\big)=\nu\big(\bigcup_{j\le n}A_{j}\big)+\nu(A_{n+1})$，这在重叠时**是错的**。9.7(b) 的正确形式是
> $$\nu(D\cup E)=\nu(D)+\nu(E)-\nu(D\cap E),$$
> 减掉的 $\nu(D\cap E)$ 用上界 $a$ 控制，正好给出需要的估计。

> [!question]- 自测 4：证明「$\nu\perp\mu$ 且 $\nu\ll\mu$ $\Rightarrow$ $\nu=0$」的核心三步是什么？
> 1. 奇异性给出 $\mu(E\cap A)=\mu\big((E\cap A)\cap B\big)=\mu(\varnothing)=0$；
> 2. 绝对连续性把这个零测性传给 $\nu$：$\mu(E\cap A)=0\Rightarrow\nu(E\cap A)=0$；
> 3. 奇异性又说 $\nu(E)=\nu(E\cap A)$，故 $\nu(E)=0$。
>
> 关键在第 2 步用了「$\mu$ 的零集」这个说法，而不是「$\nu$ 的零集」。若把 $\ll$ 的方向搞反（写成 $\mu\ll\nu$），整个论证失效。

> [!question]- 自测 5：9.35 中 $b=\sup\{|\nu|(B):\mu(B)=0\}$，为什么 $b$ 一定有限？为什么 $|\nu|(B)=b$ 一定成立？
> 有限性：$|\nu|(B)\le|\nu|(X)=\|\nu\|<\infty$（9.17）。
>
> 可达性：取 $B_{k}$ 使 $|\nu|(B_{k})\ge b-1/k$ 且 $\mu(B_{k})=0$，令 $B=\bigcup_{k}B_{k}$。则 $\mu(B)=0$，故 $|\nu|(B)\le b$；又 $B\supseteq B_{k}$ 故 $|\nu|(B)\ge b-1/k$ 对一切 $k$，取极限得 $|\nu|(B)\ge b$。两边夹得 $|\nu|(B)=b$。
>
> 注意这里**不需要**几何级数（对比 9.23）：因为 $1/k\to0$ 已经足够，且 $B$ 是直接取并、无需极限过程。

> [!question]- 自测 6：若 $\nu$ 是（非负）测度，9.35 的分解是什么样子？
> 由原书旁注，$\nu_{a}$ 与 $\nu_{s}$ 也都是（非负）测度。具体地：$\nu_{s}(E)=\nu(E\cap B)$ 其中 $B$ 是 $\mu$-零集，故 $\nu_{s}$ 就是「$\nu$ 限制在那个 $\mu$-零集上」的部分——这正是 Radon–Nikodym 定理证明中「奇异部分」的标准形态。图形学里对应的就是「点光源 / 镜面方向上的全部能量：$\sigma$ 看不见，但 $\nu$ 全在那里」。

## 关联

- [[501 全变差]] —— 本篇所有证明的工具箱：9.23 用 $\|\nu\|<\infty$（9.17）起手，9.30 的结论 $|\nu|=\nu^{+}+\nu^{-}$ 要用 9.10，9.35 要用 $|\nu|$ 是测度（9.11）来做 $|\nu|(B\cup E)=|\nu|(B)+|\nu|(E\setminus B)$。
- [[503 Radon–Nikodym 定理]] —— 9.35 拆出的 $\nu_{a}$ 立刻可以写成 $h\,d\mu$，这就是 9.36。而 9.36 又反过来给出 Hahn 分解的新证明（通过 9.41 的 $d\nu=h\,d|\nu|$）。三篇构成一个闭环。
- [[103 测度]] —— Jordan 分解的意义就在于「把符号测度化归到第 2 章的（非负）测度」，$\nu^{\pm}$ 都是标准的测度，可以直接用第 2、3 章的全部机器（单调收敛、控制收敛、乘积测度）。
- [[702 重要性采样与测度变换]] —— $\nu_{a}\ll\mu$ 是「能用 pdf 采样」的充要条件；$\nu_{s}\perp\mu$ 是「必须显式处理」的判据。这个二分是渲染器架构（NEE + BSDF sampling 分工）的数学根据。
- [[803 定理速查]] —— 9.23、9.24、9.28、9.29、9.30、9.32、9.33、9.34、9.35 的索引条目。
- [[804 术语表]] —— singular（奇异）、absolutely continuous（绝对连续）、Lebesgue decomposition（Lebesgue 分解）的词条。
