interface ReduxDevToolsExtension {
    (): import("redux").StoreEnhancer;
    compose?: <F extends Function>(...funcs: F[]) => F;
}

declare global {
    interface Window {
        __REDUX_DEVTOOLS_EXTENSION__?: ReduxDevToolsExtension | undefined;
    }
}

export {};
