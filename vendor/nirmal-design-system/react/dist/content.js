'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import * as React from 'react';
import { cardClass, cx, illustrationMarkup } from '@nirmal/design-system-core';
import { Icon } from './icon.js';
/** A framed group of content about one thing. */
export function Card({ variant, as: Tag = 'article', className, ...rest }) {
    return _jsx(Tag, { ...rest, className: cx(cardClass(variant), className) });
}
export function CardMedia({ pattern, patternSize = 28, height, className, style, ...rest }) {
    return _jsx("div", { ...rest, "aria-hidden": pattern || undefined, className: cx('nds-card__media', pattern && 'nds-pattern', className), style: { ...(pattern ? { ['--nds-pattern-size']: patternSize + 'px' } : {}), height, ...style } });
}
export const CardBody = ({ className, ...rest }) => _jsx("div", { ...rest, className: cx('nds-card__body', className) });
export const CardFooter = ({ className, ...rest }) => _jsx("div", { ...rest, className: cx('nds-card__footer', className) });
/** The title link of an interactive card; it stretches over the whole card. */
export const CardLink = ({ className, ...rest }) => _jsx("a", { ...rest, className: cx('nds-card__link', className) });
export const List = ({ className, ...rest }) => _jsx("ul", { ...rest, className: cx('nds-list', className) });
/** One row: lead, two lines of text, metadata and a trailing control. Rows are at least 56px. */
export function ListItem({ title, sub, lead, meta, trailing, href, onSelect, current, className, ...rest }) {
    const inner = _jsxs(_Fragment, { children: [typeof lead === 'number' ? _jsx("span", { className: "nds-list__lead nds-list__lead--num", children: lead }) : lead, _jsxs("span", { className: "nds-list__text", children: [_jsx("span", { className: "nds-list__title", children: title }), sub && _jsx("span", { className: "nds-list__sub", children: sub })] }), meta && _jsx("span", { className: "nds-caption nds-text-muted", children: meta }), typeof trailing === 'string' ? _jsx(Icon, { name: trailing, className: trailing === 'lock' ? 'nds-text-muted' : undefined }) : trailing] });
    return (_jsx("li", { ...rest, className: cx('nds-list__item', className), children: href != null ? _jsx("a", { href: href, className: "nds-list__action", "aria-current": current || undefined, onClick: onSelect, children: inner })
            : onSelect ? _jsx("button", { type: "button", className: "nds-list__action", "aria-current": current || undefined, onClick: onSelect, children: inner }) : inner }));
}
/** Compares records across the same attributes. Numbers align right in tabular figures. */
export function Table({ caption, columns, rows, rowHeader, sort, onSortChange, isSelected, rowKey, className, ...rest }) {
    const headKey = rowHeader ?? columns[0]?.key;
    const cell = (c, r) => (c.render ? c.render(r) : r[c.key]);
    return (_jsx("div", { className: "nds-table-wrap", children: _jsxs("table", { ...rest, className: cx('nds-table', className), children: [_jsx("caption", { children: caption }), _jsx("thead", { children: _jsx("tr", { children: columns.map((c) => {
                            const dir = sort?.key === c.key ? sort.direction : undefined;
                            return (_jsx("th", { scope: "col", className: c.numeric ? 'is-num' : undefined, "aria-sort": dir, children: c.sortable ? _jsxs("button", { type: "button", className: "nds-table__sort", onClick: () => onSortChange?.({ key: c.key, direction: dir === 'ascending' ? 'descending' : 'ascending' }), children: [c.label, dir && _jsx(Icon, { name: dir === 'ascending' ? 'chevron-up' : 'chevron-down', size: "sm" })] }) : c.label }, c.key));
                        }) }) }), _jsx("tbody", { children: rows.map((r, i) => (_jsx("tr", { "aria-selected": isSelected?.(r, i) || undefined, children: columns.map((c) => c.key === headKey
                            ? _jsx("th", { scope: "row", className: c.numeric ? 'is-num' : undefined, children: cell(c, r) }, c.key)
                            : _jsx("td", { className: c.numeric ? 'is-num' : undefined, children: cell(c, r) }, c.key)) }, rowKey ? rowKey(r, i) : i))) })] }) }));
}
export const Accordion = ({ className, ...rest }) => _jsx("div", { ...rest, className: cx('nds-accordion', className) });
/** One section, built on details and summary: works without script and with find-in-page. */
export function AccordionItem({ title, defaultOpen, className, children, ...rest }) {
    return (_jsxs("details", { ...rest, open: rest.open ?? defaultOpen, className: cx('nds-accordion__item', className), children: [_jsxs("summary", { children: [title, _jsx(Icon, { name: "chevron-down" })] }), _jsx("div", { className: "nds-accordion__panel", children: typeof children === 'string' ? _jsx("p", { children: children }) : children })] }));
}
/** Explains why a place is empty and what to do next. */
export function EmptyState({ title, illustration, actions, headingLevel = 3, className, children, ...rest }) {
    const [art, setArt] = React.useState('');
    React.useEffect(() => setArt(illustration ? illustrationMarkup(illustration) : ''), [illustration]);
    const H = `h${headingLevel}`;
    return (_jsxs("div", { ...rest, className: cx('nds-empty', className), children: [illustration && _jsx("span", { className: "nds-empty__art", "aria-hidden": "true", dangerouslySetInnerHTML: { __html: art } }), _jsx(H, { className: "nds-h3", children: title }), children && _jsx("p", { className: "nds-body nds-text-muted", children: children }), actions && _jsx("div", { className: "nds-row", style: { justifyContent: 'center' }, children: actions })] }));
}
