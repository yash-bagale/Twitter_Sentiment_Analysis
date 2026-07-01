import pandas as pd
from sklearn.model_selection import train_test_split # type: ignore
from sklearn.feature_extraction.text import TfidfVectorizer # type: ignore
from sklearn.linear_model import LogisticRegression # type: ignore
import pickle

# Load dataset (your uploaded CSV)
df = pd.read_csv("twitter_training.csv")

# Assuming CSV has columns: 'comment', 'sentiment'
X = df['comment']
y = df['sentiment']

# Split dataset
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# TF-IDF vectorizer
vectorizer = TfidfVectorizer(max_features=5000)
X_train_vect = vectorizer.fit_transform(X_train)

# Train logistic regression
model = LogisticRegression(max_iter=1000)
model.fit(X_train_vect, y_train)

# Save model & vectorizer
with open("saved_model/sentiment_model.pkl", "wb") as f:
    pickle.dump((vectorizer, model), f)

print("Model trained and saved successfully!")



