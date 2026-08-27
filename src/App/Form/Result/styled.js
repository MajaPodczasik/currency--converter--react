import styled from "styled-components";

export const ResultWrapper = styled.p`
    color: ${props => props.theme.color.primary};
    text-align: center;
    font-size: 20px;
    font-weight: 600;
    margin-top: 30px;
    padding: 20px;
    background: ${props => props.theme.color.resultBg};
    border-radius: 12px;
    border-left: 4px solid ${props => props.theme.color.resultBorder};
    letter-spacing: 0.3px;
    box-shadow: 0 4px 12px rgba(30, 58, 138, 0.12), inset 0 1px 2px rgba(255, 255, 255, 0.5);
`;
