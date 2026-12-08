# 《重访 Imageworks 的物理化着色》中文翻译

**Revisiting Physically Based Shading at Imageworks**
Christopher Kulla & Alejandro Conty（Sony Pictures Imageworks）
SIGGRAPH 2017 课程（Vancouver / Culver City）· 共 139 页

> 说明：这是一份课程讲义（slide deck），不是正式期刊论文。以下按原 PDF 页序翻译（文中页号均为 PDF 页序；原幻灯片页脚另有一套 1–74 的幻灯片编号）：每页给出原始英文标题、幻灯片要点与演讲者注释的中文译文；公式保留原意并用 LaTeX 排版。连续多页的同一组图示（如金球、玻璃球、SSS 球的一排排对比图）已合并为一条，并注明页码区间。原文中演讲者的勘误（errata）用「勘误」标出。

---

## 一、开场与动机（第 1–6 页）

**第 1 页｜标题页（图示）**

**第 2 页｜Revisiting Physically Based Shading at Imageworks（重访 Imageworks 的物理化着色）**
讲稿：感谢介绍。我是 Chris Kulla，将与 Alex 一起介绍我们在 Imageworks 对物理化着色（physically based shading）的最新做法。演讲者注释中会用红色标出一些勘误与事后反思。

**第 3 页｜Outline（提纲）**
- 动机
- 能量守恒的 BSDF
- 次表面散射
- 涂层
- 整合起来
- 未来方向

讲稿：先快速过一遍今天的内容。信息量很大，我直接开始。

**第 4 页｜Motivation（动机）**
讲稿：先讲这项工作的基本动机。我们用物理化着色模型已经很久了，也参加过 2010、2012、2013 年的这门课程。那么从那以后，什么变了？

**第 5 页｜Motivation（动机）**
- 以前的着色器库向用户呈现一长串 lobe（波瓣）
- 非常灵活，但参数空间太大
- 简单的情况反而很难调对
- 很容易调出非物理的数值（比如木头 IOR = 100！）
- 很容易“造出能量”，尤其在掠射角

讲稿：我们以前的着色器库围绕一个个独立 lobe 构建。这给艺术家很大灵活性，但也让一些简单效果很难命中——很多旋钮必须“刚刚好”才行。在看生产数据时，我们偶尔发现艺术家用物理上荒谬的数值调出了不错的外观，例如木头的 IOR 大于 100；由于 lobe 的缩放方式，最终画面看着还行，但这说明参数空间已经太大了。更令人担心的是，叠加多个独立 lobe 会导致能量超标，尤其在掠射角。

**第 6 页｜Motivation（动机）**
- 受 Disney BRDF/BSDF 启发
- 鼓励更物理化的材质描述
- 强制能量守恒，即使是在分层情况下
- 能量保持（energy preservation）
- 强制互易性（reciprocity）
- 统一 SSS 与体积渲染

讲稿：最大的灵感来自 Disney BRDF 模型：它把电介质与导体干净地区分开，并把控制项压缩成少量直观参数。我们也希望材质始终能量守恒（不凭空产生能量），同时“能量保持”——即所有能量都被散射的材质，其反照率应接近 1。我们有一些 BRDF 不满足互易性，希望尽可能找到替代方案。最后，和本次课程的其他讲者一样，我们觉得是时候统一次表面散射与体积渲染了。

---

## 二、能量守恒的 BSDF（第 7–60 页）

**第 7 页｜Energy-Preserving BSDFs（能量保持的 BSDF）**
讲稿：先讨论构成着色模型的基础 BSDF 的能量保持问题。

### 2.1 微表面高光（第 8–33 页）

**第 8 页｜Microfacet Specular（微表面高光）**
- GGX + 高度相关的遮蔽与阴影（height-correlated masking & shadowing）
- 单次散射假设导致高粗糙度下变暗
- 粗糙度 = 1 时缺失接近 60% 的能量

讲稿：不出所料，我们选择了 GGX 分布，它正逐渐成为行业标准。当前微表面模型最大的问题是：它们虽然“守恒”（不产生能量），但在高粗糙度下不能“保持”能量——这是单次散射假设导致的。图中是一个理想化金属（微表面没有 Fresnel），粗糙度为 1 时损失接近一半的入射能量。
「勘误」缺失能量接近 60%，不是 50%。

**第 9 页｜Microfacet Energy Compensation - Previous Work（能量补偿：已有工作）**
- Kelemen et al., 2001：通过预计算表给出通用解
  - 没有处理带纹理的材质
  - 没有处理透射

讲稿：我们不是最早注意到这个问题的人。Kelemen 在 2001 年发表了依赖预计算表的通用解；他的论文只讨论塑料，虽然方法适用范围更广，但没有直接处理 BRDF 参数变化或透射。

**第 10 页｜同前**
- 追加：Jakob et al., 2014：在更一般的框架中给出类似解
  - 框架复杂
  - 对带纹理材质太重

讲稿：Wenzel Jakob 等人给出了非常全面的解，能处理包括分层在内的许多情况；但框架非常复杂，对带纹理的材质仍然太重。

**第 11 页｜同前**
- 追加：Heitz et al., 2016：给出了“地面真值”，但只是随机模型
  - 采样与求值都需要大量随机数
  - 不适合我们的渲染架构

讲稿：去年 Eric Heitz 给出了微表面之间多次散射的地面真值结果。它完全不需要预计算，但模型是随机的——采样和求值都需要随机数，这与我们的渲染架构不匹配。

**第 12 页｜Microfacet Energy Compensation（微表面能量补偿）**
某一观察方向上反射的能量：

$$
E(\mu_o) = \int_0^{2\pi}\int_0^1 f(\mu_o,\mu_i,\phi)\,\mu_i\, d\mu_i\, d\phi
$$

如果微表面是纯反射的，应期望 $E(\mu_o)=1$。
**GGX 白炉测试（Furnace Test）**

讲稿：我们可以对余弦加权的 BRDF 积分来度量能量损失。注意这里用希腊字母 $\mu$ 表示 $\cos\theta$，只是为了避免幻灯片里出现太多三角函数，而且更接近实际实现。这个能量 $E$ 有时叫方向反照率（directional albedo），对给定观察方向取值在 0 到 1 之间；也叫“白炉测试”，因为它等价于对恒定背景做光照积分。

**第 13 页｜Energy Compensation - Technique（能量补偿技术）**
可以用下式补偿缺失能量：

$$
f_{ms}(\mu_o,\mu_i) = \frac{(1-E(\mu_o))(1-E(\mu_i))}{\pi\,(1-E_{avg})},
\qquad
E_{avg} = 2\int_0^1 E(\mu)\,\mu\,d\mu
$$

**GGX + 能量补偿后的白炉测试**

讲稿：Kelemen 论文中的技术可以浓缩成上面的公式。用刚才的 $E$ 构造一个新的 BRDF lobe，把它加到原 BRDF 上，总能得到完美能量守恒的结果。分母是归一化项，涉及 $E$ 的余弦加权平均，可理解为任意观察方向下平均损失的能量。注意这个 BRDF 是互易的：交换观察方向与光线方向的余弦不会改变结果。

**第 14 页｜Energy Compensation - Technique（为什么有效）**
计算 $f_{ms}$ 的方向反照率：

$$
\begin{aligned}
E_{ms}(\mu_o) &= \int_0^{2\pi}\int_0^1 f_{ms}(\mu_o,\mu_i,\phi)\,\mu_i\,d\mu_i\,d\phi \\
&= 2\pi\int_0^1 \frac{(1-E(\mu_o))(1-E(\mu_i))}{\pi(1-E_{avg})}\,\mu_i\,d\mu_i \\
&= 2\,\frac{1-E(\mu_o)}{1-E_{avg}}\int_0^1 (1-E(\mu_i))\,\mu_i\,d\mu_i \\
&= \frac{1-E(\mu_o)}{1-E_{avg}}\,(1-E_{avg}) = 1-E(\mu_o)
\end{aligned}
$$

$f_{ms}$ 的方向反照率恰好补上了 $f$ 的缺失！

讲稿：值得花几分钟过一遍数学，看看为什么有效——Kelemen 论文只给了公式没有证明。推导其实很直接：先算新 BRDF 的方向反照率，很多项可以直接提到积分外；剩下的积分正好是 $E_{avg}$ 的定义，与分母抵消；最后只剩用观察方向余弦求值的 $1-E$。也就是说，这个新 BRDF 的方向反照率正好弥补了原 BRDF 缺失的能量。注意我没有对原 BRDF 做任何特殊假设——这个方法总是成立。

**第 15 页｜Energy Compensation - Technique（技术难点）**
计算 $E$ 需要积分。我们希望支持空间变化的：
- 粗糙度（roughness）
- 各向异性（anisotropy）
- 折射率（IOR）

乍看之下，把所有组合都制表似乎不可行。

讲稿：唯一的麻烦是 $E$ 是个积分，而我们关心的 BRDF 这个积分没有闭式解。Kelemen 论文只是假设所有参数固定来制表；但我们希望粗糙度、各向异性、IOR 都能空间变化。对金属而言，IOR 本身又由多个参数定义，因此枚举所有可能并不现实。

**第 16 页｜Energy Compensation - Roughness（按粗糙度制表）**
预计算 $1-E(\mu)$，其中 $\mu\in[0,1]$、$\text{rough}\in[0,1]$：
（图示：以 $\mu$、roughness 为轴的二维图）需要多大分辨率？

讲稿：那就先试试。从最重要的粗糙度开始。预计算所有观察余弦与粗糙度对应的 $1-E$，结果如下：曲面非常平滑，尤其在高粗糙度、也就是最重要的区域。那么分辨率需要多少？

**第 17–18 页｜Energy Compensation - Roughness（32² 表足够）**
- 32² 的表就足够；按浮点存储“仅仅”占 4KB
- 也可以用解析拟合，但精度稍差
- 另外用 32 个条目的一维表存 $E_{avg}$，按粗糙度索引
（图示：未做/做了能量补偿的 GGX 球体对比）

讲稿：实验表明 32² 足够。按 float 存储只有 4KB，我们为简单起见选择了这种方案；$E_{avg}$ 另用一张按粗糙度为索引的 32 项一维表。我们也找到过解析拟合，但精度不够高，见附录。左页是未补偿的一排微表面球体，右页是补偿后的结果——注意即使在粗糙度范围的中段，能量也恢复了很多。

**第 19 页｜Energy Compensation - Fresnel（菲涅尔修正）**
如果表面吸收或透射能量，则 $E(\mu)<1$。我们借鉴 Jakob et al., 2014：
多次散射的能量被“扩散”，因此使用平均 Fresnel：

$$
F_{avg} = 2\int_0^1 F(\mu)\,\mu\,d\mu
$$

整体缺失能量为 $1-E_{avg}$，于是可用逐次反弹的响应计算：

$$
F_{avg}E_{avg}\sum_{k=0}^{\infty}F_{avg}^{\,k}(1-E_{avg})^{k}
= \frac{F_{avg}E_{avg}}{1-F_{avg}(1-E_{avg})}
$$

这个因子只是乘到前面算出的 $f_{ms}$ 上。

讲稿：接下来是 Fresnel 项。把它加进 BRDF 后，就不再期望反照率为 1——一部分能量必然被吸收。Jakob 等人的解作了如下假设：多次散射的能量是扩散的，因此可以近似用余弦加权平均 Fresnel，以及前面用过的 $E_{avg}$ 来建模；这里 $E_{avg}$ 对应一次微表面反弹所“交代”的能量比例。把它转成几何级数，就得到上式，直接乘到能量补偿 lobe 上即可。
「勘误」第二个公式已修正（Emmanuel Turquin 指出）；更好的近似见附录。

**第 20–21 页｜Energy Compensation - Fresnel（金材质结果）**
- 与已有工作一致：颜色在整个粗糙度范围内保持，饱和度略有增加
（图示：未补偿 / 补偿后的金材质球体排列）

讲稿：这是 Fresnel 修正应用于金材质的结果。没有任何补偿时，高粗糙度下材质会显得相当暗淡；加上补偿后，颜色得以保持，多次散射还带来一点点额外的饱和度。

**第 22 页｜Energy Compensation - Fresnel（如何高效计算 $F_{avg}$）**
- Jakob 等人建议高斯求积
- 只需 2–4 个点就能获得很好精度
- 下面的数值拟合还要更快一些……

讲稿：我刚才略过了如何计算这个平均 Fresnel——它本身又是一个积分。Jakob 的论文建议用高斯求积，这其实非常合理：由于大多数 Fresnel 曲线非常平滑，即使用两个点也能得到惊人的精度。不过对积分做数值拟合还能再快一点……

**第 23 页｜Energy Compensation - Fresnel（电介质 Fresnel）**
$$
g = \sqrt{\eta^2+\mu^2-1},\qquad
F(\eta,\mu) = \frac{1}{2}\left(\frac{g-\mu}{g+\mu}\right)^2
\left(1+\left(\frac{\mu(g+\mu)-1}{\mu(g-\mu)+1}\right)^2\right)
$$

$$
F_{avg}(\eta) \approx \frac{\eta-1}{4.08567+1.00071\,\eta},\quad 1<\eta<400
$$
$$
F_{avg}(\eta) \approx 0.997118+0.1014\eta-0.965241\eta^2-0.130607\eta^3,\quad 0<\eta<1
$$

最大误差分别约 0.65% 与 0.29%。（解析解见 Aronson 1995。）

讲稿：这些我快速过，不用担心，幻灯片会放到网上。电介质 Fresnel 最简单，因为只有一个参数——IOR。这些拟合误差小于 1%，足够用；有效范围也非常宽，可能超出实际需要，但如果你有 IOR 奇怪的旧数据会很有帮助。我还给出了 IOR 小于 1 的拟合，因为后面讲玻璃时会用到。

**第 24–25 页｜Energy Compensation - Fresnel（电介质结果）**
（图示：电介质 Fresnel、未补偿 / 补偿对比）

讲稿：这是电介质 Fresnel 的结果。这里 Fresnel 效应很强，能量补偿带来的变化非常细微；从背面可能看不出来，主要是右侧高粗糙度处可见。

**第 26 页｜Energy Compensation - Fresnel（导体 Fresnel，Gulbrandsen 2014）**
- 参数：$r$ = reflectance（反射率）、$g$ = edgetint（边缘色调）
- $F(r,g,\mu)$：见论文
- $F_{avg}(r,g)$ 的数值拟合（多项式，最大误差约 2%，平均误差约 0.25%）

讲稿：这是金属 Fresnel 的拟合。我用了 Ole Gulbrandsen 的“艺术家友好”参数化，这也是我们呈现给用户的参数。这里最大误差稍高，但平均误差仍低于 1%。实践中没有发现这些拟合相比更精确的高斯求积有问题；事实上，只要拟合值不超出 0 到 1，就不会凭空产生能量。

**第 27 页｜Energy Compensation - Fresnel（物理导体 Fresnel 结果）**
（图示：金色材质结果）

讲稿：这是我们之前看到的金的物理 Fresnel 结果。

**第 28 页｜Energy Compensation - Fresnel（更艺术友好的版本）**
- 参数：$r$ = reflectance、$g$ = edgetint、$p$ = falloff（衰减）
$$
F(r,g,p,\mu) = r + (g-r)(1-\mu)^{1/p}
$$
$$
F_{avg}(r,g,p) = \frac{2gp^2+r+3pr}{1+3p+2p^2}
$$
这是精确解。因为 $F_{avg}$ 积分简单，很容易支持更多创意性的选项。

讲稿：再给一个更艺术友好的变体，可以非常精确地控制边缘颜色及其衰减。物理 Fresnel 在边缘总是趋于 1，边缘色调其实很细微。现实中很多效果并不能被真实 Fresnel 方程建模，比如车漆、阳极氧化金属；与其引入更复杂的物理，不如让艺术家直接选颜色。这里的 Fresnel 公式很简单，所以平均值有精确解。如果你有自己的类似形式，多半也能推导出对应的平均 Fresnel 曲线。

**第 29 页｜Energy Compensation - Fresnel（艺术化导体结果）**
（图示：边缘带绿色调的示例）

讲稿：这是艺术化模式、边缘带绿色调的示例。我保证我们的艺术家用得比我好得多。

**第 30 页｜Energy Compensation - Anisotropy（各向异性）**
使用：
$$
\alpha_x = \text{rough}^2(1+\text{aniso}),\qquad
\alpha_y = \text{rough}^2(1-\text{aniso})
$$
只用 rough 驱动的 $E$ 仍能维持能量守恒。直觉上：一个方向粗糙度增加、另一个方向减少，平均结果相近。最坏情况下约保持 95%，但总比什么都不做或建更大的表要好。

讲稿：最后一个要讲的参数是各向异性。我们用一个 float 表示：增加 x 方向粗糙度、减少 y 方向粗糙度。这与 Disney 模型很像，但我们的版本可以做出非常锐利的各向异性高光，艺术家觉得很有用。与其再增加一个制表维度，我们决定忽略各向异性，只用原始粗糙度驱动能量补偿。不完美，但 95% 保持仍好于什么都不做时的约 50%。

**第 31–32 页｜Energy Compensation - Anisotropy（各向异性结果）**
（图示：roughness 与 anisotropy 从 0 到 1 的全部组合“楔形”扫掠；未补偿 / 补偿）

讲稿：这是所有可能的粗糙度与各向异性组合（两者都从 0 到 1）的楔形扫掠；补偿项再次帮助恢复了大部分缺失能量。

**第 33 页｜Microfacet Specular Energy Preservation（微表面高光能量保持小结）**
我们的高光项近似微表面之间的多次散射，从而既守恒又保持能量。我们把制表需求降低为：
- 粗糙度：小 4KB 表
- Fresnel：为 $F_{avg}$ 找解析拟合
- 各向异性：采用可以直接忽略它的参数化！

讲稿：小结一下：现在我们有一个简单的 BRDF lobe，用来近似微表面 lobe 缺失的多次散射效应。我们基本沿用了 Kelemen 论文的技术，但降低了制表需求：粗糙度用很小的表；平均 Fresnel 用解析拟合；各向异性干脆完全忽略。

### 2.2 电介质：漫反射与透射（第 34–49 页）

**第 34 页｜Microfacet Dielectrics - Diffuse Term（电介质的漫反射项）**
对电介质，需要一个带颜色的漫反射项，作为内部散射的初步近似。简单加上一个常数漫反射项，在掠射角（$F=1$）不满足能量守恒。我们沿用 Kelemen et al., 2001：这次为“高光反射后缺失的能量”再建一张表。此时需要同时考虑粗糙度与 IOR，所以是三维表；我们发现 $16^3$ 就足够。

讲稿：刚才讲的是高光，现在讲漫反射项——其实这才是 Kelemen 论文最初的主题。加一个常数漫反射项永远不可能能量守恒，因为 Fresnel 在边缘趋于 1。但我们可以复用同一套技术：这次记录整个 BRDF（$f+f_{ms}$）的方向反照率，因此需要同时制表粗糙度与 IOR；再加上入射角余弦，就是一张三维表。好消息是能量损失函数比之前更平滑：每个维度 16 个条目就够，按 float 存储是 16KB。

**第 35–36 页｜Diffuse Term（漫反射结果）**
（图示：能量守恒开 / 关对比）
讲稿：这是结果。若只是把微表面高光模型和常数漫反射 lobe 天真相加，掠射角会出现额外能量；低粗糙度更明显，但高粗糙度也会发生。用能量补偿曲线调制漫反射后，就得到完美守恒的结果。
*注：第 35 页图像未包含能量守恒高光；第 36 页包含。*

**第 37 页｜Microfacet Dielectrics - Transmission（电介质透射）**
对透射，必须满足互易条件：
$$
f(\omega_o,\omega_i) = \eta^2 f(\omega_i,\omega_o)
$$
我们为 $\eta\in[1,3]$ 与 $\eta\in[\tfrac13,1]$，在球面上对 $E$ 制表，用 $16^3$ 表覆盖不同粗糙度与入射角。

讲稿：现在到最复杂的情况——玻璃。这里能量损失问题也最严重，因为通常要经过几次反弹才能离开表面。另一个复杂因素是互易条件：在不同介质间交换观察与光线方向时，要按 IOR 的平方缩放。这在 Eric Veach 的论文中有完整解释，使用双向方法时必须正确处理。与电介质漫反射一样，粗糙度和 IOR 都重要；我们仍用三维表，但这次在整个球面上积分。幸运的是，函数非常平滑，每个维度 16 个条目似乎也够用。

**第 38–47 页｜Transmission（透射补偿 lobe 的构造）**
（这一组页是逐项构建补偿 lobe 的过程，讲稿基本连续）

第 38 页：先考虑一条进入表面的光线。
第 39 页：微表面会把光散射到表面上方和下方，散射能量为 $E(\eta,\mu_o)$。
第 40 页：单次散射假设导致缺失能量 $1-E(\eta,\mu_o)$。我们要构造补偿项，把缺失能量按正确比例分配到反射与透射中。公式看起来会与 BRDF 情形非常相似，这里逐项解释。

第 41 页：
$$
f_{msR} = \big(1-E(\eta,\mu_o)\big),\qquad
f_{msT} = \big(1-E(\eta,\mu_o)\big)
$$
第一项是用观察方向余弦求值的 $1-E$，表示我们想恢复的能量；前面讲过，这是所有项抵消后剩下的那个项。

第 42 页：因为现在有反射和透射两个 lobe，需要按某个比例拆分能量：
$$
f_{msR} = \mathrm{Ratio}(\eta)\big(1-E(\eta,\mu_o)\big),\qquad
f_{msT} = \big(1-\mathrm{Ratio}(\eta)\big)\big(1-E(\eta,\mu_o)\big)
$$

第 43 页：再加上剩余项，使积分归一：
$$
\begin{aligned}
f_{msR} &= \mathrm{Ratio}(\eta)\,
\frac{(1-E(\eta,\mu_o))(1-E(\eta,\mu_i))}{\pi\,(1-E_{avg}(\eta))}\\
f_{msT} &= \big(1-\mathrm{Ratio}(\eta)\big)\,
\frac{(1-E(\eta,\mu_o))\big(1-E(\eta^{-1},\mu_i)\big)}
{\pi\,\big(1-E_{avg}(\eta^{-1})\big)}
\end{aligned}
$$
反射项与之前一样；注意透射项用的是从“另一侧”制表的能量曲线。这个约定来自互易性要求：交换方向也意味着把 IOR 取倒数。

第 44–47 页：再快速看光线离开表面的反向情形。微表面仍然只散射一部分能量 $E(\eta^{-1},\mu_o)$，缺失 $1-E(\eta^{-1},\mu_o)$。反向时同样构造：
$$
\begin{aligned}
f_{msR} &= \mathrm{Ratio}(\eta^{-1})\,
\frac{\big(1-E(\eta^{-1},\mu_o)\big)\big(1-E(\eta^{-1},\mu_i)\big)}
{\pi\,\big(1-E_{avg}(\eta^{-1})\big)}\\
f_{msT} &= \big(1-\mathrm{Ratio}(\eta^{-1})\big)\,
\frac{\big(1-E(\eta^{-1},\mu_o)\big)\big(1-E(\eta,\mu_i)\big)}
{\pi\,\big(1-E_{avg}(\eta)\big)}
\end{aligned}
$$
反射与折射项形式相同，只是 IOR 取反；透射项同时用到 $\eta$ 与其倒数的 $E$ 函数。
「勘误」$f_{msR}$ 的分母已修正（Emmanuel Turquin 指出）。

**第 48 页｜Glass Energy Conservation - Reciprocity（玻璃能量守恒：互易性）**
BRDF lobe 本身已经互易；BTDF lobe 的各项按设计也具有互易的“变化项”。需要选择 $\mathrm{Ratio}$，使常数项匹配：
$$
\frac{1-\mathrm{Ratio}(\eta)}{1-E_{avg}(\eta^{-1})}
=
\frac{1-\mathrm{Ratio}(\eta^{-1})}{1-E_{avg}(\eta)}\,\eta^2
$$
一个方程、两个未知数：$\mathrm{Ratio}(\eta)$ 与 $\mathrm{Ratio}(\eta^{-1})$。

讲稿：我们已经给出多次散射 lobe 的整体形式，现在要确保它们真正互易。公式中依赖观察/光线余弦的部分按设计就是互易的，所以只需保证整体缩放因子一致。我还没有指定 Ratio，正好用这个自由度让两边相等；但只有一个方程、两个未知数——进入表面时的比例和离开表面时的比例。

**第 49 页｜Reciprocity（续）**
合理猜测 $\mathrm{Ratio}(\eta)\approx F_{avg}(\eta)$。然后只需解出使两边匹配的缩放系数 $x$：
$$
x\,\frac{1-F_{avg}(\eta)}{1-E_{avg}(\eta^{-1})}
=
(1-x)\,\frac{1-F_{avg}(\eta^{-1})}{1-E_{avg}(\eta)}\,\eta^2
$$
由此得到 BRDF 与 BTDF lobe 的最终比例，模型就完整了。

讲稿：为再简化一点，我们猜测这个比例接近平均 Fresnel；然后解一个小的缩放系数 $x$ 让两边相等。这样就能定义反射与透射的最终比例，模型闭合。

**第 50–51 页｜Glass Energy Conservation - Result（结果）**
（图示：一排玻璃球；未保持 / 保持能量）

讲稿：数学讲了不少，看看值不值。这是完全没有能量保持的一排玻璃球；加上补偿 lobe 后，即使中等粗糙度，外观差异也巨大。

### 2.3 薄表面 BSDF（第 52–60 页）

**第 52 页｜Thin Surface BSDF（薄表面 BSDF）**
讲稿：接下来交给 Alex，介绍玻璃的“薄”版本。我们也有电介质的薄表面模拟。

**第 53 页｜Thin Surface（薄表面）**
薄表面可理解为：在实际上被建模为单个表面的位置上，发生“双重折射”事件。它是渲染大型建筑窗户、树叶、蝴蝶翅膀的一种廉价方式。
（图示：反射光、折射光、真实表面、假想表面）

讲稿：薄表面让我们只用一个面就伪造“完整建模的薄物体”，对窗户、树叶、蝴蝶翅膀很有用——这类物体如果按双面建模，会带来数值问题。

**第 54 页｜Thin reflect/refract exit summation（薄层反射/折射的出口求和）**
（图示：厚度 $t$，入射角 $\theta_i$，出射角 $\theta_o$）
若 $\sin\theta_o=\sin\theta_i\cdot\eta$，则 $F_o=F(\cos\theta_o,\eta)$、$F_i=F(\cos\theta_i,1/\eta)$ 是所需的 Fresnel 项，而层内逐次反弹的吸收为 $A=e^{-t\sigma_a/\cos\theta_i}$，其中 $t$ 是厚度。所有出口都必须求和。

讲稿：我们考虑两次折射、反射、Fresnel 项与多次反弹，从而保持所有能量；这里假设表面局部平坦。

**第 55 页｜Thin Surface（宏观结果）**
在宏观层面、由于粗糙度，我们可以得到两个模糊 lobe，来自几何级数求和：
$$
\text{反射：}\quad
F_o + (1-F_o)(1-F_i)\,\frac{F_i A^2}{1-F_i^2A^2}
$$
$$
\text{折射：}\quad
(1-F_o)A(1-F_i)\left(1+\frac{F_i^2A^2}{1-F_i^2A^2}\right)
$$
其中 $F_o$ 是层外侧 Fresnel，$F_i$ 是内侧 Fresnel，$A$ 是层内行程上的吸收。

讲稿：最终得到反射与折射两个 lobe，权重来自反弹级数求和以及相应的吸收。

**第 56 页｜Thin roughness mismatch（薄层粗糙度不匹配）**
我们用镜像反射来伪造双重折射；由于反射与折射的 Jacobian 变换不同，粗糙度的作用方式也不同。可以求出在两种 Jacobian 下具有相同峰值 PDF 的粗糙度；也可以假设 $\mathrm{Var}(\omega_h)\simeq r^4$，并按变换的平方导数（大致是 Jacobian 的逆）缩放。两种做法得到同样的关系！

讲稿：折射 lobe 我们用镜像反射来伪造，但两种变换的 Jacobian 不同，粗糙度影响也不同。我们通过比较两个 Jacobian 如何变换光线 PDF 得到了差异的线索。

**第 57–58 页｜Roughness mapping（粗糙度映射）**
（第 57 页公式按峰值 PDF 相等推导；第 58 页给出最终曲线）
最终：
$$
r_{thin} = r\sqrt{\frac{3.7\,(\eta-1)(\eta-0.5)^2}{\eta^3}}
$$
- 推导中做了很多假设，但……
- 当 $\eta\to1$ 时变换后的粗糙度如预期消失
- 当 $\eta\to\infty$ 时收敛到有限值
- 双重折射带来的剩余缩放难以预测，由经验确定：$\eta=1$ 到最大 2.6
- 最终曲线在 0× 到 1.84× 之间

讲稿：这些略显晦涩的数学也许不够严谨，但它给出了一个很好的起始曲线，可以按需塑形，且行为符合预期，映射效果不错。

**第 59–60 页｜Thin Surface（结果对比）**
（图示：有厚度的玻璃着色器作为参考 / 单面薄层近似）

讲稿：这是按真实厚度建模并加上玻璃 BSDF 的渲染；这是单面薄层的结果。粗糙度分布匹配得非常好，吸收产生的颜色也足够接近。实际使用中通常不会在两者间切换，但我们希望尽可能接近。

---

## 三、次表面散射（第 61–95 页）

### 3.1 体积化 SSS 与颜色控制（第 61–82 页）

**第 61 页｜Subsurface Scattering（次表面散射）**
讲稿：以上覆盖了所有表面散射模型。现在讲次表面散射，交回给 Chris。

**第 62 页｜Subsurface Scattering（次表面散射的表述）**
用平均自由程（mean free path）定义介质密度：
$$
\sigma_t = \frac{1}{\text{mfp}},\qquad
\sigma_s = \frac{\alpha}{\text{mfp}}
$$
讲稿：我们把次表面散射描述为一层密度恒定的均匀介质，经过一个电介质边界进入——换句话说，就是玻璃内部的一个恒定体积。今天上午的 Production Volume Rendering 课程里，我解释过我们如何让表面着色器用一套优先级系统定义自己的体积内部；现在讲艺术家如何控制外观。我们用平均自由程（或散射半径）定义粒子整体密度，从而控制“透光/串色”的程度；颜色则由每个粒子的反照率 $\alpha$ 定义。

**第 63 页｜Color control（颜色控制）**
单次散射反照率 $\alpha$ 对整体颜色的预测很差。我们采用 van de Hulst, 1980 的近似：
$$
C = \frac{(1-s)(1-0.139s)}{1+1.17s},
\qquad
s = \sqrt{\frac{1-\alpha}{1-\alpha g}}
$$
（更多细节见 d'Eon, *A Hitchhiker's Guide to Multiple Scattering*, 2016）

讲稿：概念上 $\alpha$ 的角色类似漫反射颜色，但把它设成同样的数值会得到非常不同的结果：图中前排使用次表面散射，后排是与之前排相同颜色的漫反射。这在之前的讲座里也讨论过；这里只提一下，我们使用上面这个来自天体物理文献的公式。它预测给定 $\alpha$ 与 $g$（相函数偏心度）时会呈现什么颜色 $C$。它的假设是一个被各方向均匀照亮的半无限半空间——现实中永远不会完全如此，但在典型散射距离下效果很好。

**第 64 页｜Color control（反解公式）**
实际需要的是反函数（已知目标颜色 $C$，求 $\alpha$）：
$$
s = 4.09712 + 4.20863C - \sqrt{9.59217 + 41.6808C + 17.7126C^2},
\qquad
\alpha = \frac{1-s^2}{1-gs^2}
$$
讲稿：在我们的场景中当然要用反函数，因为我们想知道：为了得到给定颜色 $C$，应该用多大的 $\alpha$。

**第 65 页｜Color control（结果）**
应用修正后，SSS 颜色与漫反射的匹配更好：
（图示：应用修正前后的颜色对比）
讲稿：这是重新映射后的结果。显然这会让模型对艺术家友好得多。

**第 66–78 页｜Albedo（反照率/颜色映射曲线）**
（这一组连续页展示同一组映射曲线，$g$ 从 $-0.9$ 变化到 $0.999$）
要点：
- 映射计入 $g$ 的影响
- 曲线随 $g$ 变化：$g$ 从后向散射（backward scattering）转向前向散射（forward scattering）时，曲线越来越弯
- 这是因为：要让光反射回边界方向，需要更高的反照率
- 当 $g\to1$（纯前向散射）时映射变得不稳定：模型假设光必须回到入射点才能带出颜色，而这越来越不可能
- 实际中不需要走到那么极端，因此对 $g$ 的范围做 clamp

**第 79–81 页｜Eccentricity（偏心度）**
第 79 页（$g=0$ 的反照率重映射结果）：图中从左到右 $g$ 从 $-1$ 变到 $1$，后面放一个漫反射球作对照。只用反照率重映射而忽略 $g$，会导致强度变化：右侧（前向散射）明显变暗，因为大部分光被推离观察者；左侧稍微妙但更亮，因为后向散射很快把光推回表面外。
第 80 页（用 $g$ 参与映射）：在整个范围内颜色更一致，虽然强前向散射的情况仍较难精确匹配。
第 81 页：然而艺术家并不总喜欢这种自动重映射，所以我们在着色器里把它做成可选项。传给渲染器的只是原始体积参数，所有重映射逻辑都留在着色器中，因此很容易为不同场景提供不同参数化。值得一提的是，这种重映射之所以有效，正是相似性理论（similarity theory）的体现：很多情况下，总存在一组各向同性散射参数，可以模拟前向散射材料的整体效果。

**第 82 页｜Subsurface Scattering（衔接）**
讲稿：高效的体积积分技术已在今天上午的“Production Volume Rendering”课程中详细讨论。要让暴力 SSS 实用，折射边界产生的焦散（caustics）必须被某种方式解决。我们希望 SSS 与其他情况依赖同一个解，以保持渲染器的一致性与可预测性。接下来交给 Alex，讨论我们如何近似边界对次表面散射的影响——这实际上与我们的路径追踪器如何近似一般焦散密切相关。之后 Alex 还会讲着色模型剩下的特性。

### 3.2 焦散路径规避（第 83–95 页）

**第 83 页｜Caustic Path Avoidance（焦散路径规避，章节页）**

**第 84 页｜The caustic issue in path tracing（路径追踪中的焦散问题）**
反向路径追踪：噪声！
（图示：$v_0\to v_1\to v_2\to v_3\to v_4$ 的路径）
讲稿：这是典型的焦散情形——一个球把点光源的光会聚起来。普通反向路径追踪很难通过 BSDF 采样找到光源，而 NEE（下一事件估计）又因为光被玻璃挡住而不可用，于是产生大量噪声。

**第 85 页｜The caustic issue in path tracing（正向路径追踪）**
从光源出发的正向追踪：效果很好！但我们 99% 的镜头不使用 BDPT。
（图示：正向路径）
讲稿：正向路径追踪能解决这个问题。但出于性能原因，我们大多数工作不用这些复杂积分器。而且大多数时候我们并不关心复杂的光源形状与镜头效果；多数时候我们只是想让光穿过玻璃窗。

**第 86 页｜The caustic issue in path tracing（透明阴影伪造焦散）**
通过透明阴影（transparent shadows）伪造焦散。
（图示：直接让光“穿过”玻璃，不做折射）
讲稿：我们的解决方案是透明阴影：假装玻璃是透明的、光不偏折。除非玻璃很粗糙，那时我们可以承受真实计算——但这会带来几个问题要处理。

**第 87 页｜Making path tracing caustic noise resistant（让路径追踪对焦散噪声鲁棒）**
1. 在每次反弹时 clamp 粗糙度
   - 粗糙度沿路径始终增大
   - 这会让焦散变模糊，也会“溶解”它们
   - 从而解决噪声
2. 应用透明阴影
   - 填补透明几何体缺失的能量
3. 解决双重光照（double lighting）
   - 路径追踪与透明阴影会叠加
   - 需要用权重补偿

讲稿：首先必须确保间接光照不会引入带噪声的焦散：做法是 clamp 粗糙度——一旦从漫反射表面反弹，之后整条路径上的玻璃都会显得粗糙。然后用透明阴影填补光滑玻璃缺失的能量。最后要处理双重光照：间接光照与透明阴影在猜同一件事，会叠加。

**第 88 页｜BDPT-based weighting（基于 BDPT 的权重）**
在 BDPT 语境中，反向路径追踪只是又一种采样方法；对焦散而言，它的权重会被正向追踪压倒：
$$
P_{T\text{weight}} = \frac{1}{\,1 + \dfrac{P(v_{n-1}\leftarrow v_{n-2})\cdots P(v_2\leftarrow v_1)P(v_1\leftarrow v_0)}{P(v_{n-1}\to v_{n-2})\cdots P(v_0)} + \cdots\,}
$$
（分母中还有很多其他项，但通常会有一项变得很大，把 $P_{T\text{weight}}$ 拉低。假设 $P(v_i\to v_{i+1})\simeq P(v_{i-1}\leftarrow v_i)$，胜出项的大小与“焦散连接处”的 $P(v_i\leftarrow v_{i+1})/P(v_i\to v_{i+1})$ 有关。）
我们无法计算精确的 BDPT 权重（缺少信息），但可以用基于后续反弹及其 PDF 的启发式，而这些 PDF 与表面粗糙度直接相关。

讲稿：为避免双重光照，我们给两个光源——透明阴影与间接采样——加权，使权重和为 1。灵感来自 BDPT 权重：概率最高的方法获胜。由于缺少大量信息必须简化，但归根结底取决于相邻散射事件之间的粗糙度差。

**第 89 页｜A roughness-based heuristic（基于粗糙度的启发式）**
设相邻路径顶点为 $A$ 与 $B$。$B$ 可能由间接光线采样找到（$B_p$），也可能是阴影射线中的透明命中（$B_t$）。根据粗糙度选择权重 $w(B_p)$、$w(B_t)$：
- 若 $\text{rough}(A)\gg\text{rough}(B)$，则 $w(B_t)\gg w(B_p)$（偏向透明阴影）
- 若 $\text{rough}(A)\le\text{rough}(B)$，则 $w(B_t)\ll w(B_p)$（偏向间接光照）
- $w(B_t)=\max\{\text{rough}(A)-\text{rough}(B),0\}$，$w(B_p)=1-w(B_t)$
- 再用幂启发式（power heuristic）重算：
$$
w'(B_t) = \frac{w(B_t)^2}{w(B_t)^2+w(B_p)^2}
$$

讲稿：长话短说：如果表面粗糙、遮挡物光滑，透明阴影是最好的方法，权重就高；反之如果表面光滑，后续事件用普通路径追踪更好，透明阴影权重就降低。这个简单公式在生产中效果不错。

**第 90 页｜Mixing in the transparent shadows（混合透明阴影）**
- 计算透过折射的光照时，查看前一个顶点的粗糙度，并用 $w(B_p)$ 缩放
- 在阴影中追踪透明命中时，用 $w(B_t)$ 缩放透明度
- 方法并不完美；玻璃物体内部反弹很多次时误差更明显，因此对全内反射（TIR）也用 $w(B_p)$ 缩放
- 这不算真正的损失，因为 $w(B_p)$ 只在粗糙反弹之后才低

讲稿：应用起来很简单：路径追踪或阴影追踪时，看前一个事件、比较粗糙度，算出光照权重。它不完美，对内部反弹要小心，但如此简单却能给出相当不错的结果。

**第 91–93 页｜Caustic Avoidance（结果对比）**
- 参考（BDPT）：作为地面真值
- 透明阴影：由于双重光照，能量明显“爆掉”
- 透明阴影 + 粗糙度加权：非常接近 BDPT 结果，但便宜得多

讲稿：第 91 页是 BDPT 参考，一个粗糙度递增的玻璃物体；第 92 页是“粗糙度 clamp 的间接光照 + 透明阴影”的路径追踪，注意双重光照导致能量偏高；第 93 页是加上特殊权重后的结果，与 BDPT 很接近但成本低得多。

**第 94–95 页｜Brute-force subsurface scattering（暴力次表面散射）**
第 94 页：对粗糙界面，我们承受得起随机游走寻找出口、再连接到光源——这正是我们的透明/间接加权在这些情况下产生的结果。但对光滑界面，结果会太嘈杂，甚至比表面焦散更糟。
讲稿：界面粗糙时，在出口点与光源连接毫无困难，因此加权会偏向这种做法。

第 95 页：若界面光滑，出口点处的光照会被降权，并由内部的透明阴影光照替代；出口之后仍能得到环境间接光照。
讲稿：光滑情况下，我们退回到透明阴影、降低出口点光照权重，但路径仍会继续获取间接光照。

---

## 四、涂层（第 96–109 页）

**第 96 页｜Coatings（涂层）**
讲稿：接下来讲我们如何在通用 BSDF 之上加涂层/分层。

**第 97 页｜Coatings（涂层类型）**
为做出更复杂的分层外观，我们支持多种涂层：
- Clearcoat（清漆层）
- Sheen（光泽/绒面层）
- Thin Film（薄膜）

对着色器编写者，涂层的创建就是 OSL 代码里套在任何 closure 组合之上：
$$
C_i = \text{coat}\big(\text{closure}_1(\cdots) + \text{closure}_2(\cdots)\cdots\big)
$$
甚至可以在一层涂层上再叠涂层。

讲稿：我们只有少数几种好用的涂层，可以叠在任何 BSDF 上。事实上你可以无限地一层层叠，右边的 OSL 代码展示了它的样子。

**第 98 页｜Coats and energy conservation（涂层与能量守恒）**
假设已知某个涂层对应的能量响应 $E(\mu)$，要把它叠加到另一个任意 BSDF 上，可以沿用之前的技术：
$$
f'_s = (1-E(\mu_o))(1-E(\mu_i))\,f_s(\mu_o,\mu_i,\phi)
$$
其中 $f_s$ 是底层 BSDF。但此时 $E_{avg}$ 未知，无法通过重新归一化来避免 $(1-E(\mu_i))$ 造成的能量损失；为减少损失，改为按下面的方式缩放：
$$
f'_s = \min\{(1-E(\mu_o)),(1-E(\mu_i))\}\,f_s(\mu_o,\mu_i,\phi)
$$
它仍然互易，且变暗程度更小。

讲稿：像 Chris 在电介质/漫反射能量补偿中解释的那样，我们尝试以保持正确反照率的方式组合涂层。但底层 BSDF 可以是任何东西——不一定是漫反射——所以我们没法重新归一化它，只能以“避免能量增加、同时尽量少损失能量”的方式缩放。

### 4.1 Clearcoat（清漆层，第 99–103 页）

**第 99 页｜Clearcoat（未加涂层）**
（图示：未加涂层的材质）
讲稿：例如，取这个 BSDF……

**第 100 页｜Clearcoat（加清漆层）**
Clearcoat 是一个电介质层，使用与前面相同的三维表计算 $E(\mu)$。它可以在不引入能量增益的情况下模拟湿润表面或清漆层。
讲稿：……加上清漆层（类似 varnish），没有能量增益。

**第 101 页｜Clearcoat（厚度与染色）**
清漆层带厚度与染色：可以定义清漆层的吸收，因此当艺术家增加“假想厚度”时颜色会显现出来。掠射角更饱和，因为光线在涂层内走的路程更长。
讲稿：清漆层有假想厚度，可以用吸收产生漂亮的颜色效果。

**第 102–103 页｜Clearcoat（白炉测试）**
- 无涂层：白炉测试结果理想
- 加涂层：有少量损失，但不至于让艺术家抱怨

讲稿：最后是白炉测试。无涂层时很理想；加涂层后有一点损失，但不会引起投诉。

### 4.2 Sheen（绒面层，第 104–109 页）

**第 104 页｜Sheen（模型）**
Sheen 随粗糙度增加的表现。我们的 sheen 模型与 clearcoat 一样是微表面反射，只是微表面密度为：
$$
D(m) = \frac{(2+1/r)\sin^{1/r}\theta}{2\pi}
$$
（我们称之为 “charlie” sheen，受法线取向微圆柱启发）
讲稿：我们也有自己的 sheen 模型，叫“charlie” sheen。它是一个微表面模型，分布如上面公式，灵感来自法线取向的微圆柱。可以调粗糙度改变外观。

**第 105 页｜Sheen（能量守恒）**
Sheen 能量守恒：由于不考虑 Fresnel，我们把 sheen lobe 的反照率存进 $16\times16$ 的二维表，按粗糙度与入射角索引。用 $\min\{(1-E(\mu_o)),(1-E(\mu_i))\}$ 缩放，避免能量增益，只会有轻微能量损失。
讲稿：它和其他涂层一样组合起来，所以不会增加能量——白炉测试可见。

**第 106 页｜Sheen（遮蔽/阴影函数）**
这个函数是在给定微表面分布下数值计算出来的。我们不用查表，而是找到一个很好的拟合：
$$
\Lambda(\theta)=
\begin{cases}
e^{L(\cos\theta)}, & \cos\theta<0.5\\[2pt]
e^{\,2L(0.5)-L(1-\cos\theta)}, & \text{otherwise}
\end{cases}
\qquad
L(x)=\frac{a}{1+bx^c}+dx+e
$$
其中 $a,b,c,d,e$ 分别在粗糙度 $r=0$ 与 $r=1$ 时拟合，然后用 $(1-r)^2$ 插值：

| $r$ | $a$ | $b$ | $c$ | $d$ | $e$ |
|---|---|---|---|---|---|
| 0.0 | 25.3245 | 3.32435 | 0.16801 | −1.27393 | −4.85967 |
| 1.0 | 21.5473 | 3.82987 | 0.19823 | −1.97760 | −4.32054 |

讲稿：它的遮蔽/阴影项无法解析推导，于是我们数值计算后再做拟合。所以最终整个模型是物理上合理的；感兴趣的话补充材料里有更多信息。

**第 107 页｜Sheen Terminator softening（明暗界线柔化）**
遮蔽/阴影项由微表面分布导出。光照的明暗界线（terminator）很生硬。
讲稿：作为工程师我们对结果很满意，但艺术家想要更柔和的明暗界线。

**第 108 页｜Sheen Terminator softening（柔化尝试）**
修改遮蔽/阴影项来平滑明暗界线：
$$
\Lambda'(\theta)=\Lambda(\theta)^{\,1+2(1-\cos\theta)^8}
$$
它保持了互易性，但太暗。
讲稿：于是我们“创造性地”修改阴影函数让它更柔和，但你能看到边缘高光被压掉了。

**第 109 页｜Sheen Terminator softening（最终方案）**
只在光照方向上应用柔化来平滑明暗界线。结果是非互易的，但视觉上更讨喜。
讲稿：最终我们只对 shadowing 部分应用柔化。这让模型非互易，但顾客永远是对的！

---

## 五、整合起来（第 110–118 页）

**第 110 页｜Putting it all together（整合）**
讲稿：谢谢 Alex。最后我想总结一下，我们如何把这一切变成给艺术家用的着色器。

**第 111 页｜Putting it all together（参数混合）**
我们围绕“参数混合（parameter blending）”重构着色器：
- 着色器内部跟踪三个“lobe”：Metal（金属）、Plastic（塑料）、Glass（玻璃）
- 在每个 lobe 内做参数混合
- 避免“玻璃上的灰尘”这类情况互相污染
- 实现细节：艺术家可以自由混合任何东西

把之前的 PatternCreate 工具泛化成 MaterialCombine：材质可以在图形界面中被贴图、组合、微调或加涂层。

讲稿：部署到生产的系统基于参数混合，同样受 Disney 模型启发。着色器跟踪三个基本 lobe——金属、塑料、玻璃——并在每个 lobe 内做参数混合。这属于实现细节，但能避免参数混淆，比如玻璃上叠灰尘时，我们不希望灰尘的 IOR 影响玻璃的折射。对艺术家来说，任何材质都可以和任何类型混合。我们原先用来给特定参数做贴图的 Pattern Create 工具，演变成了可以混合整个材质的 Material Combine。

**第 112 页｜Material Combine（材质组合界面）**
（图示：材质节点图）
讲稿：这是一个小材质图的截屏，它在两个已有材质之间混合；这些材质本身当然也可以是图。这个简单例子只用一个 fractal 节点，在两种材质间混合，同时驱动位移。

**第 113 页｜Material Combine（结果）**
- 很容易从已有材质创建新材质
- 借助 Katana 的延迟场景处理，允许对材质图做“后期编辑”

讲稿：这是该图的结果。工具嵌在 Katana——我们的灯光与 lookdev 工具——里，这意味着可以在管线很晚的阶段编辑材质图。例如艺术家可以很容易地把 FX 驱动的漆点加到任何材质上，而不需要知道基础材质是怎么构建的。

**第 114 页｜Double Specular（双高光，问题）**
（图示：Rough = 0.1）
GGX 并不能匹配所有测量数据。
讲稿：我想提我们着色器的另一个小但重要的细节。众所周知，GGX 分布不能很好地拟合所有实测数据。一些研究者提出扩展分布本身来控制尾部，例如 GTR 或 STD 分布；但不幸的是，这些会让遮蔽/阴影函数复杂得多，精确重要性采样也更困难。

**第 115–118 页｜Double Specular（双高光方案）**
（图示：Rough = 0.1 (50%), 0.5 (50%)）
- GGX 不能匹配所有实测数据
- 我们暴露两个粗糙度值，帮助实现长尾分布那种“雾状高光（hazy gloss）”外观，成本很低
- 实现简单、易重要性采样，且与能量补偿无缝配合（只是能量保持 BRDF 的线性组合）
- 粗糙度 0.3 与“0.1/0.5 各 50% 混合”看起来非常不同
- 事实上 Vangorp 等人 2017 年的感知研究（The perception of hazy gloss）表明这种做法有道理

讲稿：我们选择简单得多的方案：暴露两个粗糙度值和一个混合量。第 116–117 页可以看到，粗糙度 0.3 与“0.1 和 0.5 各占一半”的混合非常不同；第 118 页提到，今年 Peter Vangorp 等人的感知研究支持这种做法的价值。

---

## 六、未来方向与结语（第 119–139 页）

**第 119 页｜Future Work（未来工作）**
讲稿：下面简要谈谈我们还想继续做的工作。

**第 120–127 页｜Future Work - Diffuse（漫反射与 SSS 的关系）**
第 120 页：Lambertian 漫反射真的能作为 SSS 的合理替代吗？
第 121–124 页：把网格当作体积渲染，平均自由程依次缩小（$1/4$、$1/16$、$1/64$、$1/256$）。当平均自由程足够小时，结果看起来可以表示成一个 BRDF。
第 125 页：Chandrasekhar BRDF——与体积散射精确匹配：
$$
f(\mu_i,\mu_o) = \frac{\alpha H(\mu_o)H(\mu_i)}{4\pi(\mu_i+\mu_o)}
$$
其中 $H$ 函数的近似见 d'Eon, *A Hitchhiker's Guide to Multiple Scattering*, 2016。注意 $\alpha$ 是单次散射反照率，因此必须使用前面为暴力次表面散射介绍的反照率重映射技术。
第 126–127 页：但 Lambertian 漫反射与这个结果差得很远！已有前人探索过；Disney BSDF 特别尝试让次表面散射与漫反射无缝衔接，但我们认为这个领域还有更多工作要做。结果还应依赖微表面粗糙度与 IOR；我们的漫反射项考虑了粗糙度和 IOR，但没有匹配 SSS 的极限行为。近期相关工作：
- Meneveaux et al., “Rendering Rough Opaque Materials with Interfaced Lambertian Microfacets”, 2017
- Hammon Jr., *PBR Diffuse Lighting for GGX+Smith Microsurfaces*, 2017
- Holzschuch et al., “A Two-Scale Microfacet Reflectance Model Combining Reflection and Diffraction”, 2017

但这些工作都没有试图精确匹配体积散射的结果。

**第 128 页｜Future Work - Energy Preservation（能量保持是否值得）**
把重点放在能量保持上是否值得？
- 对玻璃和金属明显有益；与焦散规避方案、粗糙度 clamp 配合良好
- 需要更好理解我们的构造与地面真值、实测数据的差异
- 对实时应用而言，解析公式会比查表更可取

讲稿：最后，花这么多精力在能量保持上值得吗？我们认为对金属和玻璃是明显的收益，并且与焦散规避方案配合得很好——因为把材料调得更粗糙不会导致更少的能量透射。但我们希望做更多与实测数据的对比。当然，对实时应用来说，有公式会比查表更好：一些二维表已经很接近了，但三维情况更具挑战性。

**第 129–130 页｜Production Use（生产使用）**
第 129 页（与旧着色器混用）：这些幻灯片刻意没有放生产案例，以便完整公开。这些是最先使用部分技术的项目；对它们，我们只是把新 lobe 加到旧着色器上，还引入了一个被大量使用的新玻璃着色器……
第 130 页（全部使用新着色器）：这些是最先使用新参数混合着色器与体积次表面散射的项目。今后所有生产项目也都在使用这些新着色器。

**第 131 页｜Acknowledgements（致谢）**
- 着色团队：Lee Kerley、Ole Gulbrandsen
- Lookdev 艺术家：Brian Kloc、Brian Steiner、Craig Feifarek、David Conlon、Kurt Judson、Maung Maung Hla Win 等

讲稿：最后感谢着色团队的辛勤工作，特别是 Lee Kerley 与 Ole Gulbrandsen，他们在把这些东西整合成艺术家友好的工具方面发挥了关键作用；也感谢参与早期讨论与测试的所有 lookdev 艺术家。

**第 132 页｜Thank You! Questions?（谢谢，提问）**
更多关于渲染器的内容参见：
- 讲座：“Importance Sampling of Many Lights With Adaptive Tree Splitting”——周一 3:45PM，402AB
- 课程：“Path Tracing in Production - Part 2: Making Movies”——周三 2:00PM，408AB

讲稿：演讲到此结束，感谢关注，Alex 和我很乐意回答问题。

**第 133–136 页｜References（参考文献，保留英文原貌）**
1. Raphael Aronson. “Boundary conditions for diffusion of light”. JOSA A (1995).
2. Eugene d'Eon. *A Hitchhiker's Guide to Multiple Scattering*. eugenedeon.com/hitchhikers, 2016.
3. Ole Gulbrandsen. “Artist Friendly Metallic Fresnel”. JCGT (2014).
4. Earl Hammon Jr. *PBR Diffuse Lighting for GGX+Smith Microsurfaces*. GDC 2017.
5. Eric Heitz. *A Simpler and Exact Sampling Routine for the GGX Distribution of Visible Normals*. Research Report, Unity Technologies, Apr. 2017.
6. Eric Heitz et al. “Multiple-scattering Microfacet BSDFs with the Smith Model”. ACM TOG (2016).
7. Nicolas Holzschuch and Romain Pacanowski. “A Two-Scale Microfacet Reflectance Model Combining Reflection and Diffraction”. ACM TOG (2017).
8. Wenzel Jakob et al. “A Comprehensive Framework for Rendering Layered Materials”. ACM TOG (2014).
9. Csaba Kelemen and Laszlo Szirmay-Kalos. “A Microfacet Based Coupled Specular-Matte BRDF Model with Importance Sampling”. Eurographics Short Presentations (2001).
10. Daniel Meneveaux et al. “Rendering Rough Opaque Materials with Interfaced Lambertian Microfacets”. IEEE TVCG (2017).
11. Hendrik van de Hulst. *Multiple Light Scattering*. Academic Press, 1980.
12. Peter Vangorp, Pascal Barla, and Roland W. Fleming. “The perception of hazy gloss”. Journal of Vision (2017).

---

## 附录（第 137–139 页）

第 137 页说明：以下幻灯片是在演讲之后，根据 Stephen Hill 等人的反馈补充的。

**第 138 页｜Microfacet Energy Compensation - Fresnel（勘误：多次散射 Fresnel 修正）**
与 Eric Heitz 的工作对比表明，我们提出的 $f_{ms}$ 补偿高光偏亮。Stephen Hill 发现下面的修正更接近：
$$
\frac{1}{1-E_{avg}}\,F_{avg}E_{avg}
\sum_{k=1}^{\infty}F_{avg}^{\,k}(1-E_{avg})^{k}
=
\frac{F_{avg}^2E_{avg}}{1-F_{avg}(1-E_{avg})}
$$
重新审视多次散射 Fresnel 修正的逻辑后，我们意识到求和应从 $k=1$ 开始；此外应除以 $1-E_{avg}$ 以保持归一化。与幻灯中的结果相比，这相当于分子中 $F_{avg}$ 多了一个平方。它会降低 $f+f_{ms}$ 的整体反照率，意味着导体在高粗糙度下的表观颜色会比低粗糙度稍暗。另一方面，原公式倾向于保持整体颜色不变，代价是让粗糙材质稍亮、且不如参考饱和；用于电介质高光时，原公式可能带来“蒙尘（dusty）”的外观，而上述修正的响应自然得多。

**第 139 页｜Microfacet Energy Compensation - Numerical Fit（数值拟合）**
下面的数值拟合可作为幻灯中 $32^2$ 表的替代实现：
$$
s(\mu,r) = S_a\sqrt{\mu} + S_b r + S_c r^2 + S_d r^3 + S_e r^4
$$
$$
t(\mu,r) = T_a\mu + T_b r + T_c r^2 + T_d r^3 + T_e r^4
$$
$$
1-E(\mu,r) = \frac{s^6\mu^{3/4}}{t^6+\mu^2},
\qquad
1-E_{avg}(r) = \frac{A_a r^3}{1+A_b r+A_c r^2}
$$
系数（Mathematica 拟合）：

| | a | b | c | d | e |
|---|---|---|---|---|---|
| $S$ | −0.170718 | 4.07985 | −11.5295 | 18.4961 | −9.23618 |
| $T$ | 0.0632331 | 3.1434 | −7.47567 | 13.0482 | −7.0401 |
| $A$ | 0.592665 | −1.47034 | 1.47196 | — | — |

这是我们在 Mathematica 中找到的拟合；相信还能找到更好的，但尚未找到。你可能观察到掠射角附近轻微的能量增益与损失。为了高效实现，对多次散射项做重要性采样很重要，尤其在低到中等粗糙度、响应集中在掠射角的情况下。因此我们仍然更倾向于查表表示，而不是这个拟合。

---

*译文基于本地 PDF：`papers/01-real-time-rendering/07-materials-brdf/2017 - Revisiting Physically Based Shading at Imageworks (SIGGRAPH).pdf`。原文中演讲者注明的勘误已用「勘误」标出；公式保留了原页面的记号（$\mu$ 即 $\cos\theta$）。*

---

## 附：术语速查

| 英文 | 中文 | 说明 |
|---|---|---|
| lobe | 波瓣 | BRDF/BSDF 的一个分量（高光、漫反射、sheen 等） |
| directional albedo | 方向反照率 | 给定观察方向上反射能量与入射能量之比，即 $E(\mu_o)$ |
| furnace test | 白炉测试 | 均匀环境光下物体应与背景同亮度，用于检验能量守恒/保持 |
| energy conservation vs. preservation | 能量守恒 / 能量保持 | 前者不产生多余能量；后者要求纯散射材质反照率接近 1 |
| masking / shadowing | 遮蔽 / 阴影 | 相邻微表面挡住反射光 / 挡住入射光 |
| height-correlated | 高度相关 | GGX 中 G2 用同一高度同时考虑遮蔽与阴影的相关版本 |
| multiple scattering | 多次散射 | 微表面之间的多次反弹，单次散射模型会漏掉这部分能量 |
| $F_{avg}$ | 平均 Fresnel | 余弦加权平均的 Fresnel 反射率，用于多次散射的颜色 |
| $E_{avg}$ | 平均方向反照率 | $2\int_0^1 E(\mu)\mu\,d\mu$，即余弦加权平均的 $E$ |
| NEE | 下一事件估计 | next event estimation，直接对光源采样的路径追踪技术 |
| BDPT | 双向路径追踪 | 同时从相机与光源追踪路径并连接 |
| TIR | 全内反射 | total internal reflection |
| mfp | 平均自由程 | mean free path，体积介质中两次散射之间的平均距离 |
| albedo remapping | 反照率重映射 | 把艺术家想要的颜色 $C$ 映射为体积的单次散射反照率 $\alpha$ |
| hazy gloss | 雾状高光 | 长尾高光分布带来的“朦胧”外观，用两个粗糙度混合近似 |
| parameter blending | 参数混合 | 在固定数目的 lobe 之间混合参数，而不是任意串联 lobe |
