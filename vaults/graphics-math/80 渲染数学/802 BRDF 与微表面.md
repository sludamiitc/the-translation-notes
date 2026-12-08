---
title: BRDF 与微表面
strand: 渲染数学
source: "本库自写（综合 Cook–Torrance 1982、Heitz 2014、Walter et al. 2007、Disney 2012）"
level: 进阶
tags:
  - 图形学数学
  - 渲染数学
  - BRDF
  - 微表面
prereq:
  - "[[801 辐射度量学]]"
  - "[[203 内积空间与谱定理]]"
next:
  - "[[803 球面几何与球谐]]"
status: 完成
---

# BRDF 与微表面 / BRDF and microfacet theory

> [!abstract] 本篇讲什么 / What this note covers
> **EN**  A BRDF is a density: it converts irradiance into radiance. Two constraints — reciprocity and energy conservation — pin it down, and microfacet theory supplies a family of BRDFs that satisfy them by construction. The masking-shadowing term is where all the subtlety lives.
>
> **ZH**  BRDF 是一个密度：把辐照度变成辐射亮度。两条约束——互易性与能量守恒——把它钉住，微表面理论提供了一族"构造上就满足约束"的 BRDF。全部微妙之处在遮蔽-阴影项。

## 0. 前置 / Prerequisites

- [[801 辐射度量学]]：$L$、$E$、投影立体角
- [[203 内积空间与谱定理]]：正交投影与半正定性
- [[803 球面几何与球谐]]：半球上的积分

## 1. 定义 / Definition

> [!definition] BRDF
> **EN**  The bidirectional reflectance distribution function is
> $$f_r(x,\omega_i,\omega_o)=\frac{dL_o(x,\omega_o)}{dE_i(x,\omega_i)}
> =\frac{dL_o(x,\omega_o)}{L_i(x,\omega_i)\cos\theta_i\,d\sigma(\omega_i)}.$$
> It has units $\mathrm{sr^{-1}}$ and is defined on $H^2\times H^2$ for each surface point $x$.
>
> **ZH**  双向反射分布函数定义为
> $$f_r(x,\omega_i,\omega_o)=\frac{dL_o(x,\omega_o)}{dE_i(x,\omega_i)}
> =\frac{dL_o(x,\omega_o)}{L_i(x,\omega_i)\cos\theta_i\,d\sigma(\omega_i)}.$$
> 单位 $\mathrm{sr^{-1}}$，对每个表面点 $x$ 定义在 $H^2\times H^2$ 上。

> [!warning] 它是密度，不是比值
> **EN**  $f_r$ is a Radon–Nikodym derivative with respect to the projected solid angle measure. Multiplying by $\cos\theta_i\,d\sigma$ and integrating is the only correct way to use it.
>
> **ZH**  $f_r$ 是关于投影立体角测度的 Radon–Nikodym 导数。乘 $\cos\theta_i\,d\sigma$ 再积分，是唯一正确的用法。

## 2. 两条约束 / Two constraints

> [!theorem] 互易性 / Helmholtz reciprocity
> **EN**  For a reciprocal surface,
> $$f_r(\omega_i,\omega_o)=f_r(\omega_o,\omega_i).$$
> **ZH**  对互易表面，
> $$f_r(\omega_i,\omega_o)=f_r(\omega_o,\omega_i).$$

> [!theorem] 能量守恒 / Energy conservation
> **EN**  For a passive surface, for every $\omega_o$,
> $$\int_{H^2} f_r(\omega_i,\omega_o)\,\cos\theta_i\,d\sigma(\omega_i)\le 1.$$
> Equality holds for a perfect reflector.
>
> **ZH**  对无源表面，对每个 $\omega_o$，
> $$\int_{H^2} f_r(\omega_i,\omega_o)\,\cos\theta_i\,d\sigma(\omega_i)\le 1.$$
> 完美反射体取等号。

> [!tip] 图形学联系
> **EN**  The "white furnace test" is exactly this inequality evaluated numerically: put the BRDF in a uniform environment of radiance 1 and check that the shaded value never exceeds 1.
>
> **ZH**  "白炉测试"就是这条不等式做数值验证：把 BRDF 放进辐射亮度恒为 1 的环境，检查着色值不超过 1。

## 3. 微表面模型 / The microfacet model

> **EN**  Assume the surface is a collection of microscopic perfect mirrors with normals distributed by $D(\omega_h)$. Then
> $$f_r(\omega_i,\omega_o)=\frac{F(\omega_i,\omega_h)\,D(\omega_h)\,G(\omega_i,\omega_o)}{4\cos\theta_i\cos\theta_o},
> \qquad \omega_h=\frac{\omega_i+\omega_o}{\|\omega_i+\omega_o\|}.$$
> The factor $4\cos\theta_i\cos\theta_o$ comes from the Jacobian of the half-vector parameterization: $d\sigma(\omega_h)=d\sigma(\omega_i)/(4\cos\theta_{ih})$.

> **ZH**  假设表面是大量微观完美镜面，其法线按 $D(\omega_h)$ 分布。则
> $$f_r(\omega_i,\omega_o)=\frac{F(\omega_i,\omega_h)\,D(\omega_h)\,G(\omega_i,\omega_o)}{4\cos\theta_i\cos\theta_o},
> \qquad \omega_h=\frac{\omega_i+\omega_o}{\|\omega_i+\omega_o\|}.$$
> 因子 $4\cos\theta_i\cos\theta_o$ 来自半程向量参数化的 Jacobian：$d\sigma(\omega_h)=d\sigma(\omega_i)/(4\cos\theta_{ih})$。

## 4. 三个因子 / The three factors

> [!definition] 法线分布 $D$ / Normal distribution
> **EN**  $D(\omega_h)$ is a density on the hemisphere with
> $$\int_{H^2} D(\omega_h)\cos\theta_h\,d\sigma(\omega_h)=1.$$
> For GGX (Trowbridge–Reitz),
> $$D_{\mathrm{GGX}}(\omega_h)=\frac{\alpha^2}{\pi\big((n\cdot\omega_h)^2(\alpha^2-1)+1\big)^2}.$$
>
> **ZH**  $D(\omega_h)$ 是半球上的密度，满足
> $$\int_{H^2} D(\omega_h)\cos\theta_h\,d\sigma(\omega_h)=1.$$
> 对 GGX（Trowbridge–Reitz），
> $$D_{\mathrm{GGX}}(\omega_h)=\frac{\alpha^2}{\pi\big((n\cdot\omega_h)^2(\alpha^2-1)+1\big)^2}.$$

> [!definition] 遮蔽-阴影 $G$ / Masking-shadowing
> **EN**  $G(\omega_i,\omega_o)$ is the fraction of microfacets visible from both directions. In the Smith model it factorizes as $G=G_1(\omega_i)G_1(\omega_o)$ with
> $$G_1(\omega)=\frac{2(n\cdot\omega)}{(n\cdot\omega)+\sqrt{\alpha^2+(1-\alpha^2)(n\cdot\omega)^2}}.$$
>
> **ZH**  $G(\omega_i,\omega_o)$ 是从两个方向都可见的微表面比例。Smith 模型中它分解为 $G=G_1(\omega_i)G_1(\omega_o)$，其中
> $$G_1(\omega)=\frac{2(n\cdot\omega)}{(n\cdot\omega)+\sqrt{\alpha^2+(1-\alpha^2)(n\cdot\omega)^2}}.$$

> [!definition] 菲涅耳 $F$ / Fresnel
> **EN**  Schlick's approximation:
> $$F(\omega_i,\omega_h)=F_0+(1-F_0)\,(1-\omega_i\cdot\omega_h)^5 .$$
>
> **ZH**  Schlick 近似：
> $$F(\omega_i,\omega_h)=F_0+(1-F_0)\,(1-\omega_i\cdot\omega_h)^5 .$$

## 5. 为什么 Smith 而不是 V-cavity / Why Smith, not V-cavity

> **EN**  The V-cavity model treats each microfacet as either fully shadowed or fully visible in pairs, which violates the height-field assumption and produces a darker than expected response at grazing angles. Smith's model is derived from an actual random height field, is reciprocal, and satisfies the "stretch invariance" property: the masking function depends on the projected slope, not on the azimuth.
>
> **ZH**  V-cavity 模型把微表面成对地当作"全遮蔽或全可见"，违反高度场假设，在掠射角给出偏暗的响应。Smith 模型从真实的随机高度场推出，满足互易性，并具有"拉伸不变性"：遮蔽函数只依赖投影斜率，不依赖方位角。

> [!warning] 常见错误
> **EN**  Using $D$ without the correct normalization ($\int D\cos\theta\,d\sigma=1$), or forgetting that $G$ must be the *joint* visibility, not the product of two independent probabilities, breaks energy conservation in subtle, view-dependent ways.
>
> **ZH**  用 $D$ 却不满足归一化（$\int D\cos\theta\,d\sigma=1$），或忘记 $G$ 必须是**联合**可见性、而非两个独立概率之积，会以微妙的视角相关方式破坏能量守恒。

## 6. 与测度论的联系 / Link to measure theory

> **EN**  Each factor above is a density with respect to a specific measure: $D$ with respect to $\cos\theta_h\,d\sigma$, $f_r$ with respect to $\cos\theta_i\,d\sigma$, and the $1/(4\cos\theta_i\cos\theta_o)$ term is the Jacobian of the half-vector change of variables. This is the same machinery as [[403 乘积测度与 Radon–Nikodym]].
>
> **ZH**  上面每个因子都是关于特定测度的密度：$D$ 关于 $\cos\theta_h\,d\sigma$，$f_r$ 关于 $\cos\theta_i\,d\sigma$，而 $1/(4\cos\theta_i\cos\theta_o)$ 是半程向量换元的 Jacobian。这与 [[403 乘积测度与 Radon–Nikodym]] 是同一套机器。

## 自测 / Self-check

> [!question]- 1. 为什么 $f_r$ 的单位是 $\mathrm{sr^{-1}}$？
> > [!success]- 答案
> > 它是 $L_o$（$\mathrm{W\,m^{-2}\,sr^{-1}}$）对 $E_i$（$\mathrm{W\,m^{-2}}$）的导数，故为 $\mathrm{sr^{-1}}$。

> [!question]- 2. 写出 $D_{\mathrm{GGX}}$ 在 $\alpha\to 0$ 时的极限。
> > [!success]- 答案
> > 退化为镜面：$D\to\delta(\omega_h-n)$（分布意义），故 $f_r$ 只在镜面方向非零。

> [!question]- 3. 白炉测试通过是否等价于能量守恒？
> > [!success]- 答案
> > 不完全。白炉只检验均匀环境下的一次反弹；多次反弹与方向性仍可能破坏守恒，需要更细的检验。

## 关联 / See also

- [[801 辐射度量学]] —— $f_r$ 的定义环境
- [[803 球面几何与球谐]] —— 半球积分的坐标
- [[804 采样与积分估计]] —— 按 $D$ 采样（VNDF）
- [[805 光传输与路径积分]] —— $f_r$ 进入路径吞吐量
