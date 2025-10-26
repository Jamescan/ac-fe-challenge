import styled from "styled-components";
import { ThreeDotLoader } from "../ThreeDotLoader/ThreeDotLoader";
import { METRIC_TYPES, MetricType } from "../../constants/usageWidgets";
import { CallToAction } from "../CallToAction/CallToAction";

const StyledUsageWidgetWrapper = styled.div`
    background-color: #ffffff;
    border-radius: 0.25rem;
    box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px,
        rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px,
        rgba(0, 0, 0, 0.1) 0px 4px 6px -4px;
    max-inline-size: 75%;
    padding: 1.25rem;
`;

const StyledUsageWidgetTitle = styled.span`
    color: #374151;
    display: block;
    font-size: 1.5rem;
    font-weight: 600;
    line-height: 2rem;
    margin-block-end: 0.5rem;
`;

const StyledUsageContainer = styled.span`
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
`;

const StyledUsageData = styled.span`
    color: #1f2937;
    display: block;
    font-weight: 700;
    font-size: 2.25rem;
`;

const StyledLimitData = styled.span`
    color: #808080;
    font-weight: 400;
    font-size: 1.25rem;
`;

const StyledMeter = styled.meter`
    inline-size: 100%;
`;

interface UsageWidgetProps {
    current: number;
    isLoading: boolean;
    locale: string;
    max: number;
    metricType: MetricType;
    nextTierLimit: number;
    percentUsed: number;
    resetDate?: string;
    title: string;
}

export const UsageWidget: React.FC<UsageWidgetProps> = ({
    current,
    isLoading,
    locale,
    max,
    metricType,
    nextTierLimit,
    percentUsed,
    resetDate,
    title,
}) => {
    const formatter = new Intl.NumberFormat(locale);
    const currentDisplay = formatter.format(current);
    const maxDisplay = formatter.format(max);

    const hasMeterData = Number.isFinite(current) && Number.isFinite(max);
    const shouldShowCallToAction = percentUsed >= 80;

    return (
        <StyledUsageWidgetWrapper>
            <StyledUsageWidgetTitle>{title}</StyledUsageWidgetTitle>
            {isLoading ? (
                <ThreeDotLoader />
            ) : (
                <>
                    <StyledUsageContainer>
                        {(() => {
                            if (metricType === METRIC_TYPES.USED) {
                                return (
                                    <StyledUsageData>{`${currentDisplay} / ${maxDisplay}`}</StyledUsageData>
                                );
                            }
                            if (metricType === METRIC_TYPES.REMAINING) {
                                const remainingDisplay = formatter.format(
                                    max - current
                                );
                                return (
                                    <>
                                        <StyledUsageData>
                                            {`${remainingDisplay} remaining`}
                                        </StyledUsageData>
                                        <StyledLimitData>{`(Limit ${maxDisplay})`}</StyledLimitData>
                                    </>
                                );
                            }
                        })()}
                        {resetDate && (
                            <span>{`Resets on ${new Date(
                                resetDate
                            ).toLocaleDateString(locale, {
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                            })}`}</span>
                        )}
                    </StyledUsageContainer>
                    {hasMeterData && (
                        <StyledMeter
                            high={max * 0.9 - 1}
                            low={max * 0.7}
                            max={max}
                            value={current}
                        />
                    )}

                    {shouldShowCallToAction && (
                        <CallToAction
                            locale={locale}
                            nextTierLimit={nextTierLimit}
                            percentUsed={percentUsed}
                        />
                    )}
                </>
            )}
        </StyledUsageWidgetWrapper>
    );
};
