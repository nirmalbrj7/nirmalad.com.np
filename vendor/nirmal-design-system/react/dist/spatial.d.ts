import * as React from 'react';
import { type AnchorState, type ReticleState, type WaypointState } from '@nirmal/design-system-core';
/** A backdrop for spatial components on flat screens (documentation, previews). */
export declare const SpatialScene: ({ className, ...rest }: React.HTMLAttributes<HTMLDivElement>) => React.JSX.Element;
export interface SpatialWindowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
    /** Names the region for screen readers. */
    label: string;
    overline?: React.ReactNode;
    title?: React.ReactNode;
    onClose?: () => void;
    closeLabel?: string;
    /** Draw the grab bar below the window. */
    bar?: boolean;
}
/** A floating glass panel for headsets and AR, laid out like a 2D card. */
export declare function SpatialWindow({ label, overline, title, onClose, closeLabel, bar, className, children, ...rest }: SpatialWindowProps): React.JSX.Element;
export interface OrnamentProps extends React.HTMLAttributes<HTMLDivElement> {
    label: string;
}
/** A toolbar hanging off a spatial window. Arrow keys move between its controls. */
export declare function Ornament({ label, className, onKeyDown, ...rest }: OrnamentProps): React.JSX.Element;
export declare const OrnamentSeparator: () => React.JSX.Element;
export interface AnchorLabelProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
    title: React.ReactNode;
    subtitle?: React.ReactNode;
    state?: AnchorState;
}
/** A label pinned to a place in the world, with a leader line to its anchor. */
export declare function AnchorLabel({ title, subtitle, state, className, ...rest }: AnchorLabelProps): React.JSX.Element;
export interface ReticleProps extends React.HTMLAttributes<HTMLSpanElement> {
    state?: ReticleState; /** Dwell progress, 0 to 100. */
    value?: number;
}
/** The gaze or pointer cursor in a headset or AR view. */
export declare function Reticle({ state, value, className, style, ...rest }: ReticleProps): React.JSX.Element;
export interface WaypointProps extends React.HTMLAttributes<HTMLSpanElement> {
    state?: WaypointState;
    /** Accessible name, for example "Chapter 2, next". */
    label: string;
    /** The chapter number, or the count for a cluster. */
    number?: number;
}
/** A numbered story point whose state shows done, next, live, locked or a cluster. */
export declare function Waypoint({ state, label, number, className, ...rest }: WaypointProps): React.JSX.Element;
