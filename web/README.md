# web/ —— 统一门户的共享前端

> 目标形态（AGENTS.md + 用户补充要求）：
> **一个门户 + 两个子系统 + 一套搜索**。
> 本目录只放共享资源；子系统自己的内容仍在 `wiki/` 与 `docs/`。

```
Paper/
├─ index.html        统一门户：搜索框 + 两个子系统入口
├─ web/              共享：样式、搜索、索引数据（本目录）
│   ├─ style.css
│   ├─ search.js     前端搜索（占位，待接 search-index.json）
│   └─ search-index.json   由 test/ 下的构建脚本生成
├─ wiki/             子系统 A：原始文件索引（wikipedia 风格，偏「浏览」）
└─ docs/             子系统 B：翻译与阐释（cppreference 风格，偏「查阅」）
```

## 两个子系统的分工

| | wiki | docs |
|---|---|---|
| 面向 | 「我库里有什么」 | 「这段内容讲什么」 |
| 索引维度 | 领域 / 子类 / 年份 / 会议 / 出处 | 主题 / 原文文献 / 笔记编号 |
| 内容单位 | 文件 | 笔记（含原文出处、公式、推导） |
| 可搜索字段 | 标题、作者、年份、venue、文件名 | 标题、摘要、公式名、标签、原文引用 |
| 参照 | Wikipedia | cppreference |

## 搜索的统一方式（后续实现）

两边各产出一份 `docs-index.json` / `wiki-index.json`，构建脚本合并为
`web/search-index.json`：

```json
{"kind":"paper|book|note","title":"...","sub":"...","url":"...","tags":["..."],"year":"..."}
```

门户的搜索框读这一份文件，按 `kind` 分栏展示。**不做后端**，纯静态，
双击 `index.html` 即可用（`file://` 下用 `fetch` 需改用内联 JS，届时二选一）。

## 现状

- 样式：`style.css` 已可用（Wikipedia × cppreference 的折中：无圆角、细线、衬线标题、等宽代码）。
- 搜索：骨架已留，索引尚未生成。
- 子系统 A（wiki）已有 75 个页面，但 2,480 条 PDF 链接因目录改名而失效，待重写。
- 子系统 B（docs）只有骨架，内容（vaults/ 与 notes/）尚未填充。
