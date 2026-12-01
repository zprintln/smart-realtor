import pandas as pd


def build_property_features(raw_df: pd.DataFrame) -> pd.DataFrame:
    # For now, treat metro stats as neighborhood features; property-level comes later
    return raw_df


def build_neighborhood_features(metrics_df: pd.DataFrame) -> pd.DataFrame:
    return metrics_df


def compose_property_text(row: pd.Series) -> str:
    # Compose a descriptive text snippet per (geo_id, month)
    parts = [
        f"Market snapshot for {row.get('geo_id')} in {row.get('month')}",
    ]
    for key in [
        'zhvi', 'zhvf_growth', 'inventory', 'market_temp', 'mean_doz_pending', 'new_con_sales', 'income_needed', 'sales_now'
    ]:
        if key in row and pd.notna(row[key]):
            parts.append(f"{key.replace('_', ' ')}: {row[key]}")
    return ". ".join(parts)


def compose_neighborhood_text(row: pd.Series) -> str:
    return compose_property_text(row)


def compute_composite_market_score(row) -> float:
    # Simple placeholder aggregation; replace with weighted z-scores later
    vals = [
        row.get('zhvi'),
        row.get('zhvf_growth'),
        row.get('market_temp'),
        row.get('sales_now'),
    ]
    nums = [float(v) for v in vals if v is not None and pd.notna(v)]
    return float(sum(nums) / len(nums)) if nums else 0.0
