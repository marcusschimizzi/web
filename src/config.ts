/**
 * Site-wide feature flags.
 * Flip these to enable/disable sections of the site.
 */
export const features = {
    blog: false,
};

/**
 * Seasonal holiday theme (snowfall & string lights).
 * Active client-side within the inclusive month/day window (wraps across New Year).
 * Override in the browser with `?holiday=on` or `?holiday=off`.
 */
export const holiday = {
    enabled: true,
    startMonth: 12,
    startDay: 1,
    endMonth: 1,
    endDay: 5,
} as const;
