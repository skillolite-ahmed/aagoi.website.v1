#!/usr/bin/env python3
"""Rename the website brand without overwriting unrelated edits. Dry run by default.
Run: python3 rebrand.py /path/to/website --apply
The adjacent assets directory supplies temporary typography-only wordmarks.
"""
import argparse
import os
from pathlib import Path
import re
import shutil

OLD = re.compile(r'aagoi', re.I)
ASSETS = {
    'aagoi-logo-transparent.png': 'amanah-careers-logo-transparent.png',
    'aagoi-logo-white.png': 'amanah-careers-logo-white.png',
    'aagoi-logo.png': 'amanah-careers-logo.png',
}
# Preserve real external destinations (domains, mailboxes, form URLs) until confirmed.
DEST = re.compile(r'(?:https?://|mailto:|www\.)[^\s\"\'<>`]+|[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}|\b[a-zA-Z0-9.-]*aagoi\.in\b(?:/[^\s\"\'<>`]*)?', re.I)
TEXT = {'.tsx','.ts','.jsx','.js','.mjs','.cjs','.css','.scss','.html','.json','.md','.svg','.txt','.yaml','.yml','.xml'}
SKIP = {'.git','node_modules','dist','build','.vercel','.next','coverage','.cache'}
FIT = '''\n/* Amanah Careers: accommodate the longer name inside the existing visual hub. */
#difference .pillar-center > span {
  max-width: 88%;
  font-size: clamp(.78rem, 1.45vw, 1rem);
  line-height: 1.15;
  text-align: center;
  white-space: normal;
  overflow-wrap: normal;
}
'''

def replace_text(s):
    def plain(t):
        for old, new in ASSETS.items(): t = re.sub(re.escape(old), new, t, flags=re.I)
        t = re.sub(r'aagoi-website', 'amanah-careers-website', t, flags=re.I)
        t = re.sub(r'aagoiBlueGrad', 'amanahCareersBlueGrad', t, flags=re.I)
        # Title case for the public brand; preserve intentional all-uppercase display labels.
        return OLD.sub(lambda m: 'AMANAH CAREERS' if m[0].isupper() else 'Amanah Careers', t)
    # Replace only outside actual destinations. Asset paths are relative, so they remain editable.
    chunks=[]; pos=0
    for m in DEST.finditer(s):
        chunks.extend([plain(s[pos:m.start()]),m[0]])
        pos=m.end()
    chunks.append(plain(s[pos:])); return ''.join(chunks)

def update(s, path):
    if path.name == 'README.md':
        s=re.sub(r'^- \*\*Spelling Requirement:\*\*.*$', '- **Spelling Requirement:** Use `Amanah Careers` (two words, both initial letters uppercase).',s,flags=re.M)
        s=re.sub(r'^- \*\*Never write:\*\*.*\n', '', s,flags=re.M)
        s=s.replace('Original official logo asset (untouched source)', 'Temporary typographic brand asset')
    s=replace_text(s)
    s=s.replace("Amanah Careers's", "Amanah Careers’").replace('Amanah Careers&apos;s', 'Amanah Careers&apos;').replace('Amanah Careers’s', 'Amanah Careers’')
    if path.name == 'Approach.tsx':
        # Only applicable to older visual-hub variants. Preserve exact animation paths/timing.
        s=re.sub(r'(<text\b[^>]*className="service-svg-hub-brand"[^>]*)(>Amanah Careers</text>)',lambda m: m[1]+(' textLength="86" lengthAdjust="spacingAndGlyphs"' if 'textLength=' not in m[1] else '')+m[2],s)
    if path.as_posix() == 'src/index.css' and 'Amanah Careers: accommodate the longer name' not in s:
        s=s.rstrip()+'\n'+FIT
    return s

def main():
    ap=argparse.ArgumentParser();ap.add_argument('root',nargs='?',default='.');ap.add_argument('--apply',action='store_true');args=ap.parse_args()
    root=Path(args.root).resolve(); asset_root=Path(__file__).resolve().parent/'assets'
    if not (root/'src/components').is_dir() or not (root/'package.json').is_file(): ap.error('Choose the root of your React website repository.')
    for name in ASSETS.values():
        if not (asset_root/name).is_file(): ap.error('Missing wordmark file: '+name)
    changes=[]; renames=[]
    files=[]
    for directory, dirs, names in os.walk(root):
        dirs[:] = sorted(d for d in dirs if d not in SKIP and not (Path(directory)/d).is_symlink())
        files.extend(Path(directory)/name for name in sorted(names))
    for f in sorted(files):
        rel=f.relative_to(root)
        if any(part in SKIP for part in rel.parts) or not f.is_file() or f.is_symlink(): continue
        if f.name.lower() in ASSETS:
            dest=f.with_name(ASSETS[f.name.lower()]); renames.append((f,dest));continue
        if f.suffix.lower() not in TEXT: continue
        try: raw=f.read_bytes(); s=raw.decode('utf-8')
        except UnicodeDecodeError: continue
        revised=update(s,rel)
        if revised!=s: changes.append((f,revised.encode('utf-8')))
    # Ensure asset destinations referenced by HTML/components are installed, even if a previous partial rename removed the old files.
    installs={dest:asset_root/dest.name for _,dest in renames}
    for name in ASSETS.values():
        dest=root/'public'/name
        if not dest.exists(): installs[dest]=asset_root/name
    print('Applying' if args.apply else 'DRY RUN (no changes written)')
    for f,_ in changes: print('UPDATE',f.relative_to(root))
    for old,new in renames: print('RENAME / REPLACE',old.relative_to(root),'->',new.relative_to(root))
    for dest in installs:
        if dest.exists():
            # Do not overwrite a pre-existing official replacement logo.
            print('KEEP existing asset',dest.relative_to(root))
        else: print('INSTALL',dest.relative_to(root))
    if args.apply:
        for dest,src in installs.items():
            if not dest.exists(): dest.parent.mkdir(parents=True,exist_ok=True); shutil.copyfile(src,dest)
        for f,raw in changes: f.write_bytes(raw)
        for old,new in renames:
            if new.exists(): old.unlink()
    print(f'{len(changes)} text files, {len(renames)} old logo paths. External contact and form destinations preserved.')
    if not args.apply: print('Review the list and rerun with --apply to make changes.')

if __name__ == '__main__': main()
