---
id: 1504
title: DFT 与 FFT
topics: [signals]
sources: ["Oppenheim & Schafer, Discrete-Time Signal Processing (3rd ed.), Ch.8（离散傅里叶变换）、Ch.9（DFT 的计算）"]
lang: zh-en
status: 译完
chapter: 信号与频域
level: 基础
prereq: [1503, 1502]
next: [1703]
---



::: {.callout .abstract head="本篇讲什么 / What this note covers"}
::: {.bi}
The discrete Fourier series for periodic sequences, the DFT as one period of it, the properties that make it usable (linearity, circular shift, circular convolution), the cost of the naive algorithm ($N^{2}$ complex multiplications), and the decimation-in-time FFT that reduces it to $N\log_{2}N$. The one idea worth carrying away: the DFT is not an approximation to the DTFT, it is the DTFT sampled — and everything "circular" about it follows from that sampling.
=== 
周期序列的离散傅里叶级数、作为其一个周期的 DFT、使它可用的性质（线性、循环移位、循环卷积）、朴素算法的代价（$N^{2}$ 次复数乘法），以及把它降到 $N\log_{2}N$ 的按时间抽取 FFT。最值得带走的一个观念是：DFT 不是 DTFT 的近似，而是 DTFT 的**采样**——它的一切"循环"性质都来自这次采样。
:::

:::


本篇记号随原书：$W_N=e^{-j2\pi/N}$，$W_N^{kn}=e^{-j(2\pi/N)kn}$；周期序列加波浪号 $\tilde x[n]$、$\tilde X[k]$；有限长序列 $x[n]$、$X[k]$，长度 $N$；$\overset{\text{DFS}}{\longleftrightarrow}$ 与 $\overset{\text{DFT}}{\longleftrightarrow}$ 表示变换对。$((n))_N$ 表示 $n$ 模 $N$。

## 0. 前置 / Prerequisites

- [1503 采样定理与重建](1503-采样定理与重建.html) —— DFT 的频率点 $\omega_k=2\pi k/N$ 就是"对 DTFT 在频域采样"，采样定理在此以循环卷积的形式重现。
- [1502 傅里叶变换](1502-傅里叶变换.html) —— 连续情形的一切结论（卷积定理、对偶、Parseval）在有限长情形都有离散对应物。
- [1203 内积空间与谱定理](1203-内积空间与谱定理.html) —— $W_N^{kn}$ 是 $\mathbb{C}^{N}$ 的一组正交基；DFT 就是这组基下的坐标。
- [1020 符号与约定](1020-符号与约定.html) —— $X[k]$、$X(e^{j\omega})$、$W_N$ 的写法。

## 8.1 周期序列的表示：离散傅里叶级数 / The discrete Fourier series

::: {.bi}
Consider a sequence $\tilde x[n]$ that is periodic with period $N$, so that $\tilde x[n]=\tilde x[n+rN]$ for any integers $n$ and $r$. As with continuous-time periodic signals, such a sequence can be represented by a Fourier series corresponding to a sum of harmonically related complex exponential sequences, i.e. complex exponentials with frequencies that are integer multiples of the fundamental frequency $2\pi/N$. These periodic complex exponentials are
$$e_k[n]=e^{j(2\pi/N)kn}=e_k[n+rN], \tag{8.1}$$
where $k$ is any integer, and the Fourier series representation has the form
$$\tilde x[n]=\frac{1}{N}\sum_{k}\tilde X[k]\,e^{j(2\pi/N)kn}. \tag{8.2}$$
=== 
考虑以 $N$ 为周期的序列 $\tilde x[n]$，即对任意整数 $n,r$ 有 $\tilde x[n]=\tilde x[n+rN]$。与连续时间周期信号一样，这样的序列可以用傅里叶级数表示，即谐波相关的复指数序列之和——这些复指数的频率是基频 $2\pi/N$ 的整数倍。这些周期复指数为
$$e_k[n]=e^{j(2\pi/N)kn}=e_k[n+rN], \tag{8.1}$$
其中 $k$ 为任意整数，而傅里叶级数表示为
$$\tilde x[n]=\frac{1}{N}\sum_{k}\tilde X[k]\,e^{j(2\pi/N)kn}. \tag{8.2}$$
:::

::: {.bi}
The Fourier series of a continuous-time periodic signal generally requires infinitely many harmonically related complex exponentials, whereas the Fourier series for any discrete-time signal with period $N$ requires only $N$. The reason is that the exponentials $e_k[n]$ are identical for values of $k$ separated by $N$:
$$e_{k+\ell N}[n]=e^{j(2\pi/N)(k+\ell N)n}=e^{j(2\pi/N)kn}e^{j2\pi\ell n}=e^{j(2\pi/N)kn}=e_k[n], \tag{8.3}$$
where $\ell$ is any integer.
=== 
连续时间周期信号的傅里叶级数一般需要无穷多个谐波相关的复指数，而任何周期为 $N$ 的离散时间信号的傅里叶级数只需要 $N$ 个。原因是：相差 $N$ 的 $k$ 所对应的复指数 $e_k[n]$ 完全相同：
$$e_{k+\ell N}[n]=e^{j(2\pi/N)(k+\ell N)n}=e^{j(2\pi/N)kn}e^{j2\pi\ell n}=e^{j(2\pi/N)kn}=e_k[n], \tag{8.3}$$
其中 $\ell$ 为任意整数。
:::

::: {.bi}
Consequently the set $e_0[n],e_1[n],\dots,e_{N-1}[n]$ defines all the distinct periodic complex exponentials with frequencies that are integer multiples of $2\pi/N$, so the Fourier series of $\tilde x[n]$ need contain only these $N$. Choosing $k$ from $0$ to $N-1$ for convenience,
$$\tilde x[n]=\frac{1}{N}\sum_{k=0}^{N-1}\tilde X[k]\,e^{j(2\pi/N)kn}. \tag{8.4}$$
Choosing $k$ over any full period of $\tilde X[k]$ would be equally valid.
=== 
因此集合 $e_0[n],e_1[n],\dots,e_{N-1}[n]$ 定义了频率为 $2\pi/N$ 整数倍的全部互不相同的周期复指数，故 $\tilde x[n]$ 的傅里叶级数只需含这 $N$ 个。为方便取 $k$ 从 $0$ 到 $N-1$，
$$\tilde x[n]=\frac{1}{N}\sum_{k=0}^{N-1}\tilde X[k]\,e^{j(2\pi/N)kn}. \tag{8.4}$$
取 $k$ 遍历 $\tilde X[k]$ 的任意一个完整周期同样有效。
:::

::: {.bi}
To obtain the coefficients $\tilde X[k]$ from $\tilde x[n]$, exploit orthogonality: multiply both sides of (8.4) by $e^{-j(2\pi/N)rn}$ and sum from $n=0$ to $N-1$,
$$\sum_{n=0}^{N-1}\tilde x[n]e^{-j(2\pi/N)rn}=\sum_{n=0}^{N-1}\frac{1}{N}\sum_{k=0}^{N-1}\tilde X[k]\,e^{j(2\pi/N)(k-r)n}. \tag{8.5}$$
Interchanging the order of summation, the inner sum over $n$ is $N$ when $k=r$ modulo $N$ and $0$ otherwise (a finite geometric series), which leaves $\tilde X[r]$.
=== 
为从 $\tilde x[n]$ 得到系数 $\tilde X[k]$，利用正交性：把 (8.4) 两边乘以 $e^{-j(2\pi/N)rn}$ 并从 $n=0$ 求和到 $N-1$，
$$\sum_{n=0}^{N-1}\tilde x[n]e^{-j(2\pi/N)rn}=\sum_{n=0}^{N-1}\frac{1}{N}\sum_{k=0}^{N-1}\tilde X[k]\,e^{j(2\pi/N)(k-r)n}. \tag{8.5}$$
交换求和次序后，内层关于 $n$ 的和在 $k\equiv r\ (\mathrm{mod}\ N)$ 时等于 $N$、否则为 $0$（有限等比级数），于是剩下 $\tilde X[r]$。
:::



::: {.callout .definition head="定义：DFS 变换对 / The DFS pair（原书 §8.1；§8.5 以 (8.63)(8.64) 重述）"}
::: {.bi}
With $W_N=e^{-j(2\pi/N)}$, the discrete Fourier series (DFS) of a periodic sequence $\tilde x[n]$ of period $N$ is
$$\tilde X[k]=\sum_{n=0}^{N-1}\tilde x[n]\,W_N^{kn}, \tag{8.63}$$
and the synthesis equation is
$$\tilde x[n]=\frac{1}{N}\sum_{k=0}^{N-1}\tilde X[k]\,W_N^{-kn}. \tag{8.64}$$
Both $\tilde x[n]$ and $\tilde X[k]$ are periodic with period $N$.
=== 
记 $W_N=e^{-j(2\pi/N)}$，周期为 $N$ 的序列 $\tilde x[n]$ 的离散傅里叶级数（DFS）为
$$\tilde X[k]=\sum_{n=0}^{N-1}\tilde x[n]\,W_N^{kn}, \tag{8.63}$$
合成方程为
$$\tilde x[n]=\frac{1}{N}\sum_{k=0}^{N-1}\tilde X[k]\,W_N^{-kn}. \tag{8.64}$$
$\tilde x[n]$ 与 $\tilde X[k]$ 都以 $N$ 为周期。
:::

:::


::: {.bi}
Two structural facts follow immediately and are worth stating separately, because they are the source of every "circular" phenomenon later. (i) The transform is a change of basis in $\mathbb{C}^{N}$: the vectors $(1,W_N^{k},W_N^{2k},\dots)$ for $k=0,\dots,N-1$ are orthogonal, so $\tilde X$ is the coordinate vector of $\tilde x$ in that basis. (ii) Because $k$ and $k+N$ give the same exponential, the coefficient sequence is automatically periodic — there is no way to have "more than $N$" independent frequencies.
=== 
两个结构性事实立刻可得，且值得单独指出，因为它们是后来一切"循环"现象的来源。(i) 这个变换是 $\mathbb{C}^{N}$ 中的基变换：向量 $(1,W_N^{k},W_N^{2k},\dots)$（$k=0,\dots,N-1$）互相正交，故 $\tilde X$ 是 $\tilde x$ 在该基下的坐标。(ii) 由于 $k$ 与 $k+N$ 给出同一个指数，系数序列自动是周期的——不可能有"多于 $N$ 个"独立频率。
:::



::: {.callout .example head="例：周期冲激串的 DFS / DFS of a periodic impulse train（原书 §8.1）"}
::: {.bi}
Consider the periodic impulse train
$$\tilde x[n]=\sum_{r=-\infty}^{\infty}\delta[n-rN],$$
i.e. $\tilde x[n]=1$ for $n=0,\pm N,\pm2N,\dots$ and $0$ otherwise. Then
$$\tilde X[k]=\sum_{n=0}^{N-1}\tilde x[n]W_N^{kn}=1$$
for every $k$: the DFS of a period-$N$ impulse train is a constant. Dually, the DFS of the constant sequence $\tilde x[n]\equiv1$ is $N\delta[k]$ over one period. This is the discrete version of "an impulse has a flat spectrum", and it is the reason a periodic train of samples produces a periodic train of spectral copies.
=== 
考虑周期冲激串
$$\tilde x[n]=\sum_{r=-\infty}^{\infty}\delta[n-rN],$$
即 $n=0,\pm N,\pm2N,\dots$ 时 $\tilde x[n]=1$，其余为 $0$。则对每个 $k$ 有
$$\tilde X[k]=\sum_{n=0}^{N-1}\tilde x[n]W_N^{kn}=1,$$
即周期 $N$ 冲激串的 DFS 是常数。对偶地，常值序列 $\tilde x[n]\equiv1$ 的 DFS 在一个周期内是 $N\delta[k]$。这是"冲激的频谱是平坦的"的离散版本，也是"周期采样序列产生周期频谱副本"的原因。
:::

:::


## 8.2 DFS 的性质 / Properties of the DFS

::: {.bi}
Many of the basic properties are analogous to properties of the continuous-time Fourier series, and a duality exists between the time and frequency domains in the DFS representation that has no exact counterpart in the continuous-time case: the DFS of a periodic sequence is again a periodic sequence of the same period, so the roles of time and frequency can be interchanged.
=== 
DFS 的许多基本性质与连续时间傅里叶级数类似，而且在 DFS 表示中存在时域与频域之间的对偶性，这在连续时间情形没有完全对应的版本：周期序列的 DFS 仍是同周期的周期序列，因此时间与频率的角色可以互换。
:::

::: {.bi}
The properties used constantly are: **linearity**, $a\tilde x_1[n]+b\tilde x_2[n]\overset{\text{DFS}}{\longleftrightarrow}a\tilde X_1[k]+b\tilde X_2[k]$ (both sequences must be taken with the same period $N$); **shift**, $\tilde x[n-m]\overset{\text{DFS}}{\longleftrightarrow}e^{-j(2\pi k/N)m}\tilde X[k]=W_N^{km}\tilde X[k]$; and **periodic convolution**
$$\tilde y[n]=\sum_{m=0}^{N-1}\tilde x[m]\,\tilde h[n-m]\quad\Longrightarrow\quad \tilde Y[k]=\tilde X[k]\tilde H[k],$$
where the sum is over one period and the result is periodic with period $N$.
=== 
经常使用的性质有：**线性**，$a\tilde x_1[n]+b\tilde x_2[n]\overset{\text{DFS}}{\longleftrightarrow}a\tilde X_1[k]+b\tilde X_2[k]$（两个序列须取同一周期 $N$）；**移位**，$\tilde x[n-m]\overset{\text{DFS}}{\longleftrightarrow}e^{-j(2\pi k/N)m}\tilde X[k]=W_N^{km}\tilde X[k]$；以及**周期卷积**
$$\tilde y[n]=\sum_{m=0}^{N-1}\tilde x[m]\,\tilde h[n-m]\quad\Longrightarrow\quad \tilde Y[k]=\tilde X[k]\tilde H[k],$$
其中求和取一个周期，结果以 $N$ 为周期。
:::

::: {.bi}
Thus the periodic convolution of periodic sequences corresponds to multiplication of their DFS coefficients — the exact discrete analogue of Proposition 3.1(vi) of [1501 傅里叶级数](1501-傅里叶级数.html). Note the summation limit: only one period is used, and the index $n-m$ is understood modulo $N$. This "wrap-around" is not an artifact of the definition; it is forced by the periodicity of the exponentials.
=== 
于是周期序列的周期卷积对应其 DFS 系数相乘——这正是 [1501 傅里叶级数](1501-傅里叶级数.html) 命题 3.1(vi) 的离散类比。注意求和范围：只用一个周期，且 $n-m$ 按模 $N$ 理解。这种"绕回"不是定义造成的假象，而是复指数周期性的必然结果。
:::


## 8.3 有限长序列的表示：DFT / The DFT

::: {.bi}
We now formalize the point of view suggested above. Consider a finite-length sequence $x[n]$ of length $N$, so that $x[n]=0$ outside $0\le n\le N-1$. (In many instances we want to assume length $N$ even when the length is $M\le N$; we then simply recognize that the last $N-M$ samples are zero.) To each such sequence we associate a periodic sequence
$$\tilde x[n]=\sum_{r=-\infty}^{\infty}x[n-rN], \tag{8.58a}$$
and $x[n]$ is recovered from $\tilde x[n]$ by
$$x[n]=\begin{cases}\tilde x[n], & 0\le n\le N-1,\\ 0, & \text{otherwise}.\end{cases} \tag{8.58b}$$
=== 
现在把上面暗示的观点形式化。考虑长度为 $N$ 的有限长序列 $x[n]$，即 $0\le n\le N-1$ 之外 $x[n]=0$。（许多情形下我们希望假定长度为 $N$，即使实际长度是 $M\le N$；此时只需认为最后 $N-M$ 个样本为零。）对每个这样的序列，联系一个周期序列
$$\tilde x[n]=\sum_{r=-\infty}^{\infty}x[n-rN], \tag{8.58a}$$
而 $x[n]$ 由 $\tilde x[n]$ 按
$$x[n]=\begin{cases}\tilde x[n], & 0\le n\le N-1,\\ 0, & \text{其他}\end{cases} \tag{8.58b}$$
恢复。
:::

::: {.bi}
Since $x[n]$ has finite length $N$, there is no overlap between the terms $x[n-rN]$ for different $r$, so (8.58a) can be written
$$\tilde x[n]=x[(n\ \mathrm{modulo}\ N)]=x[((n))_N]. \tag{8.59,\,8.60}$$
A useful way to visualize (8.59) is to wrap the plot of $x[n]$ around a cylinder whose circumference equals the sequence length: repeatedly traversing the circumference shows the periodic repetition; recovering $x[n]$ is unwrapping the cylinder and laying it flat.
=== 
由于 $x[n]$ 长度为 $N$，不同 $r$ 的项 $x[n-rN]$ 之间没有重叠，故 (8.58a) 可写作
$$\tilde x[n]=x[(n\ \mathrm{mod}\ N)]=x[((n))_N]. \tag{8.59,\,8.60}$$
一个有用的可视化是：把 $x[n]$ 的图形绕在一个周长为序列长度的圆柱上——反复绕行就看到周期重复；从周期序列恢复 $x[n]$ 就是把圆柱展开铺平。
:::

::: {.bi}
The DFS coefficients $\tilde X[k]$ of $\tilde x[n]$ form a periodic sequence of period $N$. To maintain duality between the time and frequency domains we choose the Fourier coefficients associated with a finite-duration sequence to be one period of $\tilde X[k]$; this finite-duration sequence $X[k]$ is the DFT:
$$X[k]=\begin{cases}\tilde X[k], & 0\le k\le N-1,\\ 0, & \text{otherwise},\end{cases}\qquad \tilde X[k]=X[((k))_N]. \tag{8.61,\,8.62}$$
=== 
$\tilde x[n]$ 的 DFS 系数 $\tilde X[k]$ 构成周期为 $N$ 的周期序列。为保持时域与频域的对偶，我们取与有限长序列相联系的傅里叶系数为 $\tilde X[k]$ 的一个周期；这个有限长序列 $X[k]$ 就是 DFT：
$$X[k]=\begin{cases}\tilde X[k], & 0\le k\le N-1,\\ 0, & \text{其他},\end{cases}\qquad \tilde X[k]=X[((k))_N]. \tag{8.61,\,8.62}$$
:::



::: {.callout .definition head="定义：DFT 变换对 / The DFT pair"}
::: {.bi}
Analysis equation:
$$X[k]=\sum_{n=0}^{N-1}x[n]\,W_N^{kn},\qquad 0\le k\le N-1. \tag{8.67}$$
Synthesis equation:
$$x[n]=\frac{1}{N}\sum_{k=0}^{N-1}X[k]\,W_N^{-kn},\qquad 0\le n\le N-1. \tag{8.68}$$
The fact that $X[k]=0$ outside $0\le k\le N-1$ and $x[n]=0$ outside $0\le n\le N-1$ is implied but not always stated. The relationship is written $x[n]\overset{\text{DFT}}{\longleftrightarrow}X[k]$.
=== 
分析方程：
$$X[k]=\sum_{n=0}^{N-1}x[n]\,W_N^{kn},\qquad 0\le k\le N-1. \tag{8.67}$$
合成方程：
$$x[n]=\frac{1}{N}\sum_{k=0}^{N-1}X[k]\,W_N^{-kn},\qquad 0\le n\le N-1. \tag{8.68}$$
"$0\le k\le N-1$ 之外 $X[k]=0$、$0\le n\le N-1$ 之外 $x[n]=0$"是隐含的，但不一定写出。这一关系记作 $x[n]\overset{\text{DFT}}{\longleftrightarrow}X[k]$。
:::

:::


::: {.bi}
In recasting the DFS equations in the form (8.67)–(8.68) for finite-duration sequences, we have not eliminated the inherent periodicity. As with the DFS, the DFT $X[k]$ equals samples of the periodic Fourier transform $X(e^{j\omega})$, and if (8.68) is evaluated for $n$ outside $0\le n\le N-1$ the result is not zero but a periodic extension of $x[n]$. The inherent periodicity is inescapable; the only choice is whether to be aware of it.
=== 
把 DFS 方程改写成有限长序列的形式 (8.67)–(8.68)，并没有消除固有的周期性。与 DFS 一样，DFT $X[k]$ 等于周期傅里叶变换 $X(e^{j\omega})$ 的采样；若把 (8.68) 在 $0\le n\le N-1$ 之外的 $n$ 上求值，结果不是零，而是 $x[n]$ 的周期延拓。固有周期性无法回避——唯一的选择是是否意识到它。
:::


## 8.4 DFT 的性质 / Properties of the DFT

::: {.bi}
We consider a number of properties of the DFT for finite-duration sequences, paying particular attention to the interaction of the finite-length assumption with the implicit periodicity of the representation.
=== 
这里讨论有限长序列 DFT 的一些性质，特别注意"有限长"假设与"隐含周期性"之间的相互作用。
:::

::: {.bi}
**Linearity.**  If $x_3[n]=ax_1[n]+bx_2[n]$ then
$$X_3[k]=aX_1[k]+bX_2[k]. \tag{8.71,\,8.72}$$
If $x_1$ has length $N_1$ and $x_2$ has length $N_2$, the maximum length of $x_3$ is $N_3=\max(N_1,N_2)$, so both DFTs must be computed with the same length $N\ge N_3$. If $N_1<N_2$, then $X_1[k]$ is the DFT of $x_1[n]$ augmented by $N_2-N_1$ zeros:
$$X_1[k]=\sum_{n=0}^{N_1-1}x_1[n]W_{N_2}^{kn},\qquad 0\le k\le N_2-1. \tag{8.73}$$
In summary, $x_1\overset{\text{DFT}}{\longleftrightarrow}X_1$ and $x_2\overset{\text{DFT}}{\longleftrightarrow}X_2$ give $ax_1+bx_2\overset{\text{DFT}}{\longleftrightarrow}aX_1+bX_2$ provided all lengths equal at least $\max(N_1,N_2)$.
=== 
**线性。** 若 $x_3[n]=ax_1[n]+bx_2[n]$，则
$$X_3[k]=aX_1[k]+bX_2[k]. \tag{8.71,\,8.72}$$
若 $x_1$ 长度 $N_1$、$x_2$ 长度 $N_2$，则 $x_3$ 的最大长度为 $N_3=\max(N_1,N_2)$，故两个 DFT 必须在同一长度 $N\ge N_3$ 下计算。若 $N_1<N_2$，则 $X_1[k]$ 是 $x_1[n]$ 补 $N_2-N_1$ 个零后的 DFT：
$$X_1[k]=\sum_{n=0}^{N_1-1}x_1[n]W_{N_2}^{kn},\qquad 0\le k\le N_2-1. \tag{8.73}$$
总之，$x_1\overset{\text{DFT}}{\longleftrightarrow}X_1$、$x_2\overset{\text{DFT}}{\longleftrightarrow}X_2$，则当所有长度至少为 $\max(N_1,N_2)$ 时有 $ax_1+bx_2\overset{\text{DFT}}{\longleftrightarrow}aX_1+bX_2$。
:::

::: {.bi}
**Circular shift.**  If $X(e^{j\omega})$ is the DTFT of $x[n]$, then $e^{-j\omega m}X(e^{j\omega})$ is the DTFT of $x[n-m]$: a shift by $m$ points corresponds to multiplication by the linear-phase factor $e^{-j\omega m}$. For the DFT, multiplication of $X[k]$ by $e^{-j(2\pi k/N)m}=W_N^{m}$ should correspond to a shift — but $x[n]$ must stay zero outside $0\le n\le N-1$, so a plain time shift is impossible. The correct operation follows from the DFS interpretation: the sequence whose DFT is $W_N^{km}X[k]$ is
$$x_1[n]=x[((n-m))_N],\qquad 0\le n\le N-1, \tag{8.86}$$
i.e. a **circular** shift: the samples shifted off the right end reappear on the left.
=== 
**循环移位。** 若 $X(e^{j\omega})$ 是 $x[n]$ 的 DTFT，则 $e^{-j\omega m}X(e^{j\omega})$ 是 $x[n-m]$ 的 DTFT：平移 $m$ 点对应乘线性相位因子 $e^{-j\omega m}$。对 DFT，把 $X[k]$ 乘 $e^{-j(2\pi k/N)m}=W_N^{m}$ 应该对应一次平移——但 $x[n]$ 在 $0\le n\le N-1$ 之外必须为零，故普通的时移不可能。正确的操作来自 DFS 解释：DFT 等于 $W_N^{km}X[k]$ 的那个序列是
$$x_1[n]=x[((n-m))_N],\qquad 0\le n\le N-1, \tag{8.86}$$
即**循环**移位：从右端移出的样本从左端重新出现。
:::

::: {.bi}
The derivation is a two-line calculation with the modular arithmetic of §8.3: since $W_N^{km}$ is periodic in both $k$ and $m$ with period $N$, the factor $e^{-j[2\pi((k))_N/N]m}$ equals $e^{-j(2\pi k/N)m}$, so the DFS shift property applies verbatim and the finite-length sequence is one period of the shifted periodic sequence.
=== 
推导只是 §8.3 模运算的两行计算：由于 $W_N^{km}$ 关于 $k$ 与 $m$ 都以 $N$ 为周期，因子 $e^{-j[2\pi((k))_N/N]m}$ 等于 $e^{-j(2\pi k/N)m}$，于是 DFS 的移位性质逐字适用，而有限长序列就是移位后周期序列的一个周期。
:::



::: {.callout .warning head="循环卷积 vs 线性卷积 / Circular versus linear convolution"}
::: {.bi}
Because the DFT is a DFS in disguise, the convolution theorem it satisfies is the **circular** one: multiplying DFTs corresponds to circular convolution of length $N$, in which the sum wraps around modulo $N$. To compute an ordinary (linear) convolution of lengths $L$ and $P$ via the DFT, one must zero-pad both to length $N\ge L+P-1$; then the wrap-around never reaches the true output and the circular convolution agrees with the linear one. Forgetting the padding is the single most common DFT bug.
=== 
由于 DFT 本质上是 DFS，它满足的卷积定理是**循环**版本：DFT 相乘对应长度为 $N$ 的循环卷积，其中求和按模 $N$ 绕回。要用 DFT 计算长度为 $L$ 与 $P$ 的普通（线性）卷积，必须把两者补零到长度 $N\ge L+P-1$；这样绕回部分永远触及不到真实输出，循环卷积才与线性卷积一致。忘记补零是 DFT 最常见的 bug。
:::

:::


## 9.1 DFT 的直接计算 / Direct computation

::: {.bi}
The DFT of a length-$N$ sequence is
$$X[k]=\sum_{n=0}^{N-1}x[n]W_N^{kn},\qquad k=0,1,\dots,N-1, \tag{9.1}$$
with $W_N=e^{-j(2\pi/N)}$, and the inverse is
$$x[n]=\frac{1}{N}\sum_{k=0}^{N-1}X[k]W_N^{-kn},\qquad n=0,1,\dots,N-1. \tag{9.2}$$
In both, $x[n]$ and $X[k]$ may be complex. Since the right-hand sides differ only in the sign of the exponent and the scale factor $1/N$, a discussion of computational procedures for (9.1) applies with straightforward modifications to (9.2).
=== 
长度为 $N$ 的序列的 DFT 为
$$X[k]=\sum_{n=0}^{N-1}x[n]W_N^{kn},\qquad k=0,1,\dots,N-1, \tag{9.1}$$
其中 $W_N=e^{-j(2\pi/N)}$；逆变换为
$$x[n]=\frac{1}{N}\sum_{k=0}^{N-1}X[k]W_N^{-kn},\qquad n=0,1,\dots,N-1. \tag{9.2}$$
两式中 $x[n]$ 与 $X[k]$ 都可以是复数。由于右端只差指数的符号与比例因子 $1/N$，关于 (9.1) 的计算方法略作修改即适用于 (9.2)。
:::

::: {.bi}
Most approaches to improving the efficiency of the DFT exploit the symmetry and periodicity of $W_N^{kn}$:
$$W_N^{k(N-n)}=W_N^{-kn}=(W_N^{kn})^{*}\quad\text{(conjugate symmetry)}, \tag{9.3a}$$
$$W_N^{kn}=W_N^{k(n+N)}=W_N^{(k+N)n}\quad\text{(periodicity in } n \text{ and } k). \tag{9.3b}$$
Since $W_N^{kn}=\cos(2\pi kn/N)-j\sin(2\pi kn/N)$, these are direct consequences of the symmetry and periodicity of sine and cosine. Because the numbers $W_N^{kn}$ play the role of coefficients in (9.1)–(9.2), the redundancy implied by these relations can be exploited to reduce computation.
=== 
改进 DFT 效率的多数方法都利用 $W_N^{kn}$ 的对称性与周期性：
$$W_N^{k(N-n)}=W_N^{-kn}=(W_N^{kn})^{*}\quad\text{（共轭对称）}, \tag{9.3a}$$
$$W_N^{kn}=W_N^{k(n+N)}=W_N^{(k+N)n}\quad\text{（关于 } n,k \text{ 的周期性）}. \tag{9.3b}$$
由于 $W_N^{kn}=\cos(2\pi kn/N)-j\sin(2\pi kn/N)$，这两条是正弦余弦对称性与周期性的直接推论。因为 $W_N^{kn}$ 在 (9.1)–(9.2) 中充当系数，这些关系所蕴含的冗余可用于减少计算量。
:::

::: {.bi}
To create a frame of reference, consider first the direct evaluation of (9.1). Since $x[n]$ may be complex, $N$ complex multiplications and $N-1$ complex additions are required per value of $X[k]$; computing all $N$ values therefore requires $N^{2}$ complex multiplications and $N(N-1)$ complex additions. In terms of real operations,
$$X[k]=\sum_{n=0}^{N-1}\Big[\big(\mathrm{Re}\,x[n]\mathrm{Re}\,W_N^{kn}-\mathrm{Im}\,x[n]\mathrm{Im}\,W_N^{kn}\big)+j\big(\mathrm{Re}\,x[n]\mathrm{Im}\,W_N^{kn}+\mathrm{Im}\,x[n]\mathrm{Re}\,W_N^{kn}\big)\Big], \tag{9.4}$$
so each complex multiplication needs four real multiplications and two real additions, and each complex addition two real additions. Hence direct computation requires $4N^{2}$ real multiplications and $N(4N-2)$ real additions.
=== 
先建立参照点：直接计算 (9.1)。由于 $x[n]$ 可为复数，每个 $X[k]$ 需要 $N$ 次复数乘法与 $N-1$ 次复数加法；算完全部 $N$ 个值共需 $N^{2}$ 次复数乘法与 $N(N-1)$ 次复数加法。若按实数运算计，
$$X[k]=\sum_{n=0}^{N-1}\Big[\big(\mathrm{Re}\,x[n]\mathrm{Re}\,W_N^{kn}-\mathrm{Im}\,x[n]\mathrm{Im}\,W_N^{kn}\big)+j\big(\mathrm{Re}\,x[n]\mathrm{Im}\,W_N^{kn}+\mathrm{Im}\,x[n]\mathrm{Re}\,W_N^{kn}\big)\Big], \tag{9.4}$$
故每次复数乘法需四次实数乘法与两次实数加法，每次复数加法需两次实数加法。于是直接计算需 $4N^{2}$ 次实数乘法与 $N(4N-2)$ 次实数加法。
:::

::: {.bi}
Since the amount of computation, and hence the computation time, is approximately proportional to $N^{2}$, the direct method becomes very expensive for large $N$. One can shave a factor of two by grouping the terms $n$ and $N-n$ using (9.3a):
$$\mathrm{Re}\,x[n]\mathrm{Re}\,W_N^{kn}+\mathrm{Re}\,x[N-n]\mathrm{Re}\,W_N^{k(N-n)}=\big(\mathrm{Re}\,x[n]+\mathrm{Re}\,x[N-n]\big)\mathrm{Re}\,W_N^{kn},$$
and similarly for the other terms. But any such reduction still leaves computation proportional to $N^{2}$; the periodicity (9.3b), exploited recursively, is what gives a genuinely different order of magnitude.
=== 
由于计算量（从而计算时间）近似正比于 $N^{2}$，$N$ 大时直接法极其昂贵。用 (9.3a) 把 $n$ 与 $N-n$ 的项合并可以省下一半乘法：
$$\mathrm{Re}\,x[n]\mathrm{Re}\,W_N^{kn}+\mathrm{Re}\,x[N-n]\mathrm{Re}\,W_N^{k(N-n)}=\big(\mathrm{Re}\,x[n]+\mathrm{Re}\,x[N-n]\big)\mathrm{Re}\,W_N^{kn},$$
其余各项同理。但这类缩减仍使计算量正比于 $N^{2}$；真正带来数量级差别的是把周期性 (9.3b) 递归地用起来。
:::


## 9.2 按时间抽取的 FFT / Decimation-in-time FFT

::: {.bi}
Dramatic efficiency results from decomposing the computation into successively smaller DFT computations while exploiting both the symmetry and the periodicity of $W_N^{kn}=e^{-j(2\pi/N)kn}$. Algorithms in which the decomposition is based on decomposing $x[n]$ into successively smaller subsequences are called decimation-in-time algorithms.
=== 
把计算分解为逐次更小的 DFT、同时利用 $W_N^{kn}=e^{-j(2\pi/N)kn}$ 的对称性与周期性，会带来惊人的效率提升。分解基于把 $x[n]$ 拆成逐次更小的子序列的算法，称为按时间抽取（decimation-in-time）算法。
:::

::: {.bi}
Consider the special case $N=2^{\nu}$. Since $N$ is divisible by two, compute $X[k]$ by separating $x[n]$ into the even-numbered points $g[n]=x[2n]$ and the odd-numbered points $h[n]=x[2n+1]$, each of length $N/2$; the original sequence is recovered by re-interleaving.
=== 
考虑 $N=2^{\nu}$ 的特殊情形。由于 $N$ 可被 $2$ 整除，可以把 $x[n]$ 分成偶数点 $g[n]=x[2n]$ 与奇数点 $h[n]=x[2n+1]$（各长 $N/2$）来计算 $X[k]$；原序列可由两者交错重排恢复。
:::

::: {.bi}
In the frequency domain, compressing the time sequences by 2 corresponds to expanding the frequency scale by the substitution $\omega\to\omega/2$ followed by aliasing:
$$G(e^{j\omega})=\frac{1}{2}\Big[X(e^{j\omega/2})+X(e^{j(\omega-2\pi)/2})\Big], \tag{9.14a}$$
$$H(e^{j\omega})=\frac{1}{2}\Big[X(e^{j\omega/2})e^{j\omega/2}+X(e^{j(\omega-2\pi)/2})e^{j(\omega-2\pi)/2}\Big]. \tag{9.14b}$$
Expanding by 2 (inserting zeros) compresses the spectrum: $G_e(e^{j\omega})=G(e^{j2\omega})$, $H_e(e^{j\omega})=H(e^{j2\omega})$, and the two combine as
$$X(e^{j\omega})=G(e^{j2\omega})+e^{-j\omega}H(e^{j2\omega}). \tag{9.15}$$
=== 
在频域中，把时间序列压缩 $2$ 倍相当于用替换 $\omega\to\omega/2$ 扩张频率尺度、再发生混叠：
$$G(e^{j\omega})=\frac{1}{2}\Big[X(e^{j\omega/2})+X(e^{j(\omega-2\pi)/2})\Big], \tag{9.14a}$$
$$H(e^{j\omega})=\frac{1}{2}\Big[X(e^{j\omega/2})e^{j\omega/2}+X(e^{j(\omega-2\pi)/2})e^{j(\omega-2\pi)/2}\Big]. \tag{9.14b}$$
扩展 $2$ 倍（插零）则压缩频谱：$G_e(e^{j\omega})=G(e^{j2\omega})$、$H_e(e^{j\omega})=H(e^{j2\omega})$，两者按
$$X(e^{j\omega})=G(e^{j2\omega})+e^{-j\omega}H(e^{j2\omega}) \tag{9.15}$$
合成 $X(e^{j\omega})$。
:::

::: {.bi}
Evaluating (9.15) at the DFT frequencies $\omega_k=2\pi k/N$, $k=0,\dots,N-1$, gives
$$X[k]=X(e^{j2\pi k/N})=G(e^{j(2\pi k/N)2})+e^{-j2\pi k/N}H(e^{j(2\pi k/N)2}), \tag{9.16}$$
and since
$$G(e^{j(2\pi k/N)2})=\sum_{n=0}^{N/2-1}x[2n]\,W_{N/2}^{kn},\qquad H(e^{j(2\pi k/N)2})=\sum_{n=0}^{N/2-1}x[2n+1]\,W_{N/2}^{kn}, \tag{9.17}$$
we obtain the decimation-in-time recursion
$$X[k]=\underbrace{\sum_{n=0}^{N/2-1}x[2n]W_{N/2}^{kn}}_{G[k]}+W_N^{k}\underbrace{\sum_{n=0}^{N/2-1}x[2n+1]W_{N/2}^{kn}}_{H[k]},\qquad k=0,\dots,N-1. \tag{9.18}$$
=== 
在 DFT 频率 $\omega_k=2\pi k/N$（$k=0,\dots,N-1$）处对 (9.15) 求值，得
$$X[k]=X(e^{j2\pi k/N})=G(e^{j(2\pi k/N)2})+e^{-j2\pi k/N}H(e^{j(2\pi k/N)2}), \tag{9.16}$$
而由于
$$G(e^{j(2\pi k/N)2})=\sum_{n=0}^{N/2-1}x[2n]\,W_{N/2}^{kn},\qquad H(e^{j(2\pi k/N)2})=\sum_{n=0}^{N/2-1}x[2n+1]\,W_{N/2}^{kn}, \tag{9.17}$$
便得到按时间抽取的递推式
$$X[k]=\underbrace{\sum_{n=0}^{N/2-1}x[2n]W_{N/2}^{kn}}_{G[k]}+W_N^{k}\underbrace{\sum_{n=0}^{N/2-1}x[2n+1]W_{N/2}^{kn}}_{H[k]},\qquad k=0,\dots,N-1. \tag{9.18}$$
:::

::: {.bi}
Equation (9.18) shows that the $N$-point DFT can be computed from the $(N/2)$-point DFTs $G[k]$ and $H[k]$, evaluated over $k=0,\dots,N-1$ rather than the usual $k=0,\dots,N/2-1$. This is easy because the $(N/2)$-point transforms are periodic with period $N/2$, so $G[k+N/2]=G[k]$ and $H[k+N/2]=H[k]$; and $W_N^{k+N/2}=-W_N^{k}$. Hence for $k=0,\dots,N/2-1$,
$$X[k]=G[k]+W_N^{k}H[k],\qquad X[k+N/2]=G[k]-W_N^{k}H[k].$$
This pair is the **butterfly**: two $(N/2)$-point values in, two $N$-point values out, at the cost of one complex multiplication and two complex additions.
=== 
(9.18) 表明 $N$ 点 DFT 可由 $(N/2)$ 点 DFT $G[k]$ 与 $H[k]$ 算出，而 $k$ 需取 $0,\dots,N-1$ 而不是通常的 $0,\dots,N/2-1$。这很容易，因为 $(N/2)$ 点变换以 $N/2$ 为周期，故 $G[k+N/2]=G[k]$、$H[k+N/2]=H[k]$；且 $W_N^{k+N/2}=-W_N^{k}$。于是对 $k=0,\dots,N/2-1$，
$$X[k]=G[k]+W_N^{k}H[k],\qquad X[k+N/2]=G[k]-W_N^{k}H[k].$$
这一对就是**蝶形**运算：输入两个 $(N/2)$ 点值，输出两个 $N$ 点值，代价是一次复数乘法与两次复数加法。
:::

::: {.bi}
Repeating the decomposition, the original computation of $N/2+2(N/4)^{2}$ operations becomes, after $\nu=\log_{2}N$ stages, of order
$$N\nu=N\log_{2}N .$$
Counting branches with transmittances $W_N^{r}$, each stage has $N$ complex multiplications and $N$ complex additions, and there are $\log_{2}N$ stages. For $N=2^{10}=1024$, $N^{2}=1{,}048{,}576$ while $N\log_{2}N=10{,}240$ — a reduction of more than two orders of magnitude.
=== 
反复分解，原本 $N/2+2(N/4)^{2}$ 的运算量在经过 $\nu=\log_{2}N$ 级之后变成
$$N\nu=N\log_{2}N .$$
数一数传递系数为 $W_N^{r}$ 的支路，每一级有 $N$ 次复数乘法与 $N$ 次复数加法，共 $\log_{2}N$ 级。对 $N=2^{10}=1024$，$N^{2}=1{,}048{,}576$ 而 $N\log_{2}N=10{,}240$——降低两个数量级以上。
:::

::: {.bi}
Further savings come from exploiting the symmetry and periodicity of $W_N^{r}$ inside each butterfly: $W_N^{r}$ and $W_N^{r+N/2}$ differ only in sign, and $W_N^{0}=1$, $W_N^{N/4}=-j$ need no multiplication at all. These are implementation details; the asymptotic gain $N^{2}\to N\log_{2}N$ is already secured by the recursion (9.18).
=== 
进一步节省来自在每个蝶形内部利用 $W_N^{r}$ 的对称性与周期性：$W_N^{r}$ 与 $W_N^{r+N/2}$ 只差符号，而 $W_N^{0}=1$、$W_N^{N/4}=-j$ 完全不需要乘法。这些是实现细节；渐近收益 $N^{2}\to N\log_{2}N$ 已由递推 (9.18) 保证。
:::

::: {.bi}
The algorithm as stated assumes $N$ is a power of two. For general $N$ one uses mixed-radix decompositions (factors of $N$), or zero-pads to the next power of two; the latter is what essentially every practical library does, because the padding cost is negligible compared with the $\log N$ factor saved.
=== 
上述算法假设 $N$ 是 $2$ 的幂。对一般的 $N$，可用混合基分解（按 $N$ 的因子分解），或补零到下一个 $2$ 的幂；实际库几乎都采用后者，因为补零的代价与省下的 $\log N$ 因子相比可以忽略。
:::


## 图形学联系 / Why it matters for graphics


::: {.callout .tip head="1. FFT 卷积：大核模糊与泊松求解的默认工具 / FFT convolution"}
::: {.bi}
Circular convolution is a *multiplication* in the DFT domain, so convolving an image with a kernel of support $k$ costs $O(k^{2}N^{2})$ directly but $O(N^{2}\log N)$ via three FFTs, independent of $k$. The padding rule ($N\ge L+P-1$ per axis) is the price: without it the wrap-around corrupts the borders, which is why every FFT-based blur implementation pads and then crops. The same machinery solves $\Delta u=\rho$: the Laplacian is diagonal in the DFT basis with eigenvalues $-4\sin^{2}(\pi k/N)$ per axis, so the solve is a pointwise division followed by an inverse transform.
=== 
循环卷积在 DFT 域中是一次**乘法**，所以用支撑为 $k$ 的核卷积一张图像，直接算是 $O(k^{2}N^{2})$，而用三次 FFT 是 $O(N^{2}\log N)$，与 $k$ 无关。代价是补零规则（每轴 $N\ge L+P-1$）：不补零则绕回会污染边界，这就是所有基于 FFT 的模糊实现都要先补零再裁剪的原因。同一套机器可以解 $\Delta u=\rho$：Laplace 算子在 DFT 基下对角化，每轴特征值为 $-4\sin^{2}(\pi k/N)$，于是求解变成逐点相除再逆变换。
:::

:::



::: {.callout .warning head="2. 为什么纹理频谱会出现&quot;十字&quot;和网格 / Why FFT spectra of images look like crosses"}
::: {.bi}
An image is a finite array, which the DFT treats as one period of a periodic extension. Sharp edges at the image border therefore act as a discontinuity of the periodic signal, and a discontinuity has coefficients decaying only like $1/|k|$ (compare Corollary 2.4 of [1501 傅里叶级数](1501-傅里叶级数.html): $O(1/k^{2})$ requires $C^{2}$). That is why the magnitude spectrum of a natural image shows a bright cross along the axes: the horizontal and vertical edges of the frame, plus the axis-aligned structure of most man-made scenes. Windowing (or mirror-padding) before the FFT is the standard fix.
=== 
图像是有限数组，DFT 把它当作周期延拓的一个周期。因此图像边界处的锐利边缘成为周期信号的不连续点，而不连续点的系数只按 $1/|k|$ 衰减（对比 [1501 傅里叶级数](1501-傅里叶级数.html) 推论 2.4：$O(1/k^{2})$ 需要 $C^{2}$）。这就是自然图像幅度谱沿坐标轴出现亮十字的原因：画框的水平与垂直边缘，加上多数人造场景的轴对齐结构。FFT 之前加窗（或镜像填充）是标准补救。
:::

:::



::: {.callout .tip head="3. mipmap 的频域解释与 DFT 的关系 / Mipmaps in the DFT picture"}
::: {.bi}
A mip level is the result of lowpass filtering followed by decimation by 2 — exactly the "filter then compress" of decimation in [1503 采样定理与重建](1503-采样定理与重建.html). In DFT terms, decimation by 2 keeps every second sample, which in the frequency domain folds the top half of the spectrum onto the bottom half ($M=2$ copies in the downsampling formula). If the prefilter was adequate, the folded half is empty and nothing is lost; if it was a box filter, the folded half still has energy and you see the aliasing as shimmer.
=== 
mip 层就是"低通滤波后按 2 抽取"的结果——正是 [1503 采样定理与重建](1503-采样定理与重建.html) 中抽取的"先滤波再压缩"。用 DFT 的话说，按 2 抽取保留每隔一个的样本，在频域就是把频谱的上半折到下半（下采样公式中 $M=2$ 个副本）。若预滤波充分，被折过来的那半是空的，什么也不丢；若用的是 box 滤波，那半仍有能量，混叠就以闪烁的形式显现。
:::

:::



::: {.callout .tip head="4. 为什么用 DCT 而不是 DFT 做压缩 / Why compression uses the DCT"}
::: {.bi}
The DFT of a real sequence is conjugate-symmetric, so half of its $N$ coefficients are redundant; and its implicit periodicity makes block boundaries discontinuous. The discrete cosine transform (DCT, §8.8 of the source) is obtained by symmetrically extending the block, which removes the boundary discontinuity and concentrates energy in few coefficients — the reason JPEG uses an $8\times8$ DCT rather than an $8\times8$ DFT. The transform itself is still computed with an FFT of twice the length.
=== 
实序列的 DFT 是共轭对称的，故 $N$ 个系数中有一半是冗余的；而它隐含的周期性又使分块边界不连续。离散余弦变换（DCT，原书 §8.8）通过对块作对称延拓得到，消除了边界不连续并把能量集中到少数系数上——这就是 JPEG 用 $8\times8$ DCT 而不是 $8\times8$ DFT 的原因。变换本身仍用两倍长度的 FFT 来计算。
:::

:::



::: {.callout .tip head="5. 卷积定理的两个方向：模糊与锐化 / Convolution theorem in both directions"}
::: {.bi}
$\text{DFT}(x*h)=\text{DFT}(x)\cdot\text{DFT}(h)$ reads both ways: multiplying by a smooth transfer function blurs (low-pass), and dividing by it sharpens (high-pass, i.e. unsharp masking). Because the division amplifies exactly where $\text{DFT}(h)$ is small — at high frequencies — deconvolution is unstable, and any noise there is blown up. This is the discrete face of the same fact as the uncertainty remark in [1502 傅里叶变换](1502-傅里叶变换.html): the sharper the desired kernel in space, the flatter its spectrum, and the worse the division.
=== 
$\text{DFT}(x*h)=\text{DFT}(x)\cdot\text{DFT}(h)$ 可以双向读：乘一个平滑的传递函数就是模糊（低通），除以它就是锐化（高通，即 unsharp masking）。由于除法恰好在 $\text{DFT}(h)$ 很小的地方——高频——放大，反卷积是不稳定的，那里的任何噪声都会被炸开。这是 [1502 傅里叶变换](1502-傅里叶变换.html) 中不确定性原理那句话的离散面孔：想要的核在空间上越尖锐，其频谱越平坦，除法就越糟。
:::

:::


## 自测 / Self-check


::: {.callout .question head="自测 1：手算 4 点 DFT / A 4-point DFT by hand"}
设 $x[n]=\delta[n]$（$N=4$）。求 $X[k]$，并说明与"冲激的频谱平坦"一致。

::: {.callout .success head="答案"}
$X[k]=\sum_{n=0}^{3}x[n]W_4^{kn}=x[0]W_4^{0}=1$，对 $k=0,1,2,3$ 都是 $1$。即 $X[k]\equiv1$，与例（周期冲激串的 DFS）一致：时域最集中 ⇒ 频域最平坦。
:::

:::



::: {.callout .question head="自测 2：循环 vs 线性 / Circular vs linear"}
设 $x[n]=\{1,1,0,0\}$、$h[n]=\{1,1,0,0\}$（$N=4$）。分别求 4 点循环卷积与线性卷积，并说明为什么不同。

::: {.callout .success head="答案"}
线性卷积为 $\{1,2,1,0,0,0\}$（长度 $3$）。4 点循环卷积把线性结果的后两项绕回：$\{1,2,1,0\}+\{0,0,0,1\}=\{2,2,1,1\}$（第 $4$ 个样本 $1$ 绕回到第 $1$ 个位置）。要得到线性卷积须补零到 $N\ge3+3-1=5$，例如 $N=8$，此时绕回部分落空。
:::

:::



::: {.callout .question head="自测 3：蝶形 / The butterfly"}
用 (9.18) 写出 $N=4$ 的 DIT-FFT 分解，并数出复数乘法次数。

::: {.callout .success head="答案"}
$G[k]$ 是 $x[0],x[2]$ 的 2 点 DFT，$H[k]$ 是 $x[1],x[3]$ 的 2 点 DFT。$X[k]=G[k]+W_4^{k}H[k]$（$k=0,1$），$X[k+2]=G[k]-W_4^{k}H[k]$。
乘法：每个蝶形一次（$W_4^{0}=1$ 可省），共 $2$ 次；而直接法需 $N^{2}=16$ 次复数乘法。$N\log_2 N=4\times2=8$ 是含常数项的估计，实际因 $W^{0}=1$ 更少。
:::

:::



::: {.callout .question head="自测 4：DFT 是 DTFT 的采样 / DFT as samples of the DTFT"}
证明 $X[k]=X(e^{j\omega})\big|_{\omega=2\pi k/N}$，并据此解释"频率分辨率"。

::: {.callout .success head="答案"}
$X(e^{j\omega})=\sum_{n=0}^{N-1}x[n]e^{-j\omega n}$（有限长序列的 DTFT），代入 $\omega=2\pi k/N$ 得 $\sum_n x[n]e^{-j2\pi kn/N}=\sum_n x[n]W_N^{kn}=X[k]$。
故 $N$ 点 DFT 是在 $[0,2\pi)$ 上以 $2\pi/N$ 为间隔对 DTFT 采样：$N$ 越大，频率采样越密，能分辨的两个频率越接近（分辨率 $\approx2\pi/N$）。这也是补零能"让谱看起来更细"但并不增加真实信息的原因——补零只是加密采样，DTFT 本身没变。
:::

:::



::: {.callout .question head="自测 5：DFT 的对称性 / Symmetry"}
设 $x[n]$ 为实序列。证明 $X[N-k]=\overline{X[k]}$，并说明它带来的存储节省。

::: {.callout .success head="答案"}
$X[N-k]=\sum_n x[n]W_N^{(N-k)n}=\sum_n x[n]e^{-j2\pi n}e^{+j2\pi kn/N}=\sum_n x[n]\overline{W_N^{kn}}=\overline{X[k]}$（用 $x$ 实值）。
故只需存 $k=0,\dots,N/2$ 共 $N/2+1$ 个复数即可恢复全部 $N$ 个，节省近一半存储与计算；这也是实输入 FFT（rfft）只返回一半系数的原因。
:::

:::



::: {.callout .question head="自测 6：为什么 FFT 不改结果 / Why FFT changes nothing"}
FFT 与直接 DFT 给出完全相同的 $X[k]$。既然如此，"FFT 更快"是否意味着两者在数值上等价？

::: {.callout .success head="答案"}
数学上完全等价（(9.18) 是恒等变形），但数值上不同：FFT 的运算次数从 $O(N^{2})$ 降到 $O(N\log N)$，舍入误差累积的路径也完全不同——通常 FFT 的误差更小（更少的运算 ⇒ 更少的舍入），但在极点附近（如 $W_N^{k}$ 接近 $\pm1$）仍有特定误差结构。工程上还应记住：FFT 的输入顺序（位反转）与输出顺序是实现的产物，不影响数学结果。
:::

:::


## 关联 / See also

- [1503 采样定理与重建](1503-采样定理与重建.html) —— DFT 的频率点就是 DTFT 的采样点；下采样公式里的 $M$ 个频谱副本，在有限长情形变成循环卷积的绕回。
- [1502 傅里叶变换](1502-傅里叶变换.html) —— 连续卷积定理 $\widehat{f*g}=\hat f\hat g$ 的离散版本；Poisson 求和解释了"采样 ⇔ 周期化"的对偶。
- [1501 傅里叶级数](1501-傅里叶级数.html) —— DFS 就是有限项的傅里叶级数；Dirichlet 核与 Fejér 核的差异（是否非负）在离散情形同样决定振铃。
- [1703 数值积分与快速变换](1703-数值积分与快速变换.html) —— FFT 的实现细节、实数 FFT、以及基于 FFT 的快速泊松求解。
- [1203 内积空间与谱定理](1203-内积空间与谱定理.html) —— $W_N^{kn}$ 是 $\mathbb{C}^{N}$ 的正交基，DFT 是该基下的坐标变换，Parseval 在此变成 $\sum|X[k]|^{2}=N\sum|x[n]|^{2}$。
- [1804 采样与积分估计](1804-采样与积分估计.html) —— 频域视角下的蓝噪声采样：把误差能量推到高频，正是"DFT 域的整形"。