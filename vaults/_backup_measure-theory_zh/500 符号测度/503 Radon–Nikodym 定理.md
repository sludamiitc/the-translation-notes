---
title: Radon–Nikodym 定理
chapter: Axler 9B
source: "Axler, Measure, Integration & Real Analysis, §9B, p.289–298"
tags:
  - 测度论
  - Radon–Nikodym
  - 对偶空间
  - 卷三/符号测度
prereq:
  - "[[502 Hahn 与 Jordan 分解]]"
  - "[[704 L2 空间与球谐投影]]"
next:
  - "[[702 重要性采样与测度变换]]"
status: 译完
---

# Radon–Nikodym 定理

> [!abstract] 本篇讲什么
> [[502 Hahn 与 Jordan 分解]] 的 Lebesgue 分解把任何复测度拆成 $\nu_{a}+\nu_{s}$，但没告诉你 $\nu_{a}$ 长什么样。本篇补上这一刀：**若 $\mu$ 是 σ-有限的（非负）测度，则每个 $\nu\ll\mu$ 都是某个 $h\in L^{1}(\mu)$ 的积分**，即 $d\nu=h\,d\mu$。这就是 **Radon–Nikodym 定理**（9.36）。
> 证明走的是 von Neumann 的路线：先在 $L^{2}(\nu+\mu)$ 上用 Riesz 表示定理造出一个 $g$，再把 $g$ 改造成 $h=\frac{g}{1-g}$。这条路线把「测度分解」问题转成「Hilbert 空间上的有界线性泛函」问题，是 20 世纪分析学的经典一招。
> 随后两个推论撑起全篇的重量：**9.41**（$d\nu=h\,d|\nu|$ 且 $|h|=1$，即「符号函数」的存在性）与 **9.42**（$L^{p}(\mu)$ 的对偶空间就是 $L^{p'}(\mu)$，即 $L^{p}$ 的完全性）。9.42 的证明是 RN 定理最漂亮的应用：把泛函 $\varphi$ 变成测度 $\nu(E)=\varphi(\chi_{E})$，再用 RN 把它变回函数。

## 0. 读前准备

1. **Lebesgue 分解与绝对连续**（[[502 Hahn 与 Jordan 分解]]，9.32–9.35）。本篇的 9.36 是在 9.35 的基础上再往前一步：9.35 说 $\nu$ 可以拆，9.36 说拆出来的 $\nu_{a}$ 一定有密度。事实上 9.36 的证明**不依赖** 9.35（它直接从 $\nu\ll\mu$ 出发），但理解上应当把两者放在一起看。
2. **Hilbert 空间与 Riesz 表示定理**（[[704 L2 空间与球谐投影]]，原书 8.47）。这是 9.36 证明的发动机：$L^{2}(\nu+\mu)$ 是 Hilbert 空间，$\varphi(f)=\int f\,d\nu$ 是它上面的有界线性泛函，于是存在唯一的 $g$ 使 $\varphi(f)=\langle f,g\rangle=\int fg\,d(\nu+\mu)$。
3. **Hölder 不等式**（原书 7.9）与 $L^{p}$ 的对偶指数 $p'$（$\frac{1}{p}+\frac{1}{p'}=1$）。9.42 的整个证明就是在 $p$ 与 $p'$ 之间来回。
4. **$L^{1}(\mu)$ 中简单函数的稠密性**（原书 3.44）与 $L^{\infty}$ 中简单函数的稠密性（原书 2.89）。9.42 的证明先用简单函数把等式 9.43 推到 $L^{\infty}$（9.44），再用 $L^{\infty}$ 在 $L^{p}$ 中的稠密性推到全体。
5. **单调收敛定理**（[[202 单调收敛定理与实值积分]]）。9.36 中「把截断 $f_{k}$ 放回 $f=\chi_{E}/(1-g)$」这一步，以及 9.42 中「把 $k\to\infty$」这一步，都是单调收敛定理。

记号：

- $\mathbb{F}\in\{\mathbb{R},\mathbb{C}\}$；$p'$ 是 $p$ 的对偶指数。
- $\dfrac{d\nu}{d\mu}$ 表示 $\nu$ 关于 $\mu$ 的 **Radon–Nikodym 导数**，定义为那个满足 $d\nu=h\,d\mu$ 的 $h$。**全篇统一使用这个记号**，不用 $\nu'$ 或 $D_{\mu}\nu$ 之类。
- $\varphi_{h}$ 表示由 $h$ 诱导的泛函 $\varphi_{h}(f)=\int f h\,d\mu$。
- $V'$ 表示赋范空间 $V$ 的对偶空间。

## 9B-5 Radon–Nikodym 定理

先回顾上一章已有的单向结论：若 $\mu$ 是（非负）测度、$h\in L^{1}(\mu)$、$d\nu=h\,d\mu$，则 $\nu\ll\mu$（例 9.33 第一条）。本篇给出**逆命题**：若 $\mu$ 是 σ-有限的，则每个关于 $\mu$ 绝对连续的复测度都是某个 $h\,d\mu$ 的形式。

σ-有限的假设**不能删**。习题 9B.13 要求给出反例，标准构造是：取 $X=[0,1]$、$\mathcal{S}$ 为 Borel σ-代数、$\mu$ 为计数测度（**不是** σ-有限的，因为不可数集的计数测度是 $\infty$），$\nu=\lambda$ 为 Lebesgue 测度。则 $\nu\ll\mu$（$\mu$ 的零集只有 $\varnothing$，条件空洞成立），但不存在 $h$ 使 $\lambda=h\,d\mu$：因为 $\mu$ 的每个单点集测度为 $1$，故 $\lambda(\{x\})=0=h(x)\cdot1$ 迫使 $h\equiv0$，于是 $\lambda=0$，矛盾。

> [!theorem] 9.36（Radon–Nikodym 定理，Radon–Nikodym Theorem）
> 设 $\mu$ 是可测空间 $(X,\mathcal{S})$ 上的（非负）**σ-有限**测度。设 $\nu$ 是 $(X,\mathcal{S})$ 上的复测度且 $\nu\ll\mu$。则存在 $h\in L^{1}(\mu)$ 使
> $$d\nu=h\,d\mu.$$

原书在此说明定理的历史：这个结果最早由 Radon 与 Otto Nikodym（1887–1974）证明；而下面这个证明中「使用 Hilbert 空间技巧」的巧妙想法来自 John von Neumann（1903–1957）。

### 9.36 的证明

证明分四层放松假设，逐层化归：

1. $\mu,\nu$ 都是**有限**（非负）测度 —— 主战场，von Neumann 论证；
2. $\mu$ 是 σ-有限、$\nu$ 是有限（非负）测度 —— 用 $X_{k}\uparrow X$ 截断；
3. $\nu$ 是**实测度** —— 用 $\nu=\frac{1}{2}\big[(|\nu|+\nu)-(|\nu|-\nu)\big]$ 拆成两个非负测度之差；
4. $\nu$ 是**复测度** —— 对 $\operatorname{Re}\nu$ 与 $\operatorname{Im}\nu$ 分别作。

> [!proof]- 证明（9.36）：第 1 层，$\mu$ 与 $\nu$ 都是有限（非负）测度
> 定义 $\varphi:L^{2}(\nu+\mu)\to\mathbb{R}$ 为
> $$\varphi(f)=\int f\,d\nu. \tag{9.37}$$
>
> **$\varphi$ 是良定义且有界的。** 先注意若 $f\in L^{2}(\nu+\mu)$，则
> $$\int|f|\,d\nu\le\int|f|\,d(\nu+\mu)\le\big(\nu(X)+\mu(X)\big)^{1/2}\|f\|_{L^{2}(\nu+\mu)}<\infty, \tag{9.38}$$
> 中间的不等号是把 **Hölder 不等式**（7.9）用于函数 $\mathbf{1}$ 与 $f$（指数 $p=p'=2$）：$\int|f|\cdot1\,d(\nu+\mu)\le\|\mathbf{1}\|_{L^{2}}\|f\|_{L^{2}}=\big((\nu+\mu)(X)\big)^{1/2}\|f\|_{L^{2}}$。
>
> 9.38 说明 $\int f\,d\nu$ 对 $f\in L^{2}(\nu+\mu)$ 有意义（有限）。此外，若 $L^{2}(\nu+\mu)$ 中两个函数只在 $(\nu+\mu)$-测度 $0$ 的集合上不同，则它们也只在 $\nu$-测度 $0$ 的集合上不同（因为 $\nu\le\nu+\mu$）。故 9.37 定义的 $\varphi$ 作为 $L^{2}(\nu+\mu)$ 上的线性泛函是良定义的（不依赖代表元的选取）。
>
> 因为 $|\varphi(f)|\le\int|f|\,d\nu$，9.38 说明 $\varphi$ 是 $L^{2}(\nu+\mu)$ 上的**有界**线性泛函。
>
> **用 Riesz 表示定理。** 由 **Riesz 表示定理**（8.47），存在 $g\in L^{2}(\nu+\mu)$ 使
> $$\int f\,d\nu=\int f g\,d(\nu+\mu)$$
> 对一切 $f\in L^{2}(\nu+\mu)$ 成立。把右端拆开（$\nu+\mu$ 是两项之和，积分对测度线性），移项得
> $$\int f(1-g)\,d\nu=\int f g\,d\mu \tag{9.39}$$
> 对一切 $f\in L^{2}(\nu+\mu)$ 成立。
>
> **把 $g$ 夹到 $[0,1)$ 里。** 若 $f$ 取为 $\{x\in X:g(x)\ge1\}$ 的特征函数，则
> - 9.39 左端 $=\int f(1-g)\,d\nu$，而被积函数 $f(1-g)\le0$（在 $f=1$ 处 $g\ge1$，故 $1-g\le0$；在 $f=0$ 处被积函数为 $0$），故左端 $\le0$；
> - 9.39 右端 $=\int fg\,d\mu$，而被积函数 $fg\ge0$，故右端 $\ge0$。
>
> 两端一负一正且相等，只能都为 $0$。于是 $\int fg\,d\mu=0$ 对 $f=\chi_{\{g\ge1\}}$ 成立，而 $fg\ge0$，故被积函数 $\mu$-a.e. 为零，即
> $$\mu\big(\{x\in X:g(x)\ge1\}\big)=0.$$
>
> 同理，若 $f$ 取为 $\{x\in X:g(x)<0\}$ 的特征函数，则 9.39 左端 $=\int f(1-g)\,d\nu\ge0$（此时 $f=1$ 处 $g<0$，故 $1-g>0$），右端 $=\int fg\,d\mu\le0$（$fg<0$ 在 $f=1$ 处）。两端一正一负且相等，只能都为 $0$，故
> $$\mu\big(\{x\in X:g(x)<0\}\big)=0.$$
>
> 因为 $\nu\ll\mu$，上面两段蕴含
> $$\nu\big(\{x\in X:g(x)\ge1\}\big)=0,\qquad \nu\big(\{x\in X:g(x)<0\}\big)=0.$$
> （这里用到 $\nu\ll\mu$ 的**唯一**一次：$\mu$ 的零集也是 $\nu$ 的零集。若没有绝对连续性，这一步断掉，整个证明失效。）
>
> 于是我们可以修改 $g$（例如把 $g$ 在两个集合上重新定义为 $\frac{1}{2}$；这两个集合的 $\nu$-测度与 $\mu$-测度都是 $0$，故不改变 9.39 的任何一边），并从现在起假设
> $$0\le g(x)<1\qquad\text{对一切}\ x\in X,$$
> 且 9.39 对一切 $f\in L^{2}(\nu+\mu)$ 成立。
>
> **构造 $h=\dfrac{g}{1-g}$。** 由 $0\le g<1$，可以定义 $h:X\to[0,\infty)$ 为
> $$h(x)=\frac{g(x)}{1-g(x)}.$$
>
> *（原书在此有一条重要提醒：若直接在 9.39 中取 $f=\chi_{E}/(1-g)$，会立刻得到 $\nu(E)=\int_{E}h\,d\mu$；但 $f$ 可能不在 $L^{2}(\nu+\mu)$ 里，所以必须更小心。）* 严格做法如下。
>
> 设 $E\in\mathcal{S}$。对每个 $k\in\mathbb{Z}^{+}$，令
> $$f_{k}(x)=\begin{cases}\dfrac{\chi_{E}(x)}{1-g(x)}, & \text{若}\ \dfrac{\chi_{E}(x)}{1-g(x)}\le k,\\[2mm] 0,&\text{否则}.\end{cases}$$
> 则 $f_{k}\in L^{2}(\nu+\mu)$：它在 $E$ 上被 $k$ 界住、在 $E$ 外为 $0$，而 $(\nu+\mu)(X)<\infty$。于是 9.39 给出
> $$\int f_{k}(1-g)\,d\nu=\int f_{k}g\,d\mu.$$
> 现在令 $k\to\infty$ 并使用**单调收敛定理**（3.11）。左端被积函数 $f_{k}(1-g)$ 单调递增到 $\chi_{E}\cdot\frac{1-g}{1-g}=\chi_{E}$（在 $E$ 上），故左端 $\to\nu(E)$；右端被积函数 $f_{k}g$ 单调递增到 $\frac{g}{1-g}\chi_{E}=h\chi_{E}$，故右端 $\to\int_{E}h\,d\mu$。于是
> $$\int_{E}1\,d\nu=\int_{E}h\,d\mu. \tag{9.40}$$
>
> 即 $d\nu=h\,d\mu$。第 1 层证完（注意 $h\in L^{1}(\mu)$：$h\ge0$ 且在上面取 $E=X$ 得 $\int_{X}h\,d\mu=\nu(X)<\infty$）。$\blacksquare$

> [!tip] 为什么 $h=\frac{g}{1-g}$ 而不是 $g$
> 从 9.39 出发：$\int f(1-g)\,d\nu=\int fg\,d\mu$。若想把左端的 $d\nu$ 换成 $d\mu$，需要有 $\frac{d\nu}{d\mu}$；形式上把 9.39 写成
> $$\int f(1-g)\frac{d\nu}{d\mu}\,d\mu=\int fg\,d\mu,$$
> 对一切 $f$ 成立，故 $(1-g)\frac{d\nu}{d\mu}=g$，即
> $$\frac{d\nu}{d\mu}=\frac{g}{1-g}.$$
> 这就是 $h$ 的来源。$1-g>0$ 这个不等式正是前面把 $g$ 夹到 $[0,1)$ 的用处——**若 $g$ 能取到 $1$，分母为零，$h$ 爆掉。** 而 $g$ 在 $\{g\ge1\}$ 上的值之所以能随便改，是因为那个集合同时是 $\mu$-零集与 $\nu$-零集。
>
> 对比一下：如果不做 Hilbert 空间论证而直接「解方程」，就是在解一个积分方程；von Neumann 的做法把它变成「找 $g$ 表示泛函」，用 Riesz 表示定理一步到位。**这是泛函方法把分析问题线性化的范例。**

> [!warning] 9.38 中 Hölder 的用法容易写错
> 常见错误是写 $\int|f|\,d(\nu+\mu)\le(\nu+\mu)(X)\|f\|_{\infty}$。这只在 $f\in L^{\infty}$ 时有效，而 $f$ 只在 $L^{2}$ 里。正确做法是 Hölder（$p=p'=2$）：
> $$\int|f|\cdot\mathbf{1}\,d(\nu+\mu)\le\Big(\int|f|^{2}d(\nu+\mu)\Big)^{1/2}\Big(\int\mathbf{1}^{2}d(\nu+\mu)\Big)^{1/2}=\|f\|_{L^{2}}\big((\nu+\mu)(X)\big)^{1/2}.$$
> 指数必须是 $2$ 与 $2$，不能是 $1$ 与 $\infty$。这也解释了为什么整个证明要在 $L^{2}$ 而不是 $L^{1}$ 上做：$L^{2}$ 有内积，才能用 Riesz 表示。

> [!proof]- 证明（9.36）：第 2–4 层，σ-有限、实测度、复测度
> **第 2 层：把关于 $\mu$ 的假设放松到 σ-有限。** 此时存在 $\mathcal{S}$ 中的递增序列 $X_{1}\subseteq X_{2}\subseteq\cdots$ 使 $\bigcup_{k=1}^{\infty}X_{k}=X$ 且 $\mu(X_{k})<\infty$ 对每个 $k\in\mathbb{Z}^{+}$。
>
> 对 $k\in\mathbb{Z}^{+}$，令 $\nu_{k}$ 与 $\mu_{k}$ 分别表示 $\nu$ 与 $\mu$ 在「$X_{k}$ 上由 $\mathcal{S}$ 中 $X_{k}$ 的子集构成的 σ-代数」上的**限制**。则 $\nu_{k}\ll\mu_{k}$（若 $\mu_{k}(E)=0$ 则 $\mu(E)=0$，故 $\nu_{k}(E)=\nu(E)=0$）。由已证的第 1 层，存在非负函数 $h_{k}\in L^{1}(\mu_{k})$ 使
> $$d\nu_{k}=h_{k}\,d\mu_{k}.$$
>
> **一致性。** 若 $j<k$，则对每个满足 $E\subseteq X_{j}$ 的 $E\in\mathcal{S}$，
> $$\int_{E}h_{j}\,d\mu=\nu(E)=\int_{E}h_{k}\,d\mu,$$
> 于是
> $$\mu\big(\{x\in X_{j}:h_{j}(x)\neq h_{k}(x)\}\big)=0.$$
> （若不然，在那个人正测度集合上两者的积分不同，矛盾。）
>
> 因此存在 $\mathcal{S}$-可测函数 $h:X\to[0,\infty)$ 使
> $$\mu\big(\{x\in X_{k}:h(x)\neq h_{k}(x)\}\big)=0$$
> 对每个 $k\in\mathbb{Z}^{+}$ 成立。（构造：在 $X_{k}\setminus X_{k-1}$ 上取 $h_{k}$ 的值，零集上随便补。）现在可以用**单调收敛定理**（3.11）证明 9.40 对每个 $E\in\mathcal{S}$ 成立：把 $E$ 换成 $E\cap X_{k}$，两边对 $k$ 单调递增地取极限即可。于是 $d\nu=h\,d\mu$，第 2 层证完（此时 $\nu$ 仍是有限非负测度）。
>
> **第 3 层：把 $\nu$ 放松到实测度。** 测度 $\nu$ 等于两个非负（有限）测度 $|\nu|+\nu$ 与 $|\nu|-\nu$ 之差的**一半**：
> $$\nu=\frac{1}{2}\Big[\big(|\nu|+\nu\big)-\big(|\nu|-\nu\big)\Big].$$
> （验证：$\frac{1}{2}[(|\nu|+\nu)-(|\nu|-\nu)]=\frac{1}{2}[2\nu]=\nu$。两个括号内的对象都是非负测度，因为 $|\nu|\pm\nu\ge0$ 逐集合成立——对 $+$ 号由 $\nu(E)\ge-|\nu|(E)$，对 $-$ 号由 $\nu(E)\le|\nu|(E)$。）
>
> 而 $|\nu|+\nu$ 与 $|\nu|-\nu$ 都关于 $\mu$ 绝对连续：若 $\mu(E)=0$ 则 $\nu(E)=0$（因 $\nu\ll\mu$），故 $|\nu|(E)=0$（502 篇例 9.33 第三条），于是 $(\left|\nu\right|\pm\nu)(E)=0$。
>
> 由第 2 层（用于非负有限测度），存在 $h^{+},h^{-}\in L^{1}(\mu)$ 使
> $$d\big(|\nu|+\nu\big)=h^{+}d\mu,\qquad d\big(|\nu|-\nu\big)=h^{-}d\mu.$$
> 取
> $$h=\frac{1}{2}\big(h^{+}-h^{-}\big)\in L^{1}(\mu),$$
> 则 $d\nu=h\,d\mu$。第 3 层证完。
>
> **第 4 层：把 $\nu$ 放松到复测度。** 若 $\nu$ 是复测度，把第 3 层的结果用于实测度 $\operatorname{Re}\nu$ 与 $\operatorname{Im}\nu$（两者都 $\ll\mu$：若 $\mu(E)=0$ 则 $\nu(E)=0$，故实部虚部都为 $0$），得到 $h_{\operatorname{Re}},h_{\operatorname{Im}}\in L^{1}(\mu)$ 使
> $$d(\operatorname{Re}\nu)=h_{\operatorname{Re}}\,d\mu,\qquad d(\operatorname{Im}\nu)=h_{\operatorname{Im}}\,d\mu.$$
> 取
> $$h=h_{\operatorname{Re}}+i\,h_{\operatorname{Im}}\in L^{1}(\mu),$$
> 则 $d\nu=h\,d\mu$。全部证完。$\blacksquare$

> [!tip] 四层化归的模板
> 这个「先做有限非负，再 σ-有限，再实，再复」的四层结构在测度论里反复出现（对照 [[203 控制收敛定理]] 与 [[402 乘积测度]] 的证明）。它的价值在于：**最难的一步只在最好的情形下做一次**，其余三层都是机械的搬运。
>
> 每层的搬运工具：
> - 第 2 层：截断 $X_{k}\uparrow X$ + 单调收敛定理（把有限测度结论拼成 σ-有限结论）；
> - 第 3 层：把实测度写成两个非负测度之差（Jordan 分解的变体：这里用 $|\nu|\pm\nu$ 而不是 $\nu^{\pm}$，效果相同但不需要 Hahn 分解）；
> - 第 4 层：实部虚部分离。
>
> 注意第 3 层用的 $|\nu|\pm\nu$ 与 9.30 的 $\nu^{\pm}$ 只差一个因子 $2$ 与一个平移：$\nu^{+}=\frac{|\nu|+\nu}{2}$、$\nu^{-}=\frac{|\nu|-\nu}{2}$。**所以第 3 层本质上就是「对 Jordan 分解的两个分量分别用第 2 层」。**

### 导数的唯一性与记号

定理给出的 $h$ 在「$\mu$-测度 $0$ 的集合上任意改动」这个意义下唯一。若把 $h$ 看成 $L^{1}(\mu)$ 的元素（而不是 $L^{1}(\mu)$ 中的函数），则 $h$ 的选取是**唯一**的。

当 $d\nu=h\,d\mu$ 时，有些作者把 $h$ 记作
$$h=\frac{d\nu}{d\mu},$$
并称 $h$ 为 $\nu$ 关于 $\mu$ 的 **Radon–Nikodym 导数**（Radon–Nikodym derivative）。本笔记全篇采用这个记号。

> [!warning] $\dfrac{d\nu}{d\mu}$ 不是「除法」
> 这个记号是**类比**，不是运算。$\nu$ 与 $\mu$ 是测度，不能相除。它的意义完全由 $d\nu=h\,d\mu$ 定义，即「$h$ 是那个使 $\nu(E)=\int_{E}h\,d\mu$ 对一切 $E$ 成立的函数」。
>
> 但这个类比非常好用，因为它**真的**满足链式法则与反函数法则（在适当条件下）：
> $$\frac{d\nu}{d\mu}=\frac{d\nu}{d\rho}\cdot\frac{d\rho}{d\mu}\quad(\mu\text{-a.e.}),\qquad \frac{d\mu}{d\nu}=\left(\frac{d\nu}{d\mu}\right)^{-1}\quad(\nu\text{-a.e.},\ \text{当}\ \mu\ll\nu\ \text{且两者}\ \sigma\text{-有限}).$$
> 第一条的验证：$d\nu=\frac{d\nu}{d\rho}d\rho=\frac{d\nu}{d\rho}\frac{d\rho}{d\mu}d\mu$，由唯一性即得。第二条见习题 9B.9 的思路（需要 $\frac{d\nu}{d\mu}>0$ $\mu$-a.e.）。
>
> 链式法则是 [[702 重要性采样与测度变换]] 的全部代数基础：$\frac{dP}{dQ}=\frac{dP}{dR}\frac{dR}{dQ}$ 就是「采样策略可以分两步换」。

### 9.41：符号函数的存在性（$|h|=1$）

下一个结果是 RN 定理的一个漂亮推论。它的内容可以用一句话概括：**任何复测度都等于「它的全变差测度」乘以一个模长恒为 $1$ 的函数**。也就是说，$\nu$ 与 $|\nu|$ 只差一个「相位」（实测度情形下只差一个「符号」）。

> [!theorem] 9.41（若 $\nu$ 是复测度，则 $d\nu=h\,d|\nu|$，其中 $|h(x)|=1$）
> (a) 设 $\nu$ 是可测空间 $(X,\mathcal{S})$ 上的实测度。则存在 $\mathcal{S}$-可测函数 $h:X\to\{-1,1\}$ 使
> $$d\nu=h\,d|\nu|.$$
> (b) 设 $\nu$ 是可测空间 $(X,\mathcal{S})$ 上的复测度。则存在 $\mathcal{S}$-可测函数 $h:X\to\{z\in\mathbb{C}:|z|=1\}$ 使
> $$d\nu=h\,d|\nu|.$$

> [!proof]- 证明
> 因为 $\nu\ll|\nu|$（502 篇例 9.33 第三条：$|\nu|(E)=0$ 蕴含 $\nu$ 在 $E$ 的一切可测子集上为零），**Radon–Nikodym 定理**（9.36，取 $\mu=|\nu|$，它是有限测度由 9.17，故 σ-有限）告诉我们存在 $h\in L^{1}(|\nu|)$（若 $\nu$ 是实测度则 $h$ 可取实值）使
> $$d\nu=h\,d|\nu|.$$
> 现在把 **9.10** 用于这个等式：$d\nu=h\,d|\nu|$ 意味着 $\nu=h\,d|\nu|$，于是
> $$d|\nu|=|h|\,d|\nu|,$$
> 即 $|h|=1$ 关于 $|\nu|$ 几乎处处成立。
> （细节：由 9.10，$|\nu|(E)=\int_{E}|h|\,d|\nu|$ 对一切 $E$ 成立，故 $\int_{E}(1-|h|)\,d|\nu|=0$ 对一切 $E$；取 $E=\{1-|h|>0\}$ 与 $E=\{1-|h|<0\}$ 得两个集合都是 $|\nu|$-零集，故 $|h|=1$ $|\nu|$-a.e.。）
>
> 最后把 $h$ 在集合 $\{x\in X:|h(x)|\neq1\}$ 上重新定义为 $1$。这个集合是 $|\nu|$-零集，改动不改变 $d\nu=h\,d|\nu|$，且改动后 $|h|\equiv1$ 处处成立。$\blacksquare$

> [!tip] 三种等价路径：Hahn、RN、Jordan 可以互相推导
> 原书在 9.41 之后给出了一组非常有启发性的评注：
>
> **(i) 9.41(a) 可以由 Hahn 分解直接得到。** 在 9.23 中取 $h=\chi_{A}-\chi_{B}$。验证：对 $E\in\mathcal{S}$，
> $$\int_{E}h\,d|\nu|=\int_{E\cap A}1\,d|\nu|-\int_{E\cap B}1\,d|\nu|=|\nu|(E\cap A)-|\nu|(E\cap B).$$
> 而由 9.30 的第三步（$|\nu|=\nu^{+}+\nu^{-}$）与 $\nu^{\pm}$ 的定义，$|\nu|(E\cap A)=\nu^{+}(E)$、$|\nu|(E\cap B)=\nu^{-}(E)$，故上式 $=\nu^{+}(E)-\nu^{-}(E)=\nu(E)$。所以 $h=\chi_{A}-\chi_{B}$ 就是所要的函数。
>
> **(ii) 反过来，Hahn 分解定理可以由 9.41(a) 重新证明。** 取
> $$A=\{x\in X:h(x)=1\},\qquad B=\{x\in X:h(x)=-1\}.$$
> 则 $A\cup B=X$、$A\cap B=\varnothing$（因为 $h$ 只取 $\pm1$）。若 $E\subseteq A$，则
> $$\nu(E)=\int_{E}h\,d|\nu|=\int_{E}1\,d|\nu|=|\nu|(E)\ge0;$$
> 若 $E\subseteq B$，则 $\nu(E)=\int_{E}(-1)\,d|\nu|=-|\nu|(E)\le0$。三条全部满足。
>
> **(iii) Jordan 分解定理（9.30）也可以由 9.41(a) 重新证明。** 取
> $$\nu^{+}=\chi_{\{x\in X:h(x)=1\}}\,d|\nu|,\qquad \nu^{-}=\chi_{\{x\in X:h(x)=-1\}}\,d|\nu|.$$
> 则 $\nu^{+},\nu^{-}$ 是有限非负测度，$\nu=\nu^{+}-\nu^{-}$（因为 $h=\chi_{\{h=1\}}-\chi_{\{h=-1\}}$），且 $\nu^{+}\perp\nu^{-}$（两者活在不交的集合上）。
>
> **这组评注说明：Hahn 分解、Jordan 分解、RN 定理、9.41 四件事在逻辑上是同一个层次的结果**，任取其一都可以推出其余。原书选择先证 Hahn（纯测度论、无 Hilbert 空间），再证 Jordan，再证 Lebesgue 分解，最后证 RN（用 Hilbert 空间），是教学上的安排而非逻辑必然。
>
> 对学习者而言，**四条路径都能走通这件事本身就是最重要的信息**：它说明「符号测度的结构」这一件事可以从四个不同角度切入，哪个角度最方便取决于你手上已有什么工具。

> [!warning] $h$ 在 $\{|\nu|=0\}$ 上可以任意取值
> 9.41 的 $h$ 只在 $|\nu|$-a.e. 意义下唯一。在 $|\nu|$-零集上 $h$ 可以随便改（包括改成模长不为 $1$ 的值），这不影响 $d\nu=h\,d|\nu|$。原书的「把 $h$ 改成 $1$」只是为了让陈述「$h:X\to\{|z|=1\}$」在**处处**成立，而非仅在 a.e. 意义下成立。
>
> 工程上的对应：在辐射度为 $0$ 的方向上，「相位」或「符号」没有物理意义，任何取值都可以。**只有 $|\nu|$ 非零的地方，$h$ 才是可观测的。**

## 9B-6 $L^{p}(\mu)$ 的对偶空间

回忆赋范向量空间 $V$ 的**对偶空间**是 $V$ 上有界线性泛函构成的 Banach 空间，记作 $V'$；并回忆若 $1\le p\le\infty$，则**对偶指数** $p'$ 由方程
$$\frac{1}{p}+\frac{1}{p'}=1$$
定义（约定 $1'=\infty$、$\infty'=1$）。$\ell^{p}$ 的对偶空间可以等同于 $\ell^{p'}$（$1\le p<\infty$），见原书 7.26。

现在证明任意（非负）测度的对应结果：把 $L^{p}(\mu)$ 的对偶空间等同于 $L^{p'}(\mu)$（当 $p=1$ 时对 $\mu$ 附加 σ-有限这个温和限制）。当 $\mu$ 是 $\mathbb{Z}^{+}$ 上的计数测度时，这个新结果退化为关于 $\ell^{p}$ 的旧结果。

对 $1<p<\infty$，下面的结果与 7.25 **只差一个词**：7.25 中的 "to"（映入）在下文中变成 "onto"（映满）。因此我们**已经知道**（并将在证明中使用）：映射 $h\mapsto\varphi_{h}$ 是 $L^{p'}(\mu)\to\big(L^{p}(\mu)\big)'$ 的单射线性映射，且 $\|\varphi_{h}\|=\|h\|_{p'}$ 对一切 $h\in L^{p'}(\mu)$ 成立。新结果的**新内容**是断言：$L^{p}(\mu)$ 上每个有界线性泛函都是某个 $h\in L^{p'}(\mu)$ 对应的 $\varphi_{h}$。证明这个新断言所用的关键工具正是 **Radon–Nikodym 定理**。

> [!theorem] 9.42（$L^{p}(\mu)$ 的对偶空间是 $L^{p'}(\mu)$）
> 设 $\mu$ 是（非负）测度，$1\le p<\infty$［当 $p=1$ 时附加假设 $\mu$ 是 σ-有限的］。对 $h\in L^{p'}(\mu)$，定义 $\varphi_{h}:L^{p}(\mu)\to\mathbb{F}$ 为
> $$\varphi_{h}(f)=\int f h\,d\mu.$$
> 则 $h\mapsto\varphi_{h}$ 是 $L^{p'}(\mu)$ **映满** $\big(L^{p}(\mu)\big)'$ 的单射线性映射。此外，
> $$\|\varphi_{h}\|=\|h\|_{p'}$$
> 对一切 $h\in L^{p'}(\mu)$ 成立。

> [!proof]- 证明（9.42）
> $p=1$ 的情形留给读者作为练习（习题 9B.15）。故设 $1<p<\infty$。
>
> 设 $\mu$ 是可测空间 $(X,\mathcal{S})$ 上的（非负）测度，$\varphi$ 是 $L^{p}(\mu)$ 上的有界线性泛函，即 $\varphi\in\big(L^{p}(\mu)\big)'$。
>
> **情形一：$\mu$ 是有限（非负）测度。** 定义函数 $\nu:\mathcal{S}\to\mathbb{F}$ 为
> $$\nu(E)=\varphi(\chi_{E}).$$
>
> **$\nu$ 是可数加性。** 若 $E_{1},E_{2},\dots$ 是 $\mathcal{S}$ 中不交集合，则
> $$
> \begin{aligned}
> \nu\Big(\bigcup_{k=1}^{\infty}E_{k}\Big)
> &=\varphi\big(\chi_{\bigcup_{k=1}^{\infty}E_{k}}\big)
> =\varphi\Big(\sum_{k=1}^{\infty}\chi_{E_{k}}\Big)\\
> &=\sum_{k=1}^{\infty}\varphi(\chi_{E_{k}})
> =\sum_{k=1}^{\infty}\nu(E_{k}),
> \end{aligned}
> $$
> 其中第三项的无穷级数在 $L^{p}(\mu)$-**范数**下收敛到 $\chi_{\bigcup_{k}E_{k}}$（这是关键：不是逐点收敛，而是范数收敛），故第三个等号成立是因为 $\varphi$ 是**连续**线性泛函（有界 $\Leftrightarrow$ 连续）。
>
> **$\nu$ 有限且 $\nu\ll\mu$。** 上式说明 $\nu$ 可数加性，故 $\nu$ 是 $(X,\mathcal{S})$ 上的复测度（若 $\mathbb{F}=\mathbb{R}$ 则为实测度）。若 $E\in\mathcal{S}$ 且 $\mu(E)=0$，则 $\chi_{E}$ 是 $L^{p}(\mu)$ 的**零元素**（因为 $\|\chi_{E}\|_{p}=\mu(E)^{1/p}=0$），故 $\varphi(\chi_{E})=0$，即 $\nu(E)=0$。于是 $\nu\ll\mu$。
>
> **用 RN 定理把 $\nu$ 变回函数。** 由 **Radon–Nikodym 定理**（9.36；此处 $\mu$ 有限故 σ-有限），存在 $h\in L^{1}(\mu)$ 使 $d\nu=h\,d\mu$。于是
> $$\varphi(\chi_{E})=\nu(E)=\int_{E}h\,d\mu=\int\chi_{E}h\,d\mu$$
> 对每个 $E\in\mathcal{S}$ 成立。上式连同 $\varphi$ 的线性性蕴含
> $$\varphi(f)=\int f h\,d\mu \tag{9.43}$$
> 对每个**简单** $\mathcal{S}$-可测函数 $f:X\to\mathbb{F}$ 成立。
>
> **推到 $L^{\infty}$。** 因为每个有界 $\mathcal{S}$-可测函数都是简单 $\mathcal{S}$-可测函数序列在 $X$ 上的**一致**极限（见 2.89），可以从 9.43 断定
> $$\varphi(f)=\int f h\,d\mu \tag{9.44}$$
> 对每个 $f\in L^{\infty}(\mu)$ 成立。（一致收敛 $\Rightarrow$ $L^{p}$ 收敛，因为 $\mu(X)<\infty$；且 $\varphi$ 连续，故两边都收敛。）
>
> **估计 $\|h\|_{p'}$。** 对 $k\in\mathbb{Z}^{+}$，令
> $$E_{k}=\{x\in X:0<|h(x)|\le k\},$$
> 并定义 $f_{k}\in L^{p}(\mu)$ 为
> $$f_{k}(x)=\begin{cases}h(x)\,|h(x)|^{p'-2}, & x\in E_{k},\\ 0,&\text{否则}.\end{cases} \tag{9.45}$$
> （为何取这个形状？我们希望 $f_{k}h=|h|^{p'}$，而 $h|h|^{p'-2}\cdot h=|h|^{p'}$，正是如此。可验证 $|f_{k}|^{p}=|h|^{p'}\chi_{E_{k}}$：因为 $|f_{k}|=|h|^{p'-1}$，故 $|f_{k}|^{p}=|h|^{(p'-1)p}=|h|^{p'}$，最后一个等号用 $(p'-1)p=p'$，它等价于 $\frac{1}{p}+\frac{1}{p'}=1$。）
>
> 现在
> $$\int|h|^{p'}\chi_{E_{k}}\,d\mu=\varphi(f_{k})\le\|\varphi\|\,\|f_{k}\|_{p}=\|\varphi\|\Big(\int|h|^{p'}\chi_{E_{k}}\,d\mu\Big)^{1/p},$$
> 其中第一个等号来自 9.44 与 9.45（$f_{k}h=|h|^{p'}\chi_{E_{k}}$，且 $f_{k}\in L^{\infty}$ 当 $k$ 有限），最后一个等号来自 9.45（它蕴含 $|f_{k}(x)|^{p}=|h(x)|^{p'}\chi_{E_{k}}(x)$ 对 $x\in X$）。
>
> 把上式两端除以 $\big(\int|h|^{p'}\chi_{E_{k}}d\mu\big)^{1/p}$（若它是 $0$ 则 $h=0$ 于 $E_{k}$，结论平凡），得
> $$\Big(\int|h|^{p'}\chi_{E_{k}}\,d\mu\Big)^{1/p'} =\|h\chi_{E_{k}}\|_{p'}\le\|\varphi\|.$$
> 令 $k\to\infty$，由**单调收敛定理**（3.11）与 $E_{k}\uparrow\{h\neq0\}$，得
> $$\|h\|_{p'}\le\|\varphi\|.$$
> 故 $h\in L^{p'}(\mu)$。
>
> **收尾。** 因为每个 $f\in L^{p}(\mu)$ 都能在 $L^{p}(\mu)$ 范数下被 $L^{\infty}(\mu)$ 中的函数逼近（$\mu$ 有限，有界可测函数在 $L^{p}$ 中稠密），9.44 现在给出 $\varphi=\varphi_{h}$。有限测度情形证完。
>
> **情形二：$\mu$ 是一般的（非负）测度。** 对 $E\in\mathcal{S}$，令
> $$\mathcal{S}_{E}=\{A\in\mathcal{S}:A\subseteq E\},$$
> 并令 $\mu_{E}$ 为 $(E,\mathcal{S}_{E})$ 上由 $\mu_{E}(A)=\mu(A)$（$A\in\mathcal{S}_{E}$）定义的（非负）测度。我们可以把 $L^{p}(\mu_{E})$ 与「$L^{p}(\mu)$ 中在 $E$ 外（几乎处处）为零的函数」构成的子空间**等同**。在这个等同下，令
> $$\varphi_{E}=\varphi\big|_{L^{p}(\mu_{E})}.$$
> 则 $\varphi_{E}$ 是 $L^{p}(\mu_{E})$ 上的有界线性泛函，且 $\|\varphi_{E}\|\le\|\varphi\|$。
>
> **在有限测度子集上应用情形一。** 若 $E\in\mathcal{S}$ 且 $\mu(E)<\infty$，则把已证的有限测度情形用于 $\varphi_{E}$，存在**唯一**的 $h_{E}\in L^{p'}(\mu_{E})$ 使
> $$\varphi(f)=\int_{E}f h_{E}\,d\mu \tag{9.46}$$
> 对一切 $f\in L^{p}(\mu_{E})$ 成立。
>
> **一致性。** 若 $D,E\in\mathcal{S}$、$D\subseteq E$ 且 $\mu(E)<\infty$，则
> $$h_{D}(x)=h_{E}(x)\qquad\text{对几乎每个}\ x\in D$$
> 成立（用 9.46 的唯一性部分：两者在 $L^{p}(\mu_{D})$ 上诱导同一个泛函）。
>
> **构造逼近列。** 对每个 $k\in\mathbb{Z}^{+}$，存在 $f_{k}\in L^{p}(\mu)$ 使
> $$\|f_{k}\|_{p}\le1\qquad\text{且}\qquad\big|\varphi(f_{k})\big|>\|\varphi\|-\frac{1}{k}. \tag{9.47}$$
> （这是 $\|\varphi\|=\sup_{\|f\|_{p}\le1}|\varphi(f)|$ 的直接推论。）
>
> **把 $f_{k}$ 的支集压到有限测度集上。** 由**控制收敛定理**（3.31），
> $$\lim_{n\to\infty}\Big\|f_{k}\,\chi_{\{x\in X:|f_{k}(x)|>1/n\}}-f_{k}\Big\|_{p}=0$$
> 对每个 $k\in\mathbb{Z}^{+}$ 成立（被积函数被 $|f_{k}|^{p}\in L^{1}$ 控制，且截断列逐点收敛到 $f_{k}$）。因此可以把 $f_{k}$ 换成 $f_{k}\chi_{\{|f_{k}|>1/n\}}$（$n$ 充分大）而仍保持 9.47。换言之，对每个 $k\in\mathbb{Z}^{+}$，可以假设存在 $n_{k}\in\mathbb{Z}^{+}$ 使对每个 $x\in X$，或者 $|f_{k}(x)|>1/n_{k}$，或者 $f_{k}(x)=0$。
>
> 令
> $$D_{k}=\{x\in X:|f_{k}(x)|>1/n_{k}\}.$$
> 则 $\mu(D_{k})<\infty$（因为 $f_{k}\in L^{p}(\mu)$ 且 $|f_{k}|>1/n_{k}$ 于 $D_{k}$，故 $\mu(D_{k})/n_{k}^{p}\le\|f_{k}\|_{p}^{p}\le1$），并且
> $$f_{k}(x)=0\qquad\text{对一切}\ x\in X\setminus D_{k}. \tag{9.48}$$
>
> **把 $D_{k}$ 累加成递增列。** 对 $k\in\mathbb{Z}^{+}$，令
> $$E_{k}=D_{1}\cup\cdots\cup D_{k}.$$
> 因为 $E_{1}\subseteq E_{2}\subseteq\cdots$，且每个 $\mu(E_{k})<\infty$，一致性给出：若 $j<k$ 则 $h_{E_{j}}(x)=h_{E_{k}}(x)$ 对几乎每个 $x\in E_{j}$ 成立。又由 9.47 与 9.48，
> $$\lim_{k\to\infty}\|h_{E_{k}}\|_{p'}=\lim_{k\to\infty}\|\varphi_{E_{k}}\|=\|\varphi\|. \tag{9.49}$$
>
> **9.49 的两个等号各自由什么保证？**
> - 第一个等号：有限测度情形已证 $\|\varphi_{h_{E_{k}}}\|=\|h_{E_{k}}\|_{p'}$，而 $\varphi_{h_{E_{k}}}$ 就是 $\varphi_{E_{k}}$（由 9.46 的定义）。
> - 第二个等号：一方面 $\|\varphi_{E_{k}}\|\le\|\varphi\|$（限制泛函范数不增）；另一方面由 9.48，$f_{k}$ 在 $X\setminus D_{k}$ 上为零，而 $D_{k}\subseteq E_{k}$，故 $f_{k}\in L^{p}(\mu_{E_{k}})$ 且 $\|f_{k}\|_{p}\le1$，于是
>   $$\|\varphi_{E_{k}}\|\ge\big|\varphi_{E_{k}}(f_{k})\big|=\big|\varphi(f_{k})\big|>\|\varphi\|-\frac{1}{k}.$$
>   两端夹逼即得 $\|\varphi_{E_{k}}\|\to\|\varphi\|$。
>
> <!-- 原文抽取有损，公式按上下文重建：下段在原 PDF 中被拆到 9.50 之后，此处按逻辑顺序复原 -->
> 令
> $$E=\bigcup_{k=1}^{\infty}E_{k}.$$
> 令 $h$ 为这样的函数：在每个 $E_{k}$ 上几乎处处等于 $h_{E_{k}}$，在 $X\setminus E$ 上等于 $0$。**单调收敛定理**与 9.49 给出
> $$\|h\|_{p'}=\|\varphi\|.$$
>
> **把等式从 $L^{p}(\mu_{E})$ 推广。** 若 $f\in L^{p}(\mu_{E})$，则由控制收敛定理，$\lim_{k\to\infty}\|f-f\chi_{E_{k}}\|_{p}=0$（$E_{k}\uparrow E$，$|f-f\chi_{E_{k}}|^{p}\le2|f|^{p}\in L^{1}$）。于是若 $f\in L^{p}(\mu_{E})$，
> $$\varphi(f)=\lim_{k\to\infty}\varphi(f\chi_{E_{k}})=\lim_{k\to\infty}\int f\chi_{E_{k}}h\,d\mu=\int f h\,d\mu, \tag{9.50}$$
> 其中第一个等号用 $\varphi$ 的连续性，第二个等号用 9.46 应用于每个 $E_{k}$（合法，因为 $\mu(E_{k})<\infty$），第三个等号用控制收敛定理。
>
> **$X\setminus E$ 上没有额外质量。** 若 $D$ 是 $X\setminus E$ 的 $\mathcal{S}$-可测子集且 $\mu(D)<\infty$，则
> $$\|h_{D}\|_{p'}=0.$$
> 理由是：若不然，$\|h+h_{D}\|_{p'}>\|h\|_{p'}$（因为 $h$ 与 $h_{D}$ 支集不交，$\|\cdot\|_{p'}$ 在支集不交时严格可加），而由 $h+h_{D}$ 诱导的 $L^{p}(\mu)$ 上的线性泛函范数将大于 $\|\varphi\|$，尽管它在 $L^{p}(\mu_{E\cup D})$ 上与 $\varphi$ 一致——这与 $\|\varphi\|$ 的定义矛盾。既然 $\|h_{D}\|_{p'}=0$，从 9.50 看出
> $$\varphi(f)=\int f h\,d\mu\qquad\text{对一切}\ f\in L^{p}(\mu_{E\cup D})\ \text{成立}.$$
>
> **最后一步。** $L^{p}(\mu)$ 的每个元素都能在范数下被「$L^{p}(\mu_{E})$ 的元素」加上「支集在 $X\setminus E$ 的有限测度子集上的函数」逼近。于是上一段蕴含
> $$\varphi(f)=\int f h\,d\mu\qquad\text{对一切}\ f\in L^{p}(\mu)\ \text{成立},$$
> 证明完成。$\blacksquare$

> [!tip] 9.42 证明的三段结构
> 整个证明是「**泛函 → 测度 → 函数 → 泛函**」的循环：
> 1. $\varphi\mapsto\nu$：用 $\nu(E)=\varphi(\chi_{E})$ 把泛函变成集合函数。这一步的合法性完全依赖 $\varphi$ 的**连续性**（否则 $\sum\chi_{E_{k}}$ 的级数收敛性无从谈起）。
> 2. $\nu\mapsto h$：用 Radon–Nikodym。这一步需要 $\nu\ll\mu$，而 $\nu\ll\mu$ 来自「$\mu$-零集的 $\chi_{E}$ 是 $L^{p}$ 的零元」。
> 3. $h\mapsto\varphi_{h}$：先对简单函数验证（9.43），再用一致逼近推到 $L^{\infty}$（9.44），最后用 $L^{\infty}$ 在 $L^{p}$ 中的稠密性推到全体。
>
> 泛函分析里这个套路叫 **Riesz 表示型论证**：把「对偶空间的元素」实现为「某个具体空间中的元素」。9.36 本身也是同一套路（把测度实现为 $L^{1}$ 元素）。

> [!warning] 证明中的三个易错点
> **易错点一：$L^{p}$ 级数收敛不是逐点收敛。** $\sum_{k=1}^{\infty}\chi_{E_{k}}$ 在 $L^{p}$ 范数下收敛到 $\chi_{\bigcup E_{k}}$，这需要 $\mu\big(\bigcup_{k>n}E_{k}\big)\to0$，而这对不交序列成立（因为 $\mu$ 有限或 σ-有限 + 级数 $\sum\mu(E_{k})$ 的尾巴趋于零）。若误以为逐点收敛就够了，就会漏掉 $\varphi$ 的连续性这一环。
>
> **易错点二：情形二中 $h$ 的拼接需要一致性。** 在每个 $E_{k}$ 上单独用有限测度情形得到 $h_{E_{k}}$，这些函数**必须**在重叠处 a.e. 相等，否则无法拼成一个 $h$。这个一致性由 9.46 的唯一性保证，而唯一性又来自「$h$ 作为 $L^{p'}$ 元素唯一」。
>
> **易错点三：$p=\infty$ 时证明失效。** 若 $p=\infty$，第一步的 $\nu(E)=\varphi(\chi_{E})$ 仍然可做，但后面 $\int|h|^{p'}$ 变成 $\int|h|^{1}$，而 $L^{\infty}(\mu)'$ 远大于 $L^{1}(\mu)$（它包含所有有限可加测度，见习题 9B.16）。**9.42 对 $p=\infty$ 不成立**，这是与 $1\le p<\infty$ 的本质区别。

> [!example] 例：$p=2$ 时 9.42 就是 Riesz 表示定理
> 取 $p=2$，则 $p'=2$，9.42 说
> $$\big(L^{2}(\mu)\big)'\cong L^{2}(\mu),$$
> 且同构由 $h\mapsto\langle\cdot,h\rangle$ 给出。这正是 Hilbert 空间的 **Riesz 表示定理**（8.47）——也就是证明 9.36 时用的那个定理。于是出现一个有趣的循环：
> - 9.36（RN）的证明用 8.47（Riesz 表示）；
> - 9.42 在 $p=2$ 时就是 8.47，而它的证明用 9.36。
>
> 这个循环**不是逻辑循环**：8.47 与 9.36 是**互相独立**的定理（前者是 Hilbert 空间的抽象性质，后者是测度论的具体结论），9.42 用 9.36 推出 $L^{2}$ 情形的 8.47，只是「在具体空间上重新实现抽象定理」。这类「互推」在分析里很常见，不构成循环论证。

## 9B-7 一个完整的算例

把 9.36 与 9.42 放在同一个具体对象上跑一遍，可以看清「测度 ↔ 函数」的往返。

> [!example] 算例：离散测度上的 RN 导数与对偶
> 取 $X=\{1,2,3\}$、$\mathcal{S}=2^{X}$，令 $\mu$ 为计数测度（$\mu(E)=|E|$，有限故 σ-有限），$\nu$ 为
> $$\nu(\{1\})=2,\qquad \nu(\{2\})=0,\qquad \nu(\{3\})=-1,\qquad \nu(E)=\sum_{k\in E}\nu(\{k\}).$$
> 则 $\nu$ 是实测度（有限空间上有限可加即自动可数加性），且 $\nu\ll\mu$（$\mu(E)=0\Rightarrow E=\varnothing\Rightarrow\nu(E)=0$）。
>
> **(a) RN 导数。** 由 9.36（或直接观察），取 $h(k)=\nu(\{k\})$，即
> $$h=(2,\ 0,\ -1),\qquad \nu(E)=\sum_{k\in E}h(k)=\int_{E}h\,d\mu.$$
> 故 $\dfrac{d\nu}{d\mu}=h$。验证唯一性：若 $h'$ 也满足，则 $h'(k)=\int_{\{k\}}h'\,d\mu=\nu(\{k\})=h(k)$，逐点相等（离散情形没有「$\mu$-零集」可供改动，故唯一性升级为**逐点**唯一）。
>
> **(b) 全变差与 Jordan 分解。** $|\nu|(\{k\})=|h(k)|$，故 $|\nu|(X)=2+0+1=3=\|\nu\|$。Jordan 分解：
> $$\nu^{+}(\{1\})=2,\ \nu^{+}(\{2\})=0,\ \nu^{+}(\{3\})=0;\qquad \nu^{-}(\{1\})=0,\ \nu^{-}(\{2\})=0,\ \nu^{-}(\{3\})=1.$$
> 用 Jordan 公式核对：$\nu^{+}=\frac{|\nu|+\nu}{2}$ 给出 $\frac{(2,0,1)+(2,0,-1)}{2}=(2,0,0)$，正确。
>
> **(c) 9.41 的符号函数。** $h_{41}(k)=\operatorname{sgn}(h(k))=(1,\ 0,\ -1)$，在 $|\nu|$-零集 $\{2\}$ 上取值任意（题设要求处处 $\pm1$，故取 $1$）。验证 $d\nu=h_{41}\,d|\nu|$：$\int_{\{1\}}h_{41}d|\nu|=1\cdot2=2=\nu(\{1\})$，$\int_{\{3\}}h_{41}d|\nu|=(-1)\cdot1=-1=\nu(\{3\})$，正确。
>
> **(d) 9.42 的对偶。** 取 $p=2$，则 $p'=2$，$L^{2}(\mu)\cong\mathbb{R}^{3}$（带欧氏范数 $\|f\|_{2}=(\sum|f(k)|^{2})^{1/2}$）。每个有界线性泛函 $\varphi$ 都是 $\varphi(f)=\sum a_{k}f(k)$ 的形式，对应 $h=(a_{1},a_{2},a_{3})$，且 $\|\varphi\|=\|h\|_{2}$。这正是 $\mathbb{R}^{3}$ 上的 Riesz 表示定理，也是 9.42 的最简实例。
>
> **要点**：在离散情形，RN 导数就是「逐点的 Radon–Nikodym 密度」，$L^{p}$ 对偶就是「向量空间的对偶」，所有抽象结论都退化为线性代数。**理解抽象定理的最好方式是先在最退化的例子上看清它在说什么。**

## 习题 9B（13–18）

> [!question] 习题 9B.13
> 举例说明：若去掉 σ-有限假设，Radon–Nikodym 定理（9.36）可以失败。
>
> > [!success]- 答案
> > 取 $X=[0,1]$、$\mathcal{S}$ 为 $[0,1]$ 的 Borel 子集 σ-代数、$\mu$ 为 $X$ 上的**计数测度**：$\mu(E)=$ $E$ 的元素个数（$E$ 无限时为 $+\infty$）。则 $\mu$ **不是** σ-有限的：若 $X=\bigcup_{k}X_{k}$ 且 $\mu(X_{k})<\infty$，则每个 $X_{k}$ 是有限集，可数多个有限集的并至多可数，而 $[0,1]$ 不可数，矛盾。
> >
> > 令 $\nu=\lambda$ 为 $[0,1]$ 上的 Lebesgue 测度。则 $\nu\ll\mu$：$\mu(E)=0$ 当且仅当 $E=\varnothing$，此时 $\lambda(E)=0$，条件空洞成立。
> >
> > 但**不存在** $h$ 使 $d\lambda=h\,d\mu$。若存在，则对每个 $x\in[0,1]$，
> > $$0=\lambda(\{x\})=\int_{\{x\}}h\,d\mu=h(x)\,\mu(\{x\})=h(x)\cdot1,$$
> > 故 $h\equiv0$，于是 $\lambda=h\,d\mu=0$，与 $\lambda([0,1])=1$ 矛盾。$\blacksquare$
> >
> > **教训**：σ-有限假设在 9.36 的证明中被用在**两处**：第 1 层要求 $\nu+\mu$ 有限（才能用 $(\nu+\mu)(X)<\infty$ 做 Hölder 估计），第 2 层要求用 $X_{k}\uparrow X$ 把 σ-有限化归到有限。上例中 $\mu$ 无法被有限测度集从内部逼近，第 2 层失效。

> [!question] 习题 9B.14
> 设 $\mu$ 是可测空间 $(X,\mathcal{S})$ 上的（非负）σ-有限测度，$\nu$ 是 $(X,\mathcal{S})$ 上的复测度。证明下列条件等价：
> (a) $\nu\ll\mu$；
> (b) 对每个 $\varepsilon>0$，存在 $\delta>0$ 使 $\mu(E)<\delta$ 时 $|\nu(E)|<\varepsilon$ 对一切 $E\in\mathcal{S}$；
> (c) 对每个 $\varepsilon>0$，存在 $\delta>0$ 使 $\mu(E)<\delta$ 时 $|\nu|(E)<\varepsilon$ 对一切 $E\in\mathcal{S}$。
>
> > [!success]- 答案（要点）
> > **(c)$\Rightarrow$(b)**：由 $|\nu(E)|\le|\nu|(E)$。
> >
> > **(b)$\Rightarrow$(a)**：若 $\mu(E)=0$，则 $\mu(E)<\delta$ 对一切 $\delta$，故 $|\nu(E)|<\varepsilon$ 对一切 $\varepsilon$，即 $\nu(E)=0$。
> >
> > **(a)$\Rightarrow$(c)**：反证。设存在 $\varepsilon>0$ 使对每个 $k$ 都有 $E_{k}\in\mathcal{S}$ 满足 $\mu(E_{k})<2^{-k}$ 但 $|\nu|(E_{k})\ge\varepsilon$。令 $F_{n}=\bigcup_{k\ge n}E_{k}$，则 $\mu(F_{n})\le\sum_{k\ge n}2^{-k}=2^{-n+1}\to0$。令 $F=\bigcap_{n}F_{n}$，则 $\mu(F)=0$ 故 $\nu(F)=0$（用 $\nu\ll\mu$）。另一方面由 9.7(d)（$\nu$ 是复测度，$F_{n}$ 递减），
> > $$\nu(F)=\lim_{n\to\infty}\nu(F_{n}),$$
> > 且 $|\nu(F_{n})|\ge|\nu|(E_{n})-|\nu|(F_{n}\setminus E_{n})$…这里需更细的论证：用 9.41，$d\nu=h\,d|\nu|$ 且 $|h|=1$，故 $|\nu(F_{n})|=\big|\int_{F_{n}}h\,d|\nu|\big|$，而 $\int_{F_{n}}|h|\,d|\nu|=|\nu|(F_{n})\ge|\nu|(E_{n})\ge\varepsilon$。若 $|\nu|(F_{n})\ge\varepsilon$ 对一切 $n$，则 $|\nu|(F)=\lim|\nu|(F_{n})\ge\varepsilon$（9.7(d) 用于（非负）测度 $|\nu|$），与 $|\nu|(F)=0$（因 $\mu(F)=0$ 且 $\nu\ll\mu\Rightarrow|\nu|\ll\mu$，习题 9B.10）矛盾。$\blacksquare$
> >
> > **术语**：条件 (b)(c) 说 $\nu$ 关于 $\mu$ 是**一致绝对连续**的（也叫「$\varepsilon$-$\delta$ 判据」）。它是 $\nu\ll\mu$ 在 σ-有限情形下的等价形式。工程含义：**保证了「测度小的集合上贡献也小」**，这是数值积分里「截断小区域不产生大误差」的数学依据。

> [!question] 习题 9B.15
> 证明 9.42 在 $p=1$ 的情形（附加假设 $\mu$ 是 σ-有限（非负）测度）。
>
> > [!success]- 答案（要点）
> > 设 $\varphi\in\big(L^{1}(\mu)\big)'$，$M=\|\varphi\|$。与 9.42 相同地定义 $\nu(E)=\varphi(\chi_{E})$，得复测度 $\nu$ 且 $\nu\ll\mu$。由 RN 定理存在 $h\in L^{1}(\mu)$ 使 $d\nu=h\,d\mu$，且
> > $$\varphi(f)=\int f h\,d\mu$$
> > 对一切简单函数成立，再由 $L^{1}$ 中简单函数的稠密性与 $\varphi$ 的连续性推到一切 $f\in L^{1}(\mu)$。
> >
> > 剩下要证 $h\in L^{\infty}(\mu)$ 且 $\|h\|_{\infty}\le M$，以及 $\|\varphi_{h}\|\ge\|h\|_{\infty}$（反向不等式）。后者由 Hölder（$p=1$、$p'=\infty$）直接给出：$|\varphi_{h}(f)|\le\|f\|_{1}\|h\|_{\infty}$。
> >
> > 前者：对每个 $k$，令 $E_{k}=\{|h|>M+1/k\}$。若 $\mu(E_{k})>0$，取
> > $$f=\frac{\overline{h}}{|h|}\chi_{E_{k}}\in L^{1}(\mu),$$
> > 则 $\|f\|_{1}=\mu(E_{k})$，且
> > $$\varphi(f)=\int_{E_{k}}|h|\,d\mu\ge\Big(M+\frac{1}{k}\Big)\mu(E_{k})>\|\varphi\|\,\|f\|_{1},$$
> > 与 $|\varphi(f)|\le M\|f\|_{1}$ 矛盾。故 $\mu(E_{k})=0$ 对每个 $k$，于是 $\mu(\{|h|>M\})=0$，即 $\|h\|_{\infty}\le M$。
> >
> > **σ-有限假设的用处**：在一般（非 σ-有限）$\mu$ 下，$L^{1}(\mu)'$ 严格大于 $L^{\infty}(\mu)$（它包含「分散在不可数多个原子上的」有限可加测度）。σ-有限保证 $L^{1}$ 的对偶确实是 $L^{\infty}$。$\blacksquare$

> [!question] 习题 9B.16
> 说明若 $p=\infty$，9.42 的证明在哪一步失效。
>
> > [!success]- 答案（要点）
> > 证明依赖 $h\in L^{p'}(\mu)$，当 $p=\infty$ 时 $p'=1$，所以需要证明 $h\in L^{1}(\mu)$。而证明 $h\in L^{p'}$ 的关键一步是把
> > $$\int|h|^{p'}\chi_{E_{k}}\,d\mu=\varphi(f_{k})\le\|\varphi\|\|f_{k}\|_{p}$$
> > 除以 $\big(\int|h|^{p'}\chi_{E_{k}}\big)^{1/p}$，从而得 $\|h\chi_{E_{k}}\|_{p'}\le\|\varphi\|$ 并让 $k\to\infty$。当 $p=\infty$ 时 $p'=1$，$1/p=0$，除法给出的是
> > $$\int|h|\chi_{E_{k}}\,d\mu\le\|\varphi\|\cdot1,$$
> > 即 $\|h\|_{1}\le\|\varphi\|$，看似可行，但**取 $f_{k}$ 的那一步崩了**：$f_{k}=h|h|^{p'-2}=h|h|^{-1}=\operatorname{sgn}(h)$ 是有界的，但要让 $f_{k}\in L^{\infty}$ 的截断 $\{|h|\le k\}$ 在 $L^{\infty}$ 中没有意义（$L^{\infty}$ 的范数不受截断影响），而更根本的问题是：$\mu$ 不必有限，$\mathbf{1}\notin L^{\infty}$ 无法保证 $\int|h|<\infty$。
> >
> > 更深层的原因：$\big(L^{\infty}(\mu)\big)'$ 包含**有限可加**测度（例如 $\mu=\lambda$ 于 $[0,1]$ 上时，$\varphi(f)=\lim_{n}\frac{1}{n}\sum_{k=1}^{n}f(k/n)$ 那样的 Banach 极限型泛函），它们**不是**绝对连续的，因而没有 RN 导数。故 9.42 对 $p=\infty$ 不成立。$\blacksquare$

> [!question] 习题 9B.17
> 证明：若 $\mu$ 是（非负）测度且 $1<p<\infty$，则 $L^{p}(\mu)$ 是**自反**的。
>
> > [!success]- 答案（要点）
> > 自反意味着自然嵌入 $J:L^{p}\to(L^{p})''$ 是满射。由 9.42（用于 $p$）得 $(L^{p})'\cong L^{p'}$；再用 9.42（用于 $p'$，注意 $(p')'=p$ 且 $1<p'<\infty$）得 $(L^{p'})'\cong L^{p}$。复合即得 $(L^{p})''\cong L^{p}$，且可以验证这个复合恰是 $J$（因为 $\varphi_{h}$ 的双对偶作用就是「在 $h$ 处求值」）。故 $J$ 是满射，$L^{p}$ 自反。$\blacksquare$
> >
> > 注意 $p=1$ 与 $p=\infty$ 都不自反：$L^{1}$ 的对偶是 $L^{\infty}$，而 $L^{\infty}$ 的对偶严格更大。

> [!question] 习题 9B.18
> 证明 $L^{1}(\mathbb{R})$ 不自反。
>
> > [!success]- 答案（要点）
> > 若 $L^{1}(\mathbb{R})$ 自反，则其闭子空间也自反（自反性可继承到闭子空间）。取闭子空间 $\ell^{1}\subseteq L^{1}(\mathbb{R})$（支集在 $\mathbb{N}$ 上、$\sum|a_{k}|<\infty$ 的数列）。而 $\ell^{1}$ 不自反：$(\ell^{1})'\cong\ell^{\infty}$，$(\ell^{\infty})'\cong$ 含 $\ell^{1}$ 严格更大的空间（$\ell^{\infty}$ 的对偶包含不绝对收敛的有限可加测度），故自然嵌入 $\ell^{1}\to(\ell^{1})''$ 不满。矛盾。
> >
> > 另一条路线（更直接）：由 9.42 取 $p=1$，$(L^{1})'\cong L^{\infty}$；而 $(L^{\infty})'\supsetneq L^{1}$（习题 9B.16），故 $(L^{1})''\cong(L^{\infty})'\supsetneq L^{1}$，自然嵌入不满，$L^{1}$ 不自反。$\blacksquare$

## 图形学视角

> [!tip] 核心命题：**「概率密度」的存在性是一个定理，不是定义**
> 每一次你在渲染器里写下
> $$\hat{I}=\frac{1}{N}\sum_{i=1}^{N}\frac{f(x_{i})}{p(x_{i})},\qquad x_{i}\sim p,$$
> 你都默认了两件事：
> 1. 存在一个**函数** $p$（而不是一个测度）；
> 2. $p$ 与「真正的概率测度」$P$ 之间满足 $dP=p\,d\mu$，其中 $\mu$ 是某个参考测度（立体角测度、面积测度、或路径空间上的测度）。
>
> 第 2 条正是 **Radon–Nikodym 定理**的内容。它要求两个前提：$\mu$ 是 **σ-有限**的（立体角测度、Lebesgue 测度都满足），且 $P\ll\mu$（$P$ 关于 $\mu$ 绝对连续）。少了任何一条，$p$ 就不存在，你写的那个式子没有数学意义。

### 1. 为什么 $P\ll\mu$ 是「采样器合法性」的精确表述

设 $\mu$ 是半球上的立体角测度。采样器的任务是「按概率 $P$ 选方向」。$P\ll\mu$ 的意思是：**任何立体角测度为零的方向集合，采样器也不会以正概率命中它**。

反过来，若采样器有正概率命中一个 $\mu$-零集（例如「以概率 $0.1$ 直接返回完美镜面方向 $\omega_{r}$」），则 $P$ 在 $\{\omega_{r}\}$ 上有质量而 $\mu(\{\omega_{r}\})=0$，于是 $P\not\ll\mu$，**不存在密度 $p$**。这就是为什么「给 delta 方向一个 pdf」在数学上不可能（[[502 Hahn 与 Jordan 分解]] 图形学视角已详细讨论）。

在代码里，这种错误表现为：`pdf` 返回一个极大的有限值（近似 $\delta$），而 Monte Carlo 估计量 $f/p$ 的方差爆炸或产生 NaN。**根本原因不是数值精度，而是被估计的对象没有 RN 导数。**

### 2. 重要性采样权重 $\dfrac{p}{q}$ 的本质就是 RN 导数

设目标分布 $P$ 与提议分布 $Q$ 都关于参考测度 $\mu$ 绝对连续（$\mu$ 可以是立体角测度，也可以是路径空间上的 «area × solid angle» 乘积测度）。则由 RN 定理（σ-有限成立），存在密度 $p=\frac{dP}{d\mu}$、$q=\frac{dQ}{d\mu}$。于是
$$\frac{dP}{dQ}=\frac{dP/d\mu}{dQ/d\mu}=\frac{p}{q}\qquad(Q\text{-a.e.}),$$
这里用了**链式法则**（本节「导数的唯一性与记号」）。这就是重要性采样权重的严格来源：

$$\mathbb{E}_{Q}\Big[\frac{f}{q}\cdot\frac{dP}{dQ}\ldots\Big]\quad\Longleftrightarrow\quad \int f\,dP=\int f\,\frac{dP}{dQ}\,dQ=\int f\,\frac{p}{q}\,q\,d\mu=\int f p\,d\mu.$$

三条必须记住的推论：

1. **权重只在 $q>0$ 处定义。** 若 $q(x)=0$ 但 $p(x)>0$，则 $\frac{dP}{dQ}$ 在 $x$ 处不存在，重要性采样有**系统性偏差**。这就是习题 9B.9 的条件 $h>0$ $\mu$-a.e.（等价测度）的工程版本：**提议分布必须覆盖目标分布的支集**。
2. **$p/q$ 是一个「几乎处处」的对象。** 在 $q=0$ 或 $p=q=0$ 的地方它没有定义，但那些地方 $Q$-概率为零，不影响期望。这正是 RN 导数的 a.e. 唯一性。
3. **链式法则让你可以分步换测度。** 例如路径追踪里先用 $q_{1}$ 采顶点、再用 $q_{2}$ 采方向，总的 $\frac{dP}{dQ}=\frac{dP}{dR}\frac{dR}{dQ}$，两步的权重可以分开算再相乘。工程上这就是「每个 bounce 乘一次 pdf」的道理。

### 3. MIS 的权重就是 RN 导数之比

多重重要性采样（MIS）用 $n$ 个策略 $p_{1},\dots,p_{n}$，权重函数 $w_{i}$ 满足 $\sum_{i}w_{i}=1$。标准的 **balance heuristic** 取
$$w_{i}(x)=\frac{p_{i}(x)}{\sum_{j}p_{j}(x)}.$$
把分子分母同除以参考测度的密度，就看出这**纯粹是一个 RN 导数之比**：
$$w_{i}=\frac{dP_{i}/d\mu}{\sum_{j}dP_{j}/d\mu}=\frac{dP_{i}}{d(\sum_{j}P_{j})}.$$
也就是说，$w_{i}$ 是「第 $i$ 个策略的测度」关于「所有策略测度之和」的 Radon–Nikodym 导数。这个观察立刻给出两个结论：

- **MIS 是无偏的充要条件**是 $\sum_{i}w_{i}=1$ $(\sum_{j}P_{j})$-a.e.。若权重之和不等于 $1$ 而只等于某个 $W(x)$，则估计量有偏，偏差因子正是 $W$。这解释了为什么「power heuristic」在指数不为 $1$ 时仍无偏（它仍满足 $\sum w_{i}=1$），而「cutoff heuristic」（截断小权重）**有偏**——它丢掉了被截断的那部分质量。
- **权重可以为负吗？** 若允许 $w_{i}<0$（某些方差最小化方案会这么做），则 $\sum_{i}w_{i}P_{i}$ 是一个**符号测度**。这时上述 RN 论证仍然有效（9.36 对复测度成立），但需要 [[501 全变差]] 的框架来分析方差：$\|\sum_{i}w_{i}P_{i}\|$ 会大于其总质量，差额就是方差的下界。

### 4. $L^{p}$ 对偶与「最优采样密度」

9.42 有一个不太为人知的渲染应用。考虑**最优重要性采样**问题：在 $\|q\|_{1}=1$、$q\ge0$ 的约束下最小化
$$\mathrm{Var}_{q}\Big[\frac{f}{q}\Big]=\int\frac{f^{2}}{q}\,d\mu-\Big(\int f\,d\mu\Big)^{2}.$$
最优解是 $q^{*}=\frac{|f|}{\int|f|\,d\mu}$（当 $f\ge0$ 时 $q^{*}\propto f$，即「按贡献比例采样」）。这个结论的严格表述需要 $f\in L^{1}$、$q\in L^{1}$，而 $\frac{f^{2}}{q}$ 属于 $L^{1}$ 的条件正是 $f\in L^{2}(q\,d\mu)$。9.42 告诉我们：**「用 $L^{2}$ 范数度量误差」与「用 $L^{1}$ 范数度量质量」是同一件事的对偶两面**——因为 $L^{2}$ 的对偶是 $L^{2}$ 自己，而 $L^{1}$ 的对偶是 $L^{\infty}$。

更具体地：9.42 保证了 $(L^{1})'\cong L^{\infty}$，于是「对所有 $\|f\|_{1}\le1$ 的 $f$ 控制 $|\varphi(f)|$」等价于「$\|\varphi\|$ 对应一个 $L^{\infty}$ 函数」。这解释了为什么**自适应采样里用 $L^{\infty}$ 型的误差界（最大相对误差）比用 $L^{1}$ 型的（平均绝对误差）更保守也更可靠**：前者对应对偶空间里的「峰值」，后者对应「总量」。

### 5. 与下一卷的接口

- 9.36 是 [[602 分布、密度与大数定律]] 中「连续型随机变量有密度函数」的**唯一**严格依据。
- 9.42 是 [[704 L2 空间与球谐投影]] 中「$L^{2}$ 上的线性泛函都由内积给出」的推广，也是球谐展开收敛性讨论的基础。
- 9.41（$|h|=1$）在 [[705 从测度论到路径追踪]] 里对应「路径空间的测度与它的绝对值测度只差一个相位」——对实值渲染方程，这意味着「贡献可以为负」的物理情形（例如差分渲染的边界项）。

## 自测

> [!question]- 自测 1：RN 定理中 σ-有限假设用在证明的哪两处？能否只用「$\mu$ 半有限」？
> 用在两处：(i) 第 1 层需要 $\nu+\mu$ 是**有限**测度才能用 9.38 的 Hölder 估计 $(\nu(X)+\mu(X))^{1/2}$；(ii) 第 2 层需要 $X_{k}\uparrow X$ 且 $\mu(X_{k})<\infty$ 才能把一般情形化归到有限情形。
>
> 「半有限」（每个正测度集含有限正测度子集）不足以救回定理：习题 9B.13 的计数测度在半有限性上表现良好（每个非空集含单点，单点测度 $1<\infty$），但 RN 仍然失败。所以 σ-有限是**必要的**（至少在这个证明路线下），不能弱化到半有限。

> [!question]- 自测 2：为什么 9.36 的证明要在 $L^{2}(\nu+\mu)$ 而不是 $L^{1}(\nu)$ 上做？
> 因为需要 **Riesz 表示定理**（8.47），它只在 Hilbert 空间上成立，而 $L^{2}$ 是 Hilbert 空间、$L^{1}$ 不是。具体地，$\varphi(f)=\int f\,d\nu$ 要被写成内积 $\langle f,g\rangle=\int fg\,d(\nu+\mu)$，这要求 $f,g\in L^{2}(\nu+\mu)$。
>
> 附带好处：$L^{2}(\nu+\mu)\subseteq L^{1}(\nu)$（因为 $\nu\le\nu+\mu$ 且 $\nu$ 有限，由 Hölder），所以 $\varphi$ 在 $L^{2}$ 上有定义且连续。若在 $L^{1}(\nu)$ 上做，$\int f\,d\nu$ 对 $f\in L^{1}(\nu)$ 当然有定义，但没有内积结构可用。

> [!question]- 自测 3：9.41 中「$|h|=1$」是怎么来的？只用了一行论证，请复述。
> 由 $d\nu=h\,d|\nu|$，把 **9.10** 用于这个等式：测度 $h\,d|\nu|$ 的全变差测度等于 $|h|\,d|\nu|$。但 $h\,d|\nu|=\nu$，其全变差测度就是 $|\nu|$。故 $|\nu|=|h|\,|\nu|$，即 $\int_{E}(1-|h|)\,d|\nu|=0$ 对一切 $E$，取 $E=\{1-|h|>0\}$ 与 $E=\{1-|h|<0\}$ 得两个集合都是 $|\nu|$-零集。故 $|h|=1$ $|\nu|$-a.e.。
>
> 关键：**9.10 说的是「$h\,d\mu$ 的全变差是 $|h|\,d\mu$」，这条在 501 篇花了整个复情形的 $\varepsilon$ 论证才证出来**，此处一行调用。这就是「先把工具磨快，再用来砍柴」的收益。

> [!question]- 自测 4：9.42 的证明中，$\nu(E)=\varphi(\chi_{E})$ 为什么是可数加性的？哪一步用到 $\varphi$ 的连续性？
> 可数加性来自
> $$\chi_{\bigcup_{k}E_{k}}=\sum_{k=1}^{\infty}\chi_{E_{k}}\quad\text{（在}\ L^{p}\ \text{范数下收敛）},$$
> 再用 $\varphi$ 连续把「范数极限」推成「数值极限」：
> $$\varphi\Big(\sum_{k=1}^{n}\chi_{E_{k}}\Big)\to\varphi\Big(\sum_{k=1}^{\infty}\chi_{E_{k}}\Big).$$
> 所以连续性正好用在「级数收敛 $\Rightarrow$ 泛函值收敛」这一步。若 $\varphi$ 只是线性而**不**连续，上式可能失败，$\nu$ 就不是测度。

> [!question]- 自测 5：9.42 对 $p=\infty$ 成立吗？对 $p=1$ 需要什么额外假设？
> $p=\infty$：**不成立**。$\big(L^{\infty}\big)'$ 严格大于 $L^{1}$，包含有限可加测度（如 Banach 极限型泛函），它们没有 RN 导数。
>
> $p=1$：成立，但需要 $\mu$ **σ-有限**。理由与 RN 定理相同：证明中要构造 $\nu\ll\mu$ 再用 9.36，而 9.36 需要 σ-有限。习题 9B.15 给出完整证明。

> [!question]- 自测 6：请写出 $\dfrac{d\nu}{d\mu}$ 的两条「微积分式」运算法则并说明来源。
> **(i) 链式法则**：若 $\nu\ll\rho\ll\mu$，则
> $$\frac{d\nu}{d\mu}=\frac{d\nu}{d\rho}\cdot\frac{d\rho}{d\mu}\qquad(\mu\text{-a.e.}).$$
> 来源：$d\nu=\frac{d\nu}{d\rho}d\rho=\frac{d\nu}{d\rho}\cdot\frac{d\rho}{d\mu}d\mu$，再用 RN 导数的唯一性（在 $L^{1}$ 意义下）。
>
> **(ii) 反函数法则**：若 $\nu$ 与 $\mu$ 互相绝对连续且都是 σ-有限的，则 $\frac{d\nu}{d\mu}>0$ $\mu$-a.e.，且
> $$\frac{d\mu}{d\nu}=\Big(\frac{d\nu}{d\mu}\Big)^{-1}\qquad(\nu\text{-a.e.}).$$
> 来源：先由链式法则 $\frac{d\nu}{d\mu}\frac{d\mu}{d\nu}=\frac{d\nu}{d\nu}=1$，再取倒数。
>
> **注意**：这两条都不是「真正的除法」，而是「乘积等于 $1$ 或等于复合导数」的缩写。所有运算都在 $L^{1}$ 中、a.e. 意义下进行。

## 关联

- [[502 Hahn 与 Jordan 分解]] —— 本篇的前置：9.32 定义绝对连续，9.35 给出 $\nu=\nu_{a}+\nu_{s}$，而 9.36 补上 $\nu_{a}=h\,d\mu$。反过来，9.41 又给出 Hahn/Jordan 的新证明，三篇构成闭环。
- [[501 全变差]] —— 9.41 的证明直接用 501 篇的 9.10（$|h\,d\mu|$ 的全变差是 $|h|\,d\mu$）；9.36 的复测度化归（第 3 层）用 $|\nu|\pm\nu$ 的分解，其合法性依赖 9.11（$|\nu|$ 是测度）。
- [[704 L2 空间与球谐投影]] —— 9.36 的证明发动机是 Riesz 表示定理（Hilbert 空间版本），而 9.42 在 $p=2$ 时就是这个定理在 $L^{2}(\mu)$ 上的具体实现。球谐展开的收敛性讨论全部建立在 $L^{2}$ 对偶之上。
- [[702 重要性采样与测度变换]] —— $\frac{dP}{dQ}=\frac{p}{q}$ 就是本笔记的 $\frac{d\nu}{d\mu}$；链式法则对应「分步换测度」；$h>0$ a.e.（习题 9B.9）对应「提议分布覆盖支集」。这一篇的全部代数都靠 9.36 保证合法性。
- [[602 分布、密度与大数定律]] —— 「连续型随机变量有密度函数」这句话的严格依据只有 9.36；没有它，「密度」只是形式记号。
- [[803 定理速查]] —— 9.36、9.41、9.42 的索引条目，以及 7.25、7.26、8.47 的前置条目。
- [[804 术语表]] —— Radon–Nikodym derivative（Radon–Nikodym 导数）、dual space（对偶空间）、reflexive（自反）、dual exponent（对偶指数）的词条。
