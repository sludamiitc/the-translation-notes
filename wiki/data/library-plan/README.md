# 原始资料库（raw_library）

这个目录用于存放入门/进阶数学与图形学 **原始资料**（书、论文、讲义），与已整理的 `papers/`（2480 篇论文）分开，避免污染现有分类库。

## 当前状态

- 已下载 8 项官方免费资料并入库（见 [STATUS.md](STATUS.md)）；Z-Lib 的 32 本待下载；Sci-Hub 在当前网络不可达，优先用作者主页/JCGT/arXiv。
- 规划见 [PLAN.md](PLAN.md)，机器可读清单见 [MANIFEST.csv](MANIFEST.csv)。
- Z-Lib 额度：**35 本**。本计划只安排 **32 本**必下/备选，保留 **3 个缓冲名额** 给版本替换、缺页、扫描质量差的情况。

## 目录结构

```
raw_library/
  README.md
  PLAN.md
  MANIFEST.csv
  downloads/                 # 下载临时区：所有 PDF 先放这里
  books/
    analysis/                # 数学分析、实分析
    linear-algebra/
    probability/
    signals/                 # Fourier、采样、DSP、图像处理
    geometry/                # 微分几何、离散几何、拓扑
    numerical/               # 数值分析、数值线代、PDE
    optimization/
    harmonic-analysis/
    optics/                  # 波动光学、辐射传输
    ml/
    graphics/                # 图形学参考书
    discrete/
  papers/                    # 待补论文（与 papers/ 去重后）
  scripts/
    verify_ingest.py         # 校验下载、改名、入库、更新清单
    open_access_fetch.py     # 下载官方免费 PDF（需外网）
    doi_lookup.py            # 用 Crossref 按标题查 DOI
```

## 下载与入库流程

1. **先在 Z-Lib 搜索**：按 `PLAN.md` 的「书名 + 版次 + 作者」搜，优先 PDF（数学书不要 EPUB），确认版次、页数、目录完整。
2. **下载到 `downloads/`**：文件名随意，不要直接改；校验脚本会统一改名。
3. **跑校验（dry-run）**：
   ```powershell
   python raw_library/scripts/verify_ingest.py --dry-run
   ```
   它会读 `MANIFEST.csv`，用标题/作者模糊匹配 PDF，报告匹配到的条目、页数、哈希。
4. **正式入库**：
   ```powershell
   python raw_library/scripts/verify_ingest.py
   ```
   按分类移动到 `books/<category>/`，更新 `MANIFEST.csv` 的 `local_path / pages / sha256 / status`。
5. **免费书**：在能联网的机器上跑
   ```powershell
   python raw_library/scripts/open_access_fetch.py --dry-run
   python raw_library/scripts/open_access_fetch.py
   ```
   只下载 `source=free` 且有 `url` 的条目。
6. **论文**：先用 `doi_lookup.py` 查 DOI，再按 DOI 去 Sci-Hub/作者主页/arXiv 取；本库只存最终 PDF。

## 命名规范

```
<Author> - <Title> (<Edition>).pdf
```

例：
```
Schey - Div, Grad, Curl, and All That (4th).pdf
Rudin - Principles of Mathematical Analysis (3rd).pdf
```

作者多于两人用 `et al.`；标题中的 `/ : ? *` 替换为 `-`；不要用中文文件名，避免脚本与跨平台问题。

## 校验标准

- PDF 能打开，页数 ≥ 目录标注页数的 95%（允许封面/版权页差异）；
- 有可选中文本（扫描版至少目录与关键章节可读）；
- 同一本书只保留一个版本；新版优先，但经典教材以「计划指定版次」为准；
- 每本入库后计算 SHA-256，写入 `MANIFEST.csv`，防止重复下载。

## 额度规则（重要）

- 35 个 Z-Lib 名额，本计划只预占 32 个，**剩 3 个不要动**。
- 先下 P0（基础模块），再下 P1（进阶核心），最后 P2（参考）；P2 里任何一本如果找到官方免费版，就直接跳过，不占额度。
- 同一本书不要因为「封面不同/年份不同」重复下载；先看 `MANIFEST.csv` 状态。
- 若某本 PDF 缺页/扫描质量差：先用 3 个缓冲名额换版本；仍不行就标记 `blocked`，不要继续消耗额度。

## 与 `papers/` 的关系

- `papers/` 已有很多图形学论文（Cook–Torrance、Walter、Heitz、Karis、Burley、Veach 相关等），**不要重复下载**。
- 本目录的 `papers/` 只放 `papers/` 缺失、且数学/信号/几何基础必需的论文（见 `PLAN.md` 的论文表）。
- 已确认 `papers/` 已有的书/论文：Glassner《Principles of Digital Image Synthesis》、Fairchild《Color Appearance Models》、Heckbert 硕士论文、Williams《Pyramidal Parametrics》、Durand《A Frequency Analysis of Light Transport》（2015 ACM 版）、PBRT 第 3 版、Numerical Recipes in C、Radiosity 教材等。
