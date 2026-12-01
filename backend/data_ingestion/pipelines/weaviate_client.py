import os
import weaviate
from weaviate.classes.init import Auth


def get_client():
    url = os.environ.get("WEAVIATE_URL")
    key = os.environ.get("WEAVIATE_API_KEY")
    if not url or not key:
        raise RuntimeError("Missing WEAVIATE_URL or WEAVIATE_API_KEY")
    return weaviate.connect_to_weaviate_cloud(
        cluster_url=url,
        auth_credentials=Auth.api_key(key),
    )


def is_ready(client) -> bool:
    return bool(client.is_ready())
