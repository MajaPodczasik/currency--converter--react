import React from "react";
import "./style.css";

export const Result = ({ result }) => (
    <p className="result">
        {result !== undefined && (
            <>
                {result.sourceAmount.toFixed(2)}&nbsp;{result.sourceCurrency}&nbsp;=&nbsp;
                {" "}
                <strong>
                    {result.targetAmount.toFixed(2)}&nbsp;{result.targetCurrency}
                </strong>
            </>
        )}    
    </p>
);