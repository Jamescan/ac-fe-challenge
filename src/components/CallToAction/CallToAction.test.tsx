import { render, screen } from "@testing-library/react";
import { CallToAction } from "./CallToAction";
import { WIDGET_TYPES } from "../../constants/usageWidgets";
import { Provider } from "react-redux";
import { fetchAccountDataSuccess, store } from "../../store";

const locale = "en-US";

const getProps = (overrides = {}) => ({
    locale,
    percentUsed: 0.81,
    widgetType: WIDGET_TYPES.CONTACTS,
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

describe("CallToAction", () => {
    it("shows dfferent messaging based on usage level", () => {
        const ctaMessage = () => screen.getByTestId("cta-message");
        const { rerender } = render(
            <Provider store={store}>
                <CallToAction {...getProps({ percentUsed: 0.81 })} />
            </Provider>
        );

        const medHighUsageMessage = ctaMessage().textContent;

        rerender(
            <Provider store={store}>
                <CallToAction {...getProps({ percentUsed: 0.9 })} />
            </Provider>
        );

        const highUsageMessage = ctaMessage().textContent;

        expect(medHighUsageMessage).not.toBe(highUsageMessage);
    });
});
