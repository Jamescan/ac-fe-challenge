import { createStore } from "redux";
import { AccountData } from "../types/accountData";
import { UsageData } from "../types/usageData";

export const SET_IS_ACCOUNT_DATA_LOADING = "SET_IS_ACCOUNT_DATA_LOADING";
export const SET_IS_USAGE_DATA_LOADING = "SET_IS_USAGE_DATA_LOADING";

export const FETCH_ACCOUNT_DATA_SUCCESS = "FETCH_ACCOUNT_DATA_SUCCESS";
export const FETCH_USAGE_DATA_SUCCESS = "FETCH_USAGE_DATA_SUCCESS";

export const setIsAccountDataLoading = (isLoading: boolean) => ({
    type: SET_IS_ACCOUNT_DATA_LOADING,
    isLoading,
});

export const setIsUsageDataLoading = (isLoading: boolean) => ({
    type: SET_IS_USAGE_DATA_LOADING,
    isLoading,
});

export const fetchAccountDataSuccess = (accountData: AccountData) => ({
    type: FETCH_ACCOUNT_DATA_SUCCESS,
    accountData,
});

export const fetchUsageDataSuccess = (usageData: UsageData) => ({
    type: FETCH_USAGE_DATA_SUCCESS,
    usageData,
});

const initialState = {
    accountData: null,
    isLoadingAccountData: false,
    isLoadingUsageData: false,
    usageData: null,
};

const rootReducer = (state = initialState, action: any) => {
    if (action.type === SET_IS_ACCOUNT_DATA_LOADING) {
        return {
            ...state,
            isLoadingAccountData: action.isLoading,
        };
    }
    if (action.type === SET_IS_USAGE_DATA_LOADING) {
        return {
            ...state,
            isLoadingUsageData: action.isLoading,
        };
    }
    if (action.type === FETCH_ACCOUNT_DATA_SUCCESS) {
        return {
            ...state,
            isLoadingAccountData: false,
            accountData: action.accountData,
        };
    }
    if (action.type === FETCH_USAGE_DATA_SUCCESS) {
        return {
            ...state,
            isLoadingUsageData: false,
            usageData: action.usageData,
        };
    }
    return state;
};

export const store = createStore(
    rootReducer,
    process.env.NODE_ENV === "development" &&
        window.__REDUX_DEVTOOLS_EXTENSION__
        ? window.__REDUX_DEVTOOLS_EXTENSION__()
        : undefined
);

export interface RootState {
    accountData: AccountData;
    isLoadingAccountData: boolean;
    isLoadingUsageData: boolean;
    usageData: UsageData;
}
export type AppDispatch = typeof store.dispatch;
