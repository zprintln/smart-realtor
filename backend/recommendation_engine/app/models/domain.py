from pydantic import BaseModel
from typing import Optional

class Property(BaseModel):
    id: str
    address: str
    city: str
    state: str
    zip: str
    price: Optional[float] = None
    beds: Optional[int] = None
    baths: Optional[float] = None
    sqft: Optional[int] = None
    property_type: Optional[str] = None

class Neighborhood(BaseModel):
    id: str
    name: str
    geo_id: str

class MarketMetric(BaseModel):
    id: str
    geo_id: str
    period_month: str

class SearchResult(BaseModel):
    property_id: str
    score: float
    explanation: str | None = None
