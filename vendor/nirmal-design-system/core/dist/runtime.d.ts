export type Mode = 'day' | 'night' | 'evening' | 'bright';
export type ModeChoice = Mode | 'auto';
export type HapticName = 'select' | 'tap' | 'confirm' | 'success' | 'warning' | 'error' | 'anchor';
export interface ToastOptions {
    title: string;
    body?: string;
    tone?: 'neutral' | 'success' | 'warning' | 'danger' | 'info';
    action?: string;
    onAction?: () => void;
    duration?: number;
}
export interface ChartSeries {
    name: string;
    values: number[];
}
export interface ChartOptions {
    type?: 'bar' | 'hbar' | 'line';
    labels?: string[];
    series?: ChartSeries[];
    unit?: string;
}
interface ThemeInfo {
    id?: string;
    logo?: {
        tile?: string;
        tileRx: number;
        marks: string;
        n: string;
        sun: string;
    };
    icons?: Record<string, string>;
}
interface NDSLike {
    manual?: boolean;
    theme?: ThemeInfo;
    mode?: {
        set(m: ModeChoice, o?: Record<string, unknown>): ModeChoice;
        get(t?: Element): Mode;
        restore(): ModeChoice | null;
    };
    haptic?(n: HapticName): boolean;
    toast?(o: ToastOptions): {
        close(): void;
        el: HTMLElement;
    };
    chart?(el: HTMLElement, o?: ChartOptions): void;
    illicon?(n: string): string;
    illustration?(n: string): string;
}
export declare const MODES: Mode[];
/** The behaviour layer if a theme script has loaded it. */
export declare function getNDS(): NDSLike | undefined;
/**
 * Stop nds.js from wiring the page itself: the framework components own their DOM. Runs on import,
 * so import a framework package before (or instead of putting) a theme's <script> in the page.
 */
export declare function useManualInit(): void;
export declare const iconNames: string[];
/** The SVG body of an icon: the active theme's drawing where it has one, the shared drawing otherwise. */
export declare function iconBody(name: string): string;
export declare function storedMode(): ModeChoice | null;
export declare function getMode(): Mode;
export declare function setMode(choice: ModeChoice): ModeChoice;
/** Listen for mode changes from any source. Returns a function that stops listening. */
export declare function onModeChange(cb: (detail: {
    mode: Mode;
    choice: ModeChoice;
}) => void): () => void;
export declare function haptic(name?: HapticName | null): boolean;
/** Show a toast through the behaviour layer. Returns null where it is not loaded (server rendering). */
export declare function toast(options: ToastOptions | string): {
    close(): void;
    el: HTMLElement;
} | null;
export declare function drawChart(el: HTMLElement, options: ChartOptions): void;
/** Inner markup of the theme's logo, drawn from NDS.theme.logo. Empty until a theme script has loaded. */
export declare function logoMarkup(size?: number, lockup?: boolean): string;
export declare function illiconMarkup(name: string, label?: string): string;
export declare function illustrationMarkup(name: string, label?: string): string;
/** A sparkline's SVG, for Stat. Shape only: hidden from assistive technology by the Stat. */
export declare function sparkMarkup(values: number[]): string;
export {};
