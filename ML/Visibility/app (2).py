from flask import Flask, request, jsonify
import joblib
import pandas as pd

app = Flask(__name__)

# Load New Model
model = joblib.load("visibility_model.pkl")
scaler = joblib.load("visibility_scaler.pkl")


@app.route("/predict", methods=["POST"])
def predict():
    try:

        data = request.get_json()

        temperature = float(data["temperature"])
        humidity = float(data["humidity"])
        windSpeed = float(data["windSpeed"])
        pressure = float(data["pressure"])
        fogDensity = float(data["fogDensity"])

        input_data = pd.DataFrame([[
            temperature,
            humidity,
            windSpeed,
            pressure,
            fogDensity
        ]], columns=[
            "temperature",
            "humidity",
            "windSpeed",
            "pressure",
            "fogDensity"
        ])

        input_scaled = scaler.transform(input_data)

        visibility = round(float(model.predict(input_scaled)[0]), 2)

        if visibility >= 10:
            category = "Excellent"
            recommendation = "Visibility is excellent."

        elif visibility >= 6:
            category = "Good"
            recommendation = "Safe for driving."

        elif visibility >= 3:
            category = "Moderate"
            recommendation = "Drive carefully."

        else:
            category = "Poor"
            recommendation = "Avoid travelling unless necessary."

        return jsonify({
            "success": True,
            "prediction": {
                "result": visibility,
                "category": category,
                "recommendation": recommendation
            }
        })

    except Exception as e:
        return jsonify({
            "success": False,
            "message": str(e)
        })


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5001, debug=True)