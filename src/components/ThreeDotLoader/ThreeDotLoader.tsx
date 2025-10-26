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
    animation: ${pulse} 1s infinite ease-in-out both;
    background-color: #add8e6;
    block-size: 0.75rem;
    border-radius: 50%;
    margin-inline: 0.375rem;
    inline-size: 0.75rem;
    opacity: 0.2;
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
