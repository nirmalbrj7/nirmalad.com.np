'use client';
import { jsx as _jsx } from "react/jsx-runtime";
import { iconBody, iconClass } from '@nirmal/design-system-core';
/** A line icon that inherits currentColor and the theme's stroke. */
export function Icon({ name, size, label, className, ...rest }) {
    const a11y = label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true, focusable: 'false' };
    return _jsx("svg", { ...rest, ...a11y, className: iconClass(size, className), "data-nds-i": name, viewBox: "0 0 24 24", dangerouslySetInnerHTML: { __html: iconBody(name) } });
}
export function renderIcon(icon, size, className) {
    if (icon == null || icon === '')
        return null;
    return typeof icon === 'string' ? _jsx(Icon, { name: icon, size: size, className: className }) : icon;
}
