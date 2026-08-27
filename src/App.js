import React, { useState } from 'react';
import { AppContainer } from './App/appStyled';
import { Form } from './App/Form';
import { currencies } from './App/currencies';
import { Clock } from "./App/Clock";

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
    <AppContainer>
      <Clock/>
      <Form
        result={result}
        calculateResult={calculateResult}
      />
    </AppContainer>
  )
}

export default App
