# Physically-Based Shading at Disney（迪士尼的基于物理着色）

**Brent Burley**，Walt Disney Animation Studios（华特迪士尼动画工作室）

> 原文：Brent Burley, "Physically-Based Shading at Disney"，收录于 *SIGGRAPH 2012 Course: Practical Physically Based Shading in Film and Game Production*（SIGGRAPH 2012 课程，42 页幻灯片）。
> 说明：本译文按幻灯片页码逐页对译，保留英文标题并附中文释义；每页页脚的长段落为演讲者注释（speaker notes），以「**演讲者注释**」标出。图中出现的参数、图注、坐标轴标签与软件界面文字均已翻译。各页页脚的 "©Disney Enterprises, Inc." 版权标记从略。

---

## p1 · Physically-Based Shading at Disney（迪士尼的基于物理着色）

**Brent Burley**（Walt Disney Animation Studios）

（标题页；右下角为 Walt Disney Animation Studios 标识。）

---

## p2 · Tangled (2010)（《魔发奇缘》，2010）

（配图为迪士尼动画长片《魔发奇缘》剧照，页脚版权 © Walt Disney Pictures。）

**演讲者注释**：我们在《魔发奇缘》中为头发采用了基于物理的着色模型，效果非常成功；但我们那些特制的（ad-hoc）材质很难与头发的着色整合在一起。

---

## p3 · Wreck-It Ralph (2012)（《无敌破坏王》，2012）

（配图为动画电影《无敌破坏王》剧照。）

**演讲者注释**：在《无敌破坏王》中，我们希望为更一般的材质研究基于物理的着色。我们最终开发出一个新的 BRDF 模型，影片中几乎每个表面都用上了它（头发除外）。

---

## p4 · Outline（大纲）

- Motivation（动机）
- Measured data observations（对实测数据的观察）
- Disney “principled” BRDF（迪士尼“principled”BRDF）
- Production experience on Wreck-It Ralph（《无敌破坏王》的制作经验）
- Future Work（未来工作）

---

## p5 · Motivation（动机）

（章节标题页，无演讲者注释。）

---

## p6 · Which shading model should we use?（我们应该用哪个着色模型？）

（本页只提出问题，无演讲者注释。）

---

## p7 · （无标题页：着色模型词云）

幻灯片上没有标题，只有一大片以词云形式散布的着色／反射模型名称：

Ashikhmin-Shirley、Phong、Blinn-Phong、Ward、Cook-Torrance、GGX、Neumann-Neumann、Distribution-BRDF、albedo pump-up（反照率抬升）、modified-Phong（改进的 Phong）、Oren-Nayar、Halfway Vector Disk（半角向量圆盘）、Kelemen、Kurt、Lafortune、Schlick、Wolff。

**演讲者注释**：着色模型非常多，这里展示的只是其中一小部分。哪种模型最适合我们的需求并不显然；而如果让美术师自行选择模型，就会导致我们一直想摆脱的参数爆炸（parameter explosion）。

---

## p8 · What makes a model physically-based?（怎样才算“基于物理”的模型？）

（本页只提出问题，无演讲者注释。）

---

## p9 · Mitsubishi Electric Research Laboratories, 2005（三菱电机研究实验室，2005）

配图取自 Ngan 等人的论文 *Experimental Analysis of BRDF Models*（《BRDF 模型的实验分析》），比较 100 种实测材质与 5 种流行模型。图表纵轴为 $\log(\mathrm{Err}/\mathrm{MaxAlbedo})$，横轴为 Material（材质编号 1–100，按相对误差从左到右排序），图例为 He、Cook-Torrance、Lafortune、Ward、Blinn-Phong。

**演讲者注释**：这项著名研究把 100 种材质与 5 种流行模型进行了比较。材质按相对误差从左到右排序。He 和 Cook-Torrance 总体上比其他模型表现更好，但可以看出：材质之间的差异比模型之间的差异还要大。尤其是右侧的那些材质，所有模型都描述得很差。这引出一个问题：模型里究竟没有表现出什么？

---

## p10 · The MERL 100（MERL 100 数据集）

配图是 10×10 排列的 100 个材质球；右侧文字为“A Data-Driven Reflectance Model（一种数据驱动的反射模型）”，Matusik et al.（Matusik 等），*ACM Transactions on Graphics*, 2003，以及网址 http://merl.com/brdf。

**演讲者注释**：幸运的是，这个数据集可以免费下载用于学术研究。

---

## p11 · BRDF Explorer（BRDF 浏览器）

幻灯片是 BRDF Explorer 的软件截图，右侧有“BRDF Explorer”标识和网址 github.com/wdas/brdf。

- 左侧面板 BRDF Parameters（BRDF 参数）：显示量下拉框 Luminance（亮度）；复选项 Log plot: $y=\log_{10}(x+1.0)$（对数绘图）与 Multiply by N·L（乘以 $N\cdot L$）；滑杆 Incident angle - theta（入射角 $\theta$，取 45）与 Incident angle - phi（入射角 $\phi$，取 90）。
- 材质列表：red-specular-plastic.binary（红色镜面塑料）与模型 ashikhmin_shirley.brdf（Ashikhmin-Shirley 模型），各带 Visible（可见）开关；参数 Rs 0.005、Rd 0.101、nu 5000、nv 100；复选项 isotropic（各向同性）、coupled_diffuse（耦合漫反射）。
- 中部标签页：3D Plot（三维绘图）、Albedo（反照率）、Theta H（$\theta_H$）、Theta D（$\theta_D$）、Theta V（$\theta_V$）、Polar Plot（极坐标图）；当前为 3D Plot，显示 BRDF 的三维形状以及受光茶壶。
- 下方 Lit Object（受光物体）面板：IBL（基于图像的光照）选择 IBL IS，Keep Sampling（持续采样），Gamma（伽马）2.2，Exposure（曝光）0；底部标签页为 Image Slice（图像切片）、Lit Object、Lit Sphere（受光球）。

**演讲者注释**：为了探索这些数据并与解析模型作比较，我们开发了一个 BRDF 查看器，并以开源方式发布。这张截图显示了一个解析模型与一种实测材质之间的近似拟合。

---

## p12 · Theta H（$\theta_H$）曲线与高光峰值

（同为 BRDF Explorer 截图，当前显示 Theta H 面板：曲线中央是一个尖锐的峰；下方 ThetaD 参数取 1。）

**演讲者注释**：Theta H 曲线显示出高光峰值（specular peak）。

---

## p13 · Theta D（$\theta_D$）曲线与菲涅耳响应

（BRDF Explorer 截图，当前显示 Theta D 面板：横轴从 $-90^\circ$ 到 $90^\circ$，纵轴刻度为 1、2，曲线两端急剧上翘；下方 ThetaH 参数取 2.88。）

**演讲者注释**：Theta D 曲线显示出菲涅耳响应（Fresnel response）。

---

## p14 · ThetaH 对 ThetaD 的图像切片（Image Slice）

（BRDF Explorer 截图，Image Slice 面板把 $\theta_H$–$\theta_D$ 平面显示为一幅二维图像；界面中还有 Square ThetaH（将 ThetaH 轴平方化）、Show Chroma（显示色度）、PhiD（$\phi_D$，取 90）、Gamma（伽马，2.2）、Exposure（曝光，1.776）等控件。）

**演讲者注释**：把 ThetaH 与 ThetaD 作为图像切片来观察，可以提供一种强大而直观的 BRDF 空间视图，展现材质的全部重要特征。

---

## p15 · （无标题页：“Image Slice”空间示意图）

配图左侧是“图像切片（Image Slice）”空间的示意图：横轴为 $\theta_h$（半角），纵轴为 $\theta_d$（差角）；图中用虚线圈出了四个区域——“Fresnel peak”（菲涅耳峰，沿上边缘）、$\theta_h\to 0$ 处的“specular peak”（高光峰）、中部的“diffuse”（漫反射），以及右下角的“grazing retro-reflection”（掠射逆反射）。示意图右侧是两张真实的图像切片：red-plastic（红色塑料）与 red-specular-plastic（红色镜面塑料）。

**演讲者注释**：这是“图像切片”空间的示意图，用来比较两种材质。请注意二者在掠射逆反射上的差异。

---

## p16 · （无标题页：100 张图像切片总览）

幻灯片把 MERL 100 全部材质的图像切片排成一个网格，一次性呈现出来。

**演讲者注释**：一次查看全部 100 张切片，可以让人对实测数据中体现出的变化范围有一个直观印象。

---

## p17 · Measured data observations（对实测数据的观察）

（章节标题页，无演讲者注释。）

---

## p18 · Diffuse is not Lambertian（漫反射并非朗伯分布）

配图并排比较三个红色塑料材质球：red-plastic（红塑料）、specular-red-plastic（镜面红塑料）、Lambert（朗伯模型）。可以看到真实材质的明暗交界线（terminator）与朗伯模型并不相同。

**演讲者注释**：注意朗伯模型的自阴影明暗交界线太暗了。此外，朗伯模型的掠射响应是平坦的，而实测材质往往在高光或阴影方面有所变化。这种阴影可以由菲涅耳响应来预测：在掠射角下更多的光变为镜面反射，因此可供漫反射的光就更少了。

---

## p19 · Diffuse retro-reflection is related to roughness（漫反射逆反射与粗糙度有关）

配图为两张曲线图，横轴 $\theta_h$ 从 $0^\circ$ 到 $90^\circ$，纵轴 0.0–0.5：左图是 50 种光滑材质，右图是 50 种粗糙材质。

**演讲者注释**：光滑材质往往在掠射角出现逆反射造成的阴影，而粗糙材质则呈现逆反射峰。

---

## p20 · Diffuse color variation examples（漫反射颜色变化示例）

上排是用点光源照射的材质球，下排是对应的 BRDF 图像切片。六种材质自左至右为：alumina-oxide（氧化铝）、light-red-paint（浅红漆）、orange-paint（橙色漆）、gold-paint（金色漆）、green-latex（绿色乳胶）、yellow-matte-plastic（黄色哑光塑料）。

**演讲者注释**：上排——点光源照射的球体；下排——BRDF 图像切片。

---

## p21 · Diffuse models（漫反射模型）

配图分三行，分别为 Lambert（朗伯）、Oren-Nayar、Hanrahan-Krueger 三种漫反射模型：左列是图像切片，其后依次是球体渲染，以及不同光照角度下的明暗交界线对比。

**演讲者注释**：Oren-Nayar 由粗糙漫反射表面模型导出，忽略了菲涅耳效应与次表面效应，在掠射角下表现出非常强的阴影。Hanrahan-Krueger 由次表面散射模型导出，假定表面完全光滑。两个模型都预测掠射逆反射与漫反射形状的变平，不过它们在掠射角下的行为正好相反。真实材质似乎介于两者之间。

---

## p22 · Unified diffuse/specular roughness（漫反射与高光的统一粗糙度）

配图为同一红色材质在粗糙度 0.0、0.2、0.4、0.6、0.8、1.0 下的图像切片序列。

**演讲者注释**：我们的新模型只有一个粗糙度参数，用来同时控制漫反射响应与高光响应。

---

## p23 · Specular models don't have long enough tails（高光模型的“尾巴”不够长）

左侧是对数纵轴的对比曲线（纵轴刻度 0.01、1.0、100，横轴 0–10），右侧是 chrome（镀铬）、GGX、Beckmann 三种模型渲染结果的并排比较。

**演讲者注释**：黑线 = 实测的镀铬材质；红色 = GGX（来自 Walter 2007）；蓝/绿线 = Beckmann / Blinn-Phong。GGX 的拟合要好得多，但仍然无法刻画实测数据的拖尾。

---

## p24 · Trowbridge-Reitz

配图取自 Trowbridge 与 Reitz 1975 年的论文：纵轴为相对微面元分布函数（Relative Microarea Distribution Function），横轴为 $\alpha$（微面元法线的天顶角，单位：度）；圆点为毛玻璃（Ground Glass Data）实测数据，曲线为 Trowbridge-Reitz 分布。

参考文献：Trowbridge, T. S. and Reitz, K. P., *Average irregularity representation of a roughened surface for ray reflection*, J. Opt. Soc. Am., 1975。

$$D_{\mathrm{TR}} = c/(\alpha^2\cos^2\theta_h + \sin^2\theta_h)^2$$

**演讲者注释**：我们基于 Trowbridge-Reitz 开发了高光模型——它正是 Blinn 在那篇著名的 Blinn-Phong 论文中所青睐的模型。

---

## p25 · Berry

配图仍是同一张毛玻璃实测数据图，并叠加了 Berry 模型的曲线。新增参考文献：Berry, E. M., *Diffuse Reflection of Light from a Matte Surface*, J. Opt. Soc. Am., 1923。

$$D_{\mathrm{Berry}} = c/(\alpha^2\cos^2\theta_h + \sin^2\theta_h)$$

$$D_{\mathrm{TR}} = c/(\alpha^2\cos^2\theta_h + \sin^2\theta_h)^2$$

**演讲者注释**：Trowbridge 与 Reitz 也考虑过 Berry 模型，它的拖尾要长得多。

---

## p26 · 由 Berry 与 TR 推广

（同一张毛玻璃数据对比图，右侧公式在上页基础上增加了广义形式：）

$$D_{\mathrm{GTR}} = c/(\alpha^2\cos^2\theta_h + \sin^2\theta_h)^\gamma$$

**演讲者注释**：Berry 与 TR 在形式上的相似性，提示我们用一个任意幂次 $\gamma$ 来做推广。

---

## p27 · Generalized-Trowbridge-Reitz（广义 Trowbridge-Reitz）

配图为 GTR 分布曲线，横轴 $\theta_d$ 从 0 到 30；图例为 GTR $\gamma=1$、GTR $\gamma=2$（即 TR/GGX）、GTR $\gamma=10$，以及作为参照的 Beckmann。

**演讲者注释**：广义形式可以产生范围很宽的拖尾形状。详见课程笔记。

---

## p28 · Albedo is mostly flat, and well below 1.0（反照率大体平坦，且远低于 1.0）

配图为两张反照率曲线图（纵轴 0.0–1.0，横轴 $\theta_l$ 从 $0^\circ$ 到 $90^\circ$）：左图为 50 种光滑材质，右图为 50 种粗糙材质。

**演讲者注释**：除掠射角附近有一个小峰之外，所有材质的反照率都相对平坦。粗糙材质的峰往往更大，这大概是由掠射逆反射造成的。

---

## p29 · Albedo of various models（各种模型的反照率）

配图为光滑（smooth）与粗糙（rough）两种情况下各解析模型的反照率曲线：纵轴 0.1–0.6，横轴 $0^\circ$–$90^\circ$；图例为 Walter 2007、Ashikhmin-Shirley 2001、Kurt 2010、Ward 1992、No G（不含几何遮蔽项）。

**演讲者注释**：解析模型的反照率往往有显著变化。

---

## p30 · Disney “principled” BRDF（迪士尼“principled”BRDF）

（章节标题页，无演讲者注释。）

---

## p31 · Principles（设计原则）

1. 应使用直观的参数，而不是物理的参数。（Intuitive rather than physical parameters should be used.）
2. 参数应尽可能少。（There should be as few parameters as possible.）
3. 参数在其合理范围内应取 0 到 1。（Parameters should be zero to one over their plausible range.）
4. 在说得通的地方，应允许参数被推到合理范围之外。（Parameters should be allowed to push beyond where it makes sense.）
5. 参数的所有组合都应当是合理的。（All combinations of parameters should be plausible.）

---

## p32 · Parameters（参数，一）

本页与下页用材质球扫描展示 Disney “principled” BRDF 的 10 个参数：每一行固定其余参数、只改变该参数，取值自左至右为 0.0、0.1、…、1.0。本页第一行（被框出）为 subsurface（次表面散射），其下依次为 metallic（金属度）、specular（镜面反射强度）、specularTint（镜面反射着色）、roughness（粗糙度）。

**演讲者注释**：参数说明与细节见课程笔记。

---

## p33 · Parameters（参数，二）

接上页，继续展示参数扫描：第一行（被框出）为 anisotropic（各向异性），其下依次为 sheen（光泽／绒毛）、sheenTint（光泽着色）、clearcoat（清漆层）、clearcoatGloss（清漆光泽度）；列标题同样是 0.0–1.0。

---

## p34 · Parameter blending（参数混合）

配图为一排材质球，其下方是展平的材质。两端的预设分别为金色金属与蓝色材质。

**演讲者注释**：参数被设计成允许稳健的（robust）插值。这里 10 个参数全部按线性插值。

---

## p35 · Parameter layers（参数层）

配图为参数分层工具的界面截图：左列是 mask（遮罩）层，右侧是 10 个参数列——subsurface（次表面）、metallic（金属度）、specular（镜面反射）、roughness（粗糙度）、anisotropic（各向异性）、specularTint（镜面反射着色）、sheen（光泽）、sheenTint（光泽着色）、clearcoat（清漆层）、clearcoatGloss（清漆光泽度），每一层占一行、给出各参数值。工具栏中可见 principledLayers、NperturbMap（`$MSVfade`）、NperturbAmt（0.11）、numDiffuseSamples / numSpecularSamples / numClearcoatSamples（均为 10.0000）等字段。各层的 mask 是贴图或基于贴图的表达式，例如 `~clamp(expand($swirlyPat,0.3,0.8),0,1)`、`clamp($bubbleDots,0,1) * clamp(expand($swirlyPat,0.45,0.8),0,1)`、`$colorPinkBlur`、`$tornMask`。

**演讲者注释**：稳健的插值使一种简化的分层模型成为可能：参数借助类似 Photoshop 的图层堆栈来混合。每一层都可以从材质库中选为预设。遮罩通常是贴图，或是基于贴图的表达式。

---

## p36 · Production experience on Wreck-it Ralph（《无敌破坏王》的制作经验）

（章节标题页，无演讲者注释。）

---

## p37 · Look development（外观开发，Look Dev）

- Simplified material library（简化的材质库）
- Material Designer - real-time BRDF editing w/ image-based lighting（Material Designer——配合基于图像光照的实时 BRDF 编辑）
- More consistent, high-quality results（更一致的高质量结果）
- Almost no lighting re-do's（几乎不需要重做灯光）

---

## p38 · Lighting（灯光）

- IBLs and area lights = big change（基于图像的光照与面光源 = 很大的变化）
- Start physical, add art-directed controls（从物理正确的设置出发，再增加艺术指导性的控制）
- Tone-mapping（色调映射）

---

## p39 · Future Work（未来工作）

（章节标题页，无演讲者注释。）

---

## p40 · Future Work（未来工作）

- Better BRDF / subsurface integration（更好的 BRDF 与次表面散射集成）
- Complex cloth（复杂布料）
- Iridescence（虹彩）

---

## p41 · In the course notes（课程笔记中的内容）

- Additional observations and details about our BRDF（关于我们的 BRDF 的更多观察与细节）
- Full derivation of GTR distribution（GTR 分布的完整推导）
- Selected history of 30+ BRDF models used in graphics（图形学中 30 多个 BRDF 模型的精选历史）

---

## p42 · Acknowledgements（致谢）

- Chuck Tappan co-developed our “principled” BRDF.（Chuck Tappan 共同开发了我们的“principled”BRDF。）
- Christian Eisenacher, Greg Nichols, and Jared Johnson developed our BRDF tools.（Christian Eisenacher、Greg Nichols 与 Jared Johnson 开发了我们的 BRDF 工具。）
- Stephen Hill, Naty Hoffman, and Pete Shirley provided valuable input.（Stephen Hill、Naty Hoffman 与 Pete Shirley 提供了宝贵的意见。）
