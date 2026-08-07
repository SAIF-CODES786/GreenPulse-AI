import pandas as pd
import numpy as np

np.random.seed(42)

rows = 1000

temperature = np.random.randint(5, 46, rows)
humidity = np.random.randint(20, 101, rows)
windSpeed = np.random.randint(0, 41, rows)
pressure = np.random.randint(980, 1036, rows)
fogDensity = np.random.randint(0, 101, rows)

visibility = (
    15
    - (humidity * 0.05)
    - (fogDensity * 0.08)
    + (windSpeed * 0.03)
    + ((pressure - 1000) * 0.04)
    + ((temperature - 20) * 0.02)
)

visibility = np.clip(visibility, 0.5, 15)

df = pd.DataFrame({

    "temperature": temperature,
    "humidity": humidity,
    "windSpeed": windSpeed,
    "pressure": pressure,
    "fogDensity": fogDensity,
    "visibility": visibility.round(2)

})

df.to_csv("visibility_dataset.csv", index=False)

print("Dataset Generated Successfully")
print(df.head())