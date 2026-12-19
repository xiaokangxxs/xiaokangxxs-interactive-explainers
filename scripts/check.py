"""Offline check of source tree, built HTML, media and docs."""
import re
import struct
import sys
from html.parser import HTMLParser
from urllib.parse import unquote, urlsplit

sys.dont_write_bytecode=True
from build import ROOT, page, read
import build_series
from collections import Counter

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
    cards=build_series.catalog()
    names=[c['path'] for c in cards]
    ids=[c['id'] for c in cards]
    assert len(set(ids))==len(ids) and len(set(names))==len(names), 'Duplicate ID/path'
    assert set(c['series'] for c in cards)==set(build_series.GROUPS), 'Invalid series'
    assert not any(n>100 for n in Counter(c['series'] for c in cards).values()), 'Series limit exceeded'
    assert all(re.fullmatch(r'[a-z0-9]+(?:-[a-z0-9]+)*',c['id']) and c['path']==c['id']+'.html' for c in cards), 'Invalid slug'
    disk={p.name for p in (ROOT/'series').rglob('*.html')}
    assert disk==set(names)|{'index.html'},'Orphan or missing series HTML'
    specs={p.stem for p in (ROOT/'series/cards').glob('*.json')}
    assert specs=={c['id'] for c in cards if not c.get('legacy')}, 'Orphan or missing lesson spec'
    routes=build_series.expected_next(cards)
    for card in cards:
        assert all(card.get(k) for k in ('goal','mechanic','title')), 'Missing editorial metadata'
        assert card['next'] in names and card['next']!=card['path'],'Bad next path'
        assert all(urlsplit(url).scheme=='https' and urlsplit(url).netloc for _,url in card['sources']), 'Invalid learning source'
        if not card.get('legacy'):
            assert card['next']==routes[card['id']], 'Invalid same-series route'
            import base64,json
            faces=json.loads(read('series/cards/'+card['id']+'.json'))['faces']
            assert len(faces)==2 and faces[0]['ask']!=faces[1]['ask'],'Missing transfer'
            for face in faces:
                assert 0<=face['answer']<len(face['options']) and len(face['controls'])>=2
                if card['series']=='英语口语学习':
                    mp3=base64.b64decode(face['audio'],validate=True)
                    assert face['spoken'] and 3000<len(mp3)<40000 and (mp3[:3]==b'ID3' or mp3[0]==255)
    for name,card in [('index.html',None),*((c['path'],c) for c in cards)]:
        p=ROOT/'series'/name
        data=p.read_text(encoding='utf8')
        parser=SeriesLinks()
        parser.feed(data)
        assert not parser.resources, f'Unexpected automatic resource: {name}: {parser.resources}'
        assert not re.search(r"""url\(\s*["']?(?:https?:)?//|@import\b|\bsrcset\s*=|<meta[^>]+refresh""", data, re.I), f'Unexpected dependency: {name}'
        assert "default-src 'none';" in data and "base-uri 'none';" in data, f'Missing offline policy: {name}'
        expected=set(names)|{'../index.html','#g1','#g2','#g3'} if card is None else {'index.html',card['next']}
        actual=[h for h in parser.links if not (urlsplit(h).scheme or urlsplit(h).netloc)]
        assert len(actual)==len(expected) and set(actual)==expected, f'Unexpected card navigation: {name}: {actual}'
        declared={url for _,url in card['sources']} if card else set()
        assert {h for h in parser.links if h not in actual}==declared,f'Unexpected source anchor: {name}'
        # The allowlist is applied only to actual manual anchor attributes; network use in JS/CSS still fails.
        scanned=re.sub(r'(<a\b[^>]*?\bhref=)(["\'])([^"\']+)\2',lambda m:m[1]+m[2]+'#source'+m[2] if m[3] in declared else m[0],data,flags=re.I)
        assert not network.search(scanned), f'Unexpected network code: {name}'
        if not card or not card.get('legacy'):
            result=build_series.shelf(cards) if card is None else build_series.page(card)
            assert data==result, f'Stale series build: {name}'
    print('Cards verified:', dict(Counter(c['series'] for c in cards)))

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
            if suffix in {'.html','.css','.svg','.js'} and not (name.parts[0]=='series' and suffix=='.html'):
                assert not network.search(data),f'Unexpected dependency: {name}'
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
            assert suffix=='.py' or str(name) in {'scripts/series-shell.txt','scripts/series-motion.txt'} or p.name in {'.gitignore','VERSION','LICENSE'},f'Unexpected file {name}'
    verify_series()
    html=read('index.html')
    assert html==page(),'index.html is stale; run scripts/build.py'
    assert html.count('data:audio/mpeg;base64,')==len(audios),'missing bundled audio'
    assert re.fullmatch(r'\d+\.\d+\.\d+',read('VERSION').strip()),'bad VERSION'
    print(f'Publication checks passed: {len(required)} required files, {len(audios)} bundled audio tracks, exact portable HTML rebuild.')
if __name__=='__main__':
    verify()
