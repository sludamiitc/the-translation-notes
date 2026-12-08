# downloads 临时下载区

把从 Z-Lib / Sci-Hub / 作者主页 / arXiv 下载的 **PDF** 先放到这里，文件名不用改。

然后运行：

```powershell
python raw_library/scripts/verify_ingest.py --dry-run
python raw_library/scripts/verify_ingest.py
```

脚本会按 `MANIFEST.csv` 的标题/作者做模糊匹配，打印候选与页数；确认后移动到
`books/<category>/` 或 `papers/`，并回写 `local_path / pages / sha256 / status`。

注意：
- 不要在这里放 HTML/EPUB；数学书优先 PDF。
- 同名文件会被跳过（去重）；先跑 dry-run 看匹配是否正确。
- 匹配不确定时，脚本会打印 top-3 候选，手动确认后在 manifest 里改 `local_path` 再跑。
