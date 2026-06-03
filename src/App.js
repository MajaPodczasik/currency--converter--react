import React, { useState } from 'react';
import './App/App.css';
import { Form } from './App/Form';
import { currencies } from './App/currencies';

const App = () => {
  const [result, setResult] = useState();

  const calculateResult = (sourceCurrency, targetCurrency, amount) => {
    const sourceRate = currencies
      .find(({ short }) => short === sourceCurrency)
      .rate;
    const targetRate = currencies
      .find(({ short }) => short === targetCurrency)
      .rate;

    const amountInPLN = amount * sourceRate;
    const targetAmount = amountInPLN / targetRate;

    setResult({
      sourceAmount: +amount,
      targetAmount,
      sourceCurrency,
      targetCurrency,
    });
  }

  return (
    <div className="app">
      <Form
        result={result}
        calculateResult={calculateResult}
      />
    </div>
  )
}

export default App
