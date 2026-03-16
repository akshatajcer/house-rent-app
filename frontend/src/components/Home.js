import React from 'react';

function Home({ onNext }) {
    return (
        <div className="page home">
            <h1>🏠 House Rent Prediction</h1>
            <p>Predict your house rent easily!</p>
            <button onClick={onNext} className="btn">Predict Rent</button>
        </div>
    );
}

export default Home;