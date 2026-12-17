"""Offline check of source tree, built HTML, media and docs."""
import re
import struct
import sys
from urllib.parse import unquote, urlsplit

sys.dont_write_bytecode=True
from build import ROOT, page, read

required={
 'index.html','README.md','README.en.md','VERSION','LICENSE','NOTICE.md','CHANGELOG.md',
 'CONTRIBUTING.md','SECURITY.md','docs/NOTES.md','docs/ROADMAP.md','docs/STAR-HISTORY.md','assets/readme/star-history.png','tests/README.md','tests/model.test.cjs',
 'assets/mark.svg','assets/audio/README.md','assets/readme/hero-en.png',
 'assets/readme/hero-zh.png','assets/readme/hero-social.png','scripts/banner.py',
 'assets/readme/card-01.png','assets/readme/card-02.png','assets/readme/card-03.png',
}
audios={'hotel','hotel-answer','station','station-answer','repeat','could-you','say-that','again-please'}
required.update('assets/audio/'+a+'.mp3' for a in audios)
links=re.compile(r'''(?:\]\(|(?:src|href)=["'])([^\s"')]+)''')
markers=re.compile(r'\b(?:TODO|FIXME|TBD|PLACEHOLDER)\b|%%[a-z_]+%%|libfile_|sandbox:|file:///|/Users/|/workspace/|待补充|待确认',re.I)
network=re.compile(r'''\b(?:fetch|XMLHttpRequest|WebSocket|EventSource|sendBeacon|getUserMedia)\s*\(|(?:href|src)=(?:"|')(?:https?:)?//|@import\b''')
def anchor_ids(text):
    return {re.sub(r'[^\w -]','',x.lower()).replace(' ','-') for x in re.findall(r'^#{1,6} +(.+?)\s*$',text,re.M)}
def verify():
    for name in required:
        assert (ROOT/name).is_file(),f'Missing {name}'
    for p in ROOT.rglob('*'):
        name=p.relative_to(ROOT)
        if any(x in {'.git','__pycache__'} for x in name.parts):continue
        assert not p.is_symlink(),f'Unexpected symlink {name}'
        if not p.is_file():continue
        suffix=p.suffix
        if suffix in {'.html','.css','.js','.cjs','.md','.json','.svg','.yml','.yaml'}:
            data=p.read_text(encoding='utf-8')
            if str(name)!='src/page.html':assert not markers.search(data),f'Unresolved marker or private path: {name}'
            if suffix in {'.html','.css','.svg','.js'}:assert not network.search(data),f'Unexpected dependency: {name}'
            if suffix=='.md':
                for raw in links.findall(data):
                    u=urlsplit(raw)
                    if u.scheme:
                        assert u.scheme=='https' and u.netloc,f'Unexpected URL: {name}: {raw}'
                        continue
                    assert not u.netloc and not raw.startswith('/'),f'Unexpected local path: {name}: {raw}'
                    target=(p.parent/unquote(u.path)).resolve() if u.path else p
                    assert ROOT in target.parents and target.exists(),f'Invalid link: {name}: {raw}'
                    if u.fragment and target.suffix=='.md':
                        assert unquote(u.fragment) in anchor_ids(target.read_text(encoding='utf-8')),f'Unknown heading: {name}: {raw}'
        elif suffix=='.png':
            b=p.read_bytes()
            assert b.startswith(b'\x89PNG\r\n\x1a\n') and len(b)<2_000_000,f'Bad PNG: {name}'
            w,h=struct.unpack('>II',b[16:24])
            assert w>=900 and h>=(330 if p.name=='star-history.png' else 350),f'Unexpected image dimensions: {w} × {h}'
        elif suffix=='.mp3':
            b=p.read_bytes()
            assert p.stem in audios and 2000<len(b)<50_000,f'Unexpected audio track: {name}'
            assert b[:3]==b'ID3' or b[0]==255,f'Bad MP3: {name}'
        else:
            assert suffix=='.py' or p.name in {'.gitignore','VERSION','LICENSE'},f'Unexpected file {name}'
    html=read('index.html')
    assert html==page(),'index.html is stale; run scripts/build.py'
    assert html.count('data:audio/mpeg;base64,')==len(audios),'missing bundled audio'
    assert re.fullmatch(r'\d+\.\d+\.\d+',read('VERSION').strip()),'bad VERSION'
    print(f'Publication checks passed: {len(required)} required files, {len(audios)} bundled audio tracks, exact portable HTML rebuild.')
if __name__=='__main__':
    verify()
