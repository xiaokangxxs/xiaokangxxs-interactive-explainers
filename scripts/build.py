"""Build one portable HTML file. Python 3.8+ and its standard library only."""
import base64, html, json
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
def read(name):
    return (ROOT / name).read_text(encoding='utf-8')
def page():
    p = json.loads(read('src/profile.json'))
    mark = read('assets/mark.svg')
    tracks = {}
    for path in sorted((ROOT / 'assets/audio').glob('*.mp3')):
        tracks[path.stem] = 'data:audio/mpeg;base64,' + base64.b64encode(path.read_bytes()).decode()
    js = 'const TRACKS=' + json.dumps(tracks, separators=(',',':')) + ';\n'
    js += '\n'.join(read('src/' + file) for file in ['model.js','viewer.js','cards.js','boot.js'])
    css = read('src/style.css')
    if '</script' in js.lower() or '</style' in css.lower():
        raise ValueError('Unexpected closing tag')
    fields = {x:html.escape(p[x]) for x in ('name','edition','intro')}
    fields.update(mark=mark, icon=base64.b64encode(mark.encode()).decode(), css=css, js=js, version=read('VERSION').strip())
    result = read('src/page.html')
    for k,v in fields.items():
        flag = '%%'+k+'%%'
        if flag not in result: raise ValueError('Unused field: '+flag)
        result = result.replace(flag,v)
    return result
if __name__ == '__main__':
    blob = page().encode('utf-8')
    (ROOT / 'index.html').write_bytes(blob)
    print(f'Built index.html ({len(blob):,} bytes)')
