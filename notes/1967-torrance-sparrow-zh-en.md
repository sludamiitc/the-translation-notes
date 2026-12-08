# 《粗糙表面非镜面反射理论》中英对照

**Theory for Off-Specular Reflection from Roughened Surfaces**
K. E. Torrance（美国国家标准局，华盛顿）与 E. M. Sparrow（明尼苏达大学，明尼阿波利斯）
*Journal of the Optical Society of America（美国光学学会会刊）*, Vol. 57, No. 9, pp. 1105–1114, September 1967. 收稿日期：1966 年 12 月 27 日。

> 题目脚注：
> \* 本文工作完成于明尼苏达大学（明尼阿波利斯）传热实验室。
> † 现为美国国家标准局（华盛顿）研究助理（from Factory Mutual Engineering Corp., Norwood, Mass.）。

> 说明：本文是 Cook–Torrance 微表面模型（1981/1982）的理论源头。译文按原始段落逐段排列，公式保留原编号；英文保留原文，中文为逐段翻译。原文扫描件的 OCR 有少量符号错误，已按页面图像校正。译文中的术语：facet = 小面／微平面；masking = 遮蔽；shadowing = 阴影；geometrical attenuation factor = 几何衰减因子；bidirectional reflectance = 双向反射率。
>
> 公式排版：全部显示公式用 LaTeX（`$$…$$`，MathJax/KaTeX），保留原文编号；行内符号用 `$…$`。建议用 Typora、Obsidian、VS Code（Markdown Preview Enhanced / KaTeX）等支持数学公式的阅读器打开。

---

## 摘要 / Abstract

> **EN**  The directional distribution of radiant flux reflected from roughened surfaces is analyzed on the basis of geometrical optics. The analytical model assumes that the surface consists of small, randomly disposed, mirror-like facets. Specular reflection from these facets plus a diffuse component due to multiple reflections and/or internal scattering are postulated as the basic mechanisms of the reflection process. The effects of shadowing and masking of facets by adjacent facets are included in the analysis. The angular distributions of reflected flux predicted by the analysis are in very good agreement with experiment for both metallic and nonmetallic surfaces. Moreover, the analysis successfully predicts the off-specular maxima in the reflection distribution which are observed experimentally and which emerge as the incidence angle increases. The model thus affords a rational explanation for the off-specular peak phenomenon in terms of mutual masking and shadowing of mirror-like, specularly reflecting surface facets.

> **ZH**  本文基于几何光学，分析粗糙表面反射辐射通量的方向分布。所建立的解析模型假设：表面由大量随机取向的、镜面般的小面（microfacet）构成。基本反射机制被设定为两类：这些小面的镜面反射，以及由小面间多次反射和／或内部散射产生的漫反射分量。分析中计入了相邻小面对彼此的阴影（shadowing）与遮蔽（masking）效应。该分析所预言的反射通量角分布，对金属与非金属表面都与实验吻合得很好。不仅如此，该分析还成功预言了实验中观察到、并随入射角增大而出现的**非镜面峰值（off-specular maxima）**。因此，该模型用镜面小面之间的相互遮蔽与阴影，为“非镜面峰值”现象提供了一种合理的解释。

**索引词**：反射；辐射度学；几何光学。

---

## 引言 / INTRODUCTION

> **EN**  In the calculation of radiant interchange, rough surfaces are usually assumed to be diffuse reflectors. Recent experiments¹˒² have shown, however, that the diffuse distribution is approached with increasing surface roughness only when the incident flux arrives in a near-normal direction. At moderate and large angles of incidence, diffuse reflection is not approached as the surface roughness increases. Instead, a maximum in the distribution of the reflected radiance occurs at an angle (relative to the normal) larger than the specular angle.

> **ZH**  在辐射换热计算中，粗糙表面通常被假定为漫反射体。然而，近期的实验¹˒²表明：只有当入射通量接近法线方向时，随着表面粗糙度增大，反射分布才会趋近于漫反射分布。在中等和较大的入射角下，即使表面粗糙度增加，也不会趋近漫反射；相反，反射辐射亮度分布的最大值会出现在**比镜面反射角更大的角度**上（相对于法线测量）。

> **EN**  Evidence of the off-specular peak phenomenon has frequently appeared in published reflectance data. A survey of pertinent contributions to the subject is presented elsewhere,³ to which additional references may be appended.²⁻⁴ Off-specular peaks have been observed for both metallic and nonmetallic surfaces;¹ an approximate criterion for their appearance is that the root-mean-square surface roughness $\sigma_m$ is comparable to or greater than the wavelength of the incident radiant energy ($\sigma_m/\lambda$ ≳ 1.0).

> **ZH**  非镜面峰值现象的证据在已发表的反射率数据中屡见不鲜。关于该课题的相关工作综述见文献³，另可补充文献²⁻⁴。金属与非金属表面都观察到了非镜面峰值；¹ 其出现的一条近似判据是：表面均方根粗糙度 $\sigma_m$ 与入射辐射的波长相当或更大（$\sigma_m/\lambda$ ≳ 1.0）。

> **EN**  The present paper is aimed at providing a model of reflection by a rough surface which successfully predicts the experimental findings. Reflection of electromagnetic waves by a roughened reflecting surface can be studied analytically by using either physical or geometrical optics. The physical-optics (or wave-theory) approach has been applied to the scattering of radar waves from rough surfaces, and an excellent summary of the literature is available.⁵ This approach is, in principle, capable of predicting the angular distribution of reflected flux and the dependence on angle of incidence and wavelength. Typically, however, it has been assumed that the reflecting surface is a perfect electrical conductor, and that the incident flux arrives from a near-normal direction so that multiple reflections and shadowing by surface asperities do not occur. Solutions which avoid the latter assumption have not been obtained, owing to the added complexity. As a result, none of the existing analytical models based on physical optics predict the observed off-specular peaks. Consequently, we concentrated on a model employing the mathematically simpler geometrical optics.

> **ZH**  本文旨在给出一个能够成功预言上述实验结果的粗糙表面反射模型。粗糙反射面对电磁波的反射，可以用物理光学或几何光学进行解析研究。物理光学（波动理论）方法曾被用于研究粗糙表面对雷达波的散射，并且已有很好的文献综述。⁵ 这种方法原则上能够预言反射通量的角分布，以及它随入射角和波长的变化。但通常的做法是假设反射面为理想电导体，并假设入射通量来自接近法线的方向，从而不会发生多次反射和表面凸起造成的阴影。由于复杂性增加，回避后一假设的解至今没有获得。结果是，现有基于物理光学的解析模型都无法预言实验观察到的非镜面峰值。因此，我们集中研究采用数学上更简单的几何光学的模型。

> **EN**  Geometrical optics makes use of the ray-like nature of light. It is generally able to explain the gross behavior of light when the wavelength is small compared with the pertinent physical dimensions of the system. Therefore, in the case of reflection by a rough surface, the ray theory is, strictly speaking, valid only when the surface roughness is large compared to the wavelength of the radiation ($\sigma_m/\lambda$ ≫ 1).

> **ZH**  几何光学利用了光的“射线”本性。当波长相对于系统的相关物理尺度很小时，几何光学通常能解释光的宏观行为。因此，对于粗糙表面的反射，严格来说，射线理论只在表面粗糙度远大于辐射波长时才成立（$\sigma_m/\lambda$ ≫ 1）。

> **EN**  Two models based on geometrical optics have already been proposed to explain the off-specular peaks. These models were formulated in efforts to explain the off-specular peaks in the experimental data of the respective authors. The data were obtained in the plane of incidence⁶ using visible light and roughened nonmetallic surfaces. Correspondingly, the models were essentially developed for, and applied in, the plane of incidence.

> **ZH**  此前已有两个基于几何光学的模型被提出来解释非镜面峰值。这两个模型都是为解释各自作者实验数据中的非镜面峰值而建立的。这些数据是在入射面⁶内、用可见光和粗糙非金属表面测得的。相应地，这些模型基本是就入射面内的情况建立并应用的。

> **EN**  The first of such models, due to Pokrowski,⁷ consists of specular reflection (obeying the Fresnel equation) from small mirror-like facets on the surface, plus a more or less diffuse scattering that originates both on the surface and internally. Pokrowski attributed the off-specular peaks to reflection from the facets. The resulting analytical representation has four arbitrary constants; these can be adjusted to provide a satisfactory fit for some of Pokrowski's reflection data for flux arriving at an angle of incidence $\psi = 80^\circ$. In all cases, however, the predicted distributions become infinite at $\theta = 90^\circ$. Such infinite values of reflectance are in sharp disagreement with experiment. [The zenith angles of incidence and reflection are measured from the surface normal and are respectively denoted by $\psi$ and $\theta$ (see Fig. 1).]

> **ZH**  第一个这类模型由 Pokrowski⁷ 提出：它由表面小镜面小面的镜面反射（服从 Fresnel 方程），加上起源于表面与内部的、或多或少漫射的散射组成。Pokrowski 把非镜面峰值归因于小面的反射。由此得到的解析式含四个任意常数，可调节这些常数来较好地拟合 Pokrowski 的部分反射数据——对应入射角 $\psi = 80^\circ$ 的入射通量。然而，在所有情况下，预言的分布都在 $\theta = 90^\circ$ 时趋于无穷。这种反射率取无穷值的结果与实验严重不符。[入射与反射的天顶角都从表面法线量起，分别记作 $\psi$ 与 $\theta$（见图 1）。]

> **EN**  Later, Schulz⁸ modified the Pokrowski model⁷ by giving a statistical distribution of slopes to the mirror-like facets on the surface. In effect, this provides additional arbitrary constants. Schulz, however, did not fit the analytical model to his own data. It can be shown that the Schulz modification yields weak off-specular peaks, but the absolute maximum is still infinite and is at $\theta = 90^\circ$.

> **ZH**  后来，Schulz⁸ 对 Pokrowski 模型⁷ 做了修改：为表面的镜面小面赋予斜率统计分布。这实际上引入了更多任意常数。不过 Schulz 并未把该解析模型拟合到他自己的数据上。可以证明，Schulz 的修改只能给出很弱的非镜面峰值，且绝对最大值仍为无穷大，并仍出现在 $\theta = 90^\circ$。

> **EN**  The more recent model of Middleton and Mungall⁹ contains the mirror-like-facet and diffuse-scattering mechanisms of Pokrowski–Schulz, but also includes a multiplicative factor to account for the shadowing and masking of the elementary mirror-like facets by adjacent facets. The multiplicative factor causes the model to predict a finite value for the reflectance at $\theta = 90^\circ$, which is in better accord with experiment. The resulting equation has three arbitrary constants and, on the basis of numerical evaluations by Middleton and Mungall, appears to describe certain trends characteristic of their experimental data. For incidence at $\psi = 75^\circ$, the distributions calculated by Middleton and Mungall exhibit off-specular peaks at zenith angles 75° < $\theta$ < 90°. However, at smaller angles of incidence, their calculated distributions display a maximum either at the specular angle or at $\theta = 90^\circ$. The off-specular peaks were attributed by these authors to the shape of the Fresnel reflection curve, their specific interest being in a nonmetal. If this view is accepted, then the model would not predict off-specular peaks for metals.¹⁰

> **ZH**  较近的 Middleton 与 Mungall⁹ 模型包含了 Pokrowski–Schulz 的镜面小面与漫射散射两种机制，但又引入了一个乘性因子，用来计入相邻小面对基本镜面小面的阴影与遮蔽。这个乘性因子使模型在 $\theta = 90^\circ$ 处预言有限的反射率，与实验更相符。所得方程含三个任意常数，根据 Middleton 与 Mungall 的数值计算，似乎能描述他们实验数据的某些趋势。对于 $\psi = 75^\circ$ 的入射，Middleton 与 Mungall 算出的分布在 75° < $\theta$ < 90° 的天顶角范围内出现非镜面峰值。然而，在较小入射角下，他们算出的分布要么在镜面角处出现最大值，要么在 $\theta = 90^\circ$ 处出现最大值。这些作者把非镜面峰值归因于 Fresnel 反射曲线的形状，他们特别关心的是非金属。若接受这一观点，则该模型不会预言金属出现非镜面峰值。¹⁰

> **EN**  For the aforementioned cases, where the distributions displayed a maximum at $\theta = 90^\circ$ for smaller incidence angles, we could not reproduce the off-specular maximum for incidence at $\psi = 75^\circ$ by numerical evaluation of the Middleton and Mungall model. Rather, the calculated reflectance distributions for $\psi = 75^\circ$ also displayed a maximum at $\theta = 90^\circ$. This was brought to the attention of Mungall, who, in a personal communication,¹¹ expressed the view that the calculations reported in the published paper⁹ seem to be in error for the $\psi = 75^\circ$ cases just discussed.¹² Consequently, we conclude that the Middleton and Mungall model does not predict off-specular peaks of the type observed experimentally.

> **ZH**  对于上述“在较小入射角下分布最大值出现在 $\theta = 90^\circ$”的情形，我们用 Middleton 与 Mungall 模型做数值计算时，无法重现 $\psi = 75^\circ$ 入射时的非镜面极大值；相反，$\psi = 75^\circ$ 的反射率分布算出来同样在 $\theta = 90^\circ$ 处取最大值。我们向 Mungall 反映了这一点，他在私人通信¹¹ 中表示：已发表论文⁹ 中关于上述 $\psi = 75^\circ$ 情形的计算结果似乎有误。¹² 因此我们得出结论：Middleton 与 Mungall 模型不能预言实验观察到的那种非镜面峰值。

> **EN**  Thus, we conclude that both of the previously proposed models are deficient. That of Pokrowski and Schulz is unrealistic because it predicts infinite reflectance as $\theta$ approaches 90°. The Middleton and Mungall analysis, on the other hand, exhibits significant departures from experiment. A model which overcomes these objections is developed in the following sections. The present analysis predicts the angular distribution of flux reflected throughout the entire hemisphere above the reflecting surface, and exhibits off-specular peaks for both metallic and nonmetallic surfaces. The formulation is based on geometrical optics and applies when $\sigma_m/\lambda$ ≫ 1. Before proceeding with the development of the model, we will present definitions and relevant experimental data.

> **ZH**  因此我们认为，此前提出的两个模型都有缺陷。Pokrowski–Schulz 模型在 $\theta$ 趋近 90° 时预言反射率无穷大，不符合实际；而 Middleton–Mungall 分析则与实验有显著偏离。下面几节将建立一个能克服这些问题的模型。本文的分析能预言反射面上方整个半球范围内反射通量的角分布，并且对金属与非金属表面都能给出非镜面峰值。该表述基于几何光学，适用于 $\sigma_m/\lambda$ ≫ 1 的情形。在展开模型推导之前，我们先给出定义与相关实验数据。

**脚注（引言）**

1. K. E. Torrance and E. M. Sparrow, J. Heat Transfer 88, Ser. C, 223 (1966).
2. K. E. Torrance, E. M. Sparrow, and R. C. Birkebak, J. Opt. Soc. Am. 56, 916 (1966).
3. S. Tanaka, J. Applied Physics (Japan) 25, 207 (1956); 26, 85 (1957); 27, 600, 758 (1958); 28, 508 (1959)。
4. W. M. Brandenberg and J. T. Neu, J. Opt. Soc. Am. 56, 97 (1966).
5. P. Beckmann and A. Spizzichino, *The Scattering of Electromagnetic Waves from Rough Surfaces* (Pergamon Press, New York, 1963).
6. 入射面包含入射光束与表面法线。
7. G. I. Pokrowski, Z. Physik 30, 66 (1924); 35, 34 (1925); 35, 390 (1926); 36, 472 (1926).
8. H. Schulz, Z. Physik 31, 496 (1925).
9. W. E. K. Middleton and A. G. Mungall, J. Opt. Soc. Am. 42, 572 (1952).
10. 本文图 6 给出了金属与非金属的 Fresnel 反射率曲线。
11. A. G. Mungall（私人通信，1965 年 9 月 23 日）。
12. 原始计算是手工完成的；本次重新计算使用了电子计算机。

---

## 定义与坐标系 / DEFINITIONS AND COORDINATE SYSTEM

> **EN**  The angular distribution of reflected radiant flux is conveniently expressed in terms of the bidirectional reflectance. The designation "bidirectional" indicates that two directions are involved: the direction of incidence and the direction of reflection. The coordinate system used to describe these directions is shown in Fig. 1, which pictures the hemisphere above a reflecting surface element $dA$. The direction of the incident radiation is specified by its zenith angle $\psi$ measured from the surface normal. The direction of the reflected flux requires specification of two angles: the zenith angle $\theta$ measured from the surface normal and the azimuthal angle $\phi$ measured from the plane of incidence. These angles are conveniently combined in the reflection triplet $(\psi;\theta,\phi)$, where the first angle denotes the incidence direction and the second and third specify the reflection direction. For surfaces of isotropic roughness, as assumed here, the reflection triplet is a sufficient description of the angular directions.

> **ZH**  反射辐射通量的角分布，用**双向反射率（bidirectional reflectance）**来表示最为方便。“双向”这个名称表明涉及两个方向：入射方向与反射方向。描述这两个方向所用的坐标系见图 1，图中画出了反射面元 $dA$ 上方的半球。入射辐射的方向由其天顶角 $\psi$ 确定（从表面法线量起）。而反射通量的方向需要两个角：从表面法线量起的天顶角 $\theta$，以及从入射面量起的方位角 $\phi$。这些角方便地组合成**反射三元组 $(\psi;\theta,\phi)$**：第一个角表示入射方向，第二、三个角表示反射方向。对于本文所假设的各向同性粗糙表面，反射三元组足以描述角度方向。

> **EN**  To facilitate the definition of bidirectional reflectance, we first define radiance (N). Radiance is the radiant flux ($\Phi$) per unit solid angle ($\omega$) in the direction of a ray per unit projected area ($A\cos\theta$ or $A\cos\psi$) perpendicular to the ray. Thus, the radiant flux from a small source of radiance $N_i$ in the direction of $dA$ is

> **ZH**  为便于定义双向反射率，我们先定义**辐射亮度（radiance, N）**。辐射亮度是：沿某一射线方向、单位立体角（$\omega$）内的辐射通量（$\Phi$），除以垂直于该射线的单位投影面积（$A\cos\theta$ 或 $A\cos\psi$）。于是，一个辐射亮度为 $N_i$ 的小光源，在 $dA$ 方向上的辐射通量为

$$
d\Phi_i(\psi) = N_i(\psi)\cos\psi\, dA\, d\omega_i \tag{1a}
$$

> **EN**  where $d\omega_i$ is the solid angle of the source when viewed from $dA$. On the other hand, the radiance of $dA$ in the direction $(\theta,\phi)$ due to reflection of radiation from this source is $dN_r(\psi;\theta,\phi)$.¹³ This is designated $dN_r$ to emphasize that it is associated with a small source. The reflected radiance $N_r$ of $dA$ in the direction $(\theta,\phi)$ is then the integral of $dN_r(\psi;\theta,\phi)$ over all sources from which radiant flux is incident on the reflecting surface. If a small collector is placed so that it subtends a solid angle $d\omega_r$ when viewed from $dA$ in the direction $(\theta,\phi)$, then the radiant flux from the small source reflected by $dA$ that is intercepted by the collector is

> **ZH**  其中 $d\omega_i$ 是从 $dA$ 看该光源所张的立体角。另一方面，由于该光源辐射的反射，$dA$ 在 $(\theta,\phi)$ 方向上的辐射亮度为 $dN_r(\psi;\theta,\phi)$。¹³ 记作 $dN_r$ 是为了强调它与一个小光源相关联。而 $dA$ 在 $(\theta,\phi)$ 方向上的反射辐射亮度 $N_r$，则是 $dN_r(\psi;\theta,\phi)$ 对所有入射到该反射面的光源的积分。若在 $(\theta,\phi)$ 方向放置一个小收集器，使其从 $dA$ 看张成立体角 $d\omega_r$，则从这个小光源发出、经 $dA$ 反射后该收集器截获的辐射通量为

$$
d\Phi_r(\psi;\theta,\phi) = dN_r(\psi;\theta,\phi)\cos\theta\, dA\, d\omega_r \tag{1b}
$$

> **EN**  The bidirectional reflectance is denoted here by the symbol $\rho$. It is defined as the reflected radiance ($dN_r$) in the direction $(\theta,\phi)$ divided by the incident radiant flux from the small source per unit surface area ($d\Phi_i$/$dA$); that is,

> **ZH**  本文用符号 $\rho$ 表示双向反射率，其定义为：$(\theta,\phi)$ 方向上的反射辐射亮度（$dN_r$），除以该小光源入射到单位表面积上的辐射通量（$d\Phi_i$/$dA$），即

$$
\begin{aligned}
\rho(\psi;\theta,\phi)
&\equiv \frac{dN_r(\psi;\theta,\phi)}{d\Phi_i(\psi)/dA} \\[2pt]
&= \frac{dN_r(\psi;\theta,\phi)}{N_i(\psi)\cos\psi\, d\omega_i}
\end{aligned} \tag{2}
$$

> **EN**  The reflectance defined by Eq. (2) has also been called biangular reflectance,¹˒²˒¹⁴ apparent unidirectional reflectance,¹⁵ and partial reflectance.¹⁶˒¹⁷ We use the term bidirectional reflectance¹⁴ because it clearly connotes the dependence on direction of illumination and direction of reflection. The definition of bidirectional reflectance represented by Eq. (2) leads to certain important reciprocal relations among reflectances.¹⁴⁻¹⁷ In the present application, the foregoing definitions are applied monochromatically.

> **ZH**  由式 (2) 定义的反射率，也曾被称为双角反射率（biangular reflectance）¹˒²˒¹⁴、表观单向反射率（apparent unidirectional reflectance）¹⁵ 以及部分反射率（partial reflectance）。¹⁶˒¹⁷ 我们采用“双向反射率”¹⁴ 这一术语，因为它清楚地表达了“既依赖照明方向、又依赖反射方向”的含义。由式 (2) 给出的双向反射率定义，可导出反射率之间的一些重要互易关系。¹⁴⁻¹⁷ 在本文的应用中，上述定义都按单色（monochromatic）情况使用。

---

## 实验反射率分布 / EXPERIMENTAL REFLECTANCE DISTRIBUTIONS

> **EN**  To provide orientation for the forthcoming analytical development, it is useful to examine some representative, experimentally determined reflectance distributions. The emergence of the off-specular-peak phenomenon with increasing incidence angle $\psi$ is illustrated in Fig. 2. This figure includes bidirectional reflectance distributions for both a metal and a nonmetal. Additional results and details of the experimental measurements are reported elsewhere.¹˒¹⁸

> **ZH**  为给后面的解析推导提供直观背景，先考察一些有代表性的、由实验测定的反射率分布是有益的。图 2 展示了非镜面峰值现象随入射角 $\psi$ 增大而出现的过程。该图包含一种金属与一种非金属的双向反射率分布。更多的结果与实验测量细节见文献¹˒¹⁸。

> **EN**  In the figure, the bidirectional reflectance in the direction $\theta$ is plotted relative to that in the specular direction $\theta=\psi$. The abscissa is the reflection angle $\theta$ and the curve parameter is the incidence angle $\psi$. Figure 2 is for the plane of incidence ($\phi = 0^\circ$ or 180°); positive and negative abscissa values correspond to $\phi = 0^\circ$ and $\phi = 180^\circ$, respectively. This convention is used throughout the present work. Figures 2(a) and 2(b) apply to aluminum-coated aluminum and magnesium oxide ceramic specimens, respectively, at a wavelength $\lambda$ = 0.5 μm.

> **ZH**  图中纵坐标是 $\theta$ 方向的双向反射率相对于镜面方向 $\theta=\psi$ 处双向反射率的比值；横坐标是反射角 $\theta$，曲线参数是入射角 $\psi$。图 2 对应入射面内（$\phi = 0^\circ$ 或 180°）的情形；横坐标取正值对应 $\phi = 0^\circ$，取负值对应 $\phi = 180^\circ$。本文始终采用这一约定。图 2(a) 与 2(b) 分别对应镀铝的铝试样与氧化镁陶瓷试样，波长 $\lambda$ = 0.5 μm。

**图 2 题注 / Fig. 2 caption**

> **EN**  Bidirectional reflectance distributions in the plane of incidence for various angles of incidence $\psi;\lambda$ = 0.5 μ. (a) Aluminum (2024-T4), aluminum coated, $\sigma_m$ = 1.3 μ. (b) Magnesium oxide ceramic, $\sigma_m$ = 1.9 μ.
>
> **ZH**  不同入射角 $\psi$ 下入射面内的双向反射率分布；$\lambda$ = 0.5 μm。(a) 铝（2024-T4），表面镀铝，$\sigma_m$ = 1.3 μm。(b) 氧化镁陶瓷，$\sigma_m$ = 1.9 μm。

> **EN**  The aluminum specimen was taken from a bar of 2024-T4 alloy. After the surface was prepared, it was coated with a vacuum-deposited layer of very pure aluminum. The ceramic specimen is a high purity (99.9%) fused polycrystalline magnesium oxide ceramic supplied by Honeywell, Incorporated. The test surfaces were initially polished flat using a standard optical polishing technique. Subsequently, a similar technique was used to roughen the surfaces, using grinding grits of 31 μ diameter. Carborundum grit and aluminum oxide grit were used for the aluminum and magnesium oxide specimens respectively. The surface roughness of the test specimens was measured with a stylus profilometer (Taylor–Hobson Talysurf model 3). The measured surface roughness was $\sigma_m$ = 1.3 μ for aluminum and $\sigma_m$ = 1.9 μ for the ceramic.

> **ZH**  铝试样取自一根 2024-T4 合金棒。表面制备完成后，用真空沉积法镀上一层高纯铝。陶瓷试样是 Honeywell 公司提供的高纯度（99.9%）熔融多晶氧化镁陶瓷。测试表面先用标准光学抛光工艺抛平，随后用类似工艺、以直径 31 μm 的磨料将表面磨粗：铝试样用碳化硅磨料，氧化镁试样用氧化铝磨料。试验件的表面粗糙度用触针式轮廓仪（Taylor–Hobson Talysurf 3 型）测量。测得铝的表面粗糙度为 $\sigma_m$ = 1.3 μm，陶瓷为 $\sigma_m$ = 1.9 μm。

> **EN**  The developing off-specular peaks shown in Fig. 2 are representative of the case in which the surface roughness is comparable to or larger than the wavelength of the radiation ($\sigma_m/\lambda$ ≳ 1.0). In the type of presentation employed here, an ideal diffuse surface (i.e., one which obeys Lambert's cosine law of reflection) would have a constant value of the relative bidirectional reflectance equal to 1.0. Thus, the deviation of any of the curves from the dashed reference line, drawn at an ordinate of unity, is a measure of how they differ from the ideal diffuse limit.

> **ZH**  图 2 中逐渐出现的非镜面峰值，代表了表面粗糙度与辐射波长相当或更大（$\sigma_m/\lambda$ ≳ 1.0）的情形。在本文采用的这种作图方式下，理想漫反射表面（即服从朗伯余弦反射定律的表面）的相对双向反射率恒为 1.0。因此，各条曲线相对于纵坐标为 1 的虚线参考线的偏离，就衡量了它们与理想漫反射极限的差异。

> **EN**  The results for near-normal incidence, $\psi = 10^\circ$, resemble the diffuse limit. As the angle of incidence increases, it is apparent that the corresponding reflectance distributions differ markedly from that for a diffuse surface. For incidence at $\psi = 45^\circ$, the distributions display a maximum in the region $\theta = 80^\circ$ to 85°. As $\psi$ increases still further, the maxima in the vicinity of $\theta$ ≈ 85° grow rapidly in magnitude, until, at $\psi = 75^\circ$, the off-specular peak dominates the distribution. Moreover, this off-specular maximum is quite different in shape from the sharp, specular-reflection maximum occurring at $\theta=\psi$ on a smoother surface. It is thus evident that the diffuse distribution is approached only when the angle of incidence is near normal.

> **ZH**  接近法线入射（$\psi = 10^\circ$）的结果接近漫反射极限。随着入射角增大，相应的反射率分布明显偏离漫反射表面的分布。对于 $\psi = 45^\circ$ 的入射，分布的最大值出现在 $\theta = 80^\circ$ 到 85° 的区域。当 $\psi$ 继续增大时，$\theta$ ≈ 85° 附近的最大值迅速增强，直到 $\psi = 75^\circ$ 时非镜面峰值在分布中占主导。此外，这个非镜面极大值的形状，与较光滑表面上出现在 $\theta=\psi$ 处的尖锐镜面反射极大值很不相同。由此可见，只有在入射角接近法线方向时，才会趋近漫反射分布。

**图 1 题注 / Fig. 1 caption**

> **EN**  Spatial angles of incident and reflected flux.
>
> **ZH**  入射通量与反射通量的空间角度。

---

## 理论的建立 / DEVELOPMENT OF THE THEORY

### 模型的表述 / Formulation of the Model

> **EN**  Reflection from a roughened surface is assumed to be composed of two components: specular reflection from mirror-like surface facets—a function of the angles of reflection, and a diffuse component—independent of angles of reflection. The diffuse component may originate either from multiple reflections among the facets and/or from internal scattering, while the specular component is subject to mutual shadowing and masking by adjacent facets.

> **ZH**  我们假设粗糙表面的反射由两个分量组成：一是来自表面镜面小面的镜面反射——它是反射角的函数；二是与反射角无关的漫反射分量。漫反射分量可能来自小面之间的多次反射，也可能来自内部散射；而镜面反射分量则要受到相邻小面相互阴影与遮蔽的影响。

> **EN**  The reflected flux is thus pictured as being composed of a uniformly scattered component plus a perturbation due to the mirror-like facets. Clearly, this initial premise associates the off-specular peaks with specular reflection from the facets. This model of reflection is in general accord with measurements of the state of polarization of light reflected from rough surfaces.²˒³˒¹⁹˒²⁰ In the development that follows, cognizance has also been taken of the suggestions of Christie.²¹

> **ZH**  于是，反射通量被描述为两部分之和：均匀散射分量，加上由镜面小面带来的扰动。显然，这一初始假设把非镜面峰值与来自小面的镜面反射联系起来。该反射模型总体上与粗糙表面反射光偏振态的实验测量结果一致。²˒³˒¹⁹˒²⁰ 在下面的推导中，还参考了 Christie 的建议。²¹

**图 3 题注 / Fig. 3 caption**

> **EN**  (a) Reflection at a mirror-like facet. (b) Spherical triangle of reflection.
>
> **ZH**  (a) 镜面小面上的反射。(b) 反射球面三角形。

**脚注（定义与实验部分）**

13. 反射三元组 $(\psi;\theta,\phi)$ 用于依赖于入射角与反射角的量；对只依赖于一个角的量，则用括号中的单个角表示。
14. J. A. Clark 编，*Theory and Fundamental Research in Heat Transfer*（Pergamon Press, New York, 1963），p. 7。
15. H. J. McNicholas, J. Res. Natl. Bur. Std. (U.S.) 1, 29 (1928)。
16. C. von Fragstein, Optik 12, 60 (1955)。
17. F. E. Nicodemus, Appl. Opt. 4, 767 (1965)。
18. K. E. Torrance, Ph.D. dissertation, University of Minnesota (1966 年 3 月)。
19. G. M. Gorodinskii, Opt. Spectry. 16, 59 (1964)。
20. V. K. Polyanskii and V. P. Rvachev, Opt. Spectry. 20, 391 (1966)。
21. A. W. Christie, J. Opt. Soc. Am. 43, 621 (1953)。

---

## 理论的建立（续）/ DEVELOPMENT OF THE THEORY (cont.)

### 模型的表述（续）/ Formulation of the Model (cont.)

> **EN**  The just-discussed composition of the reflected flux is expressed as

> **ZH**  上文讨论的反射通量组成可表示为

$$
dN_r(\psi;\theta,\phi) = dN_{r,s}(\psi;\theta,\phi) + dN_{r,d}(\psi) \tag{3}
$$

> **EN**  The differential notation $dN_r,dN_{r,s}$ and $dN_{r,d}$ is used to emphasize that these quantities are associated with a small radiant source. If a source of constant radiance $N_i$ is oriented at various angles of incidence $\psi$, the diffuse component of reflected flux will vary directly as the cosine of the angle $\psi$. This is because the flux incident on a unit area of surface varies as $\cos\psi$. Thus,

> **ZH**  这里用微分记号 $dN_r$、$dN_{r,s}$ 与 $dN_{r,d}$，是为了强调这些量都与一个小辐射源相关联。如果辐射亮度为常数 $N_i$ 的光源以不同入射角 $\psi$ 照射，则反射通量的漫反射分量将正比于该角 $\psi$ 的余弦。这是因为入射到单位表面积上的通量正比于 $\cos\psi$。于是

$$
dN_{r,d}(\psi) = a N_i \cos\psi \tag{4}
$$

> **EN**  where a is a constant.

> **ZH**  其中 a 为常数。

> **EN**  The angular dependence of the flux that is specularly reflected from the elementary mirrors is not so easily determined. First, consider flux reflected from the single mirror-like facet shown in Fig. 3(a). Flux impinges at an angle $\psi'$ with respect to the normal n′ of the facet surface. Specular reflection occurs in the direction $\theta'=\psi'$. In general, the angles $\psi'$ and $\theta'$ are different from the angles $\psi$ and $\theta$, the latter being measured with respect to the normal n of the mean surface $dA$. To proceed, it is necessary to relate these pairs of angles.

> **ZH**  而从小镜面反射的镜面通量，其角度依赖关系就不那么容易确定。先考虑图 3(a) 所示的单个镜面小面所反射的通量。通量以相对小面法线 n′ 的角 $\psi'$ 入射，镜面反射沿 $\theta'=\psi'$ 方向发生。一般而言，角 $\psi'$、$\theta'$ 与角 $\psi$、$\theta$ 并不相同——后者是相对平均表面 $dA$ 的法线 n 量度的。要往下推导，就需要建立这两组角之间的关系。

> **EN**  Consider, as is illustrated in Fig. 1, an element of surface $dA$ which is illuminated by a source of radiance $N_i$ subtending a solid angle $d\omega_i$ when viewed from a point O in $dA$. Let Q be a point on the intersection of $d\omega_i$ with the unit sphere. Similarly, imagine that reflected flux is collected within a solid angle $d\omega_r$ and that point T lies on the unit sphere within $d\omega_r$. The normals of the facets at O which can specularly reflect flux incident from Q into $d\omega_r$ lie in an elementary solid angle $d\omega'$ containing the line OV which bisects the angle QOT. The angle QOV is the angle of incidence with respect to the facets, $\psi'$, and the angle VOT is the facet reflection angle $\theta'$. The facet normals are inclined at an angle VOZ = $\alpha$ with respect to the normal of the mean surface.

> **ZH**  如图 1 所示，考虑一个面元 $dA$，它被一个辐射亮度为 $N_i$ 的光源照射，从 $dA$ 内的点 O 看去，该光源张成立体角 $d\omega_i$。设 Q 为 $d\omega_i$ 与单位球交线上的某点。类似地，设反射通量在立体角 $d\omega_r$ 内被收集，点 T 位于 $d\omega_r$ 内的单位球上。那么，在 O 处能够把来自 Q 的入射通量镜面反射进 $d\omega_r$ 的那些小面，其法线位于一个元立体角 $d\omega'$ 内，该立体角包含平分角 QOT 的直线 OV。角 QOV 就是相对小面的入射角 $\psi'$，角 VOT 则是小面反射角 $\theta'$。小面法线相对平均表面法线的倾角为 VOZ = $\alpha$。

> **EN**  Let P $d\omega'$ be the number of facets per unit surface area whose normals are contained within $d\omega'$. For isotropic surfaces, a gaussian probability distribution for P with rotational symmetry about the surface normal OZ may be assumed, that is,

> **ZH**  设单位表面积上法线落在 $d\omega'$ 内的小面数为 P $d\omega'$。对于各向同性表面，可以假设 P 服从绕表面法线 OZ 旋转对称的高斯概率分布，即

$$
P = P(\alpha) = b\exp\left(-c^2\alpha^2\right) \tag{5}
$$

> **EN**  where b and c are constants.

> **ZH**  其中 b 与 c 为常数。

> **EN**  The number of facets in $dA$ with normals lying within $d\omega'$ is $P(\alpha)$ $d\omega'$ $dA$. Assuming each facet to be of area f, the total reflecting area of the facets is f $P(\alpha)$ $d\omega'$ $dA$ and the projection of this area in the direction of the source is f cos $\psi'$ $P(\alpha)$ $d\omega'$ $dA$.

> **ZH**  $dA$ 中法线落在 $d\omega'$ 内的小面数目为 $P(\alpha)$ $d\omega'$ $dA$。设每个小面的面积为 f，则这些小面的总反射面积为 f $P(\alpha)$ $d\omega'$ $dA$，而该面积在光源方向上的投影为 f cos $\psi'$ $P(\alpha)$ $d\omega'$ $dA$。

> **EN**  The incident radiance $N_i$ is the radiant flux per unit projected area and per unit solid angle, Eq. (1a). Thus, the flux incident upon the facets whose normals lie within $d\omega'$ is given by

> **ZH**  入射辐射亮度 $N_i$（即单位投影面积、单位立体角上的辐射通量，见式 (1a)）决定了入射到法线位于 $d\omega'$ 内的小面上的通量为

$$
d\Phi_i = f N_i \cos\psi' P(\alpha)\, d\omega'\, dA\, d\omega_i \tag{6}
$$

> **EN**  The surface is not a perfect reflector, hence, only a fraction of the flux reaching the facets is reflected. This fraction is given by the Fresnel reflectance $F(\psi',\hat{n})$ where $\hat{n}$ is the complex index of refraction of the material for normal incidence. The complex index $\hat{n}$ can be expressed in terms of the real index of refraction, n, and the coefficient of absorption, k, as $\hat{n} = n - ik$. The function $F(\psi',\hat{n})$ is calculated from the Fresnel equation.²² Thus, the flux reflected from the facets with normals in $d\omega'$ is

> **ZH**  表面并非完善反射体，因此到达小面的通量中只有一部分被反射。这一比例由 Fresnel 反射率 $F(\psi',\hat{n})$ 给出，其中 $\hat{n}$ 是该材料在法线入射下的复折射率。复折射率 $\hat{n}$ 可用实折射率 n 与吸收系数 k 表示为 $\hat{n} = n - ik$。函数 $F(\psi',\hat{n})$ 由 Fresnel 方程计算得到。²² 于是，法线位于 $d\omega'$ 内的小面所反射的通量为

$$
F(\psi',\hat{n})\, d\Phi_i \tag{7}
$$

> **EN**  So far, masking and shadowing of one facet by adjacent facets has been neglected. Adjacent facets may obstruct either the flux incident upon a given facet or the flux reflected from it. Clearly, this will be a function of the angle of incidence and the angles of reflection. The analytical representation of the masking and shadowing factor G will be derived in the next section. For the present, it suffices to say that G depends only on the projections of $\psi$ and $\theta$ onto the plane determined by the facet normal and the surface normal. These projections are denoted by $\psi_p$ and $\theta_p$ and are shown in Fig. 3(b). The factor $G(\psi_p,\theta_p)$ is the fraction of an illuminated facet that actually contributes to the reflected flux. It will henceforth be referred to as the geometrical attenuation factor. Thus, the flux specularly reflected from the element of area is

> **ZH**  到此为止，我们一直忽略了相邻小面对某个小面的遮蔽与阴影。相邻小面可能遮挡入射到某小面的通量，也可能遮挡由它反射出去的通量。显然，这会是入射角与反射角的函数。遮蔽与阴影因子 G 的解析表达将在下一节推导。这里只需指出：G 只依赖于 $\psi$ 与 $\theta$ 在“由小面法线与表面法线所确定的平面”上的投影。这两个投影记作 $\psi_p$ 与 $\theta_p$，见图 3(b)。因子 $G(\psi_p,\theta_p)$ 表示受照小面中真正对反射通量有贡献的比例，下文称之为**几何衰减因子（geometrical attenuation factor）**。于是，该面元镜面反射的通量为

$$
\begin{aligned}
d\Phi_r &= G(\psi_p,\theta_p)\, F(\psi',\hat{n})\, d\Phi_i \\[2pt]
&= f N_i\, G(\psi_p,\theta_p)\, F(\psi',\hat{n}) \cos\psi' P(\alpha)\, d\omega'\, dA\, d\omega_i
\end{aligned} \tag{8}
$$

> **EN**  The reflected radiance $dN_{r,s}(\psi;\theta,\phi)$ represents the specularly reflected radiant flux per unit projected surface area and per unit solid angle; see Eq. (1b). The elementary contribution to the flux specularly reflected from the element of area $dA$, in the elementary solid angle $d\omega_r$, can be expressed in terms of $dN_{r,s}$ as

> **ZH**  反射辐射亮度 $dN_{r,s}(\psi;\theta,\phi)$ 表示单位投影表面面积、单位立体角上的镜面反射辐射通量（见式 (1b)）。面元 $dA$ 在元立体角 $d\omega_r$ 内镜面反射通量的元贡献，可以用 $dN_{r,s}$ 表示为

$$
d\Phi_r = dN_{r,s}(\psi;\theta,\phi)\cos\theta\, dA\, d\omega_r \tag{9}
$$

> **EN**  The elementary quantities of flux expressed by Eq. (8) and (9) are equal, and also²³

> **ZH**  式 (8) 与式 (9) 表示的通量元相等，并且还有²³

$$
d\omega' = \frac{d\omega_r}{4\cos\psi'} \tag{10}
$$

> **EN**  so that

> **ZH**  因此

$$
dN_{r,s}(\psi;\theta,\phi)
= \frac{f N_i\, d\omega_i}{4}\, F(\psi',\hat{n})\,
  \frac{G(\psi_p,\theta_p)}{\cos\theta}\, P(\alpha) \tag{11}
$$

> **EN**  This can then be combined with Eqs. (3), (4), and (5) to yield

> **ZH**  再结合式 (3)、(4)、(5)，可得

$$
dN_r(\psi;\theta,\phi)
= \frac{b f N_i\, d\omega_i}{4}\, F(\psi',\hat{n})\,
  \frac{G(\psi_p,\theta_p)}{\cos\theta}\exp\left(-c^2\alpha^2\right)
  + a N_i \cos\psi \tag{12}
$$

> **EN**  The bidirectional reflectance can now be evaluated. Using Eq. (2), we find the ratio of the bidirectional reflectance $\rho(\psi;\theta,\phi)$ to that in the specular direction of the mean surface $\rho(\psi;\psi,0^\circ)$,

> **ZH**  现在可以计算双向反射率了。利用式 (2)，我们求出双向反射率 $\rho(\psi;\theta,\phi)$ 与平均表面镜面方向上的双向反射率 $\rho(\psi;\psi,0^\circ)$ 之比：

$$
\begin{aligned}
\frac{\rho(\psi;\theta,\phi)}{\rho(\psi;\psi,0^\circ)}
&= \frac{dN_r(\psi;\theta,\phi)}{dN_r(\psi;\psi,0^\circ)} \\[4pt]
&= \frac{\displaystyle
  g F(\psi',\hat{n})\,\frac{G(\psi_p,\theta_p)}{\cos\theta}\,
  \exp\left(-c^2\alpha^2\right) + \cos\psi}
 {\displaystyle g F(\psi,\hat{n})\,\frac{G(\psi,\psi)}{\cos\psi} + \cos\psi}
\end{aligned} \tag{13}
$$

> **EN**  since $\alpha = 0^\circ$ when $\theta=\psi$ and $\phi = 0^\circ$. The letter g denotes an adjustable constant which determines the relative contributions of the two assumed modes of reflection: specular reflection from the mirror-like surface facets and diffuse reflection. Indeed, the former mode dominates when g is large and the latter mode exists alone when g = 0.

> **ZH**  这是因为当 $\theta=\psi$、$\phi = 0^\circ$ 时 $\alpha = 0^\circ$。字母 g 表示一个可调常数，它决定两种假设反射模式的相对贡献：镜面小面的镜面反射与漫反射。事实上，g 很大时前者占主导，而 g = 0 时只剩下后者。

> **EN**  The angles $\psi',\alpha,\psi_p$, and $\theta_p$ are related to $\psi,\theta,\phi$ through the fundamental spherical triangle of reflection defined by Fig. 1 and shown in Fig. 3(b). Spherical trigonometry gives the following relations:

> **ZH**  角 $\psi'$、$\alpha$、$\psi_p$、$\theta_p$ 与 $\psi$、$\theta$、$\phi$ 之间，通过由图 1 定义、并在图 3(b) 中画出的基本反射球面三角形相联系。球面三角给出如下关系：

$$
\begin{aligned}
\psi' &= \tfrac{1}{2}\cos^{-1}\!\left[\cos\theta\cos\psi - \sin\theta\sin\psi\cos\phi\right], \\
\alpha &= \cos^{-1}\!\left[\cos\psi\cos\psi' + \sin\psi\sin\psi'\cos\beta_1\right], \\
\psi_p &= \tan^{-1}\!\left[\cos\beta_2\tan\psi\right], \qquad \theta_p = \psi_p + 2\alpha, \\[2pt]
\beta_1 &= \sin^{-1}\!\left[\frac{\sin\phi\sin\theta}{\sin 2\psi'}\right], \qquad
\beta_2 = \pi - \sin^{-1}\!\left[\frac{\sin\beta_1\sin\psi'}{\sin\alpha}\right]
\end{aligned} \tag{14}
$$

> **EN**  In the plane of incidence, Eqs. (14) simplify to

> **ZH**  在入射面内，式 (14) 简化为

$$
\psi' = \frac{\psi+\theta}{2},\qquad
\alpha = \frac{\theta-\psi}{2},\qquad
\psi_p = \psi,\qquad
\theta_p = \theta \tag{15}
$$

> **EN**  By applying Eqs. (14), we can evaluate the bidirectional reflectance ratio expressed by Eq. (13) for any direction in the hemisphere above the reflecting surface.

> **ZH**  应用式 (14)，就可以对反射面上方半球内任意方向计算由式 (13) 表示的双向反射率比值。

### 几何衰减因子 / The Geometrical Attenuation Factor

> **EN**  The geometrical attenuation (masking and shadowing) factor is derived here under the following assumptions: (1) Each specularly reflecting facet comprises one side of a symmetric V-groove cavity. (2) The longitudinal axis of the cavity is parallel to the plane of the mean surface. (3) All azimuthal orientations of the longitudinal axis of the cavity are assumed equally probable. (4) All masking and shadowing effects take place within the cavities; this is equivalent to assuming that the upper edges of all V-groove cavities lie in the same plane. (5) Only the first reflection of an incident beam is added to the specularly reflected flux. (6) All multiple reflections are assumed to be perfectly diffused.

> **ZH**  下面在以下假设下推导几何衰减（遮蔽与阴影）因子：(1) 每个镜面反射小面构成一个对称 V 形槽腔的一侧；(2) 槽腔的纵轴平行于平均表面所在的平面；(3) 槽腔纵轴的所有方位取向等概率；(4) 所有遮蔽与阴影效应都发生在槽腔内部——这等价于假设所有 V 形槽腔的上边缘位于同一平面；(5) 只把入射光束的第一次反射计入镜面反射通量；(6) 所有多次反射都假定为完全漫射。

**图 4 题注 / Fig. 4 caption**

> **EN**  (a) Geometry of the V-groove cavity. (b) Simultaneous masking–shadowing.
>
> **ZH**  (a) V 形槽腔的几何。(b) 同时发生的遮蔽–阴影。

> **EN**  The geometry of the cavity is depicted in Fig. 4(a). Inspection of the top view reveals that, in general, the plane containing the incident and reflected beams makes a transverse cut across the cavity axis. However, the projection of the path of the flux onto a plane perpendicular to the cavity axis [end view of Fig. 4(a)] is sufficient for the formulation of the masking and shadowing effect. The plane perpendicular to the cavity axis includes the normals to the cavity walls and to the plane of the mean surface. Thus, the projection angles $\psi_p$ and $\theta_p$ introduced in the previous section are the appropriate defining angles for the incident and reflected beams. In this connection, it is worthwhile to reiterate that $\psi_p$ and $\theta_p$ are completely determined [Eqs. (14)] as soon as $\psi,\theta$, and $\phi$ are specified.

> **ZH**  槽腔的几何如图 4(a) 所示。观察俯视图可以看到：一般情形下，包含入射光束与反射光束的平面会横向切过槽腔的轴线。不过，只要把通量的路径投影到垂直于槽腔轴线的平面上（图 4(a) 的端视图），就足以建立遮蔽与阴影效应的公式。这个垂直于槽腔轴线的平面包含了槽腔壁的法线以及平均表面平面的法线。因此，上一节引入的投影角 $\psi_p$ 与 $\theta_p$，正是描述入射光束与反射光束的合适定义角。就此而言，值得重申：一旦给定 $\psi$、$\theta$、$\phi$，$\psi_p$ 与 $\theta_p$ 就完全确定［式 (14)］。

> **EN**  The derivation that follows is carried out in the plane containing $\psi_p$ and $\theta_p$, and for convenience, $\psi_p$ is always assumed positive. To avoid introducing an azimuthal reflection angle, values of $\theta_p$ and $\alpha$ as shown in Fig. 4(a) are assumed positive, that is, positive values are measured clockwise from the z axis.

> **ZH**  下面的推导在包含 $\psi_p$ 与 $\theta_p$ 的平面内进行；为方便起见，总假定 $\psi_p$ 为正。为避免引入反射方位角，图 4(a) 中所示的 $\theta_p$ 与 $\alpha$ 都取正值，即正值从 z 轴顺时针量度。

> **EN**  Fig. 4(a) illustrates the case in which part of the flux reflected from a fully illuminated facet is intercepted by the adjoining face of the cavity. Such blockage of the specularly reflected energy will be called masking. Reversing the flux path in Fig. 4(a) illustrates the case in which the reflecting facet is only partially illuminated. Such an effect will be called shadowing. A third possibility exists, as shown in Fig. 4(b), for the case of large incidence angles $\psi_p$ and large negative reflection angles $\theta_p$, such that simultaneous masking–shadowing can occur.

> **ZH**  图 4(a) 表示这样一种情形：受充分照明的某个小面所反射的通量，有一部分被槽腔的相邻面截获。这种对镜面反射能量的阻挡，称为**遮蔽（masking）**。若把图 4(a) 中的通量路径反向，则对应反射小面仅被部分照明的另一种情形，称为**阴影（shadowing）**。还存在第三种可能，如图 4(b) 所示：当入射角 $\psi_p$ 很大、反射角 $\theta_p$ 为较大负值时，可能出现**遮蔽–阴影同时发生**的情形。

> **EN**  The geometrical attenuation factor $G(\psi_p,\theta_p)$ is the fraction of the facet surface that contributes to the reflected flux. From Fig. 4(a), G can be defined as

> **ZH**  几何衰减因子 $G(\psi_p,\theta_p)$ 是参与反射通量的小面表面的比例。由图 4(a)，G 可定义为

$$
G(\psi_p,\theta_p) = 1 - \frac{m}{l} \tag{16}
$$

> **EN**  A value of G less than unity is caused by masking when the flux path is as shown in Fig. 4(a), by shadowing when the flux path is reversed, and by masking–shadowing when the flux path is as shown in Fig. 4(b).

> **ZH**  当 G 小于 1 时：若通量路径如图 4(a) 所示，则源于遮蔽；若通量路径反向，则源于阴影；若通量路径如图 4(b) 所示，则源于遮蔽–阴影。

**图 5 题注 / Fig. 5 caption**

> **EN**  (a) and (b) Illustration of the reflection angles $\theta_p^{*}$ and $\theta_p^{**}$, respectively. (c) Reflection triangle for V-groove cavity.
>
> **ZH**  (a) 与 (b) 分别为反射角 $\theta_p^{*}$ 与 $\theta_p^{**}$ 的图示。(c) V 形槽腔的反射三角形。

> **EN**  For a given $\psi_p$, a range of reflection angles $\theta_p$ exists for which G = 1 and none of the flux is obstructed. The limits of this range are denoted by $\theta_p^{*}$ and $\theta_p^{**}$. For all incidence angles $\psi_p$, there is a masking region at positive $\theta_p$ values between $\theta_p^{*}$ and $\pi/2$. The $\theta_p^{*}$ corresponds to the condition that the reflected beam is just parallel to the face of the adjoining cavity wall. This situation is shown in Fig. 5(a), and $\theta_p^{*}$ is given by

> **ZH**  对于给定的 $\psi_p$，存在一段反射角 $\theta_p$ 的范围，在其中 G = 1、通量不被阻挡。这段范围的界限记作 $\theta_p^{*}$ 与 $\theta_p^{**}$。对所有的入射角 $\psi_p$，在 $\theta_p^{*}$ 与 $\pi/2$ 之间的正 $\theta_p$ 值域内都存在一个遮蔽区。$\theta_p^{*}$ 对应“反射光束恰好平行于相邻槽腔壁面”的条件。这一情形如图 5(a) 所示，$\theta_p^{*}$ 由下式给出：

$$
\theta_p^{*} = \frac{\psi_p+\pi}{3} \tag{17}
$$

> **EN**  For $\theta_p^{**}$, on the other hand, consideration must be given to two ranges of $\psi_p$: 0 ≤ $\psi_p$ ≤ $\pi/4$ and $\pi/4$ < $\psi_p$ ≤ $\pi/2$. For each of these ranges, an equation for $\theta_p^{**}$ will be derived.

> **ZH**  而对 $\theta_p^{**}$，则必须考虑 $\psi_p$ 的两个区间：0 ≤ $\psi_p$ ≤ $\pi/4$ 与 $\pi/4$ < $\psi_p$ ≤ $\pi/2$。下面分别导出两个区间内 $\theta_p^{**}$ 的方程。

> **EN**  For angles of incidence $\psi_p$ ≤ $\pi/4$, there is a region that is either masked or masked–shadowed at negative $\theta_p$ values between −$\pi/2$ and $\theta_p^{**}$. Since the angle at which the reflected beam is inclined has a magnitude greater than the angle of inclination of the incident beam, the value of $\theta_p^{**}$ is found from the condition that the reflected beam must be parallel to the face of the adjoining cavity wall. This is shown in Fig. 5(b), and $\theta_p^{**}$ is given by

> **ZH**  当入射角 $\psi_p$ ≤ $\pi/4$ 时，在 −$\pi/2$ 到 $\theta_p^{**}$ 之间的负 $\theta_p$ 值域内存在一个被遮蔽或同时发生遮蔽–阴影的区域。由于反射光束的倾角大小大于入射光束的倾角，$\theta_p^{**}$ 由“反射光束必须平行于相邻槽腔壁面”这一条件求得。这一情形如图 5(b) 所示，$\theta_p^{**}$ 由下式给出：

$$
\theta_p^{**} = \frac{\psi_p-\pi}{3} \tag{18}
$$

> **EN**  Consideration is next given to determining $\theta_p^{**}$ for the range $\pi/4$ < $\psi_p$ ≤ $\pi/2$. For −$\psi_p$ ≤ $\theta_p$ ≤ $\theta_p^{**}$, the incident beam has a greater inclination than the reflected beam, and shadowing occurs. The value of $\theta_p^{**}$ can be obtained from Eq. (17) by reversing the flux path and substituting $\psi_p$ for $\theta_p^{*}$ and $\theta_p^{**}$ for $\psi_p$. Thus,

> **ZH**  接下来确定 $\pi/4$ < $\psi_p$ ≤ $\pi/2$ 区间内的 $\theta_p^{**}$。当 −$\psi_p$ ≤ $\theta_p$ ≤ $\theta_p^{**}$ 时，入射光束的倾角大于反射光束，发生阴影。$\theta_p^{**}$ 的值可由式 (17) 得到：把通量路径反向，并将 $\psi_p$ 换成 $\theta_p^{*}$、将 $\theta_p^{**}$ 换成 $\psi_p$，于是

$$
\theta_p^{**} = 3\psi_p - \pi \tag{19}
$$

> **EN**  In the range of angles $\theta_p^{*}$ < $\theta_p$ ≤ $\pi/2$ and −$\pi/2$ ≤ $\theta_p$ < $\theta_p^{**}$, masking and/or shadowing will occur and G < 1. In particular, when $\theta_p$ > $\theta_p^{*}$, only masking occurs. For the case of $\theta_p$ < $\theta_p^{**}$, we must separately consider the ranges $\psi_p$ ≤ $\pi/4$ and $\pi/4$ < $\psi_p$ ≤ $\pi/2$, as in the foregoing. In the first of these ranges, either pure masking or a masking–shadowing can occur; however, the masked region will always be the larger and the value of G can thus be determined as if masking occurred alone. In the second of these ranges, different conditions prevail when −$\psi_p$ ≤ $\theta_p$ < $\theta_p^{**}$ and when −$\pi/2$ ≤ $\theta_p$ < −$\psi_p$. For the former, pure shadowing occurs; while for the latter, masking–shadowing occurs, with the masking region being dominant.

> **ZH**  在 $\theta_p^{*}$ < $\theta_p$ ≤ $\pi/2$ 以及 −$\pi/2$ ≤ $\theta_p$ < $\theta_p^{**}$ 的角度范围内，会发生遮蔽和／或阴影，此时 G < 1。特别地，当 $\theta_p$ > $\theta_p^{*}$ 时只发生遮蔽。对于 $\theta_p$ < $\theta_p^{**}$ 的情形，必须像前面那样分别考虑 $\psi_p$ ≤ $\pi/4$ 与 $\pi/4$ < $\psi_p$ ≤ $\pi/2$ 两个区间。在第一个区间中，可能发生纯遮蔽，也可能发生遮蔽–阴影；但被遮蔽区域总是更大，因此 G 可当作只有遮蔽发生来确定。在第二个区间中，当 −$\psi_p$ ≤ $\theta_p$ < $\theta_p^{**}$ 与当 −$\pi/2$ ≤ $\theta_p$ < −$\psi_p$ 时情况不同：前者发生纯阴影，后者发生遮蔽–阴影，且以遮蔽区域为主。

> **EN**  When masking exists alone or dominates, the expression for G may be derived by utilizing the triangle shown in Fig. 5(c). From the law of cosines

> **ZH**  当只发生遮蔽、或遮蔽占主导时，G 的表达式可借助图 5(c) 所示的三角形导出。由余弦定理

$$
n^2 = m^2 + l^2 - 2ml\cos\left[\pi+\psi_p-\theta_p\right] \tag{20a}
$$

> **EN**  By projecting the sides of the triangle onto the horizontal, we find

> **ZH**  把三角形的各边投影到水平方向上，可得

$$
n\cos\left[\frac{\pi}{2}-\theta_p\right]
= (l+m)\cos\left[\frac{\theta_p-\psi_p}{2}\right] \tag{20b}
$$

> **EN**  Elimination of n² leads to a quadratic equation for m/l, the solution of which yields

> **ZH**  消去 n²，得到关于 m/l 的二次方程，其解给出

$$
G(\psi_p,\theta_p) = 1 - \frac{m}{l}
= 1 - \frac{1-\left(1-A^2\right)^{1/2}}{A} \tag{21a}
$$

> **EN**  where

> **ZH**  其中

$$
A = \frac{\sin^2\theta_p - \cos^2\!\left[\frac{\theta_p-\psi_p}{2}\right]}
{\cos^2\!\left[\frac{\theta_p-\psi_p}{2}\right] - \cos(\theta_p-\psi_p)\,\sin^2\theta_p}
\tag{21b}
$$

> **EN**  The negative square root was selected so that G is positive. When Eqs. (17) and (18) are inserted into (21b), it can be shown that A = 0. Introduction of this result into Eq. (21a) leads to an indeterminate form for G. This can be resolved by using L'Hospital's rule, with the result that G = 1 when A = 0, thereby verifying the internal consistency of the derivation. At $\theta_p$ = ±$\pi/2$, A = 1 and G = 0 in accordance with physical boundary conditions.

> **ZH**  选择负平方根是为了使 G 为正。把式 (17) 与 (18) 代入式 (21b)，可以证明 A = 0。将此结果代入式 (21a) 会得到 G 的不定式；可用洛必达法则解决，结果为 A = 0 时 G = 1，从而验证了推导的内部一致性。在 $\theta_p$ = ±$\pi/2$ 处，A = 1、G = 0，这与物理边界条件相符。

> **EN**  In the case when shadowing occurs alone, G is derived from Eqs. (21) by replacing $\psi_p$ by $\theta_p$ and $\theta_p$ by $\psi_p$. When Eq. (19) is introduced into the thus-modified Eqs. (21), it follows that A = 0 and G = 1. At $\theta_p$ = −$\psi_p$, the values predicted by the original and modified forms of Eqs. (21) are identical. Thus, the internal consistency of the entire derivation is verified. The appropriate calculation formulas and their regions of application are summarized in Table I.

> **ZH**  当只发生阴影时，可由式 (21) 把 $\psi_p$ 换成 $\theta_p$、把 $\theta_p$ 换成 $\psi_p$ 得到 G。把式 (19) 代入这样修改后的式 (21)，可得 A = 0、G = 1。在 $\theta_p$ = −$\psi_p$ 处，式 (21) 的原始形式与修改形式所预言的值相同。至此，整个推导的内部一致性得到验证。相应的计算公式及其适用范围汇总于表 I。

**表 I 题注与内容 / Table I**

> **EN**  TABLE I. Calculation formulas for the geometrical attenuation factor $G(\psi_p,\theta_p)$.
>
> **ZH**  表 I　几何衰减因子 $G(\psi_p,\theta_p)$ 的计算公式。

| 入射角范围 $\psi_p$ | 反射角范围 $\theta_p$ | 公式 |
|---|---|---|
| $0 \le \psi_p \le \pi/4$ | $-\pi/2 \le \theta_p \le (\psi_p-\pi)/3$ | 式 (21) |
| $0 \le \psi_p \le \pi/4$ | $(\psi_p-\pi)/3 \le \theta_p \le (\psi_p+\pi)/3$ | $G(\psi_p,\theta_p)=1$ |
| $0 \le \psi_p \le \pi/4$ | $(\psi_p+\pi)/3 \le \theta_p \le \pi/2$ | 式 (21) |
| $\pi/4 < \psi_p \le \pi/2$ | $-\pi/2 \le \theta_p \le -\psi_p$ | 式 (21) |
| $\pi/4 < \psi_p \le \pi/2$ | $-\psi_p \le \theta_p \le 3\psi_p-\pi$ | 式 (21)，其中 $\psi_p$ 与 $\theta_p$ 互换 |
| $\pi/4 < \psi_p \le \pi/2$ | $3\psi_p-\pi \le \theta_p \le (\psi_p+\pi)/3$ | $G(\psi_p,\theta_p)=1$ |
| $\pi/4 < \psi_p \le \pi/2$ | $(\psi_p+\pi)/3 \le \theta_p \le \pi/2$ | 式 (21) |

> **EN**  It has been noted in the foregoing that G → 0 as $\theta_p$ → ±$\pi/2$. Eq. (13) for the bidirectional reflectance ratio contains the quantity $G/\cos\theta$. As $\theta_p$ → ±$\pi/2$, we see from Fig. 3(b) that the angle $\theta\to\pi/2$ and correspondingly, $\cos\theta$ approaches zero. It can be shown¹⁸ that $G/\cos\theta$ approaches a finite limit as $\theta\to\pi/2$, given by

> **ZH**  前文已注意到：当 $\theta_p$ → ±$\pi/2$ 时 G → 0。双向反射率比值式 (13) 中含有量 $G/\cos\theta$。当 $\theta_p$ → ±$\pi/2$ 时，由图 3(b) 可见角 $\theta\to\pi/2$，相应地 $\cos\theta$ 趋于零。可以证明¹⁸：当 $\theta\to\pi/2$ 时 $G/\cos\theta$ 趋于一个有限极限，即

$$
\lim_{\theta\to\pi/2}\left[\frac{G(\psi_p,\theta_p)}{\cos\theta}\right]
= \frac{2\cot\alpha}{\cos(\beta_2-\phi)} \tag{22}
$$

> **EN**  where $\beta_2$ is given in Eqs. (14).

> **ZH**  其中 $\beta_2$ 由式 (14) 给出。

---

## 预言的反射率分布 / PREDICTED REFLECTANCE DISTRIBUTIONS

> **EN**  Directional distributions calculated from the just-described model will now be presented and compared with those of experiment. The experimental results shown in Fig. 2 are representative of a larger body of data¹˒¹⁸ and display the significant characteristics for both metals and nonmetals. Consequently, the prediction of reflectance distributions compatible with Fig. 2 will be the goal of the following paragraphs.

> **ZH**  下面给出由上述模型计算出的方向分布，并与实验分布进行比较。图 2 所示的实验结果代表了更大一组数据¹˒¹⁸，体现了金属与非金属两者的重要特征。因此，下面几段的目标，是预言与图 2 相容的反射率分布。

> **EN**  The foregoing analysis of reflection leads to the bidirectional reflectance given by Eq. (13). Using $G(\psi,\psi)$ = 1, we find that Eq. (13) becomes

> **ZH**  上述反射分析给出了由式 (13) 表示的双向反射率。利用 $G(\psi,\psi)$ = 1，可得式 (13) 化为

$$
\frac{\rho(\psi;\theta,\phi)}{\rho(\psi;\psi,0^\circ)}
= \frac{\displaystyle
   g F(\psi',\hat{n})\,\frac{G(\psi_p,\theta_p)}{\cos\theta}\,
   \exp\left(-c^2\alpha^2\right) + \cos\psi}
  {\displaystyle g\left[F(\psi,\hat{n})/\cos\psi\right] + \cos\psi}
\tag{23}
$$

> **EN**  For a given angle of incidence $\psi$ and a given material, the only quantities dependent on the reflection angles are those appearing in the first term of the numerator, that is,

> **ZH**  对于给定的入射角 $\psi$ 与给定材料，唯一依赖于反射角的量，只是分子中的第一项，即

$$
F(\psi',\hat{n})\,\frac{G(\psi_p,\theta_p)}{\cos\theta}\,
\exp\left(-c^2\alpha^2\right) \tag{24}
$$

> **EN**  This factor is presumably responsible for the observed off-specular peaks, and its behavior will now be investigated in detail.

> **ZH**  这一因子想必就是观察到非镜面峰值的原因，下面详细考察它的行为。

> **EN**  The first ingredient of (24) is the Fresnel reflectance $F(\psi',\hat{n})$, which is shown in Fig. 6 for magnesium oxide and evaporated aluminum. The index of refraction $\hat{n}$ at wavelengths $\lambda$ = 0.5 μ and 4.0 μ was obtained from the literature.²⁴ Fig. 6 reveals that the shapes of the Fresnel reflectance curves for aluminum are quite different from those of magnesium oxide. Such differences of shape are commonly observed when Fresnel curves for metals and nonmetals are compared. Since off-specular peaks are observed for metals as well as for nonmetals, it may be concluded that the Fresnel reflectance $F(\psi',\hat{n})$ cannot, in itself, be the cause of the peaks.

> **ZH**  式 (24) 的第一个组成是 Fresnel 反射率 $F(\psi',\hat{n})$；图 6 给出了氧化镁与蒸镀铝的 Fresnel 反射率。波长 $\lambda$ = 0.5 μm 与 4.0 μm 处的折射率 $\hat{n}$ 取自文献。²⁴ 图 6 显示：铝的 Fresnel 反射率曲线形状与氧化镁很不相同。比较金属与非金属的 Fresnel 曲线时，这种形状差异是常见的。既然金属与非金属都观察到非镜面峰值，就可以得出结论：Fresnel 反射率 $F(\psi',\hat{n})$ 本身不可能是峰值产生的原因。

**图 6 题注 / Fig. 6 caption**

> **EN**  Fresnel reflectance.
>
> **ZH**  Fresnel 反射率（氧化镁与蒸发铝，$\lambda$ = 0.5 μ 与 4.0 μ）。

> **EN**  The third factor in (24), $\exp(-c^2\alpha^2)$, also cannot, in itself, cause the peaks. The exponential attains a maximum value of unity at the angle $\alpha = 0^\circ$, and is symmetric about that point. The angle $\alpha = 0^\circ$ corresponds to facets which lie parallel to the mean-surface plane and c determines the distribution of facet slopes about that plane. Moreover, $\alpha = 0^\circ$ corresponds to reflection in the specular-ray direction $\theta=\psi$. At angles away from $\alpha = 0^\circ$, the exponential is less than unity, and the product ($G/\cos\theta$) $\exp(-c^2\alpha^2)$ could cause off-specular peaks only if $G/\cos\theta$ displayed a suitable behavior.

> **ZH**  式 (24) 中的第三个因子 $\exp(-c^2\alpha^2)$ 本身也不能导致峰值。该指数函数在 $\alpha = 0^\circ$ 处取最大值 1，并且关于该点对称。角 $\alpha = 0^\circ$ 对应那些与平均表面平面平行的小面，c 则决定小面斜率围绕该平面的分布。此外，$\alpha = 0^\circ$ 对应镜面射线方向 $\theta=\psi$ 的反射。在偏离 $\alpha = 0^\circ$ 的角度上，指数小于 1；只有当 $G/\cos\theta$ 表现出合适的行为时，乘积 ($G/\cos\theta$)·$\exp(-c^2\alpha^2)$ 才可能引起非镜面峰值。

> **EN**  The quantity $G/\cos\theta$ must, therefore, be the key factor which causes Eq. (23) to attain values greater than unity. It is interesting to note that $G/\cos\theta$ is strictly geometrical in nature and independent of any arbitrary constants. Curves of $G(\psi,\theta)/\cos\theta$, as calculated from Eqs. (21), are presented in Fig. 7. The abscissa is the reflection angle $\theta$ and the curve parameter is the incidence angle $\psi$. Fig. 7 pertains to the plane of incidence such that $\psi_p$ and $\theta_p$ can be replaced by $\psi$ and $\theta$, respectively. Similar curves for a range of azimuthal angles $\phi$ are presented later.

> **ZH**  因此，$G/\cos\theta$ 必定是使式 (23) 取值大于 1 的关键因子。有趣的是，$G/\cos\theta$ 完全是几何量，不依赖于任何任意常数。由式 (21) 算出的 $G(\psi,\theta)/\cos\theta$ 曲线见图 7。横坐标是反射角 $\theta$，曲线参数是入射角 $\psi$。图 7 对应入射面内情形，此时 $\psi_p$ 与 $\theta_p$ 可分别用 $\psi$ 与 $\theta$ 代替。后面还会给出不同方位角 $\phi$ 下的类似曲线。

> **EN**  The striking feature of the results displayed in Fig. 7 is the great increase of $G/\cos\theta$ as $\theta$ approaches +90°. This increase is accentuated with increasing incidence angle $\psi$. Such an increase is necessary for the occurrence of off-specular peaks. The curves also exhibit local maxima at negative $\theta$-values. These are quite similar to the local maxima shown by the experimental results for aluminum in Fig. 2(a) for $\psi = 45^\circ$, 60°, and 75°. It is thus evident that the quantity $G/\cos\theta$, as formulated here, possesses a dependence on $\psi$ and $\theta$ which is suggestive of the experimental data.

> **ZH**  图 7 结果中最引人注目的特征是：当 $\theta$ 趋近 +90° 时，$G/\cos\theta$ 大幅增加；而且这种增加随入射角 $\psi$ 增大而更加显著。这种增加正是产生非镜面峰值所必需的。这些曲线在负 $\theta$ 值处还表现出局部极大值，与图 2(a) 中铝的实验结果在 $\psi = 45^\circ$、60°、75° 时的局部极大值颇为相似。由此可见，这里导出的量 $G/\cos\theta$ 对 $\psi$ 与 $\theta$ 的依赖关系，与实验数据所暗示的趋势一致。

**图 7 题注 / Fig. 7 caption**

> **EN**  The factor $G(\psi,\theta)/\cos\theta$ in the plane of incidence for various incidence angles $\psi$.
>
> **ZH**  入射面内的因子 $G(\psi,\theta)/\cos\theta$，对应不同入射角 $\psi$。

> **EN**  The application of the multiplicative exponential factor of expression (24) will now be discussed. In working graphs, the function [$G(\psi,\theta)/\cos\theta$] $\exp(-c^2\alpha^2)$ was plotted for values of the parameter c ranging from 0.01 to 0.20. The resulting curves were appraised on the basis of how well they predicted the growth of the off-specular peaks shown in Fig. 2. A value of c = 0.05 was judged best, although a change of c by ±0.01 does not appreciably alter the distributions. The appropriate value of c may well be different for other materials and other surface roughnesses. However, the foregoing choice of c = 0.05 is substantiated by experimentally-determined values of 0.035 and 0.046 reported for ground glass surfaces.²³

> **ZH**  接下来讨论式 (24) 中乘性指数因子的作用。在计算图中，对参数 c 从 0.01 到 0.20 取值，画出函数 [$G(\psi,\theta)/\cos\theta$]·$\exp(-c^2\alpha^2)$。然后根据这些曲线对图 2 中非镜面峰值增长的预言程度来评价。判断 c = 0.05 为最佳；c 变化 ±0.01 对分布的影响并不明显。对其他材料和表面粗糙度，合适的 c 值可能不同。不过，上述 c = 0.05 的选择得到了磨砂玻璃表面对应实验值 0.035 与 0.046 的支持。²³

> **EN**  The bidirectional reflectance ratio expressed by Eq. (23) was then evaluated for various g values with the Fresnel reflectance $F(\psi',\hat{n})$ set equal to unity. This avoids having to introduce the material properties of the surface. In order that the level of the calculated curves agree with the experimental curves for both materials in Fig. 2 when $\psi = 75^\circ$, a value of g = 2/3 was selected. The predictions of Eq. (23) corresponding to c = 0.05, g = 2/3 and F = 1 are shown in Fig. 8.

> **ZH**  随后，在令 Fresnel 反射率 $F(\psi',\hat{n})$ = 1 的情况下，对不同的 g 值计算由式 (23) 表示的双向反射率比值。这样做就不必引入表面的材料属性。为使计算曲线在 $\psi = 75^\circ$ 时的幅值与图 2 中两种材料的实验曲线一致，选取 g = 2/3。对应 c = 0.05、g = 2/3 与 F = 1 的式 (23) 预言结果见图 8。

**图 8 题注 / Fig. 8 caption**

> **EN**  Bidirectional reflectance distributions in the plane of incidence for various incidence angles $\psi$ as calculated from Eq. (23). $F(\psi',\hat{n})$ = 1, c = 0.05, and g = 2/3.
>
> **ZH**  由式 (23) 计算得到的入射面内双向反射率分布，对应不同入射角 $\psi$。取 $F(\psi',\hat{n})$ = 1、c = 0.05、g = 2/3。

> **EN**  The calculated distributions pictured in Fig. 8 closely resemble the experimental curves in Fig. 2. The curves in Fig. 8, however, exhibit neither the sharp drop-off at large positive $\theta$-values (beyond the off-specular peak) nor the local maxima at negative $\theta$-values that are shown by the experimental curves for aluminum. The former deficiency is attributable to idealizations in the model used for the masking–shadowing effect, while the latter can be attributed to the assumed gaussian facet-slope distribution.

> **ZH**  图 8 所示的计算分布与图 2 的实验曲线相当接近。不过，图 8 的曲线既没有表现出铝实验曲线在较大正 $\theta$ 值处（非镜面峰值之后）的陡峭下降，也没有表现出负 $\theta$ 值处的局部极大值。前一个缺陷应归因于遮蔽–阴影模型中所用的理想化假设，后一个缺陷则归因于所假设的高斯小面斜率分布。

> **EN**  It can be shown that a modified gaussian distribution which tends toward a constant value rather than to zero as $\alpha$ increases would permit the back peaks of Fig. 7 to persist in a presentation similar to Fig. 8. Such a modification did not appear to have a firm justification and was not pursued further.

> **ZH**  可以证明，若把小面斜率分布改成当 $\alpha$ 增大时趋于常数、而不是趋于零的“修正高斯分布”，就能让图 7 中的“背峰”在类似图 8 的图示中保留下来。不过这种修改似乎缺乏充分依据，因此没有继续研究。

> **EN**  Fig. 9 shows the effect of introducing the appropriate Fresnel reflectance into Eq. (23). New constants g were chosen so that g·F($\psi = 75^\circ,\hat{n}$) ≈ 2/3 for the two materials (a g value of 2/3 had been used in Fig. 8.) The Fresnel reflectance curve for aluminum does not vary significantly throughout its angular range, but the Fresnel curve for magnesium oxide varies considerably. Consequently, the curves in Figs. 8 and 9(a) differ only slightly, while the curves in Figs. 8 and 9(b) show significant differences. Indeed, in the latter, the magnitudes of the off-specular peaks and the values at $\theta = 0^\circ$ are now in better accord with experiment.

> **ZH**  图 9 展示了把适当的 Fresnel 反射率引入式 (23) 后的效果。对两种材料，选取新的常数 g，使得 g·F($\psi = 75^\circ,\hat{n}$) ≈ 2/3（图 8 中曾取 g = 2/3）。铝的 Fresnel 反射率曲线在其整个角度范围内变化不大，而氧化镁的 Fresnel 曲线变化相当大。因此，图 8 与图 9(a) 的曲线只有轻微差别，而图 8 与图 9(b) 的曲线则差异显著。实际上，在后一个情形中，非镜面峰值的大小以及 $\theta = 0^\circ$ 处的取值，此时与实验吻合得更好。

**图 9 题注 / Fig. 9 caption**

> **EN**  Predicted bidirectional reflectance distributions corresponding to the experimental distributions in Fig. 2. Calculated from Eq. (23) with c = 0.05 and $F(\psi',\hat{n})$ evaluated at $\lambda$ = 0.5 μ. (a) Aluminum, g = 2/3. (b) Magnesium oxide, g = 2.
>
> **ZH**  与图 2 实验分布相对应的预言双向反射率分布。由式 (23) 计算，取 c = 0.05，$F(\psi',\hat{n})$ 按 $\lambda$ = 0.5 μm 取值。(a) 铝，g = 2/3；(b) 氧化镁，g = 2。

> **EN**  The over-all agreement between the corresponding curves of Figs. 2 and 9 lends strong support to the general validity of the present analytical model for $\sigma_m/\lambda$ > 1. As $\sigma_m/\lambda$ decreases to values less than unity, the approach to specular reflection must be explained by a model based on physical optics.

> **ZH**  图 2 与图 9 中对应曲线之间的总体吻合，有力地支持了本文解析模型在 $\sigma_m/\lambda$ > 1 时的一般有效性。而当 $\sigma_m/\lambda$ 减小到小于 1 时，向镜面反射的过渡就必须用基于物理光学的模型来解释。

> **EN**  For the sake of completeness, the factor $G(\psi_p,\theta_p)$/$\cos\theta$ and the relative bidirectional reflectance of Eq. (23) were evaluated for various azimuthal angles $\phi$ out of the plane of incidence. For this purpose, c = 0.05, g = 2/3, and F = 1. The results are presented in Figs. 10 and 11 for three incidence angles, $\psi = 30^\circ$, 60°, and 75°. These figures display the transition between results for $\phi = 0^\circ$ and $\phi = 180^\circ$ that have already been presented in Figs. 7 and 8. It is evident that for each incidence angle $\psi$, a smooth transition of angular distributions takes place as $\phi$ ranges from 0° to 180°. These figures thus illustrate the diminution of the off-specular peaks as the azimuthal orientation departs more and more from $\phi = 0^\circ$.

> **ZH**  为完整起见，还计算了入射面之外不同方位角 $\phi$ 下的因子 $G(\psi_p,\theta_p)$/$\cos\theta$ 以及式 (23) 的相对双向反射率。为此取 c = 0.05、g = 2/3、F = 1。结果在图 10 与图 11 中给出，对应三个入射角 $\psi = 30^\circ$、60°、75°。这些图展示了此前在图 7 与图 8 中已给出的 $\phi = 0^\circ$ 与 $\phi = 180^\circ$ 结果之间的过渡。可以明显看出：对每个入射角 $\psi$，当 $\phi$ 从 0° 变到 180° 时，角分布都发生平滑过渡。因此这些图说明：随着方位取向越来越偏离 $\phi = 0^\circ$，非镜面峰值逐渐减弱。

**图 10 题注 / Fig. 10 caption**

> **EN**  The factor $G(\psi_p,\theta_p)$/$\cos\theta$ for various azimuthal angles $\phi$. (a) $\psi = 30^\circ$. (b) $\psi = 60^\circ$. (c) $\psi = 75^\circ$.
>
> **ZH**  因子 $G(\psi_p,\theta_p)$/$\cos\theta$，对应不同方位角 $\phi$。(a) $\psi = 30^\circ$；(b) $\psi = 60^\circ$；(c) $\psi = 75^\circ$。

**图 11 题注 / Fig. 11 caption**

> **EN**  Bidirectional reflectance distributions for various azimuthal angles $\phi$ as predicted by Eq. (23). $F(\psi',\hat{n})$ = 1, c = 0.05, and g = 2/3. (a) $\psi = 30^\circ$. (b) $\psi = 60^\circ$. (c) $\psi = 75^\circ$.
>
> **ZH**  由式 (23) 预言的、对应不同方位角 $\phi$ 的双向反射率分布。取 $F(\psi',\hat{n})$ = 1、c = 0.05、g = 2/3。(a) $\psi = 30^\circ$；(b) $\psi = 60^\circ$；(c) $\psi = 75^\circ$。

---

## 结语 / CONCLUDING REMARKS

> **EN**  An analytical model for reflection by roughened surfaces has been proposed and evaluated. The model pictures the surface as consisting of small randomly-disposed mirror-like facets. Specular reflection from these facets plus a diffuse component due to multiple reflections and/or internal scattering are assumed to be the basic mechanisms of reflection. The effects of shadowing and masking of facets by adjacent facets are included. The analysis employs only geometrical optics and applies when the surface roughness-to-wavelength ratio ($\sigma_m/\lambda$) is greater than unity. The mathematical formulation of these processes leads to Eq. (23) for the angular distribution of the bidirectional reflectance ratio. This relation predicts off-specular peaks which emerge as the angle of incidence is increased. The analytical predictions are in very good agreement with experimentally determined angular distributions for both metal and nonmetal surfaces.

> **ZH**  本文提出并评价了一个用于粗糙表面反射的解析模型。该模型把表面描述为大量随机分布的镜面小面；基本反射机制设为两类：这些小面的镜面反射，以及由多次反射和／或内部散射产生的漫反射分量。分析计入了相邻小面对彼此的阴影与遮蔽效应。分析只采用几何光学，适用于表面粗糙度与波长之比（$\sigma_m/\lambda$）大于 1 的情形。对这些过程进行数学表述，得到关于双向反射率比值角分布的式 (23)。该关系式预言了随入射角增大而出现的非镜面峰值。解析预言与金属、非金属表面实验测定的角分布都吻合得很好。

> **EN**  The model thus affords an explanation for the off-specular peak phenomenon in terms of the mirror-like surface facets. Specular reflection from these facets causes the radiance of the reflected flux to increase markedly with increasing zenith angles of reflection (measured relative to the mean-surface plane). This great reflected radiance is attenuated at near-grazing reflection angles by masking and shadowing of facets by adjacent facets. The net result of these processes is to cause off-specular peaks such as those observed experimentally.

> **ZH**  因此，该模型用镜面小面解释了非镜面峰值现象：这些小面的镜面反射使反射通量的辐射亮度随反射天顶角（相对平均表面平面量度）增大而显著增加；而在接近掠射的反射角处，这种很大的反射辐射亮度又会被相邻小面间的遮蔽与阴影所衰减。这些过程的净效果，就是产生实验中所观察到的那种非镜面峰值。

**脚注（后半部分引用）**

22. S. Flügge 编，*Handbuch der Physik*（Springer-Verlag, Berlin, 1928），Vol. 20, pp. 240–250。
23. W. A. Rense, J. Opt. Soc. Am. 40, 55 (1950)。
24. *American Institute of Physics Handbook*（McGraw-Hill Book Co., New York, 1963），第二版，pp. 6–12 与 6–107。

---

## 译者注与阅读提示

### 1. 这篇论文在 PBR 史上的位置

- 本文给出了**微表面模型的两个核心部件**：小面斜率分布 $P(\alpha)$（后演化成 D 项）与几何衰减因子 $G(\psi_p,\theta_p)$（即后来的 G 项），并用“镜面小面 + 漫反射”的分解解释了实测反射率曲线。
- 本文的 G 是**完全几何量**：只依赖 $\psi_p$、$\theta_p$ 与 V 形槽近似，不含任何材料参数——这一点后来被 Cook–Torrance（1981/1982）直接继承，成为“F·D·G/(4·$\cos\theta$_i·$\cos\theta$_o)”里的 G。
- 公式 (11) 与 (13) 已经非常接近现代的微表面 BRDF：只是这里的 $P(\alpha)$ 用高斯分布，而 Cook–Torrance 改用 Beckmann 分布、并补上了 F 的完整 Fresnel 形式与更细的几何因子。

### 2. 读这篇时值得盯住的几个点

1. **G 的推导假设**（V 形槽、单次反射、多次反射完全漫射）——这就是后来所有“G 只是近似”的起点；
2. **式 (14) 的球面三角关系**——现代渲染里用不到这组角，但它是“把半球方向映射到小面局部坐标系”的最原始版本；
3. **为什么 (13) 的比值在 $\theta$ → 90° 时有限**——由式 (22) 的极限保证；这直接关系到高光在掠射角处的行为；
4. **$F(\psi',\hat{n})$ 与 $G/\cos\theta$ 的乘积**——正是这一乘积在掠射附近的增长，产生了非镜面峰值（论文的物理解释）。

### 3. 后续阅读（库里可直接打开）

- Blinn 1977（[链接](../papers/01-real-time-rendering/07-materials-brdf/1977%20-%20Models%20of%20Light%20Reflection%20for%20Computer%20Synthesized%20Pictures%20%28SIGGRAPH%29.pdf)）：把本文的 G 与 D 引入图形学并简化为 Blinn-Phong；
- Cook & Torrance 1981/1982（[1981 SIGGRAPH 版](../papers/01-real-time-rendering/07-materials-brdf/1981%20-%20A%20Reflectance%20Model%20for%20Computer%20Graphics%20%28SIGGRAPH%29.pdf)、[1982 ACM 版](../papers/01-real-time-rendering/07-materials-brdf/1982%20-%20A%20Reflectance%20Model%20for%20Computer%20Graphics%20%28ACM%29.pdf)）：直接用本文的 G 构造了第一个“物理化”的计算机图形学 BRDF；
- Walter et al. 2007（[链接](../papers/01-real-time-rendering/07-materials-brdf/2007%20-%20Microfacet%20Models%20for%20Refraction%20through%20Rough%20Surfaces%20%28Eurographics%29.pdf)）：GGX/Smith 版本，今天的 glTF PBR 用的就是这一支；
- Heitz 2014（[链接](../papers/01-real-time-rendering/01-shadows/2014%20-%20Understanding%20the%20Masking-Shadowing%20Function%20in%20Microfacet-Based%20BRDFs%20%28JCGT%29.pdf)）：G 项的现代统一理解，读完再看本文的 G 会有“原来如此”的感觉。

### 4. 符号对照表

| 符号 | 含义 |
|---|---|
| $\psi$ | 入射天顶角（从表面法线量起） |
| $\theta$ | 反射天顶角 |
| $\phi$ | 相对入射面的方位角 |
| $\psi'$ | 相对于小面法线的入射角 |
| $\theta'$ | 相对于小面法线的反射角（= $\psi'$） |
| $\alpha$ | 小面法线与平均表面法线的夹角 |
| $\psi_p,\theta_p$ | $\psi$、$\theta$ 在“小面法线—表面法线”平面上的投影角 |
| $P(\alpha)$ | 小面法线落在 $d\omega'$ 内的概率密度（斜率分布） |
| $G(\psi_p,\theta_p)$ | 几何衰减因子（遮蔽 + 阴影） |
| $F(\psi',\hat{n})$ | Fresnel 反射率 |
| $\hat{n} = n - ik$ | 复折射率 |
| $\sigma_m$ | 表面均方根粗糙度 |
| $\lambda$ | 波长 |
| $\rho$ | 双向反射率 |
| g | 镜面分量与漫反射分量的相对权重（可调常数） |
| a, b, c | 漫反射强度、斜率分布幅值与宽度常数 |
| f | 单个小面的面积 |
| $dA$ | 表面元 |
| $d\omega_i,d\omega_r$ | 入射/反射立体角 |
| m, l, n | V 形槽三角形中的长度（见式 (20)） |
| A | 式 (21b) 定义的中间量 |

### 5. 校对说明

- 式 (21b) 的分母按原文页面图像抄录；OCR 曾把它识别为“cos[$\theta_p$ − $\theta_p$]”，实际应为 cos($\theta_p$ − $\psi_p$)。
- 式 (22) 的极限按页面图像为 2 cot $\alpha$ / cos($\beta_2$ − $\phi$)；其中 $\beta_2$ 见式 (14)。
- 图 9 的图注在部分扫描件中“g=1”为 OCR 误读，正确值为：铝 g = 2/3，氧化镁 g = 2（与正文“g·F($\psi$=75°, $\hat{n}$) ≈ 2/3”一致）。
- 原文的脚注编号与正文引用保持原样；译文中的“引文 N”均指原文脚注 N。

---

*译文由本地论文库整理，原文 PDF：`papers/01-real-time-rendering/07-materials-brdf/1967 - Theory for Off-Specular Reflection from Roughened Surfaces (Paper).pdf`。如发现术语或公式细节需要调整，告诉我具体段落即可。*
