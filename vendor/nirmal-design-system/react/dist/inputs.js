'use client';
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from 'react';
import { calendarMonth, calendarStep, cx, fieldControlClass, formatDate, haptic, illiconMarkup, isoDate, parseDateInput, parseIso, pct, segmentedClass, } from '@nirmal/design-system-core';
import { Icon, renderIcon } from './icon.js';
/** Controlled or uncontrolled value. */
function useControllable(value, defaultValue, onChange) {
    const [inner, setInner] = React.useState(defaultValue);
    const current = value !== undefined ? value : inner;
    return [current, (v) => { if (value === undefined)
            setInner(v); onChange?.(v); }];
}
const describedBy = (...ids) => ids.filter(Boolean).join(' ') || undefined;
function useFieldIds(id) { const auto = React.useId(); const base = id || 'nds' + auto.replace(/:/g, ''); return { id: base, help: base + '-h', error: base + '-e' }; }
function Shell({ ids, label, help, error, optional, className, style, children }) {
    return (_jsxs("div", { className: cx('nds-field', className), style: style, children: [_jsxs("label", { className: "nds-field__label", htmlFor: ids.id, children: [label, optional && _jsxs(_Fragment, { children: [" ", _jsx("span", { className: "nds-field__optional", children: optional })] })] }), children, help && _jsx("p", { className: "nds-field__help", id: ids.help, children: help }), error && _jsxs("p", { className: "nds-field__error", id: ids.error, children: [_jsx(Icon, { name: "error", size: "sm" }), error] })] }));
}
/** Single-line text entry with a visible label, help text and an error message. */
export const TextField = React.forwardRef(function TextField({ label, help, error, optional, id, className, style, icon, affix, onChange, ...input }, ref) {
    const ids = useFieldIds(id);
    return (_jsx(Shell, { ids: ids, label: label, help: help, error: error, optional: optional, className: className, style: style, children: _jsxs("div", { className: fieldControlClass(), children: [renderIcon(icon), _jsx("input", { ...input, ref: ref, id: ids.id, className: "nds-field__input", "aria-invalid": error ? true : undefined, "aria-describedby": describedBy(!!help && ids.help, !!error && ids.error), onChange: (e) => onChange?.(e.target.value, e) }), affix != null && _jsx("span", { className: "nds-field__affix", children: affix })] }) }));
});
/** Multi-line text with an optional character count. */
export const TextArea = React.forwardRef(function TextArea({ label, help, error, optional, id, className, style, showCount, onChange, value, defaultValue = '', rows = 4, ...rest }, ref) {
    const ids = useFieldIds(id);
    const [text, setText] = useControllable(value, defaultValue);
    const counted = showCount && rest.maxLength != null;
    return (_jsxs("div", { className: cx('nds-field', className), style: style, children: [_jsxs("label", { className: "nds-field__label", htmlFor: ids.id, children: [label, optional && _jsxs(_Fragment, { children: [" ", _jsx("span", { className: "nds-field__optional", children: optional })] })] }), _jsx("div", { className: fieldControlClass({ multiline: true }), children: _jsx("textarea", { ...rest, ref: ref, id: ids.id, rows: rows, className: "nds-field__textarea", value: text, "aria-invalid": error ? true : undefined, "aria-describedby": describedBy(counted && ids.id + '-c', !counted && !!help && ids.help, !!error && ids.error), onChange: (e) => { setText(e.target.value); onChange?.(e.target.value, e); } }) }), counted
                ? _jsxs("p", { className: "nds-field__help nds-spread", children: [_jsx("span", { children: help }), _jsxs("span", { id: ids.id + '-c', className: "nds-tabular", children: [text.length, " / ", rest.maxLength] })] })
                : help && _jsx("p", { className: "nds-field__help", id: ids.help, children: help }), error && _jsxs("p", { className: "nds-field__error", id: ids.error, children: [_jsx(Icon, { name: "error", size: "sm" }), error] })] }));
});
/** One choice from five to fifteen, on the native select. */
export const Select = React.forwardRef(function Select({ label, help, error, optional, id, className, style, options, icon, onChange, ...rest }, ref) {
    const ids = useFieldIds(id);
    return (_jsx(Shell, { ids: ids, label: label, help: help, error: error, optional: optional, className: className, style: style, children: _jsxs("div", { className: fieldControlClass({ select: true }), children: [renderIcon(icon), _jsx("select", { ...rest, ref: ref, id: ids.id, className: "nds-field__select", "aria-invalid": error ? true : undefined, "aria-describedby": describedBy(!!help && ids.help, !!error && ids.error), onChange: (e) => onChange?.(e.target.value, e), children: options.map((o) => typeof o === 'string' ? _jsx("option", { value: o, children: o }, o) : _jsx("option", { value: o.value, disabled: o.disabled, children: o.label }, o.value)) }), _jsx(Icon, { name: "chevron-down" })] }) }));
});
/** An option that is on or off inside a form. The whole row is the hit area. */
export const Checkbox = React.forwardRef(function Checkbox({ label, indeterminate, onChange, className, style, ...rest }, ref) {
    const inner = React.useRef(null);
    React.useImperativeHandle(ref, () => inner.current);
    React.useEffect(() => { if (inner.current)
        inner.current.indeterminate = !!indeterminate; }, [indeterminate]);
    return _jsxs("label", { className: cx('nds-check', className), style: style, children: [_jsx("input", { ...rest, ref: inner, type: "checkbox", onChange: (e) => onChange?.(e.target.checked, e) }), " ", label] });
});
/** Groups checkboxes or radios under a legend. */
export function Fieldset({ legend, className, children, ...rest }) {
    return _jsxs("fieldset", { ...rest, className: cx('nds-fieldset', className), children: [_jsx("legend", { className: "nds-field__label", children: legend }), children] });
}
export const Radio = React.forwardRef(function Radio({ label, className, style, ...rest }, ref) {
    return _jsxs("label", { className: cx('nds-radio', className), style: style, children: [_jsx("input", { ...rest, ref: ref, type: "radio" }), " ", label] });
});
/** Exactly one of two to five visible options. */
export function RadioGroup({ legend, options, value, defaultValue = '', onChange, name, ...rest }) {
    const auto = React.useId();
    const [v, setV] = useControllable(value, defaultValue, onChange);
    return (_jsx(Fieldset, { legend: legend, ...rest, children: options.map((o) => {
            const opt = typeof o === 'string' ? { value: o, label: o } : o;
            return (_jsx(Radio, { name: name || auto, value: opt.value, label: opt.label, disabled: 'disabled' in opt ? opt.disabled : undefined, checked: v === opt.value, onChange: () => setV(opt.value) }, opt.value));
        }) }));
}
/** A setting that changes at once. The label says what is on. */
export const Switch = React.forwardRef(function Switch({ label, description, hideLabel, onChange, haptic: h = 'select', className, style, ...rest }, ref) {
    return (_jsxs("label", { className: cx('nds-switch', className), style: style, children: [hideLabel ? _jsx("span", { className: "nds-visually-hidden", children: label })
                : _jsxs("span", { className: "nds-switch__text", children: [_jsx("span", { children: label }), description && _jsx("span", { className: "nds-switch__desc", children: description })] }), _jsx("input", { ...rest, ref: ref, type: "checkbox", role: "switch", onChange: (e) => { if (h)
                    haptic(h); onChange?.(e.target.checked, e); } })] }));
});
/** A value from a range, always shown next to its label. Steps tick on touch devices. */
export function Slider({ label, value, defaultValue, min = 0, max = 100, step = 1, unit = '', onChange, id, className, style, ...rest }) {
    const ids = useFieldIds(id);
    const [v, setV] = useControllable(value, defaultValue ?? min, onChange);
    return (_jsxs("div", { className: cx('nds-field', className), style: style, children: [_jsxs("div", { className: "nds-spread", children: [_jsx("label", { className: "nds-field__label", htmlFor: ids.id, children: label }), _jsxs("output", { htmlFor: ids.id, className: "nds-label nds-tabular", children: [v, unit] })] }), _jsx("input", { ...rest, type: "range", className: "nds-slider", id: ids.id, min: min, max: max, step: step, value: v, "aria-valuetext": unit ? `${v}${unit}` : undefined, style: { ['--nds-fill']: pct(v - min, max - min) }, onChange: (e) => { const n = Number(e.target.value); if (n !== v)
                    haptic('select'); setV(n); } })] }));
}
/** Two to five views of the same content. Native radios, so arrow keys and forms just work. */
export function SegmentedControl({ label, options, value, defaultValue, onChange, size, name, className, ...rest }) {
    const auto = React.useId();
    const opts = options.map((o) => (typeof o === 'string' ? { value: o, label: o } : o));
    const [v, setV] = useControllable(value, defaultValue ?? opts[0]?.value ?? '', onChange);
    return (_jsx("div", { ...rest, className: cx(segmentedClass(size), className), role: "radiogroup", "aria-label": label, children: opts.map((o) => (_jsxs("label", { children: [_jsx("input", { type: "radio", name: name || auto, value: o.value, checked: v === o.value, onChange: () => { haptic('select'); setV(o.value); } }), renderIcon(o.icon), o.label] }, o.value))) }));
}
/** A search field with a clear button and an optional "/" shortcut. */
export function Search({ label, value, defaultValue = '', onChange, onClear, shortcut = true, id, className, style, placeholder, ...rest }) {
    const ids = useFieldIds(id);
    const [v, setV] = useControllable(value, defaultValue, onChange);
    const input = React.useRef(null);
    React.useEffect(() => {
        if (!shortcut)
            return;
        const fn = (e) => {
            const a = document.activeElement;
            if (e.key === '/' && !/input|textarea|select/i.test(a?.tagName || '') && !a?.isContentEditable) {
                e.preventDefault();
                input.current?.focus();
            }
        };
        document.addEventListener('keydown', fn);
        return () => document.removeEventListener('keydown', fn);
    }, [shortcut]);
    return (_jsxs("div", { className: cx('nds-search', className), style: style, children: [_jsx("label", { htmlFor: ids.id, className: "nds-visually-hidden", children: label }), _jsx(Icon, { name: "search" }), _jsx("input", { ...rest, ref: input, id: ids.id, type: "search", placeholder: placeholder || ' ', value: v, onChange: (e) => setV(e.target.value) }), _jsx("button", { type: "button", className: "nds-search__clear", "aria-label": "Clear search", onClick: () => { setV(''); onClear?.(); input.current?.focus(); }, children: _jsx(Icon, { name: "close", size: "sm" }) }), shortcut && _jsx("kbd", { className: "nds-kbd", "aria-hidden": "true", children: "/" })] }));
}
/** A month grid. Arrow keys move by day and week; the month follows. */
export function Calendar({ value, defaultValue, onChange, weekStart = 0, label = 'Choose date', className, ...rest }) {
    const [v, setV] = useControllable(value, defaultValue ?? isoDate(new Date()), onChange);
    const sel = parseIso(v);
    const [view, setView] = React.useState({ y: sel.getFullYear(), m: sel.getMonth() });
    const [focusIso, setFocusIso] = React.useState(null);
    const grid = React.useRef(null);
    const today = isoDate(new Date());
    React.useEffect(() => { const d = parseIso(v); setView({ y: d.getFullYear(), m: d.getMonth() }); }, [v]);
    React.useEffect(() => { if (focusIso)
        grid.current?.querySelector(`[data-date="${focusIso}"]`)?.focus(); }, [focusIso, view]);
    const month = calendarMonth(view.y, view.m, weekStart);
    const tabbable = month.days.some((d) => d.iso === (focusIso || v)) ? (focusIso || v) : month.days[0].iso;
    const step = (n) => setView(({ y, m }) => { const d = new Date(y, m + n, 1); return { y: d.getFullYear(), m: d.getMonth() }; });
    return (_jsxs("div", { ...rest, className: cx('nds-calendar', className), role: "group", "aria-label": label, children: [_jsxs("div", { className: "nds-calendar__head", children: [_jsx("button", { type: "button", className: "nds-icon-btn nds-icon-btn--sm", "aria-label": "Previous month", onClick: () => step(-1), children: _jsx(Icon, { name: "chevron-left" }) }), _jsx("span", { "aria-live": "polite", children: month.title }), _jsx("button", { type: "button", className: "nds-icon-btn nds-icon-btn--sm", "aria-label": "Next month", onClick: () => step(1), children: _jsx(Icon, { name: "chevron-right" }) })] }), _jsxs("div", { className: "nds-calendar__grid", ref: grid, children: [month.weekdays.map((d) => _jsx("span", { className: "nds-calendar__dow", "aria-hidden": "true", children: d }, d)), Array.from({ length: month.blanks }, (_, i) => _jsx("span", {}, 'b' + i)), month.days.map((d) => (_jsx("button", { type: "button", className: "nds-calendar__day", "data-date": d.iso, "aria-label": d.label, "aria-pressed": d.iso === v, "aria-current": d.iso === today ? 'date' : undefined, tabIndex: d.iso === tabbable ? 0 : -1, onClick: () => { haptic('select'); setV(d.iso); setFocusIso(d.iso); }, onKeyDown: (e) => { const n = calendarStep(d.iso, e.key); if (!n)
                            return; e.preventDefault(); const nd = parseIso(n); setView({ y: nd.getFullYear(), m: nd.getMonth() }); setFocusIso(n); }, children: d.day }, d.iso)))] })] }));
}
/** A typed date field with a calendar beside it. Typing is always allowed. */
export function DatePicker({ label, help, optional, id, className, style, value, defaultValue, onChange, weekStart, calendarLabel, invalidMessage = 'Enter a date like 15 Dec 2026' }) {
    const ids = useFieldIds(id);
    const [v, setV] = useControllable(value, defaultValue ?? isoDate(new Date()), onChange);
    const [text, setText] = React.useState(formatDate(parseIso(v)));
    const [bad, setBad] = React.useState(false);
    React.useEffect(() => { setText(formatDate(parseIso(v))); setBad(false); }, [v]);
    const commit = () => { const iso = parseDateInput(text); if (iso) {
        setBad(false);
        setV(iso);
        setText(formatDate(parseIso(iso)));
    }
    else
        setBad(true); };
    return (_jsxs("div", { className: cx('nds-stack', className), style: style, children: [_jsx(Shell, { ids: ids, label: label, help: help, optional: optional, error: bad ? invalidMessage : undefined, children: _jsxs("div", { className: fieldControlClass(), children: [_jsx(Icon, { name: "calendar" }), _jsx("input", { id: ids.id, className: "nds-field__input", value: text, "aria-invalid": bad || undefined, "aria-describedby": describedBy(!!help && ids.help, bad && ids.error), onChange: (e) => setText(e.target.value), onBlur: commit, onKeyDown: (e) => { if (e.key === 'Enter')
                                commit(); } })] }) }), _jsx(Calendar, { value: v, onChange: setV, weekStart: weekStart, label: calendarLabel || (typeof label === 'string' ? 'Choose ' + label.toLowerCase() : 'Choose date') })] }));
}
/** A drop zone with a real file input inside: click, keyboard and drag all work. */
export function FileUpload({ title = 'Drop files here', hint, onFiles, illicon = 'upload', className, style, multiple = true, ...rest }) {
    const [over, setOver] = React.useState(false);
    const [art, setArt] = React.useState('');
    React.useEffect(() => setArt(illiconMarkup(illicon)), [illicon]);
    return (_jsxs("label", { className: cx('nds-dropzone', over && 'is-dragover', className), style: style, onDragEnter: () => setOver(true), onDragOver: () => setOver(true), onDragLeave: () => setOver(false), onDrop: () => setOver(false), children: [_jsx("input", { ...rest, type: "file", multiple: multiple, onChange: (e) => onFiles?.(Array.from(e.target.files || [])) }), _jsx("span", { className: "nds-dropzone__art", "aria-hidden": "true", dangerouslySetInnerHTML: { __html: art } }), _jsx("span", { className: "nds-label-lg", children: title }), hint && _jsx("span", { className: "nds-body-sm nds-text-muted", children: hint })] }));
}
/** Per-file progress, success and failure under a FileUpload. */
export function FileList({ files, className, ...rest }) {
    return (_jsx("ul", { ...rest, className: cx('nds-filelist', className), children: files.map((f, i) => (_jsxs("li", { className: f.error ? 'is-error' : undefined, children: [_jsx(Icon, { name: f.icon || 'file' }), _jsxs("span", { className: "nds-filelist__name", children: [f.name, f.progress != null && !f.done && !f.error && _jsx("span", { className: "nds-progress nds-progress--inline", role: "progressbar", "aria-valuenow": f.progress, "aria-valuemin": 0, "aria-valuemax": 100, "aria-label": 'Uploading ' + f.name, style: { ['--nds-value']: f.progress + '%' } }), f.error && _jsx("span", { className: "nds-field__error", children: f.error })] }), f.error ? (f.onRetry && _jsx("button", { type: "button", className: "nds-btn nds-btn--ghost nds-btn--sm", onClick: f.onRetry, children: "Retry" }))
                    : _jsx("span", { className: "nds-caption nds-text-muted", children: f.progress != null && !f.done ? f.progress + '%' : f.size }), f.done && _jsx(Icon, { name: "success", label: "Uploaded", style: { color: 'var(--nds-success-text)' } })] }, f.name + i))) }));
}
