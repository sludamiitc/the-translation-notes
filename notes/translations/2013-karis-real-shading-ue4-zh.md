# 《Real Shading in Unreal Engine 4》中文翻译

**Real Shading in Unreal Engine 4（虚幻引擎 4 中的真实感着色）**
Brian Karis（Epic Games）· SIGGRAPH 2013 课程讲义 · 共 38 页

> 说明：本文按原 PPT 页序翻译幻灯片标题、要点与图示说明。幻灯片中的公式以 LaTeX 重排；原讲义许多推导细节放在配套 course notes 中，未出现在这 38 页幻灯片里，文末「译者补充」给出这些标准公式（D_GGX、Schlick 近似、split-sum 等），便于对照阅读。

---

## 第 1 页｜标题页
**Real Shading in Unreal Engine 4（虚幻引擎 4 中的真实感着色）**
Brian Karis（brian.karis@epicgames.com）

## 第 2 页｜Goals（目标）
- 更真实的画面
- 材质分层（Material layering）
  - 更好的工作流
  - 在着色器中混合
- 及时从 Disney 的工作中获得灵感
  - 去年在这门课程上做过报告

## 第 3 页｜Overview（概览）
- 着色模型（Shading model）
- 材质模型（Material model）
- 光照模型（Lighting model）

## 第 4 页｜Shading Model（着色模型，章节页）

## 第 5 页｜Diffuse BRDF: Lambert（漫反射 BRDF：Lambert）
- 使用 Lambert
  - 观察到更复杂的模型效果差异很小
- 图示对比：Lambert、Burley、Burley 三种漫反射模型的材质球
  - 结论：在 UE4 的使用场景里，Lambert 与 Burley 的差异不足以抵消复杂度成本

## 第 6 页｜Specular BRDF（高光 BRDF）
- 采用广义微表面模型（generalized microfacet model）
  - 对每一项都对比了许多候选方案
  - 使用同一组输入参数

$$
f(l,v)=\frac{D(h)\,F(l,h)\,G(l,v,h)}{4\,(n\cdot l)(n\cdot v)}
$$

## 第 7 页｜Specular distribution（高光分布）
- 选择 Trowbridge–Reitz（GGX）分布
  - 开销相当低
  - 更长的尾部（longer tail）看起来自然得多
- 图示：GGX 与 Blinn-Phong 的高光形状对比
  - 公式同上：$f(l,v)=\dfrac{D(h)F(l,h)G(l,v,h)}{4(n\cdot l)(n\cdot v)}$

## 第 8 页｜Geometric shadowing（几何遮蔽）
- 使用 Schlick 近似
  - 与 Smith 模型匹配
  - 更便宜，差异很小
  - 使用 Disney 的 roughness 重映射（roughness remapping）*
- 图示：在不同粗糙度（$\alpha=0.1/0.5/0.9$）下，$n\cdot v$ 与 $G_{\text{Schlick}}(v)$、$G_{\text{Smith}}(v)$ 的对比，两种曲线几乎重合
- 公式框架仍为：
$$
f(l,v)=\frac{D(h)F(l,h)G(l,v,h)}{4(n\cdot l)(n\cdot v)}
$$

## 第 9 页｜Fresnel（菲涅尔）
- 使用 Schlick 近似
  - 对 Fresnel 的幂次做近似
  - 对实际用途来说结果相同（Identical for all practical purposes）
- 图示：Fresnel 随角度的变化曲线
- 公式框架同上（高亮 $F(l,h)$ 项）

## 第 10 页｜Image-based lighting: Problem（基于图像的光照：问题）
- 每个环境贴图只取单个样本（single sample）
  - 难以匹配重要性采样参考结果
- 目标积分与蒙特卡洛估计：

$$
\int_H L_i(l)\,f(l,v)\cos\theta_l\,dl
\approx
\frac{1}{N}\sum_{k=1}^{N}
\frac{L_i(l_k)\,f(l_k,v)\cos\theta_{l_k}}{p(l_k,v)}
$$

## 第 11 页｜Image-based lighting: Solution（基于图像的光照：解法）
- 与 Dimitar 的做法相同：把求和拆开（split the sum）
- 两部分都预先计算：

$$
\frac{1}{N}\sum_{k=1}^{N}
\frac{L_i(l_k)f(l_k,v)\cos\theta_{l_k}}{p(l_k,v)}
\approx
\left(\frac{1}{N}\sum_{k=1}^{N}L_i(l_k)\right)
\left(\frac{1}{N}\sum_{k=1}^{N}
\frac{f(l_k,v)\cos\theta_{l_k}}{p(l_k,v)}\right)
$$

## 第 12 页｜Pre-filtered environment map（预滤波环境贴图）
- 第一个求和存进 cubemap 的 mip 层级
  - 针对特定粗糙度做预滤波
  - 固定分布，假设 $n=v$
  - 会丢失被拉伸的高光（stretched highlights）

$$
\frac{1}{N}\sum_{k=1}^{N}L_i(l_k)
\approx \text{Cubemap.Sample}(r,\text{mip})
$$

## 第 13 页｜Environment BRDF（环境 BRDF）
- 第二个求和存进二维查找纹理（2D LUT）
  - 横轴：$\cos\theta_v$；纵轴：roughness
  - 查表结果按 $F_0$ 线性组合：

$$
\frac{1}{N}\sum_{k=1}^{N}
\frac{f(l_k,v)\cos\theta_{l_k}}{p(l_k,v)}
= \text{LUT}.r * F_0 + \text{LUT}.g
$$

## 第 14 页｜Importance-sampled reference（重要性采样参考）
- 图示：用重要性采样得到的参考结果（作为对照基准）

## 第 15 页｜Split sum approximation（split-sum 近似）
- 图示：split-sum 近似与参考结果的对比

## 第 16 页｜Complete approximation (n=v)（完整近似，$n=v$）
- 图示：完整近似结果（假设 $n=v$）

## 第 17 页｜Complete approximation vs reference（完整近似与参考对比）
- 图示：重要性采样参考 / split-sum 近似 / 完整近似 $n=v$ 三方对比

## 第 18 页｜Material Model（材质模型，章节页）

## 第 19 页｜Material model（材质模型参数）
- BaseColor：单一颜色
- Metallic：降低出错概率
- Roughness：含义非常明确
- Cavity：用于小尺度阴影（small scale shadowing）
- 图示：metallic 0→1、非金属 roughness 0→1、金属 roughness 0→1 的材质球排列

## 第 20 页｜Material model lessons（材质模型的经验教训）
- Specular 参数令人困惑
  - 并不是真正必需
  - 用 Cavity 替代
- 图示对比旧参数与新参数：
  - 旧：DiffuseColor、SpecularColor、SpecularPower
  - 新：BaseColor、Metallic、Specular、Roughness
  - 以及 BaseColor、Metallic、Roughness、Cavity
- 示例项目：Samaritan、Infiltrator 的旧/新对比

## 第 21 页｜Material layering（材质分层）
- （原页注：待补图片，another image）
- 说明：分层材质的基本思路——在着色器中按层混合，而不是为每种组合写独立着色器

## 第 22 页｜Material layering tools（材质分层工具）
- 在基于节点图的材质编辑器中加入“层”
  - 层复用了已有的 material function 功能
  - 新增 material attributes 结构体
- 层的工作流与之前的纹理工作流类似

## 第 23 页｜Material layering（材质分层，图示）
- 图示：分层材质的效果

## 第 24 页｜Material layering（材质分层，图示）
- 图示：分层材质的更多示例

## 第 25 页｜Lighting Model（光照模型，章节页）

## 第 26 页｜Inverse square falloff（平方反比衰减）
- 图示：旧衰减（Old falloff）与平方反比（Inverse square）的对比
- 结论：采用物理正确的平方反比衰减，光照随距离的变化更自然

## 第 27 页｜Area Lights（面光源，章节页）

## 第 28 页｜Area light requirements（面光源的要求）
- 材质外观一致（consistent material appearance）
  - 用漫反射 BRDF 与高光 BRDF 评估出的能量应一致
- 当立体角趋于零时，应退化为点光源模型
  - 不希望丢失着色模型的任何一面
- 要足够快，能在所有地方使用
  - 否则艺术家会用粗糙度去“补偿”，导致材质错误

## 第 29 页｜Specular D modification（高光 D 项修正）
- 按光源的立体角展宽高光分布
  - 去年我们展示过这个做法
- 问题
  - 光滑表面不再显得光滑（glossy surfaces don't look glossy anymore）

## 第 30 页｜Specular D modification（高光 D 项修正，对比图）
- 图示：Reference（参考）与 Specular D modification（修正后）的对比

## 第 31 页｜Representative point（代表点）
- 在光源形状上选一个代表点
- 可以直接套用现有的着色模型
- 选择“贡献最大的点”是一个好选择
- 用“到反射射线夹角最小”来近似该点

## 第 32 页｜Sphere lights（球形光源）
- 辐照度与点光源相同
  - 前提是球体在地平线之上
- 用“射线与球体的最近点”近似最小夹角
- 图示：球光源的几何

## 第 33 页｜Sphere light energy conservation（球形光源的能量守恒）
- 高光分布已被光源立体角展宽
  - 我们已经用“Specular D modification”有了近似
  - 只使用归一化项
  - 除掉原来的归一化，再乘入新的归一化
- 图示：窄分布与展宽后分布的对比（绿色阴影区域表示能量归一化）

## 第 34 页｜Reference vs Representative point（参考与代表点对比）
- 图示：参考结果与代表点近似结果的对比

## 第 35 页｜Representative point applied to Tube Lights（代表点用于管状光源）
- 图示：把代表点方法推广到管状光源

## 第 36 页｜In the course notes（课程讲义中）
- 还有大量额外内容（Tons of extra stuff）
  - 重要性采样代码
  - 面光源公式
  - 大量数学推导

## 第 37 页｜Thanks（致谢）
- 感谢 Epic
  - 渲染团队
  - 所有让我“看起来不错”的艺术家
- 特别感谢 Sébastien Lagarde
- 感谢 Stephen Hill 与 Stephen McAuley 的宝贵意见

## 第 38 页
（空白页）

---

## 译者补充：幻灯片引用但未展开的标准公式

以下内容不在上述 38 页幻灯片中，而来自同年的 course notes / 后续实现，便于把 UE4 的取舍与 glTF 的 PBR 对照起来。

**GGX（Trowbridge–Reitz）法线分布**

$$
D_{\text{GGX}}(h)=\frac{\alpha^2}{\pi\left((n\cdot h)^2(\alpha^2-1)+1\right)^2}
$$

其中 $\alpha=\text{roughness}^2$ 是 UE4/glTF 常用的粗糙度重映射。

**Schlick 几何项（与 Smith 匹配的形式）**

$$
k=\frac{\alpha}{2}\ \text{（IBL 时）},\qquad
k=\frac{(\text{roughness}+1)^2}{8}\ \text{（直接光时）}
$$
$$
G_{\text{Schlick}}(l,v,h)=\frac{n\cdot v}{(n\cdot v)(1-k)+k}\cdot
\frac{n\cdot l}{(n\cdot l)(1-k)+k}
$$

**Schlick Fresnel**

$$
F(l,h)=F_0+(1-F_0)\,(1-l\cdot h)^5
$$

**IBL split-sum**

$$
L_o(v)\approx
\left(\frac{1}{N}\sum_{k}L_i(l_k)\right)
\left(\frac{1}{N}\sum_{k}\frac{f(l_k,v)\cos\theta_{l_k}}{p(l_k,v)}\right)
$$

第一项是预滤波环境贴图（按 roughness 取 mip），第二项是二维 LUT：$\text{LUT}.r\cdot F_0+\text{LUT}.g$。

> 备注：这 38 页幻灯片本身只给出模型框架与取舍结论；具体 D/G/F 公式与重要性采样代码在 SIGGRAPH 2013 的 course notes 中。若需要，我可以把 course notes 的相关章节也一并翻译。

---

*译文基于本地 PDF：`papers/01-real-time-rendering/07-materials-brdf/2013 - Real Shading in Unreal Engine 4 (SIGGRAPH).pdf`。*
