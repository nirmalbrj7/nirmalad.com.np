import * as React from 'react';
import { type IconSize } from '@nirmal/design-system-core';
export interface IconProps extends Omit<React.SVGProps<SVGSVGElement>, 'name'> {
    /** Icon name from the Nirmal set, for example "anchor". */
    name: string;
    size?: IconSize;
    /** Give a label only when the icon carries meaning on its own; otherwise it is hidden from assistive technology. */
    label?: string;
}
/** A line icon that inherits currentColor and the theme's stroke. */
export declare function Icon({ name, size, label, className, ...rest }: IconProps): React.JSX.Element;
/** An icon given as a name or as any node. */
export type IconLike = string | React.ReactElement;
export declare function renderIcon(icon: IconLike | undefined | null, size?: IconSize, className?: string): React.ReactNode;
