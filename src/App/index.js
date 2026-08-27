import React, { useState } from "react";
import { AppWrapper } from './styled';
import { Form } from './Form';
import { currencies } from './currencies';

function App() {

    const [result, setResult] = useState();

    const calculateResult = (currency, amount) => {
        const rate = currencies
            .find(({ short }) => short === currency)
            .rate;

        setResult({
            sourceAmount: +amount,
            targetAmount: amount / rate,
            currency,
        });
    }

    return (
        <AppWrapper>
            <Form
            result={result}
            calculateResult={calculateResult}
            />
        </AppWrapper>
    );
}

export default App;