from typing import Any

def compute_livability_score(property: Any, neighborhood: Any, profile: Any) -> float:
    raise NotImplementedError

def fuse_scores(vector_score: float, keyword_score: float, livability_score: float) -> float:
    raise NotImplementedError
