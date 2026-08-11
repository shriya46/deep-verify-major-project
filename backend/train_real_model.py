import os
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB
import joblib

def create_synthetic_dataset():
    # Fallback dataset if internet/datasets package fails
    data = [
        ("The Supreme Court ruled today on the new environmental regulations.", 0),
        ("Narendra Modi is the current Prime Minister of India.", 0),
        ("NASA successfully launched the Artemis rocket to the moon.", 0),
        ("Shocking truth revealed! The moon landing was a total hoax filmed in a Hollywood basement.", 1),
        ("BREAKING: EVM hack confirmed by secret whistleblower, millions of fake votes found!", 1),
        ("Aliens secretly tracking citizens using mandatory microchips in vaccines.", 1),
    ]
    expanded_data = []
    for _ in range(50): 
        expanded_data.extend(data)
    return pd.DataFrame(expanded_data, columns=['text', 'label'])

def load_liar_dataset():
    print("Connecting to HuggingFace to download the massive LIAR Dataset (12,836 real-world statements)...")
    try:
        from datasets import load_dataset
        dataset = load_dataset("liar")
        
        df = pd.DataFrame(dataset['train'])
        
        # LIAR labels: 0=pants-fire, 1=false, 2=barely-true, 3=half-true, 4=mostly-true, 5=true
        # Map to our binary system: 0 (REAL), 1 (FAKE)
        def map_label(label_int):
            if label_int in [0, 1, 2]:
                return 1 # FAKE
            else:
                return 0 # REAL
                
        df['binary_label'] = df['label'].apply(map_label)
        print("Successfully mapped LIAR dataset to Real/Fake labels.")
        return df[['statement', 'binary_label']].rename(columns={'statement': 'text', 'binary_label': 'label'})
        
    except Exception as e:
        print(f"Dataset download failed or package missing: {str(e)}")
        print("Falling back to synthetic dataset.")
        return create_synthetic_dataset()

def train_and_save_model():
    print("Initializing FakeNewsNet / LIAR Text Training Module...")
    df = load_liar_dataset()
    
    print(f"Training TF-IDF Vectorizer on {len(df)} news statements...")
    vectorizer = TfidfVectorizer(stop_words='english', max_features=10000)
    X = vectorizer.fit_transform(df['text'])
    y = df['label']
    
    print("Training Multinomial Naive Bayes Classifier...")
    classifier = MultinomialNB()
    classifier.fit(X, y)
    
    base_dir = os.path.dirname(os.path.abspath(__file__))
    ai_models_dir = os.path.join(os.path.dirname(base_dir), 'ai_models')
    os.makedirs(ai_models_dir, exist_ok=True)
    
    vec_path = os.path.join(ai_models_dir, 'news_vectorizer.joblib')
    clf_path = os.path.join(ai_models_dir, 'news_classifier.joblib')
    
    joblib.dump(vectorizer, vec_path)
    joblib.dump(classifier, clf_path)
    
    print(f"Model training complete.")
    print(f"Vectorizer saved to: {vec_path}")
    print(f"Classifier saved to: {clf_path}")

if __name__ == "__main__":
    train_and_save_model()
