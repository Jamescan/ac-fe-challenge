// @ts-nocheck
import { useSelector } from "react-redux";
import styled from "styled-components";
import { WIDGET_TYPES } from "../../constants/usageWidgets";

const StyledCallToActionWrapper = styled.div`
    background-color: rgb(254, 252, 232);
    border-radius: 0.25rem;
    border-inline-start: 0.25rem solid rgb(234, 179, 8);
    margin-block-start: 0.5rem;
    padding: 0.5rem;
`;

const getUsageMessage = (percentUsed) => {
    if (percentUsed >= 0.9) {
        return "You are almost out of capacity!";
    }

    return "Looks like your capacity is running low.";
};

export const CallToAction = ({ locale, percentUsed, widgetType }) => {
    const accountData = useSelector((state) => state.accountData);
    const currentTierName = accountData.planName;
    const isUpgradeable = accountData.upgradeable;
    const nextTierLimit =
        widgetType === WIDGET_TYPES.CONTACTS
            ? accountData.nextTier.contactLimit
            : accountData.nextTier.emailSendLimit;
    const nextTierName = accountData.nextTier.name;

    const formatter = new Intl.NumberFormat(locale);
    const nextTierLimitDisplay = formatter.format(nextTierLimit);
    const usageMessage = getUsageMessage(percentUsed);

    return (
        <StyledCallToActionWrapper>
            <p>{`${usageMessage} ${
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
