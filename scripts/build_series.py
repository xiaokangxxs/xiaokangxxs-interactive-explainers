"""Build offline card HTML and the series shelf. Python standard library only."""
import html
import json
from pathlib import Path
from urllib.parse import urlsplit
from series_diagrams import PANELS

ROOT = Path(__file__).resolve().parents[1]
GROUPS = ('学生教材', '英语口语学习', '滑雪教程')
def esc(s):
    return html.escape(str(s), quote=True)
def get(name):
    return (ROOT/name).read_text(encoding='utf8')
def catalog():
    payload=json.loads(get('series/catalog.json'))
    assert payload['version']==1
    return payload['cards']
def expected_next(rows):
    result={}
    for group in GROUPS:
        new=[row for row in rows if row['series']==group and not row.get('legacy')]
        legacy=next(row for row in rows if row['series']==group and row.get('legacy'))
        for i,row in enumerate(new):
            result[row['id']]=new[(i+1)%len(new)]['path'] if len(new)>1 else legacy['path']
    return result
def shelf(rows):
    groups=[]
    for i,group in enumerate(GROUPS,1):
        items=[c for c in rows if c['series']==group]
        links=''.join(f'<a href="{esc(c["path"])}"><b>{esc(c["title"])}</b><span>{esc(c["mechanic"])}</span><i aria-hidden="true">↗</i></a>' for c in items)
        groups.append(f'<section aria-labelledby="g{i}"><h2 id="g{i}"><small>0{i}</small>{group}<sup>{len(items):02}</sup></h2><nav aria-label="{group}">{links}</nav></section>')
    return '''<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src 'self'; base-uri 'none'; form-action 'none'"><title>小康看懂卡 · 立体卡架</title><style>
:root{color-scheme:light}*{box-sizing:border-box}body{max-width:1140px;margin:auto;padding:24px clamp(14px,4vw,44px);font:16px/1.55 system-ui,"Noto Sans CJK SC",sans-serif;color:#183c33;background:#f2f3e9}header{display:flex;justify-content:space-between;border-bottom:1px solid #9fb1a1;padding-bottom:10px;font-weight:750}h1{font:700 clamp(2rem,7vw,4.4rem)/1.12 Georgia,"Noto Serif CJK SC",serif;margin:22px 0 4px}p{color:#416056;margin:0 0 22px}.jumps{display:flex;gap:10px;flex-wrap:wrap;margin:0 0 18px}.jumps a{color:#245a49;padding:4px 8px;background:#fffdf5;border-radius:5px}.shelf{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}section{border-top:4px solid #4a7964;padding:0 0 11px}section:nth-child(2){border-color:#95623f}section:nth-child(3){border-color:#3d7884}h2{display:flex;align-items:center;gap:9px;font-size:1.12rem;margin:12px 0}small{color:#496c5c}sup{font:700 .72rem/1 system-ui;margin-left:auto}nav{display:grid;gap:8px}nav a{display:grid;gap:1px;position:relative;background:#fffdf5;border:1px solid #cad7c9;border-radius:11px;padding:11px 32px 11px 13px;text-decoration:none;color:#1e4a3d;min-height:68px}nav a span{font-size:.83rem;color:#476558}i{font-style:normal;position:absolute;right:12px;top:13px}nav a:hover{background:#e3ebdf}a:focus-visible{outline:3px solid #954825;outline-offset:2px}footer{border-top:1px solid #9fb1a1;margin-top:14px;padding:12px 0}footer a{color:#245747}@media(max-width:720px){.shelf{grid-template-columns:1fr;gap:10px}}
</style><body><header><span>小康看懂卡</span><small>立体卡架 · {total} 张</small></header><h1>抽一张，动手试试。</h1><p>先动手，再看答案。翻到背面，把刚才的方法用在另一个情境。</p><div class="jumps" role="navigation" aria-label="跳到系列"><a href="#g1">学生教材</a><a href="#g2">英语口语</a><a href="#g3">滑雪教程</a></div><main class="shelf">{groups}</main><footer><a href="../index.html">回看原版观察手记 →</a></footer></body></html>
'''.replace('{total}',str(len(rows))).replace('{groups}',''.join(groups))
def page(row):
    spec=json.loads(get('series/cards/'+row['id']+'.json'))
    diagram=PANELS.get(row['id'])
    if diagram:
        for i,face in enumerate(spec['faces']):
            face['panels']=[diagram(bool(i),j) for j in range(len(face['controls']))]
    source=' · '.join(f'<a href="{esc(url)}" target="_blank" rel="noopener noreferrer">{esc(label)}</a>' for label,url in row['sources'])
    replacements={'title':esc(row['title']),'code':esc(row['id']),'series':esc(row['series']),'next':esc(row['next']),
      'sources':source,'json':json.dumps(spec,ensure_ascii=False).replace('<','\\u003c'),'js':get('scripts/series-motion.txt')}
    result=get('scripts/series-shell.txt')
    import re
    return re.sub(r'%%([a-z]+)%%',lambda m:replacements[m[1]],result)
def write():
    rows=catalog()
    (ROOT/'series/index.html').write_text(shelf(rows),encoding='utf8')
    for row in rows:
        if not row.get('legacy'):
            (ROOT/'series'/row['path']).write_text(page(row),encoding='utf8')
if __name__=='__main__':
    write()
