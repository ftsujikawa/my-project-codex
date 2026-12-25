# scripts/build_symbol_index.py — シンボル索引を JSON で出力
import json
import pathlib
import re

INDEX_PATH = pathlib.Path(".codex/context/symbols.json")
SRC_ROOT = pathlib.Path("src")

pattern_export = re.compile(
    r"^export\s+(?:async\s+)?(?:function|class|const|type|interface)\s+(\w+)",
    re.MULTILINE,
)

index = {}
for ts_file in SRC_ROOT.rglob("*.ts"):
    text = ts_file.read_text(encoding="utf-8")
    symbols = pattern_export.findall(text)
    if symbols:
        index[str(ts_file)] = symbols

INDEX_PATH.parent.mkdir(parents=True, exist_ok=True)
INDEX_PATH.write_text(json.dumps(index, indent=2, ensure_ascii=False))
print(f"Indexed {len(index)} files, {sum(len(v) for v in index.values())} symbols.")
