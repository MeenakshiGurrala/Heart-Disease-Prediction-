
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route('/predict', methods=['POST'])
def predict():
    data = request.json
    age = data.get('age', 0)
    cholesterol = data.get('cholesterol', 0)
    risk = "High Risk" if age > 50 and cholesterol > 240 else "Low Risk"
    return jsonify({"prediction": risk})

if __name__ == '__main__':
    app.run(debug=True)
