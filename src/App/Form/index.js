import React, { useState } from "react";
import { currencies } from "../currencies";
import { Result } from "./Result";
import {
    FormWrapper,
    FormHeader,
    LabelText,
    FormField,
    FormSelect,
    FormButton,
    FormInfo,
} from "./styled";

export const Form = ({ calculateResult, result }) => {
    const [sourceCurrency, setSourceCurrency] = useState(currencies[0].short);
    const [targetCurrency, setTargetCurrency] = useState(currencies[1].short);
    const [amount, setAmount] = useState("");

    const onSubmit = (event) => {
        event.preventDefault();
        calculateResult(sourceCurrency, targetCurrency, amount);
    }

    return (
        <FormWrapper onSubmit={onSubmit}>
            <FormHeader>
                Currency Calculator
            </FormHeader>
            <p>
                <label>
                    <LabelText>
                        Amount:
                    </LabelText>
                    <FormField
                        value={amount}
                        onChange={({ target }) => setAmount(target.value)}
                        placeholder="Enter amount"
                        type="number"
                        step="0.01"
                    />    
                </label>
            </p>
            <p>
                <label>
                    <LabelText>
                         From:
                    </LabelText>
                    <FormSelect
                    value={sourceCurrency}
                    onChange={({ target }) => setSourceCurrency(target.value)}
                    >
                        {currencies.map((currency) => (
                            <option
                            key={currency.short}
                            value={currency.short}
                        >
                            {currency.name}
                        </option>    
                        ))}
                    </FormSelect>   
                </label>
            </p>
            <p>
                <label>
                    <LabelText>
                         To:
                    </LabelText>
                    <FormSelect
                    value={targetCurrency}
                    onChange={({ target }) => setTargetCurrency(target.value)}
                    >
                        {currencies.map((currency) => (
                            <option
                            key={currency.short}
                            value={currency.short}
                        >
                            {currency.name}
                        </option>    
                        ))}
                    </FormSelect>   
                </label>
            </p>
            <p>
                <FormButton>Calculate!</FormButton>
            </p>

            <FormInfo>
                Exchange rates provided by European Central Bank
            </FormInfo>

            <Result result={result} />
        </FormWrapper>
    );
};