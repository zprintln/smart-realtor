from dataclasses import dataclass
from typing import Dict, Optional

@dataclass
class DatasetSpec:
    name: str
    path: str
    id_columns: tuple[str, ...]
    date_column: Optional[str] = None
    value_columns: tuple[str, ...] = ()


def get_catalog() -> Dict[str, DatasetSpec]:
    base = "../../"  # relative to ai-realtor/data_ingestion/, points to project root
    return {
        "zhvi": DatasetSpec(
            name="Metro_zhvi_uc_sfrcondo_tier_0.33_0.67_sm_sa_month",
            path=base + "Metro_zhvi_uc_sfrcondo_tier_0.33_0.67_sm_sa_month.csv",
            id_columns=("RegionID", "RegionName", "SizeRank", "StateName"),
        ),
        "zhvf_growth": DatasetSpec(
            name="Metro_zhvf_growth_uc_sfrcondo_tier_0.33_0.67_sm_sa_month",
            path=base + "Metro_zhvf_growth_uc_sfrcondo_tier_0.33_0.67_sm_sa_month.csv",
            id_columns=("RegionID", "RegionName", "SizeRank", "StateName"),
        ),
        "inventory": DatasetSpec(
            name="Metro_invt_fs_uc_sfrcondo_sm_month",
            path=base + "Metro_invt_fs_uc_sfrcondo_sm_month.csv",
            id_columns=("RegionID", "RegionName", "SizeRank", "StateName"),
        ),
        "market_temp": DatasetSpec(
            name="Metro_market_temp_index_uc_sfrcondo_month",
            path=base + "Metro_market_temp_index_uc_sfrcondo_month.csv",
            id_columns=("RegionID", "RegionName", "SizeRank", "StateName"),
        ),
        "mean_doz_pending": DatasetSpec(
            name="Metro_mean_doz_pending_uc_sfrcondo_sm_month",
            path=base + "Metro_mean_doz_pending_uc_sfrcondo_sm_month.csv",
            id_columns=("RegionID", "RegionName", "SizeRank", "StateName"),
        ),
        "new_con_sales": DatasetSpec(
            name="Metro_new_con_sales_count_raw_uc_sfrcondo_month",
            path=base + "Metro_new_con_sales_count_raw_uc_sfrcondo_month.csv",
            id_columns=("RegionID", "RegionName", "SizeRank", "StateName"),
        ),
        "income_needed": DatasetSpec(
            name="Metro_new_homeowner_income_needed_downpayment_0.20_uc_sfrcondo_tier_0.33_0.67_sm_sa_month",
            path=base + "Metro_new_homeowner_income_needed_downpayment_0.20_uc_sfrcondo_tier_0.33_0.67_sm_sa_month.csv",
            id_columns=("RegionID", "RegionName", "SizeRank", "StateName"),
        ),
        "sales_now": DatasetSpec(
            name="Metro_sales_count_now_uc_sfrcondo_month",
            path=base + "Metro_sales_count_now_uc_sfrcondo_month.csv",
            id_columns=("RegionID", "RegionName", "SizeRank", "StateName"),
        ),
    }


def get_dataset_spec(name: str) -> DatasetSpec:
    cat = get_catalog()
    if name not in cat:
        raise KeyError(name)
    return cat[name]
