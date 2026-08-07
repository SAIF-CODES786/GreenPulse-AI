import pandas as pd
import numpy as np
from prophet import Prophet
import joblib

def train_prophet_model(data_path):
    # Load the data
    aqi_data = pd.read_csv(data_path, sep=";")

    # Drop last two columns as they are empty
    df_1 = aqi_data.iloc[:, :-2]
    # Drop rows where 'Date' is NaN (these are usually empty rows at the end)
    df = df_1.dropna(subset=['Date'])

    # Replace -200 with NaN
    df = df.replace(-200, np.nan)

    # Initialize date_time DataFrame
    date_time = pd.DataFrame()

    # Combine 'Date' and 'Time' columns into a new 'ds' column and convert to datetime
    # Ensure 'Time' format handles the period as a separator (e.g., 18.00.00)
    date_time['ds'] = df['Date'].astype(str) + ' ' + df['Time'].astype(str)
    date_time['ds'] = pd.to_datetime(date_time['ds'], format='%d/%m/%Y %H.%M.%S')

    # Extract 'RH' for target variable 'y'
    # Replace comma with dot and convert to float
    date_time['y'] = df['RH'].astype(str).str.replace(',', '.').astype(float)

    # Handle remaining NaN values if any (e.g., fill with forward fill or mean)
    # For simplicity, let's drop rows with NaN in 'y' for training
    date_time.dropna(subset=['y'], inplace=True)

    # Initialize and fit the Prophet model
    model = Prophet()
    model.fit(date_time)

    # Save the trained model
    joblib.dump(model, 'prophet_model.pkl')
    print("Prophet model saved successfully as 'prophet_model.pkl'")

if __name__ == '__main__':
    # Specify your data file path here
    # Make sure 'AirQualityUCI[1].csv' is in the same directory as model.py 
    # or provide the full path.
    train_prophet_model('AirQualityUCI[1].csv')
