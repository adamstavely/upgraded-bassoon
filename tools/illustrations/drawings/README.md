# Drawings

One file per illustration, picked up by `export.py`. Start one with:

```sh
python3 tools/illustrations/new.py concept-data-mesh --alt "Three teams sharing one data layer" --template scene --animate
```

Each file defines `NAME` (same as the file name), `ALT`, `SCALE` and `draw()`, which returns an `Iso` built from the blocks in `kit.py`. Files starting with `_` are skipped. The older illustrations still live in `export.py`.
