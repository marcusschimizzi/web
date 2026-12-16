import { holiday } from '@/config';

export interface HolidayWindow {
    enabled: boolean;
    startMonth: number;
    startDay: number;
    endMonth: number;
    endDay: number;
}

export const HOLIDAY_STORAGE_KEY = 'holiday-effects';

/**
 * Returns true if `date` falls within the inclusive holiday window
 * (supports year wrap-around, e.g., Dec 1 through Jan 5).
 */
export function isWithinHolidayWindow(
    date: Date = new Date(),
    config: HolidayWindow = holiday
): boolean {
    if (!config.enabled) return false;
    const current = (date.getMonth() + 1) * 100 + date.getDate();
    const start = config.startMonth * 100 + config.startDay;
    const end = config.endMonth * 100 + config.endDay;

    if (start <= end) {
        return current >= start && current <= end;
    }
    return current >= start || current <= end;
}

export type HolidayState = {
    /** Whether we are in the holiday season (or forced via `?holiday=on`), so the toggle UI should be available. */
    inSeason: boolean;
    /** Whether holiday effects should currently be rendered. */
    active: boolean;
};

/**
 * Evaluates holiday state in the browser, checking URL query override,
 * saved user preference in localStorage, and the local calendar date.
 */
export function resolveHolidayState(
    config: HolidayWindow = holiday,
    date: Date = new Date()
): HolidayState {
    if (typeof window === 'undefined' || !config.enabled) {
        return { inSeason: false, active: false };
    }

    const params = new URLSearchParams(window.location.search);
    const param = params.get('holiday')?.toLowerCase();

    if (param === 'on' || param === '1' || param === 'true') {
        return { inSeason: true, active: true };
    }
    if (param === 'off' || param === '0' || param === 'false') {
        return { inSeason: isWithinHolidayWindow(date, config), active: false };
    }

    const inSeason = isWithinHolidayWindow(date, config);
    if (!inSeason) {
        return { inSeason: false, active: false };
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
    };
}
