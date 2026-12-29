/**
 * Site-wide feature flags.
 * Flip these to enable/disable sections of the site.
 */
export const features = {
    blog: false,
};

export type SeasonId = 'christmas' | 'newyear' | 'winter';

export interface SeasonWindow {
    id: SeasonId;
    startMonth: number;
    startDay: number;
    endMonth: number;
    endDay: number;
}

/**
 * Seasonal theme schedule evaluated client-side (first matching window wins).
 * Override in the browser with `?holiday=winter`, `?holiday=newyear`,
 * `?holiday=christmas`, `?holiday=on`, or `?holiday=off`.
 */
export const holiday = {
    enabled: true,
    seasons: [
        { id: 'newyear',   startMonth: 12, startDay: 31, endMonth: 1,  endDay: 1  },
        { id: 'christmas', startMonth: 12, startDay: 1,  endMonth: 12, endDay: 26 },
        { id: 'winter',    startMonth: 12, startDay: 27, endMonth: 2,  endDay: 29 },
    ] as readonly SeasonWindow[],
} as const;
