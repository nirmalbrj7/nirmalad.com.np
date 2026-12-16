import { useCallback, useState, type ReactNode } from 'react';
import { Lightbox } from '@nirmal/design-system-react';
import { LightboxContext, type LightboxItem } from './lightboxContext';

/** One design-system Lightbox for the whole site; any gallery can open it. */
export function LightboxProvider({ children }: { children: ReactNode }) {
    const [items, setItems] = useState<LightboxItem[]>([]);
    const [index, setIndex] = useState(0);
    const [open, setOpen] = useState(false);

    const show = useCallback((next: LightboxItem[], start = 0) => {
        setItems(next);
        setIndex(start);
        setOpen(true);
    }, []);

    return (
        <LightboxContext.Provider value={{ open: show }}>
            {children}
            <Lightbox
                open={open}
                onClose={() => setOpen(false)}
                index={index}
                onIndexChange={setIndex}
                items={items.map((it) => ({
                    src: it.src,
                    thumb: it.thumb,
                    alt: it.alt,
                    title: it.eyebrow,
                    caption: it.caption,
                    credit: it.credit && (
                        <>
                            Photo:{' '}
                            {it.credit.href
                                ? <a href={it.credit.href} target="_blank" rel="noopener noreferrer">{it.credit.text}<span className="nds-visually-hidden"> (opens in a new tab)</span></a>
                                : it.credit.text}
                        </>
                    ),
                }))}
            />
        </LightboxContext.Provider>
    );
}
