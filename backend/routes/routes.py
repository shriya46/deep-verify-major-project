from flask import Blueprint, jsonify, request
from models.fake_news import analyze_fake_news
from models.deepfake_image import analyze_image

routes_bp = Blueprint('routes_bp', __name__)

@routes_bp.route('/', methods=['GET'])
def index():
    return jsonify({"message": "Welcome to Deep-Verify API"})
