import { holiday } from '@/config';

function toMonthDay(s: string): number {
    const [m, d] = s.split('-').map(Number);
    return m * 100 + d;
}

/** Is `now` inside the inclusive MM-DD window? Handles windows that wrap the new year. */
export function inSeason(start: string, end: string, now = new Date()): boolean {
    const today = (now.getMonth() + 1) * 100 + now.getDate();
    const s = toMonthDay(start);
    const e = toMonthDay(end);
    return s <= e ? today >= s && today <= e : today >= s || today <= e;
}

/**
 * Reads a URL preview param and makes it sticky for the tab via sessionStorage.
 * Storage can throw (blocked by browser policy), so fall back to the URL alone.
 */
export function stickyParam(name: string, storageKey: string): string | null {
    const param = new URLSearchParams(location.search).get(name);
    try {
        if (param) sessionStorage.setItem(storageKey, param);
        return sessionStorage.getItem(storageKey);
    } catch {
        return param;
    }
}

/** ?holiday=on|off forces the decorations for this browser tab. */
function previewOverride(): boolean | null {
    const stored = stickyParam('holiday', 'holiday');
    return stored === 'on' ? true : stored === 'off' ? false : null;
}

/** Client-side only: should holiday touches show right now? */
export function isHolidayActive(): boolean {
    return previewOverride() ?? (holiday.enabled && inSeason(holiday.start, holiday.end));
}
