# 图形学数学基础 · 中英对照知识库

## 打开方式

1. Obsidian → **Open folder as vault** → 选择 `C:\Users\GroupTheory\Paper\vaults\graphics-math`
2. 从 `000 首页` 进入；`Ctrl+O` 搜笔记名；`Ctrl+Shift+F` 全库搜定理编号
3. 数学由 MathJax 渲染，callout 无需插件

## 内容结构

| 目录 | 内容 | 篇数 |
|---|---|---|
| 10 分析 | Rudin 实分析（Ch.1–4, 7, 9） | 4 |
| 20 线性代数 | Axler LADR + Trefethen 数值线代 + Matrix Cookbook | 5 |
| 30 概率与蒙特卡洛 | Axler Ch.12 + Owen（Ch.2–4, 8–9） | 4 |
| 40 测度论 | Axler MIRA（§2, §3, §5, §9） | 3 |
| 50 信号与频域 | Stein–Shakarchi + Oppenheim | 4 |
| 60 几何 | do Carmo + Lee + Crane + Edelsbrunner–Harer | 6 |
| 70 优化与数值 | Boyd + Nocedal + Heath | 3 |
| 80 渲染数学 | 本库自写（辐射度量、BRDF、SH、采样、路径积分） | 5 |
| 90 参考 | 术语表、定理速查、书单映射、公式索引 | 4 |

## 中英对照格式

每个实质段落：

```markdown
> **EN**  original English text...

> **ZH**  完整中文翻译...
```

定理/定义/证明用 callout，编号沿用原书。

## 配套

- 测度论中英对照完整版（22 篇正文全证明）：`C:\Users\GroupTheory\Paper\vaults\measure-theory`（33 篇，176 万字符）
- 原始 PDF：`C:\Users\GroupTheory\Paper\raw_library\`
- 抽取文本：`C:\Users\GroupTheory\Paper\_pipeline\src`、`src2`
- 质检：`python C:\Users\GroupTheory\Paper\_pipeline\qa2.py "<vault路径>"`
