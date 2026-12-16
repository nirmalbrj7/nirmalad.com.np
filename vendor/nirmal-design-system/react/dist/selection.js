'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { avatarClass, badgeClass, chipClass, cx, haptic, initials } from '@nirmal/design-system-core';
import { Icon, renderIcon } from './icon.js';
/** Compact filters, chosen values and small actions. */
export function Chip({ variant = 'filter', pressed, onPressedChange, onRemove, removeLabel, icon, className, children, disabled, onClick, ...rest }) {
    const cls = cx(chipClass(variant), className);
    if (variant === 'input') {
        return _jsxs("span", { ...rest, className: cls, children: [renderIcon(icon, 'sm'), children, _jsx("button", { type: "button", "aria-label": removeLabel || `Remove ${typeof children === 'string' ? children : ''}`.trim(), onClick: onRemove, disabled: disabled, children: _jsx(Icon, { name: "close", size: "sm" }) })] });
    }
    const lead = icon ?? (variant === 'filter' && pressed ? 'check' : undefined);
    return (_jsxs("button", { type: "button", ...rest, className: cls, disabled: disabled, "aria-pressed": variant === 'filter' ? !!pressed : undefined, onClick: (e) => { if (variant === 'filter') {
            haptic('select');
            onPressedChange?.(!pressed);
        } onClick?.(e); }, children: [renderIcon(lead, 'sm'), children] }));
}
/** A short status or count. Always pair the colour with a word. */
export function Badge({ tone, solid, icon, className, children, ...rest }) {
    return _jsxs("span", { ...rest, className: cx(badgeClass({ tone, solid }), className), children: [renderIcon(icon, 'xs'), children] });
}
/** Puts a count or an unread dot on the corner of an icon button. */
export function BadgeAnchor({ count, tone = 'sun', className, children, ...rest }) {
    return _jsxs("span", { ...rest, className: cx('nds-badge-anchor', className), children: [children, count != null ? _jsx("span", { className: badgeClass({ tone, solid: true, count: true }), "aria-hidden": "true", children: count }) : _jsx("span", { className: "nds-badge--dot", "aria-hidden": "true" })] });
}
/** A photo, or initials on a tinted ground. */
export function Avatar({ name, src, size, alt, online, decorative, className, ...rest }) {
    const a11y = decorative ? { 'aria-hidden': true } : { role: 'img', 'aria-label': online ? `${name}, online` : name };
    return (_jsxs("span", { ...rest, ...a11y, className: cx(avatarClass({ size, alt }), className), children: [src ? _jsx("img", { src: src, alt: "" }) : initials(name), online && _jsx("span", { className: "nds-avatar__status" })] }));
}
/** Overlapping avatars ending with a count. */
export function AvatarGroup({ label, people, max = 3, size = 'sm', className, ...rest }) {
    const shown = people.slice(0, max), more = people.length - shown.length;
    return (_jsxs("span", { ...rest, className: cx('nds-avatar-group', className), role: "img", "aria-label": label, children: [shown.map((p, i) => _jsx(Avatar, { name: p.name, src: p.src, alt: p.alt ?? i % 2 === 1, size: size, decorative: true }, p.name + i)), more > 0 && _jsxs("span", { className: avatarClass({ size, more: true }), "aria-hidden": "true", children: ["+", more] })] }));
}
