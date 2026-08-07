from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import pandas as pd
from prophet import Prophet # Prophet क्लास को आयात करना आवश्यक है

app = Flask(__name__)
CORS(app)

# Prophet मॉडल को लोड करें
# सुनिश्चित करें कि prophet_model.pkl फ़ाइल उसी निर्देशिका में है जहाँ app.py चल रही है
try:
    model = joblib.load('prophet_model.pkl')
    print("Prophet model loaded successfully.")
except FileNotFoundError:
    print("Error: 'prophet_model.pkl' not found. Please ensure the model file is in the correct directory.")
    model = None

def predict_aqi(dates_list):
    """
    दिए गए तिथियों के लिए AQI (सापेक्ष आर्द्रता) का पूर्वानुमान लगाता है।

    Args:
        dates_list (list): तिथियों की एक सूची (जैसे ['2005-04-05 00:00:00', '2005-04-05 01:00:00'])
                           प्रत्येक तिथि को 'YYYY-MM-DD HH:MM:SS' प्रारूप में होना चाहिए।

    Returns:
        pandas.DataFrame: 'ds' और 'yhat' (पूर्वानुमानित मान) कॉलम के साथ एक DataFrame।
    """
    if model is None:
        return pd.DataFrame(columns=['ds', 'yhat'])

    # Prophet द्वारा अपेक्षित प्रारूप में डेटाफ़्रेम बनाएँ
    future_df = pd.DataFrame({'ds': dates_list})
    future_df['ds'] = pd.to_datetime(future_df['ds'])

    # भविष्यवाणियाँ करें
    forecast = model.predict(future_df)

    return forecast[['ds', 'yhat', 'yhat_lower', 'yhat_upper']]


@app.route("/predict", methods=["POST"])
def predict():

    if model is None:
        return jsonify({
            "success": False,
            "message": "Model not loaded"
        }), 500

    try:
        data = request.get_json()

        date = data.get("date")

        prediction = predict_aqi([date])

        result = prediction.iloc[0]

        return jsonify({
            "success": True,
            "date": str(result["ds"]),
            "aqi": float(result["yhat"]),
            "lower": float(result["yhat_lower"]),
            "upper": float(result["yhat_upper"])
        })

    except Exception as e:
        return jsonify({
            "success": False,
            "message": str(e)
        }), 500

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
    # भविष्यवाणियाँ करने के लिए कुछ उदाहरण तिथियाँ
    

    
