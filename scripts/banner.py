"""Regenerate vector README cover designs from bundled brand geometry."""
from pathlib import Path
from html import escape
import json, re, sys

root=Path(__file__).resolve().parents[1]
meta=json.loads((root/'src/profile.json').read_text(encoding='utf-8'))
target=Path(sys.argv[1]) if len(sys.argv)>1 else root/'assets/readme'
target.mkdir(parents=True,exist_ok=True)
hero=(root/'src/page.html').read_text(encoding='utf-8')
art=re.search(r'<svg class="hero-art"[^>]+>(.*?)</svg>',hero,re.S).group(1)
mark=(root/'assets/mark.svg').read_text(encoding='utf-8').split('>',1)[1].split('</svg>')[0]
for variant in ('zh','en','social'):
    lang='en' if variant=='en' else 'zh'
    name,sub,kicker=(escape(s) for s in meta[lang])
    height=768 if variant=='social' else 528
    margin=(height-528)//2
    title_size=98 if lang=='zh' else 68
    paper=r'<pattern id="paper" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 4L4 0" stroke="#a3b9af" opacity=".11" stroke-width=".55"/></pattern>'
    data=f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1536 {height}" width="1536" height="{height}">
<title>{name} · {sub}</title>
<defs><linearGradient id="poster" x1="0%" y1="0%" x2="100%" y2="87%"><stop stop-color="#142832"/><stop offset=".5" stop-color="#152c37"/><stop offset="1" stop-color="#25464b"/></linearGradient>{paper}</defs>
<rect width="1536" height="{height}" rx="{0 if margin else 24}" fill="url(#poster)"/>
<rect x="23" y="23" width="1490" height="{height-46}" rx="10" fill="url(#paper)" stroke="#648382" stroke-width="1" stroke-opacity=".57"/>
<g transform="translate(0 {margin})">
 <g transform="translate(85 69) scale(1.03)">{mark}</g>
 <g font-family="Liberation Mono, Noto Sans CJK SC, monospace">
  <text x="174" y="108" fill="#dfc6a1" font-size="20" letter-spacing="4">{kicker}</text>
  <text x="88" y="453" fill="#afc5c1" font-size="18" letter-spacing="4.2">XIAOKANGXXS   /   LIGHT · VOICE · TIME</text>
 </g>
 <text x="83" y="286" fill="#fff4dd" font-family="Liberation Serif, Noto Serif CJK SC, serif" font-weight="700" font-size="{title_size}" letter-spacing="-1.8">{name}</text>
 <text x="88" y="359" fill="#e9bb85" font-family="Liberation Sans, Noto Sans CJK SC, sans-serif" font-size="31">{sub}</text>
 <path d="M89 405h230" stroke="#ad9070" stroke-opacity=".7" stroke-width="1.5"/>
 <g transform="translate(720 100) scale(1.25)" >{art}</g>
 <text x="1459" y="453" text-anchor="end" fill="#b6c9c2" font-family="Liberation Mono, monospace" font-size="18" letter-spacing="3">01–03 / 0.2</text>
</g>
</svg>'''
    (target/f'hero-{variant}.svg').write_text(data,encoding='utf-8')
