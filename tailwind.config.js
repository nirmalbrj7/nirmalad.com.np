/** @type {import('tailwindcss').Config} */
// Colours, spacing, radius, shadows and fonts come from the Nirmal Design System
// (Ichimatsu theme). Every value is a CSS variable, so day, night, evening and
// bright-sun modes switch at runtime. Don't add literal colours here: add or use a token.
import ichimatsu from './vendor/nirmal-design-system/tailwind.preset.cjs';

export default {
    presets: [ichimatsu],
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            maxWidth: {
                measure: 'var(--nds-size-measure)',
                container: 'var(--nds-size-container)',
            },
        },
    },
    plugins: [],
}
