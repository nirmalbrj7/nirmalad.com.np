'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import * as React from 'react';
import { buttonClass, cx } from '@nirmal/design-system-core';
import { Icon, renderIcon } from './icon.js';
function useModal(open, onClose) {
    const ref = React.useRef(null);
    const back = React.useRef(null);
    React.useEffect(() => {
        const d = ref.current;
        if (!d)
            return;
        if (open && !d.open) {
            back.current = document.activeElement;
            d.showModal?.();
        }
        if (!open && d.open)
            d.close();
    }, [open]);
    React.useEffect(() => {
        const d = ref.current;
        if (!d)
            return;
        const onC = () => { onClose(); back.current?.focus?.(); };
        d.addEventListener('close', onC);
        return () => d.removeEventListener('close', onC);
    }, [onClose]);
    const onClick = (e) => {
        if (e.target !== e.currentTarget)
            return;
        const r = e.currentTarget.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
            e.currentTarget.close();
    };
    return { ref, onClick };
}
function Head({ id, title, closeLabel, onClose }) {
    return _jsxs("div", { className: "nds-dialog__head", children: [_jsx("h2", { className: "nds-h4", id: id, children: title }), _jsx("button", { type: "button", className: "nds-icon-btn nds-icon-btn--sm", "aria-label": closeLabel, onClick: onClose, children: _jsx(Icon, { name: "close" }) })] });
}
/** A decision that must be dealt with before going on. Native dialog: focus is trapped and the page behind is inert. */
export function Dialog({ open, onClose, title, footer, closeLabel = 'Close', className, children, ...rest }) {
    const id = 'nds' + React.useId().replace(/:/g, '');
    const { ref, onClick } = useModal(open, onClose);
    return (_jsxs("dialog", { ...rest, ref: ref, className: cx('nds-dialog', className), "aria-labelledby": id, onClick: onClick, children: [_jsx(Head, { id: id, title: title, closeLabel: closeLabel, onClose: () => ref.current?.close() }), _jsx("div", { className: "nds-dialog__body", children: children }), footer && _jsx("div", { className: "nds-dialog__foot", children: footer })] }));
}
/** A panel from the bottom (or side) that keeps context visible. */
export function Sheet({ open, onClose, title, footer, side, closeLabel = 'Close', className, children, ...rest }) {
    const id = 'nds' + React.useId().replace(/:/g, '');
    const { ref, onClick } = useModal(open, onClose);
    return (_jsxs("dialog", { ...rest, ref: ref, className: cx('nds-sheet', side && 'nds-sheet--side', className), "aria-labelledby": id, onClick: onClick, children: [_jsx("span", { className: "nds-sheet__handle", "aria-hidden": "true" }), _jsx(Head, { id: id, title: title, closeLabel: closeLabel, onClose: () => ref.current?.close() }), _jsx("div", { className: "nds-sheet__body", children: children }), footer && _jsx("div", { className: "nds-dialog__foot", children: footer })] }));
}
/** A short list of actions from a button. Arrows move, Escape closes, a letter jumps. */
export function Menu({ label, items, triggerVariant = 'secondary', triggerIcon, className, ...rest }) {
    const [open, setOpen] = React.useState(false);
    const id = 'nds' + React.useId().replace(/:/g, '');
    const wrap = React.useRef(null);
    const btn = React.useRef(null);
    const list = React.useRef(null);
    const pending = React.useRef(null);
    const entries = () => Array.from(list.current?.querySelectorAll('[role^="menuitem"]:not(:disabled)') || []);
    const show = (where = 'first') => { pending.current = where; setOpen(true); };
    const hide = (focusBtn) => { setOpen(false); if (focusBtn)
        btn.current?.focus(); };
    React.useEffect(() => {
        if (!open)
            return;
        const it = entries();
        if (pending.current && it.length)
            (pending.current === 'last' ? it[it.length - 1] : it[0]).focus();
        const out = (e) => { if (!wrap.current?.contains(e.target))
            setOpen(false); };
        document.addEventListener('click', out);
        return () => document.removeEventListener('click', out);
    }, [open]);
    const onKey = (e) => {
        const it = entries(), i = it.indexOf(document.activeElement);
        if (e.key === 'Escape') {
            e.preventDefault();
            hide(true);
        }
        else if (e.key === 'ArrowDown') {
            e.preventDefault();
            it[(i + 1) % it.length]?.focus();
        }
        else if (e.key === 'ArrowUp') {
            e.preventDefault();
            it[(i - 1 + it.length) % it.length]?.focus();
        }
        else if (e.key === 'Home') {
            e.preventDefault();
            it[0]?.focus();
        }
        else if (e.key === 'End') {
            e.preventDefault();
            it[it.length - 1]?.focus();
        }
        else if (e.key === 'Tab')
            hide();
        else if (e.key.length === 1)
            it.find((x) => x.textContent?.trim().toLowerCase().startsWith(e.key.toLowerCase()))?.focus();
    };
    return (_jsxs("div", { ...rest, ref: wrap, className: cx('nds-menu', className), children: [_jsxs("button", { ref: btn, id: id, type: "button", className: buttonClass({ variant: triggerVariant }), "aria-haspopup": "menu", "aria-expanded": open, onClick: () => (open ? hide() : show()), onKeyDown: (e) => { if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    show();
                }
                else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    show('last');
                } }, children: [renderIcon(triggerIcon), label, _jsx(Icon, { name: "chevron-down" })] }), _jsx("div", { ref: list, className: "nds-menu__list", role: "menu", "aria-labelledby": id, hidden: !open, onKeyDown: onKey, children: items.map((it, i) => 'separator' in it ? _jsx("hr", { role: "separator" }, i) : (_jsxs("button", { type: "button", tabIndex: -1, disabled: it.disabled, role: it.checked !== undefined ? 'menuitemcheckbox' : 'menuitem', "aria-checked": it.checked, className: 'danger' in it && it.danger ? 'is-danger' : undefined, onClick: () => { it.onSelect?.(); hide(true); }, children: [renderIcon(it.checked !== undefined ? (it.checked ? 'check' : it.icon) : it.icon), it.label, 'kbd' in it && it.kbd && _jsx("kbd", { className: "nds-kbd", children: it.kbd })] }, i))) })] }));
}
/** Rich, non-modal content on a trigger, on the native popover: light dismiss and Escape come free. */
export function Popover({ label, title, triggerVariant = 'secondary', triggerIcon, className, children, ...rest }) {
    const id = 'nds' + React.useId().replace(/:/g, '');
    const pop = React.useRef(null);
    const fallback = () => { if (typeof HTMLElement !== 'undefined' && 'popover' in HTMLElement.prototype)
        return; const p = pop.current; if (p)
        p.style.display = p.style.display === 'flex' ? 'none' : 'flex'; };
    return (_jsxs(_Fragment, { children: [_jsxs("button", { type: "button", className: buttonClass({ variant: triggerVariant }), popoverTarget: id, onClick: fallback, children: [renderIcon(triggerIcon), label] }), _jsxs("div", { ...rest, ref: pop, popover: 'auto', id: id, className: cx('nds-popover', className), children: [title && _jsx("p", { className: "nds-label", children: title }), children] })] }));
}
