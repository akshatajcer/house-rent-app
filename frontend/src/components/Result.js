import React from 'react';

function Result({ prediction, onBack }) {
    return (
        <div className="page result">
            <h2>Predicted Rent</h2>
            <div className="result-box">₹{prediction}</div>
            <button onClick={onBack}>Predict Again</button>
        </div>
    );
}

export default Result;