from flask_sqlalchemy import SQLAlchemy
from datetime import datetime

db = SQLAlchemy()

class VerificationRequest(db.Model):
    __tablename__ = 'verification_requests'
    
    id = db.Column(db.Integer, primary_key=True)
    request_type = db.Column(db.String(50), nullable=False) # 'fake_news' or 'deepfake'
    content_snippet = db.Column(db.String(255)) # The text snippet or filename
    confidence_score = db.Column(db.Float, nullable=False)
    is_fake = db.Column(db.Boolean, nullable=False)
    timestamp = db.Column(db.DateTime, default=datetime.utcnow)
