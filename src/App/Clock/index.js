import React, { useState, useEffect } from "react";
import { ClockWrapper } from "./styled";
import useCurrentDate from "../../hooks/useCurrentDate";


const formatDate = (date) => date.toLocaleString(undefined, {
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    day: "numeric",
    month: "long"
});


export const Clock = () => {
    const date = useCurrentDate();

    return (
        <ClockWrapper>
            {formatDate(date)}
        </ClockWrapper>
    )
};