from pydantic import BaseModel

class UserPreferences(BaseModel):
    budget_min: int | None = None
    budget_max: int | None = None
    beds: int | None = None
    baths: int | None = None
    must_haves: list[str] = []
    nice_to_haves: list[str] = []
    commute_to: str | None = None
    lifestyle_weights: dict = {}

def build_user_profile(payload: dict) -> UserPreferences:
    return UserPreferences(**payload)

def validate_budget_and_filters(profile: UserPreferences) -> None:
    return None
