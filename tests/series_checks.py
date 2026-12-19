"""Run with python3 tests/series_checks.py after build_series.py."""
import json
from pathlib import Path
import sys

sys.dont_write_bytecode = True
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'scripts'))
from check import ROOT, verify_series
data=ROOT/'series/catalog.json'
lever=ROOT/'series/lever-arm.html'
def reject(path,change,label):
    original=path.read_bytes() if path.exists() else None
    try:
        path.write_text(change,encoding='utf8')
        try:
            verify_series()
        except AssertionError as err:
            assert label in str(err), (label,str(err))
        else:
            raise RuntimeError('Bad fixture was accepted: '+label)
    finally:
        if original is None:
            path.unlink()
        else:
            path.write_bytes(original)

def rendered():
    return lever.read_text(encoding='utf8')

verify_series()
rows=json.loads(data.read_text())
rows['cards'].append(rows['cards'][-1])
reject(data,json.dumps(rows),'Duplicate ID/path')
reject(ROOT/'series/orphan.html','<html></html>','Orphan or missing series HTML')
reject(lever,rendered().replace('href="'+next(c['next'] for c in rows['cards'] if c['id']=='lever-arm')+'"','href="bogus.html"'),'Unexpected card navigation')
reject(lever,rendered().replace('</main>','<img src="https://openstax.org/books/university-physics-volume-1/pages/10-6-torque"></main>'),'Unexpected automatic resource')
reject(lever,rendered().replace('</script></body>', "fetch('https://example.org')</script></body>"),'Unexpected network code')
verify_series()
print('Negative fixtures rejected; working expanded index accepted.')
