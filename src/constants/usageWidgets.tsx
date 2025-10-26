export const METRIC_TYPES = Object.freeze({
    REMAINING: "REMAINING",
    USED: "USED",
});

export const WIDGET_TYPES = Object.freeze({
    CONTACTS: "CONTACTS",
    EMAIL_SENDS: "EMAIL_SENDS",
});

export type MetricType = (typeof METRIC_TYPES)[keyof typeof METRIC_TYPES];
export type WidgetType = (typeof WIDGET_TYPES)[keyof typeof WIDGET_TYPES];
