import React from "react";
import { ResultWrapper } from "./styled";

export const Result = ({ result }) => (
    <ResultWrapper>
        {result !== undefined && (
            <>
                {result.sourceAmount.toFixed(2)}&nbsp;{result.sourceCurrency}&nbsp;=&nbsp;
                {" "}
                <strong>
                    {result.targetAmount.toFixed(2)}&nbsp;{result.targetCurrency}
                </strong>
            </>
        )}    
    </ResultWrapper>
);