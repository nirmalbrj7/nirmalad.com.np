import * as React from 'react';
import { type CardVariant } from '@nirmal/design-system-core';
export interface CardProps extends React.HTMLAttributes<HTMLElement> {
    variant?: CardVariant;
    as?: 'article' | 'section' | 'div' | 'li';
}
/** A framed group of content about one thing. */
export declare function Card({ variant, as: Tag, className, ...rest }: CardProps): React.JSX.Element;
export interface CardMediaProps extends React.HTMLAttributes<HTMLDivElement> {
    pattern?: boolean;
    patternSize?: number;
    height?: number | string;
}
export declare function CardMedia({ pattern, patternSize, height, className, style, ...rest }: CardMediaProps): React.JSX.Element;
export declare const CardBody: ({ className, ...rest }: React.HTMLAttributes<HTMLDivElement>) => React.JSX.Element;
export declare const CardFooter: ({ className, ...rest }: React.HTMLAttributes<HTMLDivElement>) => React.JSX.Element;
/** The title link of an interactive card; it stretches over the whole card. */
export declare const CardLink: ({ className, ...rest }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => React.JSX.Element;
export declare const List: ({ className, ...rest }: React.HTMLAttributes<HTMLUListElement>) => React.JSX.Element;
export interface ListItemProps extends Omit<React.HTMLAttributes<HTMLLIElement>, 'title'> {
    title: React.ReactNode;
    sub?: React.ReactNode;
    /** A number in a box, or any node (an avatar, an icon). */
    lead?: React.ReactNode;
    /** Short metadata on the right, for example "2 min". */
    meta?: React.ReactNode;
    /** Trailing icon name, or any node (a switch). */
    trailing?: React.ReactNode;
    /** Make the whole row a link. */
    href?: string;
    /** Make the whole row a button. */
    onSelect?: () => void;
    current?: boolean;
}
/** One row: lead, two lines of text, metadata and a trailing control. Rows are at least 56px. */
export declare function ListItem({ title, sub, lead, meta, trailing, href, onSelect, current, className, ...rest }: ListItemProps): React.JSX.Element;
export interface TableColumn<Row> {
    key: string;
    label: React.ReactNode;
    numeric?: boolean;
    sortable?: boolean;
    render?: (row: Row) => React.ReactNode;
}
export interface TableSort {
    key: string;
    direction: 'ascending' | 'descending';
}
export interface TableProps<Row> extends Omit<React.TableHTMLAttributes<HTMLTableElement>, 'children'> {
    caption: React.ReactNode;
    columns: Array<TableColumn<Row>>;
    rows: Row[];
    /** Column whose cells are row headers. Defaults to the first. */
    rowHeader?: string;
    sort?: TableSort;
    onSortChange?: (sort: TableSort) => void;
    isSelected?: (row: Row, index: number) => boolean;
    rowKey?: (row: Row, index: number) => React.Key;
}
/** Compares records across the same attributes. Numbers align right in tabular figures. */
export declare function Table<Row extends Record<string, unknown>>({ caption, columns, rows, rowHeader, sort, onSortChange, isSelected, rowKey, className, ...rest }: TableProps<Row>): React.JSX.Element;
export declare const Accordion: ({ className, ...rest }: React.HTMLAttributes<HTMLDivElement>) => React.JSX.Element;
export interface AccordionItemProps extends Omit<React.DetailsHTMLAttributes<HTMLDetailsElement>, 'title'> {
    title: React.ReactNode;
    defaultOpen?: boolean;
}
/** One section, built on details and summary: works without script and with find-in-page. */
export declare function AccordionItem({ title, defaultOpen, className, children, ...rest }: AccordionItemProps): React.JSX.Element;
export interface EmptyStateProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
    title: React.ReactNode;
    /** Spot illustration name, for example "empty-stories". */
    illustration?: string;
    actions?: React.ReactNode;
    headingLevel?: 2 | 3 | 4;
}
/** Explains why a place is empty and what to do next. */
export declare function EmptyState({ title, illustration, actions, headingLevel, className, children, ...rest }: EmptyStateProps): React.JSX.Element;
