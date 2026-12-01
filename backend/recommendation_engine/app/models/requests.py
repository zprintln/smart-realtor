from pydantic import BaseModel
from typing import Optional, List, Dict

class ProfileRequest(BaseModel):
    budget_min: Optional[int] = None
    budget_max: Optional[int] = None
    beds: Optional[int] = None
    baths: Optional[int] = None
    must_haves: List[str] = []
    nice_to_haves: List[str] = []
    commute_to: Optional[str] = None
    lifestyle_weights: Dict[str, float] = {}

class SearchRequest(BaseModel):
    query: Optional[str] = None
    k: int = 5
    filters: Dict[str, str] | None = None
