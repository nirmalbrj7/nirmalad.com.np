import * as React from 'react';
import { type IconLike } from './icon.js';
export interface NavLink {
    label: string;
    href: string;
    current?: boolean;
    icon?: IconLike;
    badge?: React.ReactNode;
    primary?: boolean;
    onClick?: (e: React.MouseEvent) => void;
}
export interface NavBarProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
    /** Left slot: a NavBarBrand or a back button. */
    start?: React.ReactNode;
    title?: React.ReactNode;
    links?: NavLink[];
    /** Up to three actions on the right. */
    actions?: React.ReactNode;
    /** Glass material, for bars over scrolling content or maps. */
    glass?: boolean;
    navLabel?: string;
}
/** The top app bar. */
export declare function NavBar({ start, title, links, actions, glass, navLabel, className, ...rest }: NavBarProps): React.JSX.Element;
/** The logo lockup as a home link, for NavBar's start slot. */
export declare function NavBarBrand({ href, label, size }: {
    href?: string;
    label?: string;
    size?: number;
}): React.JSX.Element;
export interface SidebarProps extends React.HTMLAttributes<HTMLElement> {
    label: string;
    groups: Array<{
        label?: string;
        items: NavLink[];
    }>;
    /** The 72px icon rail. Labels become aria-labels. */
    rail?: boolean;
}
/** Side navigation for five or more destinations. */
export declare function Sidebar({ label, groups, rail, className, ...rest }: SidebarProps): React.JSX.Element;
export interface BottomNavProps extends React.HTMLAttributes<HTMLElement> {
    label?: string;
    items: NavLink[];
}
/** Three to five destinations on phones, always icon and label. */
export declare function BottomNav({ label, items, className, ...rest }: BottomNavProps): React.JSX.Element;
export interface TabItem {
    id: string;
    label: React.ReactNode;
    badge?: React.ReactNode;
    content: React.ReactNode;
}
export interface TabsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
    label: string;
    tabs: TabItem[];
    value?: string;
    defaultValue?: string;
    onChange?: (id: string) => void;
}
/** Related views of one object. Arrow keys move between tabs; Home and End jump. */
export declare function Tabs({ label, tabs, value, defaultValue, onChange, className, ...rest }: TabsProps): React.JSX.Element;
export interface BreadcrumbsProps extends React.HTMLAttributes<HTMLElement> {
    items: Array<{
        label: string;
        href?: string;
    }>;
    label?: string;
}
/** Where a page sits. The last item is the current page and is not a link. */
export declare function Breadcrumbs({ items, label, className, ...rest }: BreadcrumbsProps): React.JSX.Element;
export interface PaginationProps extends Omit<React.HTMLAttributes<HTMLElement>, 'onChange'> {
    page: number;
    count: number;
    onChange?: (page: number) => void;
    /** Real addresses for each page; links still work without script. */
    hrefFor?: (page: number) => string;
    label?: string;
}
/** Page links with the first, last, current and neighbouring pages. */
export declare function Pagination({ page, count, onChange, hrefFor, label, className, ...rest }: PaginationProps): React.JSX.Element;
export interface StepperProps extends React.OlHTMLAttributes<HTMLOListElement> {
    label: string;
    steps: string[]; /** Index of the current step, from 0. */
    current: number;
}
/** Progress through a fixed sequence: done, current and upcoming steps. */
export declare function Stepper({ label, steps, current, className, ...rest }: StepperProps): React.JSX.Element;
