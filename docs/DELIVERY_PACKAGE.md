# Delivery package

CN-07 final source package: **THEATER-NEW_Final_Codex_Prototype.zip**.
One top-level folder of the same name; extract and follow README.md.

## Included

Application source and canonical fictional mock data; exact package.json/lockfile;
Vite/TypeScript/index configuration; public generated concept images, licensed local
fonts and mock worker; tests; project documentation, historical audit evidence and
screenshots. Original governance files/approval references are preserved unchanged.

## Excluded

node_modules, dist, build caches/tsbuildinfo, Git/editor/private credential directories,
.env/key/certificate files, temporary files, symlinks and temporary machine-specific
CN-06 audit harness copies. No actual credentials, sensitive customer documents or
banking information are intentionally part of this fictional source project. The demo
password is a public simulation control, not a secret. Known secret patterns were
scanned before packaging; automated scanning is not a general security certification.
The production build was validated locally; compiled output is not part of this source
export because it was not separately requested. Run npm ci then npm run build locally.

## Integrity

`DELIVERY_PACKAGE_MANIFEST.json` lists SHA-256 and sizes for every payload file,
excluding the manifest itself. It includes 609 payload files; the ZIP adds the
manifest as one further entry. Archive CRC and all payload hashes verified. There are
no unsafe paths or prohibited directories. A SHA-256 sidecar and external verification
JSON accompany the ZIP; the archive hash is kept outside to avoid self-reference.

From the directory containing the ZIP/sidecar: `sha256sum -c
THEATER-NEW_Final_Codex_Prototype.zip.sha256`; inspect/extract with a standard ZIP tool
or `unzip -t THEATER-NEW_Final_Codex_Prototype.zip`. Recreate production assets with the
locked source; do not open index.html directly. No external upload/deployment occurred.
