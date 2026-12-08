---
title: R^n 上的 Lebesgue 积分
chapter: Axler 5C
source: "Axler, Measure, Integration & Real Analysis, §5C, p.155–164"
tags:
  - 测度论
  - 乘积测度
  - R^n 积分
  - 卷三/乘积测度
prereq:
  - "[[401 乘积 σ-代数与单调类定理]]"
  - "[[402 乘积测度]]"
  - "[[403 Tonelli 与 Fubini]]"
  - "[[104 Lebesgue 测度]]"
next:
  - "[[501 全变差]]"
status: 译完
---

# R^n 上的 Lebesgue 积分

> [!abstract] 本篇讲什么
> §5C 把前两节抽象的乘积测度机器装到 $\mathbb{R}^{n}$ 上：先确定 $\mathbb{R}^{n}$ 的 Borel 结构（$\mathcal{B}_{m}\otimes\mathcal{B}_{n}=\mathcal{B}_{m+n}$，定理 5.39），再用归纳法定义 $n$ 维 Lebesgue 测度 $\lambda_{n}=\lambda_{n-1}\times\lambda_{1}$（定义 5.40）。
> 两个核心计算：伸缩律 $\lambda_{n}(tE)=t^{n}\lambda_{n}(E)$（5.41），与单位球体积 $\lambda_{n}(B_{n})=\dfrac{\pi^{n/2}}{\Gamma(n/2+1)}$（5.44，含完整推导与 Gamma 形式）。
> 最后用 Fubini 定理给出"混合偏导相等"的干净证明（5.48），并说明连续性假设为何不可省。
> 这一节是"体积""面积""概率密度"这些工程词汇第一次获得严格定义的地方。

## 0. 读前准备

1. **乘积 $\sigma$-代数与乘积测度**：$\mathcal{S}\otimes\mathcal{T}$ 是 $X\times Y$ 上含所有可测矩形 $A\times B$ 的最小 $\sigma$-代数；$\mu\times\nu$ 由 $(\mu\times\nu)(E)=\int_{X}\int_{Y}\chi_{E}\,d\nu\,d\mu$ 定义。见 [[401 乘积 σ-代数与单调类定理]] 与 [[402 乘积测度]]。
2. **Tonelli 与 Fubini**：非负可测函数可无条件换序（Tonelli，5.28）；绝对可积时可换序（Fubini，5.32）。见 [[403 Tonelli 与 Fubini]]。本节 5.40 与 5.48 都直接用它们。
3. **单调类定理（5.17）**：若 $\mathcal{A}$ 是代数，则含 $\mathcal{A}$ 的最小 $\sigma$-代数等于含 $\mathcal{A}$ 的最小单调类。5.41 的证明是它最漂亮的应用之一。
4. **可测矩形的有限并构成代数（5.13）**：有限多个可测矩形之并可写成有限多个**不交**可测矩形之并。5.41 里用来把代数条件补齐。
5. **测度的单调极限（2.59、2.60）**：递增并的测度等于测度的极限；递减交在首项有限测度时同理。5.41 末尾与 5.44 都用。
6. **一维 Lebesgue 测度 $\lambda_{1}$**：$\lambda_{1}$ 是外测度在 Lebesgue 可测集上的限制，区间长度是它的基本值。见 [[104 Lebesgue 测度]]。

全篇约定：$m,n$ 是正整数。原文开头特别说明：定理 5.36 等陈述里本应写明"$m,n$ 为正整数"，但为行文简洁一律省略；本篇照此约定，凡出现 $m,n$ 均默认正整数。记号上，$\mathbb{R}^{n}$ 中的点写作 $x=(x_{1},\dots,x_{n})$；为与乘积测度的写法统一，常把 $\mathbb{R}^{n}$ 的点写成 $(x,y)$ 且 $x\in\mathbb{R}^{m}$、$y\in\mathbb{R}^{n}$。

## 5C-1 $\mathbb{R}^{n}$ 的记号：范数、开立方体、开集

先快速复习 $\mathbb{R}^{n}$ 的记号与关键概念。

$\mathbb{R}^{n}$ 是全体 $n$ 元实数组：
$$\mathbb{R}^{n}=\left\{(x_{1},\dots,x_{n}):x_{1},\dots,x_{n}\in\mathbb{R}\right\}.$$

函数 $\|\cdot\|_{\infty}:\mathbb{R}^{n}\to[0,\infty)$ 定义为
$$\left\|(x_{1},\dots,x_{n})\right\|_{\infty}=\max\left\{|x_{1}|,\dots,|x_{n}|\right\}.$$

对 $x\in\mathbb{R}^{n}$ 与 $\delta>0$，**边长 $2\delta$ 的开立方体**（open cube）$B(x,\delta)$ 定义为
$$B(x,\delta)=\left\{y\in\mathbb{R}^{n}:\left\|y-x\right\|_{\infty}<\delta\right\}.$$

若 $n=1$，开立方体就是有界开区间；若 $n=2$，也许叫"开正方形"更自然。但所有维数统一用"立方体"一词有个好处：不必为不同维数换词，而且后面所有关于覆盖、伸缩、体积的论证都能一字不改地跨维数搬用。注意 $B$ 在这里表示立方体而不是球，这是原文的记号选择，与通常的球记号冲突——本库沿用原文，真正的球在后文写作 $\{x:\|x\|_{2}<1\}$（即 $B_{n}$，定义 5.43）。

$\mathbb{R}^{n}$ 的子集 $G$ 称为**开集**（open），若对每个 $x\in G$ 存在 $\delta>0$ 使 $B(x,\delta)\subset G$。等价地说：$G$ 中每个元素都含于一个含于 $G$ 的开立方体之中。

关于开集的两条基本性质（原文直接列出，证明属于点集拓扑的常规练习）：

- $\mathbb{R}^{n}$ 的任意多个（有限或无限）开子集之并仍是开子集；
- $\mathbb{R}^{n}$ 的有限多个开子集之交仍是开子集。

$\mathbb{R}^{n}$ 的子集称为**闭集**（closed），若它在 $\mathbb{R}^{n}$ 中的补集是开集。集合 $A\subset\mathbb{R}^{n}$ 称为**有界**（bounded），若 $\sup\left\{\|a\|_{\infty}:a\in A\right\}<\infty$。

本节通篇采用下面这个约定：

$$\mathbb{R}^{m}\times\mathbb{R}^{n}\ \text{与}\ \mathbb{R}^{m+n}\ \text{等同视之}.$$

为什么需要这个约定？因为严格说来 $\mathbb{R}^{2}\times\mathbb{R}\ne\mathbb{R}^{3}$：两者含的对象不同。$\mathbb{R}^{2}\times\mathbb{R}$ 的元素是有序对，第一分量是 $\mathbb{R}^{2}$ 的元素、第二分量是实数，长成 $\left((x_{1},x_{2}),x_{3}\right)$ 的样子；而 $\mathbb{R}^{3}$ 的元素是三元实数组，长成 $(x_{1},x_{2},x_{3})$ 的样子。但我们可以按显然的方式把 $\left((x_{1},x_{2}),x_{3}\right)$ 与 $(x_{1},x_{2},x_{3})$ 等同起来，于是说 $\mathbb{R}^{2}\times\mathbb{R}$"等于"$\mathbb{R}^{3}$。更一般地，对 $\mathbb{R}^{m}\times\mathbb{R}^{n}$ 与 $\mathbb{R}^{m+n}$ 作这种自然的等同。

按这个约定，一个应当立刻验证的等式是：
$$B(x,\delta)\times B(y,\delta)=B\left((x,y),\delta\right)\qquad\forall x\in\mathbb{R}^{m},\,y\in\mathbb{R}^{n},\,\delta>0 .$$
验证只用最大范数的定义：$(u,v)\in B(x,\delta)\times B(y,\delta)$ 等价于 $\|u-x\|_{\infty}<\delta$ 且 $\|v-y\|_{\infty}<\delta$，而 $\|(u,v)-(x,y)\|_{\infty}=\max\{\|u-x\|_{\infty},\|v-y\|_{\infty}\}$，两者确实等价。这个等式是 5.36 的证明里唯一需要的东西。

## 5C-2 开集的乘积是开集（5.36）

> [!theorem] 定理 5.36（开集的乘积是开集 / product of open sets is open）
> 设 $G_{1}$ 是 $\mathbb{R}^{m}$ 的开子集，$G_{2}$ 是 $\mathbb{R}^{n}$ 的开子集。则 $G_{1}\times G_{2}$ 是 $\mathbb{R}^{m+n}$ 的开子集。

> [!proof]- 证明（5.36）
> 设 $(x,y)\in G_{1}\times G_{2}$。由 $G_{1}$ 开，存在以 $x$ 为心的 $\mathbb{R}^{m}$ 中开立方体 $D\subset G_{1}$；由 $G_{2}$ 开，存在以 $y$ 为心的 $\mathbb{R}^{n}$ 中开立方体 $E\subset G_{2}$。
>
> 把 $D$ 或 $E$ 中较大的那个缩小，可使两者边长相同（开立方体缩小时仍是以原心为心的开立方体，且仍含于原来的开集）。于是由 5C-1 末尾的等式，$D\times E$ 是 $\mathbb{R}^{m+n}$ 中以 $(x,y)$ 为心、含于 $G_{1}\times G_{2}$ 的开立方体。
>
> 我们证明了 $G_{1}\times G_{2}$ 中任一点都是某个含于 $G_{1}\times G_{2}$ 的开立方体的心，故 $G_{1}\times G_{2}$ 是 $\mathbb{R}^{m+n}$ 的开子集。 $\blacksquare$

"把两个立方体的边长调成一样"是这一步的全部技术内容。若不用立方体而用球，同样的做法也成立（取两个半径的较小者），但边长对齐的写法在最大范数下最省事——这也解释了原文为何偏爱 $\|\cdot\|_{\infty}$：它让乘积立方体恰好是立方体。

## 5C-3 Borel 集与 $\mathcal{B}_{n}$（定义 5.37）

> [!definition] 定义 5.37（Borel 集；$\mathcal{B}_{n}$ / Borel set; $\mathcal{B}_{n}$）
> - $\mathbb{R}^{n}$ 的 **Borel 子集**指含 $\mathbb{R}^{n}$ 全部开子集的最小 $\sigma$-代数中的元素。
> - $\mathbb{R}^{n}$ 的 Borel 子集构成的 $\sigma$-代数记作 $\mathcal{B}_{n}$。

当 $n=1$ 时，这个定义与先前（2.29）对 $\mathbb{R}$ 的 Borel 子集的定义一致——因为"含全部开集的最小 $\sigma$-代数"这个描述与维数无关。有了 $\mathcal{B}_{n}$，就可以谈"$\mathcal{B}_{n}$-可测函数"，也就是通常说的 Borel 可测函数；本篇之后的积分理论都在 $(\mathbb{R}^{n},\mathcal{B}_{n},\lambda_{n})$ 上进行。

回忆一维情形的一个事实：$\mathbb{R}$ 的子集是开集当且仅当它是可数多个**不交**开区间之并。下一个结果给出 $\mathbb{R}^{n}$ 中的类似结论，只是必须放弃"不交"这一条。

## 5C-4 开集是可数多个开立方体之并（5.38）

> [!theorem] 定理 5.38（开集是可数多个开立方体之并 / open sets are countable unions of open cubes）
> **(a)** $\mathbb{R}^{n}$ 的子集是 $\mathbb{R}^{n}$ 中的开集，当且仅当它是 $\mathbb{R}^{n}$ 中可数多个开立方体之并。
> **(b)** $\mathcal{B}_{n}$ 是 $\mathbb{R}^{n}$ 上含全部开立方体的最小 $\sigma$-代数。

> [!proof]- 证明（5.38）
> 先证 (a)；(a) 成立后 (b) 显然（因为"含全部开立方体的最小 $\sigma$-代数"若等于"含全部开集的最小 $\sigma$-代数"，就说明两类生成元生成同一个 $\sigma$-代数）。
>
> **一个方向。** 可数多个开立方体之并是开集——这一步留给读者作练习（事实上，**任意**多个开立方体之并都是开集，因为每个开立方体是开集，而任意并保持开性）。于是"可数并"显然是开集。
>
> **另一个方向。** 设 $G$ 是 $\mathbb{R}^{n}$ 的开子集。对每个 $x\in G$，存在以 $x$ 为心、含于 $G$ 的开立方体。于是可以取一个**更小**的立方体 $C_{x}$，使
> $$x\in C_{x}\subset G,$$
> 并且 $C_{x}$ 的心的所有坐标都是有理数、$C_{x}$ 的边长也是有理数。这样的 $C_{x}$ 存在：先取以 $x$ 为心、半径 $\delta$ 的立方体，再取一个中心坐标为有理数、边长 $\eta$ 为有理数且 $\eta<\delta$ 的小立方体，使它仍含于 $x$ 的那个立方体内（只需中心足够接近 $x$、$\eta$ 足够小）。
>
> 现在
> $$G=\bigcup_{x\in G}C_{x},$$
> 因为每个 $x$ 都含于对应的 $C_{x}$ 而每个 $C_{x}\subset G$。然而，**中心坐标全为有理数、边长为有理数**的立方体只有可数多个（$\mathbb{Q}^{n}\times\mathbb{Q}$ 是可数的）。不同的 $x$ 可能给出同一个 $C_{x}$，去重之后仍只有可数多个。故 $G$ 是可数多个开立方体之并。 $\blacksquare$

这个证明是"用可数稠密子集穷举覆盖"的标准范式，与 $\mathbb{R}$ 中"开集 = 可数不交开区间之并"的证明同构，区别只在于高维时无法保证不交。**"有理中心 + 有理边长"是可数化的关键**：几何对象（立方体）有连续多个参数，但只取有理参数就只剩可数多个，而稠密性保证每个点仍能被覆盖。这个技巧在本节后面会以另一种形式再出现（5.39 的证明用 $\sigma$-代数而不是覆盖）。

## 5C-5 Borel 结构的乘积法则（5.39）

下一个结果说：不同维数的 Borel 集族能"漂亮地拼在一起"。

> [!theorem] 定理 5.39（$\mathbb{R}^{m}$ 与 $\mathbb{R}^{n}$ 的 Borel 集的乘积 / product of the Borel subsets of $\mathbb{R}^{m}$ and $\mathbb{R}^{n}$）
> $$\mathcal{B}_{m}\otimes\mathcal{B}_{n}=\mathcal{B}_{m+n}.$$

> [!proof]- 证明（5.39）
> **第一步（$\mathcal{B}_{m+n}\subset\mathcal{B}_{m}\otimes\mathcal{B}_{n}$）。** 设 $E$ 是 $\mathbb{R}^{m+n}$ 中的开立方体。由 5C-1，$E$ 是 $\mathbb{R}^{m}$ 中一个开立方体与 $\mathbb{R}^{n}$ 中一个开立方体之积，故 $E\in\mathcal{B}_{m}\otimes\mathcal{B}_{n}$（可测矩形属于乘积 $\sigma$-代数）。于是"含 $\mathbb{R}^{m+n}$ 全部开立方体的最小 $\sigma$-代数"含于 $\mathcal{B}_{m}\otimes\mathcal{B}_{n}$，而由 5.38(b) 后者正是 $\mathcal{B}_{m+n}$，故
> $$\mathcal{B}_{m+n}\subset\mathcal{B}_{m}\otimes\mathcal{B}_{n}.$$
>
> **第二步（先证一个中间结论）。** 我们证明：**若 $A\in\mathcal{B}_{m}$ 且 $G$ 是 $\mathbb{R}^{n}$ 的开子集，则 $A\times G\in\mathcal{B}_{m+n}$。**
>
> 暂时固定 $\mathbb{R}^{n}$ 中的开集 $G$，令
> $$\mathcal{E}=\left\{A\subset\mathbb{R}^{m}:A\times G\in\mathcal{B}_{m+n}\right\}.$$
> 则 $\mathcal{E}$ 含 $\mathbb{R}^{m}$ 的每个开子集——这由 5.36 推出（$A$ 开、$G$ 开 $\Rightarrow A\times G$ 开 $\Rightarrow$ 属于 $\mathcal{B}_{m+n}$）。
>
> $\mathcal{E}$ 对可数并封闭，因为
> $$\left(\bigcup_{k=1}^{\infty}A_{k}\right)\times G=\bigcup_{k=1}^{\infty}\left(A_{k}\times G\right)\in\mathcal{B}_{m+n}.$$
>
> $\mathcal{E}$ 对取补封闭，因为
> $$\left(\mathbb{R}^{m}\setminus A\right)\times G=\left(\left(\mathbb{R}^{m}\times\mathbb{R}^{n}\right)\setminus\left(A\times G\right)\right)\cap\left(\mathbb{R}^{m}\times G\right).$$
> 右端是"一个 $\mathcal{B}_{m+n}$ 中集合与另一个 $\mathcal{B}_{m+n}$ 中集合（即 $\mathbb{R}^{m}\times G$，由 $A=\mathbb{R}^{m}$ 属 $\mathcal{E}$）之交"，仍在 $\mathcal{B}_{m+n}$ 中。
>
> 于是 $\mathcal{E}$ 是 $\mathbb{R}^{m}$ 上含全部开子集的 $\sigma$-代数，故 $\mathcal{B}_{m}\subset\mathcal{E}$。这正是不等式方向的结论：$A\in\mathcal{B}_{m}$、$G\subset\mathbb{R}^{n}$ 开 $\Rightarrow A\times G\in\mathcal{B}_{m+n}$。
>
> **第三步（换成 $\sigma$-代数一侧）。** 现在暂时固定 $A\in\mathcal{B}_{m}$，令
> $$\mathcal{F}=\left\{B\subset\mathbb{R}^{n}:A\times B\in\mathcal{B}_{m+n}\right\}.$$
> 由第二步，$\mathcal{F}$ 含 $\mathbb{R}^{n}$ 的每个开子集。与上段完全同样的论证（可数并、取补都保持"$A\times\cdot$"落在 $\mathcal{B}_{m+n}$ 里）说明 $\mathcal{F}$ 是 $\sigma$-代数。故 $\mathcal{B}_{n}\subset\mathcal{F}$。即：若 $A\in\mathcal{B}_{m}$、$B\in\mathcal{B}_{n}$，则 $A\times B\in\mathcal{B}_{m+n}$。
>
> **第四步（收尾）。** 第三步说明所有可测矩形（$A\in\mathcal{B}_{m}$、$B\in\mathcal{B}_{n}$）都在 $\mathcal{B}_{m+n}$ 中，于是含它们的最小 $\sigma$-代数 $\mathcal{B}_{m}\otimes\mathcal{B}_{n}$ 含于 $\mathcal{B}_{m+n}$。结合第一步得相等。 $\blacksquare$

**关于证明结构的两点说明。** 其一，"先固定一个、再对另一个用 $\sigma$-代数生成"是证明乘积 $\sigma$-代数等式的标准套路：定理 5.39、[[401 乘积 σ-代数与单调类定理]] 中的单调类定理、以及 5.41 的单调类论证，骨架完全一样。其二，第二步与第三步的论证并非完全对称：第二步固定的是**开集** $G$，第三步固定的是 **Borel 集** $A$。顺序不能颠倒，因为第一步给出的信息只够处理"开 $\times$ 开"，必须先用它把一侧升到 $\sigma$-代数，再升另一侧。

**结合律。** 5.39 有一个漂亮的推论。设 $m,n,p$ 为正整数，两次使用 5.39 得
$$\left(\mathcal{B}_{m}\otimes\mathcal{B}_{n}\right)\otimes\mathcal{B}_{p}=\mathcal{B}_{m+n}\otimes\mathcal{B}_{p}=\mathcal{B}_{m+n+p},$$
再两次使用 5.39 得
$$\mathcal{B}_{m}\otimes\left(\mathcal{B}_{n}\otimes\mathcal{B}_{p}\right)=\mathcal{B}_{m}\otimes\mathcal{B}_{n+p}=\mathcal{B}_{m+n+p}.$$
于是
$$\left(\mathcal{B}_{m}\otimes\mathcal{B}_{n}\right)\otimes\mathcal{B}_{p}=\mathcal{B}_{m}\otimes\left(\mathcal{B}_{n}\otimes\mathcal{B}_{p}\right),$$
即取三个以上 Borel $\sigma$-代数的乘积时可以省掉括号。更一般地，可以直接把 $\mathcal{B}_{m}\otimes\mathcal{B}_{n}\otimes\mathcal{B}_{p}$ 定义为 $\mathbb{R}^{m+n+p}$ 上含
$$\left\{A\times B\times C:A\in\mathcal{B}_{m},\,B\in\mathcal{B}_{n},\,C\in\mathcal{B}_{p}\right\}$$
的最小 $\sigma$-代数，得到的仍是同一个 $\sigma$-代数（习题 5C.3）。这条结合律是后面"$\lambda_{n}=\lambda_{n-1}\times\lambda_{1}$ 与 $\lambda_{n}=\lambda_{j}\times\lambda_{k}$ 给出同一个测度"的技术前提。

## 5C-6 $\mathbb{R}^{n}$ 上的 Lebesgue 测度（定义 5.40）

> [!definition] 定义 5.40（Lebesgue 测度；$\lambda_{n}$ / Lebesgue measure; $\lambda_{n}$）
> $\mathbb{R}^{n}$ 上的 **Lebesgue 测度**记作 $\lambda_{n}$，归纳地定义为
> $$\lambda_{n}=\lambda_{n-1}\times\lambda_{1},$$
> 其中 $\lambda_{1}$ 是 $(\mathbb{R},\mathcal{B}_{1})$ 上的 Lebesgue 测度。

由 5.39 有 $\mathcal{B}_{n}=\mathcal{B}_{n-1}\otimes\mathcal{B}_{1}$，所以 $\lambda_{n}$ 确实定义在 $\mathbb{R}^{n}$ 的 Borel 子集上（乘积测度 5.25 要求两个测度空间 $\sigma$-有限，而 $\lambda_{k}$ 在每个 $\mathcal{B}_{k}$ 上 $\sigma$-有限：$\mathbb{R}^{k}=\bigcup_{m}(-m,m)^{k}$ 且每个立方体测度有限）。

把 $\mathbb{R}^{n}$ 的典型点写成 $(x,y)$，其中 $x\in\mathbb{R}^{n-1}$、$y\in\mathbb{R}$，由乘积测度的定义（5.25）可写
$$\lambda_{n}(E)=\int_{\mathbb{R}^{n-1}}\left(\int_{\mathbb{R}}\chi_{E}(x,y)\,d\lambda_{1}(y)\right)d\lambda_{n-1}(x)\qquad(E\in\mathcal{B}_{n}).$$
当然，也可以用 Tonelli 定理（5.28）交换上式的积分次序。

由于 Lebesgue 测度是最常用的测度，数学家常常不显式写出测度、只用变量名表示。也就是说：**若积分中没有显式写出测度，且上下文不指示别的测度，就应假定所用的是相应维数的 Lebesgue 测度。** 例如上面交换次序后的式子可写成
$$\lambda_{n}(E)=\int_{\mathbb{R}}\int_{\mathbb{R}^{n-1}}\chi_{E}(x,y)\,dx\,dy\qquad(E\in\mathcal{B}_{n}),$$
这里 $dx$ 指 $d\lambda_{n-1}(x)$、$dy$ 指 $d\lambda_{1}(y)$。本库在需要强调时会写全 $d\lambda_{n}$，在显然处沿用省略写法。

在上面的公式里，$\mathbb{R}^{n-1}$ 上的积分又可以改写成对 $\mathbb{R}^{n-2}$ 与 $\mathbb{R}$ 的累次积分，如此反复直到只剩对 $\mathbb{R}$ 的累次积分；再用 Tonelli 定理反复交换各对积分的次序，就得到**任意次序**的累次积分。对特征函数以外的函数也同理：若 $f:\mathbb{R}^{3}\to\mathbb{R}$ 是 $\mathcal{B}_{3}$-可测且 $f\ge0$ 或 $\int_{\mathbb{R}^{3}}|f|\,d\lambda_{3}<\infty$，则由 Tonelli 或 Fubini 定理，
$$\int_{\mathbb{R}^{3}}f\,d\lambda_{3}=\int_{\mathbb{R}}\int_{\mathbb{R}}\int_{\mathbb{R}}f(x_{1},x_{2},x_{3})\,dx_{j}\,dx_{k}\,dx_{m},$$
其中 $j,k,m$ 是 $1,2,3$ 的任一排列。

最后一点很重要：虽然我们把 $\lambda_{n}$ 定义为 $\lambda_{n-1}\times\lambda_{1}$，但也可以把它定义为 $\lambda_{j}\times\lambda_{k}$，其中 $j,k$ 是任意满足 $j+k=n$ 的正整数。这个"可能不同"的定义会给出同一个 $\sigma$-代数 $\mathcal{B}_{n}$（由 5.39）与同一个测度 $\lambda_{n}$——因为两种可能的 $\lambda_{n}(E)$ 定义都可以写成对 $\lambda_{1}$ 的 $n$ 重积分的同一种迭代（只是分组方式不同，而 Tonelli 保证分组不影响结果）。这条一致性是 5C-8 里"把 $\mathbb{R}^{n}$ 看成 $\mathbb{R}^{2}\times\mathbb{R}^{n-2}$"的合法性来源。

## 5C-7 伸缩律（5.41 与 5.42）

下一个结果的证明是练习 $\lambda_{n}$ 的好机会。回忆记号 $tE=\{tx:x\in E\}$。

> [!theorem] 定理 5.41（伸缩的测度 / measure of a dilation）
> 设 $t>0$。若 $E\in\mathcal{B}_{n}$，则 $tE\in\mathcal{B}_{n}$ 且
> $$\lambda_{n}(tE)=t^{n}\lambda_{n}(E).$$

> [!proof]- 证明（5.41）
> **第一步（Borel 性）。** 令
> $$\mathcal{E}=\left\{E\in\mathcal{B}_{n}:tE\in\mathcal{B}_{n}\right\}.$$
> <!-- 原文用花体 E 记这个集族，与集合 E 同名；这里改写为 $\mathcal{E}$ 以免混淆 -->
> 则 $\mathcal{E}$ 含 $\mathbb{R}^{n}$ 的每个开子集：$E$ 开时 $tE$ 也开（乘以 $t>0$ 是同胚）。
>
> $\mathcal{E}$ 对取补封闭，因为
> $$t\left(\mathbb{R}^{n}\setminus E\right)=\mathbb{R}^{n}\setminus(tE);$$
> $\mathcal{E}$ 对可数并封闭，因为
> $$t\left(\bigcup_{k=1}^{\infty}E_{k}\right)=\bigcup_{k=1}^{\infty}\left(tE_{k}\right).$$
> 于是 $\mathcal{E}$ 是 $\mathbb{R}^{n}$ 上含全部开子集的 $\sigma$-代数，故 $\mathcal{E}=\mathcal{B}_{n}$。换言之，对一切 $E\in\mathcal{B}_{n}$ 有 $tE\in\mathcal{B}_{n}$。
>
> **第二步（$n=1$）。** $\mathbb{R}$ 上的 Lebesgue 测度是外测度的限制。外测度由"覆盖集合的可数族区间之长度和"的下确界决定；把集合乘以 $t$ 相当于把每个这样的区间乘以 $t$，从而把每个区间的长度乘以 $t$。故
> $$\lambda_{1}(tE)=t\,\lambda_{1}(E).$$
>
> **第三步（矩形上的 $n$ 维情形）。** 设 $n>1$，对 $n$ 用归纳法，假定结论对 $n-1$ 成立。若 $A\in\mathcal{B}_{n-1}$、$B\in\mathcal{B}_{1}$，则
> $$\begin{aligned}
> \lambda_{n}\left(t(A\times B)\right)
> &=\lambda_{n}\left((tA)\times(tB)\right)\\
> &=\lambda_{n-1}(tA)\cdot\lambda_{1}(tB)\\
> &=t^{n-1}\lambda_{n-1}(A)\cdot t\lambda_{1}(B)\\
> &=t^{n}\lambda_{n}(A\times B), \tag{5.42}
> \end{aligned}$$
> 即结论对可测矩形 $A\times B$ 成立（第二行用了乘积测度在矩形上的取值 $\lambda_{n}(A\times B)=\lambda_{n-1}(A)\lambda_{1}(B)$）。
> <!-- 原文抽取有损，公式按上下文重建 -->
>
> **第四步（单调类提升到有界 Borel 集）。** 对 $m\in\mathbb{Z}^{+}$，令 $C_{m}$ 是 $\mathbb{R}^{n}$ 中以原点为心、边长为 $m$ 的开立方体。令
> $$\mathcal{E}_{m}=\left\{E\in\mathcal{B}_{n}:E\subset C_{m}\ \text{且}\ \lambda_{n}(tE)=t^{n}\lambda_{n}(E)\right\}.$$
> 由 5.42 并利用 5.13(b)，含于 $C_{m}$ 的有限多个可测矩形之并都属于 $\mathcal{E}_{m}$（因为这样的并可以写成有限多个**不交**可测矩形之并，而测度对不交并 additive、伸缩对不交并逐块作用）。
>
> 容易验证 $\mathcal{E}_{m}$ 对**可数递增并**封闭（用 2.59：递增并的测度等于测度的极限，两侧同时取极限）与对**可数递减交**封闭（用 2.60，其"首项有限测度"条件成立，因为我们始终在 $C_{m}$ 内部工作，$\lambda_{n}(C_{m})=m^{n}<\infty$）。由 5.13 与单调类定理（5.17）可推出：$\mathcal{E}_{m}$ 就是 $C_{m}$ 上由"$C_{m}$ 的 Borel 子集"构成的 $\sigma$-代数。故
> $$\lambda_{n}(tE)=t^{n}\lambda_{n}(E)\qquad\forall E\in\mathcal{B}_{n},\ E\subset C_{m}.$$
>
> **第五步（去掉有界性）。** 设 $E\in\mathcal{B}_{n}$ 任意。则 $E\cap C_{m}$ 递增地趋于 $E$，由 2.59，
> $$\lambda_{n}(tE)=\lim_{m\to\infty}\lambda_{n}\left(t\left(E\cap C_{m}\right)\right)=t^{n}\lim_{m\to\infty}\lambda_{n}\left(E\cap C_{m}\right)=t^{n}\lambda_{n}(E),$$
> 证毕。 $\blacksquare$

**这条定理在说什么。** 一句话：**均匀放大 $t$ 倍，$n$ 维体积乘 $t^{n}$**。$n=1$ 时是"区间长度乘 $t$"，$n=2$ 时是"面积乘 $t^{2}$"，$n=3$ 时是"体积乘 $t^{3}$"——这正是中学几何里的相似比法则，但此处对**任意 Borel 集**成立，而不只是对多边形、多面体成立。注意 5.41 只处理**均匀**伸缩（各方向同一因子），一般线性变换的 Jacobian 因子不在本节范围内；原文只证到这一步，因为单位球体积的推导只需要它。

**证明结构值得单独记住。** 四步：先用"$\sigma$-代数 + 开集生成"得到 Borel 性（纯拓扑，无测度）；再用外测度定义处理 $n=1$（这一步无法用 $\sigma$-代数论证，必须回到覆盖定义）；再用归纳法处理矩形（5.42）；最后用单调类定理从矩形升到有界 Borel 集、用 2.59 去掉有界性。**"矩形 $\to$ 代数 $\to$ 单调类 $\to$ $\sigma$-代数 $\to$ 无界"是本卷的标准流水线**，5.39 与 5.41 都走这条路。

## 5C-8 单位球与它的体积（5.43、5.44）

> [!definition] 定义 5.43（$\mathbb{R}^{n}$ 中的开单位球 / open unit ball in $\mathbb{R}^{n}$）
> $\mathbb{R}^{n}$ 中的**开单位球**记作 $B_{n}$，定义为
> $$B_{n}=\left\{(x_{1},\dots,x_{n})\in\mathbb{R}^{n}:x_{1}^{2}+\dots+x_{n}^{2}<1\right\}.$$

$B_{n}$ 是 $\mathbb{R}^{n}$ 的开子集（应自行验证：对每点取 $\delta$ 小于 $1-\|x\|_{2}$ 即可），故属于 Borel 集族 $\mathcal{B}_{n}$。注意这里用的是欧氏范数 $\|\cdot\|_{2}$，与 5C-1 的最大范数不同：$B_{n}$ 是球，而 $B(x,\delta)$ 是立方体。原文有意混用两种记号，读时须分清上下文。

> [!theorem] 定理 5.44（$\mathbb{R}^{n}$ 中单位球的体积 / volume of the unit ball in $\mathbb{R}^{n}$）
> $$\lambda_{n}(B_{n})=\begin{cases}\dfrac{\pi^{n/2}}{(n/2)!}, & n\ \text{为偶数},\\[3mm] \dfrac{2^{(n+1)/2}\,\pi^{(n-1)/2}}{1\cdot3\cdot5\cdots n}, & n\ \text{为奇数}.\end{cases}$$

> [!proof]- 证明（5.44）
> 因为 $\lambda_{1}(B_{1})=2$、$\lambda_{2}(B_{2})=\pi$，所述公式在 $n=1$ 与 $n=2$ 时正确。
>
> 现设 $n>2$，对 $n$ 用归纳法，假定公式对更小的值成立。把 $\mathbb{R}^{n}$ 看成 $\mathbb{R}^{2}\times\mathbb{R}^{n-2}$，相应地 $\lambda_{n}=\lambda_{2}\times\lambda_{n-2}$。于是
> $$\lambda_{n}(B_{n})=\int_{\mathbb{R}^{2}}\left(\int_{\mathbb{R}^{n-2}}\chi_{B_{n}}(x,y)\,dy\right)dx. \tag{5.45}$$
> <!-- 原文抽取有损，公式按上下文重建 -->
>
> 暂时固定 $x=(x_{1},x_{2})\in\mathbb{R}^{2}$。
>
> - 若 $x_{1}^{2}+x_{2}^{2}\ge1$，则对一切 $y\in\mathbb{R}^{n-2}$ 有 $\chi_{B_{n}}(x,y)=0$。
> - 若 $x_{1}^{2}+x_{2}^{2}<1$ 且 $y\in\mathbb{R}^{n-2}$，则 $\chi_{B_{n}}(x,y)=1$ 当且仅当
>   $$y\in\left(1-x_{1}^{2}-x_{2}^{2}\right)^{1/2}B_{n-2},$$
>   因为条件 $x_{1}^{2}+x_{2}^{2}+y_{1}^{2}+\dots+y_{n-2}^{2}<1$ 等价于 $y_{1}^{2}+\dots+y_{n-2}^{2}<1-x_{1}^{2}-x_{2}^{2}$，即 $y$ 落在半径为 $\left(1-x_{1}^{2}-x_{2}^{2}\right)^{1/2}$ 的 $(n-2)$ 维球里。
>
> 因此 5.45 的内层积分等于
> $$\lambda_{n-2}\left(\left(1-x_{1}^{2}-x_{2}^{2}\right)^{1/2}B_{n-2}\right)\chi_{B_{2}}(x),$$
> 由 5.41（取 $t=\left(1-x_{1}^{2}-x_{2}^{2}\right)^{1/2}$）它等于
> $$\left(1-x_{1}^{2}-x_{2}^{2}\right)^{(n-2)/2}\lambda_{n-2}(B_{n-2})\,\chi_{B_{2}}(x).$$
> 于是 5.45 变成
> $$\lambda_{n}(B_{n})=\lambda_{n-2}(B_{n-2})\int_{B_{2}}\left(1-x_{1}^{2}-x_{2}^{2}\right)^{(n-2)/2}d\lambda_{2}(x_{1},x_{2}).$$
>
> 为算这个积分，改用微积分课上学过的极坐标（$d\lambda_{2}=r\,dr\,d\theta$），得
> $$\begin{aligned}
> \lambda_{n}(B_{n})
> &=\lambda_{n-2}(B_{n-2})\int_{-\pi}^{\pi}\int_{0}^{1}\left(1-r^{2}\right)^{(n-2)/2}r\,dr\,d\theta\\
> &=\lambda_{n-2}(B_{n-2})\cdot 2\pi\cdot\frac{1}{n}\\
> &=\frac{2\pi}{n}\,\lambda_{n-2}(B_{n-2}),
> \end{aligned}$$
> 其中内层积分 $\int_{0}^{1}(1-r^{2})^{(n-2)/2}r\,dr=\frac{1}{n}$（令 $u=r^{2}$，$du=2r\,dr$，得 $\frac12\int_{0}^{1}(1-u)^{(n-2)/2}du=\frac12\cdot\frac{2}{n}=\frac{1}{n}$）。
>
> 最后一个等式与归纳假设合起来给出所求结果。 $\blacksquare$

**递推式本身值得记住：**
$$\lambda_{n}(B_{n})=\frac{2\pi}{n}\,\lambda_{n-2}(B_{n-2}). \tag{5.44′}$$
它把体积计算化归为"降两维 + 乘 $2\pi/n$"。用它可以逐项验证公式：由 $\lambda_{1}=2$ 得 $\lambda_{3}=\frac{2\pi}{3}\cdot2=\frac{4\pi}{3}$，$\lambda_{5}=\frac{2\pi}{5}\cdot\frac{4\pi}{3}=\frac{8\pi^{2}}{15}$；由 $\lambda_{2}=\pi$ 得 $\lambda_{4}=\frac{2\pi}{4}\cdot\pi=\frac{\pi^{2}}{2}$。原文给出的前五个值与两位小数近似如下：

| $n$ | $\lambda_{n}(B_{n})$ | $\approx\lambda_{n}(B_{n})$ |
|---|---|---|
| 1 | $2$ | 2.00 |
| 2 | $\pi$ | 3.14 |
| 3 | $\frac{4\pi}{3}$ | 4.19 |
| 4 | $\frac{\pi^{2}}{2}$ | 4.93 |
| 5 | $\frac{8\pi^{2}}{15}$ | 5.26 |

看着这张表，很容易猜 $\lambda_{n}(B_{n})$ 随 $n$ 递增——尤其因为包含 $B_{n}$ 的最小立方体的 $n$ 维测度是 $2^{n}$（增长极快）。但习题 5C.12 表明事实相反：$\lambda_{n}(B_{n})\to0$（$n\to\infty$），且在 $n=5$ 处取最大。这个反直觉的现象是"高维几何"的入口：$n$ 维单位球的体积在 $n=5$ 之后单调递减趋于 $0$，而单位立方体的体积始终为 $1$——所以高维球只占其外接立方体的极小部分。

### Gamma 函数形式：$\lambda_{n}(B_{n})=\dfrac{\pi^{n/2}}{\Gamma(n/2+1)}$

上面的分段公式形式不统一，偶数维与奇数维要用两套表达式。用 Gamma 函数可以把两者合并（这正是习题 5C.13 的内容）。回忆
$$\Gamma(z)=\int_{0}^{\infty}t^{z-1}e^{-t}\,dt\quad(z>0),\qquad \Gamma(z+1)=z\Gamma(z),\qquad \Gamma(1/2)=\sqrt{\pi},\qquad \Gamma(m+1)=m!\ (m\in\mathbb{N}).$$

> [!theorem] 定理 5.44 的统一形式
> 对每个正整数 $n$，
> $$\lambda_{n}(B_{n})=\frac{\pi^{n/2}}{\Gamma\!\left(\dfrac{n}{2}+1\right)} .$$

**推导一（把分段公式翻译成 Gamma 值）。**

*偶数维。* 设 $n=2m$。则 $n/2=m$，$\Gamma(n/2+1)=\Gamma(m+1)=m!=(n/2)!$，故
$$\frac{\pi^{n/2}}{\Gamma(n/2+1)}=\frac{\pi^{m}}{m!}=\frac{\pi^{n/2}}{(n/2)!},$$
与 5.44 的偶数分支一致。

*奇数维。* 设 $n=2m+1$。此时 $n/2+1=m+\frac32$。由递推 $\Gamma(z+1)=z\Gamma(z)$ 反复下降：
$$\Gamma\left(m+\frac32\right)=\left(m+\frac12\right)\left(m-\frac12\right)\cdots\frac12\,\Gamma\left(\frac12\right)
=\frac{(2m+1)(2m-1)\cdots 3\cdot1}{2^{m+1}}\sqrt{\pi},$$
分母是 $2^{m+1}$（共 $m+1$ 个因子 $\frac{1}{2},\frac{3}{2},\dots$，分子分母各自相乘）。于是
$$\frac{\pi^{n/2}}{\Gamma(n/2+1)}=\frac{\pi^{m+1/2}\cdot 2^{m+1}}{\left(1\cdot3\cdot5\cdots(2m+1)\right)\sqrt{\pi}}
=\frac{2^{m+1}\pi^{m}}{1\cdot3\cdot5\cdots(2m+1)}
=\frac{2^{(n+1)/2}\pi^{(n-1)/2}}{1\cdot3\cdot5\cdots n},$$
与 5.44 的奇数分支一致（用了 $\pi^{m+1/2}=\pi^{m}\sqrt{\pi}$ 与 $2m+1=n$）。

**推导二（验证递推式自动成立）。** 更漂亮的看法是：Gamma 形式之所以"对"，是因为它把 5.44′ 的递推式变成了 Gamma 函数的递推式的直接翻译。设 $F(n)=\pi^{n/2}/\Gamma(n/2+1)$，则
$$\frac{2\pi}{n}F(n-2)=\frac{2\pi}{n}\cdot\frac{\pi^{(n-2)/2}}{\Gamma(n/2)}=\frac{2\pi^{n/2}}{n\,\Gamma(n/2)}=\frac{\pi^{n/2}}{\frac{n}{2}\Gamma(n/2)}=\frac{\pi^{n/2}}{\Gamma(n/2+1)}=F(n),$$
第二步用了 $\Gamma(n/2+1)=\frac{n}{2}\Gamma(n/2)$。所以 $F$ 满足与 $\lambda_{n}(B_{n})$ 相同的递推式；再由初值 $F(1)=\pi^{1/2}/\Gamma(3/2)=\sqrt{\pi}/(\frac12\sqrt{\pi})=2=\lambda_{1}(B_{1})$ 与 $F(2)=\pi/\Gamma(2)=\pi=\lambda_{2}(B_{2})$，归纳即得 $F(n)=\lambda_{n}(B_{n})$ 对一切 $n$ 成立。**这就是 Gamma 形式存在的理由：它是唯一同时满足该递推式与初值的初等表达式。**

**推导三（Gauss 积分法，独立于 5.44 的归纳证明）。** 设 $\omega_{n}$ 是单位球面 $S^{n-1}$ 的 $(n-1)$ 维面积。由 5.41 与"球体积对半径求导得球面积"，
$$\omega_{n}=\left.\frac{d}{dr}\lambda_{n}(rB_{n})\right|_{r=1}=\left.\frac{d}{dr}\left(r^{n}\lambda_{n}(B_{n})\right)\right|_{r=1}=n\,\lambda_{n}(B_{n}).$$
用 $n$ 重 Gauss 积分（各变量分离，Tonelli 允许）：
$$\pi^{n/2}=\left(\int_{\mathbb{R}}e^{-x^{2}}dx\right)^{n}=\int_{\mathbb{R}^{n}}e^{-\|x\|_{2}^{2}}dx=\int_{0}^{\infty}e^{-r^{2}}\omega_{n}r^{n-1}\,dr=\omega_{n}\cdot\frac{1}{2}\Gamma\!\left(\frac{n}{2}\right),$$
最后一步是换元 $u=r^{2}$：$\int_{0}^{\infty}e^{-r^{2}}r^{n-1}dr=\frac12\int_0^\infty e^{-u}u^{n/2-1}du=\frac12\Gamma(n/2)$。代入 $\omega_{n}=n\lambda_{n}(B_{n})$：
$$\pi^{n/2}=n\,\lambda_{n}(B_{n})\cdot\frac{1}{2}\Gamma\!\left(\frac{n}{2}\right)
\ \Longrightarrow\ 
\lambda_{n}(B_{n})=\frac{2\pi^{n/2}}{n\,\Gamma(n/2)}=\frac{\pi^{n/2}}{\Gamma(n/2+1)} .$$
这条推导的价值在于：它把"球体积"与"Gauss 积分的归一化常数"绑在一起，而这正是概率论里 $\int_{\mathbb{R}^{n}}e^{-\|x\|^{2}/2}dx=(2\pi)^{n/2}$ 的来源（见 [[602 分布、密度与大数定律]]）。注意它用到"球面积 = 体积对半径的导数"，这一步由 5.41 保证；同时也用到极坐标换元 $d\lambda_{n}=\omega_{n}r^{n-1}dr$ 在一般 $n$ 下的合法性，严格化要走一层"球坐标下的 Fubini 分解"，属于 [[703 立体角与半球测度]] 的内容。

## 5C-9 用 Fubini 定理证明混合偏导相等（5.46–5.48）

> [!definition] 定义 5.46（偏导数；$D_{1}f$ 与 $D_{2}f$ / partial derivatives; $D_{1}f$ and $D_{2}f$）
> 设 $G$ 是 $\mathbb{R}^{2}$ 的开子集，$f:G\to\mathbb{R}$ 是函数。对 $(x,y)\in G$，**偏导数** $(D_{1}f)(x,y)$ 与 $(D_{2}f)(x,y)$ 定义为
> $$(D_{1}f)(x,y)=\lim_{t\to0}\frac{f(x+t,y)-f(x,y)}{t},$$
> $$(D_{2}f)(x,y)=\lim_{t\to0}\frac{f(x,y+t)-f(x,y)}{t},$$
> 若上述极限存在。

用函数的截口记号（见 5.7：$[f]_{a}(y)=f(a,y)$、$[f]^{b}(x)=f(x,b)$），$D_{1}$ 与 $D_{2}$ 可以写成
$$(D_{1}f)(x,y)=\left([f]^{y}\right)'(x),\qquad (D_{2}f)(x,y)=\left([f]_{x}\right)'(y).$$
这个写法把"偏导数"解释为"固定另一个变量后的一元导数"，在证明里很方便：对 $D_{2}f$ 用一元微积分基本定理时，只需把 $x$ 当作参数。

> [!example] 例 5.47（$x^{y}$ 的偏导数 / partial derivatives of $x^{y}$）
> 设 $G=\{(x,y)\in\mathbb{R}^{2}:x>0\}$，定义 $f:G\to\mathbb{R}$ 为 $f(x,y)=x^{y}$。则
> $$(D_{1}f)(x,y)=y\,x^{y-1},\qquad (D_{2}f)(x,y)=x^{y}\ln x .$$
> 再对这些偏导数求偏导：
> $$\left(D_{2}(D_{1}f)\right)(x,y)=x^{y-1}+y\,x^{y-1}\ln x,$$
> $$\left(D_{1}(D_{2}f)\right)(x,y)=x^{y-1}+y\,x^{y-1}\ln x .$$
> 最后两式表明 $D_{1}(D_{2}f)=D_{2}(D_{1}f)$ 作为 $G$ 上的函数相等。

**验证。** $D_{1}f$：把 $y$ 当常数，对 $x$ 求导得 $y x^{y-1}$。$D_{2}f$：把 $x$ 当常数，$x^{y}=e^{y\ln x}$ 对 $y$ 求导得 $e^{y\ln x}\ln x=x^{y}\ln x$。二阶：$D_{2}(D_{1}f)=D_{2}(y x^{y-1})=x^{y-1}+y\cdot x^{y-1}\ln x$（对 $y$ 用乘积法则，其中 $\partial_{y}x^{y-1}=x^{y-1}\ln x$）；$D_{1}(D_{2}f)=D_{1}(x^{y}\ln x)=y x^{y-1}\ln x+x^{y}\cdot\frac{1}{x}=y x^{y-1}\ln x+x^{y-1}$。两者相同。

上例中两个混合偏导相等，尽管中间结果看起来差别很大。下一个结果说明这种相等是**常态而非巧合**。

> [!theorem] 定理 5.48（混合偏导相等 / equality of mixed partial derivatives）
> 设 $G$ 是 $\mathbb{R}^{2}$ 的开子集，$f:G\to\mathbb{R}$ 是函数，且 $D_{1}f$、$D_{2}f$、$D_{1}(D_{2}f)$、$D_{2}(D_{1}f)$ 都存在且在 $G$ 上连续。则
> $$D_{1}(D_{2}f)=D_{2}(D_{1}f)$$
> 在 $G$ 上成立。

> [!proof]- 证明（5.48）
> 固定 $(a,b)\in G$。对 $\delta>0$ 令
> $$S_{\delta}=[a,a+\delta]\times[b,b+\delta].$$
> 设 $S_{\delta}\subset G$。则
> $$\begin{aligned}
> \int_{S_{\delta}}D_{1}(D_{2}f)\,d\lambda_{2}
> &=\int_{b}^{b+\delta}\int_{a}^{a+\delta}\left(D_{1}(D_{2}f)\right)(x,y)\,dx\,dy\\
> &=\int_{b}^{b+\delta}\left[\left(D_{2}f\right)(a+\delta,y)-\left(D_{2}f\right)(a,y)\right]dy\\
> &=f(a+\delta,b+\delta)-f(a+\delta,b)-f(a,b+\delta)+f(a,b),
> \end{aligned}$$
> 其中第一行来自 Fubini 定理（5.32），第二行与第三行来自微积分基本定理（一元情形：先对 $x$ 积分，$D_{1}(D_{2}f)$ 是 $D_{2}f$ 对 $x$ 的导数；再对 $y$ 积分，$D_{2}f$ 是 $f$ 对 $y$ 的导数）。
>
> 对 $\int_{S_{\delta}}D_{2}(D_{1}f)\,d\lambda_{2}$ 作类似计算，得到**同一个结果**（两次单变量积分只是次序相反，端点的乘积展开完全一样）。于是
> $$\int_{S_{\delta}}\left[D_{1}(D_{2}f)-D_{2}(D_{1}f)\right]d\lambda_{2}=0$$
> 对所有满足 $S_{\delta}\subset G$ 的 $\delta$ 成立。
>
> 现在反设 $\left(D_{1}(D_{2}f)\right)(a,b)>\left(D_{2}(D_{1}f)\right)(a,b)$。由 $D_{1}(D_{2}f)$ 与 $D_{2}(D_{1}f)$ 的**连续性**，存在 $\delta$ 充分小使被积函数在 $S_{\delta}$ 上恒正，于是上述积分 $>0$，与它等于 $0$ 矛盾。同理，$\left(D_{1}(D_{2}f)\right)(a,b)<\left(D_{2}(D_{1}f)\right)(a,b)$ 也对小的 $\delta$ 与积分等于 $0$ 矛盾。故
> $$\left(D_{1}(D_{2}f)\right)(a,b)=\left(D_{2}(D_{1}f)\right)(a,b),$$
> 证毕。 $\blacksquare$

**证明的三个要点。**

**其一，为什么用正方形 $S_{\delta}$ 而不是一般区域。** 因为积分要化成一元微积分基本定理，必须让两个方向的边界都是"端点固定的直边"。$S_{\delta}$ 恰好让两次一维积分都给出同一个端点表达式 $f(a+\delta,b+\delta)-f(a+\delta,b)-f(a,b+\delta)+f(a,b)$——这是"二阶混合差分"的经典形态。

**其二，Fubini 定理在这里为什么可用。** 被积函数 $D_{1}(D_{2}f)$ 在 $S_{\delta}$ 上连续（假设），而 $S_{\delta}$ 是闭有界（紧）集，故连续函数在其上有界；于是 $\int_{S_{\delta}}|D_{1}(D_{2}f)|\,d\lambda_{2}<\infty$，满足 Fubini 的绝对可积条件（5.32）。若没有连续性，绝对可积性可能失败，换序就未必合法——这正是下一段反例的根源。

**其三，连续性假设不可省。** 习题 5C.14 给出反例：
$$f(x,y)=\begin{cases}\dfrac{xy\left(x^{2}-y^{2}\right)}{x^{2}+y^{2}}, & (x,y)\ne(0,0),\\[3mm] 0, & (x,y)=(0,0).\end{cases}$$
可以验证 $D_{1}(D_{2}f)$ 与 $D_{2}(D_{1}f)$ 在 $\mathbb{R}^{2}$ 上处处存在，但在原点处
$$\left(D_{1}(D_{2}f)\right)(0,0)=1\ne-1=\left(D_{2}(D_{1}f)\right)(0,0).$$
验算：先算 $D_{2}f(t,0)$。由 $f(t,0)=0$ 得 $(D_{2}f)(t,0)=\lim_{s\to0}\frac{f(t,s)-f(t,0)}{s}=\lim_{s\to0}\frac{t\left(t^{2}-s^{2}\right)}{t^{2}+s^{2}}=t$，于是
$$\left(D_{1}(D_{2}f)\right)(0,0)=\lim_{t\to0}\frac{(D_{2}f)(t,0)-(D_{2}f)(0,0)}{t}=\lim_{t\to0}\frac{t-0}{t}=1 .$$
对称地，$D_{1}f(0,y)=\lim_{t\to0}\frac{f(t,y)}{t}=\lim_{t\to0}\frac{y\left(t^{2}-y^{2}\right)}{t^{2}+y^{2}}=-y$，故
$$\left(D_{2}(D_{1}f)\right)(0,0)=\lim_{s\to0}\frac{(D_{1}f)(0,s)-(D_{1}f)(0,0)}{s}=\lim_{s\to0}\frac{-s}{s}=-1 .$$
两者不等。**但这不与 5.48 矛盾**：$D_{1}(D_{2}f)$ 与 $D_{2}(D_{1}f)$ 在原点不连续（这是全部症结），而 5.48 要求四个偏导都连续。所以"混合偏导可交换"不是恒等式，而是一条**需要正则性假设的定理**——这一点在数值实现里同样成立：两趟可分离滤波的次序误差，正是在"不连续/跳变"处暴露。

## 5C-10 评注：这一节给了什么，没给什么

**给了什么。** 三样东西：(i) $\mathbb{R}^{n}$ 的 Borel 结构与 $\lambda_{n}$ 的严格定义（5.37、5.40）；(ii) 两个可算的模型——伸缩律（5.41）与单位球体积（5.44）；(iii) 一条"用乘积测度做多元微积分"的范式（5.48）。这三样合起来，使"$n$ 维体积""球面积""概率密度"从直观词汇变成有定义的对象。

**没给什么。** 一般线性变换（乃至 $C^{1}$ 微分同胚）的换元公式 $\lambda_{n}(T(E))=|\det T|\,\lambda_{n}(E)$ 不在本节；本节只证了均匀伸缩 $tI$ 的情形（5.41），因为球体积的推导只需要它。平移不变性 $\lambda_{n}(a+E)=\lambda_{n}(E)$ 也没有正式证（它是习题 5C.4）。这两条合起来才是完整的"体积在刚体运动与相似变换下如何变化"，缺了它们，工程上的坐标变换公式只能算"形式推导"。

**一个容易忽略的技术点：完备性。** 本节所有测度都定义在 $\mathcal{B}_{n}$ 上，而 $\mathcal{B}_{n}$ 不是完备的（存在零测集的子集不是 Borel 集）。习题 5C.6 说明：即便把 $\lambda$ 扩张到 Lebesgue 可测集族 $\mathcal{L}$ 上，乘积 $(\mathbb{R}^{2},\mathcal{L}\otimes\mathcal{L},\lambda\times\lambda)$ 仍然**不**完备——存在 $F\in\mathcal{L}\otimes\mathcal{L}$ 使 $(\lambda\times\lambda)(F)=0$，却有 $E\subset F$ 满足 $E\notin\mathcal{L}\otimes\mathcal{L}$。所以在 $\mathbb{R}^{n}$ 上做积分时，"Borel 可测"与"Lebesgue 可测"、"完备"与"不完备"这些区别是真实存在的，不能一律简称"可测"。本库的惯例是：陈述定理时用 $\mathcal{B}_{n}$（如本节），讨论 a.e. 性质时用完备化后的 $\mathcal{L}^{n}$。

**与前面章节的接口。** 5.40 的归纳定义依赖 5.39 的 $\sigma$-代数等式与 5.25 的乘积测度定义；5.41 的证明是单调类定理（5.17）的第四个应用（前三个在 [[401 乘积 σ-代数与单调类定理]] 与 [[402 乘积测度]]）；5.48 的证明是 Fubini 定理（5.32）最干净的应用之一。若这三处有任何一个不熟，本节会读得很吃力。

## 图形学视角

> [!tip] 体积测度 = 概率密度的分母；伸缩律 = 采样变换的 Jacobian
> **其一，$\lambda_{n}$ 就是"均匀分布"的测度。** 在区域 $D\subset\mathbb{R}^{n}$ 上均匀采样，概率密度是
> $$p(x)=\frac{1}{\lambda_{n}(D)}\mathbf{1}_{D}(x),\qquad \int_{D}p\,d\lambda_{n}=1 .$$
> 所以"在单位球内均匀采样"这句话的严格含义是"以 $\lambda_{n}(B_{n})$ 归一化的密度"，而这个常数正是 5.44 算出的 $\pi^{n/2}/\Gamma(n/2+1)$。实际写代码时用拒绝采样（在立方体里撒点、丢掉球外的）就不需要这个常数；一旦要**按权重**采样或做重要性采样，就必须知道它——否则 PDF 不归一，MIS 的权重会算错。见 [[702 重要性采样与测度变换]]。
>
> **其二，5.41 是"缩放采样域"的 Jacobian。** $\lambda_{n}(tE)=t^{n}\lambda_{n}(E)$ 说：把区域放大 $t$ 倍，体积（从而均匀密度）按 $t^{n}$ 缩放。这条式子在渲染里有三处直接落地：
>
> 1. **球面/半球测度。** 换到球坐标后 $d\lambda_{n}=\omega_{n}r^{n-1}dr$，其中 $r^{n-1}$ 正是 5.41 的伸缩因子对 $r$ 求导的结果；立体角测度 $d\omega=\sin\theta\,d\theta\,d\varphi$ 的 $\sin\theta$ 就是这层 Jacobian 的角度部分。见 [[703 立体角与半球测度]]。
> 2. **纹理采样的尺度。** 一个像素覆盖的曲面面积随距离按 $1/z^{2}$ 缩放（透视投影），这就是为什么 mip 层级按 $\log_{2}$ 选取：面积按 $2^{2}=4$ 倍变化，正对应 $n=2$ 时的 $t^{2}$。
> 3. **重要性采样的换元。** 从 $p$ 采样再映射到 $q$ 时，密度要乘 $|\partial y/\partial x|$；在均匀缩放下这个因子就是 $t^{n}$。忘记它就会出现"能量不守恒"的经典 bug。
>
> **其三，单位球体积的 Gamma 形式是很多归一化常数的公共来源。** $\pi^{n/2}/\Gamma(n/2+1)$ 在 $n=2$ 时给 $\pi$（圆面积），$n=3$ 时给 $4\pi/3$（球体积），而球面积 $\omega_{n}=n\lambda_{n}(B_{n})=2\pi^{n/2}/\Gamma(n/2)$ 在 $n=3$ 时给 $4\pi$（这正是"$4\pi$ 立体角"的严格出处，也是 BRDF 归一化里到处出现的 $1/\pi$、$1/(4\pi)$ 的来源）。同一个 Gamma 常数在 Gauss 积分里再次出现（5C-8 的推导三），这解释了为什么 GGX/Beckmann 分布、Gauss 模糊核、$\chi^{2}$ 分布都用 $\pi$ 与 $\Gamma$ 作归一化——它们是同一个测度常数在不同维数、不同坐标下的化身。
>
> **其四，$\lambda_{n}(B_{n})\to0$ 解释了高维采样的病态。** 单位球在高维只占外接立方体的极小比例（$n=10$ 时约 $0.25\%$），于是"在立方体里拒绝采样球内点"的接受率随维数指数衰减。这不是实现问题，而是 5.44 的直接推论：$\lambda_{n}(B_{n})/\lambda_{n}([-1,1]^{n})=\lambda_{n}(B_{n})/2^{n}\to0$。工程上必须换成直接参数化（球坐标、Gauss 采样、或面元采样），而不能依赖拒绝法。
>
> **其五，5.48 是"分两趟做可分离滤波"的合法性依据。** 二维 Gauss 模糊可以拆成横向一趟、纵向一趟，数学上就是把 $\iint$ 写成累次积分并交换次序——即 Fubini。5.48 说的正是：在连续且足够正则的条件下，两趟的次序不影响结果（$D_{1}D_{2}f=D_{2}D_{1}f$）。而习题 5C.14 的反例提醒我们：一旦失去连续性（例如在深度不连续处、或对含 $\delta$ 函数的信号做滤波），换序会产生真实误差，表现为接缝、振铃或方向性偏置。实践中的对策是钳制（clamp）、双边权重（bilateral weight）或在边缘处改用不可分离核。

## 自测

> [!question]- 自测 1
> 验证 $B(x,\delta)\times B(y,\delta)=B\left((x,y),\delta\right)$，并说明这个等式在 5.36 的证明里起什么作用。
> > [!success]- 答案
> > 由最大范数的定义，$\|(u,v)-(x,y)\|_{\infty}=\max\{\|u-x\|_{\infty},\|v-y\|_{\infty}\}$。左边条件为 $\|u-x\|_{\infty}<\delta$ 且 $\|v-y\|_{\infty}<\delta$，等价于 $\max\{\cdot,\cdot\}<\delta$，即右边条件。
> >
> > 作用：它使"两个立方体之积仍是立方体"，从而 $G_{1}\times G_{2}$ 中任一点都成为某个含于 $G_{1}\times G_{2}$ 的开立方体的心，直接给出开性。若用欧氏球，同样的等式不成立（球之积是"圆柱"型区域，需另作论证）。

> [!question]- 自测 2
> 用 5.41 与 5.44′ 计算 $\lambda_{4}(B_{4})$ 与 $\lambda_{5}(B_{5})$，并用 Gamma 形式验证。
> > [!success]- 答案
> > 递推 $\lambda_{n}(B_{n})=\frac{2\pi}{n}\lambda_{n-2}(B_{n-2})$，初值 $\lambda_{2}=\pi$、$\lambda_{1}=2$。
> > $\lambda_{4}=\frac{2\pi}{4}\lambda_{2}=\frac{\pi}{2}\cdot\pi=\frac{\pi^{2}}{2}$；$\lambda_{5}=\frac{2\pi}{5}\lambda_{3}=\frac{2\pi}{5}\cdot\frac{4\pi}{3}=\frac{8\pi^{2}}{15}$。
> > Gamma 形式：$\lambda_{4}=\pi^{2}/\Gamma(3)=\pi^{2}/2$ ✓（$\Gamma(3)=2!=2$）；$\lambda_{5}=\pi^{5/2}/\Gamma(7/2)$，而 $\Gamma(7/2)=\frac52\cdot\frac32\cdot\frac12\sqrt{\pi}=\frac{15}{8}\sqrt{\pi}$，故 $\lambda_{5}=\pi^{5/2}\cdot\frac{8}{15\sqrt{\pi}}=\frac{8\pi^{2}}{15}$ ✓。

> [!question]- 自测 3
> 5.41 的证明里，为什么 $n=1$ 的情形必须回到外测度的定义，而不能用 $\sigma$-代数论证？
> > [!success]- 答案
> > 因为 $\sigma$-代数论证只能给出"$tE$ 是 Borel 集"（集合层面的封闭性），给不出**测度值**。要算 $\lambda_{1}(tE)=t\lambda_{1}(E)$，必须知道 $\lambda_{1}$ 如何被决定：$\lambda_{1}$ 是外测度的限制，而外测度由"覆盖区间的长度和"的下确界定义。乘以 $t$ 把每个覆盖区间变成 $t$ 倍长，下确界也随之乘 $t$——这一步是纯度量论证，$\sigma$-代数结构帮不上忙。$n>1$ 时则可以用 $n=1$ 的结果 + 乘积测度 + 归纳，所以只有 $n=1$ 需要回到定义。

> [!question]- 自测 4
> 5.44 的证明为什么把 $\mathbb{R}^{n}$ 拆成 $\mathbb{R}^{2}\times\mathbb{R}^{n-2}$，而不是 $\mathbb{R}^{1}\times\mathbb{R}^{n-1}$？
> > [!success]- 答案
> > 因为要"降两维"才能同时保留奇偶两个分支。递推式 $\lambda_{n}=\frac{2\pi}{n}\lambda_{n-2}$ 每次降 $2$，所以基例必须同时提供 $n=1$ 与 $n=2$ 两个初值；若按 $\mathbb{R}^{1}\times\mathbb{R}^{n-1}$ 拆，会得到只降一维的递推，无法把 $\pi$ 的幂次与 $2$ 的幂次分开处理，奇偶两支也无法统一。
> >
> > 更具体地说：拆成 $\mathbb{R}^{2}\times\mathbb{R}^{n-2}$ 后，内层积分产生因子 $\left(1-x_{1}^{2}-x_{2}^{2}\right)^{(n-2)/2}$，而外层正好是二维极坐标（有 $2\pi$ 与 $r\,dr$ 可用），两者配合给出干净的 $2\pi/n$。若拆成一维，外层是一维积分，处理 $\left(1-x_{1}^{2}\right)^{(n-1)/2}$ 会得到 Beta 函数而非干净的递推。

> [!question]- 自测 5
> 5.48 的证明中，Fubini 定理的绝对可积条件是如何满足的？若去掉"四个偏导连续"，证明会在哪一步失效？
> > [!success]- 答案
> > 满足方式：$S_{\delta}=[a,a+\delta]\times[b,b+\delta]$ 是闭有界（紧）集，$D_{1}(D_{2}f)$ 与 $D_{2}(D_{1}f)$ 在 $G\supset S_{\delta}$ 上连续，故在 $S_{\delta}$ 上有界；于是 $\int_{S_{\delta}}|D_{1}(D_{2}f)|\,d\lambda_{2}<\infty$，满足 5.32 的假设。
> >
> > 失效点：最后一步"被积函数在 $S_{\delta}$ 上恒正 $\Rightarrow$ 积分 $>0$"。这需要 $D_{1}(D_{2}f)-D_{2}(D_{1}f)$ 在 $(a,b)$ 连续，否则它可能在 $(a,b)$ 取正值却在每个小正方形上取负值（或在正负之间剧烈振荡），使积分仍为 $0$ 而不矛盾。习题 5C.14 的反例正是这种情况：两个混合偏导在原点都不连续，于是"局部恒正"的论证失效，等式真的不成立。

> [!question]- 自测 6
> 说明为什么 $\lambda_{n}(B_{n})$ 在 $n=5$ 处取最大值，并据此解释"高维球只占立方体的极小部分"。
> > [!success]- 答案
> > 由 5.44 计算：$\lambda_{1}=2$、$\lambda_{2}\approx3.14$、$\lambda_{3}\approx4.19$、$\lambda_{4}\approx4.93$、$\lambda_{5}\approx5.26$、$\lambda_{6}=\pi^{3}/6\approx5.17$，之后单调下降（递推式中的因子 $\frac{2\pi}{n}$ 在 $n>2\pi\approx6.28$ 后小于 $1$，使序列最终递减）。故最大值在 $n=5$。
> >
> > 占立方体比例：$B_{n}\subset[-1,1]^{n}$，后者测度为 $2^{n}$，故比例为 $\lambda_{n}(B_{n})/2^{n}$。$n=5$ 时约 $5.26/32\approx16\%$；$n=10$ 时 $\lambda_{10}=\pi^{5}/120\approx2.55$，比例 $2.55/1024\approx0.25\%$；$n\to\infty$ 时趋于 $0$。这就是高维拒绝采样效率极低的定量原因。

## 关联

- [[401 乘积 σ-代数与单调类定理]] —— 5.39 的等式 $\mathcal{B}_{m}\otimes\mathcal{B}_{n}=\mathcal{B}_{m+n}$ 与 5.41 的单调类论证都在那套语言里；$\otimes$ 的定义与生成元技巧先读那里。
- [[402 乘积测度]] —— $\lambda_{n}=\lambda_{n-1}\times\lambda_{1}$ 的定义（5.40）直接引用乘积测度 5.25 与矩形上的取值公式。
- [[403 Tonelli 与 Fubini]] —— 5.40 的换序、5.44 的累次积分、5.48 的证明都靠它们；Fubini 的绝对可积条件在 5.48 里被显式检验。
- [[104 Lebesgue 测度]] —— 一维 $\lambda_{1}$ 的构造是 $\lambda_{n}$ 归纳定义的基例；5.41 的 $n=1$ 情形要用外测度定义。
- [[703 立体角与半球测度]] —— 球坐标下 $d\lambda_{n}=\omega_{n}r^{n-1}dr$、$d\omega=\sin\theta\,d\theta\,d\varphi$ 的严格版本；$\omega_{n}=n\lambda_{n}(B_{n})$ 在那里被真正使用。
- [[602 分布、密度与大数定律]] —— 均匀密度 $1/\lambda_{n}(D)$ 与 Gauss 归一化 $(2\pi)^{n/2}$ 都是本节常数的直接应用。
