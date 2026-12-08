# docs/ —— 模块三：翻译与阐释

> **77 篇，两个系列**：系列 A（3 位编号，测度论与渲染数学 34 篇）+
> 系列 B（1xxx，图形学数学基础 43 篇）。379,071 汉字 · 4,251 组中英并排 ·
> 3,561 个编号公式 · 1,095 条定理定义 · 75,038 条公式全部过 KaTeX。

> 对原始内容做的**翻译和阐释**。与 `wiki/`（原始文件的索引）分工不同：
> wiki 回答「库里有什么」，docs 回答「这段内容讲什么」。
>
> **本目录的 HTML 全部由 `test/build/build_docs.py` 生成，不要手改。**
> 改内容 → 改 `docs/notes/*.md`；改索引 → 改脚本。

## 一、八套页面（与 wiki 同构）

| 页面 | 回答的问题 | 数据来源 |
|---|---|---|
| `index.html` | 入口：七张卡片 + 章节段概览 + 总量 | 全部 |
| `map.html` | **领域地图**：四条主线、章节段落点、主题×段覆盖矩阵、缺口 | 编号首位 + `topics` |
| `catalogue.html` | **总目录**：按章节段全量，每篇带定理数/公式数/双语块/字数 | 渲染结果统计 |
| `topics/index.html` | 「测度论这块我写到哪了」 | frontmatter `topics` |
| `sources/index.html` | 「Axler §2A 我做了哪些阐释」——wiki ↔ docs 的接缝 | frontmatter `sources` |
| `notes/index.html` | 「笔记 310 是什么」 | frontmatter `id` |
| `theorems/index.html` | **定理 · 定义索引**：跨篇 1,095 条语义块，按类别分组、可深链 | 扫描渲染后的语义块 |
| `search.html` | 只搜 docs | `docs/search-data.js` |

另有两份数据文件：`index-data.json`（并入全站搜索 `web/search-index.js`）与
`search-data.js`（docs 站内搜索用，路径相对）。

## 二、排版

- **公式**：KaTeX 0.19.1，**本地化**在 `web/vendor/katex/`（20 个 woff2，548 KB）。
  不用 CDN，`file://` 双击可用。重新取：`python test/build/vendor_katex.py 0.19.1`。
- **中英对照**：按段落左右并排（CSS Grid 两栏），窄屏自动上下堆叠。
- **字体**：标题 serif（Georgia / Noto Serif SC），正文 sans（Segoe UI / Noto Sans SC），
  代码 mono（Cascadia Mono → JetBrains Mono → Consolas）。

## 三、体例：原文 / 译文 / 评注 / 括号副题

全库 79 篇共用一套标注，读的时候先认这四层：

| 层 | 认法 | 是谁写的 |
|---|---|---|
| ① 原文 | 类型是 `.theorem` `.definition` `.example`、标题**以原书编号开头**的框 | 原书作者（仅作排版规范化） |
| ② 译文 | 每个 `::: {.bi}` 块**右栏** | 我；即使内容是原书的，中文仍是我的译文 |
| ③ 评注 | 标题以 阐释 · 译注 · 反例 · 问题… · 自测 · 命题（自建）· 8.x 开头的框；框内粗体小标题（**机制**、**更好的写法**）也是我的 | 我 |
| ④ 括号副题 | 书稿框标题里编号**之后**的 `（… / …）` | 我加的提要，不是原书标题 |

我自己构造的结论一律在标题写**（自建）**。想核对逐字程度，去看该笔记里的页码对照表（如
[1105](notes/1105-紧集-Rudin-对照读.html) 的 §0.5 给了 编号 → PDF 页 → 节号 的对应）。

还有一条硬规矩：**前向引用必须自足**。凡是引用本章之外的结论（例如读第 2 章的笔记里引第 4 章的
4.14–4.16），框内要先就地给出它依赖的定义（如 4.5 连续、4.8 开集原像）、在标题里标明是第几章，
并注明第一遍可以跳过；否则读者会撞上"连连续性是什么都还没讲"的墙。1105 的 §4.5 已按此写。

## 四、写一篇新笔记

在 `docs/notes/` 放一个 `.md`，frontmatter 至少四项：

```yaml
---
id: 706                     # 系列 A：3 位，首位是章节段（0 序 / 1 测度 / 2 积分 / 3 微分 /
                            #   4 乘积 / 5 符号测度 / 6 概率 / 7 渲染 / 8 参考 / 9 示例）
                            # 系列 B：4 位且首位为 1，取前两位（10 索引 / 11 分析 / 12 线代 /
                            #   13 概率 / 14 测度 / 15 信号 / 16 几何 / 17 优化 / 18 渲染 / 19 参考）
title: 立体角与半球测度的再解释
topics: [measure-theory, applications, rendering-math]
sources: ["PBRT 4th, §13.2"]
lang: zh-en
status: 译完                  # 完成 / 译完 / 草稿
chapter: 应用
---
```

正文方言（由 `test/build/mdsrc.py` 渲染）：

| 写法 | 效果 |
|---|---|
| `::: {.theorem #thm:x title="名字"}` … `:::` | 自动编号 + 可 `[@#thm:x]` 交叉引用 |
| `::: {.definition head="定义 3.1（…）"}` … `:::` | 显式头，不编号（迁移笔记用这套） |
| `::: {.equation #eq:y}` `$$…$$` `:::` | 公式右对齐编号 `(n)` |
| `::: {.bi}` 英文 `===` 中文 `:::` | 中英左右并排 |
| `[@Rudin, PMA]` | 文献引用 |
| `$…$` / `$$…$$` | 交 KaTeX；跨行折断的行内公式会自动接回 |

正文若自带一级标题，它会被当作页面标题（不会出现两个 H1）。

## 五、构建与体检

```powershell
python test/build/build_docs.py          # 重建全部页面
python test/build/build_docs.py --check   # 页面齐不齐、KaTeX 挂没挂
python test/check_docs_links.py           # 6,049 条本地链接 + 锚点
python test/check_katex.py                # 75,038 条公式逐条编译（74k 次 KaTeX）
python test/lint_notes.py                 # $$ 未闭合 / ::: 落在公式里 / $ 不成对
```

四项全 PASS 才算这次改动完成。`test/build/build_docs.py` 之后还要按链跑
`build_map.py`、`build_search.py`（搜索索引要重新合并）。

## 六、与源材料的关系

| 来源 | 现状 |
|---|---|
| `vaults/measure-theory/` 33 篇 | **已迁移**为 `docs/notes/0xx–8xx`（系列 A 正文） |
| `vaults/graphics-math/` 43 篇 | **已迁移**为 `docs/notes/1xxx`（系列 B，含 `prereq` 依赖图） |
| `docs/notes/999-demo.md` | 渲染链冒烟测试页，不属正式内容（`status: demo`） |

两套 vault 都用同一个迁移器，`--vault` 选配置：

```powershell
python test/build/md_migrate.py --vault graphics-math --dry   # 先看统计
python test/build/md_migrate.py --vault graphics-math         # 写进 docs/notes/
```
