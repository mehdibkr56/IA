import pickle

# Charger le modèle
with open("car_price_model.pkl", "rb") as f:
    model = pickle.load(f)

# Exemple de voiture à tester
# year, mileage, seats
car = [[2022, 12000, 5]]

# Prédiction du prix
predicted_price = model.predict(car)

print("💰 Prix prédit par le modèle IA :", predicted_price[0])
