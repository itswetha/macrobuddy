from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from data_structures import MacroBuddyDSA
import os

app = Flask(__name__, static_folder='frontend/build', static_url_path='/')
CORS(app, origins=["http://localhost:5173"])


macrobuddy = MacroBuddyDSA()

# ---------- HOME ---------- #
@app.route('/')
def home():
    return "✅ MacroBuddy Backend Running"

# ---------- LOGIN & REGISTER ---------- #
@app.route('/register', methods=['POST'])
def register():
    data = request.json
    res = macrobuddy.register(data['username'], data['password'])
    if res.lower() == "registration successful":
        return jsonify({"message": res}), 200
    else:
        return jsonify({"message": res}), 400

@app.route('/login', methods=['POST'])
def login():
    data = request.json
    res = macrobuddy.login(data['username'], data['password'])
    if res.lower() == "login successful":
        return jsonify({"message": res}), 200
    else:
        return jsonify({"message": res}), 401

# ---------- MEAL LOGGING ---------- #
@app.route('/logmeal', methods=['POST'])
def log_meal():
    data = request.json
    res = macrobuddy.log_meal(data['food'], data['grams'])
    return jsonify({"message": res})

@app.route('/totals', methods=['GET'])
def totals():
    return jsonify(macrobuddy.total_macros())

# ---------- SUGGESTIONS ---------- #
@app.route('/suggest', methods=['POST'])
def suggest():
    data = request.json
    res = macrobuddy.suggest_foods(data['target'])
    return jsonify({"suggestions": res})

# ---------- STREAKS ---------- #
@app.route('/streak', methods=['POST'])
def streak():
    data = request.json
    macrobuddy.add_daily_score(data['score'])
    return jsonify({"streak": macrobuddy.current_streak()})

# ---------- Serve React build (for deployment) ---------- #
@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def serve(path):
    if path != "" and os.path.exists(os.path.join(app.static_folder, path)):
        return send_from_directory(app.static_folder, path)
    else:
        return send_from_directory(app.static_folder, 'index.html')

if __name__ == '__main__':
    app.run(debug=True)
