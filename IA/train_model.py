import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
import pickle

# -----------------------------
# 1. Fake dataset (training data)
# -----------------------------
data = {
    "year": [2018, 2020, 2015, 2022, 2019, 2017, 2021, 2016],
    "mileage": [40000, 20000, 80000, 10000, 30000, 70000, 15000, 90000],
    "seats": [5, 5, 4, 7, 5, 4, 5, 4],
    "price_per_day": [40, 60, 25, 90, 55, 30, 75, 20]
}

df = pd.DataFrame(data)

# -----------------------------
# 2. Features / Target
# -----------------------------
X = df[["year", "mileage", "seats"]]
y = df["price_per_day"]

# -----------------------------
# 3. Train/Test split
# -----------------------------
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)

# -----------------------------
# 4. Train model
# -----------------------------
model = LinearRegression()
model.fit(X_train, y_train)

# -----------------------------
# 5. Save model
# -----------------------------
with open("car_price_model.pkl", "wb") as f:
    pickle.dump(model, f)

print("✅ Model trained and saved as car_price_model.pkl")
