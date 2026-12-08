# Paper 知识库

> 结构依照 [`AGENTS.md`](AGENTS.md)。入口页：[`index.html`](index.html)。

三个模块，各管一件事：

| 模块 | 位置 | 管什么 | 规则 |
|---|---|---|---|
| **① 原始文件** | [`library/`](library/README.md) | 下载来的 pdf / djvu / epub / ppt / 书稿 | **只增、只移动；禁止删除、禁止改动** |
| **② 博客** | [`blog/`](blog/) | 我写的东西，独立 git 仓库 | 按博客自己的规矩维护 |
| **③ 翻译与阐释** | [`docs/`](docs/README.md) | 对原始内容做的翻译、推导、注解 | 另一套索引维度，源材料在 `vaults/`、`notes/` |

索引与门户：

| 位置 | 作用 |
|---|---|
| [`index.html`](index.html) | 统一门户（搜索框占位） |
| [`wiki/`](wiki/index.html) | ① 的索引，Wikipedia 风格，偏「浏览」 |
| [`docs/`](docs/index.html) | ③ 的索引，cppreference 风格，偏「查阅」 |
| [`web/`](web/README.md) | 共享样式与搜索（门户前端） |

---

## 目录

```
Paper/
├─ library/                   ① 原始文件（扁平：类型一层 + 领域一层）
│   ├─ papers/                    论文 2,482 篇
│   │   ├─ 01-real-time-rendering/   1,386
│   │   ├─ 02-physics-simulation/      236
│   │   ├─ 03-geometry/                289
│   │   └─ 04-other/                   571
│   ├─ books/                     书 77 本 + RTR4 书稿 bundle（536 文件）
│   ├─ slides/                    独立幻灯片（当前为空；83 个 PPT 属 RTR4 书稿，不拆）
│   └─ theses/                    学位论文（Veach 1997 等）
├─ wiki/                      ① 的索引
│   ├─ index.html  domains.html  papers.html  reading-list.html
│   ├─ library/<area>/<cat>.html      42 个分类页
│   ├─ domain/<topic>.html            21 个领域页
│   ├─ assets/                        data.js（2,480 条记录）
│   └─ data/                          csv 索引数据
├─ docs/                      ③ 的索引（骨架）
│   ├─ index.html  topics/  sources/  notes/
├─ web/                       共享前端：style.css、搜索契约
├─ vaults/                    Obsidian 源（graphics-math 48 / measure-theory 38 / 备份 38）
├─ notes/                     论文译文与 translations/
├─ blog/                      ② 博客（Astro，独立仓库）
├─ test/                      工程调试：脚本、快照、迁移日志、临时产物
└─ index.html                 统一门户
```

**为什么这么扁**：分类不靠目录层级，靠 `wiki/` 的索引页。子类（阴影、流体、参数化……共 60 个）只存在于
`wiki/library/` 与 `wiki/data/*.csv`，磁盘上不再嵌套。

---

## 现状（2026-11-25 重组后）

| 项 | 状态 |
|---|---|
| 原始文件迁入 `library/` | ✅ 2,565 条目，字节守恒，0 丢失（`test/verify_migration.py` → PASS） |
| wiki PDF 链接 | ✅ 3,665 条全部可解析，0 失效（`test/check_links.py` → PASS） |
| `data.js` 记录 | ✅ 2,480 条全部可解析 |
| 撞名处理 | 4 个文件加 ` [dup2]`，记于 `test/move-log.csv` |
| docs 内容 | ⬜ 骨架已建，`vaults/` 与 `notes/` 尚未迁入 |
| 统一搜索 | ⬜ 契约见 `test/DESIGN-unified-web.md` |
| `_pipeline` | ⬜ 5,292 文件 1.2 GB，待移入 `test/` |

## 维护规则

1. **原始文件**只做 `move` / `copy in`。任何删除、改名（撞名除外）、重新编码都禁止。
2. 每次批量移动：先 `test/before.csv`，后 `test/after.csv`，再跑 `test/verify_migration.py`。
3. 工程调试产物一律进 `test/`，并定期清理（`test/dump/`、`test/quarantine/` 是回收站）。
4. 改名、迁移的决策记在 `test/` 下的 md 里，不散落在对话中。
