/* The version number stays; `built` tells two builds of it apart. */
/* Builds the Windows program. In this folder: npm ci, then npm run build. The result is dist/SmArt-Setup-<version>.exe and its checksum.
   SMART_FAST=1 packs quickly and large, for tries. --stage only collects the program's files, to try them with: electron dist/stage */
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';

const HERE = import.meta.dirname, ROOT = path.join(HERE, '..'), DIST = path.join(ROOT, 'dist'), STAGE = path.join(DIST, 'stage'), ELECTRON = '45.8.3';
const { version } = JSON.parse(await fs.readFile(path.join(ROOT, 'package.json'), 'utf8')), MAKER = 'VRR AI Solutions & Labs LLP', SITE = 'https://www.vrraisal.com';

await fs.rm(STAGE, { recursive: true, force: true }); await fs.mkdir(path.join(STAGE, 'desktop'), { recursive: true });
for (const f of ['app', 'lib', 'server.mjs', '.env.example', 'LICENSE', 'docs/licences', 'THIRD-PARTY-NOTICES.md', 'PRIVACY.md']) await fs.cp(path.join(ROOT, f), path.join(STAGE, f), { recursive: true });
for (const f of ['main.mjs', 'net.mjs', 'check.mjs', 'web.mjs', 'preload.cjs', 'icon.ico', 'icon.png']) await fs.cp(path.join(HERE, f), path.join(STAGE, 'desktop', f));
await fs.writeFile(path.join(STAGE, 'package.json'), JSON.stringify({ name: 'smart', productName: 'SmArt', version, description: 'SmArt', author: { name: MAKER, url: SITE }, homepage: SITE, license: 'MIT', type: 'module', main: 'desktop/main.mjs', built: new Date().toISOString().slice(0, 16) + 'Z' }, null, 2) + '\n');
console.log('Collected', path.relative(ROOT, STAGE)); if (process.argv.includes('--stage')) process.exit(0);

const { build, Platform, Arch } = await import('electron-builder');
await build({
  targets: Platform.WINDOWS.createTarget('nsis', Arch.x64), projectDir: HERE, publish: 'never',
  config: {
    appId: 'com.vrraisal.smart', productName: 'SmArt', copyright: `© ${new Date().getFullYear()} ${MAKER}`, electronVersion: ELECTRON, npmRebuild: false, asar: false, compression: process.env.SMART_FAST ? 'store' : 'maximum',
    directories: { app: STAGE, output: DIST, buildResources: HERE }, files: ['**/*'],
    /* The languages of the menus; Chromium's own words for them are kept, the rest is left out. */
    electronLanguages: ['en-US', 'en-GB', 'hi', 'te', 'ta', 'kn', 'ml', 'mr', 'bn', 'gu', 'ur', 'es', 'fr', 'de', 'pt-BR', 'pt-PT', 'ar', 'id', 'zh-CN'],
    extraFiles: [{ from: path.join(ROOT, 'LICENSE'), to: 'LICENSE.SmArt.txt' }],
    electronFuses: { runAsNode: true, enableNodeOptionsEnvironmentVariable: false, enableNodeCliInspectArguments: false, grantFileProtocolExtraPrivileges: false },
    win: { icon: path.join(HERE, 'icon.ico'), artifactName: 'SmArt-Setup-${version}.${ext}', requestedExecutionLevel: 'asInvoker' },
    /* One double-click, no questions, no administrator: for this person only, with a shortcut on the desktop and in the Start menu. */
    nsis: { oneClick: true, perMachine: false, createDesktopShortcut: 'always', createStartMenuShortcut: true, shortcutName: 'SmArt', uninstallDisplayName: 'SmArt', runAfterFinish: true, deleteAppDataOnUninstall: false, installerIcon: path.join(HERE, 'icon.ico'), uninstallerIcon: path.join(HERE, 'icon.ico'), include: path.join(HERE, 'installer.nsh'), differentialPackage: false, packElevateHelper: false }
  }
});
const file = `SmArt-Setup-${version}.exe`, data = await fs.readFile(path.join(DIST, file)), sum = crypto.createHash('sha256').update(data).digest('hex');
await fs.writeFile(path.join(DIST, 'SHA256SUMS.txt'), `${sum}  ${file}\n`); console.log(`${file}  ${(data.length / 1048576).toFixed(1)} MB\nSHA-256  ${sum}`);
