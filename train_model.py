import pandas as pd
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error, r2_score
import pickle

# Load the dataset
data = pd.read_csv("House_Rent_Dataset.csv")

# Drop unnecessary columns
data = data.drop(['Posted On'], axis=1)

# Convert categorical columns to numeric using get_dummies
data = pd.get_dummies(data, columns=['Area Type','City','Furnishing Status','Tenant Preferred'], drop_first=True)

# Split features and target
X = data.drop('Rent', axis=1)
y = data['Rent']

# Split train and test
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Train model
model = LinearRegression()
model.fit(X_train, y_train)

# Predict on test set
y_pred = model.predict(X_test)

# Show accuracy metrics
mae = mean_absolute_error(y_test, y_pred)
r2 = r2_score(y_test, y_pred)
print(f"Model trained. Mean Absolute Error: {mae:.2f}")
print(f"Model R² score (accuracy): {r2:.4f}")

# Save the model
with open("house_rent_model.pkl", "wb") as f:
    pickle.dump(model, f)

# Take user input
def user_input():
    bhk = int(input("Enter BHK: "))
    size = float(input("Enter Size (sqft): "))
    area_type = input("Enter Area Type (Super Area / Carpet Area / Built-up Area): ")
    city = input("Enter City: ")
    furnishing = input("Enter Furnishing Status (Unfurnished / Semi-Furnished / Furnished): ")
    tenant = input("Enter Tenant Preferred (Bachelors / Family / Bachelors/Family): ")
    bathroom = int(input("Enter number of Bathrooms: "))
    
    # Create DataFrame from input
    df = pd.DataFrame([[bhk, size, bathroom, area_type, city, furnishing, tenant]],
                      columns=['BHK', 'Size', 'Bathroom','Area Type','City','Furnishing Status','Tenant Preferred'])
    
    # Convert categorical same way as training
    df = pd.get_dummies(df, columns=['Area Type','City','Furnishing Status','Tenant Preferred'], drop_first=True)
    
    # Align input columns with training columns
    df = df.reindex(columns=X.columns, fill_value=0)
    
    # Predict
    prediction = model.predict(df)
    print(f"Predicted Rent: ₹{prediction[0]:.2f}")

# Example usage
user_input()