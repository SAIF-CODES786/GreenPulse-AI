
# Visibility Model Documentation

This document describes the Visibility Prediction Model, which classifies visibility conditions based on environmental factors.

## Model Overview
- **Type**: Random Forest Classifier
- **Purpose**: Predicts visibility as 'Safe', 'Risky', or 'Unreliable'.
- **Features**: Light type (LED, Halogen, Xenon), particle density, humidity, and distance.

## Training Details
- **Libraries**: pandas, numpy, scikit-learn, joblib
- **Data Preprocessing**:
    - Missing values imputed using median strategy.
    - Categorical 'light_type' encoded using `LabelEncoder`.
    - Features scaled using `StandardScaler`.
- **Model Parameters**: `n_estimators=100`, `max_depth=10`, `random_state=42`
- **Performance**: Achieved an accuracy of 1.0 on the test set, though the dataset is small and this may not generalize.

## Usage
To use this model, load `visibility_model.pkl`, `visibility_scaler.pkl`, and `label_encoder.pkl`. Then, preprocess new data using the loaded scaler and label encoder before making predictions.

### Example Prediction Code:
```python
import joblib
import pandas as pd

# Load artifacts
model = joblib.load("visibility_model.pkl")
scaler = joblib.load("visibility_scaler.pkl")
le = joblib.load("label_encoder.pkl")

# Prepare new data
light_type = "LED"
particle_density = 50
humidity = 60
distance = 100

# Encode light_type using the loaded LabelEncoder
light_type_encoded = le.transform([light_type])[0]

# Create DataFrame
new_data = pd.DataFrame([[light_type_encoded, particle_density, humidity, distance]],
                        columns=['light_type', 'particle_density', 'humidity', 'distance'])

# Scale data
new_data_scaled = scaler.transform(new_data)

# Predict
prediction_label_encoded = model.predict(new_data_scaled)

# Decode prediction back to original label
predicted_visibility = le.inverse_transform(prediction_label_encoded)[0]

print(f"Predicted Visibility: {predicted_visibility}")
```
