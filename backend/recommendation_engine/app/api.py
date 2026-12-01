from fastapi import FastAPI

app = FastAPI(title="AI Realtor API")

@app.get("/health")
def health():
    return {"status": "ok"}
