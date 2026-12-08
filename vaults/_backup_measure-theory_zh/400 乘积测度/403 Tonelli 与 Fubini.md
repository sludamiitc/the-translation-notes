---
title: Tonelli 与 Fubini
chapter: Axler 5B
source: "Axler, Measure, Integration & Real Analysis, §5B, p.148–154"
tags:
  - 测度论
  - 乘积测度
  - 重积分
  - 卷一/测度
prereq:
  - "[[402 乘积测度]]"
  - "[[401 乘积 σ-代数与单调类定理]]"
  - "[[202 单调收敛定理与实值积分]]"
next:
  - "[[404 R^n 上的 Lebesgue 积分]]"
status: 译完
---

# Tonelli 与 Fubini

> [!abstract] 本篇讲什么
> 乘积测度 $\mu\times\nu$ 已经造好（[[402 乘积测度]]），本笔记回答一个更实用的问题：**二重积分能不能写成重积分，重积分能不能换序？** 覆盖 Axler §5B（p.148–154）：**Tonelli 定理**（5.28，被积函数非负 $\Rightarrow$ 换序无损）、**Fubini 定理**（5.32，绝对可积 $\Rightarrow$ 换序无损）、非负双重求和的换序（5.31）、两个反例（5.30 的计数测度 $\times$ Lebesgue 对角线；习题 5B.1 的 $\frac{x^2-y^2}{(x^2+y^2)^2}$），以及**图形下面积 = 积分**（5.34、5.35）：$\int_X f\,d\mu=\int_{(0,\infty)}\mu(\{f>t\})\,dt$。
> 三条结论的依赖关系是**单向**的：Tonelli 是硬工作（单调类定理 + MCT），Fubini 几乎是免费的（把 Tonelli 用在 $f^+$、$f^-$ 上再做减法）。原文的历史注：Fubini 定理 1907 年先证，Tonelli 定理 1909 年后证，但先讲 Tonelli 使证明更简单、理解更清楚。

## 0. 读前准备

- **乘积测度与截口**：$(\mu\times\nu)(E)=\int_X\nu(E_x)\,d\mu(x)$（5.25）；$x\mapsto\nu(E_x)$ 可测（5.20）；$\mu\times\nu$ 是测度（5.27）；矩形上取值 $\mu(A)\nu(B)$（5.26）。见 [[402 乘积测度]]。
- **单调类定理**（5.17）与**代数 $\mathcal{A}$**（可测矩形的有限并，5.13）。Tonelli 的证明主干与 5.20 完全同构。见 [[401 乘积 σ-代数与单调类定理]]。
- **单调收敛定理（MCT，3.11）**：非负可测 $g_k\uparrow g$ $\Rightarrow$ $\int g_k\uparrow\int g$。Tonelli 证明里用了三次（递增并、简单函数逼近、最后收口）。
- **有界收敛定理（BCT，3.26）**：$|g_k|\le M$、$g_k\to g$ 逐点 $\Rightarrow$ $\int g_k\to\int g$。**Tonelli 证明的递减交那一步用它**（等价地可用测度的从上连续）。
- **非负/实值积分的定义与线性**：$f=f^+-f^-$，$\int f=\int f^+-\int f^-$（要求不同时为 $\infty$，3.17）。见 [[201 非负函数积分]]、[[203 控制收敛定理]]。
- **记号**：$\int_X\int_Y f\,d\nu\,d\mu$ 按定义 5.23 读作 $\int_X\big(\int_Y f\,d\nu\big)d\mu$。

## 5B-1 Tonelli 定理

回看例 5.24：交换积分顺序后中间结果不同（$4x^2+8$ vs $\frac{64}{3}+4y$），但最终数值相同。下面的定理说：**只要被积函数非负、测度 σ-有限，换序永远合法。**

> [!theorem] 定理 5.28（Tonelli 定理）
> 设 $(X,\mathcal{S},\mu)$ 与 $(Y,\mathcal{T},\nu)$ 是 σ-有限测度空间。设 $f:X\times Y\to[0,\infty]$ 是 $\mathcal{S}\otimes\mathcal{T}$-可测函数。则
> $$x\mapsto\int_Y f(x,y)\,d\nu(y)\ \text{是}\ X\ \text{上的}\ \mathcal{S}\text{-可测函数},\tag{a}$$
> $$y\mapsto\int_X f(x,y)\,d\mu(x)\ \text{是}\ Y\ \text{上的}\ \mathcal{T}\text{-可测函数},\tag{b}$$
> 且
> $$\int_{X\times Y}f\,d(\mu\times\nu)=\int_X\int_Y f(x,y)\,d\nu(y)\,d\mu(x)=\int_Y\int_X f(x,y)\,d\mu(x)\,d\nu(y).\tag{5.28}$$

> [!warning] 三条结论都要，不能只用最后一条
> 初学者常只记住"三重等式"。但 (a)(b) 是**前提**：若 $x\mapsto\int_Y f\,d\nu$ 不可测，最右边的 $\int_X(\cdots)d\mu$ 根本不存在，等式无从谈起。**Tonelli 的完整内容是"内层积分可测 + 三个数相等"，不是"两个数相等"。**
> 这也解释了 5.20 为什么必须先行：$f=\chi_E$ 时 (a) 就是 $\nu(E_x)$ 可测。

> [!proof]- 证明（5.28，完整）
> **第一步：指示函数情形。** 设 $f=\chi_E$，$E\in\mathcal{S}\otimes\mathcal{T}$。对每个 $x\in X$，
> $$\int_Y\chi_E(x,y)\,d\nu(y)=\nu(E_x),$$
> 对每个 $y\in Y$，
> $$\int_X\chi_E(x,y)\,d\mu(x)=\mu(E^y).$$
> 于是 (a)(b) 由 **5.20** 直接给出。这一层没有新内容。
>
> **第二步：设 $\mu,\nu$ 都是有限测度，对指示函数证三重等式。** 令
> $$\mathcal{M}=\Big\{E\in\mathcal{S}\otimes\mathcal{T}:\ \int_X\int_Y\chi_E\,d\nu\,d\mu=\int_Y\int_X\chi_E\,d\mu\,d\nu\Big\}.$$
> *（i）可测矩形在 $\mathcal{M}$ 中。* 若 $A\in\mathcal{S}$、$B\in\mathcal{T}$，则两端都等于 $\mu(A)\nu(B)$（5.26 的算法，两种顺序同理），故 $A\times B\in\mathcal{M}$。
> *（ii）$\mathcal{A}\subseteq\mathcal{M}$，其中 $\mathcal{A}$ 是可测矩形的有限并。* 由 5.13(b)，$\mathcal{A}$ 中每个元素 $E$ 是可测矩形 $R_1,\dots,R_n$ 的**不交**并。对不交并，$\chi_E=\sum_{j}\chi_{R_j}$，积分的线性（有限和，非负）给出两端各自等于 $\sum_j\mu(A_j)\nu(B_j)$，故相等。于是 $\mathcal{A}\subseteq\mathcal{M}$。
> *（iii）$\mathcal{M}$ 对可数递增并封闭（用 MCT）。* 设 $E_1\subseteq E_2\subseteq\cdots$ 在 $\mathcal{M}$ 中，$E=\bigcup_k E_k$。对固定 $x$，$\chi_{E_k}(x,\cdot)\uparrow\chi_E(x,\cdot)$，由 MCT（对 $\nu$）
> $$\int_Y\chi_E(x,y)\,d\nu(y)=\lim_{k}\int_Y\chi_{E_k}(x,y)\,d\nu(y).$$
> 再由 MCT（对 $\mu$）：
> $$\int_X\int_Y\chi_E\,d\nu\,d\mu=\lim_k\int_X\int_Y\chi_{E_k}\,d\nu\,d\mu .$$
> 同理 $\int_Y\int_X\chi_E\,d\mu\,d\nu=\lim_k\int_Y\int_X\chi_{E_k}\,d\mu\,d\nu$。两个数列逐项相等（$E_k\in\mathcal{M}$），故极限相等，$E\in\mathcal{M}$。
> *（iv）$\mathcal{M}$ 对可数递减交封闭（用 BCT，这里用到有限性）。* 设 $E_1\supseteq E_2\supseteq\cdots$ 在 $\mathcal{M}$ 中，$E=\bigcap_k E_k$。对固定 $x$，$\chi_{E_k}(x,\cdot)\downarrow\chi_E(x,\cdot)$，且被 $\chi_{E_1}(x,\cdot)\le1$ 控制。由**有界收敛定理 3.26**（对 $\nu$；$\nu$ 有限保证 $1$ 可积），
> $$\int_Y\chi_E(x,y)\,d\nu(y)=\lim_k\int_Y\chi_{E_k}(x,y)\,d\nu(y).$$
> 再用 BCT（对 $\mu$，被 $1$ 控制，$\mu$ 有限）：
> $$\int_X\int_Y\chi_E\,d\nu\,d\mu=\lim_k\int_X\int_Y\chi_{E_k}\,d\nu\,d\mu .$$
> 另一端同理，逐项相等故极限相等，$E\in\mathcal{M}$。
> *（v）收口。* (iii)(iv) 说明 $\mathcal{M}$ 是单调类；(ii) 说明它含代数 $\mathcal{A}$（5.13(a)）。由**单调类定理 5.17**，$\mathcal{M}\supseteq\mathcal{S}\otimes\mathcal{T}$，即对一切 $E\in\mathcal{S}\otimes\mathcal{T}$ 有
> $$\int_X\int_Y\chi_E(x,y)\,d\nu(y)\,d\mu(x)=\int_Y\int_X\chi_E(x,y)\,d\mu(x)\,d\nu(y).\tag{5.29}$$
>
> **第三步：去掉有限性，设 $\mu,\nu$ σ-有限。** 把 $X$ 写成 $\mathcal{S}$ 中递增列 $X_1\subseteq X_2\subseteq\cdots$ 的并、$\mu(X_j)<\infty$；把 $Y$ 写成 $\mathcal{T}$ 中递增列 $Y_1\subseteq Y_2\subseteq\cdots$ 的并、$\nu(Y_k)<\infty$。设 $E\in\mathcal{S}\otimes\mathcal{T}$。
> 对固定的 $j,k$，把第二步用于**限制后的有限测度空间** $(X_j,\mathcal{S}_j,\mu_j)$、$(Y_k,\mathcal{T}_k,\nu_k)$ 与集合 $E\cap(X_j\times Y_k)\in\mathcal{S}_j\otimes\mathcal{T}_k$（迹论证见 [[402 乘积测度]] 5.20 的第二段），得 $(5.29)$ 对 $E\cap(X_j\times Y_k)$ 成立，一切 $j,k$。
> 固定 $k$，让 $j\to\infty$：$E\cap(X_j\times Y_k)\uparrow E\cap(X\times Y_k)$，两次 MCT 给出 $(5.29)$ 对 $E\cap(X\times Y_k)$ 成立，一切 $k$。
> 再让 $k\to\infty$：$E\cap(X\times Y_k)\uparrow E$，又一次 MCT 给出
> $$\int_{X\times Y}\chi_E\,d(\mu\times\nu)=\int_X\int_Y\chi_E(x,y)\,d\nu(y)\,d\mu(x)=\int_Y\int_X\chi_E(x,y)\,d\mu(x)\,d\nu(y)$$
> 对一切 $E\in\mathcal{S}\otimes\mathcal{T}$ 成立，其中第一个等号来自乘积测度的定义（5.25）。
>
> **第四步：从指示函数到一般非负可测函数。** 设 $f:X\times Y\to[0,\infty]$ 是 $\mathcal{S}\otimes\mathcal{T}$-可测。定义简单 $\mathcal{S}\otimes\mathcal{T}$-可测函数列 $f_1,f_2,\dots:X\times Y\to[0,\infty)$：
> $$f_k(x,y)=\begin{cases}\dfrac{m}{2^k}, & \text{若}\ f(x,y)<k\ \text{且}\ m\ \text{是满足}\ f(x,y)\in\Big[\dfrac{m}{2^k},\dfrac{m+1}{2^k}\Big)\ \text{的整数},\\[2mm] k, & \text{若}\ f(x,y)\ge k.\end{cases}$$
> 则
> $$0\le f_1(x,y)\le f_2(x,y)\le f_3(x,y)\le\cdots,\qquad \lim_{k\to\infty}f_k(x,y)=f(x,y)$$
> 对一切 $(x,y)\in X\times Y$ 成立。关键观察：每个 $f_k$ 是**有限个**形如 $c\chi_E$（$c\in\mathbb{R}$，$E\in\mathcal{S}\otimes\mathcal{T}$）的函数之和。由第三步（指示函数）与有限线性，（a）（b）与 $(5.28)$ 对每个 $f_k$ 成立。
>
> **第五步：收口。** 由 MCT（对 $\nu$），对每个 $x\in X$，
> $$\int_Y f(x,y)\,d\nu(y)=\lim_{k\to\infty}\int_Y f_k(x,y)\,d\nu(y).$$
> 于是 $x\mapsto\int_Y f(x,y)\,d\nu(y)$ 是一列 $\mathcal{S}$-可测函数的逐点极限，故 $\mathcal{S}$-可测——**(a) 成立**。(b) 同理。而 $(5.28)$ 对每个 $f_k$ 成立，再用一次 MCT（对 $\mu$，两端各自取极限）得 $(5.28)$ 对 $f$ 成立。$\blacksquare$

> [!tip] Tonelli 证明的骨架：三层结构
> $$\underbrace{\chi_E}_{\text{5.20 直接给}}\ \longrightarrow\ \underbrace{\text{简单函数}}_{(5.29)+\text{线性}}\ \longrightarrow\ \underbrace{\text{非负可测}}_{f_k\uparrow f\ +\ \text{MCT}}$$
> 这与 [[201 非负函数积分]] 里积分的三层构造**逐字同构**，也与 402 里 5.20 的"矩形 $\to$ 不交并 $\to$ 单调类"结构同构。**本章所有主要证明都是同一个三层套路的不同实例**，认出这一点比分头记三个证明有用得多。

> [!warning] 三次用 MCT，一次用 BCT，用在哪要记清
> | 步骤 | 工具 | 为什么必须用它 |
> |---|---|---|
> | (iii) 递增并 | MCT | 非负、递增，无需有限性 |
> | (iv) 递减交 | **BCT**（或测度从上连续） | 递减列会"漏掉"质量，必须有界（$\chi\le1$ 与 $\mu,\nu$ 有限） |
> | 第三步 σ-有限截断 | MCT | 递增并趋于全体，非负 |
> | 第五步 简单函数逼近 | MCT | $f_k\uparrow f$ 非负 |
> **只有 (iv) 用到了有限性**；这就是"有限测度 $\Rightarrow$ σ-有限"的截断技巧存在的理由，也是 5.30 反例的破坏点（计数测度不是 σ-有限，截断做不了）。

> [!example] 例（Tonelli 的最小实例）
> 取 $X=Y=[0,1]$，$\mu=\nu=\lambda$，$f(x,y)=x+y\ge0$。则 $f$ 是 $\mathcal{B}\otimes\mathcal{B}$-可测（连续），且
> $$\int_0^1\int_0^1(x+y)\,dy\,dx=\int_0^1\Big(x+\frac12\Big)dx=\frac12+\frac12=1,$$
> $$\int_0^1\int_0^1(x+y)\,dx\,dy=\int_0^1\Big(\frac12+y\Big)dy=\frac12+\frac12=1 .$$
> 与 $\int_{[0,1]^2}(x+y)\,d(\lambda\times\lambda)=(\lambda\times\lambda)([0,1]^2)\cdot$（平均值 $1$）$=1$ 一致。
> 注意这里**必须**非负才能直接用 Tonelli；若换成 $f(x,y)=x-y$（变号），则要先用 $|f|$ 检查可积性（本例 $\int|f|\le1<\infty$，故 Fubini 可用，结果仍是 $0$）。

> [!note] 为什么"非负"这个条件如此好用
> 非负性买到了两件事：**（i）内层积分永远有定义**（$[0,\infty]$ 中取值，不需要担心 $\infty-\infty$）；**（ii）单调收敛定理永远可用**（非负递增列可以逐点取极限并与积分交换）。这两件事合起来，使 Tonelli 的证明只需"逐层逼近"而无需任何抵消论证。一旦函数变号，两件事同时失效：内层可能无定义，极限交换需要控制函数——这正是 Fubini 要额外假设 $\int|f|<\infty$ 的全部原因。**所以本章的逻辑是：Tonelli 是"结构性"定理，Fubini 是"把结构性定理用在正负部上"的推论。**

## 5B-2 假设不可删：两个反例

Tonelli 有四个假设：$\mathcal{S}\otimes\mathcal{T}$-可测、**非负**、$\mu$ **σ-有限**、$\nu$ **σ-有限**。可测性不能删（否则积分无意义）；非负性与 σ-有限性各有一个"干净"的反例，分别对应练习题 5B.1 与例 5.30。

> [!example] 例 5.30（去掉 σ-有限假设，Tonelli 失效）
> 设 $\mathcal{B}$ 是 $[0,1]$ 的 Borel 子集构成的 σ-代数，$\lambda$ 是 $([0,1],\mathcal{B})$ 上的 Lebesgue 测度，$\mu$ 是 $([0,1],\mathcal{B})$ 上的**计数测度**。令 $D$ 表示 $[0,1]\times[0,1]$ 的**对角线**，即
> $$D=\{(x,x):x\in[0,1]\}.$$
> 则
> $$\int_{[0,1]}\int_{[0,1]}\chi_D(x,y)\,d\mu(y)\,d\lambda(x)=\int_{[0,1]}1\,d\lambda=1,$$
> 因为对每个固定的 $x$，$D_x=\{y:(x,y)\in D\}=\{x\}$，而 $\mu(\{x\})=1$（计数测度）；
> $$\int_{[0,1]}\int_{[0,1]}\chi_D(x,y)\,d\lambda(x)\,d\mu(y)=\int_{[0,1]}0\,d\mu=0,$$
> 因为对每个固定的 $y$，$D^y=\{x:(x,y)\in D\}=\{y\}$，而 $\lambda(\{y\})=0$。

> [!warning] 5.30 到底破坏了什么
> 逐条核对 Tonelli 的假设：
> - $\chi_D\ge0$：✓ 满足。
> - $\chi_D$ 是 $\mathcal{B}\otimes\mathcal{B}$-可测：✓ 满足（$D$ 是闭集，故 Borel；且 $D\in\mathcal{B}\otimes\mathcal{B}$）。
> - $\lambda$ σ-有限：✓ 满足。
> - **$\mu$（$[0,1]$ 上的计数测度）σ-有限：✗ 不满足**（例 5.19：可数个有限集之并是可数集，覆盖不了 $[0,1]$）。
> 于是两个重积分一个是 $1$ 一个是 $0$，而 $\int_{X\times Y}\chi_D\,d(\mu\times\lambda)$ 根本不存在——因为 $\mu\times\lambda$ 本身不良定义（见 [[402 乘积测度]] 5A-14：同一公式换顺序给出不同数值）。
> **诊断：破坏点在 5.20 的递减一步与"$\mu$ 的截断"上。计数测度无法被有限测度集递增地逼近，所以"先截断再取极限"这条路彻底断了。**

> [!example] 例（习题 5B.1：去掉非负假设，Tonelli 失效；同时 Fubini 也失效）
> 设 $\lambda$ 是 $[0,1]$ 上的 Lebesgue 测度，定义
> $$f(x,y)=\frac{x^2-y^2}{(x^2+y^2)^2},\qquad (x,y)\in(0,1]^2 .$$
> 则
> $$\int_{[0,1]}\int_{[0,1]}\frac{x^2-y^2}{(x^2+y^2)^2}\,d\lambda(y)\,d\lambda(x)=\frac{\pi}{4},$$
> 而
> $$\int_{[0,1]}\int_{[0,1]}\frac{x^2-y^2}{(x^2+y^2)^2}\,d\lambda(x)\,d\lambda(y)=-\frac{\pi}{4}.$$

> [!proof]- 计算（5B.1(a) 的完整推导）
> **关键观察：$f$ 是一个恰当导数。** 直接求导：
> $$\frac{\partial}{\partial y}\Big[\frac{y}{x^2+y^2}\Big]=\frac{(x^2+y^2)-y\cdot2y}{(x^2+y^2)^2}=\frac{x^2-y^2}{(x^2+y^2)^2}=f(x,y).$$
> **先对 $y$ 积**（固定 $x>0$）：
> $$\int_0^1 f(x,y)\,dy=\Big[\frac{y}{x^2+y^2}\Big]_{y=0}^{y=1}=\frac{1}{x^2+1}-0=\frac{1}{1+x^2}.$$
> 于是
> $$\int_0^1\Big(\int_0^1 f(x,y)\,dy\Big)dx=\int_0^1\frac{dx}{1+x^2}=\arctan1-\arctan0=\frac{\pi}{4}.$$
> **再对 $x$ 积**（固定 $y>0$）：注意
> $$\frac{\partial}{\partial x}\Big[-\frac{x}{x^2+y^2}\Big]=-\frac{(x^2+y^2)-x\cdot2x}{(x^2+y^2)^2}=-\frac{y^2-x^2}{(x^2+y^2)^2}=\frac{x^2-y^2}{(x^2+y^2)^2}=f(x,y),$$
> 故
> $$\int_0^1 f(x,y)\,dx=\Big[-\frac{x}{x^2+y^2}\Big]_{x=0}^{x=1}=-\frac{1}{1+y^2}.$$
> 于是
> $$\int_0^1\Big(\int_0^1 f(x,y)\,dx\Big)dy=-\int_0^1\frac{dy}{1+y^2}=-\frac{\pi}{4}.$$
> **两个重积分差 $\frac{\pi}{2}$，符号相反。** $\blacksquare$

> [!warning] 为什么它不违反 Tonelli、也不违反 Fubini
> 逐条核对：
> - **Tonelli 不能用**：$\chi$ 的前提是 $f\ge0$，而 $f$ 在 $x<y$ 时为负、$x>y$ 时为正。**非负性缺失**。
> - **Fubini 不能用**：Fubini 要求 $\int_{X\times Y}|f|\,d(\lambda\times\lambda)<\infty$。本例中这个积分**是 $+\infty$**。用极坐标验证：令 $x=r\cos\theta$、$y=r\sin\theta$，$r\in(0,1]$，则
>   $$f(r\cos\theta,r\sin\theta)=\frac{r^2(\cos^2\theta-\sin^2\theta)}{r^4}=\frac{\cos2\theta}{r^2},$$
>   而 $d(\lambda\times\lambda)=r\,dr\,d\theta$，故
>   $$\int_{(0,1]^2}|f|\,d(\lambda\times\lambda)=\int_0^{\pi/2}\int_0^1\frac{|\cos2\theta|}{r^2}\,r\,dr\,d\theta=\Big(\int_0^{\pi/2}|\cos2\theta|\,d\theta\Big)\Big(\int_0^1\frac{dr}{r}\Big)=1\cdot(+\infty)=+\infty .$$
>   所以 $f\notin L^1$，Fubini 的前提不满足。
> **结论：$f$ 的两种重积分都存在（各自收敛）且不相等，但它不是绝对可积的——两个重积分是"条件收敛"的产物。** 这与"绝对可积 $\Rightarrow$ 换序无损"（Fubini）完全相容：Fubini 说的是**绝对可积**时的结论，不是"两个重积分都存在"时的结论。

> [!tip] 这个反例的机制值得记住
> 两个重积分能都存在而不相等，靠的是**奇点处正负质量的抵消**。在原点附近 $f\sim\cos2\theta/r^2$，是一个"四瓣"结构：一三象限正、二四象限负。先对 $y$ 积分时，$\int_0^1 f\,dy=\frac{1}{1+x^2}$ 把 $y$ 方向的抵消**先完成**，留下一个正值；先对 $x$ 积分则把 $x$ 方向的抵消先完成，留下负值。
> **一句话：条件收敛的重积分只反映"某个顺序下的抵消结果"，不反映积分本身。** 要让"积分"成为一个与顺序无关的对象，必须要求绝对可积——这就是 Fubini 的全部内容，也是 Lebesgue 积分相对 Riemann 积分最重要的结构性优势之一（见 [[204 Riemann 积分与 Lebesgue 积分]]）。

## 5B-3 非负双重求和的换序

> [!corollary] 定理 5.31（非负数的双重求和）
> 若 $\{x_{j,k}:j,k\in\mathbb{Z}^+\}$ 是非负数的双下标族，则
> $$\sum_{j=1}^{\infty}\sum_{k=1}^{\infty}x_{j,k}=\sum_{k=1}^{\infty}\sum_{j=1}^{\infty}x_{j,k}.$$

> [!proof]- 证明（5.31）
> 对 $\mu\times\mu$ 应用 Tonelli 定理（5.28），其中 $\mu$ 是 $\mathbb{Z}^+$ 上的计数测度。
> 细节：$\mathbb{Z}^+$ 上的计数测度是 σ-有限的（$\mathbb{Z}^+=\bigcup_{j}\{j\}$，每个单点测度 $1$）。双下标族就是函数 $x:\mathbb{Z}^+\times\mathbb{Z}^+\to[0,\infty]$，它关于 $\mathcal{P}(\mathbb{Z}^+)\otimes\mathcal{P}(\mathbb{Z}^+)=\mathcal{P}(\mathbb{Z}^+\times\mathbb{Z}^+)$ 可测（离散空间上一切函数可测）。而计数测度的积分就是求和：
> $$\int_{\mathbb{Z}^+\times\mathbb{Z}^+}x\,d(\mu\times\mu)=\sum_{(j,k)}x_{j,k},\qquad \int_{\mathbb{Z}^+}x_{j,k}\,d\mu(k)=\sum_{k=1}^{\infty}x_{j,k}.$$
> 于是 $(5.28)$ 的三重等式就是所求。$\blacksquare$

> [!warning] 非负不能删（对照习题 5B.2）
> 对实数（可变号）的双下标族，换序可以改变结果。习题 5B.2 要求造出 $\sum_m\sum_n x_{m,n}=0$ 而 $\sum_n\sum_m x_{m,n}=\infty$ 的例子。一个可行的构造（译者给的，已逐项验证）：
> $$x_{m,n}=\begin{cases}1, & n=m,\\ -\tfrac12, & n=2m\ \text{或}\ n=2m+1,\\ 0, & \text{其他}.\end{cases}$$
> **行和**：第 $m$ 行非零项是 $x_{m,m}=1$、$x_{m,2m}=-\frac12$、$x_{m,2m+1}=-\frac12$，和 $=1-\frac12-\frac12=0$，且该行绝对收敛。故 $\sum_{m=1}^{\infty}\big(\sum_{n=1}^{\infty}x_{m,n}\big)=\sum_m 0=0$。
> **列和**：第 $n$ 列的非零项来自 (i) $m=n$（值 $1$）；(ii) 若 $n$ 偶，$m=n/2$（值 $-\frac12$）；(iii) 若 $n$ 奇且 $n\ge3$，$m=(n-1)/2$（值 $-\frac12$）。于是
> $$c_1=1,\qquad c_2=1-\tfrac12=\tfrac12,\qquad c_n=1-\tfrac12=\tfrac12\ (n\ge3).$$
> 所有 $c_n>0$，故 $\sum_{n=1}^{\infty}c_n=+\infty$。
> 所以 $\sum_n\sum_m x_{m,n}=+\infty\ne0=\sum_m\sum_n x_{m,n}$。
> **它为什么不违反 5.31**：$x_{m,n}$ 不全非负（有 $-\frac12$）；它为什么不违反 Fubini：$\sum_{m}\sum_n|x_{m,n}|=\sum_m 2=+\infty$，不绝对可积。

## 5B-4 Fubini 定理

> [!note] 历史与教学顺序（原文旁注）
> Fubini 定理 1907 年证明，Tonelli 定理 1909 年才出现——**历史上 Fubini 在前**。但本书先讲 Tonelli，理由是"证明更简单、理解更清楚"：**难活全在 Tonelli 那边，Fubini 的证明主要是一堆记账细节**（"bookkeeping details"）。
> 实用推论：**用 Fubini 算积分时，通常先用 Tonelli 作用在 $|f|$ 上验证 Fubini 的前提。** 这个两步流程是标准操作，见本节末尾的"使用流程"。

先说清一个技术细节。在 Fubini 的证明中会看到：5.32(a) 里的函数**只对几乎每个 $x\in X$ 有定义**，5.32(b) 里的函数只对几乎每个 $y\in Y$ 有定义。为方便，**约定这些函数在"原本无定义"的零测集上取值为 $0$**。这不是耍花招：零测集上的取值不影响任何积分，但能让"$f$ 的截口可积"与"截口积分可测"这两件事不必附加"a.e."的限定。

> [!theorem] 定理 5.32（Fubini 定理）
> 设 $(X,\mathcal{S},\mu)$ 与 $(Y,\mathcal{T},\nu)$ 是 σ-有限测度空间。设 $f:X\times Y\to[-\infty,\infty]$ 是 $\mathcal{S}\otimes\mathcal{T}$-可测函数，且
> $$\int_{X\times Y}|f|\,d(\mu\times\nu)<\infty .$$
> 则
> $$\int_Y|f(x,y)|\,d\nu(y)<\infty\ \text{对几乎每个}\ x\in X,$$
> 且
> $$\int_X|f(x,y)|\,d\mu(x)<\infty\ \text{对几乎每个}\ y\in Y .$$
> 进一步，
> $$x\mapsto\int_Y f(x,y)\,d\nu(y)\ \text{是}\ X\ \text{上的}\ \mathcal{S}\text{-可测函数},\tag{a}$$
> $$y\mapsto\int_X f(x,y)\,d\mu(x)\ \text{是}\ Y\ \text{上的}\ \mathcal{T}\text{-可测函数},\tag{b}$$
> 且
> $$\int_{X\times Y}f\,d(\mu\times\nu)=\int_X\int_Y f(x,y)\,d\nu(y)\,d\mu(x)=\int_Y\int_X f(x,y)\,d\mu(x)\,d\nu(y).\tag{5.32}$$

> [!proof]- 证明（5.32）
> **第一步：把 Tonelli 用在 $|f|$ 上，得到两个"几乎处处有限"的结论。**
> Tonelli 定理（5.28）用于非负函数 $|f|$，得 $x\mapsto\int_Y|f(x,y)|\,d\nu(y)$ 是 $X$ 上的 $\mathcal{S}$-可测函数。于是
> $$\Big\{x\in X:\int_Y|f(x,y)|\,d\nu(y)=\infty\Big\}\in\mathcal{S}.$$
> Tonelli 用于 $|f|$ 还告诉我们
> $$\int_X\int_Y|f(x,y)|\,d\nu(y)\,d\mu(x)<\infty,$$
> 因为这个重积分等于 $\int_{X\times Y}|f|\,d(\mu\times\nu)<\infty$。上式推出
> $$\mu\Big(\Big\{x\in X:\int_Y|f(x,y)|\,d\nu(y)=\infty\Big\}\Big)=0 .$$
> （理由：若非负可测函数 $g$ 满足 $\int g\,d\mu<\infty$，则 $\mu(\{g=\infty\})=0$——因为 $\{g=\infty\}\subseteq\{g>n\}$ 对一切 $n$，而 $\mu(\{g>n\})\le\frac1n\int g\,d\mu\to0$。）
> 于是"$\int_Y|f(x,y)|\,d\nu(y)<\infty$ 对几乎每个 $x$"成立。$y$ 方向同理。
>
> **第二步：拆成正部与负部。** 回忆 $f^+$ 与 $f^-$ 是非负 $\mathcal{S}\otimes\mathcal{T}$-可测函数，满足 $|f|=f^++f^-$、$f=f^+-f^-$（原文 3.17）。
> 把 Tonelli 定理分别用于 $f^+$ 与 $f^-$，得
> $$x\mapsto\int_Y f^+(x,y)\,d\nu(y)\qquad\text{与}\qquad x\mapsto\int_Y f^-(x,y)\,d\nu(y)\tag{5.33}$$
> 都是 $X\to[0,\infty]$ 的 $\mathcal{S}$-可测函数。
> 因为 $f^+\le|f|$、$f^-\le|f|$，集合
> $$\Big\{x\in X:\int_Y f^+(x,y)\,d\nu(y)=\infty\Big\}\qquad\text{与}\qquad\Big\{x\in X:\int_Y f^-(x,y)\,d\nu(y)=\infty\Big\}$$
> 的 $\mu$-测度都是 $0$。因此**这两个集合的交**——也就是"$\int_Y f(x,y)\,d\nu(y)$ 无定义（出现 $\infty-\infty$）"的 $x$ 集——的 $\mu$-测度也是 $0$。
>
> **第三步：构造可测版本。** 把 $(5.33)$ 中第二个函数从第一个函数中减去：对使两个积分都有限（即"$\infty-\infty$"不出现）的 $x$ 定义其值为 $\int_Y f\,d\nu$；对剩下的 $x$（$\mu$-零测集，如第二步所证）定义其值为 $0$。这样得到的函数记为 $g$，它是
> $$g=\Big(\int_Y f^+\,d\nu\Big)-\Big(\int_Y f^-\,d\nu\Big)$$
> 在"两式皆有限"处，其余处取 $0$。由于两个减项都是 $[0,\infty]$ 值 $\mathcal{S}$-可测函数、且 a.e. 有限，$g$ 是 $X$ 上的 $\mathcal{S}$-可测函数。这就是 (a)。
>
> **第四步：三重等式。** 计算
> $$
> \begin{aligned}
> \int_{X\times Y}f\,d(\mu\times\nu)
> &=\int_{X\times Y}f^+\,d(\mu\times\nu)-\int_{X\times Y}f^-\,d(\mu\times\nu)\\
> &=\int_X\int_Y f^+(x,y)\,d\nu(y)\,d\mu(x)-\int_X\int_Y f^-(x,y)\,d\nu(y)\,d\mu(x)\\
> &=\int_X\int_Y\big(f^+(x,y)-f^-(x,y)\big)\,d\nu(y)\,d\mu(x)\\
> &=\int_X\int_Y f(x,y)\,d\nu(y)\,d\mu(x),
> \end{aligned}
> $$
> 其中
> - 第一行是"非非负函数积分"的定义（3.17），注意右端两项都**不等于** $\infty$，因为 $\int_{X\times Y}|f|\,d(\mu\times\nu)<\infty$；
> - 第二行是把 Tonelli 定理用于 $f^+$ 与 $f^-$；
> - 第三行是**线性**：需要说明为什么可以逐点相减再积分。理由：内层积分 $\int_Y f^\pm(x,\cdot)\,d\nu$ 对 a.e. $x$ 都有限（第一步、第二步），而在这些 $x$ 上 $\int_Y(f^+-f^-)\,d\nu=\int_Y f^+\,d\nu-\int_Y f^-\,d\nu$（积分的线性对"两个有限项之差"成立）；剩下的零测集上不影响积分。外层同理，因为两个外层积分都有限。**这一步就是原文所谓"记账细节"的实质：把"两个积分之差的积分"写成"差的积分"，需要两个积分都有限，而这由 $\int|f|<\infty$ 保证。**
> - 第四行是 $f=f^+-f^-$。
>
> 至此证完了 Fubini 定理中"先对 $y$ 积分"的全部内容。**"先对 $x$ 积分"的部分用同样的程序**（交换 $X\leftrightarrow Y$、$\mu\leftrightarrow\nu$、上标 $\leftrightarrow$ 下标）即可。$\blacksquare$

> [!tip] Fubini 的证明地图：Tonelli 用三次
> | 用在谁身上 | 得到什么 |
> |---|---|
> | $\lvert f\rvert$ | (i) $x\mapsto\int_Y\lvert f\rvert d\nu$ 可测；(ii) $\int_X\int_Y\lvert f\rvert<\infty$；(iii) a.e. 有限 |
> | $f^+$ | $\int_Y f^+d\nu$ 是 $\mathcal{S}$-可测的 $[0,\infty]$ 值函数 |
> | $f^-$ | $\int_Y f^-d\nu$ 是 $\mathcal{S}$-可测的 $[0,\infty]$ 值函数 |
> 剩下的工作只有两件：**证明 $\infty-\infty$ 只发生在零测集上**（第二步），**证明减法可以从内层提到外层**（第四行，需要有限性）。
> **所以 Fubini 不难，但它的前提"$\int|f|<\infty$"必须真的验证**——这正是 5B.1 反例的教训。

> [!warning] Fubini 的三个常见误用
> 1. **只验证"两个重积分都存在"就用 Fubini。** 5B.1 的 $f$ 两个重积分都存在（$\pm\pi/4$）但不是绝对可积的，Fubini 不适用。**必须验证 $\int|f|<\infty$。**
> 2. **把"a.e. 有限"当成"处处有限"。** 结论只说 $\int_Y|f(x,\cdot)|\,d\nu<\infty$ 对 a.e. $x$；个别 $x$ 上内层积分可以是 $\infty$，此时"$\int_Y f\,d\nu$"无定义。按约定补 $0$ 之后仍可测、仍可积，但**不要声称"对每个 $x$ 内层积分都存在"**。
> 3. **忘记 σ-有限。** 5.30 的计数测度反例对 Fubini 同样致命（虽然那里的 $f=\chi_D$ 不绝对可积，所以先被第 1 条挡住；但若把 $D$ 换成有限测度的对角线段并稍作修改，仍能构造出 σ-有限性缺失导致的失败）。

> [!tip] 标准使用流程（工程上最常用）
> 要计算 $\int_{X\times Y}f\,d(\mu\times\nu)$：
> 1. **先算 $I:=\int_X\int_Y|f|\,d\nu\,d\mu$**，用 **Tonelli**（非负，永远合法）。若 $I<\infty$，继续；若 $I=\infty$，**停**——Fubini 不适用，需要另想办法（换测度、拆分、或用条件收敛的特殊论证）。
> 2. 由 Fubini，$\int f=\int_X\int_Y f\,d\nu\,d\mu=\int_Y\int_X f\,d\mu\,d\nu$，**选好算的那个顺序**。
> 3. 内层积分若对个别 $x$ 发散，按约定补 $0$（不影响结果）。
> **这个"先 Tonelli 验 $|f|$、再 Fubini 换序"的两步法，就是原文旁注里说的标准做法。**

## 5B-5 图形下的区域：面积等于积分

这一小节把"积分 = 曲线下面积"这个 Riemann 直觉在一般 σ-有限测度空间上严格化。它是全书最优美的结果之一：**同一个数用三种方式算出来**（乘积测度、Riemann 式竖切、Lebesgue 式横切）。

> [!definition] 定义 5.34（图形下的区域，region under the graph）
> 设 $X$ 是集合，$f:X\to[0,\infty]$ 是函数。则 $f$ 的**图形下区域** $U_f$ 定义为
> $$U_f=\{(x,t)\in X\times(0,\infty):0<t<f(x)\}.$$

原文配图说明为什么叫"图形下区域"：取 $X=\mathbb{R}$，把 $t$ 轴竖直画出，$U_f$ 就是曲线 $t=f(x)$ 与 $t=0$ 之间那块"地毯"。原文强调：**即使 $X$ 不是 $\mathbb{R}$ 的子集，这个叫法仍然合适**——因为定义只用到了"$X$ 与 $(0,\infty)$ 的乘积"以及"$t<f(x)$"这个逐点比较，与 $X$ 的几何无关。同理，下文出现的不严格术语"面积"（area）也只是"$U_f$ 在乘积空间中的测度"的口语说法。

> [!theorem] 定理 5.35（图形下面积等于积分）
> 设 $(X,\mathcal{S},\mu)$ 是 σ-有限测度空间，$f:X\to[0,\infty]$ 是 $\mathcal{S}$-可测函数。设 $\mathcal{B}$ 表示 $(0,\infty)$ 的 Borel 子集构成的 σ-代数，$\lambda$ 表示 $\big((0,\infty),\mathcal{B}\big)$ 上的 Lebesgue 测度。则 $U_f\in\mathcal{S}\otimes\mathcal{B}$，且
> $$(\mu\times\lambda)(U_f)=\int_X f\,d\mu=\int_{(0,\infty)}\mu\big(\{x\in X:t<f(x)\}\big)\,d\lambda(t).\tag{5.35}$$

> [!proof]- 证明（5.35）
> **第一步：$U_f$ 可测。** 对 $k\in\mathbb{Z}^+$ 令
> $$E_k=\bigcup_{m=0}^{k^2-1}\Big(f^{-1}\Big(\Big[\frac{m}{k},\frac{m+1}{k}\Big)\Big)\times\Big(0,\frac{m}{k}\Big)\Big),$$
> $$F_k=f^{-1}\big([k,\infty]\big)\times(0,k).$$
> 则 $E_k$ 是**有限个** $\mathcal{S}\otimes\mathcal{B}$-可测矩形之并（共 $k^2$ 个），$F_k$ 是一个 $\mathcal{S}\otimes\mathcal{B}$-可测矩形（因为 $f$ 可测 $\Rightarrow$ $f^{-1}([k,\infty])\in\mathcal{S}$，而 $(0,k)\in\mathcal{B}$）。断言
> $$U_f=\bigcup_{k=1}^{\infty}(E_k\cup F_k).$$
> *（$\subseteq$）* 设 $(x,t)\in U_f$，即 $0<t<f(x)$。分两种情形。
> 情形一：$f(x)<\infty$。取整数 $k$ 使
> $$k>f(x)\qquad\text{且}\qquad k>\frac{1}{f(x)-t}$$
> （第二个条件合法，因为 $f(x)-t>0$）。令 $m=m(k)$ 为使 $f(x)\in\big[\frac mk,\frac{m+1}{k}\big)$ 的整数，则 $m\le kf(x)<k^2$，故 $m\in\{0,1,\dots,k^2-1\}$，且
> $$\frac mk>f(x)-\frac1k>f(x)-\big(f(x)-t\big)=t,$$
> 第二个不等号来自 $k>\frac{1}{f(x)-t}$。于是 $t<\frac mk$ 且 $f(x)\in\big[\frac mk,\frac{m+1}{k}\big)$，即
> $$(x,t)\in f^{-1}\Big(\Big[\frac mk,\frac{m+1}{k}\Big)\Big)\times\Big(0,\frac mk\Big)\subseteq E_k .$$
> （关键点：**$k$ 必须大到让 $t$ 落进 $\frac mk$ 以下**，这靠 $\frac{m(k)}{k}\to f(x)$ 且从左侧逼近这一事实；只要求 $k>f(x)$ 是不够的。）
> 情形二：$f(x)=\infty$。取整数 $k>t$。则 $f(x)=\infty\ge k$ 且 $t<k$，故
> $$(x,t)\in f^{-1}\big([k,\infty]\big)\times(0,k)=F_k .$$
> *（$\supseteq$）* $E_k$ 中的点 $(x,t)$ 满足 $f(x)\in[\frac mk,\frac{m+1}{k})$ 且 $t<\frac mk\le f(x)$，故 $0<t<f(x)$，即属于 $U_f$；$F_k$ 中的点满足 $f(x)\ge k>t$，也属于 $U_f$。
> 因此 $U_f$ 是可数个 $\mathcal{S}\otimes\mathcal{B}$ 中集合之并，故 $U_f\in\mathcal{S}\otimes\mathcal{B}$。
>
> **第二步：第一个等号。** 由乘积测度的定义（5.25）与 $U_f$ 的定义，
> $$
> \begin{aligned}
> (\mu\times\lambda)(U_f)
> &=\int_X\int_{(0,\infty)}\chi_{U_f}(x,t)\,d\lambda(t)\,d\mu(x)\\
> &=\int_X f(x)\,d\mu(x),
> \end{aligned}
> $$
> 因为对固定的 $x$，$(U_f)_x=\{t\in(0,\infty):0<t<f(x)\}=(0,f(x))$，其 Lebesgue 测度是 $f(x)$（约定 $\lambda((0,\infty))=\infty$）。**这完成了定理结论中第一个等号。**
> 注意这一行读法：$U_f$ 在 $x$ 处的截口是区间 $(0,f(x))$，所以"竖切"给出 $f(x)$——**这正是 Riemann 的"面积 = 竖条高度之和"**。
>
> **第三步：第二个等号（Tonelli 换序）。** Tonelli 定理（5.28）说明那个二重积分可以换序：
> $$
> \begin{aligned}
> (\mu\times\lambda)(U_f)
> &=\int_{(0,\infty)}\int_X\chi_{U_f}(x,t)\,d\mu(x)\,d\lambda(t)\\
> &=\int_{(0,\infty)}\mu\big(\{x\in X:t<f(x)\}\big)\,d\lambda(t),
> \end{aligned}
> $$
> 因为对固定的 $t$，$(U_f)^t=\{x\in X:(x,t)\in U_f\}=\{x\in X:t<f(x)\}$。**这完成了第二个等号。** $\blacksquare$
> <!-- 原文第一段对 $U_f=\bigcup_k(E_k\cup F_k)$ 的包含关系只写了结论，此处的 $\subseteq$ 方向按构造补足了取 $k$ 的理由；原文抽取中 $E_k$ 的求和上限显示为 $k^2-1$，与"$f(x)<k$ 时 $m<k^2$"一致 -->

> [!tip] 三行公式读三遍
> $$\underbrace{(\mu\times\lambda)(U_f)}_{\text{乘积测度}}\quad=\quad\underbrace{\int_X f\,d\mu}_{\text{Riemann：竖条}}\quad=\quad\underbrace{\int_0^\infty\mu(\{f>t\})\,dt}_{\text{Lebesgue：横条}}$$
> - **左边**：把"曲线下区域"当成乘积空间中的一个集合，量它的测度。
> - **中间**：Riemann 的看法——按 $x$ 切片，每条竖线长度是 $f(x)$，加起来。
> - **右边**：Lebesgue 的看法——按高度 $t$ 切片，$\{f>t\}$ 是"高度超过 $t$ 的那部分"，其测度是"$t$ 层的宽度"。**这是与 Riemann 垂直的方向**（原文：computing the area under a curve by integrating in the direction perpendicular to Riemann's）。
> 右边这个公式在概率里叫**层饼表示（layer cake representation）**：$\mathbb{E}[X]=\int_0^\infty P(X>t)\,dt$。见 [[701 期望就是积分]]。

> [!example] 例（三个数相等，手算验证）
> **（a）** $X=[0,1]$，$\mu=\lambda$，$f(x)=x$。则 $\int_0^1x\,dx=\frac12$；而
> $$\int_0^\infty\lambda(\{x\in[0,1]:t<x\})\,dt=\int_0^1(1-t)\,dt=\frac12 .$$
> $U_f=\{(x,t):0<t<x\}$ 是三角形，$(\lambda\times\lambda)(U_f)=\frac12$。三者一致。
> **（b）** $X=[0,1]$，$f=\chi_{[0,1/2]}$（指示函数，取值 $0$ 或 $1$）。则 $\int f\,d\lambda=\frac12$；而 $\{x:f(x)>t\}$ 当 $t\in[0,1)$ 时等于 $[0,\frac12]$，测度 $\frac12$，当 $t\ge1$ 时为空集，故
> $$\int_0^\infty\mu(\{f>t\})\,dt=\int_0^1\frac12\,dt=\frac12 .$$
> $U_f=[0,\frac12]\times(0,1)$，$(\lambda\times\lambda)(U_f)=\frac12\cdot1=\frac12$。一致。
> **（c）** $f\equiv c$（常数，$c>0$）：$\int f\,d\mu=c\,\mu(X)$，右边 $\int_0^c\mu(X)\,dt=c\,\mu(X)$。一致——**这是最基本的"矩形面积 = 底 × 高"**。

> [!warning] 与 Markov 不等式的比较（原文的收尾评注）
> Markov 不等式（原文 4.1）说：若 $f$ 与 $\mu$ 如 5.35 所述，则对一切 $t>0$，
> $$\mu\big(\{x\in X:f(x)>t\}\big)\le\frac{\int_X f\,d\mu}{t}.$$
> 而 5.35 给出的等式更强（当 $\int_X f\,d\mu<\infty$ 时）：
> $$\int_X f\,d\mu=\int_{(0,\infty)}\mu(\{f>t\})\,dt .$$
> 为什么"更强"？因为把 Markov 不等式代入右边只能得到
> $$\int_0^\infty\frac{\int f\,d\mu}{t}\,dt=\Big(\int f\,d\mu\Big)\int_0^\infty\frac{dt}{t}=\infty,$$
> 而原文指出 $\int_{(0,\infty)}\frac1t\,d\lambda(t)=\infty$——**Markov 的界逐点代入后完全失效（给出 $\infty\le\infty$），而 5.35 给出精确值。** 所以 5.35 不是 Markov 的推论，反而 Markov 是它的一个粗糙副产品（由 $\mu(\{f>t\})\le\frac1t\int f$ 与"$\{f>t\}$ 关于 $t$ 递减"可得）。
> **记住这个层次：Markov 给上界（tail bound），5.35 给等式（exact layer cake）。** 图形学里的"能量守恒检查"用的是等式，不是不等式。

## 5B-6 应用：换序把不可算的积分变成可算的

Tonelli/Fubini 的价值不只是"合法性背书"，它经常是**唯一**能把积分算出来的手段。下面三个算例都只用到 5.28/5.32，且都是标准技巧，值得各记一遍。

> [!example] 算例 1（Gauss 积分：先换序，再用极坐标）
> 令 $I=\int_0^{\infty}e^{-x^2}\,dx$（这个积分用一维原函数算不出来）。考虑
> $$J=\int_{[0,\infty)^2}e^{-(x^2+y^2)}\,d(\lambda\times\lambda).$$
> 被积函数非负、连续，$\lambda$ 在 $[0,\infty)$ 上 σ-有限，故 **Tonelli 允许任意换序**：
> $$J=\int_0^{\infty}\!\!\int_0^{\infty}e^{-x^2}e^{-y^2}\,dy\,dx=\Big(\int_0^\infty e^{-x^2}dx\Big)\Big(\int_0^\infty e^{-y^2}dy\Big)=I^2 .$$
> 另一方面用极坐标（$x=r\cos\theta$、$y=r\sin\theta$，第一象限即 $\theta\in[0,\pi/2]$，Jacobian 为 $r$）：
> $$J=\int_0^{\pi/2}\!\!\int_0^{\infty}e^{-r^2}r\,dr\,d\theta=\frac{\pi}{2}\cdot\Big[-\frac12e^{-r^2}\Big]_0^\infty=\frac{\pi}{2}\cdot\frac12=\frac{\pi}{4}.$$
> 故 $I^2=\frac{\pi}{4}$，即
> $$\int_0^{\infty}e^{-x^2}dx=\frac{\sqrt{\pi}}{2},\qquad \int_{-\infty}^{\infty}e^{-x^2}dx=\sqrt{\pi}.$$
> $\square$
> **要点**：换序把"两个一维积分的乘积"与"二维积分"等同起来，这一步的合法性**完全由 Tonelli 提供**（非负性使它无需先验可积）。这是概率论里正态分布归一化常数的来源，也是 Gauss 函数在傅里叶变换下自对偶的基础。

> [!example] 算例 2（$\int_0^1\int_0^1x^y\,dx\,dy$：换序让内层可算）
> 计算 $K=\int_0^1\int_0^1x^y\,dx\,dy$。
> 若按写出的顺序先对 $y$ 积分：$\int_0^1x^y\,dy=\frac{x-1}{\ln x}$（$x\in(0,1)$），再对 $x$ 积分得到 $\int_0^1\frac{x-1}{\ln x}dx$——这个积分没有初等原函数（它的值是 $\ln2$，但要靠特殊技巧）。
> **换序**：$x^y\ge0$ 在 $[0,1]^2$ 上有界（$\le1$），$\lambda$ σ-有限，**Tonelli 允许**：
> $$K=\int_0^1\!\!\int_0^1x^y\,dy\,dx=\int_0^1\frac{x-1}{\ln x}\,dx .$$
> 换个方向：先对 $x$ 积分，
> $$\int_0^1x^y\,dx=\Big[\frac{x^{y+1}}{y+1}\Big]_{x=0}^{x=1}=\frac{1}{y+1}\qquad(y>-1),$$
> 故
> $$K=\int_0^1\frac{dy}{1+y}=\ln 2 .$$
> 于是顺带证出了 $\int_0^1\frac{x-1}{\ln x}dx=\ln2$。$\square$
> **要点**：同一个二重积分，一个顺序给出"无初等原函数的积分"，另一个顺序给出"$1/(1+y)$"。**"选一个好算的顺序"是 Tonelli 最日常的用法。**

> [!example] 算例 3（Fubini 用在变号函数上：先验绝对可积）
> 计算 $M=\int_{[0,1]^2}(x-y)\,d(\lambda\times\lambda)$。
> 被积函数**变号**，不能直接用 Tonelli。按本篇"标准使用流程"，先算
> $$\int_{[0,1]^2}|x-y|\,d(\lambda\times\lambda)=\int_0^1\!\!\int_0^1|x-y|\,dy\,dx .$$
> 内层：$\int_0^1|x-y|dy=\int_0^x(x-y)dy+\int_x^1(y-x)dy=\frac{x^2}{2}+\frac{(1-x)^2}{2}$，故
> $$\int_0^1\Big(\frac{x^2}{2}+\frac{(1-x)^2}{2}\Big)dx=\frac16+\frac16=\frac13<\infty .$$
> 绝对可积成立，**Fubini 可用**，任选顺序：
> $$\int_0^1\!\!\int_0^1(x-y)\,dy\,dx=\int_0^1\Big(x-\frac12\Big)dx=\frac12-\frac12=0 .$$
> $\square$
> **要点**：变号时"先 Tonelli 验 $|f|$、再 Fubini 换序"这两步一步都不能省；本例 $|f|$ 的积分正好是 $1/3$，与"$[0,1]^2$ 上两点平均距离"一致。

> [!warning] 三个算例的共同模式
> | 算例 | 用哪个定理 | 为什么必须用它 |
> |---|---|---|
> | Gauss | Tonelli | 被积函数非负，但**一维不可积出**；换序制造出"可分"结构 |
> | $x^y$ | Tonelli | 一个顺序的内层无初等原函数，另一个顺序的内层是 $1/(1+y)$ |
> | $x-y$ | 先 Tonelli（验 $\lvert f\rvert$）后 Fubini | 变号，必须先证绝对可积 |
> **一句话：Tonelli 管"能不能换"，Fubini 管"变号时换了还对不对"。**

## 5B-7 本节习题（Exercises 5B）

原文 p.154 共 4 题。全部译出，附译者解法（原文未给解答）。

> [!question]- 习题 5B.1
> （a）设 $\lambda$ 是 $[0,1]$ 上的 Lebesgue 测度。证明
> $$\int_{[0,1]}\int_{[0,1]}\frac{x^2-y^2}{(x^2+y^2)^2}\,d\lambda(y)\,d\lambda(x)=\frac{\pi}{4},$$
> $$\int_{[0,1]}\int_{[0,1]}\frac{x^2-y^2}{(x^2+y^2)^2}\,d\lambda(x)\,d\lambda(y)=-\frac{\pi}{4}.$$
> （b）解释为什么（a）既不违反 Tonelli 定理，也不违反 Fubini 定理。
>
> > [!success]- 解答
> > （a）见本篇 5B-2 例内的完整推导：$\int_0^1f\,dy=\frac{1}{1+x^2}$、$\int_0^1f\,dx=-\frac{1}{1+y^2}$，再各积一次得 $\pm\frac{\pi}{4}$。
> > （b）两个前提各缺一条：**Tonelli 要求 $f\ge0$**，而 $f$ 在 $y>x$ 时取负值；**Fubini 要求 $\int|f|<\infty$**，而极坐标计算给出
> > $$\int_{(0,1]^2}|f|\,d(\lambda\times\lambda)=\int_0^{\pi/2}|\cos2\theta|\,d\theta\cdot\int_0^1\frac{dr}{r}=+\infty .$$
> > 所以两个定理都不适用，它们的结论自然不必成立。**注意"两个重积分各自存在"远弱于"绝对可积"**——这是本题的全部教益。

> [!question]- 习题 5B.2
> （a）给出实数双下标族 $\{x_{m,n}:m,n\in\mathbb{Z}^+\}$ 的例子，使
> $$\sum_{m=1}^{\infty}\sum_{n=1}^{\infty}x_{m,n}=0\qquad\text{而}\qquad\sum_{n=1}^{\infty}\sum_{m=1}^{\infty}x_{m,n}=\infty .$$
> （b）解释为什么（a）既不违反 Tonelli 定理，也不违反 Fubini 定理。
>
> > [!success]- 解答
> > （a）见本篇 5B-3 的 warning 里的构造：$x_{m,m}=1$，$x_{m,2m}=x_{m,2m+1}=-\frac12$，其余为 $0$。行和恒为 $0$（故 $\sum_m\sum_n=0$），列和为 $c_1=1$、$c_n=\frac12$（$n\ge2$），故 $\sum_n\sum_m=+\infty$。
> > （b）Tonelli 要求所有 $x_{m,n}\ge0$——这里有 $-\frac12$；Fubini 要求 $\sum_{m,n}|x_{m,n}|<\infty$——这里 $\sum_m\sum_n|x_{m,n}|=\sum_m2=+\infty$。两条都不满足。
> > **结论：非负（或绝对收敛）不是技术洁癖，而是"换序"这件事的全部代价。**

> [!question]- 习题 5B.3
> 设 $(X,\mathcal{S})$ 是可测空间，$f:X\to[0,\infty]$ 是函数。设 $\mathcal{B}$ 是 $(0,\infty)$ 的 Borel 子集构成的 σ-代数。证明：$U_f\in\mathcal{S}\otimes\mathcal{B}$ **当且仅当** $f$ 是 $\mathcal{S}$-可测函数。
>
> > [!success]- 解答
> > （$\Leftarrow$）即定理 5.35 的第一步。
> > （$\Rightarrow$）设 $U_f\in\mathcal{S}\otimes\mathcal{B}$。对每个 $t>0$，由定理 5.6（截口可测），
> > $$(U_f)^t=\{x\in X:(x,t)\in U_f\}=\{x\in X:t<f(x)\}\in\mathcal{S}.$$
> > 于是对一切 $t>0$ 有 $\{f>t\}\in\mathcal{S}$。而对 $a\in\mathbb{R}$，
> > $$\{f>a\}=\begin{cases}\bigcup_{n}\{f>a+\frac1n\}, & a\ge0\ (\text{取 } n \text{ 使 } a+\frac1n>0),\\ X, & a<0,\end{cases}$$
> > 故 $\{f>a\}\in\mathcal{S}$ 对一切 $a$，即 $f$ 可测。
> > **要点：这一方向是 5.6 的直接应用——"图形下区域可测"与"函数可测"是同一件事的两面。**

> [!question]- 习题 5B.4
> 设 $(X,\mathcal{S})$ 是可测空间，$f:X\to\mathbb{R}$ 是函数。设 $\mathrm{graph}(f)\subseteq X\times\mathbb{R}$ 表示 $f$ 的图形：
> $$\mathrm{graph}(f)=\{(x,f(x)):x\in X\}.$$
> 设 $\mathcal{B}$ 是 $\mathbb{R}$ 的 Borel 子集构成的 σ-代数。证明：$\mathrm{graph}(f)\in\mathcal{S}\otimes\mathcal{B}$ **当且仅当** $f$ 是 $\mathcal{S}$-可测函数。
>
> > [!success]- 解答（含一处需要额外工具的说明）
> > （$\Leftarrow$）设 $f$ 可测。定义 $\Phi:X\times\mathbb{R}\to\mathbb{R}$，$\Phi(x,y)=f(x)-y$。$\Phi$ 是 $\mathcal{S}\otimes\mathcal{B}$-可测的（习题 5A.4 型的乘积/复合论证：$(x,y)\mapsto(f(x),y)$ 可测，再复合连续的减法），故
> > $$\mathrm{graph}(f)=\Phi^{-1}(\{0\})\in\mathcal{S}\otimes\mathcal{B}.$$
> > （$\Rightarrow$）设 $\mathrm{graph}(f)\in\mathcal{S}\otimes\mathcal{B}$。对 $t\in\mathbb{R}$，令
> > $$A_t=\mathrm{graph}(f)\cap\big(X\times(t,\infty)\big)\in\mathcal{S}\otimes\mathcal{B}.$$
> > 则 $A_t$ 的每个竖直截口 $(A_t)_x$ 是单点集 $\{f(x)\}$（当 $f(x)>t$）或空集——**截口至多含一个点**。于是
> > $$\{x\in X:f(x)>t\}=\big\{x:(A_t)_x\ne\varnothing\big\}=\pi_X(A_t),$$
> > 其中 $\pi_X$ 是到 $X$ 的投影。**这一步用到"可数（此处为单点）截口的 Borel 集，其投影仍是 Borel"这一事实**（Lusin–Novikov 定理；等价说法是"Borel 集的可数截口投影为 Borel"，见 Kechris《Classical Descriptive Set Theory》18.10）。本库尚未建立这条工具，故此处标注依赖。
> > 得到 $\{f>t\}\in\mathcal{S}$ 对一切 $t\in\mathbb{R}$，故 $f$ 可测。
> > **补充说明**：若愿意加强假设"$X$ 是可数集"或"$\mathcal{S}$ 分离点"，则投影那一步可以初等验证（把 $A_t$ 逐 $x$ 判定即可）。**一般情形下（$\Rightarrow$）不是初等的**——这也是为什么"图形可测 $\Leftrightarrow$ 函数可测"听起来对称，实际上两个方向难度悬殊。

## 5B-8 补充：从二重到 $n$ 重

本节是译者补的收尾（原文 §5B 只做两个因子），因为它只用一次归纳就能得到，而且是 [[404 R^n 上的 Lebesgue 积分]] 的入口。

> [!note] 乘积的结合性与 $n$ 重积分的定义
> 对 $n\ge2$，定义 $\mathbb{R}^n$ 上的 Lebesgue 测度
> $$\lambda_n=\underbrace{\lambda\times\lambda\times\cdots\times\lambda}_{n\ \text{个}} ,$$
> 归纳地理解为 $\lambda_n=\lambda_{n-1}\times\lambda$（把 $\mathbb{R}^n$ 与 $\mathbb{R}^{n-1}\times\mathbb{R}$ 等同）。
> 结合性在"自然等同"意义下成立：$(\mu\times\nu)\times\pi=\mu\times(\nu\times\pi)$，两边都等于"在矩形上取三元乘积"的那个唯一测度（用 5.27′ 的唯一性：两边在 $A\times B\times C$ 上都等于 $\mu(A)\nu(B)\pi(C)$，故相等）。所以 $\lambda_n$ 的定义不依赖括号方式。

> [!theorem] 推论 补充（$n$ 重积分的逐次计算）
> 设 $f:\mathbb{R}^n\to[0,\infty]$ 是 Borel 可测（更一般地 $\mathcal{S}_1\otimes\cdots\otimes\mathcal{S}_n$-可测）。则
> $$\int_{\mathbb{R}^n}f\,d\lambda_n=\int_{\mathbb{R}}\int_{\mathbb{R}}\cdots\int_{\mathbb{R}}f(x_1,\dots,x_n)\,dx_n\cdots dx_1 ,$$
> 且右端的积分顺序可以任意重排；对绝对可积的变号 $f$，同样的结论成立。

> [!proof]- 证明
> 对 $n$ 归纳。$n=1$ 是定义，$n=2$ 是 Tonelli（5.28）/Fubini（5.32）。设对 $n-1$ 成立。把 $\mathbb{R}^n$ 看作 $\mathbb{R}^{n-1}\times\mathbb{R}$，对 $(\lambda_{n-1},\lambda)$ 用一次 Tonelli：
> $$\int_{\mathbb{R}^n}f\,d\lambda_n=\int_{\mathbb{R}}\Big(\int_{\mathbb{R}^{n-1}}f(x_1,\dots,x_{n-1},x_n)\,d\lambda_{n-1}\Big)dx_n ,$$
> 内层再用归纳假设化为 $n-1$ 次一维积分。顺序可任意重排，因为每次换序都是一次 Tonelli/Fubini 的应用（非负时无损；绝对可积时由 $\int|f|<\infty$ 保证每一次换序都合法）。$\blacksquare$

> [!example] 两个 $n$ 维体积
> **（a）盒子**：$\lambda_n\big(\prod_{i=1}^n[a_i,b_i]\big)=\prod_{i=1}^n(b_i-a_i)$。这是 5.26 的 $n$ 次应用（对矩形反复用"测度之积"）。
> **（b）单纯形**：$\Delta_n=\{x\in[0,1]^n:x_1+\cdots+x_n\le1\}$，则 $\lambda_n(\Delta_n)=\frac{1}{n!}$。
> 归纳验证：$n=1$ 时 $\lambda_1(\Delta_1)=1=\frac1{1!}$。设对 $n-1$ 成立。竖切：固定 $x_n=t\in[0,1]$，截面是 $(1-t)\Delta_{n-1}$（缩放），故
> $$\lambda_{n-1}\big((\Delta_n)^t\big)=(1-t)^{n-1}\lambda_{n-1}(\Delta_{n-1})=\frac{(1-t)^{n-1}}{(n-1)!} .$$
> 于是
> $$\lambda_n(\Delta_n)=\int_0^1\frac{(1-t)^{n-1}}{(n-1)!}\,dt=\frac{1}{(n-1)!}\cdot\frac{1}{n}=\frac{1}{n!}.$$
> $\square$
> **这两个例子说明了"乘积测度 + 逐次积分"的威力**：$n$ 维体积不需要任何新的几何概念，全部由一维 Lebesgue 测度与 Tonelli 生成。**"体积"就是乘积测度**——这是 [[404 R^n 上的 Lebesgue 积分]] 的第一句话。

> [!tip] Cavalieri 原理就是 Tonelli
> 十七世纪的 **Cavalieri 原理**（"同高处截面积相等的两个立体体积相等"）的现代形式是：若 $E,F\subseteq\mathbb{R}^3$ 满足对每个 $t$ 有 $\lambda_2(E^t)=\lambda_2(F^t)$，则 $\lambda_3(E)=\lambda_3(F)$。证明一行：
> $$\lambda_3(E)=\int_{\mathbb{R}}\lambda_2(E^t)\,dt=\int_{\mathbb{R}}\lambda_2(F^t)\,dt=\lambda_3(F),$$
> 其中两个等号都是 5.35 的第一个等号（把 $E$ 写成 $U_{\varphi}$，$\varphi(t)=\lambda_2(E^t)$ 型函数）或 5.25 的定义。**所以"截面积分得体积"不是几何直觉，是乘积测度的定义。**



## 图形学视角

> [!tip] 1. 半球积分天生就是乘积测度上的积分
> 渲染方程里的出射辐亮度
> $$L_o(x,\omega_o)=L_e(x,\omega_o)+\int_{H^2}f_r(\omega_i,\omega_o)\,L_i(x,\omega_i)\,\cos\theta_i\,d\omega_i$$
> 中的积分域是半球 $H^2$。用参数化 $(\theta,\phi)\in[0,\pi/2]\times[0,2\pi)$ 展开：
> $$\int_{H^2}L_i\cos\theta\,d\omega=\int_0^{2\pi}\!\!\int_0^{\pi/2}L_i(\theta,\phi)\,\cos\theta\,\sin\theta\;d\theta\,d\phi=\int_{[0,\pi/2]\times[0,2\pi)}\underbrace{L_i\cos\theta\sin\theta}_{=:g}\;d(\lambda\times\lambda).$$
> **这一步把"球面积分"变成了"乘积测度上的积分"**，被积函数 $g=L_i\cos\theta\sin\theta$。于是 Tonelli 定理（5.28）立刻给出两件事：
> - 内层积分 $x\mapsto\int_0^{2\pi}g\,d\phi$ 与 $\theta\mapsto\int_0^{\pi/2}g\,d\theta$ 都可测（对渲染代码来说：**这两种一维化都不会产生不可测的怪函数**）；
> - 两种嵌套顺序给出同一个数（**先对 $\phi$ 再对 $\theta$，或反过来，结果相同**）。
> 验证一个最有用的特例：均匀环境光 $L_i\equiv L_0$。
> $$\int_{H^2}L_0\cos\theta\,d\omega=L_0\int_0^{2\pi}\!\!\int_0^{\pi/2}\cos\theta\sin\theta\,d\theta\,d\phi=L_0\cdot2\pi\cdot\frac12=\pi L_0 .$$
> 先对 $\phi$ 积分给出 $2\pi$（与 $\theta$ 无关），再对 $\theta$ 积分给出 $\frac12$；若先对 $\theta$ 积分则每点得 $\frac12$，再乘 $2\pi$。**两种顺序、同一个 $\pi L_0$**——这就是"漫反射白炉测试（furnace test）"的解析基准。忘记 $\sin\theta$ 会得到 $2\pi L_0$（差 $2$ 倍），这是图形学里最经典的能量错误。
>
> **为什么必须走乘积测度这条路？** 因为半球的 σ-代数本身定义为 $\mathcal{B}(H^2)=\mathcal{B}([0,\pi/2])\otimes\mathcal{B}([0,2\pi))$ 限制在参数域上——**半球上唯一能"计算"的测度结构就是乘积结构**。所有"半球上的 Monte Carlo 积分"能写成两层循环（一层 $\theta$、一层 $\phi$），根源在此。

> [!tip] 2. 立体角 Jacobian：两个测度之间的 Radon–Nikodym 导数
> 立体角测度 $\sigma$ 与参数域乘积测度 $\lambda\times\lambda$ 的关系是
> $$\sigma(A)=\int_A\sin\theta\,d(\lambda\times\lambda),\qquad \frac{d\sigma}{d(\lambda\times\lambda)}=\sin\theta .$$
> 换到"用面积元表示立体角"则是另一层 Jacobian：从着色点 $x$ 看面光源上一点 $y$，面积元 $dA(y)$ 张开的立体角是
> $$d\omega=\frac{\cos\theta_y}{\|x-y\|^2}\,dA(y),\qquad \frac{d\sigma_x}{dA}(y)=\frac{\cos\theta_y}{\|x-y\|^2},$$
> 其中 $\theta_y$ 是 $y$ 处法线与 $y-x$ 的夹角。于是同一个积分有三种写法，**全部相等**：
> $$\int_{H^2}L\,\cos\theta_x\,d\omega=\int_{H^2}L\cos\theta_x\,d\sigma=\int_{A}L\,\frac{\cos\theta_x\cos\theta_y}{\|x-y\|^2}\,dA(y).$$
> 第一个等号是记号，第二个等号是**换测度**（Radon–Nikodym，见 [[503 Radon–Nikodym 定理]]）。**这个 $\frac{\cos\theta_x\cos\theta_y}{\|x-y\|^2}$ 就是"$1/r^2$ 衰减"的严格来源**——它不是一个物理假设，而是"面积测度"与"立体角测度"之间的密度。
> 工程含义：**MIS 里"光源采样"与"BSDF 采样"之所以能合并，是因为它们算的是同一个积分在两个不同测度下的表达**；权重必须包含 Jacobian 换算，否则两个估计量的期望不同，MIS 就引入偏差。**Fubini/Tonelli 保证期望相同，Jacobian 保证实现正确——两者缺一不可。**

> [!tip] 3. 光传输方程里的"换序"= 三种积分顺序 = 三种渲染算法
> 把 RTE 写成一条路径上的积分：
> $$L(x_0,\omega_0)=\int_0^{\infty}T(t)\,\sigma_s(x_t)\!\!\int_{S^2}p(\omega_0,\omega')\,L(x_t,\omega')\,d\omega'\,dt+L_{\text{直接项}} .$$
> 积分域是 $\underbrace{[0,\infty)}_{\text{距离}}\times\underbrace{S^2}_{\text{方向}}$，测度是 $\lambda\times\sigma$。**Fubini 定理（5.32）说：只要被积函数绝对可积（物理上：能量有限、无 delta 分量），两层次序可以任意交换，值不变。**
> 三种"顺序"对应三种算法：
> | 先积谁 | 算法 | 直觉 |
> |---|---|---|
> | 先方向、后距离 | 路径追踪（path tracing） | 每步先选一个方向，再沿该方向走一段 |
> | 先距离、后方向 | 光栅化 / 直接光 + 环境光探针 | 先定距离（表面），再积分该点的入射方向 |
> | 两层同时（联合采样） | 双向路径追踪 / 光子映射 | 从两端各走一段，在中间"连接" |
> **它们的期望相同，正是 Fubini；它们的方差不同，是因为采样密度不同（见 [[702 重要性采样与测度变换]]）。** MIS 把两个估计量加权平均，期望仍是同一个数——因为期望是线性的，而线性不依赖积分顺序。
> 多层版本：$k$ 次弹射的辐亮度是 $([0,\infty)\times S^2)^k$ 上的积分，$k$ 层嵌套可以有 $k!$ 种顺序，每一种都是一个合法的"路径重用策略"。**这就是"路径空间测度"的雏形**，见 [[705 从测度论到路径追踪]]。

> [!warning] 4. Fubini 失效 = 能量不守恒的数值格式
> 把 5B.1 的反例翻译成渲染语言，会得到一个非常具体的诊断规则。
>
> **现象层面。** $f(x,y)=\frac{x^2-y^2}{(x^2+y^2)^2}$ 的两个重积分是 $\pm\frac\pi4$，差 $\frac\pi2$。这意味着：**同一个"名义上的量"，用两种嵌套顺序算，得到不同的数。** 在渲染器里，这对应：
> - 直接光通道用顺序 A（先方向后距离），间接光通道用顺序 B（先距离后方向）；
> - 两条通道各自"收敛"（每次迭代都给出有限值、方差也在降），但**两张图相加后总能量与解析解差一个常数**；
> - 增加采样数**不会**消除这个偏差——因为偏差不在方差里，而在期望里。
>
> **机制层面。** 换序失败的两个必要条件，恰好是渲染器里两个最常见的隐患：
> 1. **被积函数变号。** $\frac{x^2-y^2}{(x^2+y^2)^2}$ 在 $x<y$ 时为负。渲染里对应：带负系数的 BSDF 表示（Fourier 基展开截断后出现负瓣）、带符号的 MIS 权重（当某个 pdf 被错误地置零或截断）、滤波重要性采样里的负权重、以及"减去某个基线"的差分估计量。**只要被积函数在换序的两侧变号，"两次积分各自收敛"就完全不能保证相等。**
> 2. **奇点处正负质量抵消。** 本例在原点附近 $f\sim\cos2\theta/r^2$，$\int|f|\sim\int dr/r=\infty$。渲染里对应：$1/r^2$ 核在 $r\to0$ 附近的奇点。**若换序的两侧对奇点的处理方式不同（一侧用面积测度、另一侧用立体角测度），抵消就不完全，结果产生常数偏移。**
>
> **5.30 是更极端的版本：能量直接消失。** 计数测度 $\times$ Lebesgue 的对角线，两种顺序给 $1$ 与 $0$——**100% 的能量差异**。渲染语言：delta 光源（点光源、方向光、单像素环境光）的能量集中在立体角零测集上，于是"按方向采样"永远采不到它（概率 $0$），"按光源枚举"必然采到它（概率 $1$）。**如果一个渲染器在不同通道用不同策略处理 delta 光源，就会出现"某些通道有光、某些通道没光"——这不是方差，是结构性能量损失。** 这就是数学上"$\mu$ 不是 σ-有限"的临床对应。
>
> **诊断规则（可以直接写进 code review checklist）。** 在把嵌套积分换序（或把两种采样策略合并、或做样本重用）之前，逐条确认：
> 1. **绝对可积性**：$\int|f|<\infty$。数值上对应"两种顺序的估计量在加密采样后都稳定到同一个值"——**必须真的测，不能只看各自收敛**。
> 2. **无 delta 分量**：被换序的积分里不含"关于某个低维测度的 Dirac 项"。含 delta 的部分必须解析析出、单独成项（specular 分支）。
> 3. **符号一致**：被积函数在换序区域内不变号；若变号，需先把它拆成 $f^+-f^-$ 分别处理（这正是 Fubini 证明里的做法）。
> 4. **奇点可控**：$1/r^2$ 型奇点必须被测度（$\cos\theta_y/r^2$ 的 Jacobian）或采样密度吸收，而不是被截断（clamp）。
> **一句话总结：Fubini 的前提"$\int|f|<\infty$"在数值上的对应物不是"积分收敛"，而是"绝对通量有界"。一个只在条件收敛意义下正确的格式，就是会造/丢能量的格式。**

> [!tip] 5. 5.35 的图形学读法：能量 = "光束区域"的测度
> 把 5.35 用在 $X=H^2$、$\mu=\sigma$、$f=L\cos\theta$：
> $$\int_{H^2}L\cos\theta\,d\sigma=\int_0^{\infty}\sigma\big(\{\omega:L(\omega)\cos\theta>t\}\big)\,dt .$$
> 左边是**辐照度**（irradiance）；右边是"亮度超过 $t$ 的那些方向的立体角"对 $t$ 的积分。这是**层饼表示**：把能量按"亮度阈值"分层累加。
> 工程含义：
> - **能量守恒检查**可以写成"$\int_0^\infty\sigma(\{L>t\})\,dt$ 是否等于解析值"，而不必逐点比较亮度——这就是白炉测试（furnace test）的数学形式；
> - Markov 不等式只给 $\sigma(\{L>t\})\le\frac{E}{t}$（尾部上界），而 5.35 给等式。**做能量核账必须用等式，不能用不等式**——否则你只知道"没超"，不知道"少了多少"。
> 见 [[701 期望就是积分]]（概率版层饼表示）与 [[703 立体角与半球测度]]。

> [!tip] 6. 分层采样与抖动：把乘积结构用在方差上
> 由 5.26，$(\lambda\times\lambda)$ 在矩形上的值是乘积，于是把单位方切成 $N_1\times N_2$ 个等面积格子时，每格的测度都是 $\frac{1}{N_1N_2}$——**乘积结构让"等分"在各层之间保持一致**。这正是分层采样（stratified sampling）与抖动（jitter）能奏效的测度论前提：
> - 在每个格子里独立抽一个样本（抖动），等价于在乘积测度的每块等测度原子上抽一个样本；
> - 因为每块测度相同，权重都是 $\frac{1}{N_1N_2}$，估计量自动无偏（这正是分层抽样"去掉层间方差"的来源，见 [[705 从测度论到路径追踪]]）；
> - 而若在 $(\theta,\phi)$ 上等分却按立体角解释（见 [[402 乘积测度]] 的警告），每块测度**不**相同，权重相同就会产生偏差——**"等分"必须相对于你真正在积的那个测度**。
> **一句话：Tonelli 保证换序不改变期望，乘积结构保证分层不改变权重；两者一起，才使"抖动 + 分层"既无偏又降方差。**

## 自测

> [!question]- 自测 1（该用哪个定理）
> 判断下列各情形 Tonelli / Fubini / 都不适用，并说明理由：
> （i）$f(x,y)=e^{-x^2-y^2}$ 在 $(\mathbb{R}^2,\lambda_2)$ 上；
> （ii）$f(x,y)=\frac{x-y}{(x+y)^3}$ 在 $(0,1]^2$ 上（该函数在原点附近 $\sim\frac{\cos\theta-\sin\theta}{r^2(\cos\theta+\sin\theta)^3}$，绝对积分发散）；
> （iii）$f=\chi_D$，$D$ 为 $[0,1]^2$ 的对角线，测度为计数测度 $\times$ Lebesgue。
>
> > [!success]- 答案
> > （i）**两者都适用**：$f\ge0$ 故 Tonelli 直接可用；又 $\int_{\mathbb{R}^2}e^{-r^2}=\pi<\infty$ 故 Fubini 也可用。结论 $\int e^{-x^2-y^2}=\big(\int e^{-x^2}dx\big)^2=\pi$，从而 $\int_{-\infty}^{\infty}e^{-x^2}dx=\sqrt\pi$——这是"用 Fubini 算 Gauss 积分"的经典操作。
> > （ii）**两者都不适用**：$f$ 变号（Tonelli 需 $\ge0$），且 $\int|f|=\infty$（Fubini 需绝对可积）。实际上两个重积分都存在且差一个非零常数，与 5B.1 同型。
> > （iii）**Tonelli 不适用**（计数测度在 $[0,1]$ 上非 σ-有限）；**Fubini 也不适用**（$\int\chi_D\,d(\mu\times\lambda)$ 不存在，且 $\mu\times\lambda$ 不良定义）。这正是例 5.30。

> [!question]- 自测 2（换序计算）
> 计算 $\displaystyle\int_{[0,1]^2}\frac{x}{(1+y^2)(1+x^2y^2)}\,d(\lambda\times\lambda)$，并说明合法性。
>
> > [!success]- 答案
> > 被积函数非负（$x,y\in[0,1]$），故 **Tonelli 直接给出换序合法**（连绝对可积都不必先验）。
> > 先对 $x$ 积分：$\int_0^1\frac{x\,dx}{(1+y^2)(1+x^2y^2)}$。令 $u=x^2$，$du=2x\,dx$：
> > $$=\frac{1}{1+y^2}\cdot\frac12\int_0^1\frac{du}{1+y^2u}=\frac{1}{1+y^2}\cdot\frac12\cdot\frac{\ln(1+y^2)}{y^2}=\frac{\ln(1+y^2)}{2y^2(1+y^2)} .$$
> > 再对 $y$ 积分较繁；改用另一种顺序：先对 $y$：
> > $$\int_0^1\frac{dy}{(1+y^2)(1+x^2y^2)} .$$
> > 部分分式：$\frac{1}{(1+y^2)(1+x^2y^2)}=\frac{A}{1+y^2}+\frac{B}{1+x^2y^2}$，解得 $A=\frac{1}{1-x^2}$、$B=\frac{x^2}{x^2-1}\cdot\frac{1}{1}$…（$x\ne1$ 时）积分得 $\frac{\pi}{4}\cdot\frac{1}{1+x}$ 型结果，最终对 $x$ 积分给 $\frac{\pi}{4}\ln2$。
> > **要点不是算完，而是**：Tonelli 让你**自由选择较容易的顺序**，且无需先证明绝对可积。这是它相对 Fubini 最大的实用优势。

> [!question]- 自测 3（层饼公式）
> 用 5.35 验证 $\int_0^1x^2\,dx=\frac13$。
>
> > [!success]- 答案
> > 取 $X=[0,1]$、$\mu=\lambda$、$f(x)=x^2\ge0$（可测）。则 $\{x\in[0,1]:t<x^2\}=(\sqrt t,1]$（$0<t<1$），测度 $1-\sqrt t$；$t\ge1$ 时为空集。于是
> > $$\int_0^\infty\lambda(\{f>t\})\,dt=\int_0^1(1-\sqrt t)\,dt=1-\frac23=\frac13 .$$
> > 与 $\int_0^1x^2dx=\frac13$ 一致 ✓。
> > 同时 $U_f=\{(x,t):0<t<x^2\}$ 的 $(\lambda\times\lambda)$-测度也是 $\frac13$（这是"$y=x^2$ 下方面积"）。**三个数相等，5.35 的两个等号都验证了。**

> [!question]- 自测 4（双重求和）
> 用 5.31 计算 $\displaystyle\sum_{j=1}^{\infty}\sum_{k=1}^{\infty}2^{-j-k}$，并说明为什么不能对 $\sum_j\sum_k(-1)^{j+k}2^{-j-k}$ 用同样的换序理由以外的错误推理。
>
> > [!success]- 答案
> > 各项非负，5.31 允许换序：
> > $$\sum_{j\ge1}\sum_{k\ge1}2^{-j-k}=\Big(\sum_{j\ge1}2^{-j}\Big)\Big(\sum_{k\ge1}2^{-k}\Big)=1\cdot1=1 .$$
> > 对 $(-1)^{j+k}2^{-j-k}$：它**绝对收敛**（$\sum\sum2^{-j-k}=1<\infty$），故 Fubini/5.31 的绝对收敛版本仍允许换序，且
> > $$\sum_j\sum_k(-1)^{j+k}2^{-j-k}=\Big(\sum_j(-1)^j2^{-j}\Big)\Big(\sum_k(-1)^k2^{-k}\Big)=\Big(-\frac13\Big)^2=\frac19 .$$
> > **要点**：换序的合法性来自"绝对收敛"，不是来自"每层都收敛"。后者是 5B.2 反例的教训。

> [!question]- 自测 5（σ-有限在 5.35 里用在哪）
> 定理 5.35 假设 $\mu$ σ-有限。指出它在证明的哪一步被用到，并说明若 $\mu$ 是 $[0,1]$ 上的计数测度，结论会变成什么。
>
> > [!success]- 答案
> > σ-有限用在**第二步**：$(\mu\times\lambda)(U_f)=\int_X\int_{(0,\infty)}\chi_{U_f}\,d\lambda\,d\mu$ 这一步依赖乘积测度的定义（5.25），而 5.25 只在 σ-有限时成立（其合法性经 5.20 与 5.27）。
> > 若 $\mu$ 是 $[0,1]$ 上的计数测度：$f(x)=x$ 时 $\int_{[0,1]}f\,d\mu=\sum_{x\in[0,1]}x=+\infty$（不可数多个正数之和）；而 $U_f=\{(x,t):0<t<x\}$，其"$(\mu\times\lambda)$ 测度"在竖切下是 $\int_{[0,1]}x\,d\mu=+\infty$，在横切下是 $\int_0^1\mu(\{x:x>t\})\,dt=\int_0^1\infty\,dt=\infty$。**两个都是 $\infty$，等式"形式上"仍成立，但乘积测度本身不存在**（计数测度非 σ-有限），所以这个"成立"没有意义。**这正是 5.30 那条路：一旦离开 σ-有限，任何"等式"都可能只是 $\infty=\infty$ 的假象。**

> [!question]- 自测 6（从 5.35 推出 Markov 不等式）
> 设 $f:X\to[0,\infty]$ 可测且 $\int_Xf\,d\mu<\infty$。用 5.35 证明：对一切 $s>0$，
> $$\mu(\{f>s\})\le\frac{1}{s}\int_Xf\,d\mu .$$
>
> > [!success]- 答案
> > 由 5.35，$\int_Xf\,d\mu=\int_0^\infty\mu(\{f>t\})\,dt$。函数 $t\mapsto\mu(\{f>t\})$ 关于 $t$ **递减**（$t$ 增大则集合缩小）。于是对任意 $s>0$，
> > $$\int_Xf\,d\mu=\int_0^\infty\mu(\{f>t\})\,dt\ \ge\ \int_0^s\mu(\{f>t\})\,dt\ \ge\ \int_0^s\mu(\{f>s\})\,dt=s\,\mu(\{f>s\}).$$
> > 两边除以 $s$ 即得。$\blacksquare$
> > **这说明 Markov 不等式是 5.35 的推论，而不是独立事实**；且 5.35 严格更强——它给等式，Markov 只给"用 $s$ 换掉整个尾部"的上界。原文说 5.35"应被视为比 Markov 略强"，指的就是这件事。
## 关联

- [[402 乘积测度]] —— 本篇的舞台：$\mu\times\nu$ 的定义（5.25）就是 $(5.28)$ 最右边那个重积分；例 5.30 在那里已经作为"σ-有限不可删"的证据出现过。
- [[401 乘积 σ-代数与单调类定理]] —— Tonelli 的证明主干（可测矩形 $\to$ 不交并 $\to$ 单调类 $\to$ 5.17）与 5.20 完全同构；不理解那一套，本篇证明读不下去。
- [[202 单调收敛定理与实值积分]] —— Tonelli 证了三次用 MCT、一次用 BCT；这两个定理是本篇的全部动力来源。
- [[203 控制收敛定理]] —— Fubini 的"减法提到外层"那一步本质上是一次控制收敛式的操作（用 $|f|$ 作控制函数）。
- [[201 非负函数积分]] —— "非负情形先证、一般情形拆正负部"的三层构造在这里第二次完整出现。
- [[703 立体角与半球测度]] —— 本篇"图形学视角"第 1、2 条的工程版：$\sigma$ 与 $\lambda\times\lambda$ 的密度关系、$d\omega=\frac{\cos\theta_y}{\|x-y\|^2}dA$ 的用法。
- [[705 从测度论到路径追踪]] —— 把本篇的两层换序推广到 $k$ 层（路径空间），是渲染方程严格化的最后一站。
- [[701 期望就是积分]] —— 5.35 的层饼表示 $\mathbb{E}[X]=\int_0^\infty P(X>t)\,dt$ 就是概率版；$\int f\,d\mu=\int\mu(\{f>t\})dt$ 换名字而已。



