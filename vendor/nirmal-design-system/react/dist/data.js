'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from 'react';
import { cx, drawChart, onModeChange, sparkMarkup } from '@nirmal/design-system-core';
import { Icon } from './icon.js';
/** Bar, horizontal bar and line charts in the theme's chart colours, with a legend, tooltip and data table. */
export function Chart({ type = 'bar', labels, series, unit = '', caption, sub, className, ...rest }) {
    const ref = React.useRef(null);
    const data = JSON.stringify({ type, labels, series, unit });
    React.useEffect(() => {
        const el = ref.current;
        if (!el)
            return;
        const draw = () => drawChart(el, JSON.parse(data));
        draw();
        return onModeChange(() => setTimeout(draw, 30));
    }, [data]);
    return (_jsx("figure", { ...rest, ref: ref, className: cx('nds-chart', className), "data-nds-chart": type, children: _jsxs("figcaption", { children: [_jsx("span", { className: "nds-label", children: caption }), sub && _jsx("span", { className: "nds-caption nds-text-muted", children: sub })] }) }));
}
/** One headline number with its label and change. */
export function Stat({ label, value, unit, delta, trend = 'up', good = true, spark, className, ...rest }) {
    return (_jsxs("div", { ...rest, className: cx('nds-stat', className), children: [_jsx("p", { className: "nds-stat__label", children: label }), _jsxs("p", { className: "nds-stat__value", children: [value, unit && _jsx("span", { className: "nds-stat__unit", children: unit })] }), delta && _jsxs("p", { className: cx('nds-stat__delta', good ? 'is-up' : 'is-down'), children: [_jsx(Icon, { name: trend === 'up' ? 'trend-up' : 'trend-down', size: "sm" }), delta] }), spark && _jsx("span", { className: "nds-stat__spark", "aria-hidden": "true", dangerouslySetInnerHTML: { __html: sparkMarkup(spark) } })] }));
}
