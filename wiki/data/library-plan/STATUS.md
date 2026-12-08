# 原始资料库状态（2026-11-11）

## 已下载并入库（官方免费，8 项，未占用 Z-Lib 额度）

| ID | 资料 | 页数 | 路径 |
|---|---|---:|---|
| F02 | Owen, *Monte Carlo Theory, Methods and Examples* | 560 | `books/probability/Art B. Owen - Monte Carlo Theory, Methods and Examples (1st).pdf` |
| F03 | Boyd & Vandenberghe, *Convex Optimization* | 714 | `books/optimization/S. Boyd & L. Vandenberghe - Convex Optimization (1st).pdf` |
| F04 | Deisenroth et al., *Mathematics for Machine Learning* | 417 | `books/ml/M. P. Deisenroth et al. - Mathematics for Machine Learning (1st).pdf` |
| F06 | Veach, *Robust Monte Carlo Methods for Light Transport*（博士论文） | 432 | `papers/Eric Veach - Robust Monte Carlo Methods for Light Transport Simulation (PhD thesis).pdf` |
| F08 | Crane, *Discrete Differential Geometry*（课程笔记） | 174 | `books/geometry/Keenan Crane - Discrete Differential Geometry- An Applied Introduction (course notes).pdf` |
| F09 | Petersen & Pedersen, *The Matrix Cookbook* | 72 | `books/linear-algebra/K. B. Petersen & M. S. Pedersen - The Matrix Cookbook (2012).pdf` |
| F10 | Ramamoorthi & Hanrahan 2001, *Irradiance Environment Maps* | 4 | `papers/R. Ramamoorthi & P. Hanrahan - An Efficient Representation for Irradiance Environment Maps (SIGGRAPH).pdf` |
| F11 | Smith 1995, *A Pixel Is Not a Little Square* | 8 | `papers/Alvy Ray Smith - A Pixel Is Not a Little Square (tech memo).pdf` |

> 备注：Ramamoorthi 的 PDF 有一个无害的 ICC profile 警告（MuPDF `cmsOpenProfileFromMem failed`），页数与内容正常。

## 官方在线/外部（不占额度，不需要 PDF 入库）

| ID | 资料 | 方式 |
|---|---|---|
| F01 | PBRT 4th | 在线阅读 pbrt.org；`papers/` 已有 PBRT 3rd |
| F05 | Goodfellow et al., *Deep Learning* | 在线阅读 deeplearningbook.org |
| F12 | Blitzstein Stat 110 | 课程视频；书仍建议买/借 |
| — | Strang 18.06 | MIT OCW 视频；书仍建议买/借 |

## Z-Lib：32 本待下载

- 计划见 `PLAN.md`；名单在 `MANIFEST.csv`，`source=zlib`。
- **额度未动：35 本全部可用**；计划只预占 32 本，留 3 个缓冲。
- 当前环境访问 Z-Lib 域名失败（`z-lib.gs`/`z-lib.io` TLS 连接被关闭，`z-library.sk` 返回 503），所以需要你在自己的 Z-Lib 客户端/浏览器登录后下载。
- 下载后把 PDF 丢进 `downloads/`，运行：
  ```powershell
  python raw_library/scripts/verify_ingest.py --dry-run
  python raw_library/scripts/verify_ingest.py
  ```
  脚本会自动匹配、改名、移动并回写页数/哈希。

## Sci-Hub / 论文

- `sci-hub.se` 在当前网络不可达（TLS 连接关闭），无法自动抓取。
- 已用 Crossref 解析 DOI（见 `papers/DOI_LOOKUP.csv`），其中：
  - Crow 1977：`10.1145/280811.280976`
  - ReSTIR GI：`10.1111/cgf.14378`
  - Durand 2005：`10.1145/1073204.1073320`（`papers/` 已有 2015 ACM 版）
  - Heitz 2018 VNDF、Turquin 2019、Fdez-Agüera 2019：没有 Crossref DOI，走 JCGT/作者主页。
- 建议优先用作者主页、JCGT、arXiv、ACM Open Access；Sci-Hub 只作最后兜底。

## 最近一步

1. 你在 Z-Lib 下载 P0 的 10 本（PLAN.md 的 #1–#10），放入 `downloads/`。
2. 我跑 `verify_ingest.py` 入库，并继续 P1。
3. 若某本 PDF 缺页/扫描差，先用 3 个缓冲名额换版本，不重复消耗额度。
