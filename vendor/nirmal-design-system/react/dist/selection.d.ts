import * as React from 'react';
import { type AvatarSize, type BadgeTone } from '@nirmal/design-system-core';
import { type IconLike } from './icon.js';
export interface ChipProps extends Omit<React.HTMLAttributes<HTMLElement>, 'onChange'> {
    /** filter toggles (aria-pressed), input shows a chosen value with a remove button, assist starts a small action. */
    variant?: 'filter' | 'input' | 'assist';
    pressed?: boolean;
    onPressedChange?: (pressed: boolean) => void;
    /** For input chips: called by the remove button. */
    onRemove?: () => void;
    removeLabel?: string;
    icon?: IconLike;
    disabled?: boolean;
}
/** Compact filters, chosen values and small actions. */
export declare function Chip({ variant, pressed, onPressedChange, onRemove, removeLabel, icon, className, children, disabled, onClick, ...rest }: ChipProps): React.JSX.Element;
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
    tone?: BadgeTone;
    solid?: boolean;
    icon?: IconLike;
}
/** A short status or count. Always pair the colour with a word. */
export declare function Badge({ tone, solid, icon, className, children, ...rest }: BadgeProps): React.JSX.Element;
export interface BadgeAnchorProps extends React.HTMLAttributes<HTMLSpanElement> {
    /** A number to show; leave out for a dot. Say the same in the trigger's label ("Notifications, 3 unread"). */
    count?: number | string;
    tone?: BadgeTone;
}
/** Puts a count or an unread dot on the corner of an icon button. */
export declare function BadgeAnchor({ count, tone, className, children, ...rest }: BadgeAnchorProps): React.JSX.Element;
export interface AvatarProps extends React.HTMLAttributes<HTMLSpanElement> {
    /** The person's or team's name: the accessible name and the source of the initials. */
    name: string;
    src?: string;
    size?: AvatarSize;
    /** The accent-tinted ground. */
    alt?: boolean;
    /** Shows the presence dot and adds "online" to the name. */
    online?: boolean;
    /** Inside an AvatarGroup the group carries the name. */
    decorative?: boolean;
}
/** A photo, or initials on a tinted ground. */
export declare function Avatar({ name, src, size, alt, online, decorative, className, ...rest }: AvatarProps): React.JSX.Element;
export interface AvatarGroupProps extends React.HTMLAttributes<HTMLSpanElement> {
    /** For example "5 collaborators". */
    label: string;
    people: Array<{
        name: string;
        src?: string;
        alt?: boolean;
    }>;
    /** Show at most this many, then "+n". */
    max?: number;
    size?: AvatarSize;
}
/** Overlapping avatars ending with a count. */
export declare function AvatarGroup({ label, people, max, size, className, ...rest }: AvatarGroupProps): React.JSX.Element;
