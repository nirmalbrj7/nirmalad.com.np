'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import * as React from 'react';
import { copyText, cx, dlClass, entryClass, galleryClass, pageSectionClass, wrapIndex } from '@nirmal/design-system-core';
import { Icon, renderIcon } from './icon.js';
const Heading = ({ level, ...rest }) => React.createElement('h' + level, rest);
const useNdsId = (given) => { const auto = 'nds' + React.useId().replace(/:/g, ''); return given || auto; };
/** The first focusable thing on the page: jumps past the header to main#content. */
export function SkipLink({ href = '#content', className, children = 'Skip to content', ...rest }) {
    return _jsx("a", { ...rest, href: href, className: cx('nds-skip-link', className), children: children });
}
/** The top of a content page. Extra children go under the lede. */
export function PageHeader({ overline, title, lede, actions, aside, asideLabel, className, children, ...rest }) {
    return (_jsxs("header", { ...rest, className: cx('nds-page-header', className), children: [_jsxs("div", { className: "nds-page-header__main", children: [overline != null && _jsx("p", { className: "nds-overline nds-page-header__overline", children: overline }), _jsx("h1", { className: "nds-h1", children: title }), lede != null && _jsx("div", { className: "nds-page-header__lede", children: lede }), children, actions != null && _jsx("div", { className: "nds-page-header__actions", children: actions })] }), aside != null && _jsx("aside", { className: "nds-page-header__aside", "aria-label": asideLabel, children: aside })] }));
}
/** A titled part of a page with the heading in its own column. */
export function PageSection({ title, note, level = 2, stacked, id, className, children, ...rest }) {
    const hid = useNdsId(id ? id + '-title' : undefined);
    return (_jsxs("section", { ...rest, id: id, className: cx(pageSectionClass(stacked), className), "aria-labelledby": hid, children: [_jsxs("div", { className: "nds-page-section__head", children: [_jsx(Heading, { level: level, id: hid, className: "nds-h3", children: title }), note != null && _jsx("p", { className: "nds-page-section__note", children: note })] }), _jsx("div", { className: "nds-page-section__body", children: children })] }));
}
/** Dated items in a column: jobs, awards, talks, a timeline. */
export function EntryList({ ordered = true, className, ...rest }) {
    return React.createElement(ordered ? 'ol' : 'ul', { ...rest, className: cx('nds-entries', className) });
}
export function Entry({ meta, title, sub, href, milestone, level = 3, className, children, ...rest }) {
    return (_jsxs("li", { ...rest, className: cx(entryClass(milestone), className), children: [meta != null && _jsx("p", { className: "nds-entry__meta", children: meta }), _jsxs("div", { className: "nds-entry__body", children: [title != null && _jsx(Heading, { level: level, className: "nds-entry__title", children: href ? _jsx("a", { href: href, children: title }) : title }), sub != null && _jsx("p", { className: "nds-entry__sub", children: sub }), children] })] }));
}
function FooterCol({ col }) {
    const hid = useNdsId();
    return (_jsxs("nav", { className: "nds-footer__col", "aria-labelledby": hid, children: [_jsx("h2", { className: "nds-footer__heading", id: hid, children: col.label }), _jsx("ul", { className: "nds-footer__links", children: col.links.map((l) => (_jsx("li", { children: _jsxs("a", { href: l.href, onClick: l.onClick, ...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {}), children: [l.label, l.external && _jsx(Icon, { name: "external", size: "sm" }), l.external && _jsx("span", { className: "nds-visually-hidden", children: " (opens in a new tab)" })] }) }, l.href + l.label))) })] }));
}
/** The foot of every page: a line about the site, columns of links and a base row. */
export function SiteFooter({ intro, columns, base, className, children, ...rest }) {
    return (_jsx("footer", { ...rest, className: cx('nds-footer', className), children: _jsxs("div", { className: "nds-footer__inner", children: [intro != null && _jsx("div", { className: "nds-footer__intro", children: intro }), _jsx("div", { className: "nds-footer__cols", children: columns.map((c) => _jsx(FooterCol, { col: c }, c.label)) }), children, base != null && _jsx("div", { className: "nds-footer__base", children: base })] }) }));
}
/** Named facts about one thing. Pass items, or DescriptionItem children. */
export function DescriptionList({ items, grid, className, children, ...rest }) {
    return (_jsxs("dl", { ...rest, className: cx(dlClass(grid), className), children: [items?.map((it, i) => _jsx(DescriptionRow, { term: it.term, note: it.note, children: it.value }, i)), children] }));
}
export function DescriptionRow({ term, note, children }) {
    return _jsxs("div", { className: "nds-dl__item", children: [_jsx("dt", { children: term }), _jsx("dd", { children: children }), note != null && _jsx("dd", { className: "nds-dl__note", children: note })] });
}
/** How something was done, in order. Children are Steps. */
export function StepList({ className, ...rest }) {
    return _jsx("ol", { ...rest, className: cx('nds-steplist', className) });
}
export function Step({ title, level = 3, children, ...rest }) {
    return _jsxs("li", { ...rest, children: [_jsx(Heading, { level: level, className: "nds-steplist__title", children: title }), children] });
}
/** A picture with its caption and credit. Children replace the img. */
export function Figure({ src, alt = '', caption, credit, ratio, width, height, eager, onZoom, zoomLabel, className, style, children, ...rest }) {
    return (_jsxs("figure", { ...rest, className: cx('nds-figure', className), style: ratio ? { ['--nds-figure-ratio']: ratio, ...style } : style, children: [_jsxs("div", { className: "nds-figure__media", children: [children ?? _jsx("img", { src: src, alt: alt, width: width, height: height, loading: eager ? undefined : 'lazy', decoding: "async", onClick: onZoom, style: onZoom ? { cursor: 'zoom-in' } : undefined }), onZoom && _jsx("button", { type: "button", className: "nds-figure__zoom", "aria-label": zoomLabel ?? `View larger: ${alt}`, onClick: onZoom, children: _jsx(Icon, { name: "expand" }) })] }), (caption != null || credit != null) && _jsxs("figcaption", { className: "nds-figure__caption", children: [caption, credit != null && _jsx("span", { className: "nds-figure__credit", children: credit })] })] }));
}
/** A set of Figures in even columns, or a scrolling strip. */
export function Gallery({ strip, label, min, as = 'div', className, style, ...rest }) {
    return React.createElement(as, {
        ...rest,
        className: cx(galleryClass(strip), className),
        style: min ? { ['--nds-gallery-min']: min, ...style } : style,
        ...(strip ? { role: 'region', tabIndex: 0, 'aria-label': label } : label ? { 'aria-label': label } : {}),
    });
}
/** A video from another site that loads nothing until play is pressed. */
export function VideoEmbed({ title, src, poster, meta, className, ...rest }) {
    const [playing, setPlaying] = React.useState(false);
    return (_jsx("div", { ...rest, className: cx('nds-video', className), children: playing
            ? _jsx("iframe", { src: src, title: title, allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture", allowFullScreen: true, referrerPolicy: "strict-origin-when-cross-origin" })
            : _jsxs("button", { type: "button", className: "nds-video__poster", "aria-label": `Play: ${title}`, onClick: () => setPlaying(true), children: [poster && _jsx("img", { src: poster, alt: "", loading: "lazy", decoding: "async" }), _jsx("span", { className: "nds-video__play", children: _jsx(Icon, { name: "play" }) }), _jsx("span", { className: "nds-video__title", children: meta ? `${title} · ${meta}` : title })] }) }));
}
/** Code or a citation to copy, with a copy button. */
export function CodeBlock({ label, code, copyLabel, copiedLabel = 'Copied', onCopied, className, ...rest }) {
    const [copied, setCopied] = React.useState(false);
    const timer = React.useRef(undefined);
    React.useEffect(() => () => clearTimeout(timer.current), []);
    const copy = async () => {
        const ok = await copyText(code);
        onCopied?.(ok);
        if (!ok)
            return;
        setCopied(true);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setCopied(false), 2000);
    };
    return (_jsxs("div", { ...rest, className: cx('nds-codeblock', className), children: [_jsxs("div", { className: "nds-codeblock__head", children: [_jsx("span", { className: "nds-codeblock__label", children: label }), _jsxs("button", { type: "button", className: cx('nds-codeblock__copy', copied && 'is-copied'), onClick: copy, children: [_jsx(Icon, { name: copied ? 'check' : 'copy', size: "sm" }), copied ? copiedLabel : (copyLabel ?? `Copy ${label}`)] })] }), _jsx("pre", { tabIndex: 0, children: _jsx("code", { children: code }) }), _jsx("span", { className: "nds-visually-hidden", role: "status", children: copied ? copiedLabel : '' })] }));
}
/** A key to press. */
export function Kbd({ className, ...rest }) {
    return _jsx("kbd", { ...rest, className: cx('nds-kbd', className) });
}
/* ---------------------------------------------------------------- overlays */
function useNativeModal(open, onClose) {
    const ref = React.useRef(null);
    const back = React.useRef(null);
    const closeRef = React.useRef(onClose);
    closeRef.current = onClose;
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
        const onC = () => { closeRef.current(); back.current?.focus?.(); };
        d.addEventListener('close', onC);
        return () => d.removeEventListener('close', onC);
    }, []);
    React.useEffect(() => {
        if (!open || typeof document === 'undefined')
            return;
        const root = document.documentElement;
        const prev = root.style.overflow;
        root.style.overflow = 'hidden';
        return () => { root.style.overflow = prev; };
    }, [open]);
    return ref;
}
/** One picture of a set as large as the screen allows. Arrow keys move, Z zooms, Escape closes. */
export function Lightbox({ open, onClose, items, index, onIndexChange, closeLabel = 'Close', className, ...rest }) {
    const ref = useNativeModal(open, onClose);
    const [zoomed, setZoomed] = React.useState(false);
    const n = items.length;
    const item = items[wrapIndex(index, n)];
    const go = (i) => { setZoomed(false); onIndexChange(wrapIndex(i, n)); };
    React.useEffect(() => { if (!open)
        setZoomed(false); }, [open]);
    const onKey = (e) => {
        if (e.target instanceof HTMLInputElement)
            return;
        if (e.key === 'ArrowRight' && n > 1) {
            e.preventDefault();
            go(index + 1);
        }
        else if (e.key === 'ArrowLeft' && n > 1) {
            e.preventDefault();
            go(index - 1);
        }
        else if (e.key.toLowerCase() === 'z' && !e.metaKey && !e.ctrlKey)
            setZoomed((z) => !z);
    };
    return (_jsxs("dialog", { ...rest, ref: ref, className: cx('nds-lightbox', className), "aria-label": item?.alt || 'Picture', onKeyDown: onKey, children: [_jsxs("div", { className: "nds-lightbox__bar", children: [_jsx("p", { className: "nds-lightbox__title", children: item?.title }), n > 1 && _jsxs("span", { className: "nds-lightbox__count", children: [wrapIndex(index, n) + 1, " of ", n] }), _jsx("button", { type: "button", className: "nds-lightbox__btn", "aria-label": zoomed ? 'Fit to screen' : 'Zoom to full size', "aria-pressed": zoomed, onClick: () => setZoomed((z) => !z), children: _jsx(Icon, { name: zoomed ? 'collapse' : 'expand' }) }), _jsx("button", { type: "button", className: "nds-lightbox__btn", "aria-label": closeLabel, onClick: () => ref.current?.close(), children: _jsx(Icon, { name: "close" }) })] }), _jsxs("div", { className: cx('nds-lightbox__stage', zoomed && 'is-zoomed'), onClick: (e) => { if (e.target === e.currentTarget)
                    ref.current?.close(); }, children: [open && item && _jsx("img", { src: item.src, alt: item.alt, onClick: () => setZoomed((z) => !z), style: { cursor: zoomed ? 'zoom-out' : 'zoom-in' } }, item.src), n > 1 && _jsxs(_Fragment, { children: [_jsx("button", { type: "button", className: "nds-lightbox__btn nds-lightbox__nav nds-lightbox__nav--prev", "aria-label": "Previous picture", onClick: () => go(index - 1), children: _jsx(Icon, { name: "chevron-left" }) }), _jsx("button", { type: "button", className: "nds-lightbox__btn nds-lightbox__nav nds-lightbox__nav--next", "aria-label": "Next picture", onClick: () => go(index + 1), children: _jsx(Icon, { name: "chevron-right" }) })] })] }), _jsxs("div", { className: "nds-lightbox__foot", children: [item?.caption != null && _jsx("p", { className: "nds-lightbox__caption", children: item.caption }), item?.credit != null && _jsx("p", { className: "nds-lightbox__credit", children: item.credit }), n > 1 && _jsx("div", { className: "nds-lightbox__thumbs", children: items.map((it, i) => _jsx("button", { type: "button", "aria-label": `Show picture ${i + 1}`, "aria-current": i === wrapIndex(index, n) || undefined, onClick: () => go(i), children: open && _jsx("img", { src: it.thumb ?? it.src, alt: "", loading: "lazy" }) }, it.src + i)) })] })] }));
}
/** Search everything from one box and jump to a result with the keyboard. */
export function CommandPalette({ open, onClose, label = 'Search', inputLabel = 'Search', placeholder, query, onQueryChange, groups, onSelect, emptyText = 'Nothing matches that search.', hints = true, className, ...rest }) {
    const ref = useNativeModal(open, onClose);
    const base = useNdsId();
    const flat = groups.flatMap((g) => g.items);
    const [active, setActive] = React.useState(0);
    React.useEffect(() => { setActive(0); }, [query, flat.length]);
    const cur = flat.length ? wrapIndex(active, flat.length) : -1;
    const optId = (i) => `${base}-o${i}`;
    React.useEffect(() => { if (cur >= 0 && open)
        document.getElementById(optId(cur))?.scrollIntoView?.({ block: 'nearest' }); }, [cur, open]); // eslint-disable-line react-hooks/exhaustive-deps
    const onKey = (e) => {
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setActive(cur + 1);
        }
        else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setActive(cur - 1);
        }
        else if (e.key === 'Enter' && cur >= 0) {
            e.preventDefault();
            onSelect(flat[cur]);
        }
    };
    let k = -1;
    return (_jsxs("dialog", { ...rest, ref: ref, className: cx('nds-command', className), "aria-label": label, onClick: (e) => { if (e.target === e.currentTarget)
            ref.current?.close(); }, children: [_jsxs("div", { className: "nds-command__field", children: [_jsx(Icon, { name: "search" }), _jsx("input", { type: "text", role: "combobox", "aria-label": inputLabel, "aria-expanded": flat.length > 0, "aria-controls": `${base}-list`, "aria-autocomplete": "list", "aria-activedescendant": cur >= 0 ? optId(cur) : undefined, value: query, placeholder: placeholder, autoComplete: "off", spellCheck: false, onChange: (e) => onQueryChange(e.target.value), onKeyDown: onKey }), _jsx("kbd", { className: "nds-kbd", "aria-hidden": "true", children: "Esc" })] }), _jsx("div", { className: "nds-command__list", id: `${base}-list`, role: "listbox", "aria-label": "Results", children: groups.map((g, gi) => g.items.length > 0 && (_jsxs("div", { role: "group", "aria-labelledby": `${base}-g${gi}`, children: [_jsx("p", { className: "nds-command__group", id: `${base}-g${gi}`, children: g.label }), g.items.map((it) => {
                            k += 1;
                            const i = k;
                            return (_jsxs("div", { id: optId(i), role: "option", "aria-selected": i === cur, className: "nds-command__option", onMouseMove: () => i !== cur && setActive(i), onClick: () => onSelect(it), children: [renderIcon(it.icon ?? 'file'), _jsxs("span", { className: "nds-command__text", children: [_jsx("span", { className: "nds-command__title", children: it.title }), it.sub && _jsx("span", { className: "nds-command__sub", children: it.sub })] }), _jsx(Icon, { name: "arrow-right", className: "nds-command__go" })] }, it.id));
                        })] }, g.label))) }), flat.length === 0 && _jsx("p", { className: "nds-command__empty", role: "status", children: emptyText }), hints && _jsxs("div", { className: "nds-command__foot", "aria-hidden": "true", children: [_jsxs("span", { children: [_jsx("kbd", { className: "nds-kbd", children: "\u2191" }), " ", _jsx("kbd", { className: "nds-kbd", children: "\u2193" }), " move"] }), _jsxs("span", { children: [_jsx("kbd", { className: "nds-kbd", children: "Enter" }), " open"] }), _jsxs("span", { children: [_jsx("kbd", { className: "nds-kbd", children: "Esc" }), " close"] })] })] }));
}
