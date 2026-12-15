import { StrictMode } from 'react'
import ReactDOM from 'react-dom/client'

import App from './App.tsx'
// Order matters: Tailwind's reset, then the design system (tokens, components,
// Ichimatsu theme), then the site's own components and Tailwind utilities.
import './styles/tailwind-base.css'
import '../vendor/nirmal-design-system/css/tokens.css'
import '../vendor/nirmal-design-system/css/nds.css'
import '../vendor/nirmal-design-system/css/theme.css'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <App />
    </StrictMode>,
)
