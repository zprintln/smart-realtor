from typing import Iterable


def upsert_properties(client, df) -> None:
    raise NotImplementedError


def upsert_neighborhoods(client, df) -> None:
    raise NotImplementedError


def upsert_market_metrics(client, df) -> None:
    raise NotImplementedError


def link_properties_to_neighborhoods(client) -> None:
    raise NotImplementedError


def batcher(objects: Iterable[dict], class_name: str, vector_key: str | None):
    raise NotImplementedError
