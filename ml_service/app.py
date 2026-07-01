from fastapi import FastAPI, HTTPException # type: ignore
from pydantic import BaseModel # type: ignore
from model import train_model, predict_sentiment
from typing import List
import os

app = FastAPI()

class TextRequest(BaseModel):
    text: str

class BatchTextRequest(BaseModel):
    texts: List[str]

@app.post("/train")
async def train():
    # Expecting training.csv in root of ml-service
    if not os.path.exists("training.csv"):
        raise HTTPException(status_code=400, detail="training.csv not found")
    return train_model("training.csv")

@app.post("/predict")
async def predict(request: TextRequest):
    sentiment = predict_sentiment(request.text)
    # Simple summary: first 20 words
    summary = " ".join(request.text.split()[:20]) + "..."
    return {"sentiment": sentiment, "summary": summary}

@app.post("/predict-batch")
async def predict_batch(request: BatchTextRequest):
    texts = [text.strip() for text in request.texts if text.strip()]
    if not texts:
        raise HTTPException(status_code=400, detail="texts must include at least one non-empty item")

    results = []
    for text in texts:
        sentiment = predict_sentiment(text)
        summary = " ".join(text.split()[:20]) + "..."
        results.append({"text": text, "sentiment": sentiment, "summary": summary})

    return {"count": len(results), "results": results}
