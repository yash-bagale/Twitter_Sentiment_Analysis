from fastapi import FastAPI, HTTPException # type: ignore
from pydantic import BaseModel # type: ignore
from model import train_model, predict_sentiment
import os

app = FastAPI()

class TextRequest(BaseModel):
    text: str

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