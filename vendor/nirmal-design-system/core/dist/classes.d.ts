export type ClassValue = string | false | null | undefined | 0 | ClassValue[] | Record<string, unknown>;
export declare function cx(...parts: ClassValue[]): string;
export type IconSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'sun' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'xl';
export type IconButtonVariant = 'ghost' | 'filled' | 'outline';
export type ControlSize = 'sm' | 'md' | 'lg';
export type BadgeTone = 'neutral' | 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'sun';
export type Tone = 'neutral' | 'success' | 'warning' | 'danger' | 'info';
export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type CardVariant = 'default' | 'interactive' | 'featured' | 'flat';
export type SpinnerSize = 'sm' | 'md' | 'lg';
export type AnchorState = 'default' | 'locking' | 'lost';
export type ReticleState = 'idle' | 'hover' | 'dwell' | 'confirmed' | 'blocked';
export type WaypointState = 'done' | 'next' | 'live' | 'locked' | 'cluster' | 'default';
export declare const iconClass: (size?: IconSize, extra?: string) => string;
export declare const buttonClass: (o?: {
    variant?: ButtonVariant;
    size?: ButtonSize;
    block?: boolean;
}) => string;
export declare const iconButtonClass: (o?: {
    variant?: IconButtonVariant;
    size?: ControlSize;
}) => string;
export declare const linkClass: (standalone?: boolean) => string;
export declare const segmentedClass: (size?: "sm" | "md") => string;
export declare const chipClass: (variant?: "filter" | "input" | "assist") => string;
export declare const badgeClass: (o?: {
    tone?: BadgeTone;
    solid?: boolean;
    count?: boolean;
}) => string;
export declare const avatarClass: (o?: {
    size?: AvatarSize;
    alt?: boolean;
    more?: boolean;
}) => string;
export declare const cardClass: (variant?: CardVariant) => string;
export declare const bannerClass: (tone?: Tone) => string;
export declare const toastClass: (tone?: Tone, isStatic?: boolean) => string;
export declare const progressClass: (o?: {
    segmented?: boolean;
    indeterminate?: boolean;
    inline?: boolean;
}) => string;
export declare const spinnerClass: (size?: SpinnerSize) => string;
export declare const anchorLabelClass: (state?: AnchorState) => string;
export declare const reticleClass: (state?: ReticleState) => string;
export declare const waypointClass: (state?: WaypointState) => string;
export declare const fieldControlClass: (o?: {
    multiline?: boolean;
    select?: boolean;
}) => string;
/** Inline style values that the CSS reads as custom properties. */
export declare const pct: (value: number, max?: number) => string;
export declare const pageSectionClass: (stacked?: boolean) => string;
export declare const entryClass: (milestone?: boolean) => string;
export declare const dlClass: (grid?: boolean) => string;
export declare const galleryClass: (strip?: boolean) => string;
