import pandas as pd
import joblib

from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import r2_score

# Load dataset
df = pd.read_csv("visibility_dataset.csv")

# Features
X = df[[
    "temperature",
    "humidity",
    "windSpeed",
    "pressure",
    "fogDensity"
]]

# Target
y = df["visibility"]

# Split
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)

# Scale
scaler = StandardScaler()

X_train = scaler.fit_transform(X_train)
X_test = scaler.transform(X_test)

# Model
model = RandomForestRegressor(
    n_estimators=200,
    random_state=42
)

model.fit(X_train, y_train)

# Prediction
pred = model.predict(X_test)

print("R2 Score :", r2_score(y_test, pred))

# Save files
joblib.dump(model, "visibility_model.pkl")
joblib.dump(scaler, "visibility_scaler.pkl")

print("Model Saved Successfully")