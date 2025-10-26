// @ts-nocheck

import { createStore } from "redux";

// TODO: Implement reducers, actions, and state shape
export const SET_IS_ACCOUNT_DATA_LOADING = "SET_IS_ACCOUNT_DATA_LOADING";
export const SET_IS_USAGE_DATA_LOADING = "SET_IS_USAGE_DATA_LOADING";

export const FETCH_ACCOUNT_DATA_SUCCESS = "FETCH_ACCOUNT_DATA_SUCCESS";
export const FETCH_USAGE_DATA_SUCCESS = "FETCH_USAGE_DATA_SUCCESS";

export const setIsAccountDataLoading = (isLoading) => ({
    type: SET_IS_ACCOUNT_DATA_LOADING,
    isLoading,
});

export const setIsUsageDataLoading = (isLoading) => ({
    type: SET_IS_USAGE_DATA_LOADING,
    isLoading,
});

export const fetchAccountDataSuccess = (accountData) => ({
    type: FETCH_ACCOUNT_DATA_SUCCESS,
    accountData,
});

export const fetchUsageDataSuccess = (usageData) => ({
    type: FETCH_USAGE_DATA_SUCCESS,
    usageData,
});

const initialState = {
    accountData: null,
    isLoadingAccountData: false,
    isLoadingUsageData: false,
    usageData: null,
};

// Empty root reducer - candidates will implement this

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

// Create the Redux store
export const store = createStore(
    rootReducer,
    // TODO: only enable devtools in development, not production
    window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
);

// Export types for TypeScript
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
