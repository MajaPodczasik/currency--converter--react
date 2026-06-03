import React, { useState } from "react";
import { currencies } from "../currencies";
import { Result } from "./Result";
import "./style.css";

export const Form = ({ calculateResult, result }) => {
    const [sourceCurrency, setSourceCurrency] = useState(currencies[0].short);
    const [targetCurrency, setTargetCurrency] = useState(currencies[1].short);
    const [amount, setAmount] = useState("");

    const onSubmit = (event) => {
        event.preventDefault();
        calculateResult(sourceCurrency, targetCurrency, amount);
    }

    return (
        <form className="form" onSubmit={onSubmit}>
            <h1 className="form__header">
                Currency Calculator
            </h1>
            <p>
                <label>
                    <span className="form__labelText">
                        Amount:
                    </span>
                    <input
                        value={amount}
                        onChange={({ target }) => setAmount(target.value)}
                        placeholder="Enter amount"
                        className="form__field"
                        type="number"
                        requiredstep="0.01"
                    />    
                </label>
            </p>
            <p>
                <label>
                    <span className="form__labelText">
                         From:
                    </span>
                    <select
                    className="form__field"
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
                    </select>   
                </label>
            </p>
            <p>
                <label>
                    <span className="form__labelText">
                         To:
                    </span>
                    <select
                    className="form__field"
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
                    </select>   
                </label>
            </p>
            <p>
                <button className="form__button">Calculate!</button>
            </p>

            <p className="form__info">
                Exchange rates provided by European Central Bank
            </p>

            <Result result={result} />
        </form>
    );
};