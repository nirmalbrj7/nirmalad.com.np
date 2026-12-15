import * as React from 'react';
import { type ChartSeries } from '@nirmal/design-system-core';
export interface ChartProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
    type?: 'bar' | 'hbar' | 'line';
    labels: string[];
    series: ChartSeries[];
    /** Appended to values in tooltips and the table, for example " m" or "%". */
    unit?: string;
    /** The chart's title; it also names the chart for screen readers. */
    caption: React.ReactNode;
    sub?: React.ReactNode;
}
/** Bar, horizontal bar and line charts in the theme's chart colours, with a legend, tooltip and data table. */
export declare function Chart({ type, labels, series, unit, caption, sub, className, ...rest }: ChartProps): React.JSX.Element;
export interface StatProps extends React.HTMLAttributes<HTMLDivElement> {
    label: React.ReactNode;
    value: React.ReactNode;
    unit?: string;
    /** The change since the last period, in words: "32% more than November". */
    delta?: React.ReactNode;
    /** Arrow direction of the change. */
    trend?: 'up' | 'down';
    /** Whether the change is good news (green) or bad news (red). Default good. */
    good?: boolean;
    /** Values for a sparkline: shape only. */
    spark?: number[];
}
/** One headline number with its label and change. */
export declare function Stat({ label, value, unit, delta, trend, good, spark, className, ...rest }: StatProps): React.JSX.Element;
