'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from 'react';
import { bannerClass, cx, pct, progressClass, spinnerClass, toast, toastClass, toneIcon } from '@nirmal/design-system-core';
import { Icon } from './icon.js';
/** A page or section message that stays until the situation changes. Danger banners are alerts. */
export function Banner({ tone = 'info', title, action, onDismiss, className, children, ...rest }) {
    return (_jsxs("div", { role: tone === 'danger' ? 'alert' : 'status', ...rest, className: cx(bannerClass(tone), className), children: [_jsx(Icon, { name: toneIcon(tone) }), _jsxs("div", { className: "nds-banner__body", children: [_jsx("p", { className: "nds-banner__title", children: title }), children && (typeof children === 'string' ? _jsx("p", { children: children }) : children)] }), action, onDismiss && _jsx("button", { type: "button", className: "nds-icon-btn nds-icon-btn--sm", "aria-label": "Dismiss", onClick: onDismiss, children: _jsx(Icon, { name: "close" }) })] }));
}
/** A toast drawn in place, for layouts and documentation. To show one, call toast() or useToast(). */
export function Toast({ tone = 'neutral', title, body, action, onAction, className, ...rest }) {
    return (_jsxs("div", { role: "status", ...rest, className: cx(toastClass(tone, true), className), children: [_jsx("span", { className: "nds-toast__sun", "aria-hidden": "true" }), _jsxs("div", { className: "nds-toast__body", children: [_jsx("p", { className: "nds-toast__title", children: title }), body && _jsx("p", { children: body })] }), action && _jsx("button", { type: "button", className: "nds-toast__action", onClick: onAction, children: action })] }));
}
/** Returns toast(options): a brief confirmation that leaves after about five seconds. */
export function useToast() { return React.useCallback((o) => toast(o), []); }
export { toast };
/** How far a task has come. */
export function ProgressBar({ label, value = 0, max = 100, segmented, indeterminate, valueText, className, ...rest }) {
    const id = 'nds' + React.useId().replace(/:/g, '');
    const shown = valueText ?? (segmented ? `${value} of ${max}` : `${Math.round((value / max) * 100)}%`);
    const bar = indeterminate
        ? _jsx("div", { className: progressClass({ indeterminate: true }), role: "progressbar", "aria-labelledby": id })
        : _jsx("div", { className: progressClass({ segmented }), role: "progressbar", "aria-labelledby": id, "aria-valuenow": value, "aria-valuemin": 0, "aria-valuemax": max, "aria-valuetext": typeof shown === 'string' ? shown : undefined, style: { ['--nds-value']: pct(value, max), ...(segmented ? { ['--nds-steps']: max } : {}) } });
    return (_jsxs("div", { ...rest, className: cx('nds-field', className), children: [indeterminate ? _jsx("span", { className: "nds-label", id: id, children: label })
                : _jsxs("div", { className: "nds-spread", children: [_jsx("span", { className: "nds-label", id: id, children: label }), _jsx("span", { className: "nds-caption nds-tabular", "aria-hidden": "true", children: shown })] }), bar] }));
}
/** A short wait of unknown length. */
export function Spinner({ size, label = 'Loading', decorative, className, ...rest }) {
    const a11y = decorative ? { 'aria-hidden': true } : { role: 'status', 'aria-label': label };
    return _jsx("span", { ...rest, ...a11y, className: cx(spinnerClass(size), className) });
}
/** A placeholder shaped like the content that is loading. Put aria-busy on the region. */
export function Skeleton({ width, height = 14, radius, className, style, ...rest }) {
    return _jsx("div", { ...rest, "aria-hidden": "true", className: cx('nds-skeleton', className), style: { width, height, borderRadius: radius, ...style } });
}
/** A short label on hover and focus. Escape hides it until the pointer or focus leaves. */
export function Tooltip({ content, children, open, className, ...rest }) {
    const id = 'nds' + React.useId().replace(/:/g, '');
    const [hidden, setHidden] = React.useState(false);
    const trigger = React.cloneElement(children, { 'aria-describedby': cx(children.props['aria-describedby'], id) });
    return (_jsxs("span", { ...rest, className: cx('nds-tooltip', open && 'nds-tooltip--open', className), onKeyDown: (e) => { if (e.key === 'Escape')
            setHidden(true); }, onMouseLeave: () => setHidden(false), onBlur: () => setHidden(false), children: [trigger, _jsx("span", { role: "tooltip", id: id, style: hidden ? { display: 'none' } : undefined, children: content })] }));
}
