import pandas as pd
from pathlib import Path
from .zillow_catalog import DatasetSpec
import re


id_cols_default = ("RegionID", "RegionName", "SizeRank", "StateName")


def _is_month_col_name(col: str) -> bool:
    s = str(col)
    return bool(re.match(r"^(19|20)\d{2}-\d{2}(-\d{2})?$", s))


def _melt_wide_months(df: pd.DataFrame) -> pd.DataFrame:
    # Zillow monthly datasets have columns like '2000-01', '2000-02', ...
    # Only treat columns that look like YYYY-MM or YYYY-MM-DD as value columns
    value_cols = [c for c in df.columns if c not in id_cols_default and _is_month_col_name(c)]
    out = df.melt(id_vars=list(id_cols_default), value_vars=value_cols, var_name="month", value_name="value")
    # normalize month to YYYY-MM format
    out["month"] = out["month"].astype(str).str.slice(0, 7)
    return out


def normalize_dataset(path: Path, spec: DatasetSpec) -> pd.DataFrame:
    df = pd.read_csv(path)
    # If already normalized, just return
    if set(id_cols_default).issubset(set(df.columns)) and any(col.startswith("20") for col in df.columns if len(col) >= 4):
        df = _melt_wide_months(df)
    # add canonical geo_id
    df["geo_id"] = (df["StateName"].astype(str) + "|" + df["RegionName"].astype(str))
    return df


def join_market_metrics(frames: dict[str, pd.DataFrame]) -> pd.DataFrame:
    # left join across shared keys: geo_id + month
    keys = ["geo_id", "month"]
    items = list(frames.items())
    if not items:
        return pd.DataFrame()

    def _slim(df: pd.DataFrame, name: str) -> pd.DataFrame:
        needed = [c for c in (*keys, "value") if c in df.columns]
        slim = df[needed].copy()
        return slim.rename(columns={"value": name})

    name0, df0 = items[0]
    out = _slim(df0, name0)
    for name, df in items[1:]:
        out = out.merge(_slim(df, name), on=keys, how="outer")
    return out


def normalize_geographies(df: pd.DataFrame) -> pd.DataFrame:
    # Placeholder for richer geo normalization (FIPS, CBSA, etc.)
    return df
