import weaviate
from weaviate.classes.init import Auth
import os

# Best practice: store your credentials in environment variables
# Set WEAVIATE_URL to your cluster URL, e.g., "https://ez7a4jtksbe9ogujpzxxa.c0.us-west3.gcp.weaviate.cloud"
weaviate_url = os.environ["WEAVIATE_URL"]
weaviate_api_key = os.environ["WEAVIATE_API_KEY"]

# Connect to Weaviate Cloud
client = weaviate.connect_to_weaviate_cloud(
    cluster_url=weaviate_url,
    auth_credentials=Auth.api_key(weaviate_api_key),
)

print(client.is_ready())  # Should print: `True`

client.close()  # Free up resources