import React, { useState } from 'react';
import './App.css';
import Home from './components/Home';
import Form from './components/Form';
import Result from './components/Result';

function App() {
  const [page, setPage] = useState('home');
  const [prediction, setPrediction] = useState(null);

  return (
    <div className="App">
      {page === 'home' && <Home onNext={() => setPage('form')} />}
      {page === 'form' && <Form onPredict={(pred) => { setPrediction(pred); setPage('result'); }} />}
      {page === 'result' && <Result prediction={prediction} onBack={() => setPage('home')} />}
    </div>
  );
}

export default App;