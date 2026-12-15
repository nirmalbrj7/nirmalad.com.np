import * as React from 'react';
import { type ButtonVariant } from '@nirmal/design-system-core';
import { type IconLike } from './icon.js';
interface ModalBase extends Omit<React.DialogHTMLAttributes<HTMLDialogElement>, 'title' | 'open'> {
    open: boolean;
    /** Called on Escape, the close button, a scrim click or form method="dialog". */
    onClose: () => void;
    title: React.ReactNode;
    footer?: React.ReactNode;
    closeLabel?: string;
}
export type DialogProps = ModalBase;
/** A decision that must be dealt with before going on. Native dialog: focus is trapped and the page behind is inert. */
export declare function Dialog({ open, onClose, title, footer, closeLabel, className, children, ...rest }: DialogProps): React.JSX.Element;
export interface SheetProps extends ModalBase {
    side?: boolean;
}
/** A panel from the bottom (or side) that keeps context visible. */
export declare function Sheet({ open, onClose, title, footer, side, closeLabel, className, children, ...rest }: SheetProps): React.JSX.Element;
export type MenuEntry = {
    label: string;
    icon?: IconLike;
    kbd?: string;
    danger?: boolean;
    disabled?: boolean;
    onSelect?: () => void;
    checked?: undefined;
} | {
    label: string;
    icon?: IconLike;
    checked: boolean;
    onSelect?: () => void;
    disabled?: boolean;
} | {
    separator: true;
};
export interface MenuProps extends React.HTMLAttributes<HTMLDivElement> {
    /** The trigger's text. */
    label: React.ReactNode;
    items: MenuEntry[];
    triggerVariant?: ButtonVariant;
    triggerIcon?: IconLike;
}
/** A short list of actions from a button. Arrows move, Escape closes, a letter jumps. */
export declare function Menu({ label, items, triggerVariant, triggerIcon, className, ...rest }: MenuProps): React.JSX.Element;
export interface PopoverProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
    /** The trigger's text. */
    label: React.ReactNode;
    title?: React.ReactNode;
    triggerVariant?: ButtonVariant;
    triggerIcon?: IconLike;
}
/** Rich, non-modal content on a trigger, on the native popover: light dismiss and Escape come free. */
export declare function Popover({ label, title, triggerVariant, triggerIcon, className, children, ...rest }: PopoverProps): React.JSX.Element;
export {};
