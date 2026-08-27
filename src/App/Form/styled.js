import styled from "styled-components";

export const FormWrapper = styled.form`
    max-width: 600px;
    margin: 0 auto;
    padding: 32px 28px;
    border: 1px solid rgba(255, 255, 255, 0.75);
    border-radius: 24px;
    background: ${props => props.theme.color.glassBg};
    box-shadow: 0 28px 80px rgba(15, 23, 42, 0.16);
    backdrop-filter: blur(50px);
`;

export const FormHeader = styled.h1`
    text-align: center;
    margin-bottom: 35px;
    font-size: 32px;
    font-weight: 700;
    color: ${props => props.theme.color.textDark};
    letter-spacing: -0.5px;
`;

export const LabelText = styled.span`
    display: block;
    margin-bottom: 10px;
    font-weight: 600;
    color: ${props => props.theme.color.textGray};
    font-size: 14px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
`;

export const FormField = styled.input`
    width: 100%;
    padding: 14px 16px;
    margin-bottom: 24px;
    border: 1px solid ${props => props.theme.color.fieldBorder};
    border-radius: 14px;
    font-size: 15px;
    font-family: 'Montserrat', sans-serif;
    transition: all 0.25s ease;
    background: ${props => props.theme.color.fieldBg};
    box-shadow: inset 0 1px 2px rgba(15, 23, 42, 0.06);

    &:focus {
        outline: none;
        border-color: rgba(30, 58, 138, 0.75);
        background: rgba(255, 255, 255, 0.94);
        box-shadow: 0 0 0 3px rgba(30, 58, 138, 0.12);
    }
`;

export const FormSelect = styled.select`
    width: 100%;
    padding: 14px 16px;
    margin-bottom: 24px;
    border: 1px solid ${props => props.theme.color.fieldBorder};
    border-radius: 14px;
    font-size: 15px;
    font-family: 'Montserrat', sans-serif;
    transition: all 0.25s ease;
    background: ${props => props.theme.color.fieldBg};
    box-shadow: inset 0 1px 2px rgba(15, 23, 42, 0.06);

    &:focus {
        outline: none;
        border-color: rgba(30, 58, 138, 0.75);
        background: rgba(255, 255, 255, 0.94);
        box-shadow: 0 0 0 3px rgba(30, 58, 138, 0.12);
    }
`;

export const FormButton = styled.button`
    width: 100%;
    padding: 16px;
    background: linear-gradient(135deg, ${props => props.theme.color.primary} 0%, ${props => props.theme.color.primaryDark} 100%);
    color: ${props => props.theme.color.white};
    border: none;
    border-radius: 10px;
    cursor: pointer;
    font-size: 16px;
    font-weight: 600;
    letter-spacing: 0.3px;
    transition: all 0.3s ease;
    box-shadow: 0 4px 15px rgba(30, 58, 138, 0.25), 0 2px 4px rgba(0, 0, 0, 0.1);

    &:hover {
        background: linear-gradient(135deg, ${props => props.theme.color.primaryDark} 0%, ${props => props.theme.color.primary} 100%);
        box-shadow: 0 12px 24px rgba(30, 58, 138, 0.35), 0 4px 8px rgba(0, 0, 0, 0.15);
        transform: translateY(-2px);
    }

    &:active {
        transform: translateY(0);
        box-shadow: 0 2px 8px rgba(30, 58, 138, 0.2), inset 0 1px 3px rgba(0, 0, 0, 0.2);
    }
`;

export const FormInfo = styled.p`
    text-align: center;
    margin-top: 20px;
    font-size: 14px;
    color: ${props => props.theme.color.textLight};
    font-weight: 500;
`;
