export const METRIC_TYPES = Object.freeze({
    REMAINING: "REMAINING",
    USED: "USED",
});

export type MetricType = (typeof METRIC_TYPES)[keyof typeof METRIC_TYPES];
