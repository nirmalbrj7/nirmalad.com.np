'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from 'react';
import { cx, logoMarkup, rovingIndex, segmentedClass, setMode, storedMode, onModeChange } from '@nirmal/design-system-core';
import { renderIcon } from './icon.js';
export { Icon } from './icon.js';
/** Re-render when a theme script loads late or the theme changes. */
function useThemeTick() {
    const [tick, setTick] = React.useState(0);
    React.useEffect(() => {
        setTick((t) => t + 1);
        return onModeChange(() => setTick((t) => t + 1));
    }, []);
    return tick;
}
/** The Nirmal mark, drawn from the active theme's tokens. */
export function Logo({ size = 40, lockup, label = 'Nirmal', className, style, ...rest }) {
    useThemeTick();
    return _jsx("span", { ...rest, role: "img", "aria-label": label, className: cx('nds-logo', className), style: { ['--nds-logo-size']: size + 'px', ...style }, dangerouslySetInnerHTML: { __html: logoMarkup(size, lockup) }, suppressHydrationWarning: true });
}
/** The theme's pattern as a band or block. Decoration only: never put text on it. */
export function Pattern({ size, height = 40, className, style, ...rest }) {
    return _jsx("div", { ...rest, "aria-hidden": "true", className: cx('nds-pattern', className), style: { ...(size ? { ['--nds-pattern-size']: size + 'px' } : {}), height, ...style } });
}
const MODE_OPTIONS = [
    { value: 'auto', label: 'Auto', icon: 'contrast' }, { value: 'day', label: 'Day', icon: 'sun' },
    { value: 'evening', label: 'Evening', icon: 'sunset' }, { value: 'night', label: 'Night', icon: 'moon' },
    { value: 'bright', label: 'Bright sun', icon: 'eye' },
];
/** Day, Evening, Night, Bright sun or Auto. Applies the mode and remembers it per device. */
export function ModeSwitch({ value, defaultValue = 'auto', onChange, modes, size, label = 'Display mode', apply = true, className, ...rest }) {
    const [inner, setInner] = React.useState(defaultValue);
    React.useEffect(() => { const s = storedMode(); if (s && value === undefined)
        setInner(s); }, [value]);
    const current = value ?? inner;
    const options = MODE_OPTIONS.filter((o) => !modes || modes.includes(o.value));
    const refs = React.useRef([]);
    const pick = (m, focus) => {
        setInner(m);
        if (apply)
            setMode(m);
        onChange?.(m);
        if (focus != null)
            refs.current[focus]?.focus();
    };
    return (_jsx("div", { ...rest, className: cx(segmentedClass(size), className), role: "radiogroup", "aria-label": label, "data-nds-mode-switch": "", children: options.map((o, i) => (_jsxs("button", { ref: (el) => { refs.current[i] = el; }, type: "button", role: "radio", "data-mode": o.value, "aria-checked": current === o.value, tabIndex: current === o.value ? 0 : -1, onClick: () => pick(o.value), onKeyDown: (e) => { const j = rovingIndex(e.key, i, options.length); if (j != null) {
                e.preventDefault();
                pick(options[j].value, j);
            } }, children: [renderIcon(o.icon), o.label] }, o.value))) }));
}
/** The current mode choice, kept in step with every ModeSwitch and NDS.mode. */
export function useMode() {
    const [m, setM] = React.useState('auto');
    React.useEffect(() => { setM(storedMode() || 'auto'); return onModeChange((d) => setM(d.choice)); }, []);
    return [m, (next) => { setMode(next); setM(next); }];
}
