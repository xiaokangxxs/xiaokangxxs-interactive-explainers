"""Generate vector cover variants. PNG conversion is optional for contributors."""
from pathlib import Path
from html import escape
import json
import sys

root=Path(__file__).resolve().parents[1]
p=json.loads((root/'src/profile.json').read_text(encoding='utf-8'))
dest=Path(sys.argv[1] if len(sys.argv)>1 else root/'assets/readme')
dest.mkdir(parents=True,exist_ok=True)
mark=(root/'assets/mark.svg').read_text(encoding='utf-8').split('>',1)[1].split('</svg>')[0]
for variant in ('zh','en','social'):
    language='en' if variant=='en' else 'zh'
    name,sub,kicker=(escape(x) for x in p[language])
    height=768 if variant=='social' else 528
    margin=120 if height==768 else 0
    title_size=107 if language=='zh' else 78
    grid=''.join(f'<path d="M{x} 57v166"/>' for x in range(48,373,18))+''.join(f'<path d="M48 {y}h324"/>' for y in range(56,222,18))
    waves=''.join(f'<path d="M749 600 Q{940+i*19} {538-i*34} 1592 {520-i*28}" opacity="{0.08+i*.021}"/>' for i in range(15))
    data=f'''<svg xmlns="http://www.w3.org/2000/svg" width="1536" height="{height}" viewBox="0 0 1536 {height}">
  <title>{name}</title>
  <defs>
    <linearGradient id="bg" x2="1" y2=".82"><stop stop-color="#fcfdff"/><stop offset=".5" stop-color="#edf4ff"/><stop offset="1" stop-color="#c2dcff"/></linearGradient>
    <linearGradient id="paper" x2=".8" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#eaf3ff"/></linearGradient>
    <linearGradient id="blue" x2=".4" y2="1"><stop stop-color="#4382ff"/><stop offset="1" stop-color="#0b3cc9"/></linearGradient>
    <linearGradient id="smear" x2="0" y2="1"><stop stop-color="#235aff" stop-opacity=".27"/><stop offset="1" stop-color="#235aff" stop-opacity=".025"/></linearGradient>
    <filter id="lift" x="-40%" y="-40%" width="180%" height="190%"><feGaussianBlur stdDeviation="25"/></filter>
  </defs>
  <rect width="1536" height="{height}" rx="{0 if margin else 30}" fill="url(#bg)"/>
  <g transform="translate(0 {margin})">
    <g fill="none" stroke="white" stroke-width="2">{waves}</g>
    <g transform="translate(89 76) scale(1.26)">{mark}</g>
    <g font-family="Liberation Sans, Noto Sans CJK SC, sans-serif" fill="#163565">
      <text x="185" y="121" font-size="23" font-weight="bold" letter-spacing="3.5">{kicker}</text>
      <text x="83" y="284" font-size="{title_size}" font-weight="bold" letter-spacing="-2" fill="#112748">{name}</text>
      <text x="91" y="365" font-size="36" fill="#425981">{sub}</text>
      <text x="93" y="455" font-size="25" letter-spacing="3.1" fill="#4b6691">XIAOKANGXXS   /   VOL. 01</text>
    </g>
    <g transform="translate(940 75)">
      <rect x="-4" y="81" width="440" height="344" rx="45" fill="#194584" opacity=".25" filter="url(#lift)"/>
      <rect x="0" y="15" width="418" height="356" rx="39" fill="url(#blue)" stroke="#184ce1" stroke-width="2" transform="rotate(-13 209 196)"/>
      <rect x="27" y="12" width="418" height="359" rx="39" fill="#93c7ff" stroke="#d9f2ff" stroke-width="2" transform="rotate(-2 233 189)"/>
      <g transform="translate(56 -3) rotate(7 209 180)">
        <rect y="7" width="418" height="359" rx="38" fill="#769acb" opacity=".46"/>
        <rect width="418" height="359" rx="38" fill="url(#paper)" stroke="white" stroke-width="4"/>
        <g fill="none" stroke="#dce7f7" stroke-width="1.5">{grid}</g>
        <path d="M48 216C132 216 150 202 214 143S301 56 372 56V223H48Z" fill="url(#smear)"/>
        <path d="M48 216C132 216 150 202 214 143S301 56 372 56" fill="none" stroke="#154cea" stroke-width="12" stroke-linecap="round"/>
        <path d="M214 155V288" stroke="#154cea" stroke-dasharray="6 7" stroke-width="3"/>
        <circle cx="214" cy="143" r="21" fill="#a0ffdc" stroke="#154cea" stroke-width="8"/>
        <path d="M48 288H372" stroke="#c9d9f2" stroke-width="10" stroke-linecap="round"/><path d="M48 288H214" stroke="#154cea" stroke-width="10" stroke-linecap="round"/>
        <circle cx="214" cy="288" r="20" fill="white" stroke="#154cea" stroke-width="5"/>
        <path d="M47 321H371" fill="none" stroke="#8eabc9" stroke-width="4" stroke-dasharray="1.6 5"/>
      </g>
    </g>
  </g>
</svg>'''
    (dest/f'hero-{variant}.svg').write_text(data,encoding='utf-8')
