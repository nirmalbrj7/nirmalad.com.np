import * as React from 'react';
import { type IconLike } from './icon.js';
type Level = 1 | 2 | 3 | 4;
export interface SkipLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
}
/** The first focusable thing on the page: jumps past the header to main#content. */
export declare function SkipLink({ href, className, children, ...rest }: SkipLinkProps): React.JSX.Element;
export interface PageHeaderProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
    overline?: React.ReactNode;
    /** The page's only h1. */
    title: React.ReactNode;
    /** One or two lines that say what is on the page. */
    lede?: React.ReactNode;
    /** Up to two Buttons. */
    actions?: React.ReactNode;
    /** A portrait, a status or key facts; sits beside the title from the lg breakpoint. */
    aside?: React.ReactNode;
    asideLabel?: string;
}
/** The top of a content page. Extra children go under the lede. */
export declare function PageHeader({ overline, title, lede, actions, aside, asideLabel, className, children, ...rest }: PageHeaderProps): React.JSX.Element;
export interface PageSectionProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
    title: React.ReactNode;
    /** A short line under the heading: a term, a count, a date. */
    note?: React.ReactNode;
    /** Heading level, 2 by default. */
    level?: Level;
    /** Keep the heading above the content at every width. */
    stacked?: boolean;
}
/** A titled part of a page with the heading in its own column. */
export declare function PageSection({ title, note, level, stacked, id, className, children, ...rest }: PageSectionProps): React.JSX.Element;
export interface EntryListProps extends React.HTMLAttributes<HTMLOListElement> {
    ordered?: boolean;
}
/** Dated items in a column: jobs, awards, talks, a timeline. */
export declare function EntryList({ ordered, className, ...rest }: EntryListProps): React.DetailedReactHTMLElement<{
    className: string;
    defaultChecked?: boolean | undefined;
    defaultValue?: string | number | readonly string[] | undefined;
    suppressContentEditableWarning?: boolean | undefined;
    suppressHydrationWarning?: boolean | undefined;
    accessKey?: string | undefined;
    autoCapitalize?: "off" | "none" | "on" | "sentences" | "words" | "characters" | undefined | (string & {});
    autoFocus?: boolean | undefined;
    contentEditable?: (boolean | "false" | "true") | "inherit" | "plaintext-only" | undefined;
    contextMenu?: string | undefined;
    dir?: string | undefined;
    draggable?: (boolean | "false" | "true") | undefined;
    enterKeyHint?: "enter" | "done" | "go" | "next" | "previous" | "search" | "send" | undefined;
    hidden?: boolean | undefined;
    id?: string | undefined;
    lang?: string | undefined;
    nonce?: string | undefined;
    slot?: string | undefined;
    spellCheck?: (boolean | "false" | "true") | undefined;
    style?: React.CSSProperties | undefined;
    tabIndex?: number | undefined;
    title?: string | undefined;
    translate?: "yes" | "no" | undefined;
    radioGroup?: string | undefined;
    role?: React.AriaRole | undefined;
    about?: string | undefined;
    content?: string | undefined;
    datatype?: string | undefined;
    inlist?: any;
    prefix?: string | undefined;
    property?: string | undefined;
    rel?: string | undefined;
    resource?: string | undefined;
    rev?: string | undefined;
    typeof?: string | undefined;
    vocab?: string | undefined;
    autoCorrect?: string | undefined;
    autoSave?: string | undefined;
    color?: string | undefined;
    itemProp?: string | undefined;
    itemScope?: boolean | undefined;
    itemType?: string | undefined;
    itemID?: string | undefined;
    itemRef?: string | undefined;
    results?: number | undefined;
    security?: string | undefined;
    unselectable?: "on" | "off" | undefined;
    popover?: "" | "auto" | "manual" | "hint" | undefined;
    popoverTargetAction?: "toggle" | "show" | "hide" | undefined;
    popoverTarget?: string | undefined;
    inert?: boolean | undefined;
    inputMode?: "none" | "text" | "tel" | "url" | "email" | "numeric" | "decimal" | "search" | undefined;
    is?: string | undefined;
    exportparts?: string | undefined;
    part?: string | undefined;
    "aria-activedescendant"?: string | undefined;
    "aria-atomic"?: (boolean | "false" | "true") | undefined;
    "aria-autocomplete"?: "none" | "inline" | "list" | "both" | undefined;
    "aria-braillelabel"?: string | undefined;
    "aria-brailleroledescription"?: string | undefined;
    "aria-busy"?: (boolean | "false" | "true") | undefined;
    "aria-checked"?: boolean | "false" | "mixed" | "true" | undefined;
    "aria-colcount"?: number | undefined;
    "aria-colindex"?: number | undefined;
    "aria-colindextext"?: string | undefined;
    "aria-colspan"?: number | undefined;
    "aria-controls"?: string | undefined;
    "aria-current"?: boolean | "false" | "true" | "page" | "step" | "location" | "date" | "time" | undefined;
    "aria-describedby"?: string | undefined;
    "aria-description"?: string | undefined;
    "aria-details"?: string | undefined;
    "aria-disabled"?: (boolean | "false" | "true") | undefined;
    "aria-dropeffect"?: "none" | "copy" | "execute" | "link" | "move" | "popup" | undefined;
    "aria-errormessage"?: string | undefined;
    "aria-expanded"?: (boolean | "false" | "true") | undefined;
    "aria-flowto"?: string | undefined;
    "aria-grabbed"?: (boolean | "false" | "true") | undefined;
    "aria-haspopup"?: boolean | "false" | "true" | "menu" | "listbox" | "tree" | "grid" | "dialog" | undefined;
    "aria-hidden"?: (boolean | "false" | "true") | undefined;
    "aria-invalid"?: boolean | "false" | "true" | "grammar" | "spelling" | undefined;
    "aria-keyshortcuts"?: string | undefined;
    "aria-label"?: string | undefined;
    "aria-labelledby"?: string | undefined;
    "aria-level"?: number | undefined;
    "aria-live"?: "off" | "assertive" | "polite" | undefined;
    "aria-modal"?: (boolean | "false" | "true") | undefined;
    "aria-multiline"?: (boolean | "false" | "true") | undefined;
    "aria-multiselectable"?: (boolean | "false" | "true") | undefined;
    "aria-orientation"?: "horizontal" | "vertical" | undefined;
    "aria-owns"?: string | undefined;
    "aria-placeholder"?: string | undefined;
    "aria-posinset"?: number | undefined;
    "aria-pressed"?: boolean | "false" | "mixed" | "true" | undefined;
    "aria-readonly"?: (boolean | "false" | "true") | undefined;
    "aria-relevant"?: "additions" | "additions removals" | "additions text" | "all" | "removals" | "removals additions" | "removals text" | "text" | "text additions" | "text removals" | undefined;
    "aria-required"?: (boolean | "false" | "true") | undefined;
    "aria-roledescription"?: string | undefined;
    "aria-rowcount"?: number | undefined;
    "aria-rowindex"?: number | undefined;
    "aria-rowindextext"?: string | undefined;
    "aria-rowspan"?: number | undefined;
    "aria-selected"?: (boolean | "false" | "true") | undefined;
    "aria-setsize"?: number | undefined;
    "aria-sort"?: "none" | "ascending" | "descending" | "other" | undefined;
    "aria-valuemax"?: number | undefined;
    "aria-valuemin"?: number | undefined;
    "aria-valuenow"?: number | undefined;
    "aria-valuetext"?: string | undefined;
    children?: React.ReactNode | undefined;
    dangerouslySetInnerHTML?: {
        __html: string | TrustedHTML;
    } | undefined;
    onCopy?: React.ClipboardEventHandler<HTMLOListElement> | undefined;
    onCopyCapture?: React.ClipboardEventHandler<HTMLOListElement> | undefined;
    onCut?: React.ClipboardEventHandler<HTMLOListElement> | undefined;
    onCutCapture?: React.ClipboardEventHandler<HTMLOListElement> | undefined;
    onPaste?: React.ClipboardEventHandler<HTMLOListElement> | undefined;
    onPasteCapture?: React.ClipboardEventHandler<HTMLOListElement> | undefined;
    onCompositionEnd?: React.CompositionEventHandler<HTMLOListElement> | undefined;
    onCompositionEndCapture?: React.CompositionEventHandler<HTMLOListElement> | undefined;
    onCompositionStart?: React.CompositionEventHandler<HTMLOListElement> | undefined;
    onCompositionStartCapture?: React.CompositionEventHandler<HTMLOListElement> | undefined;
    onCompositionUpdate?: React.CompositionEventHandler<HTMLOListElement> | undefined;
    onCompositionUpdateCapture?: React.CompositionEventHandler<HTMLOListElement> | undefined;
    onFocus?: React.FocusEventHandler<HTMLOListElement> | undefined;
    onFocusCapture?: React.FocusEventHandler<HTMLOListElement> | undefined;
    onBlur?: React.FocusEventHandler<HTMLOListElement> | undefined;
    onBlurCapture?: React.FocusEventHandler<HTMLOListElement> | undefined;
    onChange?: React.ChangeEventHandler<HTMLOListElement, Element> | undefined;
    onChangeCapture?: React.ChangeEventHandler<HTMLOListElement, Element> | undefined;
    onBeforeInput?: React.InputEventHandler<HTMLOListElement> | undefined;
    onBeforeInputCapture?: React.InputEventHandler<HTMLOListElement> | undefined;
    onInput?: React.InputEventHandler<HTMLOListElement> | undefined;
    onInputCapture?: React.InputEventHandler<HTMLOListElement> | undefined;
    onReset?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onResetCapture?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onSubmit?: React.SubmitEventHandler<HTMLOListElement> | undefined;
    onSubmitCapture?: React.SubmitEventHandler<HTMLOListElement> | undefined;
    onInvalid?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onInvalidCapture?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onLoad?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onLoadCapture?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onError?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onErrorCapture?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onKeyDown?: React.KeyboardEventHandler<HTMLOListElement> | undefined;
    onKeyDownCapture?: React.KeyboardEventHandler<HTMLOListElement> | undefined;
    onKeyPress?: React.KeyboardEventHandler<HTMLOListElement> | undefined;
    onKeyPressCapture?: React.KeyboardEventHandler<HTMLOListElement> | undefined;
    onKeyUp?: React.KeyboardEventHandler<HTMLOListElement> | undefined;
    onKeyUpCapture?: React.KeyboardEventHandler<HTMLOListElement> | undefined;
    onAbort?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onAbortCapture?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onCanPlay?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onCanPlayCapture?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onCanPlayThrough?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onCanPlayThroughCapture?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onDurationChange?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onDurationChangeCapture?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onEmptied?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onEmptiedCapture?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onEncrypted?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onEncryptedCapture?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onEnded?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onEndedCapture?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onLoadedData?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onLoadedDataCapture?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onLoadedMetadata?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onLoadedMetadataCapture?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onLoadStart?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onLoadStartCapture?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onPause?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onPauseCapture?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onPlay?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onPlayCapture?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onPlaying?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onPlayingCapture?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onProgress?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onProgressCapture?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onRateChange?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onRateChangeCapture?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onSeeked?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onSeekedCapture?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onSeeking?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onSeekingCapture?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onStalled?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onStalledCapture?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onSuspend?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onSuspendCapture?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onTimeUpdate?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onTimeUpdateCapture?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onVolumeChange?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onVolumeChangeCapture?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onWaiting?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onWaitingCapture?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onAuxClick?: React.MouseEventHandler<HTMLOListElement> | undefined;
    onAuxClickCapture?: React.MouseEventHandler<HTMLOListElement> | undefined;
    onClick?: React.MouseEventHandler<HTMLOListElement> | undefined;
    onClickCapture?: React.MouseEventHandler<HTMLOListElement> | undefined;
    onContextMenu?: React.MouseEventHandler<HTMLOListElement> | undefined;
    onContextMenuCapture?: React.MouseEventHandler<HTMLOListElement> | undefined;
    onDoubleClick?: React.MouseEventHandler<HTMLOListElement> | undefined;
    onDoubleClickCapture?: React.MouseEventHandler<HTMLOListElement> | undefined;
    onDrag?: React.DragEventHandler<HTMLOListElement> | undefined;
    onDragCapture?: React.DragEventHandler<HTMLOListElement> | undefined;
    onDragEnd?: React.DragEventHandler<HTMLOListElement> | undefined;
    onDragEndCapture?: React.DragEventHandler<HTMLOListElement> | undefined;
    onDragEnter?: React.DragEventHandler<HTMLOListElement> | undefined;
    onDragEnterCapture?: React.DragEventHandler<HTMLOListElement> | undefined;
    onDragExit?: React.DragEventHandler<HTMLOListElement> | undefined;
    onDragExitCapture?: React.DragEventHandler<HTMLOListElement> | undefined;
    onDragLeave?: React.DragEventHandler<HTMLOListElement> | undefined;
    onDragLeaveCapture?: React.DragEventHandler<HTMLOListElement> | undefined;
    onDragOver?: React.DragEventHandler<HTMLOListElement> | undefined;
    onDragOverCapture?: React.DragEventHandler<HTMLOListElement> | undefined;
    onDragStart?: React.DragEventHandler<HTMLOListElement> | undefined;
    onDragStartCapture?: React.DragEventHandler<HTMLOListElement> | undefined;
    onDrop?: React.DragEventHandler<HTMLOListElement> | undefined;
    onDropCapture?: React.DragEventHandler<HTMLOListElement> | undefined;
    onMouseDown?: React.MouseEventHandler<HTMLOListElement> | undefined;
    onMouseDownCapture?: React.MouseEventHandler<HTMLOListElement> | undefined;
    onMouseEnter?: React.MouseEventHandler<HTMLOListElement> | undefined;
    onMouseLeave?: React.MouseEventHandler<HTMLOListElement> | undefined;
    onMouseMove?: React.MouseEventHandler<HTMLOListElement> | undefined;
    onMouseMoveCapture?: React.MouseEventHandler<HTMLOListElement> | undefined;
    onMouseOut?: React.MouseEventHandler<HTMLOListElement> | undefined;
    onMouseOutCapture?: React.MouseEventHandler<HTMLOListElement> | undefined;
    onMouseOver?: React.MouseEventHandler<HTMLOListElement> | undefined;
    onMouseOverCapture?: React.MouseEventHandler<HTMLOListElement> | undefined;
    onMouseUp?: React.MouseEventHandler<HTMLOListElement> | undefined;
    onMouseUpCapture?: React.MouseEventHandler<HTMLOListElement> | undefined;
    onSelect?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onSelectCapture?: React.ReactEventHandler<HTMLOListElement> | undefined;
    onTouchCancel?: React.TouchEventHandler<HTMLOListElement> | undefined;
    onTouchCancelCapture?: React.TouchEventHandler<HTMLOListElement> | undefined;
    onTouchEnd?: React.TouchEventHandler<HTMLOListElement> | undefined;
    onTouchEndCapture?: React.TouchEventHandler<HTMLOListElement> | undefined;
    onTouchMove?: React.TouchEventHandler<HTMLOListElement> | undefined;
    onTouchMoveCapture?: React.TouchEventHandler<HTMLOListElement> | undefined;
    onTouchStart?: React.TouchEventHandler<HTMLOListElement> | undefined;
    onTouchStartCapture?: React.TouchEventHandler<HTMLOListElement> | undefined;
    onPointerDown?: React.PointerEventHandler<HTMLOListElement> | undefined;
    onPointerDownCapture?: React.PointerEventHandler<HTMLOListElement> | undefined;
    onPointerMove?: React.PointerEventHandler<HTMLOListElement> | undefined;
    onPointerMoveCapture?: React.PointerEventHandler<HTMLOListElement> | undefined;
    onPointerUp?: React.PointerEventHandler<HTMLOListElement> | undefined;
    onPointerUpCapture?: React.PointerEventHandler<HTMLOListElement> | undefined;
    onPointerCancel?: React.PointerEventHandler<HTMLOListElement> | undefined;
    onPointerCancelCapture?: React.PointerEventHandler<HTMLOListElement> | undefined;
    onPointerEnter?: React.PointerEventHandler<HTMLOListElement> | undefined;
    onPointerLeave?: React.PointerEventHandler<HTMLOListElement> | undefined;
    onPointerOver?: React.PointerEventHandler<HTMLOListElement> | undefined;
    onPointerOverCapture?: React.PointerEventHandler<HTMLOListElement> | undefined;
    onPointerOut?: React.PointerEventHandler<HTMLOListElement> | undefined;
    onPointerOutCapture?: React.PointerEventHandler<HTMLOListElement> | undefined;
    onGotPointerCapture?: React.PointerEventHandler<HTMLOListElement> | undefined;
    onGotPointerCaptureCapture?: React.PointerEventHandler<HTMLOListElement> | undefined;
    onLostPointerCapture?: React.PointerEventHandler<HTMLOListElement> | undefined;
    onLostPointerCaptureCapture?: React.PointerEventHandler<HTMLOListElement> | undefined;
    onScroll?: React.UIEventHandler<HTMLOListElement> | undefined;
    onScrollCapture?: React.UIEventHandler<HTMLOListElement> | undefined;
    onScrollEnd?: React.UIEventHandler<HTMLOListElement> | undefined;
    onScrollEndCapture?: React.UIEventHandler<HTMLOListElement> | undefined;
    onWheel?: React.WheelEventHandler<HTMLOListElement> | undefined;
    onWheelCapture?: React.WheelEventHandler<HTMLOListElement> | undefined;
    onAnimationStart?: React.AnimationEventHandler<HTMLOListElement> | undefined;
    onAnimationStartCapture?: React.AnimationEventHandler<HTMLOListElement> | undefined;
    onAnimationEnd?: React.AnimationEventHandler<HTMLOListElement> | undefined;
    onAnimationEndCapture?: React.AnimationEventHandler<HTMLOListElement> | undefined;
    onAnimationIteration?: React.AnimationEventHandler<HTMLOListElement> | undefined;
    onAnimationIterationCapture?: React.AnimationEventHandler<HTMLOListElement> | undefined;
    onToggle?: React.ToggleEventHandler<HTMLOListElement> | undefined;
    onBeforeToggle?: React.ToggleEventHandler<HTMLOListElement> | undefined;
    onTransitionCancel?: React.TransitionEventHandler<HTMLOListElement> | undefined;
    onTransitionCancelCapture?: React.TransitionEventHandler<HTMLOListElement> | undefined;
    onTransitionEnd?: React.TransitionEventHandler<HTMLOListElement> | undefined;
    onTransitionEndCapture?: React.TransitionEventHandler<HTMLOListElement> | undefined;
    onTransitionRun?: React.TransitionEventHandler<HTMLOListElement> | undefined;
    onTransitionRunCapture?: React.TransitionEventHandler<HTMLOListElement> | undefined;
    onTransitionStart?: React.TransitionEventHandler<HTMLOListElement> | undefined;
    onTransitionStartCapture?: React.TransitionEventHandler<HTMLOListElement> | undefined;
}, HTMLElement>;
export interface EntryProps extends Omit<React.LiHTMLAttributes<HTMLLIElement>, 'title'> {
    /** The date, range or place in the narrow column. */
    meta?: React.ReactNode;
    title?: React.ReactNode;
    sub?: React.ReactNode;
    /** Make the title a link. */
    href?: string;
    milestone?: boolean;
    level?: Level;
}
export declare function Entry({ meta, title, sub, href, milestone, level, className, children, ...rest }: EntryProps): React.JSX.Element;
export interface FooterLink {
    label: string;
    href: string;
    external?: boolean;
    onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}
export interface FooterColumn {
    label: string;
    links: FooterLink[];
}
export interface SiteFooterProps extends React.HTMLAttributes<HTMLElement> {
    intro?: React.ReactNode;
    columns: FooterColumn[];
    /** The base row: the year, the source. */
    base?: React.ReactNode;
}
/** The foot of every page: a line about the site, columns of links and a base row. */
export declare function SiteFooter({ intro, columns, base, className, children, ...rest }: SiteFooterProps): React.JSX.Element;
export interface DescriptionItem {
    term: React.ReactNode;
    value: React.ReactNode;
    note?: React.ReactNode;
}
export interface DescriptionListProps extends React.HTMLAttributes<HTMLDListElement> {
    items?: DescriptionItem[];
    /** Tiles with the value large. */
    grid?: boolean;
}
/** Named facts about one thing. Pass items, or DescriptionItem children. */
export declare function DescriptionList({ items, grid, className, children, ...rest }: DescriptionListProps): React.JSX.Element;
export declare function DescriptionRow({ term, note, children }: {
    term: React.ReactNode;
    note?: React.ReactNode;
    children?: React.ReactNode;
}): React.JSX.Element;
/** How something was done, in order. Children are Steps. */
export declare function StepList({ className, ...rest }: React.OlHTMLAttributes<HTMLOListElement>): React.JSX.Element;
export declare function Step({ title, level, children, ...rest }: Omit<React.LiHTMLAttributes<HTMLLIElement>, 'title'> & {
    title: React.ReactNode;
    level?: Level;
}): React.JSX.Element;
export interface FigureProps extends React.HTMLAttributes<HTMLElement> {
    src?: string;
    /** What the picture shows. Required with src. */
    alt?: string;
    caption?: React.ReactNode;
    /** Who made it and under what licence. */
    credit?: React.ReactNode;
    /** A fixed crop, for example "4 / 3". */
    ratio?: string;
    width?: number;
    height?: number;
    /** Load straight away (above the fold) instead of lazily. */
    eager?: boolean;
    /** Shows the zoom button; open a Lightbox here. */
    onZoom?: () => void;
    zoomLabel?: string;
}
/** A picture with its caption and credit. Children replace the img. */
export declare function Figure({ src, alt, caption, credit, ratio, width, height, eager, onZoom, zoomLabel, className, style, children, ...rest }: FigureProps): React.JSX.Element;
export interface GalleryProps extends React.HTMLAttributes<HTMLElement> {
    /** A sideways-scrolling row. Needs a label. */
    strip?: boolean;
    label?: string;
    /** The narrowest column, for example "12rem". */
    min?: string;
    as?: 'div' | 'ul';
}
/** A set of Figures in even columns, or a scrolling strip. */
export declare function Gallery({ strip, label, min, as, className, style, ...rest }: GalleryProps): React.DetailedReactHTMLElement<{
    className: string;
    style: React.CSSProperties | undefined;
    defaultChecked?: boolean | undefined;
    defaultValue?: string | number | readonly string[] | undefined;
    suppressContentEditableWarning?: boolean | undefined;
    suppressHydrationWarning?: boolean | undefined;
    accessKey?: string | undefined;
    autoCapitalize?: "off" | "none" | "on" | "sentences" | "words" | "characters" | undefined | (string & {});
    autoFocus?: boolean | undefined;
    contentEditable?: (boolean | "false" | "true") | "inherit" | "plaintext-only" | undefined;
    contextMenu?: string | undefined;
    dir?: string | undefined;
    draggable?: (boolean | "false" | "true") | undefined;
    enterKeyHint?: "enter" | "done" | "go" | "next" | "previous" | "search" | "send" | undefined;
    hidden?: boolean | undefined;
    id?: string | undefined;
    lang?: string | undefined;
    nonce?: string | undefined;
    slot?: string | undefined;
    spellCheck?: (boolean | "false" | "true") | undefined;
    tabIndex?: number | undefined;
    title?: string | undefined;
    translate?: "yes" | "no" | undefined;
    radioGroup?: string | undefined;
    role?: React.AriaRole | undefined;
    about?: string | undefined;
    content?: string | undefined;
    datatype?: string | undefined;
    inlist?: any;
    prefix?: string | undefined;
    property?: string | undefined;
    rel?: string | undefined;
    resource?: string | undefined;
    rev?: string | undefined;
    typeof?: string | undefined;
    vocab?: string | undefined;
    autoCorrect?: string | undefined;
    autoSave?: string | undefined;
    color?: string | undefined;
    itemProp?: string | undefined;
    itemScope?: boolean | undefined;
    itemType?: string | undefined;
    itemID?: string | undefined;
    itemRef?: string | undefined;
    results?: number | undefined;
    security?: string | undefined;
    unselectable?: "on" | "off" | undefined;
    popover?: "" | "auto" | "manual" | "hint" | undefined;
    popoverTargetAction?: "toggle" | "show" | "hide" | undefined;
    popoverTarget?: string | undefined;
    inert?: boolean | undefined;
    inputMode?: "none" | "text" | "tel" | "url" | "email" | "numeric" | "decimal" | "search" | undefined;
    is?: string | undefined;
    exportparts?: string | undefined;
    part?: string | undefined;
    "aria-activedescendant"?: string | undefined;
    "aria-atomic"?: (boolean | "false" | "true") | undefined;
    "aria-autocomplete"?: "none" | "inline" | "list" | "both" | undefined;
    "aria-braillelabel"?: string | undefined;
    "aria-brailleroledescription"?: string | undefined;
    "aria-busy"?: (boolean | "false" | "true") | undefined;
    "aria-checked"?: boolean | "false" | "mixed" | "true" | undefined;
    "aria-colcount"?: number | undefined;
    "aria-colindex"?: number | undefined;
    "aria-colindextext"?: string | undefined;
    "aria-colspan"?: number | undefined;
    "aria-controls"?: string | undefined;
    "aria-current"?: boolean | "false" | "true" | "page" | "step" | "location" | "date" | "time" | undefined;
    "aria-describedby"?: string | undefined;
    "aria-description"?: string | undefined;
    "aria-details"?: string | undefined;
    "aria-disabled"?: (boolean | "false" | "true") | undefined;
    "aria-dropeffect"?: "none" | "copy" | "execute" | "link" | "move" | "popup" | undefined;
    "aria-errormessage"?: string | undefined;
    "aria-expanded"?: (boolean | "false" | "true") | undefined;
    "aria-flowto"?: string | undefined;
    "aria-grabbed"?: (boolean | "false" | "true") | undefined;
    "aria-haspopup"?: boolean | "false" | "true" | "menu" | "listbox" | "tree" | "grid" | "dialog" | undefined;
    "aria-hidden"?: (boolean | "false" | "true") | undefined;
    "aria-invalid"?: boolean | "false" | "true" | "grammar" | "spelling" | undefined;
    "aria-keyshortcuts"?: string | undefined;
    "aria-label"?: string | undefined;
    "aria-labelledby"?: string | undefined;
    "aria-level"?: number | undefined;
    "aria-live"?: "off" | "assertive" | "polite" | undefined;
    "aria-modal"?: (boolean | "false" | "true") | undefined;
    "aria-multiline"?: (boolean | "false" | "true") | undefined;
    "aria-multiselectable"?: (boolean | "false" | "true") | undefined;
    "aria-orientation"?: "horizontal" | "vertical" | undefined;
    "aria-owns"?: string | undefined;
    "aria-placeholder"?: string | undefined;
    "aria-posinset"?: number | undefined;
    "aria-pressed"?: boolean | "false" | "mixed" | "true" | undefined;
    "aria-readonly"?: (boolean | "false" | "true") | undefined;
    "aria-relevant"?: "additions" | "additions removals" | "additions text" | "all" | "removals" | "removals additions" | "removals text" | "text" | "text additions" | "text removals" | undefined;
    "aria-required"?: (boolean | "false" | "true") | undefined;
    "aria-roledescription"?: string | undefined;
    "aria-rowcount"?: number | undefined;
    "aria-rowindex"?: number | undefined;
    "aria-rowindextext"?: string | undefined;
    "aria-rowspan"?: number | undefined;
    "aria-selected"?: (boolean | "false" | "true") | undefined;
    "aria-setsize"?: number | undefined;
    "aria-sort"?: "none" | "ascending" | "descending" | "other" | undefined;
    "aria-valuemax"?: number | undefined;
    "aria-valuemin"?: number | undefined;
    "aria-valuenow"?: number | undefined;
    "aria-valuetext"?: string | undefined;
    children?: React.ReactNode | undefined;
    dangerouslySetInnerHTML?: {
        __html: string | TrustedHTML;
    } | undefined;
    onCopy?: React.ClipboardEventHandler<HTMLElement> | undefined;
    onCopyCapture?: React.ClipboardEventHandler<HTMLElement> | undefined;
    onCut?: React.ClipboardEventHandler<HTMLElement> | undefined;
    onCutCapture?: React.ClipboardEventHandler<HTMLElement> | undefined;
    onPaste?: React.ClipboardEventHandler<HTMLElement> | undefined;
    onPasteCapture?: React.ClipboardEventHandler<HTMLElement> | undefined;
    onCompositionEnd?: React.CompositionEventHandler<HTMLElement> | undefined;
    onCompositionEndCapture?: React.CompositionEventHandler<HTMLElement> | undefined;
    onCompositionStart?: React.CompositionEventHandler<HTMLElement> | undefined;
    onCompositionStartCapture?: React.CompositionEventHandler<HTMLElement> | undefined;
    onCompositionUpdate?: React.CompositionEventHandler<HTMLElement> | undefined;
    onCompositionUpdateCapture?: React.CompositionEventHandler<HTMLElement> | undefined;
    onFocus?: React.FocusEventHandler<HTMLElement> | undefined;
    onFocusCapture?: React.FocusEventHandler<HTMLElement> | undefined;
    onBlur?: React.FocusEventHandler<HTMLElement> | undefined;
    onBlurCapture?: React.FocusEventHandler<HTMLElement> | undefined;
    onChange?: React.ChangeEventHandler<HTMLElement, Element> | undefined;
    onChangeCapture?: React.ChangeEventHandler<HTMLElement, Element> | undefined;
    onBeforeInput?: React.InputEventHandler<HTMLElement> | undefined;
    onBeforeInputCapture?: React.InputEventHandler<HTMLElement> | undefined;
    onInput?: React.InputEventHandler<HTMLElement> | undefined;
    onInputCapture?: React.InputEventHandler<HTMLElement> | undefined;
    onReset?: React.ReactEventHandler<HTMLElement> | undefined;
    onResetCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onSubmit?: React.SubmitEventHandler<HTMLElement> | undefined;
    onSubmitCapture?: React.SubmitEventHandler<HTMLElement> | undefined;
    onInvalid?: React.ReactEventHandler<HTMLElement> | undefined;
    onInvalidCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onLoad?: React.ReactEventHandler<HTMLElement> | undefined;
    onLoadCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onError?: React.ReactEventHandler<HTMLElement> | undefined;
    onErrorCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onKeyDown?: React.KeyboardEventHandler<HTMLElement> | undefined;
    onKeyDownCapture?: React.KeyboardEventHandler<HTMLElement> | undefined;
    onKeyPress?: React.KeyboardEventHandler<HTMLElement> | undefined;
    onKeyPressCapture?: React.KeyboardEventHandler<HTMLElement> | undefined;
    onKeyUp?: React.KeyboardEventHandler<HTMLElement> | undefined;
    onKeyUpCapture?: React.KeyboardEventHandler<HTMLElement> | undefined;
    onAbort?: React.ReactEventHandler<HTMLElement> | undefined;
    onAbortCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onCanPlay?: React.ReactEventHandler<HTMLElement> | undefined;
    onCanPlayCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onCanPlayThrough?: React.ReactEventHandler<HTMLElement> | undefined;
    onCanPlayThroughCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onDurationChange?: React.ReactEventHandler<HTMLElement> | undefined;
    onDurationChangeCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onEmptied?: React.ReactEventHandler<HTMLElement> | undefined;
    onEmptiedCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onEncrypted?: React.ReactEventHandler<HTMLElement> | undefined;
    onEncryptedCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onEnded?: React.ReactEventHandler<HTMLElement> | undefined;
    onEndedCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onLoadedData?: React.ReactEventHandler<HTMLElement> | undefined;
    onLoadedDataCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onLoadedMetadata?: React.ReactEventHandler<HTMLElement> | undefined;
    onLoadedMetadataCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onLoadStart?: React.ReactEventHandler<HTMLElement> | undefined;
    onLoadStartCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onPause?: React.ReactEventHandler<HTMLElement> | undefined;
    onPauseCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onPlay?: React.ReactEventHandler<HTMLElement> | undefined;
    onPlayCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onPlaying?: React.ReactEventHandler<HTMLElement> | undefined;
    onPlayingCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onProgress?: React.ReactEventHandler<HTMLElement> | undefined;
    onProgressCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onRateChange?: React.ReactEventHandler<HTMLElement> | undefined;
    onRateChangeCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onSeeked?: React.ReactEventHandler<HTMLElement> | undefined;
    onSeekedCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onSeeking?: React.ReactEventHandler<HTMLElement> | undefined;
    onSeekingCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onStalled?: React.ReactEventHandler<HTMLElement> | undefined;
    onStalledCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onSuspend?: React.ReactEventHandler<HTMLElement> | undefined;
    onSuspendCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onTimeUpdate?: React.ReactEventHandler<HTMLElement> | undefined;
    onTimeUpdateCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onVolumeChange?: React.ReactEventHandler<HTMLElement> | undefined;
    onVolumeChangeCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onWaiting?: React.ReactEventHandler<HTMLElement> | undefined;
    onWaitingCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onAuxClick?: React.MouseEventHandler<HTMLElement> | undefined;
    onAuxClickCapture?: React.MouseEventHandler<HTMLElement> | undefined;
    onClick?: React.MouseEventHandler<HTMLElement> | undefined;
    onClickCapture?: React.MouseEventHandler<HTMLElement> | undefined;
    onContextMenu?: React.MouseEventHandler<HTMLElement> | undefined;
    onContextMenuCapture?: React.MouseEventHandler<HTMLElement> | undefined;
    onDoubleClick?: React.MouseEventHandler<HTMLElement> | undefined;
    onDoubleClickCapture?: React.MouseEventHandler<HTMLElement> | undefined;
    onDrag?: React.DragEventHandler<HTMLElement> | undefined;
    onDragCapture?: React.DragEventHandler<HTMLElement> | undefined;
    onDragEnd?: React.DragEventHandler<HTMLElement> | undefined;
    onDragEndCapture?: React.DragEventHandler<HTMLElement> | undefined;
    onDragEnter?: React.DragEventHandler<HTMLElement> | undefined;
    onDragEnterCapture?: React.DragEventHandler<HTMLElement> | undefined;
    onDragExit?: React.DragEventHandler<HTMLElement> | undefined;
    onDragExitCapture?: React.DragEventHandler<HTMLElement> | undefined;
    onDragLeave?: React.DragEventHandler<HTMLElement> | undefined;
    onDragLeaveCapture?: React.DragEventHandler<HTMLElement> | undefined;
    onDragOver?: React.DragEventHandler<HTMLElement> | undefined;
    onDragOverCapture?: React.DragEventHandler<HTMLElement> | undefined;
    onDragStart?: React.DragEventHandler<HTMLElement> | undefined;
    onDragStartCapture?: React.DragEventHandler<HTMLElement> | undefined;
    onDrop?: React.DragEventHandler<HTMLElement> | undefined;
    onDropCapture?: React.DragEventHandler<HTMLElement> | undefined;
    onMouseDown?: React.MouseEventHandler<HTMLElement> | undefined;
    onMouseDownCapture?: React.MouseEventHandler<HTMLElement> | undefined;
    onMouseEnter?: React.MouseEventHandler<HTMLElement> | undefined;
    onMouseLeave?: React.MouseEventHandler<HTMLElement> | undefined;
    onMouseMove?: React.MouseEventHandler<HTMLElement> | undefined;
    onMouseMoveCapture?: React.MouseEventHandler<HTMLElement> | undefined;
    onMouseOut?: React.MouseEventHandler<HTMLElement> | undefined;
    onMouseOutCapture?: React.MouseEventHandler<HTMLElement> | undefined;
    onMouseOver?: React.MouseEventHandler<HTMLElement> | undefined;
    onMouseOverCapture?: React.MouseEventHandler<HTMLElement> | undefined;
    onMouseUp?: React.MouseEventHandler<HTMLElement> | undefined;
    onMouseUpCapture?: React.MouseEventHandler<HTMLElement> | undefined;
    onSelect?: React.ReactEventHandler<HTMLElement> | undefined;
    onSelectCapture?: React.ReactEventHandler<HTMLElement> | undefined;
    onTouchCancel?: React.TouchEventHandler<HTMLElement> | undefined;
    onTouchCancelCapture?: React.TouchEventHandler<HTMLElement> | undefined;
    onTouchEnd?: React.TouchEventHandler<HTMLElement> | undefined;
    onTouchEndCapture?: React.TouchEventHandler<HTMLElement> | undefined;
    onTouchMove?: React.TouchEventHandler<HTMLElement> | undefined;
    onTouchMoveCapture?: React.TouchEventHandler<HTMLElement> | undefined;
    onTouchStart?: React.TouchEventHandler<HTMLElement> | undefined;
    onTouchStartCapture?: React.TouchEventHandler<HTMLElement> | undefined;
    onPointerDown?: React.PointerEventHandler<HTMLElement> | undefined;
    onPointerDownCapture?: React.PointerEventHandler<HTMLElement> | undefined;
    onPointerMove?: React.PointerEventHandler<HTMLElement> | undefined;
    onPointerMoveCapture?: React.PointerEventHandler<HTMLElement> | undefined;
    onPointerUp?: React.PointerEventHandler<HTMLElement> | undefined;
    onPointerUpCapture?: React.PointerEventHandler<HTMLElement> | undefined;
    onPointerCancel?: React.PointerEventHandler<HTMLElement> | undefined;
    onPointerCancelCapture?: React.PointerEventHandler<HTMLElement> | undefined;
    onPointerEnter?: React.PointerEventHandler<HTMLElement> | undefined;
    onPointerLeave?: React.PointerEventHandler<HTMLElement> | undefined;
    onPointerOver?: React.PointerEventHandler<HTMLElement> | undefined;
    onPointerOverCapture?: React.PointerEventHandler<HTMLElement> | undefined;
    onPointerOut?: React.PointerEventHandler<HTMLElement> | undefined;
    onPointerOutCapture?: React.PointerEventHandler<HTMLElement> | undefined;
    onGotPointerCapture?: React.PointerEventHandler<HTMLElement> | undefined;
    onGotPointerCaptureCapture?: React.PointerEventHandler<HTMLElement> | undefined;
    onLostPointerCapture?: React.PointerEventHandler<HTMLElement> | undefined;
    onLostPointerCaptureCapture?: React.PointerEventHandler<HTMLElement> | undefined;
    onScroll?: React.UIEventHandler<HTMLElement> | undefined;
    onScrollCapture?: React.UIEventHandler<HTMLElement> | undefined;
    onScrollEnd?: React.UIEventHandler<HTMLElement> | undefined;
    onScrollEndCapture?: React.UIEventHandler<HTMLElement> | undefined;
    onWheel?: React.WheelEventHandler<HTMLElement> | undefined;
    onWheelCapture?: React.WheelEventHandler<HTMLElement> | undefined;
    onAnimationStart?: React.AnimationEventHandler<HTMLElement> | undefined;
    onAnimationStartCapture?: React.AnimationEventHandler<HTMLElement> | undefined;
    onAnimationEnd?: React.AnimationEventHandler<HTMLElement> | undefined;
    onAnimationEndCapture?: React.AnimationEventHandler<HTMLElement> | undefined;
    onAnimationIteration?: React.AnimationEventHandler<HTMLElement> | undefined;
    onAnimationIterationCapture?: React.AnimationEventHandler<HTMLElement> | undefined;
    onToggle?: React.ToggleEventHandler<HTMLElement> | undefined;
    onBeforeToggle?: React.ToggleEventHandler<HTMLElement> | undefined;
    onTransitionCancel?: React.TransitionEventHandler<HTMLElement> | undefined;
    onTransitionCancelCapture?: React.TransitionEventHandler<HTMLElement> | undefined;
    onTransitionEnd?: React.TransitionEventHandler<HTMLElement> | undefined;
    onTransitionEndCapture?: React.TransitionEventHandler<HTMLElement> | undefined;
    onTransitionRun?: React.TransitionEventHandler<HTMLElement> | undefined;
    onTransitionRunCapture?: React.TransitionEventHandler<HTMLElement> | undefined;
    onTransitionStart?: React.TransitionEventHandler<HTMLElement> | undefined;
    onTransitionStartCapture?: React.TransitionEventHandler<HTMLElement> | undefined;
}, HTMLElement>;
export interface VideoEmbedProps extends React.HTMLAttributes<HTMLDivElement> {
    /** The video's title; also names the player. */
    title: string;
    /** The player address, loaded only after play is pressed. */
    src: string;
    poster?: string;
    /** A short note after the title, such as the length. */
    meta?: string;
}
/** A video from another site that loads nothing until play is pressed. */
export declare function VideoEmbed({ title, src, poster, meta, className, ...rest }: VideoEmbedProps): React.JSX.Element;
export interface CodeBlockProps extends React.HTMLAttributes<HTMLDivElement> {
    /** What the code is: "BibTeX", "Install". */
    label: string;
    code: string;
    copyLabel?: string;
    copiedLabel?: string;
    onCopied?: (ok: boolean) => void;
}
/** Code or a citation to copy, with a copy button. */
export declare function CodeBlock({ label, code, copyLabel, copiedLabel, onCopied, className, ...rest }: CodeBlockProps): React.JSX.Element;
/** A key to press. */
export declare function Kbd({ className, ...rest }: React.HTMLAttributes<HTMLElement>): React.JSX.Element;
export interface LightboxItem {
    src: string;
    alt: string;
    thumb?: string;
    title?: React.ReactNode;
    caption?: React.ReactNode;
    credit?: React.ReactNode;
}
export interface LightboxProps extends Omit<React.DialogHTMLAttributes<HTMLDialogElement>, 'open'> {
    open: boolean;
    onClose: () => void;
    items: LightboxItem[];
    index: number;
    onIndexChange: (i: number) => void;
    closeLabel?: string;
}
/** One picture of a set as large as the screen allows. Arrow keys move, Z zooms, Escape closes. */
export declare function Lightbox({ open, onClose, items, index, onIndexChange, closeLabel, className, ...rest }: LightboxProps): React.JSX.Element;
export interface CommandItem {
    id: string;
    title: string;
    sub?: string;
    icon?: IconLike;
    href?: string;
}
export interface CommandGroup {
    label: string;
    items: CommandItem[];
}
export interface CommandPaletteProps extends Omit<React.DialogHTMLAttributes<HTMLDialogElement>, 'open' | 'onSelect'> {
    open: boolean;
    onClose: () => void;
    /** Names the dialog. */
    label?: string;
    inputLabel?: string;
    placeholder?: string;
    query: string;
    onQueryChange: (q: string) => void;
    /** Already filtered for the query. */
    groups: CommandGroup[];
    onSelect: (item: CommandItem) => void;
    emptyText?: React.ReactNode;
    /** Show the key hints along the bottom. */
    hints?: boolean;
}
/** Search everything from one box and jump to a result with the keyboard. */
export declare function CommandPalette({ open, onClose, label, inputLabel, placeholder, query, onQueryChange, groups, onSelect, emptyText, hints, className, ...rest }: CommandPaletteProps): React.JSX.Element;
export {};
