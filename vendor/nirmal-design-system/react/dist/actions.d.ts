import * as React from 'react';
import { type ButtonSize, type ButtonVariant, type ControlSize, type HapticName, type IconButtonVariant } from '@nirmal/design-system-core';
import { type IconLike } from './icon.js';
type ButtonBase = {
    variant?: ButtonVariant;
    size?: ButtonSize;
    block?: boolean;
    /** Swaps the label for a spinner and keeps the width; sets aria-busy. */
    loading?: boolean;
    iconStart?: IconLike;
    iconEnd?: IconLike;
    /** A haptic pattern to play on press, for example "confirm" where a press commits something. */
    haptic?: HapticName;
};
export type ButtonProps = ButtonBase & (({
    href?: undefined;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) | ({
    href: string;
} & React.AnchorHTMLAttributes<HTMLAnchorElement>));
/** Starts an action. Give it an href to render a link that looks like a button. */
export declare const Button: React.ForwardRefExoticComponent<ButtonProps & React.RefAttributes<HTMLButtonElement | HTMLAnchorElement>>;
export interface IconButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
    icon: IconLike;
    /** Required: names the action for screen readers. */
    label: string;
    variant?: IconButtonVariant;
    size?: ControlSize;
    /** Makes it a toggle button (aria-pressed). */
    pressed?: boolean;
    onPressedChange?: (pressed: boolean) => void;
    haptic?: HapticName;
}
/** An action shown as an icon alone. The hit area is never smaller than 44px. */
export declare const IconButton: React.ForwardRefExoticComponent<IconButtonProps & React.RefAttributes<HTMLButtonElement>>;
export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
    /** A link on its own line: bold, no underline until hover, usually with an arrow. */
    standalone?: boolean;
    /** Opens in a new tab with rel="noopener noreferrer" and the external icon. */
    external?: boolean;
    icon?: IconLike;
}
/** Moves to another place. Name the destination, never "click here". */
export declare const Link: React.ForwardRefExoticComponent<LinkProps & React.RefAttributes<HTMLAnchorElement>>;
export {};
