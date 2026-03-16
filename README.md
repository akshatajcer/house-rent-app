# House Rent Prediction Website

A full-stack web application that predicts house rent prices using machine learning.

## Setup Instructions

### Backend Setup
1. Navigate to backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Start the Flask server:
   ```bash
   python app.py
   ```
   Server will run on http://localhost:5000

### Frontend Setup
1. Navigate to frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the React app:
   ```bash
   npm start
   ```
   App will run on http://localhost:3000

### Model Training
If you want to retrain the model:
1. Run the training script:
   ```bash
   python train_model.py
   ```
2. This will create/update `house_rent_model.pkl`

## Usage
1. Start both backend and frontend servers
2. Open http://localhost:3000 in your browser
3. Enter house details to predict rent

## Features
- Predicts house rent based on BHK, size, bathrooms, area type, city, furnishing status, and tenant preference
- Uses Linear Regression model
- Responsive React frontend
- RESTful API backend
