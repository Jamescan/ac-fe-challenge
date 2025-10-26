import { useSelector } from "react-redux";
import styled from "styled-components";
import { WIDGET_TYPES, WidgetType } from "../../constants/usageWidgets";
import { RootState } from "../../store";

const StyledCallToActionWrapper = styled.div`
    background-color: #fefce8;
    border-radius: 0.25rem;
    border-inline-start: 0.25rem solid #eab308;
    margin-block-start: 0.5rem;
    padding: 0.5rem;
`;

const getUsageMessage = (percentUsed: number) => {
    if (percentUsed >= 0.9) {
        return "You are almost out of capacity!";
    }

    return "Looks like your capacity is running low.";
};

interface CallToActionProps {
    locale: string;
    percentUsed: number;
    widgetType: WidgetType;
}

// TODO: This component isn't very reusable, it depends on widgetType. Should just accept a nextTierLimit prop.
export const CallToAction: React.FC<CallToActionProps> = ({
    locale,
    percentUsed,
    widgetType,
}) => {
    const accountData = useSelector((state: RootState) => state.accountData);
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
