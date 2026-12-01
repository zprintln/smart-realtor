from pathlib import Path
from urllib.parse import urlparse
import shutil
import httpx
from .zillow_catalog import DatasetSpec


def _is_url(path_str: str) -> bool:
    try:
        parsed = urlparse(path_str)
        return parsed.scheme in {"http", "https"}
    except Exception:
        return False


def download_dataset(spec: DatasetSpec, out_path: Path) -> Path:
    """Download or copy a single Zillow dataset to the given file path.

    - If spec.path is an HTTP(S) URL, stream-download to out_path
    - Otherwise treat spec.path as a filesystem path relative to this module and copy
    - Creates parent directories as needed
    - Skips work if out_path already exists and is non-empty
    """
    out_path = Path(out_path)
    out_path.parent.mkdir(parents=True, exist_ok=True)

    # Skip if already present and non-empty
    if out_path.exists() and out_path.stat().st_size > 0:
        return out_path

    src_str = spec.path
    if _is_url(src_str):
        with httpx.stream("GET", src_str, follow_redirects=True, timeout=60) as resp:
            resp.raise_for_status()
            with out_path.open("wb") as f:
                for chunk in resp.iter_bytes():
                    f.write(chunk)
        return out_path

    # Local file copy
    src_path = (Path(__file__).parent / src_str).resolve()
    if not src_path.exists():
        raise FileNotFoundError(f"Source dataset not found: {src_path}")
    shutil.copyfile(src_path, out_path)
    return out_path



def download_all(catalog: dict, out_dir: Path) -> list[Path]:
    """Download or copy all datasets in the catalog into out_dir.

    Returns list of output file Paths.
    """
    out_dir = Path(out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)

    results: list[Path] = []
    for key, spec in catalog.items():
        target_path = out_dir / f"{spec.name}.csv"
        path = download_dataset(spec, target_path)
        results.append(path)
    return results
