/** @type {import('tailwindcss').Config} */
// Design tokens. The palette is a cool "field notebook" set: paper, ink,
// one survey blue for links and AR anchors, and a muted moss for rare
// secondary marks. The legacy scale names (teal, coral, sand, charcoal)
// are kept so every page shares the same tokens.
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                display: ['"Schibsted Grotesk"', 'system-ui', 'sans-serif'],
                sans: ['"Schibsted Grotesk"', 'system-ui', 'sans-serif'],
                body: ['"Schibsted Grotesk"', 'system-ui', 'sans-serif'],
                serif: ['"Source Serif 4"', 'Georgia', 'serif'],
                mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
            },
            colors: {
                paper: '#F7F8F6',
                ink: '#1B2430',
                rule: '#D9DEDD',
                // Survey blue: links, focus, AR anchors
                teal: {
                    50: '#EEF1FD',
                    100: '#DEE4FB',
                    200: '#BDC8F6',
                    300: '#93A3EE',
                    400: '#6A7FE5',
                    500: '#4A60DC',
                    600: '#3346D3',
                    700: '#2A39AF',
                    800: '#23308B',
                    900: '#1E296C',
                    950: '#141A45',
                },
                // Moss: rare secondary marks (awards, "current")
                coral: {
                    50: '#F1F5EF',
                    100: '#E2EADD',
                    200: '#C5D6BB',
                    300: '#9DB98F',
                    400: '#5E8250',
                    500: '#4F7043',
                    600: '#42603A',
                    700: '#364E30',
                    800: '#2C3F28',
                    900: '#243421',
                    950: '#131C11',
                },
                // Cool neutral greys
                sand: {
                    50: '#FAFBFA',
                    100: '#F1F3F2',
                    200: '#E2E6E5',
                    300: '#CCD2D1',
                    400: '#A8B0AF',
                    500: '#858E8D',
                    600: '#686F6E',
                    700: '#525857',
                    800: '#3E4342',
                    900: '#2D3130',
                    950: '#1A1D1C',
                },
                // Ink scale for text
                charcoal: {
                    50: '#F4F6F8',
                    100: '#E7EBEF',
                    200: '#CFD6DD',
                    300: '#AAB4BF',
                    400: '#6B7684',
                    500: '#5A6572',
                    600: '#4A5460',
                    700: '#3A434E',
                    800: '#2B333D',
                    900: '#1B2430',
                    950: '#121821',
                },
            },
            maxWidth: {
                measure: '68ch',
            },
        },
    },
    plugins: [],
}
