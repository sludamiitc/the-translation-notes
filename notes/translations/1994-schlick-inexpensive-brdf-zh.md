# An Inexpensive BRDF Model for Physically-based Rendering

## 一种用于基于物理渲染的廉价 BRDF 模型

**Christophe Schlick**

LaBRI[^1]

351 cours de la Libération, 33405 Talence, FRANCE

schlick@labri.u-bordeaux.fr

[^1]: 波尔多计算机科学研究实验室（Laboratoire Bordelais de Recherche en Informatique，*Université Bordeaux I* 与 *Centre National de la Recherche Scientifique*）。本工作还得到 *Conseil Régional d'Aquitaine* 的资助。

> 原文：Christophe Schlick, "An Inexpensive BRDF Model for Physically-based Rendering", *Computer Graphics Forum*, 1994（15 页）。
> 说明：本译文保留原文的节号与公式编号；参考文献保留英文原貌；图表题注已译为中文。

**摘要**：本文提出一种新的 BRDF 模型，它可以被看作是经验主义与理论之间的一类中间模型。物理学的主要结果（能量守恒、互易律、微表面理论）都得到了遵循，而光反射中涉及的众多现象（非相干反射与相干反射、光谱修改、各向异性、自阴影、多重表面反射与次表面反射、均匀材料与非均匀材料之间的差异）也以一种物理上合理的方式被纳入考虑。该模型尤其面向计算机图形学应用，因此它包含两个主要特点：简单性（用少量直观易懂的参数即可控制模型）和高效性（该公式适合 Monte-Carlo 渲染技术，也适合硬件实现）。

**关键词**：基于物理的渲染（Physically-Based Rendering）、双向反射分布函数（Bidirectional Reflectance Distribution Function）、优化（Optimization）

## 1 Introduction（引言）

反射模型的计算是每一种渲染方法的核心，因为它提供了场景中物体的光照，并因而提供了图像中像素的颜色。目前使用的反射模型可以划分为两大族：经验模型与理论模型。经验模型 [12, 3, 6] 在计算上是高效的，但缺乏物理有效性（例如能量守恒定律），因此不能提供能量或强度方面可信的数值。实际上，它们通常只被用于在表面上制造亮斑，以便增加一些有助于理解图像的三维信息。因此，它们局限于那些"画面好看"就足够的应用（电影或广告中的计算机生成影像）。另一方面，理论模型 [5, 9, 20] 需要更高的计算代价，但能提供定量的数值，而这些数值已被证明与实验数据良好吻合。因此，它们很适合那些基于物理的渲染必不可少的应用（照明工业或建筑的仿真）。

本文提出一种介于经验模型与理论模型之间的中间模型。第 2 节给出一些简单的记号，并用它们重新表述若干已有的反射模型。第 3 节聚焦于这些模型中一些不令人满意的点。第 4 节详细描述一种通用的优化技术，并提出几种低成本的替代方案，以取代已有模型中那些代价高昂的项。最后，第 5 节给出新的反射模型，它利用该优化技术，把以往彼此割裂的工作中的若干有趣特性组合进一个适合计算机图形学的廉价公式之中。

## 2 Background（背景）

光与表面的相互作用，通过把表面上给定点 $P$ 处的入射辐亮度与出射辐亮度关联起来加以描述。这一表达式通常涉及一个函数 $R_\lambda(P,V,V')$，称为*双向反射分布函数*（bidirectional reflectance distribution function，简称 **BRDF**）：

$$L_\lambda(P,V) = \int_{V' \in \mathcal{V}} R_\lambda(P,V,V')\, L_\lambda(P,-V')\,(N \cdot V')\, dV' \tag{1}$$

- $L_\lambda(P,V)$ 是离开点 $P$、沿方向 $V$ 的反射辐亮度（reflected radiance）；
- $L_\lambda(P,-V')$ 是从方向 $-V'$ 到达点 $P$ 的入射辐亮度；
- $R_\lambda(P,V,V')$ 是表面上点 $P$ 处、方向 $V$ 与 $V'$ 之间的 BRDF；
- $\mathcal{V}$ 是入射光所有可能方向的集合（即表面上方的半球）；
- $dV'$ 是方向 $V'$ 周围的一个微元立体角；
- $V$、$V'$ 与 $N$ 都是单位向量，因此 $(N \cdot V')$ 是 $N$ 与 $V'$ 之间夹角的余弦。

反射辐亮度就是：对所有可能方向上的入射辐亮度，乘以 BRDF 与投影立体角之后所做的积分。应当指出，这种表述非常适合那些真正执行积分、并且能够获得立体角信息的渲染算法（辐射度方法、路径追踪、两遍法（two pass methods））。其他渲染算法（直接光照方法、光线追踪）只考虑光贡献的一个离散和，因此无法提供基于物理的渲染所要求的对真实现象的近似模拟。

式 1 是对给定波长 $\lambda$ 表达的单色方程。在本文中，我们使用如下记号约定：凡是与波长有关的项，都以下标 $\lambda$ 标记。这样的项在理论上要对可见光谱的每一个波长定义和/或计算，在实践中则针对给定的采样数来定义和/或计算（三色模型中为三个采样，光谱模型中多达二十个 [6]）。

由光物理学 [2] 可以直接得到 BRDF 的两个重要性质。第一，由*亥姆霍兹互易律*（Helmholtz Reciprocity Rule），$R_\lambda$ 关于 $V$ 与 $V'$ 是对称的：

$$\forall V \in \mathcal{V} \quad \forall V' \in \mathcal{V} \quad R_\lambda(P,V,V') = R_\lambda(P,V',V) \tag{2}$$

第二，由*能量守恒定律*（Energy Conservation Law），$R_\lambda$ 必须满足如下归一化条件：

$$\forall V \in \mathcal{V} \quad \int_{V' \in \mathcal{V}} R_\lambda(P,V,V')\,(N \cdot V')\, dV' \le 1 \tag{3}$$

**图 1**：用于定义 BRDF 的角度与向量。

图 1 中出现的符号定义如下（对应原文图中的两个方框）：

| 符号 | 含义 |
| --- | --- |
| $V$ | 光的出射方向（Outgoing direction of light） |
| $V'$ | 光的入射方向（Incoming direction of light） |
| $N$ | 表面法向量（Surface normal vector） |
| $T$ | 表面切向量（Surface tangent vector） |
| $H$ | $V$ 与 $V'$ 的角平分向量（Bisector vector of $V$ and $V'$） |
| $\overline{H}$ | $H-N$ 的投影（Projection of $H-N$） |

| 定义 | 角度 |
| --- | --- |
| $t = (H \cdot N)$ | $\alpha = \cos^{-1} t$ |
| $u = (H \cdot V)$ | $\beta = \cos^{-1} u$ |
| $v = (V \cdot N)$ | $\theta = \cos^{-1} v$ |
| $v' = (V' \cdot N)$ | $\theta' = \cos^{-1} v'$ |
| $w = (T \cdot \overline{H})$ | $\varphi = \cos^{-1} w$ |

按照 BRDF 的形状，人们传统上区分两类表面：

**漫反射表面（Diffuse surfaces）**：光向各个方向反射。其极限情形——*完全漫反射表面*或*朗伯表面*（Lambert surfaces）——在 BRDF 变为常函数时得到（即光向各个方向均匀反射）。

**镜面反射表面（Specular surfaces）**：光仅在镜面反射方向附近的一个小区域内反射。其极限情形——*完全镜面反射表面*或*菲涅耳表面*（Fresnel surfaces）——在 BRDF 变为 Dirac 函数时得到（即光只沿一个方向反射）。

图 1 给出了本文通篇用来表述 BRDF 模型的记号。对文献中已提出的所有模型做完整综述超出了本文的范围（感兴趣的读者可以参阅 [17]，那里已经做过这样的综述）；我们将特别关注三个理论模型，它们被用来定义我们的新模型。

### 2.1 The Cook-Torrance Model（Cook-Torrance 模型）

计算机图形学领域中的第一个理论反射模型由 Cook 与 Torrance [5] 引入，他们使用了物理学中 Beckmann 与 Spizzichino [2] 以及 Torrance 与 Sparrow [19] 关于电磁波在粗糙表面上反射的已有工作。在该模型中，表面被假定为由所谓的*微表面*（microfacets）构成，它们是小而光滑的平面元。只有法向量指向方向 $H$（见图 1）的那些微表面才对 $V$ 与 $V'$ 之间的反射有贡献。该 BRDF 依赖于五个不同的角度，并被表达为漫反射反射体与镜面反射反射体的一个线性组合：

$$R_\lambda(\alpha,\beta,\theta,\theta',\varphi) = \frac{d}{\pi} C_\lambda + \frac{s}{4\pi v v'}\, F_\lambda(\beta)\, G(\theta,\theta')\, D(\alpha,\varphi) \qquad \text{with} \quad d + s = 1 \tag{4}$$

- $d$（相应地 $s$）$\in [0,1]$ 是表面表现为漫反射（相应地镜面反射）反射体的比例；
- $C_\lambda \in [0,1]$ 是漫反射反射体所反射的、波长为 $\lambda$ 的光的比例（一组完整的 $C_\lambda$，每个波长采样一个，定义了漫反射反射体的颜色）；
- $D(\alpha,\varphi) \in [0,\infty)$ 是微表面斜率分布函数，它定义了朝向方向 $H$ 的微面所占的比例；
- $F_\lambda(\beta) \in [0,1]$ 是 Fresnel 因子，它定义了每个微表面所反射的、波长为 $\lambda$ 的光的比例（一组完整的 $F_\lambda$ 定义了镜面反射反射体的颜色）；
- $G(\theta,\theta') \in [0,1]$ 是几何衰减系数（geometrical attenuation coefficient），它表示未被表面自遮挡的那部分光的比例。

需要注意的一个要点是：式 4 只有在满足归一化条件（式 3）时才成立。因此，它对斜率分布函数 [2] 施加了一个条件：

$$\int_0^{\pi/2} \int_0^{2\pi} D(\alpha,\varphi)\, \cos\alpha \sin\alpha \, d\alpha \, d\varphi = \pi \tag{5}$$

如果我们假定表面具有各向同性行为（即 BRDF 关于绕法向量的旋转不变），那么式 5 变为：

$$\int_0^{\pi/2} D(\alpha)\, 2 \cos\alpha \sin\alpha \, d\alpha = 1 \tag{6}$$

此外，如果我们用余弦来表示三个因子（$D$、$F$ 和 $G$）对角度量的依赖关系，那么式 6 可以改写为：
$$\int_0^1 2t\,D(t)\,dt = 1 \tag{7}$$

而最后，式 5 变为：

$$R_\lambda(t,u,v,v') = \frac{d}{\pi} D_\lambda + \frac{s}{4\pi v v'}\,F_\lambda(u)\,G(v,v')\,D(t) \tag{8}$$

> 译注：原文此处写的是"式 5"，但按上下文这里应为式 4 的余弦形式；另外，式 8 的漫反射项在原文中印作 $D_\lambda$，按式 4 与式 9 应为 $C_\lambda$。以上均按原文原样转写。

### 2.2 The He-Torrance-Sillion-Greenberg Model（He-Torrance-Sillion-Greenberg 模型）

He 等人 [9] 提出了一个更完整的 BRDF 模型，它全面地考虑了粗糙表面光反射中涉及的各种物理现象（偏振、衍射、干涉、电导率、掠射角下更小的粗糙度）。当限制为非偏振光（计算机图形学中的常见情形）时，它可以被改写为一种模仿式 8 的形式：

$$R_\lambda(t,u,v,v') = \frac{d}{\pi} C_\lambda + \frac{s}{4\pi v v'}\,F_\lambda(u)\,G(v,v')\,D(t) + \frac{s}{v'\,dV'}\,F_\lambda(v)\,G(v,v')\,A(v,v')\,\Delta \tag{9}$$

这样的表述隐藏了模型的复杂性（例如斜率分布函数 $D(t)$ 的表达式曾使许多潜在用户望而却步，不愿去实现它），但它清楚地显现出与 Cook-Torrance 模型的一个主要区别：线性组合中多出了一项，它对应于平面表面（即非微表面）上的*相干反射*（coherent reflection）。相干反射在计算机图形学中已被使用多年（它是递归光线追踪的基本原理），但此前只用于完全镜面反射的表面；He 等人已经证明，这一项对于非光滑表面同样存在，只不过随着粗糙度增加，它会由于粗糙度衰减系数 $A(v,v')$ 的存在而迅速减小。

### 2.3 The Ward Model（Ward 模型）

针对各向异性反射（即 BRDF 是角度 $\varphi$ 的函数，因而也是其余弦 $w$ 的函数）而提出的反射模型相对较少，而且它们通常涉及高昂的计算代价 [10, 4, 13, 21]。Ward 提出了一个简单模型 [20]，其中各向同性 BRDF 的旋转对称性被替换为具有可变离心率的椭圆非对称性：

$$R_\lambda(t,v,v',w) = \frac{d}{\pi} C_\lambda + \frac{s}{4\pi \sqrt{v v'}}\,C'_\lambda\,D(t,w) \qquad \text{with} \quad D(t,w) = \frac{1}{mn}\, e^{\frac{t^2-1}{t^2}\left(\frac{w^2}{m^2} + \frac{1-w^2}{n^2}\right)} \tag{10}$$

直观地说，该模型考虑表面上的划痕（沿局部坐标系的切向量取向），当考虑平行于或垂直于划痕的方向时，就会导致不同的粗糙度（由 $m$ 和 $n$ 定义）：$m$ 与 $n$ 差别越大，产生的各向异性就越强。

## 3 Unsatisfactory Points（不令人满意之处）

通过考察已有的反射模型，人们可以发现若干看起来有些不令人满意的地方。例如，BRDF 被表述为漫反射部分与镜面反射部分之间、权重为常数的线性组合。作者们通常给出的理由是：对于一大类材料而言，漫反射分量与镜面反射分量来自不同的物理现象，因此它们可以具有不同的颜色。一个经典例子是塑料表面：光既可以通过无色的基底以相干的方式被反射（即表面反射是镜面反射的），也可以通过表面之下有颜色的颜料以非相干的方式被反射（即次表面反射是漫反射的）[5]。

但是，正如 Shirley [15] 所指出的，这种权重为常数的线性组合是不正确的，因为漫反射分量与镜面反射分量的比例通常不是常数，而是入射角的函数。以刷过清漆的木地板为例（见图 2），可以看到：根据 Fresnel 定律，对于大的入射角，大部分光被清漆镜面反射；而对于小的入射角，大部分光在受到木材的漫反射之前先透射穿过清漆。

**图 2**：入射角对表面反射与次表面反射的影响。

除了这些*非均匀*（heterogeneous）材料之外，还存在着许多*均匀*（homogeneous）材料，对它们而言漫反射与镜面反射的区分是不必要的。对于这类材料（例如金属），根据表面粗糙度的不同，在完全漫反射行为与完全镜面反射行为之间更像是存在一种连续谱（见图 3）。因此，权重为常数的线性组合在这里同样是不充分的。

**图 3**：表面反射在漫反射与镜面反射之间的连续过渡。

现有模型的另一个弱点出现在光到达或离开粗糙表面的时候，此时会发生自遮挡（从一个微表面到另一个微表面）。通常，几何衰减系数（式 8 中的 $G$）被用作一个乘性因子，以表示未被这种遮挡所影响的那部分光。但在真实情况下，剩余的光（即 $1-G$）是向其他方向反射出去的，而不只是被简单地阻挡。目前，还没有任何一个已有的反射模型正确地考虑到这种自遮挡光的再发射（reemission）。

最后一个——也许是最重要的——不令人满意之处在于精度/代价之比。如前所述，经验反射模型很廉价，但缺乏物理有效性，这使它们无法用于任何基于物理的渲染系统。另一方面，理论模型在物理上是准确的，但涉及复杂的数学表达式，计算代价高昂，并且阻碍了硬件实现。此外，当把这样的反射模型纳入图像合成软件时，渲染流水线其他阶段所产生的误差（几何建模中的细分、光学建模中的光谱采样、全局光照中的方向采样、几乎每一步中的插值）通常会把更高精度带来的收益完全抵消。换句话说，如果方向采样只做到 5%、光谱采样只做到 15%，就完全没有必要把 BRDF 计算到 0.1% 的精度。一个可能的解决方案是：用一些精心挑选的低成本替代函数，来取代理论反射模型中代价高昂的公式。在第 4 节中，我们将提出一种能够找到这类近似的新技术。

## 4 Optimization by Rational Fraction Approximation（通过有理分式近似进行优化）

有一种经典的优化技术（在计算机图形学中已被应用过多次），用来加速那些涉及复杂函数计算的算法：把该函数的许多采样值存入一张表，再通过插值（通常是线性或三次插值）计算缺失的值。若用这样一种技术来实现整个理论反射模型，就需要数量众多的表（以便顾及各种表面属性与光照条件），这意味着高昂的存储开销，以及难以转换到硬件实现 [10, 4, 21]。

数学中一种众所周知的技术，是用函数的 Taylor 展开来替换该函数，从而得到一个多项式，它可以用 Horner 法则通过少数几次乘法和加法计算出来。
不幸的是，Taylor 展开只在原点附近有效；因此这种近似通常只在这样的邻域内是准确的。为了克服这一限制，一个可能的解决方案是使用*分段* Taylor 近似。但是，要在大范围取值上保证近似准确，就意味着必须使用许多分段，而这些分段之间导数的连续性并不总能得到保证。

另一种经典技术（它自本世纪初就已存在，并被应用于众多科学领域）是使用 *Padé 近似* [1]，即根据函数的 Taylor 展开构造一个有理分式。与纯多项式近似相比，Padé 近似在离开原点邻域时通常具有好得多的精度。人们也提出过分段 Padé 近似，但在实践中很少使用，因为要保证导数的连续性几乎是不可能的。

前面这些近似方法都建立在 Taylor 展开之上，它们有两个严重的局限。第一，必须已知函数的 Taylor 展开，而即使借助数值技术，这也并非总是可能。第二，函数的具体性质通常得不到保持。例如，如果我们想用上述某种近似技术，在区间 $[a,b]$ 上近似一个统计分布函数 $f$（按定义它必须满足 $\int_a^b f(t)\,dt = 1$），那么该近似函数几乎不可能同时满足这一条件，从而给出一个在数学上不正确的东西。

### 4.1 Principle（原理）

我们在此提出另一种方法，我们简单地称之为*有理分式近似*（rational fraction approximation）。该方法与 Padé 近似技术的区别在于：我们不用 Taylor 展开来求分子与分母多项式的系数。其思想是研究对象函数，以找出我们所谓的*核条件*（kernel conditions）。

核条件可以是函数的任何内在特征：函数本身或它的某一阶导数在给定点处的取值、它所满足的积分条件或微分条件，等等。核条件的选取与确定可以用若干种方式进行：利用其数学定义、挑选它的一些显著值、甚至绘出函数图像并观察图形。事实上，寻找核条件的唯一通用方法是回答这样一个问题："对我而言，每一个近似都应当满足的函数特征是什么？"

一旦找到了核条件，有理分式的系数就通过让函数与其近似在每个核条件处取相同的值（或相同的导数值）来直接得到。这给出一个含有 $n$ 个方程、$n$ 个未知数的方程组，其中 $n$ 是核条件的个数。

例如，假设我们要在区间 $[0,\pi/2]$ 上近似函数 $f(x)=\sin x$。通过绘制相应的曲线，或借助关于该函数的专门知识，我们至少可以找出四条对任何近似函数而言都必不可少的特征：

$$f(0)=0 \qquad f'(0)=1 \qquad f(\pi/2)=1 \qquad f'(\pi/2)=0$$

由于有四个核条件，我们要寻找一个含有四个独立参数（$a$、$b$、$c$ 和 $d$）的有理分式。例如：

$$\forall x \in [0,\pi/2] \qquad \overline{f}(x) = \frac{x^2+ax+b}{cx+d} \tag{11}$$

当我们用该函数来表达这些核条件时[^2]，就得到由四个方程组成的方程组：

$$
\begin{cases}
b = 0 & \text{(condition 1)}\\
a = d & \text{(condition 2)}\\
a + \pi/2 = c + 2a/\pi & \text{(condition 3)}\\
c\pi^2 + 4\pi a + 4a^2 = 0 & \text{(condition 4)}
\end{cases}
$$

[^2]: 注意，分式 $(ax+b)/(cx+d)$ 并没有四个独立参数，因为其中一个参数可以通过分子与分母同时除以同一个量来消去。

最终得到 $f(x)=\sin x$ 的如下近似：

$$\forall x \in [0,\pi/2] \qquad \overline{f}(x) = x\,\frac{u+x}{u+vx} \qquad \text{with} \quad u = -\pi^2/4 \quad \text{and} \quad v = \pi+u \tag{12}$$

把原函数与近似函数绘制在一起（见图 4），就可以直观地检验两条曲线之间的相似程度。为了以定量的方式检验我们的近似，我们还开发了一种统计检验（对一百万个随机取值计算函数及其近似），它给出两个度量：$\varepsilon = $ 相对误差（relative error），$\gamma = $ 加速因子（speed-up factor）（事实上我们还开发了若干其他检验过程，更完整的结果见 [16]）。例如，对于我们的正弦例子，我们得到 $\varepsilon = 1.4\%$ 和 $\gamma = 230\%$。

**图 4**：$f(x)=\sin x$，其中 $x \in [0,\pi/2]$；左：真实函数；右：有理分式近似。

### 4.2 Approximation of the Fresnel Factor（Fresnel 因子的近似）

Fresnel 因子 $F_\lambda(u)$ 表达的是光在取向良好的微表面（即法向量为 $H$ 的那些微面）上的反射。对于非偏振电磁波，其公式为 [15]：

$$F_\lambda(u) = \frac{1}{2}\,\frac{(a-u)^2+b^2}{(a+u)^2+b^2}\left[\frac{(a+u-1/u)^2+b^2}{(a-u+1/u)^2+b^2}+1\right] \tag{13}$$

$$a^2 = \frac{1}{2}\left(\sqrt{(n_\lambda^2-k_\lambda^2+u^2-1)^2+4n_\lambda^2k_\lambda^2}+n_\lambda^2-k_\lambda^2+u^2-1\right)$$

$$b^2 = \frac{1}{2}\left(\sqrt{(n_\lambda^2-k_\lambda^2+u^2-1)^2+4n_\lambda^2k_\lambda^2}-n_\lambda^2+k_\lambda^2-u^2+1\right)$$

其中 $n_\lambda$ 是表面上方与下方的折射率之比，$k_\lambda$ 是表面的消光系数（extinction coefficient）。Fresnel 因子的一个有趣特性是：无论波长 $\lambda$ 是多少，在掠入射时（$\beta=\pi/2$，因而 $u=0$）都有 $F_\lambda=1$。

阻碍 $F_\lambda$ 在每一种渲染环境中被普遍使用的一个困难，来自 $n_\lambda$ 与 $k_\lambda$ 很少为人们所知这一事实。虽然已有一些实验数值 [11]，但通常只能查到可见光谱中部某一波长处的单个值 $\overline{n}$ 与 $\overline{k}$。另一方面，对数千种材料都测量过的一个数据，是 Fresnel 因子在法向入射时（$\beta=0$，因而 $u=1$）的光谱分布 $f_\lambda$。当 $\overline{n}$、$\overline{k}$ 与 $f_\lambda$ 是仅有的已知数据时，Cook 与 Torrance 提出了如下近似 [5]：

- 使用 $\overline{n}$ 与 $\overline{k}$，按式 13 计算 $\overline{F}(u)$ 与 $\overline{f}=\overline{F}(1)$；
- 对每个波长 $\lambda$，按式 14 计算 $F_\lambda(u)$：

$$F_\lambda(u) = f_\lambda + (1-f_\lambda)\,\frac{\overline{F}(u)-\overline{f}}{1-\overline{f}} \tag{14}$$
这一近似不仅解决了实验数据缺乏的问题，而且还加快了计算速度，因为 $F_\lambda(u)$ 的完整表达式只需要针对一组平均的 $n_\lambda$ 与 $k_\lambda$ 计算一次。但即便如此，Fresnel 因子的计算仍然代价高昂，应当还能做进一步的优化。

通过观察图 5 可以看到，曲线的形状随材料种类变化的程度并不大。主要差别在于曲线到达 $u=1$ 时的取值 $f_\lambda$。因此，更进一步的做法可以是让 $F_\lambda(u)$ 只依赖于 $f_\lambda$。通过选择核条件：

$$F_\lambda(0)=1 \qquad F_\lambda(1)=f_\lambda \qquad F'_\lambda(1)=0 \qquad F''_\lambda(1)=0$$

我们得到

$$F_\lambda(u) = f_\lambda + (1-f_\lambda)(1-u)^5 \tag{15}$$

在优化实现中，它只需要 4 次乘法和 2 次加法。我们的统计检验过程表明，该近似可以快出几乎 32 倍，而误差低于 1%：$\varepsilon = 0.6\%$，$\gamma = 3180\%$。

**图 5**：Fresnel 给出的 $F_\lambda(s)$，对应金刚石（diamant）、玻璃、铜与金；左：真实函数；右：有理分式近似。

### 4.3 Approximation of Geometrical Attenuation Coefficient（几何衰减系数的近似）

对于几何衰减系数 $G(v,v')$，物理学中已经提出过若干表达式 [19, 18, 14]。在其原始论文中，Cook 与 Torrance 使用了由 [19] 导出的公式：

$$G(t,u,v,v') = \min\left[1,\; 2\frac{tv}{u},\; 2\frac{tv'}{u}\right] \tag{16}$$

该表达式来自关于表面几何的粗略近似，因而与实验结果不符：它的一阶导数不连续，它不满足绕法向量的旋转不变性，而且它与表面粗糙度无关。Smith 提出的公式 [18]（由 [9] 引入计算机图形学领域）则不受这些限制，并已得到实验验证。此外，它只依赖于 $v$ 与 $v'$，并且关于 $v$ 与 $v'$ 是可分离的：

$$G(v,v') = G(v)\,G(v') \tag{17}$$

经过若干等价变换，$G(v)$ 的原始表达式可以写得更紧凑：

$$G(v) = \frac{g}{g+1} \qquad \text{with} \quad g = \sqrt{h\pi}\,(2-\mathrm{erfc}\sqrt{h}) \quad \text{and} \quad h = \frac{v^2}{2m^2(1-v^2)} \tag{18}$$

其中 $m$ 是微表面的均方根（RMS）斜率（理论上 $m \in [0,\infty)$，但实际上对真实表面它几乎从不超过 0.5）。尽管其形式复杂，该函数的形状（见图 6）却相当简单。为了刻画它，我们选择如下核条件：

$$G(0)=0 \qquad G(1)=1 \qquad G'(0)=\sqrt{\frac{\pi}{2m^2}}$$

由此得到一个非常简单的表达式：

$$G(v) = \frac{v}{v-kv+k} \qquad \text{with} \quad k = \sqrt{\frac{2m^2}{\pi}} \tag{19}$$

通过预先计算 $k$ 与 $1-k$，$G(v)$ 只需要 1 次除法、1 次乘法和 1 次加法。除了 $v=1$ 附近的一个小邻域之外，图 6 上的两条曲线非常相似。这种直观感受得到了检验过程的确认：$\varepsilon = 1.8\%$，$\gamma = 2870\%$。

**图 6**：Smith 给出的 $G(v)$，$m = 0.01, 0.05, 0.1, 0.25, 0.5$；左：真实函数；右：有理分式近似。

### 4.4 Approximation of Slope Distribution Function（斜率分布函数的近似）

在文献中已有的斜率分布函数的不同形式 [2, 19, 3] 当中，只有 Beckmann 提出的那一种满足式 7。此外，与其他的形式相比，该形式只依赖于微表面的 RMS 斜率 $m$，不引入任何任意常数：

$$D(t) = \frac{1}{m^2t^4}\, e^{\frac{t^2-1}{m^2t^2}} \tag{20}$$

当表面粗糙（$m$ 取大值）时，微表面的朝向非常分散。当表面较光滑（$m$ 取小值）时，微表面法向量 $H$ 向平均法向量 $N$ 靠拢。而对于完全光滑的表面（$m$ 为零），$D(t)$ 变成一个 Dirac 函数（见图 7）。

归一化条件（式 7）是 $D(t)$ 的一个显然的核条件。另一个重要特征（Beckmann 已经注意到）是：当 $t<1-m$ 时，$D(t)$ 几乎为零。最后，$D(1)$ 给出最后一个核条件：

$$\forall t \in [0,1-m] \quad D(t)=0 \qquad D(1)=\frac{1}{m^2} \qquad \int_0^1 D(t)\,2t\,dt = 1$$

把积分方程作为一个核条件，会在一定程度上使寻找良好近似的过程复杂化。一种对许多情形都行之有效的解决办法，是寻找一个具有 $u'/u^2$ 形式的有理分式，因为对它可以做解析积分。因此，我们提出：

$$\forall t \in [1-m,1] \qquad D(t) = \frac{m^3x}{t\,(mx^2-x^2+m^2)^2} \qquad \text{with} \quad x = t+m-1 \tag{21}$$

$D(t)$ 的优化实现只需要 1 次除法、4 次乘法和 2 次加法。以极坐标绘制的曲线如图 7 所示。定量结果比另外两个近似稍逊，但仍然令人感兴趣：$\varepsilon = 2.7\%$，$\gamma = 1650\%$。

**图 7**：Beckmann 给出的 $D(t)$，$m = 0.01, 0.05, 0.1, 0.25, 0.5$；左：真实函数；右：有理分式近似。

把式 15、式 19 与式 21 的结果汇集起来，就得到一种"近似／优化"的 Cook-Torrance 模型（与使用真实公式的实现相比，它快 20 倍以上，且误差低于 3%[^3]）。由于它只使用基本算术运算（$+$、$-$、$*$、$/$），这种近似模型非常适合硬件实现，并且是对当前 BRDF 模型在精度/代价比方面不足（见第 3 节）的一个可能回答。

[^3]: 事实上，它比原始的 Cook-Torrance 实现精确得多——后者对 $G$ 使用式 16，在我们的统计检验中误差为 $\varepsilon = 53\%$。

## 5 A New BRDF Model（一个新的 BRDF 模型）

有理分式近似方案能够加速反射模型的计算，但并没有为第 3 节中讨论的其他不令人满意的点提供解决办法。就那番讨论而言，一个有吸引力的 BRDF 模型应当包含以下特性：

- 物理学的主要结果（*能量守恒定律*、*亥姆霍兹互易律*、*微表面理论*）应当得到遵循，以支持基于物理的渲染；
- 应当在 Lambert 表面与 Fresnel 表面之间提供一种连续过渡；
- 应当对均匀材料与非均匀材料作出区分；
- 应当同时考虑各向同性与各向异性行为；
- 只应使用少量简单而有意义的参数来控制模型；
- 只应使用计算代价低的表达式。

一个包含上述全部特性的新模型将在此给出，它可以被看作经验主义与理论之间的一种中间模型。在给出 BRDF 的公式之前，让我们先考察我们是如何对表面的光学性质建模的。事实上，与经典的漫反射/镜面反射划分相对，这里区分两种不同的材料：SINGLE 与 DOUBLE[^4]：

- **SINGLE**：具有均匀光学性质的材料（金属、玻璃、纸、棉）；
- **DOUBLE**：具有非均匀光学性质的材料（塑料、皮肤、分层表面或刷清漆、涂漆的表面），它们通常由一个或多或少半透明的层覆盖在一个不透明的层之上构成，而这两层各自都是 SINGLE 材料。

[^4]: 这种分层表面模型的想法在物理学中已出现过多次（但从未被完整研究过），在计算机图形学中也出现在 Hanrahan 与 Krueger 最近的一篇论文 [8] 中。
我们提议用一组参数 $(C_\lambda,r,p)$ 来刻画 SINGLE 材料，用两组参数 $(C_\lambda,r,p)$ 与 $(C'_\lambda,r',p')$ 来刻画 DOUBLE 材料，每一层一组：

- $C_\lambda \in [0,1]$：波长为 $\lambda$ 时的反射因子（reflection factor）；
- $r \in [0,1]$：粗糙度因子（roughness factor）（$r=0$：完全镜面反射；$r=1$：完全漫反射）；
- $p \in [0,1]$：各向同性因子（isotropy factor）（$p=0$：完全各向异性；$p=1$：完全各向同性）。

这些参数的选择主要基于它们的两点特性。第一，每个参数的作用都能被直观地理解，因而可以被非专业用户轻松定义。第二，这些参数也可以根据实验数据来指定 [11]。确实，$C_\lambda$ 可以看作法向入射时的反射率 $f_\lambda$（见式 14），$r$ 可以与表面的 RMS 斜率 $m$ 联系起来（见式 20），而 $p$ 是各向异性表面在划痕方向（$\varphi=0$）与正交方向（$\varphi=\pi/2$）上 RMS 斜率之比 $m/n$（见式 10）。

### 5.1 Formulation（公式）

当只涉及几何光学时（几乎所有渲染技术都作出这一假设），BRDF 的光谱行为与方向行为可以分离（即无论波长是多少，光线都沿相同方向反射），分离为两个乘性因子 $S_\lambda$ 与 $D$。按照材料种类的不同，我们提出如下表达式：

$$
\begin{cases}
\text{SINGLE} : & R_\lambda(t,u,v,v',w) = S_\lambda(u)\,D(t,v,v',w) \\[2pt]
\text{DOUBLE} : & R_\lambda(t,u,v,v',w) = S_\lambda(u)\,D(t,v,v',w) + [1-S_\lambda(u)]\,S'_\lambda(u)\,D'(t,v,v',w)
\end{cases}
\tag{22}
$$

**光谱因子（Spectral factor）**

光谱因子最简单的表达方式是把它当作常函数：

$$S_\lambda(u) = C_\lambda \tag{23}$$

但事实上，$S_\lambda(u)$ 依赖于入射角，并应当服从（近似的）Fresnel 定律：

$$S_\lambda(u) = C_\lambda + (1-C_\lambda)(1-u)^5 \tag{24}$$

**方向因子（Directional factor）**

使用微表面模型并遵循与 [2] 类似的推导，可以为方向因子（推广到各向异性）设想一种直接的公式，其中对天顶角 $\alpha$ 与方位角 $\varphi$ 的依赖关系可以分离，并用两个因子 $Z(t)$ 与 $A(w)$ 来表达：

$$D(t,v,v',w) = \frac{1}{4\pi v v'}\,Z(t)\,A(w) \tag{25}$$

只有当乘积 $Z(t)A(w)$ 满足式 5 时，$D(t,v,v',w)$ 才成立。如果我们假定绕法向量的四个象限内各向异性行为相同，那么式 5 可以改写为：

$$\int_0^{\pi/2} Z(\alpha)\,\cos\alpha\,\sin\alpha\,d\alpha = \frac{1}{2} \qquad \text{and} \qquad \int_0^{2\pi} A(\varphi)\,d\varphi = 4\int_0^{\pi/2} A(\varphi)\,d\varphi = 2\pi \tag{26}$$

于是

$$\int_0^1 2t\,Z(t)\,dt = 1 \qquad \text{and} \qquad \int_0^1 \frac{1}{\sqrt{1-w^2}}\,A(w)\,dw = \frac{\pi}{2} \tag{27}$$

以式 27 作为核条件，再加上其他特征，我们找到了 $Z$ 与 $A$ 的简单表达式；它们实际上是椭圆的极坐标方程（前者极点位于焦点，后者极点位于中心）：

$$Z(t) = \frac{r}{(1+rt^2-t^2)^2} \qquad \text{and} \qquad A(w) = \sqrt{\frac{p}{p^2-p^2w^2+w^2}} \tag{28}$$

观察所得到的曲线（见图 8）可以注意到：当 $r=1$ 时，$Z(t)$ 是常函数（完全漫反射）；当 $r=0$ 时，$Z(t)$ 变成 Dirac 函数（完全镜面反射）。对 $A(w)$ 也可以作同样的说明：它在 $p=1$（完全各向同性）时是常函数，在 $p=0$（完全各向异性）时是 Dirac 函数，并在两者之间连续变化。

**对 Monte-Carlo 技术的适用性（Adequacy to Monte-Carlo Techniques）**

$Z(t)$ 与 $A(w)$ 表达式的一个主要特点，是它们很适合 Monte-Carlo 渲染方法 [15, 20]。事实上，Monte-Carlo 过程的一种常用技术是生成随机的重要性采样（importance sampling）以改善收敛性 [7]。这样的 $\alpha$ 与 $\varphi$ 重要性采样（限于第一个方位象限，但可以很容易地通过对称复制加以推广）可以简单地由两个 $[0,1]$ 上的均匀随机变量 $(a,b)$ 得到：

$$\alpha = \mathrm{acos}\sqrt{\frac{a}{r-ar+a}} \qquad \text{and} \qquad \varphi = \frac{\pi}{2}\sqrt{\frac{p^2b^2}{1-b^2+b^2p^2}} \tag{29}$$

**图 8**：对数极坐标下的方向因子；左：天顶角依赖关系 $Z(t)$，$r = 0.01, 0.05, 0.2, 0.5, 1.0$；右：方位角依赖关系 $A(w)$，$p = 0.01, 0.05, 0.2, 0.5, 1.0$。

如同 [18] 中那样，自遮挡可以通过一个几何衰减因子 $G(v)G(v')$ 纳入，其中 $G(v)$（相应地 $G(v')$）表示被反射（相应地入射）的未被遮挡光的比例。但是，正如第 3 节所讨论的，我们希望考虑到自遮挡光的再发射（即 $1-G$）。由于微表面取向的随机性，经过若干次反射之后的光方向基本上是随机的，因此以 $Z(t)=A(w)=1$ 来再发射这部分光看来是合乎逻辑的：

$$D(t,v,v',w) = \frac{G(v)G(v')}{4\pi v v'}\,Z(t)\,A(w) \; + \; \frac{1-G(v)G(v')}{4\pi v v'} \tag{30}$$

与 Fresnel 因子一样，这里使用 Smith 因子的近似公式：

$$G(v) = \frac{v}{r-rv+v} \qquad \text{and} \qquad G(v') = \frac{v'}{r-rv'+v'} \tag{31}$$

**漫反射-镜面反射连续谱（Diffuse-Specular Continuum）**

由于分母中出现 $v$ 与 $v'$，式 25 并不能提供从完全漫反射到完全镜面反射的完整过渡。物理学中的一个经典结果 [2, 8] 指出：不存在任何微表面构型（即使斜率分布函数为常数）能够给出一个 Lambert 反射体。同样，由于没有考虑相干反射，式 25 也不能给出一个 Fresnel 反射体（即使斜率分布函数是 Dirac 函数）。于是，我们又提出一种经验／理论相结合的解决方案——它受式 9 启发——来在这些极限情形之间建立连续过渡。方向因子被定义为三种不同反射体（Lambert 模型、各向异性微表面模型、Fresnel 模型）之和，它们各自具有一个特定的权重 $(a,b,c)$：

$$D(t,v,v',w) = \frac{a}{\pi} + \frac{b}{4\pi v v'}\,B(t,v,v',w) + \frac{c}{v'\,dV'}\,\Delta \qquad \text{with} \quad a+b+c = 1 \tag{32}$$

其中 $B(t,v,v',w)$ 是由式 25 或式 30 给出的各向异性微表面模型的方向因子，$\Delta$ 是 Dirac 函数（在 $dV'$ 内等于 1，其他情况等于 0）。权重 $(a,b,c)$ 可以由用户直接指定，但那样就意味着每种材料多出三个参数。我们宁可提出一种（物理上合理的）自动方案，它按照粗糙度因子在表面的三种基本行为之间做二次插值：

$$
\text{if } (r<0.5) \text{ then } \{b=4r(1-r)\,;\; a=0\,;\; c=1-b\}
\quad \text{else} \quad
\{b=4r(1-r)\,;\; c=0\,;\; a=1-b\} \tag{33}
$$

最后要指出的是，把式 23、24、25、30 与 32 组合在一起，实际上提供了六种不同的 BRDF 模型，当需要特定的精度和／或代价时可以对它们进行剪裁。

### 5.2 Pictures（图片）

为了展示各种光照效果（入射角从掠射到法向、并且变化或快或慢），我们选择了一个与 [9] 类似的简单测试场景。图片中的每个柱体都以 256×512 的分辨率、用 Monte-Carlo 光线追踪单独渲染。Picture 1 上排（相应地下排）通过取四个不同的 $r$（相应地 $p$）值（从 1 到 0.05）展示了漫反射（相应地各向同性）与镜面反射（相应地各向异性）之间所提供的连续过渡。为了更好地理解新模型的行为，图中只显示来自单个光源（置于视点处）的直接光照。为了表现各向异性，柱体由拉丝金属制成，其顶面有同心圆状划痕，侧面有平行的水平划痕。Picture 2 的上排与 Picture 1 的下排类似，但这一次显示的是来自周围环境的间接镜面反射光照。

最后，Picture 2 的下排说明了在光谱因子中计入 Fresnel 定律的好处。这里的柱体由 DOUBLE 材料制成：在一个不透明的（左边两个柱体为黑色，右边两个为白色）漫反射层之上，覆盖着一层透明的镜面反射层。当对 $S_\lambda$ 使用式 23 时（第一个与第三个柱体），整个柱体表现出相同程度的漫反射与镜面反射行为（权重为常数的线性组合），这既在视觉上不自然，也在物理上不正确。当使用式 24 时（第二个与第四个柱体），则会按照入射角给出不同的反射行为，这与理论的预言一致，并已由实验证实 [9]。

## 6 Conclusion（结论）

本文提出了一种通用工具，用低次多项式的简单有理分式来近似复杂的数学表达式。利用这一工具，我们提出了一个面向计算机图形学的 BRDF 模型，它包含以下特性：

- 对具有均匀性质的材料与（被假定由两个均匀层构成的）具有非均匀性质的材料作出了区分。
- 在完全漫反射与完全镜面反射之间、以及完全各向同性与完全各向异性之间，都保证了二维的连续过渡。
- Fresnel 因子以一种新的方式引入，表达表面反射与次表面反射之比。
- 遮挡因子也以一种新的方式引入，表达单次表面反射与多次表面反射之比。
- 定义一种材料所用的参数非常少，其中每一个都可以凭直觉定义，或与通常可获得的实验数据相关联。
- 提供了复杂度可变的公式，使用户能够根据物理精度与计算代价进行取舍。

## Acknowledgements（致谢）

特别感谢 G.Ward、K.Bouatouch 与 F.Sillon，他们在新模型的开发与规格制定过程中提出了众多意见。

## References（参考文献）

[1] G.A.Baker, P.G.Morris, *Padé approximants*, Encyclopedia of Mathematics, v13-14, Addison Wesley, 1981

[2] P.Beckmann, A.Spizzichino, *Scattering of Electromagnetic from Rough Surfaces*, Pergamon Press, 1963

[3] J.Blinn, *Models of Light Reflection for Computer Synthesized Pictures*, SIGGRAPH 77, Computer Graphics, v11, n4, p192-198, 1977

[4] B.Cabral, N.Max, R.Springmeyer, *Bidirectional Reflection Functions from Surface Bump Maps*, Proc. SIGGRAPH 87, Computer Graphics, v21, n4, p273-281, 1987

[5] R.Cook, K.Torrance, *A Reflectance Model for Computer Graphics*, Proc. SIGGRAPH 81, Computer Graphics, v15, n4, p307-316, 1981

[6] R.Hall, *Illumination and Color in Computer Generated Imagery*, Springer-Verlag, 1989

[7] J.M.Hammerley, D.C.Handscomb, *Monte-Carlo methods*, Wiley Editors, 1964

[8] P.Hanrahan, W.Krueger, *Reflection from Layered Surfaces due to Subsurface Scattering*, SIGGRAPH 93, Computer Graphics, v27, n3, p159-169, 1993

[9] S.He, K.Torrance, F.Sillion, D.Greenberg, *A Comprehensive Physical Model for Light Reflection*, SIGGRAPH 91, Computer Graphics, v25, n4, p187-196, 1991

[10] J.T.Kajiya, *Anisotropic Reflection Models*, SIGGRAPH 85, Computer Graphics, v19, n4, p15-22, 1985

[11] E.D.Palik, *Handbook of Optical Constants of Solids*, Academic Press, 1985

[12] B.T.Phong, *Illumination for Computer Generated Pictures*, Comm. of the ACM, v18, n6, p449-455, 1975

[13] P.Poulin, A.Fournier, *A Model for Anisotropic Reflection*, SIGGRAPH 90, Computer Graphics, v24, n4, p273-282, 1990

[14] M.Sancer, *Shadow-Corrected Electromagnetic Scattering from a Randomly Rough Surface*, IEEE Transactions on Antennas and Propagation, v17, n5, p577-585, 1969

[15] P.Shirley, *Physically Based Lighting Calculations for Computer Graphics*, PhD thesis, University of Illinois at Urbana-Champaign, November 1990

[16] C.Schlick, *Divers Éléments pour une Synthèse d'Images Réalistes*, PhD Thesis, Univ. Bordeaux I, 1992

[17] C.Schlick, *A Survey of Shading and Reflectance Models for Computer Graphics*, to appear in Computer Graphics Forum, 1994

[18] B.G.Smith, *Geometrical Shadowing of a Random Rough Surface*, IEEE Transactions on Antennas and Propagation, v15, n5, p668-671, 1967

[19] K.E.Torrance, E.M.Sparrow, *Theory for Off-Specular Reflection from Roughened Surfaces*, Journal of the Optical Society of America, v57, n9, p1105-1114, 1967

[20] G.J.Ward, *Measuring and Modeling Anisotropic Reflection*, SIGGRAPH 92, Computer Graphics, v26, n2, p265-272, 1992

[21] S.West, J.Arvo, K.Torrance, *Predicting Light Reflection from Complex Surfaces*, SIGGRAPH 92, Computer Graphics, v26, n2, p255-264, 1992

---

## 图片（Pictures，原文第 15 页）

> 译注：原文第 15 页只有两幅彩色图片（Picture 1、Picture 2）的题注，本 PDF 中未嵌入彩色图版本身。

**Picture 1**：来自光源的直接光照

上排：漫反射与镜面反射之间的连续过渡

下排：各向同性与各向异性反射之间的连续过渡

**Picture 2**：来自环境的间接光照

上排：各向同性与各向异性反射之间的连续过渡

下排：Fresnel 因子对 DOUBLE 材料的影响
