'use client';
import { Fragment as _Fragment, jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
import * as React from 'react';
import { buttonClass, cx, haptic, iconButtonClass, linkClass } from '@nirmal/design-system-core';
import { renderIcon } from './icon.js';
/** Starts an action. Give it an href to render a link that looks like a button. */
export const Button = React.forwardRef(function Button(props, ref) {
    const { variant, size, block, loading, iconStart, iconEnd, haptic: h, className, children, onClick, ...rest } = props;
    const cls = cx(buttonClass({ variant, size, block }), className);
    const click = (e) => { if (h)
        haptic(h); onClick?.(e); };
    const body = _jsxs(_Fragment, { children: [renderIcon(iconStart), children, renderIcon(iconEnd)] });
    if (rest.href !== undefined) {
        return _jsx("a", { ...rest, ref: ref, className: cls, onClick: click, "aria-busy": loading || undefined, children: body });
    }
    const b = rest;
    return _jsx("button", { type: "button", ...b, ref: ref, className: cls, onClick: click, "aria-busy": loading || undefined, children: body });
});
/** An action shown as an icon alone. The hit area is never smaller than 44px. */
export const IconButton = React.forwardRef(function IconButton({ icon, label, variant, size, pressed, onPressedChange, haptic: h, className, onClick, ...rest }, ref) {
    return (_jsx("button", { type: "button", ...rest, ref: ref, className: cx(iconButtonClass({ variant, size }), className), "aria-label": label, "aria-pressed": pressed, onClick: (e) => { if (h)
            haptic(h); if (pressed !== undefined)
            onPressedChange?.(!pressed); onClick?.(e); }, children: renderIcon(icon) }));
});
/** Moves to another place. Name the destination, never "click here". */
export const Link = React.forwardRef(function Link({ standalone, external, icon, className, children, ...rest }, ref) {
    const ext = external ? { target: '_blank', rel: 'noopener noreferrer' } : {};
    const trailing = icon ?? (external ? 'external' : standalone ? 'arrow-right' : undefined);
    const iconEl = renderIcon(trailing, 'sm');
    let body = _jsxs(_Fragment, { children: [children, iconEl] });
    // keep the icon on the last word's line
    if (iconEl && typeof children === 'string' && !standalone) {
        const i = children.lastIndexOf(' ');
        body = _jsxs(_Fragment, { children: [children.slice(0, i + 1), _jsxs("span", { className: "nds-nowrap", children: [children.slice(i + 1), iconEl] })] });
    }
    return _jsxs("a", { ...ext, ...rest, ref: ref, className: cx(linkClass(standalone), className), children: [body, external && _jsx("span", { className: "nds-visually-hidden", children: " (opens in a new tab)" })] });
});
