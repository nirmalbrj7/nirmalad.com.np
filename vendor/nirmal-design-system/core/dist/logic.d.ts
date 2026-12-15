/** Pages to show: first, last, current and its neighbours, with 'gap' where pages are skipped. */
export declare function pageItems(page: number, count: number, siblings?: number): Array<number | 'gap'>;
/** Index to move to for a roving-focus key press, or null when the key is not a move. */
export declare function rovingIndex(key: string, index: number, count: number, opts?: {
    vertical?: boolean;
    homeEnd?: boolean;
}): number | null;
export declare const MONTHS: string[];
export declare const WEEKDAYS: string[];
export declare function isoDate(d: Date): string;
export declare function parseIso(s: string): Date;
/** "15 Dec 2026", the house date format. */
export declare function formatDate(d: Date): string;
export interface CalendarDay {
    iso: string;
    day: number;
    label: string;
}
export interface CalendarMonth {
    title: string;
    weekdays: string[];
    blanks: number;
    days: CalendarDay[];
}
/** One month laid out for the calendar grid. */
export declare function calendarMonth(year: number, month: number, weekStart?: number): CalendarMonth;
/** The ISO date a calendar arrow key moves to, or null. */
export declare function calendarStep(iso: string, key: string): string | null;
/** A page-unique id, for frameworks without their own id hook. */
export declare function nextId(prefix?: string): string;
/** Reads a typed date ("15 Dec 2026", "2026-12-15", "Dec 15 2026") as an ISO date, or null. */
export declare function parseDateInput(text: string): string | null;
/** Initials for an avatar: the first letters of the first two words. */
export declare function initials(name: string): string;
export declare const toneIcon: (tone: string) => string;
export declare const waypointIcon: (state?: string) => string | null;
/** Steps through a set and wraps at both ends: wrapIndex(-1, 5) is 4. */
export declare function wrapIndex(i: number, n: number): number;
/** Copies text to the clipboard. Resolves false where the browser refuses. */
export declare function copyText(text: string): Promise<boolean>;
