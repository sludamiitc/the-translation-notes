# PBR 阅读线：论文中文翻译（4 篇）

本目录是四篇 PBR 基础文献的完整中文翻译，均为 Markdown + LaTeX（公式用 `$$...$$` / `$...$`，建议用 Typora、Obsidian 或 VS Code 的 Markdown 数学预览打开）。原文中的参考文献保留英文；原文明显的笔误/印刷问题在译文中照录并加「译注」。

| 论文 | 页面 | 译文规模 | 内容要点 |
|---|---|---|---|
| [Burley 2012 · Physically Based Shading at Disney](2012-burley-physically-based-shading-disney-zh.md) | 42 页幻灯片 | 约 10.8k 字符 | Disney “principled” BRDF：10 个参数表、漫反射/高光模型、GTR、subsurface、sheen、clearcoat、参数分层；含演讲者注释 |
| [Karis 2013 · Real Shading in Unreal Engine 4](2013-karis-real-shading-ue4-zh.md) | 38 页幻灯片 | 约 6.4k 字符 | UE4 的着色/材质/光照模型；GGX + Schlick、split-sum IBL、DFG LUT、面光源与代表点；文末附「译者补充」标准公式 |
| [Schlick 1994 · An Inexpensive BRDF Model for Physically Based Rendering](1994-schlick-inexpensive-brdf-zh.md) | 15 页论文 | 约 22.9k 字符 | 有理分式近似；Fresnel 近似 `F0 + (1-F0)(1-u)^5` 的出处；几何项/斜率分布近似；完整公式与 8 幅图题注 |
| [Heitz 2014 · Understanding the Masking-Shadowing Function in Microfacet-Based BRDFs](2014-heitz-masking-shadowing-zh.md) | 60 页论文 | 约 77k 字符 | 微表面遮蔽-阴影函数的系统推导；可见法线分布；白炉/弱白炉检验；Smith 与 V-cavity；拉伸不变性；附录 A–D（含 MATLAB 代码） |

## 建议阅读顺序

1. **先建立实现直觉**：Burley 2012 → Karis 2013（Disney 的参数化如何变成 UE4/glTF 的 BRDF + split-sum）。
2. **再补理论根基**：Schlick 1994（Fresnel/几何项近似的来历）→ Heitz 2014（D/G/F 中 G 项的严格推导，以及 White Furnace Test）。
3. 读 Heitz 时重点看：第 2 节的可见投影面积守恒、第 3 节的可见法线分布与白炉检验、第 4 节 Smith vs V-cavity 的对比、第 5 节的拉伸不变性。

## 说明

- 这四篇的英文原文均在本地 `papers/` 中：`01-real-time-rendering/07-materials-brdf/` 与 `01-real-time-rendering/01-shadows/`。
- Heitz 2014 的译文包含原文 131 个编号公式、附录 A–D；附录 C 的 MATLAB 代码逐字保留（英文注释未译，保证可直接运行）。
- 四篇中都记录了原文笔误/扫描不清之处（如 Heitz 式 (45)/(51)/(118)、Schlick 式 (8) 前引用编号等），可在各文件末尾或正文「译注」中查到。
