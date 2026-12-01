from typing import Any

def tool_search_properties(profile: Any, query: str | None = None):
    raise NotImplementedError

def tool_explain_property(property_id: str, profile: Any) -> str:
    raise NotImplementedError

def tool_schedule_tour(property_id: str, contact: dict) -> dict:
    raise NotImplementedError

def tool_financing_options(property_id: str, profile: Any) -> str:
    raise NotImplementedError
