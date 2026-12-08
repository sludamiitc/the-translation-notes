---
id: 999
title: 示例笔记：方言与渲染链
topics: [overview]
sources: ["Rudin, PMA (3rd), Ch.11"]
lang: zh-en
status: demo
---

# 渲染链的冒烟测试

本篇专测**新写笔记**用到的功能：自动编号、交叉引用、文献引用、公式编号、中英并排。
迁移来的笔记用的是另一套（`head=` 显式头，不自动编号）。

::: {.definition #def:pushforward title="推前测度"}
设 $(\Omega,\mathcal F,\mathbf{Prob})$ 是概率空间，$X:\Omega\to\mathbb R$ 可测。定义

$$
\mu_X(A):=\mathbf{Prob}\big(X^{-1}(A)\big),\qquad A\in\mathcal B(\mathbb R).
$$
:::

::: {.equation #eq:change-of-var}
$$
\int_{\mathbb R} g(x)\,\mathrm d\mu_X(x)=\int_{\Omega} g\big(X(\omega)\big)\,\mathrm d\mathbf{Prob}(\omega).
$$
:::

由 [@#def:pushforward] 与 [@#eq:change-of-var] 得到：

::: {.theorem #thm:transfer title="测度搬运的换元公式"}
设 $g$ 非负可测或 $\mu_X$ 可积，则 [@#eq:change-of-var] 两端相等。参见 [@Rudin, PMA]。
:::

::: {.proof}
先对指示函数验证，再用单调类推到一般 $g$。
:::

## 中英并排

::: {.bi}
Let $(\Omega,\mathcal F,\mathbf{Prob})$ be a probability space and $X:\Omega\to\mathbb R$ measurable. The law of $X$ is the pushforward measure $\mu_X=\mathbf{Prob}\circ X^{-1}$.
===
设 $(\Omega,\mathcal F,\mathbf{Prob})$ 是概率空间，$X:\Omega\to\mathbb R$ 可测。$X$ 的**分布**就是推前测度 $\mu_X=\mathbf{Prob}\circ X^{-1}$。
:::

::: {.bi}
Many different worlds can give the same law: the law forgets $\omega$ entirely.
===
许多不同的"世界"可以给出同一个分布：分布把 $\omega$ 整个丢掉了。
:::

## 表格

| 记号 | 含义 | 定义域 |
|---|---|---|
| $\mathbf{Prob}$ | 世界层的概率 | $\mathcal F$ |
| $\mu_X$ | 观测层的分布 | $\mathcal B(\mathbb R)$ |
