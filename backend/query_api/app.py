from flask import Flask, request, jsonify
import os
from dotenv import load_dotenv
import weaviate
from friendli import SyncFriendli

# Load environment variables
load_dotenv()

app = Flask(__name__)

# Setup FriendliAI
friendli = SyncFriendli(token=os.getenv("FRIENDLI_API_KEY"))

# Setup Weaviate
weaviate_client = weaviate.Client(
    url=os.getenv("WEAVIATE_CLUSTER_URL"),
    auth_client_secret=weaviate.AuthApiKey(api_key=os.getenv("WEAVIATE_API_KEY"))
)

@app.route("/chat", methods=["POST"])
def chat():
    # --- Step 1: Get user question ---
    data = request.get_json()
    user_question = data.get("message", "")

    if not user_question:
        return jsonify({"error": "Missing message"}), 400

    # --- Step 2: Embed the question ---
    embedding_response = friendli.serverless.embedding.create(
        model="thenlper/gte-large",
        input=[user_question]
    )
    query_embedding = embedding_response.data[0].embedding

    # --- Step 3: Retrieve from Weaviate ---
    results = weaviate_client.query.get("Property", [
        "geo_id", "score", "new_con_sales", "sales_now", "zhvf_growth", "text"
    ]) \
        .with_near_vector({"vector": query_embedding, "certainty": 0.7}) \
        .with_limit(5) \
        .do()

    properties = results["data"]["Get"].get("Property", [])
    
    if not properties:
        return jsonify({"answer": "No matching properties found."})

    # --- Step 4: Format context ---
    context = ""
    for prop in properties:
        geo_id = prop.get("geo_id", "Unknown geo_id")
        score = prop.get("score", "N/A")
        new_con_sales = prop.get("new_con_sales", "N/A")
        sales_now = prop.get("sales_now", "N/A")
        zhvf_growth = prop.get("zhvf_growth", "No zhvf_growth")
        text = ", ".join(prop.get("text", [])) if isinstance(prop.get("text"), list) else str(prop.get("text"))
        
        context += (
            f"geo_id: {geo_id}\n"
            f"text: {text_formatted}\n"
            f"new_con_sales: {new_con_sales}, sales_now: {sales_now}\n"
            f"zhvf_growth: {zhvf_growth}\n"
            f"score: {score}\n\n"
        )

    # --- Step 5: Construct prompt ---
    prompt = f"""You are a helpful real estate assistant.

Based on the user's request and the properties found, suggest the most suitable homes and explain why.

User Request:
{user_question}

Matching Properties:
{context}
"""

    # --- Step 6: Generate response from FriendliAI ---
    chat_response = friendli.serverless.chat.complete(
        model="meta-llama/Llama-4-Scout-17B-16E-Instruct",
        messages=[
            {"role": "system", "content": "You are a helpful assistant for real estate search."},
            {"role": "user", "content": prompt},
        ]
    )

    answer = chat_response.choices[0].message.content
    return jsonify({"answer": answer})

# Run the server
if __name__ == "__main__":
    app.run(debug=True)
