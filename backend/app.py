from flask import Flask, request, jsonify
import pickle
import pandas as pd
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Allow React frontend to call Flask API

model = pickle.load(open('house_rent_model.pkl', 'rb'))

model_features = model.feature_names_in_  # columns from training

@app.route('/predict', methods=['POST'])
def predict():
    data = request.json
    bhk = int(data['bhk'])
    size = float(data['size'])
    bathroom = int(data['bathrooms'])
    area_type = data['area_type']
    city = data['city']
    furnishing = data['furnishing']
    tenant = data['tenant']

    input_df = pd.DataFrame([[bhk, size, bathroom, area_type, city, furnishing, tenant]],
                            columns=['BHK','Size','Bathroom','Area Type','City','Furnishing Status','Tenant Preferred'])
    
    input_df = pd.get_dummies(input_df,
                              columns=['Area Type','City','Furnishing Status','Tenant Preferred'],
                              drop_first=True)
    
    input_df = input_df.reindex(columns=model_features, fill_value=0)
    prediction = model.predict(input_df)[0]
    
    return jsonify({'prediction': round(prediction, 2)})

if __name__ == "__main__":
    app.run(debug=True)