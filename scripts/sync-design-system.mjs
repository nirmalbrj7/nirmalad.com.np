// Copies the parts of the Nirmal Design System this site uses into vendor/ and public/.
// Usage: node scripts/sync-design-system.mjs ../NirmalDesignSystem
// Needs the design system built first: `npm run build` at its root and in packages/.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
import path from 'node:path';

const ds = path.resolve(process.argv[2] ?? '../NirmalDesignSystem');
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const vendor = path.join(root, 'vendor/nirmal-design-system');
const theme = 'ichimatsu';

rmSync(vendor, { recursive: true, force: true });
mkdirSync(path.join(vendor, 'css'), { recursive: true });

// Packages: copy the built output with a package.json that has no registry dependencies,
// so npm links them from here instead of looking for them online.
for (const name of ['core', 'react']) {
    const from = path.join(ds, 'packages', name);
    const pkg = JSON.parse(readFileSync(path.join(from, 'package.json'), 'utf8'));
    delete pkg.dependencies; delete pkg.devDependencies; delete pkg.peerDependencies; delete pkg.scripts;
    cpSync(path.join(from, 'dist'), path.join(vendor, name, 'dist'), { recursive: true });
    writeFileSync(path.join(vendor, name, 'package.json'), JSON.stringify(pkg, null, 2) + '\n');
}

// Theme styles: tokens, components and the Ichimatsu layer, without the font @import
// (index.html loads the fonts with <link> so they start downloading early).
for (const f of ['tokens.css', 'theme.css']) cpSync(path.join(ds, 'dist', theme, f), path.join(vendor, 'css', f));
cpSync(path.join(ds, 'dist/nds.css'), path.join(vendor, 'css/nds.css'));
cpSync(path.join(ds, 'dist', theme, 'tailwind.preset.cjs'), path.join(vendor, 'tailwind.preset.cjs'));

// Behaviour script (icons, modes, haptics), served as a static file.
mkdirSync(path.join(root, 'public/nds'), { recursive: true });
cpSync(path.join(ds, 'dist', theme, `${theme}.js`), path.join(root, 'public/nds', `${theme}.js`));

const rev = execSync('git rev-parse --short HEAD', { cwd: ds }).toString().trim();
const version = JSON.parse(readFileSync(path.join(ds, 'package.json'), 'utf8')).version;
writeFileSync(path.join(vendor, 'VERSION'), `Nirmal Design System ${version} (${theme}), commit ${rev}\n`);
console.log(`Synced Nirmal Design System ${version} (${rev}) into vendor/ and public/nds/`);
