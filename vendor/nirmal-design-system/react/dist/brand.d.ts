import * as React from 'react';
import { type ModeChoice } from '@nirmal/design-system-core';
export { Icon, type IconProps } from './icon.js';
export interface LogoProps extends React.HTMLAttributes<HTMLSpanElement> {
    /** Mark size in px. Below 24px the accent mark enlarges. */
    size?: number;
    /** Add the wordmark "Nirmal". */
    lockup?: boolean;
    label?: string;
}
/** The Nirmal mark, drawn from the active theme's tokens. */
export declare function Logo({ size, lockup, label, className, style, ...rest }: LogoProps): React.JSX.Element;
export interface PatternProps extends React.HTMLAttributes<HTMLDivElement> {
    /** Width of one tile in px: about 40 by default, 14 to 20 for card strips, 80 for posters. */
    size?: number;
    height?: number | string;
}
/** The theme's pattern as a band or block. Decoration only: never put text on it. */
export declare function Pattern({ size, height, className, style, ...rest }: PatternProps): React.JSX.Element;
export interface ModeSwitchProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
    value?: ModeChoice;
    defaultValue?: ModeChoice;
    onChange?: (mode: ModeChoice) => void;
    /** Which modes to offer, in order. */
    modes?: ModeChoice[];
    size?: 'sm' | 'md';
    label?: string;
    /** Apply the choice to the page (default) or only report it. */
    apply?: boolean;
}
/** Day, Evening, Night, Bright sun or Auto. Applies the mode and remembers it per device. */
export declare function ModeSwitch({ value, defaultValue, onChange, modes, size, label, apply, className, ...rest }: ModeSwitchProps): React.JSX.Element;
/** The current mode choice, kept in step with every ModeSwitch and NDS.mode. */
export declare function useMode(): [ModeChoice, (m: ModeChoice) => void];
