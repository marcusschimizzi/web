import { holiday, type SeasonId, type SeasonWindow } from '@/config';

export interface HolidayConfig {
    enabled: boolean;
    seasons: readonly SeasonWindow[];
}

export const HOLIDAY_STORAGE_KEY = 'holiday-effects';

const VALID_SEASONS: readonly SeasonId[] = ['christmas', 'newyear', 'winter'];

function isDateInWindow(date: Date, w: SeasonWindow): boolean {
    const current = (date.getMonth() + 1) * 100 + date.getDate();
    const start = w.startMonth * 100 + w.startDay;
    const end = w.endMonth * 100 + w.endDay;
    return start <= end
        ? current >= start && current <= end
        : current >= start || current <= end;
}

/**
 * Returns the first matching seasonal theme for `date`, or `null` if none applies.
 */
export function getSeasonForDate(
    date: Date = new Date(),
    config: HolidayConfig = holiday
): SeasonId | null {
    if (!config.enabled) return null;
    for (const w of config.seasons) {
        if (isDateInWindow(date, w)) return w.id;
    }
    return null;
}

export type HolidayState = {
    /** Whether we are in a seasonal window (or forced via query param), so the toggle UI is shown. */
    inSeason: boolean;
    /** Whether seasonal effects should currently render. */
    active: boolean;
    /** The active season identifier (or `null` when out of season). */
    season: SeasonId | null;
};

/**
 * Evaluates seasonal state in the browser, checking URL query override,
 * saved user preference in localStorage, and the local calendar date.
 */
export function resolveHolidayState(
    config: HolidayConfig = holiday,
    date: Date = new Date()
): HolidayState {
    if (typeof window === 'undefined' || !config.enabled) {
        return { inSeason: false, active: false, season: null };
    }

    const params = new URLSearchParams(window.location.search);
    const param = params.get('holiday')?.toLowerCase() ?? '';
    const dateSeason = getSeasonForDate(date, config);

    if ((VALID_SEASONS as readonly string[]).includes(param)) {
        return { inSeason: true, active: true, season: param as SeasonId };
    }
    if (param === 'on' || param === '1' || param === 'true') {
        return { inSeason: true, active: true, season: dateSeason ?? 'winter' };
    }
    if (param === 'off' || param === '0' || param === 'false') {
        return { inSeason: dateSeason !== null, active: false, season: dateSeason };
    }

    if (!dateSeason) {
        return { inSeason: false, active: false, season: null };
    }

    let saved: string | null = null;
    try {
        saved = window.localStorage.getItem(HOLIDAY_STORAGE_KEY);
    } catch {
        // Ignore storage errors (e.g. private browsing restrictions)
    }

    return {
        inSeason: true,
        active: saved !== 'off',
        season: dateSeason,
    };
}
