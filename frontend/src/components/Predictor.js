import React, { useState } from 'react';
import axios from 'axios';

function Predictor() {
  const [age, setAge] = useState('');
  const [chol, setChol] = useState('');
  const [result, setResult] = useState(null);

  const submit = async () => {
    try {
      const res = await axios.post('http://localhost:5000/predict', {
        age: Number(age),
        cholesterol: Number(chol)
      });
      setResult(res.data.prediction);
    } catch (err) {
      setResult('Error connecting to backend');
    }
  };

  return (
    <div className="card">
      <input
        type="number"
        placeholder="Age"
        value={age}
        onChange={e => setAge(e.target.value)}
      />
      <input
        type="number"
        placeholder="Cholesterol"
        value={chol}
        onChange={e => setChol(e.target.value)}
      />
      <button onClick={submit}>Predict</button>
      {result && (
        <p style={{ marginTop: '15px', fontSize: '18px' }}>
          Prediction: <b>{result}</b>
        </p>
      )}
    </div>
  );
}

export default Predictor;
