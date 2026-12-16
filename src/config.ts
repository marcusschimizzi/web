/**
 * Site-wide feature flags.
 * Flip these to enable/disable sections of the site.
 */
export const features = {
    blog: false,
};

/**
 * Seasonal holiday decorations (snowfall + string lights).
 *
 * The check runs in the visitor's browser against their local date, so the
 * static build doesn't need redeploying when the season starts or ends.
 * Dates are inclusive, "MM-DD". A window that wraps the new year
 * (start later than end) is handled.
 *
 * Preview any time with ?holiday=on, or force off with ?holiday=off.
 */
export const holiday = {
    enabled: true,
    start: '12-01',
    end: '01-06',
    snow: true,
    lights: true,
    /** How snow piles up on cards/footer: 'drift' | 'cap' | 'dusting' | 'ridge' | 'off'. Preview with ?piles=… */
    piles: 'cap' as string,
};
