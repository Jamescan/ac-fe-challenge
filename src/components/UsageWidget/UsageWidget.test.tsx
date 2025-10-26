import { render, screen } from "@testing-library/react";
import { UsageWidget } from "./UsageWidget";
import { Provider } from "react-redux";
import { fetchAccountDataSuccess, store } from "../../store";
import { METRIC_TYPES } from "../../constants/usageWidgets";

const locale = "en-US";

const getProps = (overrides = {}) => ({
    current: 800,
    isLoading: false,
    locale,
    max: 1000,
    metricType: METRIC_TYPES.USED,
    nextTierLimit: 2500,
    percentUsed: 80,
    resetDate: "2025-10-20T00:00:00Z",
    title: "Contacts",
    ...overrides,
});

beforeEach(() => {
    store.dispatch(
        fetchAccountDataSuccess({
            planName: "Plus",
            planTier: "plus",
            upgradeable: true,
            nextTier: {
                name: "Professional",
                contactLimit: 2500,
                emailSendLimit: 25000,
            },
        })
    );
});

describe("UsageWidget", () => {
    it("shows a call to action when usage is greater than or equal to 80%", () => {
        const cta = () => screen.queryByTestId("cta");
        const { rerender } = render(
            <Provider store={store}>
                <UsageWidget {...getProps({ percentUsed: 79.9 })} />
            </Provider>
        );

        expect(cta()).toBeNull();

        rerender(
            <Provider store={store}>
                <UsageWidget {...getProps({ percentUsed: 80 })} />
            </Provider>
        );

        expect(cta()).toBeInTheDocument();
    });
});
