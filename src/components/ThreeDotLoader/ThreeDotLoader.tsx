import styled, { keyframes } from "styled-components";

const pulse = keyframes`
    0%, 80%, 100% {
        opacity: 0.4;
    }
    40% {
        opacity: 1;
    }
`;

const StyledDot = styled.div`
    width: 12px;
    height: 12px;
    margin: 0 6px;
    background-color: lightblue;
    border-radius: 50%;
    opacity: 0.2;
    animation: ${pulse} 1s infinite ease-in-out both;
`;

const StyledLoaderContainer = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
`;

export const ThreeDotLoader = () => (
    <StyledLoaderContainer>
        <StyledDot />
        <StyledDot />
        <StyledDot />
    </StyledLoaderContainer>
);
