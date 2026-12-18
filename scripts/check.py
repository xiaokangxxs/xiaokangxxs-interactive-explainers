"""Offline check of source tree, built HTML, media and docs."""
import re
import struct
import sys
from html.parser import HTMLParser
from urllib.parse import unquote, urlsplit

sys.dont_write_bytecode=True
from build import ROOT, page, read

required={
 'series/index.html','series/contours.html','series/room-number.html','series/ski-stop.html','series/preview.jpg','series/README.md',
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
MANUAL_SOURCES = {
    'https://www.usgs.gov/ngp-standards-and-specifications/us-topo-map-symbol-guide',
    'https://assets.fis-ski.com/f/252177/49280306c8/fis-code-of-conduct-for-skiers-and-snowboarders-en.pdf',
    'https://www.nsaa.org/nsaa/safety/',
}
SERIES = ('contours.html','room-number.html','ski-stop.html')

class SeriesLinks(HTMLParser):
    def __init__(self):
        super().__init__()
        self.resources = []
        self.links = []
    def handle_starttag(self, tag, attrs):
        for k, v in attrs:
            if k in ('href', 'src', 'srcset', 'poster', 'data', 'action', 'formaction') and v:
                if tag == 'a' and k == 'href':
                    self.links.append(v)
                else:
                    self.resources.append(v)

def verify_series():
    for i, name in enumerate(('index.html', *SERIES)):
        p = ROOT / 'series' / name
        data = p.read_text(encoding='utf-8')
        parser = SeriesLinks()
        parser.feed(data)
        assert all(not urlsplit(src).netloc and not urlsplit(src).scheme for src in parser.resources)
        assert set(parser.resources) == ({'preview.jpg'} if i == 0 else set())
        for href in parser.links:
            u = urlsplit(href)
            if u.scheme or u.netloc:
                assert href in MANUAL_SOURCES, f'Unexpected source link: {name}: {href}'
                continue
            target = (p.parent / unquote(u.path)).resolve() if u.path else p
            assert ROOT in target.parents and target.is_file(), f'Broken card link: {name}: {href}'
        local = {h for h in parser.links if not urlsplit(h).scheme}
        expected = set(SERIES) | {'../index.html'} if i == 0 else {'index.html', SERIES[i % len(SERIES)]}
        assert local == expected, f'Unexpected card navigation: {name}: {local}'
        assert not re.search(r'''url\(\s*["']?(?:https?:)?//''',data,re.I)
        assert "default-src 'none';" in data, f'Missing offline policy: {name}'
    print('Three-series checks passed: local resources and navigation, explicit source links only.')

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
            if suffix in {'.html','.css','.svg','.js'}:
                scanned = data
                if name.parts[0]=='series' and suffix=='.html':
                    for url in MANUAL_SOURCES:
                        scanned = scanned.replace('href="'+url+'"','href="#manual-source"')
                assert not network.search(scanned),f'Unexpected dependency: {name}'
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
        elif str(name)=='series/preview.jpg':
            b=p.read_bytes()
            assert b.startswith(b'\xff\xd8\xff') and b.endswith(b'\xff\xd9') and len(b)<700_000,f'Bad preview: {name}'
        elif suffix=='.mp3':
            b=p.read_bytes()
            assert p.stem in audios and 2000<len(b)<50_000,f'Unexpected audio track: {name}'
            assert b[:3]==b'ID3' or b[0]==255,f'Bad MP3: {name}'
        else:
            assert suffix=='.py' or p.name in {'.gitignore','VERSION','LICENSE'},f'Unexpected file {name}'
    verify_series()
    html=read('index.html')
    assert html==page(),'index.html is stale; run scripts/build.py'
    assert html.count('data:audio/mpeg;base64,')==len(audios),'missing bundled audio'
    assert re.fullmatch(r'\d+\.\d+\.\d+',read('VERSION').strip()),'bad VERSION'
    print(f'Publication checks passed: {len(required)} required files, {len(audios)} bundled audio tracks, exact portable HTML rebuild.')
if __name__=='__main__':
    verify()
