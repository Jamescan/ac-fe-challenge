import { useSelector } from "react-redux";
import styled from "styled-components";
import { RootState } from "../../store";

const StyledCallToActionWrapper = styled.div`
    background-color: #fefce8;
    border-radius: 0.25rem;
    border-inline-start: 0.25rem solid #eab308;
    margin-block-start: 0.5rem;
    padding: 0.5rem;
`;

const getUsageMessage = (percentUsed: number) => {
    if (percentUsed >= 90) {
        return "You are almost out of capacity!";
    }

    return "Looks like your capacity is running low.";
};

interface CallToActionProps {
    locale: string;
    nextTierLimit: number;
    percentUsed: number;
}

export const CallToAction: React.FC<CallToActionProps> = ({
    locale,
    nextTierLimit,
    percentUsed,
}) => {
    const accountData = useSelector((state: RootState) => state.accountData);
    const currentTierName = accountData.planName;

    // Based on sample-data.json, I am assuming the backend is smart enough to set upgradeable to false when account.planTier === "enterprise",
    // so this should be sufficient to meet the requirement that the upgrade prompt is not shown for Enterprise tiers. In the real world, I would confirm this contract.
    const isUpgradeable = accountData.upgradeable;
    const nextTierName = accountData.nextTier.name;

    const formatter = new Intl.NumberFormat(locale);
    const nextTierLimitDisplay = formatter.format(nextTierLimit);
    const usageMessage = getUsageMessage(percentUsed);

    return (
        <StyledCallToActionWrapper data-testid="cta">
            <p data-testid="cta-message">{`${usageMessage} ${
                isUpgradeable
                    ? `Upgrade now for a higher limit of ${nextTierLimitDisplay}`
                    : ""
            }`}</p>
            {isUpgradeable && (
                <button
                    onClick={() => {
                        alert(`Upgrading you to ${nextTierName}...`);
                    }}
                >{`Upgrade from ${currentTierName} to ${nextTierName}`}</button>
            )}
        </StyledCallToActionWrapper>
    );
};
