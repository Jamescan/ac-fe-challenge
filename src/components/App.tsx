import React, { useEffect } from "react";
import styled from "styled-components";
import { fetchAccountData, fetchUsageData } from "../api/mockApi";
import { Provider, useDispatch } from "react-redux";
import {
    setIsUsageDataLoading,
    fetchUsageDataSuccess,
    store,
    setIsAccountDataLoading,
    fetchAccountDataSuccess,
    RootState,
} from "../store";
import { useSelector } from "react-redux";
import { UsageWidget } from "./UsageWidget/UsageWidget";
import { METRIC_TYPES } from "../constants/usageWidgets";

const AppContainer = styled.div`
    min-height: 100vh;
    background-color: #f5f7fa;
`;

const Header = styled.header`
    background-color: #ffffff;
    padding: 1.5rem 2rem;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    margin-bottom: 2rem;
`;

const Title = styled.h1`
    margin: 0;
    font-size: 1.75rem;
    color: #1a202c;
    font-weight: 600;
`;

const MainContent = styled.main`
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 2rem 2rem;
`;

const WidgetsContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
`;

const locale = "en-US";

function App() {
    const dispatch = useDispatch();

    const accountData = useSelector((state: RootState) => state.accountData);
    const contactsUsageData = useSelector(
        (state: RootState) => state.usageData.contacts
    );
    const emailSendsUsageData = useSelector(
        (state: RootState) => state.usageData.emailSends
    );
    const isLoadingUsageData = useSelector(
        (state: RootState) => state.isLoadingUsageData
    );

    useEffect(() => {
        (async () => {
            dispatch(setIsAccountDataLoading(true));
            dispatch(setIsUsageDataLoading(true));
            const [accountData, usageData] = await Promise.all([
                fetchAccountData(),
                fetchUsageData(),
            ]);
            dispatch(fetchAccountDataSuccess(accountData));
            dispatch(fetchUsageDataSuccess(usageData));
        })();
    }, [dispatch]);
    return (
        <Provider store={store}>
            <AppContainer>
                <Header>
                    <Title>ActiveCampaign Dashboard</Title>
                </Header>
                <MainContent>
                    <WidgetsContainer id="usage-widgets-container">
                        <UsageWidget
                            current={contactsUsageData?.current}
                            isLoading={isLoadingUsageData}
                            locale={locale}
                            max={contactsUsageData?.limit}
                            title="Contacts"
                            metricType={METRIC_TYPES.USED}
                            nextTierLimit={accountData?.nextTier?.contactLimit}
                            percentUsed={contactsUsageData?.percentUsed}
                        />

                        <UsageWidget
                            current={
                                emailSendsUsageData?.limit -
                                emailSendsUsageData?.remaining
                            }
                            isLoading={isLoadingUsageData}
                            locale={locale}
                            max={emailSendsUsageData?.limit}
                            metricType={METRIC_TYPES.REMAINING}
                            nextTierLimit={
                                accountData?.nextTier?.emailSendLimit
                            }
                            percentUsed={emailSendsUsageData?.percentUsed}
                            resetDate={emailSendsUsageData?.resetDate}
                            title="Email Sends"
                        />
                    </WidgetsContainer>
                </MainContent>
            </AppContainer>
        </Provider>
    );
}

export default App;
