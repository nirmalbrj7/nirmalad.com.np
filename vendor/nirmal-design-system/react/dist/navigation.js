'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import * as React from 'react';
import { cx, pageItems, rovingIndex } from '@nirmal/design-system-core';
import { Icon, renderIcon } from './icon.js';
import { Logo } from './brand.js';
/** The top app bar. */
export function NavBar({ start, title, links, actions, glass, navLabel = 'Main', className, ...rest }) {
    return (_jsxs("header", { ...rest, className: cx('nds-navbar', glass && 'nds-navbar--glass', className), children: [start, title && _jsx("span", { className: "nds-navbar__title", children: title }), links && _jsx("nav", { className: "nds-navbar__nav", "aria-label": navLabel, children: links.map((l) => _jsx("a", { href: l.href, "aria-current": l.current ? 'page' : undefined, onClick: l.onClick, children: l.label }, l.href + l.label)) }), actions && _jsx("div", { className: "nds-navbar__actions", children: actions })] }));
}
/** The logo lockup as a home link, for NavBar's start slot. */
export function NavBarBrand({ href = '/', label = 'Nirmal home', size = 32 }) {
    return _jsxs("a", { href: href, className: "nds-logo", style: { ['--nds-logo-size']: size + 'px' }, "aria-label": label, children: [_jsx(Logo, { size: size, "aria-hidden": "true" }), _jsx("span", { className: "nds-logo__word", children: "Nirmal" })] });
}
/** Side navigation for five or more destinations. */
export function Sidebar({ label, groups, rail, className, ...rest }) {
    return (_jsx("nav", { ...rest, className: cx('nds-sidebar', rail && 'nds-sidebar--rail', className), "aria-label": label, children: groups.map((g, gi) => _jsxs(React.Fragment, { children: [g.label && !rail && _jsx("p", { className: "nds-sidebar__group", children: g.label }), g.items.map((it) => (_jsxs("a", { href: it.href, "aria-current": it.current ? 'page' : undefined, "aria-label": rail ? it.label : undefined, onClick: it.onClick, children: [renderIcon(it.icon), !rail && it.label, !rail && it.badge != null && _jsx("span", { className: "nds-badge nds-badge--primary", children: it.badge })] }, it.href + it.label)))] }, gi)) }));
}
/** Three to five destinations on phones, always icon and label. */
export function BottomNav({ label = 'Main', items, className, ...rest }) {
    return (_jsx("nav", { ...rest, className: cx('nds-bottomnav', className), "aria-label": label, children: items.map((it) => _jsxs("a", { href: it.href, className: it.primary ? 'nds-bottomnav__primary' : undefined, "aria-current": it.current ? 'page' : undefined, onClick: it.onClick, children: [renderIcon(it.icon), _jsx("span", { children: it.label })] }, it.href + it.label)) }));
}
/** Related views of one object. Arrow keys move between tabs; Home and End jump. */
export function Tabs({ label, tabs, value, defaultValue, onChange, className, ...rest }) {
    const base = 'nds' + React.useId().replace(/:/g, '');
    const [inner, setInner] = React.useState(defaultValue ?? tabs[0]?.id);
    const current = value ?? inner;
    const refs = React.useRef([]);
    const select = (id, focus) => { setInner(id); onChange?.(id); if (focus != null)
        refs.current[focus]?.focus(); };
    return (_jsxs("div", { ...rest, className: cx('nds-tabs', className), children: [_jsx("div", { className: "nds-tabs__list", role: "tablist", "aria-label": label, children: tabs.map((t, i) => (_jsxs("button", { ref: (el) => { refs.current[i] = el; }, type: "button", role: "tab", id: `${base}-t-${t.id}`, "aria-controls": `${base}-p-${t.id}`, "aria-selected": current === t.id, tabIndex: current === t.id ? 0 : -1, onClick: () => select(t.id), onKeyDown: (e) => { const j = rovingIndex(e.key, i, tabs.length, { vertical: false, homeEnd: true }); if (j != null) {
                        e.preventDefault();
                        select(tabs[j].id, j);
                    } }, children: [t.label, t.badge != null && _jsxs(_Fragment, { children: [" ", _jsx("span", { className: "nds-badge", children: t.badge })] })] }, t.id))) }), tabs.map((t) => (_jsx("div", { className: "nds-tabs__panel", role: "tabpanel", id: `${base}-p-${t.id}`, "aria-labelledby": `${base}-t-${t.id}`, hidden: current !== t.id, tabIndex: 0, children: typeof t.content === 'string' ? _jsx("p", { className: "nds-body", children: t.content }) : t.content }, t.id)))] }));
}
/** Where a page sits. The last item is the current page and is not a link. */
export function Breadcrumbs({ items, label = 'Breadcrumb', className, ...rest }) {
    return (_jsx("nav", { ...rest, className: cx('nds-breadcrumbs', className), "aria-label": label, children: _jsx("ol", { children: items.map((it, i) => i === items.length - 1
                ? _jsx("li", { "aria-current": "page", children: it.label }, i)
                : _jsx("li", { children: _jsx("a", { href: it.href, children: it.label }) }, i)) }) }));
}
/** Page links with the first, last, current and neighbouring pages. */
export function Pagination({ page, count, onChange, hrefFor = (p) => `?page=${p}`, label = 'Results pages', className, ...rest }) {
    const go = (p) => (e) => { if (onChange) {
        e.preventDefault();
        onChange(p);
    } };
    const edge = (p, lbl, icon, off) => off
        ? _jsx("a", { className: "nds-icon-btn", "aria-label": lbl, "aria-disabled": "true", role: "link", children: _jsx(Icon, { name: icon }) })
        : _jsx("a", { href: hrefFor(p), className: "nds-icon-btn", "aria-label": lbl, onClick: go(p), children: _jsx(Icon, { name: icon }) });
    return (_jsxs("nav", { ...rest, className: cx('nds-pagination', className), "aria-label": label, children: [edge(page - 1, 'Previous page', 'chevron-left', page <= 1), pageItems(page, count).map((p, i) => p === 'gap' ? _jsx("span", { "aria-hidden": "true", children: "\u2026" }, 'g' + i)
                : _jsx("a", { href: hrefFor(p), "aria-current": p === page ? 'page' : undefined, onClick: go(p), children: p }, p)), edge(page + 1, 'Next page', 'chevron-right', page >= count)] }));
}
/** Progress through a fixed sequence: done, current and upcoming steps. */
export function Stepper({ label, steps, current, className, ...rest }) {
    return (_jsx("ol", { ...rest, className: cx('nds-stepper', className), "aria-label": label, children: steps.map((s, i) => (_jsxs("li", { className: i < current ? 'is-done' : undefined, "aria-current": i === current ? 'step' : undefined, children: [_jsx("span", { className: "nds-stepper__dot", children: i < current ? _jsx(Icon, { name: "check", size: "sm" }) : i + 1 }), _jsxs("span", { className: "nds-stepper__label", children: [s, i < current && _jsx("span", { className: "nds-visually-hidden", children: ", done" })] })] }, i))) }));
}
