'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { anchorLabelClass, cx, pct, reticleClass, rovingIndex, waypointClass, waypointIcon } from '@nirmal/design-system-core';
import { Icon } from './icon.js';
/** A backdrop for spatial components on flat screens (documentation, previews). */
export const SpatialScene = ({ className, ...rest }) => _jsx("div", { ...rest, className: cx('nds-spatial-scene', className) });
/** A floating glass panel for headsets and AR, laid out like a 2D card. */
export function SpatialWindow({ label, overline, title, onClose, closeLabel = 'Close window', bar = true, className, children, ...rest }) {
    return _jsxs(_Fragment, { children: [_jsxs("div", { ...rest, className: cx('nds-spatial-window', className), role: "region", "aria-label": label, children: [(overline || onClose) && _jsxs("div", { className: "nds-spatial-window__head", children: [_jsx("span", { className: "nds-overline nds-text-muted", children: overline }), onClose && _jsx("button", { type: "button", className: "nds-icon-btn nds-icon-btn--sm", "aria-label": closeLabel, onClick: onClose, children: _jsx(Icon, { name: "close" }) })] }), title && _jsx("h3", { className: "nds-h3", children: title }), children] }), bar && _jsx("span", { className: "nds-spatial-window__bar", "aria-hidden": "true" })] });
}
/** A toolbar hanging off a spatial window. Arrow keys move between its controls. */
export function Ornament({ label, className, onKeyDown, ...rest }) {
    return _jsx("div", { ...rest, className: cx('nds-ornament', className), role: "toolbar", "aria-label": label, onKeyDown: (e) => {
            const items = Array.from(e.currentTarget.querySelectorAll('button:not(:disabled)'));
            const j = rovingIndex(e.key, items.indexOf(document.activeElement), items.length, { vertical: false, homeEnd: true });
            if (j != null) {
                e.preventDefault();
                items[j].focus();
            }
            onKeyDown?.(e);
        } });
}
export const OrnamentSeparator = () => _jsx("span", { className: "nds-ornament__sep", "aria-hidden": "true" });
/** A label pinned to a place in the world, with a leader line to its anchor. */
export function AnchorLabel({ title, subtitle, state, className, ...rest }) {
    return (_jsxs("div", { ...rest, className: cx(anchorLabelClass(state), className), children: [_jsxs("span", { className: "nds-anchor-label__card", children: [_jsx("b", { children: title }), subtitle && _jsx("span", { children: subtitle })] }), _jsx("span", { className: "nds-anchor-label__leader" }), _jsx("span", { className: "nds-anchor-label__dot" })] }));
}
/** The gaze or pointer cursor in a headset or AR view. */
export function Reticle({ state, value, className, style, ...rest }) {
    return _jsx("span", { "aria-hidden": "true", ...rest, className: cx(reticleClass(state), className), style: { ...(value != null ? { ['--nds-value']: pct(value) } : {}), ...style } });
}
/** A numbered story point whose state shows done, next, live, locked or a cluster. */
export function Waypoint({ state, label, number, className, ...rest }) {
    const icon = waypointIcon(state);
    return (_jsx("span", { ...rest, className: cx(waypointClass(state), className), role: "img", "aria-label": label, children: _jsx("span", { className: "nds-waypoint__pin", children: icon ? _jsx(Icon, { name: icon, size: "sm" }) : _jsx("span", { children: number }) }) }));
}
