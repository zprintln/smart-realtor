from pathlib import Path
import pandas as pd

from data_ingestion.zillow_catalog import get_catalog
from data_ingestion.normalize_zillow import normalize_dataset, join_market_metrics
from data_ingestion.features import compose_property_text, compute_composite_market_score
from data_ingestion.embeddings import embed_texts


def run(model: str = "text-embedding-3-large"):
    base_dir = Path(__file__).resolve().parents[1]
    project_root = base_dir.parent
    catalog = get_catalog()

    # Normalize each dataset
    frames = {}
    for key, spec in catalog.items():
        path = (base_dir / 'data_ingestion' / spec.path).resolve()
        df = normalize_dataset(path, spec)
        frames[key] = df

    metrics = join_market_metrics(frames)
    metrics["text"] = metrics.apply(compose_property_text, axis=1)
    metrics["composite_score"] = metrics.apply(compute_composite_market_score, axis=1)

    # Embed descriptive text
    vectors = embed_texts(metrics["text"].tolist(), model=model)
    metrics["vector"] = vectors

    out_dir = base_dir / 'data' / 'processed'
    out_dir.mkdir(parents=True, exist_ok=True)
    metrics.to_parquet(out_dir / 'metro_metrics_with_embeddings.parquet')


if __name__ == "__main__":
    run()
