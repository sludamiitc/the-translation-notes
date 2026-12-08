# Understanding the Masking-Shadowing Function in Microfacet-Based BRDFs（理解基于微表面的 BRDF 中的遮蔽-阴影函数）

**作者：** Eric Heitz（INRIA; CNRS; Univ. Grenoble Alpes）

**出处：** *Journal of Computer Graphics Techniques*, Vol. 3, No. 2, 2014, 48–107, http://jcgt.org（ISSN 2331-7418）

> 说明：本文为英文原文的完整中文翻译。节号、公式编号、图表编号与原文一致；显示公式用 LaTeX 表示并保留原编号；参考文献列表保留英文原貌。

<!-- 源 PDF 页 1 -->

## Abstract（摘要）

我们对基于微表面的 BRDF 中的遮蔽-阴影函数（masking-shadowing function，又称几何衰减因子，geometric attenuation factor）给出一种新的阐述，并回答关于其应用的若干常见问题。我们的主要动机是为微表面模型中的应用定义一个正确的（由几何决定的）、物理上合理的（physically based）遮蔽函数，并明确该函数应当具备的性质。事实上，文献中经常给出若干不同的遮蔽函数，而做出正确选择并不总是显而易见的。我们首先证明，物理上合理的遮蔽函数受到可见微表面在出射方向上的投影面积的约束。我们利用这一性质导出微表面的可见法线分布（distribution of visible normals），其归一化因子正是遮蔽函数。随后我们展示基于微表面的 BRDF 的常见形式如何由该分布产生。其结果是，遮蔽函数与基于微表面的 BRDF 的正确归一化相关联。然而，尽管正确的遮蔽函数满足这些归一化约束，其显式形式只能在给定微表面轮廓（microsurface profile）时才能确定。我们的推导强调，在各自微表面轮廓的假设下，Smith 函数与 V 形腔（V-cavity）遮蔽函数都是正确的。然而我们表明，V 形腔微表面得到的结果忽略了遮挡（occlusion）效应，使其类似于法线贴图（normal map）而不是位移贴图（displacement map）的着色。这一观察解释了为什么 V 形腔模型在掠射视角下会产生不正确的高光（glossy highlights）。我们还回顾了其他常见的遮蔽函数，它们没有与之关联的微表面轮廓，因此不是物理上合理的。从这些观察中获得的洞见推动了微表面理论领域的新研究方向。例如，我们证明遮蔽函数具有拉伸不变性（stretch invariant），并展示如何利用这一性质以直接的方式推导各向异性微表面的遮蔽函数。我们还讨论了未来的工作，例如将微表面上的多次散射（multiple scattering）纳入 BRDF 模型。

<!-- 源 PDF 页 2 -->

## 1 Introduction（引言）

微表面理论最初是在光学物理领域发展起来的，用于研究统计表面（statistical surfaces）上的散射 [Beckmann and Spizzichino 1963]。在图形学社区中，我们用它推导物理上合理的双向反射分布函数（bidirectional reflectance distribution function，BRDF）[Cook and Torrance 1982; Oren and Nayar 1994; Walter et al. 2007]，这些函数广泛应用于实时渲染与影视制作渲染。如今，微表面理论已成为计算机图形学中的基础背景课题。例如，过去两年 SIGGRAPH 的基于物理渲染课程都以微表面理论导论开篇 [McAuley et al. 2012; McAuley et al. 2013]，其目标是给出源自底层物理的主要直觉。该课程还讨论了其他考量，例如面向艺术指导的灵活性与计算效率。微表面是一个持续发展的领域，因为基于微表面的 BRDF 中不同组件的组合提供了广泛的可能性。因此，为每个组件做出正确选择往往并不显然，而根据我们的经验，这也是该领域中常见的困惑来源。

### What This Document Is About（本文讲什么）

本文旨在提供新的洞见，并回答关于基于微表面的 BRDF 中遮蔽-阴影函数选取的长期存在的问题。这些问题在综述小节 2.5、3.6 和 4.4 中给出回答。实现者可以直接跳到这些小节。文档的其余部分面向希望培养对微表面理论的直觉并加深理解的读者。

### What This Document Is Not About（本文不涉及什么）

我们不引入新的 BRDF 模型，只讨论常用的模型。我们并不建议读者在模型之间做取舍；我们的目标是提供关于这些模型的背景知识，帮助理解它们从何而来、在做什么，以及我们可以期待什么。我们不回顾它们在具体渲染技术中的实现或用法（因为它们在计算机图形学社区中已被使用），而是聚焦于理解它们的物理性质。

### On The Meaning Of "Physically Based" Regarding Microfacet Models（微表面模型语境下“基于物理”的含义）

物理模型是对一个系统或物理现象的简化表示，它使人们能够分析、解释该系统或现象，并对其行为做出预测。

在微表面理论中，被研究的模型在宏观尺度上是一个平坦的几何表面，其界面在微观尺度上是粗糙的，并由微表面单元（microfacets）构成。这种表示用于解释和预测发生在几何表面界面处的散射事件，即与几何表面相交的光如何被反射并散射到其他方向。

<!-- 源 PDF 页 3 -->

一个有意义的微表面模型由两部分描述：法线分布（distribution of normals），用于建模微表面单元在统计上如何取向；以及微表面轮廓，用于建模微表面单元在微表面上如何组织。其方程由这种有意义的微表面模型推导得到的微表面 BRDF 之所以被称为“基于物理的”，正是因为它们基于一个微表面模型。反之，如果不存在可以推导出该 BRDF 方程的微表面模型，那么它就不是“基于物理的”微表面模型。遮蔽函数与阴影函数是微表面 BRDF 的组成部分。它们给出微表面单元在出射方向（遮蔽，masking）或入射方向（阴影，shadowing）上可见的概率。与 BRDF 一样，微表面的遮蔽与阴影函数只有在由微表面模型推导而来时，才能被称为“基于物理的”。

在本文中，我们解释微表面模型如何被形式化地描述，以及如何由它们推导出物理上合理的遮蔽与阴影函数。我们还展示这如何导向相应物理上合理的 BRDF 的推导。然而应当注意，微表面模型就是模型而已。它们总是基于关于微表面光学行为的某些假设，例如仅考虑几何光学、完美镜面反射或漫反射、不考虑多次散射等。因此需要牢记，称它们为“基于物理的”并不意味着它们能精确预测真实物理表面的测量结果。当这些假设不成立时，与测量数据相比，经验模型有时甚至可能比数学上严谨的“基于物理”模型更准确。

### Ideas and Organization（思想与组织结构）

本文提出的思想深受三项先前工作的启发：

- Smith [1967] 遮蔽函数是计算机图形学文献中最著名的遮蔽函数之一。然而鲜为人知的是，Smith 在其文章末尾指出，他的函数具有保证可见投影面积守恒的性质，而这正是一个正确的遮蔽函数所应具备的性质。
- Ashikhmin 等人 [2000] 也观察到，可见投影面积是一个从几何表面到微表面保持守恒的量。他们利用这一知识推导出正确遮蔽项的一般方程，该方程保证正确的归一化与能量守恒。这样做时，他们实际上在不知不觉中重新发明了 Smith 遮蔽函数。的确，他们的遮蔽项以积分形式给出，并未推导出闭式解；他们改用数值方法预先计算，并存储在一张查找表中。
- Ross 等人 [2005] 提出了一项关于海面反射率的研究。他们用高斯粗糙表面（Beckmann 分布）对海面建模，

<!-- 源 PDF 页 4 -->

并计算了一个纳入 Smith 遮蔽与阴影函数的归一化 BRDF。在推导过程中他们观察到，在高斯表面上，BRDF 的归一化系数与 Smith 遮蔽函数的表达式相似并可相互抵消。他们指出这一性质在计算上很方便，但没有给出为何会（或必然会）出现这种情况的物理解释。

在本文中，我们提出一个统一的微表面框架，其中上述所有先前结果（从遮蔽函数到整个 BRDF）都直接由可见投影面积的守恒推导得到。

在第 2 节中，我们引入微表面统计量，并推导正确遮蔽函数所满足的可见投影面积守恒方程。

在第 3 节中，我们引入可见法线分布，并展示常见的 BRDF 模型如何由该分布推导得到。微表面 BRDF 之所以需要阴影，是因为它们只建模微表面上发生的第一次散射事件。常见的微表面 BRDF 不建模多次散射，因此没有归一化，即它们的积分并不精确等于 1（即使它们建模的是完美反射表面）。从这一观察出发，我们提出一种归一化检验——称为“弱白炉检验”（Weak White Furnace Test）——即使常见的基于微表面的 BRDF 只建模第一次散射事件，也可用它验证其设计是否良好。

在第 4 节中，我们用 Smith 与 V 形腔微表面轮廓对前面各节推导的方程进行实例化，并比较各自 BRDF 的性质。尽管我们的推导并未给出新结果，但它们强调这些结果是精确的而非近似的，并展示了遮蔽如何与任意随机表面上的可见投影面积概念相联系。我们还回顾了其他常见的遮蔽函数，它们并非由微表面模型推导而来，因此既不精确也非物理上合理。

在第 5 节中，我们首次证明遮蔽函数的拉伸不变性质。我们展示如何利用它轻松推导若干各向异性法线分布的遮蔽函数。这便于将先前若干结果推广到各向异性情形。

在第 6 节中，我们讨论用于阴影的 Smith 遮蔽函数的性质，并回顾若干处理不同类型相关性的遮蔽-阴影模型。

最后，在第 7 节中，我们讨论当前微表面框架的一些局限，并基于本次研究获得的洞见提出有前景的未来工作方向。

<!-- 源 PDF 页 5 -->

**表 1. 数学记号（Mathematical notation）**

| 记号 | 含义 |
|---|---|
| $\Omega$ | 球面域（4π 球面度） |
| $(\theta,\phi)$ | 球坐标：$\omega=(\cos\phi\sin\theta,\sin\phi\sin\theta,\cos\theta)$ |
| $\omega_o=(x_o,y_o,z_o)$ | 出射方向 |
| $\omega_i=(x_i,y_i,z_i)$ | 入射方向 |
| $\omega_h=\frac{\omega_o+\omega_i}{\lVert\omega_o+\omega_i\rVert}$ | 半向量 |
| $\mathcal{G}$ | 几何表面 |
| $\omega_g=(0,0,1)$ | 几何法线 |
| $\mathcal{M}$ | 微表面 |
| $p_m$ | 微表面点 |
| $\omega_m=(x_m,y_m,z_m)$ | 微表面法线 |
| $\omega_1\cdot\omega_2$ | 点积 |
| $\lvert\omega_1\cdot\omega_2\rvert$ | 点积的绝对值 |
| $\langle\omega_1,\omega_2\rangle$ | 截断点积：若 $\omega_1\cdot\omega_2<0$ 则为 0 |
| $\chi^+(a)$ | Heaviside 函数：若 $a>0$ 为 1，若 $a\le 0$ 为 0 |
| $\delta(a)$ | Dirac delta 分布：$\int_{-\infty}^{+\infty}\delta(a)\,da=1$ |

**表 2. 物理量及对应单位（Physical quantities and the associated units）**

| 记号 | 含义 | 单位 |
|---|---|---|
| $L(\omega_o)$ | 方向 $\omega_o$ 上的辐射亮度 | W/sr/m² |
| $L(\omega_o,p_m)$ | 点 $p_m$ 处方向 $\omega_o$ 上的辐射亮度 | W/sr/m² |
| $L(\omega_o,\mathcal{M})$ | 微表面 $\mathcal{M}$ 上方向 $\omega_o$ 的辐射亮度 | W/sr/m² |
| $\rho(\omega_o,\omega_i)$ | BRDF | 1/sr |
| $\rho_{\mathcal{M}}(\omega_o,\omega_i,\omega_z)$ | 法线 $\omega_m$ 的微 BRDF | 1/sr |
| $D(\omega_m)$ | 法线分布 | m²/sr |
| $D_{\omega_o}(\omega_m)$ | 从 $\omega_o$ 出发的可见法线分布 | 1/sr |
| $G_1(\omega_o,p_m)$ | 点 $p_m$ 处的空间遮蔽函数（二值） | - |
| $G_1(\omega_i,p_m)$ | 点 $p_m$ 处的空间阴影函数（二值） | - |
| $G_2(\omega_o,\omega_i,p_m)$ | 点 $p_m$ 处的空间遮蔽-阴影函数（二值） | - |
| $G_1(\omega_o,\omega_m)$ | 法线 $\omega_m$ 的统计遮蔽函数（取值 $[0,1]$） | - |
| $G_1(\omega_i,\omega_m)$ | 法线 $\omega_m$ 的统计阴影函数（取值 $[0,1]$） | - |
| $G_2(\omega_o,\omega_i,\omega_m)$ | 法线 $\omega_m$ 的统计遮蔽-阴影函数（取值 $[0,1]$） | - |

*注：表中“-”表示无量纲量。*

<!-- 源 PDF 页 6 -->

## 2 Derivation of the Masking Function（遮蔽函数的推导）

本节中，我们遵循 Ashikhmin 等人 [2000] 的思路，展示如何利用微表面的投影面积对物理上合理的遮蔽函数施加约束。我们首先定义投影面积的概念（2.1），并说明它对辐射亮度的度量为何至关重要。然后定义微表面理论的统计框架（2.2）。投影面积的守恒（2.3）给出一个新的微表面方程，我们用它约束遮蔽函数（2.4）。这一约束与微表面轮廓的选择相结合，便导出了物理上合理的遮蔽函数。

### 2.1 Measuring Radiance on a Surface（在表面上度量辐射亮度）

**图 1. 表面 $\mathcal{M}$ 的出射辐射亮度是表面上各点辐射亮度的平均值，按其朝出射方向的投影面积占比加权。**

辐射亮度（radiance）是从单位立体角穿过单位面积传输的能量密度，单位为瓦特每球面度每平方米（W/sr/m²）。给定表面 $\mathcal{M}$ 在方向 $\omega_o$ 上的出射辐射亮度 $L(\omega_o,\mathcal{M})$，是表面上以 $p_m$ 为中心的各面元的辐射亮度 $L(\omega_o,p_m)$ 的积分；这些辐射亮度沿出射方向 $\omega_o$ 度量，并按其在该出射方向上观察到的投影面积加权（如图 1 所示）：

$$
L(\omega_o,\mathcal{M}) = \frac{\displaystyle\int_{\mathcal{M}} \text{projected area}(p_m)\, L(\omega_o,p_m)\, dp_m}{\displaystyle\int_{\mathcal{M}} \text{projected area}(p_m)\, dp_m}.
\tag{1}
$$

每个表面点在出射方向上的投影面积是一个依赖视角的加权因子，而积分 $\int_{\mathcal{M}} \text{projected area}(p_m)\, dp_m$ 是投影面积占比的归一化系数。注意，该归一化系数使整个表达式具有辐射亮度单位；若没有它，结果的分母就会缺少面积单位。

在后续各节中我们将看到，按照微表面理论，微表面单元同样按其投影面积加权，而遮蔽函数（或几何衰减因子）正是能量守恒所需的归一化项。

<!-- 源 PDF 页 7 -->

### 2.2 Microfacet Statistics（微表面统计）

我们考虑表面的一个平面区域，称之为“几何表面”$\mathcal{G}$，按约定其面积为 1 m²：$\int_{\mathcal{G}} dp_g = 1\,\text{m}^2$。微表面模型假定真实表面以微表面单元集合的形式偏离该平面，我们称该集合为“微表面”$\mathcal{M}$。确切地说：若 $\omega_g$ 是几何体 $\mathcal{G}$ 的法线，则 $\mathcal{M}$ 是沿 $\omega_g$ 投影到 $\mathcal{G}$ 上的微表面点集合。微表面 $\mathcal{M}$ 上的每个点 $p_m$ 都有一个法线向量 $\omega_m(p_m)$，即 $\omega_m : \mathcal{M}\to\Omega$ 是从微表面上的点到该点处表面法线向量的函数。我们将该向量的三个坐标记为 $(x_m,y_m,z_m)$。

**图 2. 几何表面与微表面。**

微表面理论是关于微表面散射特性的统计模型。因此，对此研究而言，写统计方程比写空间方程更方便。在微表面理论中，统计量定义在法线空间中，即球面域 $\Omega$。

**The Distribution of Normals（法线分布）**

为了把微表面上的积分与球面上的积分联系起来——即从空间积分转换为统计积分——我们需要一个在切换定义域时度量面积变化的工具。法线分布（distribution of normals）¹ 提供了这一工具。它用平方米每球面度（m²/sr）表示，定义为

$$
D(\omega) = \int_{\mathcal{M}} \delta_\omega(\omega_m(p_m))\, dp_m,
\tag{2}
$$

其中 Dirac delta 分布的单位是 1/sr，即其自变量单位的倒数。考虑单位球面上的某个区域 $\Omega'\subset\Omega$。再考虑微表面的子集 $\mathcal{M}'\subset\mathcal{M}$，它包含所有法线 $\omega_m(p_m)$ 属于 $\Omega'$ 的点 $p_m\in\mathcal{M}$，使得

$$
p_m\in\mathcal{M}' \iff \omega_m(p_m)\in\Omega'.
\tag{3}
$$

法线分布具有这样的性质：它在单位球面任意区域 $\Omega'\subset\Omega$ 上的积分，给出法线位于 $\Omega'$ 中的所有点构成的集合 $\mathcal{M}'\subset\mathcal{M}$ 的面积：

<!-- 源 PDF 页 8 -->

$$
\int_{\mathcal{M}'} dp_m = \int_{\Omega'} D(\omega_m)\, d\omega_m.
\tag{4}
$$

由此，法线分布的积分就是微表面的面积：

$$
\text{microsurface area} = \int_{\mathcal{M}} dp_m = \int_{\Omega} D(\omega_m)\, d\omega_m.
\tag{5}
$$

**Spatial and Statistical Equations（空间方程与统计方程）**

由 $D$ 的定义可知，若 $f(\omega_m)$ 是微表面法线的任意函数，则 $f$ 的空间积分可替换为统计积分：

$$
\int_{\mathcal{M}} f(\omega_m(p_m))\, dp_m = \int_{\Omega} f(\omega_m)\, D(\omega_m)\, d\omega_m,
\tag{6}
$$

其中左边是空间积分，右边是统计积分。图 3(a) 使用了这一性质，其中 $f$ 为点积。

**Statistical Functions（统计函数）**

若 $g(p_m)$ 是定义在微表面上的空间函数，则可定义相关的统计函数 $g(\omega_m)$ 为

$$
g(\omega) = \frac{\displaystyle\int_{\mathcal{M}} \delta_\omega(\omega_m(p_m))\, g(p_m)\, dp_m}{\displaystyle\int_{\mathcal{M}} \delta_\omega(\omega_m(p_m))\, dp_m}.
\tag{7}
$$

统计函数可按如下方式用于统计积分：

$$
\int_{\mathcal{M}} g(p_m)\, dp_m = \int_{\Omega} g(\omega_m)\, D(\omega_m)\, d\omega_m.
\tag{8}
$$

图 3(c) 使用了这一性质，其中 $g$ 是遮蔽函数 $G_1$，我们在 2.3 节引入它。

> ¹ 我们使用这一略显别扭的措辞，是因为“normal distribution”（正态分布）常被用来指高斯随机变量的分布函数。另外注意，$D$ 实际上是几何表面每平方米上的法线分布，这就是它以 m²/sr 而非 1/sr 度量的原因，与 [Walter et al. 2007] 中的陈述相反。

<!-- 源 PDF 页 9 -->

### 2.3 Microfacet Projections（微表面投影）

**(a) Projected area of the microsurface onto the geometric normal $\omega_g$（微表面在几何法线 $\omega_g$ 上的投影面积）**

微表面投影到几何法线方向上的面积等于几何表面的面积（图 3(a)），按约定其面积为 1 m²。因此，法线分布在几何体上的投影是归一化的：

$$
\int_{\Omega} (\omega_m\cdot\omega_g)\, D(\omega_m)\, d\omega_m
= \int_{\mathcal{M}} (\omega_m(p_m)\cdot\omega_g)\, dp_m
= \int_{\mathcal{G}} dp_g = 1\,\text{m}^2.
\tag{9}
$$

**(b) Projected area of the geometric surface onto the outgoing direction $\omega_o$（几何表面在出射方向 $\omega_o$ 上的投影面积）**

几何表面的面积为 1 m²，其在出射方向上的投影面积（图 3(b)）等于面积乘以入射角 $\theta_o$ 的余弦：

$$
\text{projected area} = (\omega_o\cdot\omega_g)\cdot\text{area} = \cos\theta_o\cdot 1\,\text{m}^2.
\tag{10}
$$

**(c) Projected area of the visible microsurface onto the outgoing direction $\omega_o$（可见微表面在出射方向 $\omega_o$ 上的投影面积）**

下面我们说明，几何表面在出射方向上的投影面积同时也是*可见*微表面的投影面积（图 3(c)）。它是每个可见微表面单元的投影面积之和。法线为 $\omega_m$ 的微表面单元的投影面积是几何投影因子 $\langle\omega_o,\omega_m\rangle$。注意这里我们使用截断点积 $\langle-,-\rangle$，因为背向的微表面单元不可见。此外，被微表面遮挡的微表面单元对投影面积没有贡献，必须从求和中去除。这通过乘以一个取二值的空间遮蔽函数 $G_1(\omega_o,p_m)$ 来实现：若点 $p_m$ 被遮蔽，其值为 0；若可见，其值为 1。于是得到

$$
\text{projected area} = \int_{\mathcal{M}} G_1(\omega_o,p_m)\, \langle\omega_o,\omega_m(p_m)\rangle\, dp_m.
\tag{11}
$$

统计遮蔽函数 $G_1(\omega_o,\omega_m)$ 的取值范围为 $[0,1]$，它给出法线为 $\omega_m$ 的微表面单元沿出射方向 $\omega_o$ 可见的比例：

$$
G_1(\omega_o,\omega) = \frac{\displaystyle\int_{\mathcal{M}} \delta_\omega(\omega_m(p_m))\, G_1(\omega_o,p_m)\, dp_m}{\displaystyle\int_{\mathcal{M}} \delta_\omega(\omega_m(p_m))\, dp_m}.
\tag{12}
$$

相应的统计方程为

$$
\text{projected area} = \int_{\Omega} G_1(\omega_o,\omega_m)\, \langle\omega_o,\omega_m\rangle\, D(\omega_m)\, d\omega_m.
\tag{13}
$$

<!-- 源 PDF 页 10 -->

**图 3. 微表面理论中的投影。**

**(a) 微表面在几何法线 $\omega_g$ 上的投影面积（单位：m²）**

空间方程：

$$
\int_{\mathcal{M}} (\omega_m(p_m)\cdot\omega_g)\, dp_m = \int_{\mathcal{G}} dp_g = 1
$$

统计方程：

$$
\int_{\Omega} (\omega_m\cdot\omega_g)\, D(\omega_m)\, d\omega_m = 1
$$

**(b) 几何表面在出射方向 $\omega_o$ 上的投影面积（单位：m²）**

$$
\text{projected area} = (\omega_o\cdot\omega_g)\cdot\text{area} = \cos\theta_o
$$

**(c) 可见微表面在出射方向 $\omega_o$ 上的投影面积（单位：m²）**

空间方程：

$$
\text{projected area} = \int_{\mathcal{M}} G_1(\omega_o,p_m)\, \langle\omega_o,\omega_m(p_m)\rangle\, dp_m
$$

统计方程：

$$
\text{projected area} = \int_{\Omega} G_1(\omega_o,\omega_m)\, \langle\omega_o,\omega_m\rangle\, D(\omega_m)\, d\omega_m
$$

<!-- 源 PDF 页 11 -->

### 2.4 A Constraint on the Masking Function（对遮蔽函数的一个约束）

图 3 强调了微表面理论的一个基本性质：由式 (13) 给出的可见微表面的投影面积，恰好等于式 (10) 给出的几何表面的投影面积。这种等价性对统计遮蔽函数施加了一个约束，可用下式形式化地表示：

$$
\cos\theta_o = \int_{\Omega} G_1(\omega_o,\omega_m)\, \langle\omega_o,\omega_m\rangle\, D(\omega_m)\, d\omega_m.
\tag{14}
$$

物理上合理的遮蔽函数 $G_1$ 应当始终满足该约束。然而这一约束并不能完全确定 $G_1$：对于固定的出射方向 $\omega_o$，遮蔽函数是二维的——$G_1(\omega_o,\omega_m)$ 对每个法线都有定义——满足该方程的函数 $G_1$ 有无穷多个。为了把解的数量减少到唯一一个，我们引入第二个约束：选择一种微表面轮廓。

一种直观的理解方式是：法线分布就像直方图，只描述微表面上每种法线所占的比例；但它并不提供这些法线如何组织的信息——为此我们需要微表面轮廓。此外，如图 4 所示，轮廓的选择可能对所得 BRDF 的形状产生很强的影响。

一旦选定微表面轮廓，遮蔽函数就完全确定，其精确形式可以推导出来。第 4 节将讨论这一点，回顾由 Smith 与 V 形腔微表面轮廓得到的 $G_1$ 的精确形式。

### 2.5 Summary（小结）

关于遮蔽函数的一个常见问题是：“在众多不同的遮蔽函数（或几何衰减因子）中，我该用哪一个？它们都是物理上合理的吗？”

本节中我们表明：

- 可见微表面的投影面积等于几何表面向任意投影方向上的投影面积。
- 遮蔽函数受到这一等式的约束。更形式化地说，物理上合理的遮蔽函数总是满足式 (14)。
- 然而，遮蔽函数并不完全由该约束确定。
- 一旦选定微表面轮廓，遮蔽函数就完全确定。
- 微表面轮廓会影响 BRDF 的形状。

<!-- 源 PDF 页 12 -->

**图 4. 具有相同法线分布但轮廓不同的微表面会产生不同的 BRDF。**

<!-- 源 PDF 页 13 -->

## 3 Microfacet-Based BRDFs（基于微表面的 BRDF）

本节中，我们定义可见法线分布（3.1），并展示微表面模型如何由该分布构造：先给出一般情形（3.2），再给出镜面（3.3）与漫反射（3.4）微表面单元的特殊情形。我们说明遮蔽函数是可见法线分布的归一化系数，并讨论由该分布构造的 BRDF 与能量守恒之间的联系（3.5）。

**图 5. 微表面法线分布 $(\omega_m\cdot\omega_g)D(\omega_m)$ 是表面的内禀性质，而可见法线分布 $D_{\omega_o}(\omega_m)$ 依赖于视角。**

### 3.1 Distribution of Visible Normals（可见法线分布）

本节中我们将说明，式 (1) 可以在微表面范式中写成

$$
L(\omega_o,\mathcal{M}) = \frac{1}{\cos\theta_o}\int_{\Omega} L(\omega_o,\omega_m)\, G_1(\omega_o,\omega_m)\, \langle\omega_o,\omega_m\rangle\, D(\omega_m)\, d\omega_m,
\tag{15}
$$

其中 $L(\omega_o,\mathcal{M})$ 是微表面的出射辐射亮度，$L(\omega_o,\omega_m)$ 是法线为 $\omega_m$ 的微表面单元的出射辐射亮度，因子 $\frac{1}{\cos\theta_o}$ 用于按几何表面的投影面积对积分进行归一化。可以看到，微表面的出射辐射亮度是各微表面单元出射辐射亮度之和，并以我们所谓的可见法线分布加权，如图 5 所示。它是法线分布乘以各法线的投影面积（截断余弦 $\langle\omega_o,\omega_m\rangle$）以及遮蔽函数：

<!-- 源 PDF 页 14 -->

$$
D_{\omega_o}(\omega_m) = \frac{G_1(\omega_o,\omega_m)\, \langle\omega_o,\omega_m\rangle\, D(\omega_m)}{\cos\theta_o}.
\tag{16}
$$

可见法线分布 $D_{\omega_o}(\omega_m)$ 必须是归一化的，这很重要，因为我们把它用作平均辐射亮度的加权函数：

$$
L(\omega_o,\mathcal{M}) = \int_{\Omega} L(\omega_o,\omega_m)\, D_{\omega_o}(\omega_m)\, d\omega_m,
\tag{17}
$$

并且正如 2.1 节与图 1 所解释的，只有加权函数归一化时，对辐射亮度求平均才是有效的。最后一个方程是良定义的，因为式 (1) 分母中保证正确归一化的积分，现在由遮蔽函数 $G_1$ 承担。事实上，利用式 (14) 的结果替换式 (16) 中的 $\cos\theta_o$，可以验证该法线分布是归一化的：

$$
\int_{\Omega} D_{\omega_o}(\omega_m)\, d\omega_m
= \int_{\Omega} \frac{G_1(\omega_o,\omega_m)\, \langle\omega_o,\omega_m\rangle\, D(\omega_m)}{\cos\theta_o}\, d\omega_m
= \frac{\displaystyle\int_{\Omega} G_1(\omega_o,\omega_m)\, \langle\omega_o,\omega_m\rangle\, D(\omega_m)\, d\omega_m}{\displaystyle\int_{\Omega} G_1(\omega_o,\omega_m)\, \langle\omega_o,\omega_m\rangle\, D(\omega_m)\, d\omega_m}
= 1,
\tag{18}
$$

于是由式 (15) 与 (17) 给出的平均出射辐射亮度可以写成与式 (1) 相同的形式，从而强调其正确的归一化：

$$
L(\omega_o,\mathcal{M}) = \frac{\displaystyle\int_{\Omega} L(\omega_o,\omega_m)\, G_1(\omega_o,\omega_m)\, \langle\omega_o,\omega_m\rangle\, D(\omega_m)\, d\omega_m}{\displaystyle\int_{\Omega} G_1(\omega_o,\omega_m)\, \langle\omega_o,\omega_m\rangle\, D(\omega_m)\, d\omega_m}.
\tag{19}
$$

### 3.2 Construction of the BRDF（BRDF 的构造）

现在我们基于可见法线分布构造 BRDF。每个微表面单元的辐射亮度 $L(\omega_o,\omega_m)$ 可以借助与该单元关联的微 BRDF（micro-BRDF）$\rho_{\mathcal{M}}(\omega_o,\omega_i,\omega_m)$ 表示，并在入射方向域 $\Omega_i$ 上对入射辐射亮度 $L(\omega_i)$ 积分得到（我们保留 $\Omega$ 表示法线空间）：

$$
L(\omega_o,\omega_m) = \int_{\Omega_i} \frac{dL(\omega_o,\omega_m)}{d\omega_i}\, d\omega_i
= \int_{\Omega_i} \rho_{\mathcal{M}}(\omega_o,\omega_i,\omega_m)\, \langle\omega_i,\omega_m\rangle\, L(\omega_i)\, d\omega_i,
\tag{20}
$$

其中微 BRDF $\rho_{\mathcal{M}}(\omega_o,\omega_i,\omega_m)$ 定义为微分出射辐射亮度 $dL(\omega_o,\omega_m)$ 与微分入射辐照度 $\langle\omega_i,\omega_m\rangle L(\omega_i)\,d\omega_i$ 之比：

$$
\rho_{\mathcal{M}}(\omega_o,\omega_i,\omega_m) = \frac{dL(\omega_o,\omega_m)}{\langle\omega_i,\omega_m\rangle\, L(\omega_i)\, d\omega_i}.
\tag{21}
$$

<!-- 源 PDF 页 15 -->

接下来，我们对式 (17) 关于入射辐照度求微分，并利用式 (21) 代入 $dL(\omega_o,\omega_m)$：

$$
\begin{aligned}
dL(\omega_o,\mathcal{M})
&= \int_{\Omega} dL(\omega_o,\omega_m)\, D_{\omega_o}(\omega_m)\, d\omega_m \\
&= L(\omega_i)\,d\omega_i \int_{\Omega} \rho_{\mathcal{M}}(\omega_o,\omega_i,\omega_m)\, \langle\omega_i,\omega_m\rangle\, D_{\omega_o}(\omega_m)\, d\omega_m,
\end{aligned}
\tag{22}
$$

其中 $L(\omega_i)d\omega_i$ 可以移到积分号外，因为它不依赖于 $\omega_m$。由于宏 BRDF（macro-BRDF）由下式定义

$$
dL(\omega_o,\mathcal{M}) = \rho(\omega_o,\omega_i)\, \cos\theta_i\, L(\omega_i)\, d\omega_i,
\tag{23}
$$

我们得到：

$$
\rho(\omega_o,\omega_i) = \frac{dL(\omega_o,\mathcal{M})}{\cos\theta_i\, L(\omega_i)\, d\omega_i}
= \frac{1}{\cos\theta_i} \int_{\Omega} \rho_{\mathcal{M}}(\omega_o,\omega_i,\omega_m)\, \langle\omega_i,\omega_m\rangle\, D_{\omega_o}(\omega_m)\, d\omega_m.
\tag{24}
$$

代入式 (16) 的 $D_{\omega_o}(\omega_m)$，得到

$$
\begin{aligned}
\rho(\omega_o,\omega_i)
&= \frac{1}{\cos\theta_o\cos\theta_i} \int_{\Omega} \rho_{\mathcal{M}}(\omega_o,\omega_i,\omega_m)\, \langle\omega_o,\omega_m\rangle\, \langle\omega_i,\omega_m\rangle\, G_1(\omega_o,\omega_m)\, D(\omega_m)\, d\omega_m \\
&= \frac{1}{\lvert\omega_g\cdot\omega_o\rvert\,\lvert\omega_g\cdot\omega_i\rvert} \int_{\Omega} \rho_{\mathcal{M}}(\omega_o,\omega_i,\omega_m)\, \langle\omega_o,\omega_m\rangle\, \langle\omega_i,\omega_m\rangle\, G_1(\omega_o,\omega_m)\, D(\omega_m)\, d\omega_m.
\end{aligned}
\tag{25}
$$

一个重要的观察是：该方程只建模了光线在第一次弹射后、离开表面附近之前是如何被反射的（图 6(b)）。然而，BRDF 模型必须描述光线经过所有微观散射后离开表面时的分布。离开表面附近之前与之后的分布并不相同，因为有些反射光线会再次击中微表面，并在离开前被反射到另一个方向（图 6(d)）。由于这里推导的 BRDF 模型只考虑表面上的第一次弹射，涉及多次弹射的光线（图 6(c) 中以黑色表示）必须从模型中剔除，这通过引入阴影函数（shadowing function）来实现。在实践中，我们用一个遮蔽-阴影函数 $G_2$ 替换遮蔽函数 $G_1$：

$$
\rho(\omega_o,\omega_i) = \frac{1}{\lvert\omega_g\cdot\omega_o\rvert\,\lvert\omega_g\cdot\omega_i\rvert} \int_{\Omega} \rho_{\mathcal{M}}(\omega_o,\omega_i,\omega_m)\, \langle\omega_o,\omega_m\rangle\, \langle\omega_i,\omega_m\rangle\, G_2(\omega_o,\omega_i,\omega_m)\, D(\omega_m)\, d\omega_m.
\tag{26}
$$

接下来，我们将该方程实例化到微表面单元为完美镜面（3.3）或完美朗伯漫射体（3.4）的特殊情形。

<!-- 源 PDF 页 16 -->

### 3.3 Construction of the BRDF with specular microfacets（用镜面微表面单元构造 BRDF）

类镜面微表面单元的微 BRDF 为

$$
\rho_{\mathcal{M}}(\omega_o,\omega_i,\omega_m)
= \left\lvert\frac{\partial\omega_h}{\partial\omega_i}\right\rvert \frac{F(\omega_o,\omega_h)\, \delta_{\omega_h}(\omega_m)}{\lvert\omega_i\cdot\omega_h\rvert}
= \frac{F(\omega_o,\omega_h)\, \delta_{\omega_h}(\omega_m)}{4\,\lvert\omega_i\cdot\omega_h\rvert^2},
\tag{27}
$$

其中 $\left\lvert\frac{\partial\omega_h}{\partial\omega_i}\right\rvert = \frac{1}{4\lvert\omega_i\cdot\omega_h\rvert}$ 是反射变换的雅可比（Jacobian）[Walter et al. 2007]，$F$ 是 Fresnel 项。将式 (27) 的 $\rho_{\mathcal{M}}(\omega_o,\omega_i,\omega_m)$ 与式 (16) 的 $D_{\omega_o}(\omega_m)$ 代入式 (26)，得到

$$
\rho(\omega_o,\omega_i) = \frac{1}{\lvert\omega_g\cdot\omega_o\rvert\,\lvert\omega_g\cdot\omega_i\rvert} \int_{\Omega} \frac{F(\omega_o,\omega_h)\, \delta_{\omega_h}(\omega_m)}{4\,\lvert\omega_i\cdot\omega_h\rvert^2}\, \langle\omega_o,\omega_m\rangle\, \langle\omega_i,\omega_m\rangle\, G_2(\omega_o,\omega_i,\omega_m)\, D(\omega_m)\, d\omega_m.
\tag{28}
$$

delta 函数 $\delta_{\omega_h}(\omega_m)$ 使我们能把积分替换为在 $\omega_m=\omega_h$ 处取值的被积函数；再利用 $\omega_o\cdot\omega_h=\omega_i\cdot\omega_h$，表达式化简为

$$
\rho(\omega_o,\omega_i) = \frac{F(\omega_o,\omega_h)\, G_2(\omega_o,\omega_i,\omega_h)\, D(\omega_h)}{4\,\lvert\omega_g\cdot\omega_o\rvert\,\lvert\omega_g\cdot\omega_i\rvert}.
\tag{29}
$$

我们得到了基于微表面的镜面 BRDF 的著名方程 [Walter et al. 2007]。

### 3.4 Construction of the BRDF with diffuse microfacets（用漫反射微表面单元构造 BRDF）

漫反射微表面单元的微 BRDF 为常数：

$$
\rho_{\mathcal{M}}(\omega_o,\omega_i,\omega_m) = \frac{1}{\pi}.
\tag{30}
$$

在式 (26) 中代入式 (30) 的 $\rho_{\mathcal{M}}(\omega_o,\omega_i,\omega_m)$ 与式 (16) 的 $D_{\omega_o}(\omega_m)$，得到

$$
\rho(\omega_o,\omega_i) = \frac{1}{\pi}\,\frac{1}{\lvert\omega_g\cdot\omega_o\rvert\,\lvert\omega_g\cdot\omega_i\rvert} \int_{\Omega} \langle\omega_o,\omega_m\rangle\, \langle\omega_i,\omega_m\rangle\, G_2(\omega_o,\omega_i,\omega_m)\, D(\omega_m)\, d\omega_m.
\tag{31}
$$

该方程没有解析解。Oren 与 Nayar [Oren and Nayar 1994] 针对 $D$ 为球面高斯分布（不要与 Beckmann 分布混淆）且 $G_2$ 为 V 形腔遮蔽-阴影函数的情形，提出了该函数的解析拟合。

<!-- 源 PDF 页 17 -->

### 3.5 The BRDF Normalization Test（BRDF 归一化检验）

**The White Furnace Test（白炉检验）**

双向散射分布函数（bidirectional scattering distribution function，BSDF）$s$ 是定义在上半球的双向反射分布函数（BRDF）$\rho$ 与定义在下半球的双向透射分布函数（bidirectional transmittance distribution function，BTDF）$t$ 之和：

$$
s(\omega_o,\omega_i) = \rho(\omega_o,\omega_i) + t(\omega_o,\omega_i).
\tag{32}
$$

若有一个不吸收任何入射辐射亮度的表面，那么光线在散射过程中其辐射亮度将完美守恒。因此，基于微表面的散射模型应当验证的一个重要性质是：当表面吸收为 0 时，散射光线的分布被完美归一化：

$$
\int_{\Omega_i} s(\omega_o,\omega_i)\, \lvert\omega_g\cdot\omega_i\rvert\, d\omega_i = 1 \quad \forall\,\omega_o.
\tag{33}
$$

若 Fresnel 项恒为 1，则光线从不透射（从不穿透表面），于是 BTDF 取 $t=0$，散射模型完全由 BRDF 定义（即 $s=\rho$）。此时所有光线都被无能量损失地反射，其分布是归一化的。这由白炉检验（White Furnace Test）方程描述：

$$
\int_{\Omega_i} \rho(\omega_o,\omega_i)\, \lvert\omega_g\cdot\omega_i\rvert\, d\omega_i = 1.
\tag{34}
$$

直观上，它表示从出射方向投射的光线（图 6(a)）会被散射一次或多次，最终离开表面（图 6(d)）。然而，常见的解析 BRDF 不建模微表面上的多次散射；多次弹射的光线被阴影函数从 BRDF 中剔除，如图 6(c) 所示并在 3.2 节中描述。这就是为什么常见 BRDF 模型即使在“完美反射体”微表面上参数化，其积分也不等于 1，因而不满足白炉检验方程。

**The Weak White Furnace Test（弱白炉检验）**

白炉检验不能用于验证只纳入第一次散射事件的常见 BRDF 模型。不过，我们可以设计另一种限制更少的检验，而常见的基于微表面的 BRDF 必须满足它。我们可以验证：在第一次弹射之后、离开表面之前被反射的光线分布是归一化的（图 6(b)）。这可以通过只用遮蔽替换遮蔽-阴影来实现（$G_2(\omega_o,\omega_i,\omega_h)=G_1(\omega_o,\omega_h)$）。在没有 Fresnel 与阴影的情况下，式 (29) 的 BRDF 变为

$$
\rho(\omega_o,\omega_i) = \frac{G_1(\omega_o,\omega_h)\, D(\omega_h)}{4\,\lvert\omega_g\cdot\omega_o\rvert\,\lvert\omega_g\cdot\omega_i\rvert},
\tag{35}
$$

<!-- 源 PDF 页 18 -->

并且，将式 (35) 代入白炉检验方程 (34) 后，$\lvert\omega_g\cdot\omega_i\rvert$ 项相互抵消，弱白炉检验方程即为

$$
\int_{\Omega_i} \frac{G_1(\omega_o,\omega_h)\, D(\omega_h)}{4\,\lvert\omega_g\cdot\omega_o\rvert}\, d\omega_i = 1.
\tag{36}
$$

只有采用满足式 (14) 的恰当遮蔽函数 $G_1$，才能满足这一条件。附录 C 提供了 MATLAB 代码，用 Beckmann 与 GGX 分布及其关联的 Smith 遮蔽函数对式 (36) 进行数值计算。

对于漫反射微表面单元的 BRDF，我们可以通过将 $G_2(\omega_o,\omega_i,\omega_h)=G_1(\omega_o,\omega_h)$ 代入式 (31) 并对入射方向积分，定义同样的检验：

$$
\begin{aligned}
&\int_{\Omega_i} \frac{1}{\pi}\,\frac{1}{\lvert\omega_g\cdot\omega_o\rvert\,\lvert\omega_g\cdot\omega_i\rvert} \int_{\Omega} \langle\omega_o,\omega_m\rangle\, \langle\omega_i,\omega_m\rangle\, G_1(\omega_o,\omega_m)\, D(\omega_m)\, d\omega_m\, \lvert\omega_g\cdot\omega_i\rvert\, d\omega_i \\
&\quad = \frac{1}{\pi}\,\frac{1}{\lvert\omega_g\cdot\omega_o\rvert} \int_{\Omega_i}\int_{\Omega} \langle\omega_o,\omega_m\rangle\, \langle\omega_i,\omega_m\rangle\, G_1(\omega_o,\omega_m)\, D(\omega_m)\, d\omega_m\, d\omega_i = 1.
\end{aligned}
\tag{37}
$$

<!-- 源 PDF 页 19 -->

**图 6. 基于微表面的镜面 BRDF 的归一化。**

**(a) Casting rays onto the microsurface（向微表面投射光线）**

**(b) Without Fresnel and shadowing, the rays are always reflected somewhere and their energy does not change. ⇒ The distribution of reflected rays is normalized.（在没有 Fresnel 与阴影的情况下，光线总会在某处被反射，其能量不变。⇒ 反射光线的分布是归一化的。）**

$$
\int_{\Omega_i} \rho(\omega_o,\omega_i)\, \lvert\omega_g\cdot\omega_i\rvert\, d\omega_i
= \int_{\Omega_i} \frac{G_1(\omega_h,\omega_o)\, D(\omega_h)}{4\,\lvert\omega_g\cdot\omega_o\rvert}\, d\omega_i = 1
$$

**(c) Shadowing in the BRDF models discards rays occluded by the microsurface. ⇒ The distribution of reflected rays is NOT normalized.（BRDF 模型中的阴影会丢弃被微表面遮挡的光线。⇒ 反射光线的分布并不归一化。）**

$$
\int_{\Omega_i} \rho(\omega_o,\omega_i)\, \lvert\omega_g\cdot\omega_i\rvert\, d\omega_i
= \int_{\Omega_i} \frac{G_2(\omega_o,\omega_i,\omega_h)\, D(\omega_h)}{4\,\lvert\omega_g\cdot\omega_o\rvert}\, d\omega_i < 1
$$

**(d) In the real world, rays are not discarded but scatter several times before leaving the surface. ⇒ A complete BRDF model should incorporate multiple scattering and would therefore be normalized.（在真实世界中，光线不会被丢弃，而是在离开表面之前散射多次。⇒ 完整的 BRDF 模型应当纳入多次散射，因而其分布将是归一化的。）**

$$
\int_{\Omega_i} \rho(\omega_o,\omega_i)\, \lvert\omega_g\cdot\omega_i\rvert\, d\omega_i = 1
$$

<!-- 源 PDF 页 20 -->

### 3.6 Summary（小结）

关于 BRDF 归一化的一个常见问题是：“基于微表面的 BRDF 积分不等于 1。它们不应该被完美归一化吗？”

本节通过展开以下观点回答了这个问题：

- BRDF 由可见法线分布构造而成。
- 可见法线分布必须归一化，以保证 BRDF 守恒能量。
- 可见法线分布的归一化系数就是遮蔽函数。
- 基于微表面的 BRDF 应当归一化，即对不吸收、不透射的材料其积分精确等于 1。
- 基于微表面的 BRDF 中的阴影函数用于把第一次散射事件与微表面上的多次散射事件分开。阴影丢弃（置 0）阶数大于 1 的散射事件，从而在缺少建模多次散射事件的项时使 BRDF 人为地不归一化。
- 基于微表面的 BRDF 的标准形式是在不含 Fresnel 与阴影的情况下由遮蔽函数归一化的。物理上合理的遮蔽函数总是满足式 (36) 与 (37)。这就是我们所说的“弱白炉检验”。

注意，不纳入阴影的弱白炉检验是验证遮蔽函数是否物理有效的一种简单方法。需要强调，这并不意味着常见 BRDF 模型应当在不带阴影的情况下使用。阴影正是将第一次弹射后反射的能量与多次弹射后反射的能量分开的机制，而后者并未纳入常见 BRDF 模型。

<!-- 源 PDF 页 21 -->

## 4 Common Physically Based and Non-Physically Based Masking Functions（常见的物理上合理与物理上不合理的遮蔽函数）

在第 2、3 节中，我们在不对微表面类型作任何假设的情况下推导了遮蔽函数的一般结果——式 (14)、(18) 与 (36)。本节中，我们回顾 Smith（4.1）与 V 形腔（4.2）微表面轮廓，推导各自遮蔽函数的闭式解，并讨论其性质。我们还回顾其他常见遮蔽函数，它们没有关联的微表面轮廓，因此不是物理上合理的（4.3）。

### 4.1 The Smith Microsurface Profile（Smith 微表面轮廓）

**Normal/Masking Independence（法线/遮蔽独立性）**

Smith 微表面轮廓假定微表面是非自相关的，即微表面某一点处的高度（或法线）与任何相邻点——哪怕最近的点——处的高度（或法线）之间都不存在相关性。这意味着微表面单元是随机集合，而不是连续表面——如图 7(右) 所示，其中微表面的高度与法线都是独立随机变量。

**图 7. 微表面及其自相关函数。(左) 具有较大自相关距离的真实世界连续微表面。(右) 非相关表面，其中每个微表面单元与其邻域不相关，正如 Smith 模型所假设的。**

该模型的结果是：对于非背向（$\omega_o\cdot\omega_m>0$）的法线，遮蔽函数给出的概率 $G_1(\omega_o,\omega_m)$ 与法线取向 $\omega_m$ 无关。其直觉是：法线 $\omega_m$ 是微表面单元的局部性质，而导致遮蔽的潜在遮挡发生在微表面的其他地方，因此是该微表面单元的远距性质（尽管这一距离仍处于微观尺度）。由于微表面非自相关，局部性质与远距性质相互独立，于是遮蔽函数可写成可分离形式

$$
G_1(\omega_o,\omega_m) = G_1^{\text{local}}(\omega_o,\omega_m)\, G_1^{\text{dist}}(\omega_o),
\tag{38}
$$

其中局部遮蔽函数是对背向微表面单元的二值剔除：

$$
G_1^{\text{local}}(\omega_o,\omega_m) = \chi^+(\omega_o\cdot\omega_m),
\tag{39}
$$

<!-- 源 PDF 页 22 -->

而远距遮蔽函数 $G_1^{\text{dist}}(\omega_o)$ 是被微表面上的远距点遮挡的概率，它与局部取向 $\omega_m$ 无关。

**Derivation of the Masking Function（遮蔽函数的推导）**

将式 (38) 的遮蔽函数展开代入式 (14)，得到

$$
\begin{aligned}
\cos\theta_o &= \int_{\Omega} G_1(\omega_o,\omega_m)\, \langle\omega_o,\omega_m\rangle\, D(\omega_m)\, d\omega_m \\
&= \int_{\Omega} G_1^{\text{local}}(\omega_o,\omega_m)\, G_1^{\text{dist}}(\omega_o)\, \langle\omega_o,\omega_m\rangle\, D(\omega_m)\, d\omega_m \\
&= \int_{\Omega} \chi^+(\omega_o\cdot\omega_m)\, G_1^{\text{dist}}(\omega_o)\, \langle\omega_o,\omega_m\rangle\, D(\omega_m)\, d\omega_m \\
&= G_1^{\text{dist}}(\omega_o) \int_{\Omega} \langle\omega_o,\omega_m\rangle\, D(\omega_m)\, d\omega_m,
\end{aligned}
\tag{40}
$$

其中 $G_1^{\text{dist}}(\omega_o)$ 可提到积分号外，因为它不依赖于 $\omega_m$；同时我们去掉阶跃函数 $\chi^+(\omega_o\cdot\omega_m)$，因为截断点积在 $\omega_o\cdot\omega_m<0$ 时已经取 0，它是冗余的。于是，对于从出射方向 $\omega_o$ 出发的非背向法线，遮蔽函数为

$$
G_1^{\text{dist}}(\omega_o) = \frac{\cos\theta_o}{\displaystyle\int_{\Omega} \langle\omega_o,\omega_m\rangle\, D(\omega_m)\, d\omega_m},
\tag{41}
$$

因此完整的遮蔽函数为

$$
G_1(\omega_o,\omega_m) = \chi^+(\omega_o\cdot\omega_m)\, \frac{\cos\theta_o}{\displaystyle\int_{\Omega} \langle\omega_o,\omega_m\rangle\, D(\omega_m)\, d\omega_m}.
\tag{42}
$$

这就是 Ashikhmin 等人 [2000] 在法线/遮蔽独立性假设下给出的精确遮蔽函数的积分形式。他们用这一积分表达式预先计算遮蔽函数，并将其存储在查找表中，以便在运行时高效求值。

**The Smith Masking Function（Smith 遮蔽函数）**

在文献中，Smith 遮蔽函数常借助一个函数 $\Lambda(\omega_o)$ 写成分式 $\frac{1}{1+\Lambda(\omega_o)}$。该函数表示为微表面斜率上的一个积分，其形式是通过遮蔽概率的射线追踪表述推导得到的 [Walter et al. 2007]。这一表述的缺点在于它没有强调结果的精确性。这就是为什么 Smith 遮蔽函数常被认为是近似的。

我们表明，Ashikhmin 等人的推导得到相同的结果，且其优点在于强调了结果的精确性。事实上，通过把积分域从法线空间换到斜率空间——详细推导见附录 A——式 (41) 变为

$$
G_1^{\text{dist}}(\omega_o,\omega_m) = \frac{1}{1+\Lambda(\omega_o)},
$$

<!-- 源 PDF 页 23 -->

于是式 (42) 可改写为

$$
G_1(\omega_o,\omega_m) = \frac{\chi^+(\omega_o\cdot\omega_m)}{1+\Lambda(\omega_o)},
\tag{43}
$$

其中 $\frac{1}{1+\Lambda(\omega_o)}$ 是 Smith 遮蔽函数的广义形式 [Brown 1980; Walter et al. 2007]，如第 5 节所示，对许多随机表面都有可用的闭式解。因此，在法线/遮蔽独立性假设下，Smith 遮蔽函数是精确的。

**Properties（性质）**

不过，如果把该解析函数与测量数据比较，我们会发现模型的预测是准确的，但并非精确的。的确，Smith 曾把他的公式与真实世界的测量结果比较，发现拟合良好，但终究只是一种近似。然而，近似并不来自他的推导，因为在他的模型框架内他的公式是精确的。它来自用统计模型（例如高斯统计）对真实世界表面的描述，以及法线/遮蔽独立性假设。

Smith 模型所假定的非相关微表面让人联想到“金属闪光片”（metal flakes），它们出现在某些金属车漆中 [Rump et al. 2008]；但真实世界的连续表面具有更宽的自相关函数。Bourlier 等人 [2000] 在具有不同自相关函数（高斯型与洛伦兹型）的随机粗糙表面上，把 Smith 遮蔽函数与数值测量的遮蔽函数进行了比较。他们研究的结论是：在随机表面上忽略相关性所引入的误差仅在 $\tan(\theta)/\alpha>0.5$ 这样的观察角下才可察觉，其中 $\sigma^2=\frac{\alpha^2}{2}$ 是斜率方差。在这种情况下，Smith 遮蔽函数倾向于略有过高估计。鉴于 Smith 遮蔽函数即便在相关表面上通常也足够准确，并且相关遮蔽函数没有解析解，在计算机图形学语境中应用 Smith 遮蔽函数似乎是合理的。然而，正如 Ashikhmin 等人 [2000] 所指出的，对于具有重复或结构化图案的非随机表面（例如织物），相关性的影响可能非常重要，必须纳入专门的模型。

**The Smith Averaged Masking Functions（Smith 平均遮蔽函数）**

Smith 推导了在微表面不同量（如高度与法线）上取平均的遮蔽函数 [Smith 1967]。式 (43) 给出的遮蔽函数 $G_1(\omega_o,\omega_m)$ 是在微表面高度上取平均的形式，也是 BRDF 中必须使用的形式。事实上，由于高度与 BRDF 中涉及的法线相互独立，我们可以直接对高度取平均。然而，并非所有法线都按同样的方式处理，因为背向法线不被考虑。在该 BRDF 模型中，只有对外部观察者可见的东西才重要，因为只有能被该观察者测量到的辐射亮度才重要。若表面上存在某种东西但不可见，那么它就不会被纳入 BRDF。Smith 推导了其遮蔽函数的法线平均形式，而这一形式并未直接处理上述问题。他想回答的问题是：“被遮蔽的法线占多大比例？”这在研究表面内禀性质的其他场合（例如波动光学模型）中很重要。但对于本文关注的基于几何光学的 BRDF 模型而言，它并不重要。

<!-- 源 PDF 页 24 -->

在基于几何微表面的 BRDF 问题中，我们实际关心的是一个稍有不同的量：“被遮蔽的非背向法线占多大比例？”

### 4.2 The V-Cavity Microsurface Profile（V 形腔微表面轮廓）

本节讨论基于 V 形腔的遮蔽模型 [Cook and Torrance 1982; Oren and Nayar 1994]，它是 Smith 遮蔽函数最常见的替代方案。图 8 展示了 V 形腔微表面的散射模型。该模型不是在一个具有法线分布的微表面上建模散射，而是计算各独立微表面上的散射并对其贡献取平均。每个微表面由两个法线 $\omega_m=(x_m,y_m,z_m)$ 与 $\omega_{m'}=(-x_m,-y_m,z_m)$ 组成，每个微表面的贡献在最终 BRDF 中由 $\langle\omega_m,\omega_g\rangle D(\omega_m)$ 加权。

**图 8. V 形腔散射模型。该模型不是在一个微表面上建模散射，而是在各独立微表面上计算散射并将结果混合。**

通常会用三角推导来得到 V 形腔微表面的遮蔽函数。我们可以仅从可见微表面投影面积守恒这一性质（如 2.3 节所述）出发，简单地得到同样的结果。V 形腔微表面只有两个对称的法线，$\omega_m$ 与 $\omega_{m'}$。因此该微表面的法线分布为

$$
D(\omega) = \frac{1}{2}\,\frac{\delta_{\omega_m}(\omega)}{\omega_m\cdot\omega_g} + \frac{1}{2}\,\frac{\delta_{\omega_{m'}}(\omega)}{\omega_{m'}\cdot\omega_g},
\tag{44}
$$

<!-- 源 PDF 页 25 -->

并且可以验证其归一化是正确的：

$$
\begin{aligned}
\int_{\Omega} \langle\omega,\omega_g\rangle\, D(\omega)\, d\omega
&= \int_{\Omega} \langle\omega,\omega_g\rangle \left( \frac{1}{2}\,\frac{\delta_{\omega_m}(\omega)}{\omega_m\cdot\omega_g} + \frac{1}{2}\,\frac{\delta_{\omega_{m'}}(\omega)}{\omega_{m'}\cdot\omega_g} \right) d\omega \\
&= \frac{1}{2}\,\frac{\omega_{m'}\cdot\omega_g}{\omega_{m'}\cdot\omega_g} + \frac{1}{2}\,\frac{\omega_{m'}\cdot\omega_g}{\omega_{m'}\cdot\omega_g} \\
&= \frac{1}{2} + \frac{1}{2} = 1.
\end{aligned}
\tag{45}
$$

*（译注：按推导，第二行第一项应为 $\frac{1}{2}\frac{\omega_m\cdot\omega_g}{\omega_m\cdot\omega_g}$；原文此处两项均印作 $\omega_{m'}\cdot\omega_g$，疑为排版笔误，结果仍为 $\frac12+\frac12=1$。此处按原文照录。）*

为推导遮蔽项，我们使用式 (14) 给出的可见投影面积守恒：

$$
\begin{aligned}
\cos\theta_o &= \int_{\Omega} G_1(\omega_o,\omega)\, \langle\omega_o,\omega\rangle\, D(\omega)\, d\omega \\
&= \frac{1}{2}\, G_1(\omega_o,\omega_m)\, \frac{\langle\omega_o,\omega_m\rangle}{\omega_m\cdot\omega_g} + \frac{1}{2}\, G_1(\omega_o,\omega_{m'})\, \frac{\langle\omega_o,\omega_{m'}\rangle}{\omega_{m'}\cdot\omega_g}.
\end{aligned}
\tag{46}
$$

如图 9 所示，存在两种可能的构形。在第一种情形中，两个法线都可见，没有遮蔽（$G_1(\omega_o,\omega_m)=1$ 且 $G_1(\omega_o,\omega_{m'})=1$）。否则，$\omega_{m'}$ 背向（$G_1(\omega_o,\omega_{m'})=0$），此时有

$$
\cos\theta_o = \frac{1}{2}\, G_1(\omega_o,\omega_m)\, \frac{\langle\omega_o,\omega_m\rangle}{\omega_m\cdot\omega_g},
\tag{47}
$$

其解为

$$
\begin{aligned}
G_1(\omega_o,\omega_m) &= 2\cos\theta_o\, \frac{(\omega_m\cdot\omega_g)}{\langle\omega_o,\omega_m\rangle} \\
&= 2\,\frac{(\omega_m\cdot\omega_g)(\omega_o\cdot\omega_g)}{\langle\omega_o,\omega_m\rangle}.
\end{aligned}
\tag{48}
$$

这两种构形的结果可以写成单一公式：

$$
G_1(\omega_o,\omega_m) = \min\left(1,\, 2\,\frac{(\omega_m\cdot\omega_g)(\omega_o\cdot\omega_g)}{\langle\omega_o,\omega_m\rangle}\right),
\tag{49}
$$

这就是 Cook 与 Torrance [1982] 所使用的著名 V 形腔遮蔽函数。

**Validation（验证）**

下面我们验证该模型满足式 (18)，即可见法线分布是归一化的。首先，把（式 49 的）$G_1$ 代入式 (16)：

$$
D_{\omega_o}(\omega_m) = \min\left(1,\, 2\,\frac{(\omega_m\cdot\omega_g)(\omega_o\cdot\omega_g)}{\langle\omega_o,\omega_m\rangle}\right) \frac{\langle\omega_o,\omega_m\rangle\, D(\omega_m)}{\cos\theta_o}.
\tag{50}
$$

由于 $\min(1,-)$ 项的存在，这一形式难以研究。不过，V 形腔模型与 Smith 模型的主要差异出现在掠射角处，即 $\theta_o\approx\frac{\pi}{2}$。的确，在掠射角下，我们总是处于图 9 中的构形 (a)，即两个法线之一背向。

<!-- 源 PDF 页 26 -->

**图 9. V 形腔微表面上的遮蔽。要么两个法线之一背向、另一个被部分遮蔽 (a)，要么两个法线都可见、遮蔽函数取值为 1。**

在这种情况下，可以去掉 $\min(1,-)$：

$$
\begin{aligned}
D_{\omega_o}(\omega_m) &= 2\,\frac{(\omega_m\cdot\omega_g)(\omega_o\cdot\omega_g)}{\langle\omega_o,\omega_m\rangle}\,\frac{\langle\omega_o,\omega_m\rangle\, D(\omega_m)}{\cos\theta_o} \\
&= 2\,\chi^+(\omega_o\cdot\omega_m)\,(\omega_m\cdot\omega_g)\,D(\omega_m)\,d\omega_m.
\end{aligned}
\tag{51}
$$

*（译注：原文该式末尾多印了一个 $d\omega_m$，此处按原文照录。）*

注意截断点积 $\langle\omega_o,\omega_m\rangle$ 被约掉，但 Heaviside 函数 $\chi^+(\omega_o\cdot\omega_m)$ 被保留下来，以确保背向法线仍被从分布中剔除。现在我们通过计算下式来验证这一结果，即验证式 (18)——可见法线分布是归一化的：

$$
\int_{\Omega} D_{\omega_o}(\omega_m)\, d\omega_m = 2\int_{\Omega} \chi^+(\omega_o\cdot\omega_m)\,(\omega_m\cdot\omega_g)\,D(\omega_m)\, d\omega_m.
\tag{52}
$$

由于在掠射角下出射方向几乎与几何法线正交，Heaviside 函数几乎在分布的中点处截断积分。此外，V 形腔表面意味着法线分布是对称的，即 $D(\omega_m)=D(\omega_{m'})$。这意味着 Heaviside 函数把法线分布切成相等的两部分，从而得到

$$
\begin{aligned}
\int_{\Omega} \chi^+(\omega_o\cdot\omega_m)\,(\omega_m\cdot\omega_g)\,D(\omega_m)\, d\omega_m
&= \frac{1}{2}\int_{\Omega} (\omega_m\cdot\omega_g)\,D(\omega_m)\, d\omega_m \\
&= \frac{1}{2},
\end{aligned}
\tag{53}
$$

（回忆 $\int_{\Omega} (\omega_m\cdot\omega_g)D(\omega_m)\,d\omega_m=1$，即法线分布是归一化的。）将该结果用于式 (52)，得到

$$
\begin{aligned}
\int_{\Omega} D_{\omega_o}(\omega_m)\, d\omega_m
&= 2\int_{\Omega} \chi^+(\omega_o\cdot\omega_m)\,(\omega_m\cdot\omega_g)\,D(\omega_m)\, d\omega_m \\
&= 2\cdot\frac{1}{2} = 1.
\end{aligned}
\tag{54}
$$

这表明式 (51) 的可见法线分布在掠射入射角下是归一化的。更技术性的推导可以证明该分布对任意入射角都是归一化的。

<!-- 源 PDF 页 27 -->

验证该模型的另一种方式是使用弱白炉检验。为此，我们用式 (49) 的 $G_1$ 计算式 (36)。在实践中，这一计算可以通过数值积分完成。积分结果始终为 1，因此 V 形腔模型在数学上是良设计的，并守恒能量。

**Properties（性质）**

然而，尽管 V 形腔的可见法线分布在数学上是良定义的，它并不物理上合理，在掠射入射角下建模的是一个不真实的表面轮廓。

这里有两类法线：背向法线，被 Heaviside 项剔除；以及非背向法线，它们贡献的辐射亮度由 $(\omega_m\cdot\omega_g)D(\omega_m)$ 加权。注意因子 $(\omega_m\cdot\omega_g)$ 是微表面单元投影到几何表面上的雅可比，如图 3(a) 所示。因此，微表面单元的加权方式，恰好等同于它们先投影到几何表面上、再投影到出射方向上。结果是，我们模拟的是一个几何上平坦的微表面：微表面单元可以扰动光的反射，但它们在几何上并不存在。因此，该微表面模型不真实，因为它的行为更像法线贴图而不是位移贴图，如图 10 所示。

这一效应是可以预料的，因为 V 形腔模型不是模拟一个微表面，而是对每一对法线模拟一个微表面，然后对模拟结果取平均。对单个微表面而言，高度可见的法线会比不太可见的法线占据更大的投影面积，因而贡献更大。然而在 V 形腔中这不会发生，因为不同法线是分别模拟的，并且由法线分布加权。加权中没有任何视角依赖性（除了背向法线被丢弃）。这就是为什么 V 形腔模型难以正确纳入可见性效应，最终模拟出的东西接近于法线贴图。

入射角越接近微表面的掠射方向，微表面轮廓就越倾向于表现出这种法线贴图行为。其结果是 BRDF 的峰值往往过低：在真实微表面上，朝向出射方向的法线对 BRDF 的贡献更大，因为它们的投影面积更大。因此，反射方向往往向出射方向偏移，如图 10 所示。法线贴图不存在这种偏移效应，因为微表面单元没有几何存在：它们的投影面积都相同。

图 11 展示了各向同性 Beckmann 分布分别配合 V 形腔与 Smith 遮蔽-阴影函数所产生的 BRDF，以及由具有匹配高斯统计的程序化随机微表面模型的散射数值模拟计算得到的结果。我们看到，使用 Smith 遮蔽函数时，随着粗糙度增加，

<!-- 源 PDF 页 28 -->

分布向出射方向偏移。对很高的粗糙度值，BRDF 甚至以背散射为主。这一效应在测量数据中存在，也是可以预料的，因为朝向出射方向的法线最可见。相比之下，V 形腔模型不会产生这一效应。

**图 10. (上) V 形腔表面在掠射角下表现出法线贴图行为：非背向法线与几何表面具有相同的可见性，仿佛它们没有几何存在。(下) 在相同的掠射入射方向 $\omega_o$ 下，由 V 形腔微表面反射的方向 $\omega_i$ 平均而言比物理表面反射的方向 $\omega_i$ 偏低。**

<!-- 源 PDF 页 29 -->

**图 11. (左与中) 各向同性 Beckmann 分布与不同遮蔽函数在掠射入射（$\theta_o=1.5$）下的 BRDF。(右) 由蒙特卡洛光线追踪在具有高斯统计的程序化表面上计算得到的参考结果，该表面由粗糙度参数 $\alpha$ 参数化。**

*图 11 中的标注：roughness（粗糙度，按 $\alpha=0.1,0.4,0.7,1.0,1.3$ 递增）、V-cavity BRDF（V 形腔 BRDF）、Smith BRDF、Reference BRDF（参考 BRDF）。*

<!-- 源 PDF 页 30 -->

### 4.3 Non-Physically Based Masking Functions（物理上不合理的遮蔽函数）

**Definition（定义）**

回顾一下，当遮蔽函数由微表面模型推导得到、或在物理微表面上测量得到时，我们将其归类为“物理上合理的”。物理上合理的遮蔽函数总是满足式 (14)、(18)、(36) 与 (37)。反之，“物理上不合理的”遮蔽函数不满足这些方程，即不存在可以推导出（或测量出）它的微表面。

**The Implicit Masking Function（隐式遮蔽函数）**

为了简化式 (29) 给出的镜面微表面 BRDF 的表达式，许多模型去掉遮蔽-阴影函数与分母表达式 $\lvert\omega_g\cdot\omega_o\rvert\,\lvert\omega_g\cdot\omega_i\rvert$，假定它们相互抵消 [McAuley et al. 2013]。于是遮蔽-阴影被隐式地定义为

$$
G_2(\omega_o,\omega_i,\omega_m) = G_1(\omega_o,\omega_m)\,G_1(\omega_i,\omega_m),
\tag{55}
$$

其中关联的独立遮蔽与阴影函数为

$$
G_1(\omega_o,\omega_m) = \chi^+(\omega_o\cdot\omega_m)\,\langle\omega_o,\omega_g\rangle,
\tag{56}
$$

$$
G_1(\omega_i,\omega_m) = \chi^+(\omega_i\cdot\omega_m)\,\langle\omega_i,\omega_g\rangle.
\tag{57}
$$

该遮蔽函数是“看似合理”的，因为当 $\omega_o=\omega_g$ 时 $G_1(\omega_o,\omega_m)=1$，并且随着入射角趋于 $\frac{\pi}{2}$ 而减小到 $G_1(\omega_o,\omega_m)=0$。然而，该遮蔽函数不是物理上合理的。的确，它不满足式 (14) 的投影面积守恒，这意味着不存在可以推导出该遮蔽函数的物理微表面模型。

**The Schlick-Smith Masking Function（Schlick-Smith 遮蔽函数）**

Schlick [1994] 提出了 Smith 遮蔽函数的一种近似，通常被称为“Schlick-Smith”遮蔽函数。该遮蔽函数存在三个问题。

第一，该论文中使用的粗糙度参数 $m$ 前后不一致。该论文的式 (18) 指的是微表面的均方根（root mean square，RMS）斜率，即 $m=\sigma$，这是物理学文献、尤其是 Smith [1967] 原文中常用的粗糙度描述量。这与同一方程中变量 $h$ 的定义一致。然而在该论文的式 (20) 中，$m$ 指的是 Beckmann 分布的粗糙度参数 $m=\alpha=\sqrt{2}\,\sigma$，即被 $\sqrt{2}$ 缩放后的 RMS 斜率。结果，遮蔽函数中使用的粗糙度与法线分布中使用的粗糙度不一致。

尽管这一不一致很容易解决，但更关键的问题在于他对 Smith 遮蔽函数的重新表述（该论文的式 (18)）是错误的。他写道：“经过若干等价变换，G 的原始表达式可写为……”。

<!-- 源 PDF 页 31 -->

尽管并未给出这些推导，但看起来 Schlick 重新整理了 He 等人 [1991] 给出的方程（该论文的式 (24) 与 (25)），而这些方程含有一处笔误：Smith Λ 函数中的指数项缺失了。

此外，在 4.1 节末尾（“The Smith Averaged Masking Functions”段落）我们已说明，这个几何光学 BRDF 模型中应当使用的 Smith 遮蔽函数，是在微表面高度上取平均的形式。然而，Schlick 沿用了 He 等人对“高度与法线双重平均”版 Smith 遮蔽函数的使用，而那在他们的波动光学模型语境中是合适的。

由于这两处错误，Schlick 的原始公式与他拟合的近似都不匹配正确的 Smith 遮蔽函数，如图 12 中的曲线所示。这意味着“Schlick-Smith”遮蔽函数不是物理上合理的，因为它不保证式 (14) 的投影面积守恒。

**图 12. Smith 与 Schlick-Smith 遮蔽函数及其相关的有理近似，横轴为变化的角度 $\theta_o$，固定 $\alpha=1$。Schlick-Smith 参考曲线及其相关有理近似与原始 Smith 函数不匹配。**

*图 12 中的标注：Smith (height averaged)（Smith，高度平均）、Walter's rational fit（Walter 的有理拟合）、Smith (height and normal averaged)（Smith，高度与法线双重平均）、Schlick-Smith reference（Schlick-Smith 参考）、Schlick-Smith rational fit（Schlick-Smith 有理拟合）。*

**The Kelemen Masking Function（Kelemen 遮蔽函数）**

Kelemen 等人 [2001] 提出了一种廉价的方式，用近似

$$
\frac{G_2(\omega_o,\omega_i,\omega_h)}{\lvert\omega_g\cdot\omega_o\rvert\,\lvert\omega_g\cdot\omega_i\rvert} = \frac{1}{\lvert\omega_o\cdot\omega_h\rvert\,\lvert\omega_i\cdot\omega_h\rvert},
\tag{58}
$$

<!-- 源 PDF 页 32 -->

来替换 V 形腔模型的遮蔽-阴影函数以及式 (29) 给出的镜面微表面 BRDF 的分母；这等价于把遮蔽与阴影函数近似为

$$
G_1(\omega_o,\omega_h) = \frac{\lvert\omega_g\cdot\omega_o\rvert}{\lvert\omega_o\cdot\omega_h\rvert},
\tag{59}
$$

$$
G_1(\omega_i,\omega_h) = \frac{\lvert\omega_g\cdot\omega_i\rvert}{\lvert\omega_i\cdot\omega_h\rvert}.
\tag{60}
$$

该遮蔽函数接近 V 形腔遮蔽函数：乘以 $\lvert\omega_g\cdot\omega_o\rvert$ 是几何表面的投影面积，除以 $\lvert\omega_o\cdot\omega_h\rvert$ 去掉了微表面单元的投影面积，即微表面单元的投影面积被几何表面的投影面积替换，这倾向于模拟一个具有平坦微表面单元的微表面，如同法线贴图。

然而，与 V 形腔遮蔽函数不同，Kelemen 遮蔽函数不保证式 (14) 的投影面积守恒。尽管它仍是 V 形腔遮蔽函数的一个良好近似，但不存在可以推导出 Kelemen 方程的物理模型，因此它不是物理上合理的。

<!-- 源 PDF 页 33 -->

### 4.4 Summary（小结）

本节中我们表明：

- Smith 与 V 形腔遮蔽函数都是物理上合理的，但假定了不同的微表面轮廓。
- 两者都保证式 (14) 的投影面积守恒。
- 两者都是可见法线分布的归一化系数，即式 (18)。
- 两者都满足式 (36) 与 (37) 给出的弱白炉检验。
- 相比之下，隐式遮蔽函数、Schlick-Smith 遮蔽函数与 Kelemen 遮蔽函数不满足式 (14)、(18)、(36) 与 (37)。因此它们不是物理上合理的，即不存在可以推导出它们方程的微表面轮廓。

**表 3. 不同遮蔽函数的性质（Properties of the different masking functions）**

| 遮蔽函数 | 式 (14)、(18)、(36)、(37) | 物理上合理 |
|---|---|---|
| Smith | ✓ | ✓ |
| V-cavity | ✓ | ✓ |
| Implicit（隐式） | ✗ | ✗ |
| Schlick-Smith | ✗ | ✗ |
| Kelemen | ✗ | ✗ |

**The Smith Masking Function（Smith 遮蔽函数）**

一种典型的看法是：“Smith 遮蔽函数是一个好的近似，因为它依赖于法线分布。”我们通过展开以下观点表明，这一回答是正确的，但援引的理由是错误的：

- 选择 Smith 模型意味着选择假设这样一种微表面：其上可见法线的取向与遮蔽概率相互独立。
- 在此假设下，遮蔽函数被完全确定；其精确形式可以推导出来，正是 Smith 遮蔽函数的广义形式。

这里的关键在于：人们选择 Smith 遮蔽函数的理由，并不是因为它是一个由法线分布参数化的、物理上看似合理的近似。

<!-- 源 PDF 页 34 -->

真正的理由在于，在所选的微表面轮廓假设（即法线/遮蔽独立性）下，Smith 公式就是精确的遮蔽函数。它物理上看似合理、并由法线分布参数化，这些并非直接的选择理由，而是使用正确的物理上合理遮蔽函数所预期产生的一些副作用。

**The V-Cavity Masking Function（V 形腔遮蔽函数）**

另一种误解是：“V 形腔遮蔽函数是错误的，因为它不依赖于法线分布。”本节中我们表明这种推理是有缺陷的，但 V 形腔模型给出的近似确实存在重要局限，因为：

- 每个法线上的 V 形腔遮蔽函数并不依赖于法线分布。
- 然而，V 形腔遮蔽函数的平均值确实依赖于法线分布。这是因为与 Smith 模型相反，这里并不假设遮蔽函数与法线相互独立。表面粗糙度越大，BRDF 的平均遮蔽就越强。
- V 形腔遮蔽函数可用于任何对称的法线分布，并保证正确的归一化。
- 然而，V 形腔模型假定的表面轮廓响应接近法线贴图，在掠射入射角下微表面单元是平坦的。这使其在物理真实感上不如 Smith 模型。
- 其结果是，在掠射角和高粗糙度下，BRDF 波瓣比真实材料所预期的过低。

关于选择 V 形腔还是 Smith，没有确定的答案，因为两者都基于一个微表面轮廓并且在数学上是良定义的。V 形腔计算开销更小且通用——在数学上可用于任何法线分布——但真实感较差。相比之下，基于 Smith 的模型更精确，但需要专门的推导，且求值有时开销较大。因此这一选择是真实感与性能之间的权衡。

<!-- 源 PDF 页 35 -->

## 5 Stretch Invariance of the Masking Function（遮蔽函数的拉伸不变性）

本节研究当构形被拉伸时，遮蔽函数与斜率分布的不变性。我们利用这一知识推导形状不变各向异性分布的 Smith 遮蔽函数。

### 5.1 Masking Probability Invariance（遮蔽概率不变性）

图 13 展示了在给定出射方向下，拉伸一维（1D）构形对微表面遮蔽的影响。拉伸构形就像拉伸图像，即一个维度乘以一个常数因子。这一操作不改变构形的拓扑：拉伸后，被遮挡的光线仍然被遮挡，未被遮挡的光线仍然未被遮挡。这是一个关键性质：当构形中涉及的所有斜率同时被缩放时，遮蔽概率对构形拉伸不变。这包括微表面的斜率以及出射方向所关联的斜率；它们都被拉伸因子的倒数缩放。因此斜率分布的宽度也按拉伸因子的倒数被拉伸。

**图 13. 把一维构形拉伸 2 倍不会改变遮蔽概率 $G$，但构形中所有斜率都被缩放 $1/2$。这包括微表面的斜率以及出射方向所关联的斜率。**

### 5.2 The Distribution of Slopes（斜率分布）

若微表面是一个高度场，微表面的高度分布通常记为 $P_1(h)$。微表面的斜率是高度的梯度：

<!-- 源 PDF 页 36 -->

$(x_{\tilde{m}},y_{\tilde{m}})=\nabla h$，即它们度量微表面高度在空间上如何变化。微表面的斜率分布记为 $P^{22}(x_{\tilde{m}},y_{\tilde{m}})$，其中

$$
\tilde{m} = (x_{\tilde{m}},y_{\tilde{m}}) = \left(-\frac{x_m}{z_m},-\frac{y_m}{z_m}\right) = -\tan\theta_m(\cos\phi_m,\sin\phi_m)
\tag{61}
$$

是与法线 $\omega_m=(x_m,y_m,z_m)$ 关联的斜率，反之

$$
\omega_m = \frac{(-x_{\tilde{m}},-y_{\tilde{m}},1)}{\sqrt{x_{\tilde{m}}^2+y_{\tilde{m}}^2+1}}.
\tag{62}
$$

斜率分布必然是归一化的：

$$
\int_{-\infty}^{\infty}\int_{-\infty}^{\infty} P^{22}(x_{\tilde{m}},y_{\tilde{m}})\,dx_{\tilde{m}}\,dy_{\tilde{m}} = 1,
\tag{63}
$$

而法线分布由它构造：

$$
D(\omega_m) = \frac{P^{22}(x_{\tilde{m}},y_{\tilde{m}})}{\cos^4\theta_m}.
\tag{64}
$$

当需要显式写出粗糙度参数时，对各向同性分布我们使用记号 $D(\omega_m,\alpha)$ 与 $P^{22}(x_{\tilde{m}},y_{\tilde{m}},\alpha)$，对各向异性分布使用 $D(\omega_m,\alpha_x,\alpha_y)$ 与 $P^{22}(x_{\tilde{m}},y_{\tilde{m}},\alpha_x,\alpha_y)$。

<!-- 源 PDF 页 37 -->

### 5.3 Isotropic Shape-Invariant Distributions of Slopes（各向同性形状不变的斜率分布）

**Shape Invariance（形状不变性）**

若干各向同性的参数化斜率分布 $P^{22}$ 依赖于粗糙度参数 $\alpha$，改变 $\alpha$ 等价于拉伸分布而不改变其形状。当斜率分布仅依赖于法线（角度为 $\theta_m$）的斜率幅值 $\tan\theta_m=\sqrt{x_{\tilde{m}}^2+y_{\tilde{m}}^2}$ 与粗糙度参数 $\alpha$ 之比 $\frac{\tan\theta_m}{\alpha}$ 时，就是这种情况：

$$
P^{22}(x_{\tilde{m}},y_{\tilde{m}},\alpha) = \frac{1}{\alpha^2} f\left(\frac{\sqrt{x_{\tilde{m}}^2+y_{\tilde{m}}^2}}{\alpha}\right) = \frac{1}{\alpha^2} f\left(\frac{\tan\theta_m}{\alpha}\right),
\tag{65}
$$

其中 $f$ 是定义分布形状的一维函数。这些斜率分布是*形状不变的*，因为具有这一性质的分布总是具有相同的形状 $f$，只是被粗糙度参数拉伸和缩放：

$$
P^{22}(x_{\tilde{m}},y_{\tilde{m}},\alpha) = \frac{1}{\lambda^2} P^{22}\left(\frac{x_{\tilde{m}}}{\lambda},\frac{y_{\tilde{m}}}{\lambda},\frac{\alpha}{\lambda}\right), \quad\text{for any }\lambda>0.
\tag{66}
$$

如图 13 所示，对于各向同性形状不变的斜率分布，拉伸构形等价于把粗糙度参数 $\alpha$ 与出射向量的斜率按同一因子缩放。这意味着遮蔽函数只依赖于变量 $a=\frac{1}{\alpha\tan\theta_o}$，其中 $\frac{1}{\tan\theta_o}$ 是出射方向的斜率²。

**Beckmann Distribution（Beckmann 分布）**

$$
P^{22}(x_{\tilde{m}},y_{\tilde{m}}) = \frac{1}{\pi\alpha^2}\exp\left(-\frac{x_{\tilde{m}}^2+y_{\tilde{m}}^2}{\alpha^2}\right),
\tag{67}
$$

$$
D(\omega_m) = \frac{\chi^+(\omega_m\cdot\omega_g)}{\pi\alpha^2\cos^4\theta_m}\exp\left(-\frac{\tan^2\theta_m}{\alpha^2}\right),
\tag{68}
$$

$$
\Lambda(\omega_o) = \operatorname{erf}(a) - \frac{1}{2} + \frac{1}{2a\sqrt{\pi}}\exp(-a^2).
\tag{69}
$$

其中 $a=\frac{1}{\alpha\tan\theta_o}$。Walter 等人 [Walter et al. 2007] 为 $G_1(\omega_o)=\frac{1}{1+\Lambda(\omega_o)}$ 提出了一个精确的有理近似，我们可以用它来近似 $\Lambda(\omega_o)$（通过 $\Lambda(\omega_o)=\frac{1-G_1(\omega_o)}{G_1(\omega_o)}$）：

$$
\Lambda(\omega_o) \approx
\begin{cases}
\dfrac{1-1.259a+0.396a^2}{3.535a+2.181a^2} & \text{if } a<1.6\\[6pt]
0 & \text{otherwise.}
\end{cases}
$$

**GGX Distribution（GGX 分布）**

$$
P^{22}(x_{\tilde{m}},y_{\tilde{m}}) = \frac{1}{\pi\alpha^2}\,\frac{1}{\left(1+\frac{x_{\tilde{m}}^2+y_{\tilde{m}}^2}{\alpha^2}\right)^2},
\tag{70}
$$

$$
D(\omega_m) = \frac{\chi^+(\omega_m\cdot\omega_g)}{\pi\alpha^2\cos^4\theta_m}\,\frac{1}{\left(1+\frac{\tan^2\theta_m}{\alpha^2}\right)^2},
\tag{71}
$$

$$
\Lambda(\omega_o) = \frac{-1+\sqrt{1+\frac{1}{a^2}}}{2},
\tag{72}
$$

其中 $a=\frac{1}{\alpha\tan\theta_o}$。

**Shape-variant distributions（形状可变的分布）**

应当注意，并非所有分布都是形状不变的。例如，Phong 分布就不是，因为它无法写成式 (65) 的形式。换言之，随着粗糙度变化，Phong 分布的形状会改变。

> ² 对给定角度 $\theta$ 的方向，该方向的斜率为 $\frac{1}{\tan\theta}$，不应与和该方向正交的微表面单元的斜率 $\tan\theta$ 混淆。

<!-- 源 PDF 页 38 -->

### 5.4 Anisotropic Shape-Invariant Distributions of Slopes（各向异性形状不变的斜率分布）

**Shape Invariance（形状不变性）**

同样的形状不变分布，如果按依赖方位角的因子拉伸形状，就可以是各向异性的。斜率在每个方向上分别加权，式 (65) 被替换为

$$
P^{22}(x_{\tilde{m}},y_{\tilde{m}},\alpha_x,\alpha_y) = \frac{1}{\alpha_x\alpha_y} f\left(\sqrt{\frac{x_{\tilde{m}}^2}{\alpha_x^2}+\frac{y_{\tilde{m}}^2}{\alpha_y^2}}\right) = \frac{1}{\alpha_x\alpha_y} f\left(\tan\theta_m\sqrt{\frac{\cos^2\phi_m}{\alpha_x^2}+\frac{\sin^2\phi_m}{\alpha_y^2}}\right),
\tag{73}
$$

其中 $(-\tan\theta_m\cos\phi_m,-\tan\theta_m\sin\phi_m)=(x_{\tilde{m}},y_{\tilde{m}})$ 是斜率，$\alpha_x$ 与 $\alpha_y$ 分别是分布在 $x$ 轴与 $y$ 轴方向上的拉伸系数。形状不变性质写作

$$
P^{22}(x_{\tilde{m}},y_{\tilde{m}},\alpha_x,\alpha_y) = \frac{1}{\lambda_x\lambda_y}\, P^{22}\left(\frac{x_{\tilde{m}}}{\lambda_x},\frac{y_{\tilde{m}}}{\lambda_y},\frac{\alpha_x}{\lambda_x},\frac{\alpha_y}{\lambda_y}\right), \quad\text{for any }\lambda_x,\lambda_y>0.
\tag{74}
$$

**Derivation of the Masking Function（遮蔽函数的推导）**

图 14 展示了如何通过拉伸表面把各向同性形状不变分布变换为各向异性分布。反之，任何具有各向异性分布的构形都可以变换回具有各向同性分布的构形。

我们利用这一性质推导各向异性分布的遮蔽函数。我们从具有形状不变各向异性分布（参数为 $\alpha_x$ 与 $\alpha_y$）、出射向量为 $\omega_o=(x_o,y_o,z_o)$ 的构形出发。将 $x$ 轴方向拉伸 $\frac{\alpha_x}{\alpha_y}$ 倍后，表面粗糙度变为

$$
\alpha'_x = \alpha_x\,\frac{\alpha_y}{\alpha_x} = \alpha_y,
\tag{75}
$$

$$
\alpha'_y = \alpha_y.
\tag{76}
$$

拉伸后的表面是各向同性的，粗糙度为 $\alpha_y$；拉伸后的出射向量及其斜率为

$$
\omega'_o = \left(\frac{\alpha_x}{\alpha_y}x_o,y_o,z_o\right) = \left(\frac{\alpha_x}{\alpha_y}\cos\phi_o\sin\theta_o,\ \sin\phi_o\sin\theta_o,\ \cos\theta_o\right),
\tag{77}
$$

$$
\frac{1}{\tan\theta'_o} = \frac{z_o}{\sqrt{\frac{\alpha_x^2}{\alpha_y^2}x_o^2+y_o^2}} = \frac{1}{\sqrt{\frac{\alpha_x^2}{\alpha_y^2}\cos^2\phi_o+\sin^2\phi_o}\,\tan\theta_o}.
\tag{78}
$$

各向同性分布的遮蔽函数只依赖于比值 $a=\frac{1}{\alpha\tan\theta_o}$。

<!-- 源 PDF 页 39 -->

由于 $\alpha=\alpha_y$，拉伸后表面的比值为

$$
\begin{aligned}
a' &= \frac{1}{\alpha_y\tan\theta'_o}
= \frac{1}{\alpha_y\sqrt{\frac{\alpha_x^2}{\alpha_y^2}\cos^2\phi_o+\sin^2\phi_o}\,\tan\theta_o} \\
&= \frac{1}{\sqrt{\cos^2\phi_o\,\alpha_x^2+\sin^2\phi_o\,\alpha_y^2}\,\tan\theta_o}
= \frac{1}{\alpha_o\tan\theta_o},
\end{aligned}
\tag{79}
$$

其中

$$
\alpha_o = \sqrt{\cos^2\phi_o\,\alpha_x^2+\sin^2\phi_o\,\alpha_y^2}
\tag{80}
$$

是投影到出射方向上的粗糙度。这表明，与给定各向异性形状不变斜率分布关联的遮蔽函数，本质上与各向同性版本相同。唯一的区别在于，它由各向异性表面投影到出射方向上的粗糙度来参数化。我们利用这一性质推导各向异性 Beckmann 与 GGX 分布的遮蔽函数。

**Anisotropic Beckmann Distribution（各向异性 Beckmann 分布）**

$$
P^{22}(x_{\tilde{m}},y_{\tilde{m}}) = \frac{1}{\pi\alpha_x\alpha_y}\exp\left(-\frac{x_{\tilde{m}}^2}{\alpha_x^2}-\frac{y_{\tilde{m}}^2}{\alpha_y^2}\right),
\tag{81}
$$

$$
D(\omega_m) = \frac{\chi^+(\omega_m\cdot\omega_g)}{\pi\alpha_x\alpha_y\cos^4\theta_m}\exp\left(-\tan^2\theta_m\left(\frac{\cos^2\phi_m}{\alpha_x^2}+\frac{\sin^2\phi_m}{\alpha_y^2}\right)\right),
\tag{82}
$$

$$
\Lambda(\omega_o) = \frac{\operatorname{erf}(a)-1}{2} + \frac{1}{2a\sqrt{\pi}}\exp(-a^2),
\tag{83}
$$

其中 $a=\frac{1}{\alpha_o\tan\theta_o}$，$\alpha_o$ 由式 80 定义。各向同性 Beckmann 分布的 $\Lambda$ 近似同样可以使用。

**Anisotropic GGX Distribution（各向异性 GGX 分布）**

$$
P^{22}(x_{\tilde{m}},y_{\tilde{m}}) = \frac{1}{\pi\alpha_x\alpha_y}\,\frac{1}{\left(1+\frac{x_{\tilde{m}}^2}{\alpha_x^2}+\frac{y_{\tilde{m}}^2}{\alpha_y^2}\right)^2},
\tag{84}
$$

$$
D(\omega_m) = \frac{\chi^+(\omega_m\cdot\omega_g)}{\pi\alpha_x\alpha_y\cos^4\theta_m}\,\frac{1}{\left(1+\tan^2\theta_m\left(\frac{\cos^2\phi_m}{\alpha_x^2}+\frac{\sin^2\phi_m}{\alpha_y^2}\right)\right)^2},
\tag{85}
$$

$$
\Lambda(\omega_o) = \frac{-1+\sqrt{1+\frac{1}{a^2}}}{2},
\tag{86}
$$

其中 $a=\frac{1}{\alpha_o\tan\theta_o}$，$\alpha_o$ 由式 80 定义。

<!-- 源 PDF 页 40 -->

**图 14. 把二维构形拉伸 2 倍。出射向量的坐标也相应被拉伸。**

<!-- 源 PDF 页 41 -->

### 5.5 More Generalization（更多推广）

**Arbitrary Shape-Invariant Distributions（任意形状不变分布）**

形状不变分布的一个重要性质是：无论粗糙度或各向异性如何，遮蔽函数所需的全部信息都包含在同一个一维函数 $\Lambda$ 中。因此，只要已知 $\Lambda$，就可以把它用于一整类具有不同粗糙度与各向异性的参数化分布。通过选取任意一维函数 $f$ 并令

$$
D(\omega_m) = \frac{c}{\alpha_x\alpha_y\cos^4\theta_m}\, f\left(\tan^2\theta_m\left(\frac{\cos^2\phi_m}{\alpha_x^2}+\frac{\sin^2\phi_m}{\alpha_y^2}\right)\right),
\tag{87}
$$

其中 $c$ 是该分布的常数归一化系数，即可轻松设计自己的形状不变各向异性法线分布。关联的一维函数 $\Lambda\!\left(\frac{1}{\alpha_o\tan\theta_o}\right)$ 可以通过数值方法预先计算并制表，或用有理多项式拟合，正如 Walter 等人对 Beckmann 分布所做的那样。

**Non Axis-Aligned Stretching（非轴对齐拉伸）**

拉伸操作不必是轴对齐的。斜率空间中的一般拉伸可以用一个二次型（quadric）重新定义。设 $Q$ 是一个对称正定矩阵³：

$$
Q^{-1} = \begin{bmatrix} \alpha_x^2 & r_{xy}\,\alpha_x\alpha_y \\ r_{xy}\,\alpha_x\alpha_y & \alpha_y^2 \end{bmatrix},
\tag{88}
$$

其中 $r_{xy}$ 是 $x$ 轴与 $y$ 轴方向拉伸的相关系数。二次型 $Q$ 在斜率的二维欧氏空间中定义了一个内积与范数：

$$
\begin{aligned}
\lVert\tilde{m}\rVert &= \sqrt{\langle\tilde{m},\tilde{m}\rangle} \\
&= \sqrt{\tilde{m}^{T} Q\, \tilde{m}}.
\end{aligned}
\tag{89}
$$

回忆式 (61) 定义的二维向量 $\tilde{m}=-\tan\theta_m(\cos\phi_m,\sin\phi_m)$ 是与法线 $\omega_m$ 关联的斜率。斜率的范数 $\lVert\tilde{m}\rVert$ 描述斜率空间中发生的拉伸，是分布形状 $f$ 的自变量。在无相关的较简单情形（$r_{xy}=0$）下，范数与投影到出射方向上的粗糙度的公式为⁴

$$
\begin{aligned}
\lVert\tilde{m}\rVert^2 &= \tan\theta_m(\cos\phi_m,\sin\phi_m)^{T} Q \tan\theta_m(\sin\phi_m,\cos\phi_m) \\
&= \tan^2\theta_m\left(\frac{\cos^2\phi_m}{\alpha_x^2}+\frac{\sin^2\phi_m}{\alpha_y^2}\right),
\end{aligned}
\tag{90}
$$

$$
\alpha_o^2 = \cos^2\phi_o\,\alpha_x^2 + \sin^2\phi_o\,\alpha_y^2.
\tag{91}
$$

> ³ 在 Beckmann 分布的具体情形中，$\Sigma=\frac{1}{2}Q^{-1}$ 是斜率高斯分布的协方差矩阵。
>
> ⁴ 为方便起见，我们给出的是平方后的结果。

<!-- 源 PDF 页 42 -->

在一般情形（$r_{xy}\neq 0$）下，我们得到

$$
\begin{aligned}
\lVert\tilde{m}\rVert^2 &= \tan\theta_m(\cos\phi_m,\sin\phi_m)^{T} Q \tan\theta_m(\sin\phi_m,\cos\phi_m) \\
&= \tan^2\theta_m\left(\frac{\cos^2\phi_m\,\alpha_y^2+\sin^2\phi_m\,\alpha_x^2-2\cos\phi_m\sin\phi_m\,r_{xy}\alpha_x\alpha_y}{\alpha_x^2\alpha_y^2-r_{xy}^2\alpha_x^2\alpha_y^2}\right),
\end{aligned}
\tag{92}
$$

$$
\alpha_o^2 = \cos^2\phi_o\,\alpha_x^2 + \sin^2\phi_o\,\alpha_y^2 + 2\cos\phi_o\sin\phi_o\,r_{xy}\alpha_x\alpha_y.
\tag{93}
$$

例如，LEADR 映射使用了相关 Beckmann 分布 [Dupuy et al. 2013]。注意，把相关系数 $r_{xy}\in[-1,1]$ 设为非零会改变 $D$ 的常数归一化因子。

**Vertical Shearing and Non-Centered Distributions（垂直剪切与非中心分布）**

图 15 表明遮蔽函数在垂直剪切下同样不变。对构形施加垂直剪切，等价于把构形中所有斜率加上一个常数值的偏移。与前面一样，这包括微表面的斜率以及出射方向所关联的斜率。我们用术语“中介表面”（mesosurface）来指微表面的平均斜率 $\bar{\tilde{m}}=(\bar{x}_{\tilde{m}},\bar{y}_{\tilde{m}})$：

$$
(\bar{x}_{\tilde{m}},\bar{y}_{\tilde{m}}) = \int_{-\infty}^{+\infty}\int_{-\infty}^{+\infty} (x_{\tilde{m}},y_{\tilde{m}})\, P^{22}(x_{\tilde{m}},y_{\tilde{m}})\, dx_{\tilde{m}}\, dy_{\tilde{m}},
\tag{94}
$$

它在图中用蓝色表示。这对应于斜率分布的中心。若分布不是以原点为中心，即 $\bar{\tilde{m}}\neq(0,0)$，则必须在计算分布形状 $f$ 的自变量以及遮蔽函数的因子 $a$ 时计入偏移 $\bar{\tilde{m}}$：

$$
\begin{aligned}
\lVert\tilde{m}\rVert^2 &= (\tan\theta_m(\cos\phi_m,\sin\phi_m)+(\bar{x}_{\tilde{m}},\bar{y}_{\tilde{m}}))^{T} Q\,(\tan\theta_m(\cos\phi_m,\sin\phi_m)+(\bar{x}_{\tilde{m}},\bar{y}_{\tilde{m}})) \\
&= \frac{(\tan\theta_m\cos\phi_m+\bar{x}_{\tilde{m}})^2\alpha_y^2}{\alpha_x^2\alpha_y^2-r_{xy}^2\alpha_x^2\alpha_y^2} + \frac{(\tan\theta_m\sin\phi_m+\bar{y}_{\tilde{m}})^2\alpha_x^2}{\alpha_x^2\alpha_y^2-r_{xy}^2\alpha_x^2\alpha_y^2} \\
&\quad - 2\,\frac{(\tan\theta_m\cos\phi_m+\bar{x}_{\tilde{m}})(\tan\theta_m\sin\phi_m+\bar{y}_{\tilde{m}})\,r_{xy}\alpha_x\alpha_y}{\alpha_x^2\alpha_y^2-r_{xy}^2\alpha_x^2\alpha_y^2},
\end{aligned}
\tag{95}
$$

$$
a = \frac{\frac{1}{\tan\theta_o}-(\cos\phi_o\,\bar{x}_{\tilde{m}}+\sin\phi_o\,\bar{y}_{\tilde{m}})}{\alpha_o},
\tag{96}
$$

$$
\alpha_o^2 = \cos^2\phi_o\,\alpha_x^2 + \sin^2\phi_o\,\alpha_y^2 + 2\cos\phi_o\sin\phi_o\,r_{xy}\alpha_x\alpha_y.
\tag{97}
$$

注意，垂直剪切不影响投影粗糙度 $\alpha_o$ 与分布的归一化因子。这是合理的，因为拉伸会改变分布的形状、从而改变粗糙度，而剪切只是平移分布而不改变其形状。由于粗糙度与归一化因子在剪切（它会改变所有斜率，进而改变法线向量）下不变，人们容易以为它们在法线旋转下也可能不变。

<!-- 源 PDF 页 43 -->

但事实并非如此，因为从法线向量到微表面斜率的映射，并不会把向量的旋转变换为斜率值的平移。

通常，斜率分布以 0 为中心，这意味着中介表面与几何表面一致。然而，当宏观几何被另一种高频表示所放大时，这一假设并不成立。凹凸贴图、法线贴图或位移贴图的根本目的，正是通过扰动宏观法线来生成中介法线（mesonormal）。例如，在 Olano 与 Baker 的 LEAN 映射 [Olano and Baker 2010] 中，使用了多尺度非中心高斯斜率分布。在这种情况下，斜率分布几乎从不以 0 为中心。若渲染是物理上合理的，就必须使用推广到非中心分布的遮蔽函数，以确保一切仍然良定义。幸运的是，垂直剪切不变性表明：非中心微表面的遮蔽函数，与把斜率整体偏移后的中心微表面的遮蔽函数相同。这一性质被用于 LEADR 映射 [Dupuy et al. 2013]，其中微表面理论被推广到非中心分布。

对非中心分布的另一重要考量是：可见投影面积必须由中介法线计算。BRDF 中的因子 $\cos\theta_o$ 必须替换为中介表面的投影面积，即 $\frac{\omega_{\bar{m}}\cdot\omega_o}{\omega_{\bar{m}}\cdot\omega_g}$，其中 $\omega_{\bar{m}}$ 是中介表面的法线。当中介表面就是几何表面时，有 $\omega_{\bar{m}}=\omega_g$，于是回到 $\frac{\omega_{\bar{m}}\cdot\omega_o}{\omega_{\bar{m}}\cdot\omega_g}=\frac{\cos\theta_o}{1}$，因此这是一致的。更多细节见 LEADR 映射论文。

**图 15. 一维构形的垂直剪切。遮蔽概率 $G_1$ 不变，但构形中所有斜率都加上一个常数偏移 $\bar{x}_{\tilde{m}}$。这包括微表面的斜率以及出射方向所关联的斜率。斜率分布被平移 $\bar{x}_{\tilde{m}}$，不再以 0 为中心。**

*图 15 中的标注：slope of outgoing direction $=\frac{1}{\tan\theta_o}$（出射方向的斜率）、distribution of slopes（斜率分布）、$G=1$、$G=0$、$\bar{x}_{\tilde{m}}$、$\tan\theta_o$。*

<!-- 源 PDF 页 44 -->

## 6 The Smith Joint Masking-Shadowing Function（Smith 联合遮蔽-阴影函数）

本节中，我们回顾 Smith 遮蔽函数在光线方向上的使用（即作为阴影函数），以及它与遮蔽函数联合的形式：遮蔽-阴影函数。我们回顾遮蔽-阴影函数的四种不同形式。每种形式都使用第 5 节定义的函数 $\Lambda$——分别对出射方向（$\Lambda(\omega_o)$）与入射方向（$\Lambda(\omega_i)$）求值——并以不同方式组合它们，从而产生不同的性质。

**Separable Masking and Shadowing（可分离的遮蔽与阴影）**

遮蔽-阴影函数最简单、使用最广的变体，是 Walter 等人 [2007] 推广的可分离形式。在这种形式中，遮蔽与阴影被假定为相互独立，分别计算后再相乘：

$$
G_2(\omega_o,\omega_i,\omega_m) = G_1(\omega_o,\omega_m)\,G_1(\omega_i,\omega_m)
= \frac{\chi^+(\omega_o\cdot\omega_m)}{1+\Lambda(\omega_o)}\,\frac{\chi^+(\omega_i\cdot\omega_m)}{1+\Lambda(\omega_i)}.
\tag{98}
$$

该形式不建模遮蔽与阴影之间的相关性，因此总是过高估计阴影，因为如下一节所述，相关性总是存在的。

**Height-Correlated Masking and Shadowing（高度相关的遮蔽与阴影）**

更精确的遮蔽-阴影函数形式会建模由微表面高度引起的遮蔽与阴影之间的相关性 [Ross et al. 2005]。直观上，微表面单元在微表面中位置越高，它在出射方向上可见（未被遮蔽，unmasked）与在入射方向上可见（未被投上阴影，unshadowed）的概率就同时越大。因此，遮蔽与阴影通过微表面单元的高度而相关。这种相关性由下述联合遮蔽-阴影函数形式加以考虑：

$$
G_2(\omega_o,\omega_i,\omega_m) = \frac{\chi^+(\omega_o\cdot\omega_m)\,\chi^+(\omega_i\cdot\omega_m)}{1+\Lambda(\omega_o)+\Lambda(\omega_i)}.
\tag{99}
$$

当出射与入射方向相距较远时，该形式是准确的；但当两个方向接近时，它过高估计阴影。我们建议在实践中使用式 (99)，因为它比式 (98) 的可分离形式更精确，而计算复杂度相当。我们在附录 B 中回顾该形式的推导。

**Direction-Correlated Masking and Shadowing（方向相关的遮蔽与阴影）**

当出射与入射方向彼此接近时，遮蔽与阴影也会强烈相关。典型地，当 $\omega_o=\omega_i$ 时，遮蔽与阴影完全相关，因为从方向 $\omega_o$ 可见的微表面单元从方向 $\omega_i$ 也可见。此时，

<!-- 源 PDF 页 45 -->

阴影应从 BRDF 中去除，因为被阴影的微表面单元从方向 $\omega_i$ 不可见，因而从 $\omega_o$ 也不可见。这被称为“热点效应”（hotspot effect）：当视线与光线方向平行时，阴影消失⁵。由于 BRDF 建模的是沿出射方向测量到的辐射亮度，若表面上存在阴影但不可见，那么它就不应成为 BRDF 的一部分。

当 $\omega_o$ 与 $\omega_i$ 具有相同的方位角时，达到完全相关。此时遮蔽-阴影函数可用遮蔽与阴影的最小值代替。Ashikhmin 等人 [2000] 通过把式 (98) 的可分离形式与两个方向完全相关的情形混合，来考虑方向相关性：

$$
G_2(\omega_o,\omega_i,\omega_m) = \lambda(\phi)\,G_1(\omega_o,\omega_m)\,G_1(\omega_i,\omega_m) + (1-\lambda(\phi))\min\big(G_1(\omega_o,\omega_m),G_1(\omega_i,\omega_m)\big).
\tag{100}
$$

其中 $\lambda(\phi)$ 是一个经验因子，与接下来介绍的 Ginneken 等人的因子类似。由于作者没有函数 $\Lambda$ 的 Smith 解析表达式，他们必须分别计算遮蔽与阴影。这就是为什么他们必须混合可分离形式与完全相关形式，而无法把高度相关性纳入他们的模型。

**Height-Direction-Correlated Masking and Shadowing（高度-方向相关的遮蔽与阴影）**

通过在高度相关形式中引入方向相关因子 $\lambda$，可以对遮蔽与阴影之间的方向相关性建模：

$$
G_2(\omega_o,\omega_i,\omega_m) = \frac{\chi^+(\omega_o\cdot\omega_m)\,\chi^+(\omega_i\cdot\omega_m)}{1+\max(\Lambda(\omega_o),\Lambda(\omega_i))+\lambda(\omega_o,\omega_i)\min(\Lambda(\omega_o),\Lambda(\omega_i))}.
\tag{101}
$$

这里，当出射与入射方向平行且 $\lambda=0$ 时，遮蔽与阴影完全相关。随着两方向之间的夹角增大、$\lambda$ 增大到 1，相关性减小。此时遮蔽与阴影不再具有方向相关性，公式回到高度相关形式。

Ginneken 等人 [1998] 提出了经验因子 $\lambda=\frac{4.41\phi}{4.41\phi+1}$——它依赖于 $\phi$，即 $\omega_o$ 与 $\omega_i$ 之间的方位角差——并且与表面粗糙度无关。Heitz 等人最近对该问题进行了更深入的研究，并给出了 $\lambda(\omega_o,\omega_i)$ 的解析近似，当 $D$ 为 Beckmann 分布时该近似纳入了表面粗糙度 [Heitz et al. 2013]。该结果仅针对各向同性 Beckmann 分布给出，但利用第 5 节的拉伸不变性可以轻松把它推广到各向异性 Beckmann 分布。该形式完美地建模了遮蔽与阴影的相关性，

> ⁵ 这并不意味着阴影不再存在，只是说从这个特定的观察方向看不到它们。

<!-- 源 PDF 页 46 -->

因此比式 (98)、(99)、(100) 给出的形式更精确。推导实用的 $\lambda$ 形式以及推广到非高斯分布仍是开放问题。

## 7 Discussion and Future Work（讨论与未来工作）

本节中，我们讨论本文推导所引出的若干想法，并对可能的未来工作提出一些思考。

**Deriving the Smith Masking Function for Other Commonly Used Models（为其他常用模型推导 Smith 遮蔽函数）**

我们已经看到，对 Beckmann 与 GGX 分布可以推导出 Smith 遮蔽函数的闭式解析形式（原文写作“如第 2 节所回顾的”，相关内容实际见 5.3 节）。然而，对其他常用的法线分布，遮蔽函数并不总能解析积分。

一个重要的例子是 Phong 分布⁶ [Walter et al. 2007]。Walter 等人建议使用 Beckmann 分布的 Smith 遮蔽函数，因为在低粗糙度下两者外观相似。然而粗糙度越大，误差就越显著。为 Phong 分布推导专门用于函数 $\Lambda$ 的解析近似将很有意义。Walter 等人为 Beckmann 提出了这样的近似，因为它比解析解开销更小。对 Beckmann 而言这样做很容易，因为如第 5 节所述 Beckmann 是形状不变的，分布中包含的信息只是一维的。的确，形状不变分布及其关联的遮蔽函数只依赖于斜率幅值与粗糙度之比 $a=\frac{\lVert\tilde{m}\rVert}{\alpha}$。这就是为什么遮蔽中使用的函数 $\Lambda$ 可以编码为变量 $a$ 的一维函数，而对 Beckmann 分布它可以高效地用有理多项式表示。对 Phong 分布做同样的事则不那么直接，因为它不是形状不变的，无法表示为 $a$ 的一维函数。不过，完全可以把 $\theta$ 与 $\alpha$ 合并成另一个中间量，使 Phong 的 $\Lambda$ 函数成为它的一维函数；或者改为寻找一个精确的二维拟合。

另一个例子是 GGX 分布的推广形式 GTR [Burley 2012]，其遮蔽函数尚待发现。

**Correlation of Masking-Shadowing（遮蔽-阴影的相关性）**

正如第 6 节所见，把遮蔽与阴影相乘是非常粗糙的近似，因为这些效应可能相关。对任意法线分布推导相关遮蔽-阴影函数的精确且实用的形式，仍是一个开放问题。

> ⁶ 这里“Phong 分布”指 Walter 等人回顾的法线分布。不要把它与 Phong BRDF（不是基于微表面的模型）或原始 Blinn-Phong BRDF（使用未归一化的分布）混淆。

<!-- 源 PDF 页 47 -->

**Multiple Scattering（多次散射）**

对多次散射建模，是引入我们常见 BRDF 模型难以表达的效果的一种可能途径。例如，与实测材质相比，Beckmann、Phong 甚至 GGX 都被认为具有过短的“尾部” [Burley 2012]。图形学社区的第一反应是保留标准 BRDF 表述并调整法线分布。例如，Bagher 等人 [2012] 使用平移 Gamma 分布来拟合实测材质。该分布计算与积分都很复杂，而且他们还必须调整 Fresnel 项才能让模型拟合数据。最终，他们的模型作为拟合工具表现良好，但已不再具有物理意义。同样，Burley [2012] 把 GGX 推广为 GTR，以构造具有更长尾部的 BRDF，从而更精确地表示实测材质。但 GTR 没有可用的遮蔽函数，因此他改用调整过的遮蔽函数，违背了与法线分布之间的基本联系。看来我们几乎已经到达该模型可行的极限。然而，在追求物理精确性的竞赛中，我们不断把它推得更远，有时甚至以违背模型物理基础为代价，这适得其反。

与其继续发明更复杂的模型参数化方式，我们不如自问：实测数据中的某些效应是否根本缺失于模型之中，从而转而考虑扩展模型。对多次散射建模在这里似乎是一个很好的候选方向，事实上物理学文献中已经研究过 [Bourlier and Berginc 2004]。然而这些模型相当复杂，因为物理学界追求的是精确性而非易实现性。为计算机图形学应用以简单实用的方式对它建模的首次尝试，可以结合能量守恒知识与经验观察。在 3.2 节中我们表明，常见微表面 BRDF 引入阴影，是因为它们只建模第一次散射事件。一条有趣的未来研究路径是引入带多次散射的 BRDF 模型：

$$
\rho(\omega_o,\omega_i) = \rho_1(\omega_o,\omega_i) + \rho_{2+}(\omega_o,\omega_i),
\tag{102}
$$

其中 $\rho_1(\omega_o,\omega_i)$ 是通常的 BRDF，建模纳入阴影的第一次散射；$\rho_{2+}(\omega_o,\omega_i)$ 则是新的多次散射函数。我们知道，多次散射 BRDF 模型通过白炉检验（当 Fresnel 设为 1 时）：

$$
\begin{aligned}
\int_{\Omega_i} \rho(\omega_o,\omega_i)\,\lvert\omega_g\cdot\omega_i\rvert\,d\omega_i
&= \int_{\Omega_i} \rho_1(\omega_o,\omega_i)\,\lvert\omega_g\cdot\omega_i\rvert\,d\omega_i
+ \int_{\Omega} \rho_{2+}(\omega_o,\omega_i)\,\lvert\omega_g\cdot\omega_i\rvert\,d\omega_i \\
&= 1,
\end{aligned}
\tag{103}
$$

并且多次散射项中的能量将完全由第一次散射项中阴影造成的能量损失决定：

<!-- 源 PDF 页 48 -->

$$
E_{2+} = \int_{\Omega_i} \rho_{2+}(\omega_o,\omega_i)\,\lvert\omega_g\cdot\omega_i\rvert\,d\omega_i = 1 - \int_{\Omega_i} \rho_1(\omega_o,\omega_i)\,\lvert\omega_g\cdot\omega_i\rvert\,d\omega_i.
\tag{104}
$$

$\rho_{2+}$ 的形状可以通过在粗糙表面样本上计算蒙特卡洛模拟等方式来研究。如果它的形状很简单，那么作为第一近似，我们可以用范数为 $E_{2+}$ 的解析函数（例如单个波瓣）来建模 $\rho_{2+}$。当 Fresnel 不为 1（表面透射）时，$E_{2+}$ 还应依赖于 $F$。作为第一近似，可以把它乘以 $F$ 的平均可见值，后者可通过下式预先计算

$$
\bar{F}_{\omega_o} = \int_{\Omega} F(\omega_o,\omega_m)\,D_{\omega_o}(\omega_m)\,d\omega_m,
\tag{105}
$$

并存储在查找表中。注意，乘以 $\bar{F}_{\omega_o}$ 只会按照第一次弹射后透射的光线比例来重新缩放 $E_{2+}$。也许多次弹射后的平均 Fresnel 值也可以预先计算。一般来说，由于多次散射倾向于平滑函数，可以合理预期它能用简单的解析函数或小型预计算查找纹理来高效表示与存储。

## 8 Conclusion（结论）

在本文中，我们回顾了遮蔽函数如何通过可见微表面的投影面积与法线分布相联系。利用这一知识并结合微表面轮廓的选择，我们表明可以推导出遮蔽函数的精确形式。我们分别针对 Smith 微表面轮廓（假设法线/遮蔽独立性）与 V 形腔微表面轮廓（假设由 V 形腔构成的独立微表面）完成了这些推导。我们说明了为什么后一个模型在数学上良定义却不真实。在此基础上，我们定义了可见法线分布，并用它推导 BRDF 的常见形式，强调了与归一化及能量守恒的联系。在推导过程中，我们引入了阴影并回顾了不同的阴影模型。我们证明了遮蔽函数具有拉伸不变性，并展示了如何利用这一性质把已知结果推广到各向异性法线分布。我们表明，阴影必须是 BRDF 模型常见形式的一部分，因为该形式只纳入微表面上发生的第一次散射事件。我们引入了弱白炉检验，可用于验证这类 BRDF 是否良定义。

在最后一节中，我们讨论了图形学社区至今仍在使用的、来自 1970 年代的 BRDF 模型 [Cook and Torrance 1982] 的局限。最后我们提出，通过扩展该模型，应当能够表示

<!-- 源 PDF 页 49 -->

实测材质中的更多效应，而且方式简单实用，而不是继续通过引入新的法线分布来探索其参数化——那样只会越来越复杂、因而越来越不实用。

### Acknowledgements（致谢）

我要感谢 Sébastien Lagarde，他鼓励我撰写本文并提供了初步反馈；感谢 Stephen Hill 与 Naty Hoffman 的建议与大量修正；感谢 Jonathan Dupuy 与我关于微表面理论的无数讨论。由于 JCGT 匿名审稿人的工作，本文相对投稿版本也有了显著改进。本工作部分由 Galaxy/veRTIGE 项目 #ANR-10-CORD-006 与 SimeOne 项目 #ANR-10-JCJC-0207 资助。

## References（参考文献）

以下条目保留英文原貌（含原文条目末尾的引用页码）。

- ASHIKMIN, M., PREMOŽE, S., AND SHIRLEY, P. 2000. A microfacet-based brdf generator. In Proc. SIGGRAPH '00, 65–74. 50, 53, 69, 70, 92
- BAGHER, M. M., SOLER, C., AND HOLZSCHUCH, N. 2012. Accurate fitting of measured reflectances using a shifted gamma micro-facet distribution. Comp. Graph. Forum 31, 4 (June), 1509–1518. 94
- BECKMANN, P., AND SPIZZICHINO, A. 1963. The scattering of electromagnetic waves from rough surfaces. International series of monographs on electromagnetic waves. Pergamon Press. 49
- BOURLIER, C., AND BERGINC, G. 2004. Multiple scattering in the high-frequency limit with second-order shadowing function from 2d anisotropic rough dielectric surfaces. Waves in Random Media 14, 3, 253–276. 94
- BOURLIER, C., SAILLARD, J., AND BERGINC, G. 2000. Effect of correlation between shadowing and shadowed points on the wagner and smith monostatic one-dimensional shadowing functions. IEEE Trans. on Antennas and Propagation 48, 3, 437–446. 70
- BROWN, G. 1980. Shadowing by non-gaussian random surfaces. IEEE Trans. on Antennas and Propagation 28, 6 (nov), 788–790. 70, 100
- BURLEY, B. 2012. Physically-based shading at disney. In ACM SIGGRAPH 2012 Courses, ACM, SIGGRAPH '12, 10:1–7. 93, 94
- COOK, R. L., AND TORRANCE, K. E. 1982. A reflectance model for computer graphics. ACM Trans. Graph. 1, 1 (Jan.), 7–24. 49, 71, 72, 95
- DUPUY, J., HEITZ, E., IEHL, J.-C., POULIN, P., NEYRET, F., AND OSTROMOUKHOV, V. 2013. Linear Efficient Antialiased Displacement and Reflectance Mapping. ACM Trans. Graph. 32, 6 (Sept.). 89, 90, 101
- HE, X. D., TORRANCE, K. E., SILLION, F. X., AND GREENBERG, D. P. 1991. A comprehensive physical model for light reflection. In Proceedings of SIGGRAPH '91, 175–186. 78

<!-- 源 PDF 页 50 -->

- HEITZ, E., BOURLIER, C., AND PINEL, N. 2013. Correlation effect between transmitter and receiver azimuthal directions on the illumination function from a random rough surface. Waves in Random and Complex Media 23, 3, 318–335. 92, 101
- KELEMEN, C., AND SZIRMAY-KALOS, L. 2001. A microfacet based coupled specular-matte brdf model with importance sampling. In Eurographics Short Presentations. 78
- MCAULEY, S., HILL, S., HOFFMAN, N., GOTANDA, Y., SMITS, B., BURLEY, B., AND MARTINEZ, A. 2012. Practical physically-based shading in film and game production. In ACM SIGGRAPH 2012 Courses, ACM, SIGGRAPH '12, 10:1–7. 49
- MCAULEY, S., HILL, S., MARTINEZ, A., VILLEMIN, R., PETTINEO, M., LAZAROV, D., NEUBELT, D., KARIS, B., HERY, C., HOFFMAN, N., AND ZAP ANDERSSON, H. 2013. Physically based shading in theory and practice. In ACM SIGGRAPH 2013 Courses, ACM, SIGGRAPH '13, 22:1–8. 49, 77
- OLANO, M., AND BAKER, D. 2010. Lean mapping. In Proceedings of the 2010 ACM SIGGRAPH Symposium on Interactive 3D Graphics and Games, ACM, New York, NY, USA, I3D '10, 181–188. 90
- OREN, M., AND NAYAR, S. K. 1994. Generalization of Lambert's reflectance model. In Proc. SIGGRAPH '94, 239–246. 49, 63, 71
- ROSS, V., DION, D., AND POTVIN, G. 2005. Detailed analytical approach to the gaussian surface bidirectional reflectance distribution function specular component applied to the sea surface. J. Opt. Soc. Am. A 22, 11 (Nov), 2442–2453. 50, 91, 101
- RUMP, M., MÜLLER, G., SARLETTE, R., KOCH, D., AND KLEIN, R. 2008. Photo-realistic rendering of metallic car paint from image-based measurements. Comp. Graph. Forum 27, 2 (Apr.), 527–536. 70
- SCHLICK, C. 1994. An inexpensive brdf model for physically-based rendering. Computer Graphics Forum 13, 233–246. 77
- SMITH, B. 1967. Geometrical shadowing of a random rough surface. IEEE Trans. on Antennas and Propagation 15, 668–671. 50, 70, 77, 101
- VAN GINNEKEN, B., STAVRIDI, M., AND KOENDERINK, J. J. 1998. Diffuse and specular reflectance from rough surfaces. Appl. Opt. 37, 1 (Jan), 130–139. 92
- WALTER, B., MARSCHNER, S. R., LI, H., AND TORRANCE, K. E. 2007. Microfacet models for refraction through rough surfaces. In Proc. Eurographics Symposium on Rendering, EGSR'07, 195–206. 49, 54, 63, 69, 70, 84, 91, 93, 100, 101

<!-- 源 PDF 页 51 -->

## A Derivation of the Masking Function（遮蔽函数的推导）

本节中，我们从式 (41) 出发推导 $G_1^{\text{dist}}(\omega_o)$（为简便记作 $G_1^{\text{dist}}$）：

$$
\cos\theta_o = G_1^{\text{dist}} \int_{\Omega}\langle\omega_o,\omega_m\rangle\,D(\omega_m)\,d\omega_m.
$$

**Slope/Normal Transformations（斜率/法线变换）**

最复杂的一步是计算该积分，它定义在法线空间中。在斜率空间中求解该积分更为方便。我们回忆，与法线 $\omega_m=(x_m,y_m,z_m)$ 关联的表面斜率定义为

$$
\tilde{m}(\omega_m) = (x_{\tilde{m}},y_{\tilde{m}}) = (-x_m/z_m,-y_m/z_m),
\tag{106}
$$

反之

$$
\omega_m(\tilde{m}) = (x_m,y_m,z_m) = \frac{1}{\sqrt{x_{\tilde{m}}^2+y_{\tilde{m}}^2+1}}\,(-x_{\tilde{m}},-y_{\tilde{m}},1),
\tag{107}
$$

并且斜率分布 $P^{22}$ 与法线分布通过下述关系相联系⁷

$$
P^{22}(\tilde{m})\,d\tilde{m} = (\omega_m\cdot\omega_g)\,D(\omega_m)\,d\omega_m.
\tag{108}
$$

在式 (41) 中使用这一变量替换，可以写出

$$
\int_{\Omega}\langle\omega_o,\omega_m\rangle\,D(\omega_m)\,d\omega_m
= \int_{-\infty}^{+\infty}\int_{-\infty}^{+\infty} \frac{\langle\omega_o,\omega_m(\tilde{m})\rangle}{\omega_g\cdot\omega_m(\tilde{m})}\,P^{22}(\tilde{m})\,d\tilde{m},
\tag{109}
$$

其中 $[-\infty,+\infty]^2$ 是定义斜率的二维笛卡尔空间。由于 $\omega_g=(0,0,1)$，可得

$$
\omega_g\cdot\omega_m(\tilde{m}) = \frac{1}{\sqrt{x_{\tilde{m}}^2+y_{\tilde{m}}^2+1}},
\tag{110}
$$

截断点积可以展开为

$$
\langle\omega_o,\omega_m(\tilde{m})\rangle = \frac{\chi^+(-x_o x_{\tilde{m}}-y_o y_{\tilde{m}}+z_o)\,(-x_o x_{\tilde{m}}-y_o y_{\tilde{m}}+z_o)}{\sqrt{x_{\tilde{m}}^2+y_{\tilde{m}}^2+1}},
\tag{111}
$$

于是积分变为

$$
\begin{aligned}
\int_{\Omega}\langle\omega_o,\omega_m\rangle\,D(\omega_m)\,d\omega_m
&= \int_{-\infty}^{+\infty}\int_{-\infty}^{+\infty} \chi^+(-x_o x_{\tilde{m}}-y_o y_{\tilde{m}}+z_o) \\
&\qquad\times (-x_o x_{\tilde{m}}-y_o y_{\tilde{m}}+z_o)\,P^{22}(x_{\tilde{m}},y_{\tilde{m}})\,dx_{\tilde{m}}\,dy_{\tilde{m}}.
\end{aligned}
\tag{112}
$$

> ⁷ 我们回忆，斜率分布与法线分布满足 $\int_{-\infty}^{+\infty}\int_{-\infty}^{+\infty}P^{22}(\tilde{m})\,d\tilde{m}=1$ 以及 $\int_{\Omega}(\omega_m\cdot\omega_g)D(\omega_m)\,d\omega_m=1$。

<!-- 源 PDF 页 52 -->

不失一般性，我们可以假定观察方向与 $x$ 轴对齐（即 $\omega_o=(\sin\theta_0,0,\cos\theta_o)$，原文如此）：

$$
\begin{aligned}
\int_{\Omega}\langle\omega_o,\omega_m\rangle\,D(\omega_m)\,d\omega_m
&= \int_{-\infty}^{+\infty}\int_{-\infty}^{+\infty} \chi^+(-\sin\theta_o x_{\tilde{m}}+\cos\theta_o)\,(-\sin\theta_o x_{\tilde{m}}+\cos\theta_o)\,P^{22}(x_{\tilde{m}},y_{\tilde{m}})\,dx_{\tilde{m}}\,dy_{\tilde{m}} \\
&= \int_{-\infty}^{+\infty} \chi^+(-\sin\theta_o x_{\tilde{m}}+\cos\theta_o)\,(-\sin\theta_o x_{\tilde{m}}+\cos\theta_o)\left(\int_{-\infty}^{+\infty} P^{22}(x_{\tilde{m}},y_{\tilde{m}})\,dy_{\tilde{m}}\right) dx_{\tilde{m}} \\
&= \int_{-\infty}^{+\infty} \chi^+(-\sin\theta_o x_{\tilde{m}}+\cos\theta_o)\,(-\sin\theta_o x_{\tilde{m}}+\cos\theta_o)\,P^{2-}(x_{\tilde{m}})\,dx_{\tilde{m}},
\end{aligned}
\tag{113}
$$

其中 $P^{2-}(x_{\tilde{m}})=\int_{-\infty}^{+\infty}P^{22}(x_{\tilde{m}},y_{\tilde{m}})\,dy_{\tilde{m}}$ 是观察方向（与 $x$ 轴对齐）上的一维斜率分布。由于

$$
-\sin\theta_o x_{\tilde{m}}+\cos\theta_o>0 \;\Rightarrow\; x_{\tilde{m}}<\cot\theta_o,
\tag{114}
$$

我们可以通过改变积分域去掉 Heaviside 函数：

$$
\begin{aligned}
&\int_{-\infty}^{+\infty} \chi^+(-\sin\theta_o x_{\tilde{m}}+\cos\theta_o)\,(-\sin\theta_o x_{\tilde{m}}+\cos\theta_o)\,P^{2-}(x_{\tilde{m}})\,dx_{\tilde{m}} \\
&\quad = \int_{-\infty}^{\cot\theta_o} (-\sin\theta_o x_{\tilde{m}}+\cos\theta_o)\,P^{2-}(x_{\tilde{m}})\,dx_{\tilde{m}}.
\end{aligned}
\tag{115}
$$

现在回到式 (41)：

$$
\cos\theta_o = G_1^{\text{dist}} \int_{-\infty}^{\cot\theta_o} (-\sin\theta_o x_{\tilde{m}}+\cos\theta_o)\,P^{2-}(x_{\tilde{m}})\,dx_{\tilde{m}}.
\tag{116}
$$

两边同除以 $\sin\theta_o$，得到

$$
\cot\theta_o = G_1^{\text{dist}} \int_{-\infty}^{\cot\theta_o} (-x_{\tilde{m}}+\cot\theta_o)\,P^{2-}(x_{\tilde{m}})\,dx_{\tilde{m}}.
\tag{117}
$$

由于微表面分布以 0 为中心，任意方向上的平均斜率为零（即 $\int_{-\infty}^{+\infty} x_{\tilde{m}}P^{2-}(x_{\tilde{m}})\,dx_{\tilde{m}}=0$；原文此处漏印了因子 $x_{\tilde{m}}$），我们可以把这一项引入方程：

$$
\cot\theta_o = G_1^{\text{dist}} \int_{-\infty}^{+\infty} x_{\tilde{m}} P^{2-}(x_{\tilde{m}})\,dx_{\tilde{m}} + G_1^{\text{dist}} \int_{-\infty}^{\cot\theta_o} (-x_{\tilde{m}}+\cot\theta_o)\,P^{2-}(x_{\tilde{m}})\,dx_{\tilde{m}},
\tag{118}
$$

并利用 $\cot\theta_o=(1-G_1^{\text{dist}})\cot\theta_o+G_1^{\text{dist}}\cot\theta_o$：

$$
(1-G_1^{\text{dist}})\cot\theta_o + G_1^{\text{dist}}\cot\theta_o = G_1^{\text{dist}} \int_{-\infty}^{+\infty} x_{\tilde{m}} P^{2-}(x_{\tilde{m}})\,dx_{\tilde{m}} + G_1^{\text{dist}} \int_{-\infty}^{\cot\theta_o} (-x_{\tilde{m}}+\cot\theta_o)\,P^{2-}(x_{\tilde{m}})\,dx_{\tilde{m}},
\tag{119}
$$

$$
\begin{aligned}
(1-G_1^{\text{dist}})\cot\theta_o &= G_1^{\text{dist}} \int_{-\infty}^{+\infty} x_{\tilde{m}} P^{2-}(x_{\tilde{m}})\,dx_{\tilde{m}} \\
&\quad + G_1^{\text{dist}} \int_{-\infty}^{\cot\theta_o} (-x_{\tilde{m}}+\cot\theta_o)\,P^{2-}(x_{\tilde{m}})\,dx_{\tilde{m}} - G_1^{\text{dist}}\cot\theta_o.
\end{aligned}
\tag{120}
$$

<!-- 源 PDF 页 53 -->

由于 $P^{2-}$ 的积分为 1，我们有 $G_1^{\text{dist}}\cot\theta_o = G_1^{\text{dist}}\int_{-\infty}^{+\infty}\cot\theta_o\,P^{2-}(x_{\tilde{m}})\,dx_{\tilde{m}}$：

$$
\begin{aligned}
(1-G_1^{\text{dist}})\cot\theta_o &= G_1^{\text{dist}} \int_{-\infty}^{+\infty} x_{\tilde{m}} P^{2-}(x_{\tilde{m}})\,dx_{\tilde{m}} + G_1^{\text{dist}} \int_{-\infty}^{\cot\theta_o} (-x_{\tilde{m}}+\cot\theta_o)\,P^{2-}(x_{\tilde{m}})\,dx_{\tilde{m}} \\
&\quad - G_1^{\text{dist}} \int_{-\infty}^{+\infty} \cot\theta_o\,P^{2-}(x_{\tilde{m}})\,dx_{\tilde{m}} \\
&= G_1^{\text{dist}}\left( \int_{-\infty}^{+\infty} x_{\tilde{m}} P^{2-}(x_{\tilde{m}})\,dx_{\tilde{m}} - \int_{-\infty}^{\cot\theta_o} x_{\tilde{m}} P^{2-}(x_{\tilde{m}})\,dx_{\tilde{m}} \right) \\
&\quad + G_1^{\text{dist}}\left( \int_{-\infty}^{\cot\theta_o} \cot\theta_o\,P^{2-}(x_{\tilde{m}})\,dx_{\tilde{m}} - \int_{-\infty}^{+\infty} \cot\theta_o\,P^{2-}(x_{\tilde{m}})\,dx_{\tilde{m}} \right) \\
&= G_1^{\text{dist}} \int_{\cot\theta_o}^{+\infty} x_{\tilde{m}} P^{2-}(x_{\tilde{m}})\,dx_{\tilde{m}} - G_1^{\text{dist}} \int_{\cot\theta_o}^{+\infty} \cot\theta_o\,P^{2-}(x_{\tilde{m}})\,dx_{\tilde{m}} \\
&= G_1^{\text{dist}} \int_{\cot\theta_o}^{\infty} (x_{\tilde{m}}-\cot\theta_o)\,P^{2-}(x_{\tilde{m}})\,dx_{\tilde{m}}.
\end{aligned}
\tag{121}
$$

两边同除以 $G_1^{\text{dist}}$，得到

$$
\frac{1-G_1^{\text{dist}}}{G_1^{\text{dist}}} = \frac{1}{\cot\theta_o} \int_{\cot\theta_o}^{\infty} (x_{\tilde{m}}-\cot\theta_o)\,P^{2-}(x_{\tilde{m}})\,dx_{\tilde{m}},
\tag{122}
$$

由此得到最终形式

$$
G_1^{\text{dist}}(\omega_o) = \frac{1}{1+\Lambda(\omega_o)},
\tag{123}
$$

其中函数 $\Lambda$ 定义为

$$
\Lambda(\omega_o) = \frac{1}{\cot\theta_o} \int_{\cot\theta_o}^{\infty} (x_{\tilde{m}}-\cot\theta_o)\,P^{2-}(x_{\tilde{m}})\,dx_{\tilde{m}}.
\tag{124}
$$

我们基于投影面积的推导，导向了 Smith 遮蔽项的广义形式 [Brown 1980; Walter et al. 2007]。

<!-- 源 PDF 页 54 -->

## B Derivation of the Height-Correlated Masking and Shadowing Function（高度相关遮蔽-阴影函数的推导）

本节中，我们回顾联合遮蔽-阴影函数的高度相关形式的推导 [Ross et al. 2005; Heitz et al. 2013; Dupuy et al. 2013]，该形式已在式 (99) 中给出：

$$
G_2(\omega_o,\omega_i,\omega_m) = \frac{\chi^+(\omega_o\cdot\omega_m)\,\chi^+(\omega_i\cdot\omega_m)}{1+\Lambda(\omega_o)+\Lambda(\omega_i)}.
\tag{125}
$$

微表面由法线分布 $D(\omega_m)$ 定义，其关联的斜率分布为附录 A 中给出的 $P^{22}(\tilde{m})$。我们引入 $P^1(h)$，即微表面的高度分布。注意微表面的斜率就是高度的梯度：$\tilde{m}=\nabla h$。Smith 的推导 [Smith 1967; Walter et al. 2007] 给出高度为 $h$、法线 $\omega_m$ 非背向的点从方向 $\omega_o$ 可见的概率：

$$
G_1(\omega_o,\omega_m,h) = G_1^{\text{local}}(\omega_o,\omega_m)\,G_1^{\text{dist}}(\omega_o,h),
\tag{126}
$$

其中局部与远距遮蔽函数（已在 2.4 节给出）为

$$
G_1^{\text{local}}(\omega_o,\omega_m) = \chi^+(\omega_o\cdot\omega_m),
\tag{127}
$$

$$
G_1^{\text{dist}}(\omega_o,h) = \left(\int_{-\infty}^{h} P^1(h')\,dh'\right)^{\Lambda(\omega_o)}.
\tag{128}
$$

高度平均后的形式为

$$
\begin{aligned}
G_1(\omega_o,\omega_m) &= G_1^{\text{local}}(\omega_o,\omega_m)\int_{-\infty}^{+\infty} G_1^{\text{dist}}(\omega_o,h)\,P^1(h)\,dh \\
&= \chi^+(\omega_o\cdot\omega_m)\int_{-\infty}^{+\infty}\left(\int_{-\infty}^{h} P^1(h')\,dh'\right)^{\Lambda(\omega_o)}\,P^1(h)\,dh \\
&= \frac{\chi^+(\omega_o\cdot\omega_m)}{1+\Lambda(\omega_o)},
\end{aligned}
\tag{129}
$$

这正是式 (43) 的 Smith 遮蔽函数。现在，如果我们假设从方向 $\omega_o$ 与 $\omega_i$ 的遮蔽之间不存在方向相关性，那么高度为 $h$ 的点从两个方向同时可见的概率就只是两个概率的乘积：

$$
\begin{aligned}
G_2(\omega_o,\omega_i,\omega_m,h) &= G_1(\omega_o,\omega_m,h)\,G_1(\omega_i,\omega_m,h) \\
&= G_1^{\text{local}}(\omega_o,\omega_m)\,G_1^{\text{dist}}(\omega_o,h)\,G_1^{\text{local}}(\omega_i,\omega_m)\,G_1^{\text{dist}}(\omega_i,h) \\
&= \chi^+(\omega_o\cdot\omega_m)\left(\int_{-\infty}^{h} P^1(h')\,dh'\right)^{\Lambda(\omega_o)} \chi^+(\omega_i\cdot\omega_m)\left(\int_{-\infty}^{h} P^1(h')\,dh'\right)^{\Lambda(\omega_i)} \\
&= \chi^+(\omega_o\cdot\omega_m)\,\chi^+(\omega_i\cdot\omega_m)\left(\int_{-\infty}^{h} P^1(h')\,dh'\right)^{\Lambda(\omega_o)+\Lambda(\omega_i)},
\end{aligned}
\tag{130}
$$

<!-- 源 PDF 页 55 -->

而高度平均后的形式为

$$
\begin{aligned}
G_2(\omega_o,\omega_i,\omega_m) &= \int_{-\infty}^{+\infty} G_2(\omega_o,\omega_i,\omega_m)\,P^1(h)\,dh \\
&= \int_{-\infty}^{+\infty} \chi^+(\omega_o\cdot\omega_m)\,\chi^+(\omega_i\cdot\omega_m)\left(\int_{-\infty}^{h} P^1(h')\,dh'\right)^{\Lambda(\omega_o)+\Lambda(\omega_i)} P^1(h)\,dh \\
&= \chi^+(\omega_o\cdot\omega_m)\,\chi^+(\omega_i\cdot\omega_m)\int_{-\infty}^{+\infty}\left(\int_{-\infty}^{h} P^1(h')\,dh'\right)^{\Lambda(\omega_o)+\Lambda(\omega_i)} P^1(h)\,dh \\
&= \frac{\chi^+(\omega_o\cdot\omega_m)\,\chi^+(\omega_i\cdot\omega_m)}{1+\Lambda(\omega_o)+\Lambda(\omega_i)},
\end{aligned}
\tag{131}
$$

这正是式 (99) 给出的高度相关遮蔽-阴影函数。

<!-- 源 PDF 页 56 -->

## C MATLAB Code for the Weak White Furnace Test（弱白炉检验的 MATLAB 代码）

本节提供数值计算式 (36) 中积分的代码：

$$
\int_{\Omega_i} \frac{G_1(\omega_o,\omega_h)\,D(\omega_h)}{4\,\lvert\omega_g\cdot\omega_o\rvert}\,d\omega_i = 1,
$$

使用 Beckmann 与 GGX 分布及其关联的 Smith 遮蔽函数。（代码保持原文原貌；仅其前后说明文字翻译为中文。）

```matlab
function [integral] = TEST_BECKMANN(alpha, theta_o)
% view vector
V = [sin(theta_o) 0 cos(theta_o)];
% masking (rational approximation for Lambda)
a = 1 / (alpha * tan(theta_o));
if a < 1.6
    Lambda = (1 - 1.259*a + 0.396*a^2) / (3.535*a + 2.181*a^2);
else
    Lambda = 0;
end
G = 1 / (1 + Lambda);
integral = 0;
dtheta = 0.05;
dphi = 0.05;
for theta = 0:dtheta:pi
    for phi = 0:dphi:2*pi
        % reflected vector
        L = [cos(phi)*sin(theta) sin(phi)*sin(theta) cos(theta)];
        % half vector
        H = (V + L) / norm(V + L);
        % Beckmann distribution
        if H(3) > 0
            % angle associated with H
            theta_h = acos(H(3));
            D = exp(-(tan(theta_h)/alpha)^2) / (pi * alpha^2 * H(3)^4);
        else
            continue;
        end
        % integrate
        integral = integral + sin(theta) * D * G / abs(4 * V(3));
    end
end
% display integral (should be 1)
integral = integral * dphi * dtheta;
end
```

<!-- 源 PDF 页 57 -->

```matlab
function [integral] = TEST_BECKMANN_ANISO(alpha_x, alpha_y, theta_o, phi_o)
% view vector
V = [cos(phi_o)*sin(theta_o) sin(phi_o)*sin(theta_o) cos(theta_o)];
% alpha in view direction
alpha_o = sqrt(cos(phi_o)^2*alpha_x^2 + sin(phi_o)^2*alpha_y^2);
% masking (rational approximation for Lambda)
a = 1 / (alpha_o * tan(theta_o));
if a < 1.6
    Lambda = (1 - 1.259*a + 0.396*a^2) / (3.535*a + 2.181*a^2);
else
    Lambda = 0;
end
G = 1 / (1 + Lambda);
integral = 0;
dtheta = 0.05;
dphi = 0.05;
for theta = 0:dtheta:pi
    for phi = 0:dphi:2*pi
        % reflected vector
        L = [cos(phi)*sin(theta) sin(phi)*sin(theta) cos(theta)];
        % half vector
        H = (V + L) / norm(V + L);
        % Beckmann distribution
        if H(3) > 0
            % slope associated with H
            slope = [-H(1)/H(3) -H(2)/H(3)];
            D = exp(-(slope(1)/alpha_x)^2 - (slope(2)/alpha_y)^2);
            D = D / (pi * alpha_x * alpha_y * H(3)^4);
        else
            continue;
        end
        % integrate
        integral = integral + sin(theta) * D * G / abs(4 * V(3));
    end
end
% display integral (should be 1)
integral = integral * dphi * dtheta;
end
```

<!-- 源 PDF 页 58 -->

```matlab
function [integral] = TEST_GGX(alpha, theta_o)
% view vector
V = [sin(theta_o) 0 cos(theta_o)];
% masking
a = 1 / (alpha * tan(theta_o));
Lambda = (-1 + sqrt(1 + 1/a^2)) / 2;
G = 1 / (1 + Lambda);
integral = 0;
dtheta = 0.05;
dphi = 0.05;
for theta = 0:dtheta:pi
    for phi = 0:dphi:2*pi
        % reflected vector
        L = [cos(phi)*sin(theta) sin(phi)*sin(theta) cos(theta)];
        % half vector
        H = (V + L) / norm(V + L);
        % GGX distribution
        if H(3) > 0
            % angle associated with H
            theta_h = acos(H(3));
            D = 1 / (1 + (tan(theta_h)/alpha)^2)^2;
            D = D / (pi * alpha^2 * H(3)^4);
        else
            D = 0;
        end
        % integrate
        integral = integral + sin(theta) * D * G / abs(4 * V(3));
    end
end
% display integral (should be 1)
integral = integral * dphi * dtheta;
end
```

<!-- 源 PDF 页 59 -->

```matlab
function [integral] = TEST_GGX_ANISO(alpha_x, alpha_y, theta_o, phi_o)
% view vector
V = [cos(phi_o)*sin(theta_o) sin(phi_o)*sin(theta_o) cos(theta_o)];
% alpha in view direction
alpha_o = sqrt(cos(phi_o)^2*alpha_x^2 + sin(phi_o)^2*alpha_y^2);
% masking
a = 1 / (alpha_o * tan(theta_o));
Lambda = (-1 + sqrt(1 + 1/a^2)) / 2;
G = 1 / (1 + Lambda);
integral = 0;
dtheta = 0.05;
dphi = 0.05;
for theta = 0:dtheta:pi
    for phi = 0:dphi:2*pi
        % reflected vector
        L = [cos(phi)*sin(theta) sin(phi)*sin(theta) cos(theta)];
        % half vector
        H = (V + L) / norm(V + L);
        % GGX distribution
        if H(3) > 0
            % slope associated with H
            slope = [-H(1)/H(3) -H(2)/H(3)];
            D = 1/(1 + (slope(1)/alpha_x)^2 + (slope(2)/alpha_y)^2)^2;
            D = D / (pi * alpha_x * alpha_y * H(3)^4);
        else
            D = 0;
        end
        % integrate
        integral = integral + sin(theta) * D * G / abs(4 * V(3));
    end
end
% display integral (should be 1)
integral = integral * dphi * dtheta;
end
```

警告！数值积分中用于离散化 BRDF 的 `dtheta` 与 `dphi` 值被硬编码。实践中，对 `alpha > 0.2` 将它们设为 0.05 效果良好。若 `alpha` 小于 0.2，则必须把 `dtheta` 与 `dphi` 也设得更小，才能正确捕捉尖锐的 BRDF 波瓣。

<!-- 源 PDF 页 60 -->

## D Author Contact Information（作者联系方式）

**作者：** Eric Heitz（INRIA; CNRS; Univ. Grenoble Alpes），eric.heitz@inria.fr

**引用格式：** Eric Heitz, Understanding the Masking-Shadowing Function in Microfacet-Based BRDFs, Journal of Computer Graphics Techniques (JCGT), vol. 3, no. 2, 48–107, 2014, http://jcgt.org/published/0003/02/03/

- **收稿日期（Received）：** 2014-01-24
- **推荐日期（Recommended）：** 2014-05-14
- **责任编辑（Corresponding Editors）：** Stephen Hill 与 Naty Hoffman
- **出版日期（Published）：** 2014-06-30
- **主编（Editor-in-Chief）：** Morgan McGuire

© 2014 Eric Heitz（作者）。作者依据知识共享 CC BY-ND 3.0 许可提供本文档（作品），该许可可在线获取：http://creativecommons.org/licenses/by-nd/3.0/ 。作者进一步授予许可：可复用本作品首页的图像与文字，前提是该复用用于在学术场合推广和/或概述本作品，且任何复用均须附带对本作品的学术引用。

