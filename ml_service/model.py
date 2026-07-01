import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer # type: ignore
from sklearn.linear_model import LogisticRegression # type: ignore
from sklearn.pipeline import Pipeline # type: ignore
import joblib # type: ignore
import os
from preprocessing import clean_text

MODEL_PATH = "saved_model/sentiment_pipeline.pkl"

def train_model(csv_path):
    df = pd.read_csv(csv_path)
    # Dynamic detection: find column with most text-like data and column with 'sentiment' in name
    text_col = df.select_dtypes(include=['object']).columns[0]
    label_col = [c for c in df.columns if 'sentiment' in c.lower()][0]
    
    df = df.dropna(subset=[text_col, label_col])
    df[text_col] = df[text_col].apply(clean_text)
    
    pipeline = Pipeline([
        ('tfidf', TfidfVectorizer(max_features=5000)),
        ('clf', LogisticRegression(max_iter=1000))
    ])
    
    pipeline.fit(df[text_col], df[label_col])
    
    os.makedirs("saved_model", exist_ok=True)
    joblib.dump(pipeline, MODEL_PATH)
    return {"status": "success", "accuracy": pipeline.score(df[text_col], df[label_col])}

def predict_sentiment(text):
    if not os.path.exists(MODEL_PATH):
        return "neutral"
    model = joblib.load(MODEL_PATH)
    prediction = model.predict([clean_text(text)])[0]
    return prediction