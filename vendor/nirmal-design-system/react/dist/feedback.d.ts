import * as React from 'react';
import { toast, type SpinnerSize, type Tone, type ToastOptions } from '@nirmal/design-system-core';
export interface BannerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
    tone?: Tone;
    title: React.ReactNode;
    /** A button or link on the right, for example "Retry". */
    action?: React.ReactNode;
    /** Shows a dismiss button. */
    onDismiss?: () => void;
}
/** A page or section message that stays until the situation changes. Danger banners are alerts. */
export declare function Banner({ tone, title, action, onDismiss, className, children, ...rest }: BannerProps): React.JSX.Element;
export interface ToastProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
    tone?: Tone;
    title: React.ReactNode;
    body?: React.ReactNode;
    action?: string;
    onAction?: () => void;
}
/** A toast drawn in place, for layouts and documentation. To show one, call toast() or useToast(). */
export declare function Toast({ tone, title, body, action, onAction, className, ...rest }: ToastProps): React.JSX.Element;
/** Returns toast(options): a brief confirmation that leaves after about five seconds. */
export declare function useToast(): (options: ToastOptions | string) => ReturnType<typeof toast>;
export { toast };
export interface ProgressBarProps extends React.HTMLAttributes<HTMLDivElement> {
    label: React.ReactNode;
    value?: number;
    max?: number;
    /** Chapter-style segments: value counts steps, max is the number of steps. */
    segmented?: boolean;
    /** Unknown length and short. */
    indeterminate?: boolean;
    /** Text on the right; defaults to the percentage, or "3 of 6" when segmented. */
    valueText?: React.ReactNode;
}
/** How far a task has come. */
export declare function ProgressBar({ label, value, max, segmented, indeterminate, valueText, className, ...rest }: ProgressBarProps): React.JSX.Element;
export interface SpinnerProps extends React.HTMLAttributes<HTMLSpanElement> {
    size?: SpinnerSize;
    label?: string; /** Hide from assistive technology when text beside it says what is happening. */
    decorative?: boolean;
}
/** A short wait of unknown length. */
export declare function Spinner({ size, label, decorative, className, ...rest }: SpinnerProps): React.JSX.Element;
export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
    width?: number | string;
    height?: number | string;
    radius?: number | string;
}
/** A placeholder shaped like the content that is loading. Put aria-busy on the region. */
export declare function Skeleton({ width, height, radius, className, style, ...rest }: SkeletonProps): React.JSX.Element;
export interface TooltipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, 'content'> {
    content: React.ReactNode;
    /** One focusable element: the trigger. It gets aria-describedby. */
    children: React.ReactElement<{
        'aria-describedby'?: string;
    }>;
    open?: boolean;
}
/** A short label on hover and focus. Escape hides it until the pointer or focus leaves. */
export declare function Tooltip({ content, children, open, className, ...rest }: TooltipProps): React.JSX.Element;
