import os
from flask import Flask, jsonify
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from routes.verify import verify_bp

app = Flask(__name__)
CORS(app)

from models.database import db

# Database Configuration
basedir = os.path.abspath(os.path.dirname(__file__))
db_dir = os.path.join(os.path.dirname(basedir), 'database')
os.makedirs(db_dir, exist_ok=True)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///' + os.path.join(db_dir, 'history.db')
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db.init_app(app)

# Create database tables
with app.app_context():
    db.create_all()

# Register Blueprints
app.register_blueprint(verify_bp, url_prefix='/api/verify')

@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({"status": "ok", "message": "Deep-Verify Backend is running with DB!"})

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
