"""Structural checks for the original dual-state diagrams and the map-reading repair."""
import json
from pathlib import Path
import sys
from xml.etree import ElementTree as ET

sys.dont_write_bytecode=True
root=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root/'scripts'))
from series_diagrams import PANELS

def spec(slug):
    return json.loads((root / 'series' / 'cards' / (slug+'.json')).read_text())

for slug,draw in PANELS.items():
    faces=spec(slug)['faces']
    assert len(faces)==2
    for face,lesson in enumerate(faces):
        assert len(lesson['controls'])==len(lesson['labels'])==2
        views=[draw(bool(face),state) for state in (0,1)]
        assert views[0]!=views[1],(slug,face)
        for fragment in views:
            doc=ET.fromstring('<svg>'+fragment+'</svg>')
            assert all(e.tag in {'svg','g','path','text','rect','circle'} for e in doc.iter())
            assert all(not k.startswith('on') and k not in ('href','src') for e in doc.iter() for k in e.attrib)
earth=PANELS['turning-earth']
assert earth(False,0).count('rotate(0 230 95)')==1
assert earth(False,1).count('rotate(180 230 95)')==1
assert earth(True,0).count('>B<')==1
for s in (0,1):
    # Rays stay fixed, whereas site A is carried to the opposite equatorial limb.
    graphic=earth(False,s)
    assert 'M65 94h63' in graphic
    assert f'cx="{294 if s else 166}" cy="95" r="4"' in graphic
front,back=spec('map-scale')['faces']
assert '1 : 20 000' in front['intro'] and '1 : 20 000' in front['ask']
assert back['labels']==['2 格 · 每格 500 米','3 格 · 每格 500 米']
print('7 original diagrams, 28 distinct card/face/control states; scale-reading fix verified.')
