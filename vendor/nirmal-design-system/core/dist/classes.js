// Class names for every component, shared by the React, Vue and Angular packages so the three
// render exactly the markup the CSS in @nirmal/design-system expects.
export function cx(...parts) {
    const out = [];
    const walk = (p) => {
        if (!p)
            return;
        if (typeof p === 'string') {
            out.push(p);
            return;
        }
        if (Array.isArray(p)) {
            p.forEach(walk);
            return;
        }
        for (const k of Object.keys(p))
            if (p[k])
                out.push(k);
    };
    parts.forEach(walk);
    return out.join(' ');
}
const mod = (base, v, skip) => (v && v !== skip ? `${base}--${v}` : '');
export const iconClass = (size, extra) => cx('nds-icon', mod('nds-icon', size, 'md'), extra);
export const buttonClass = (o = {}) => cx('nds-btn', mod('nds-btn', o.variant ?? 'primary'), mod('nds-btn', o.size, 'md'), o.block && 'nds-btn--block');
export const iconButtonClass = (o = {}) => cx('nds-icon-btn', mod('nds-icon-btn', o.variant, 'ghost'), mod('nds-icon-btn', o.size, 'md'));
export const linkClass = (standalone) => cx('nds-link', standalone && 'nds-link--standalone');
export const segmentedClass = (size) => cx('nds-segmented', size === 'sm' && 'nds-segmented--sm');
export const chipClass = (variant) => cx('nds-chip', variant && variant !== 'filter' && `nds-chip--${variant}`);
export const badgeClass = (o = {}) => cx('nds-badge', mod('nds-badge', o.tone, 'neutral'), o.solid && 'nds-badge--solid', o.count && 'nds-badge--count');
export const avatarClass = (o = {}) => cx('nds-avatar', mod('nds-avatar', o.size, 'md'), o.alt && 'nds-avatar--alt', o.more && 'nds-avatar--more');
export const cardClass = (variant) => cx('nds-card', mod('nds-card', variant, 'default'));
export const bannerClass = (tone = 'info') => cx('nds-banner', `nds-banner--${tone}`);
export const toastClass = (tone = 'neutral', isStatic = true) => cx('nds-toast', `nds-toast--${tone}`, isStatic && 'nds-toast--static');
export const progressClass = (o = {}) => cx('nds-progress', o.segmented && 'nds-progress--segmented', o.indeterminate && 'nds-progress--indeterminate', o.inline && 'nds-progress--inline');
export const spinnerClass = (size) => cx('nds-spinner', mod('nds-spinner', size, 'md'));
export const anchorLabelClass = (state) => cx('nds-anchor-label', state && state !== 'default' && `is-${state}`);
export const reticleClass = (state) => cx('nds-reticle', state && state !== 'idle' && `is-${state}`);
export const waypointClass = (state) => cx('nds-waypoint', state && state !== 'default' && `is-${state}`);
export const fieldControlClass = (o = {}) => cx('nds-field__control', o.multiline && 'nds-field__control--multiline', o.select && 'nds-field__control--select');
/** Inline style values that the CSS reads as custom properties. */
export const pct = (value, max = 100) => `${Math.max(0, Math.min(100, (value / (max || 1)) * 100))}%`;
/* ---------- page parts ---------- */
export const pageSectionClass = (stacked) => cx('nds-page-section', stacked && 'nds-page-section--stacked');
export const entryClass = (milestone) => cx('nds-entry', milestone && 'nds-entry--milestone');
export const dlClass = (grid) => cx('nds-dl', grid && 'nds-dl--grid');
export const galleryClass = (strip) => cx('nds-gallery', strip && 'nds-gallery--strip');
