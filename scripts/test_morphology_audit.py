#!/usr/bin/env python3
"""Check that the public provenance report agrees with the published morphology."""
import json
from collections import Counter
from review_vocabulary import ROOT, extract
html=(ROOT/'index.html').read_text()
inf=extract(html,'SVEKO_INFLECTIONS')
report=json.loads((ROOT/'vocab-morphology-editorial-audit.json').read_text())
entries=report['entries']
assert len(entries)==469==len({(r['level'],r['id']) for r in entries})
for r in entries:
    card=inf[r['level']][str(r['id'])]
    assert len(card['forms'])==4 and all(card['forms']), r
    assert card['source']==r['source'], r
    if r['source']=='saldo_full' and not r.get('saldo_related'):
        assert r['saldo']['matched_slots']==4 and r['saldo']['slots']==['match']*4,r
    if r['source']=='saldo_full_applicable' and not r.get('saldo_related'):
        assert r['saldo']['matched_slots']>0 and 'different_or_not_listed' not in r['saldo']['slots'],r
assert Counter(r['verification'] for r in entries)==report['summary']
for r in report['corrections']:
    assert inf[r['level']][str(r['id'])]['forms']==r['after'],r
folk={v['id']:v for v in extract(html,'FOLK_WORDS')}
for r in report.get('new_requests',[]):
    assert folk[r['id']]['sv']==r['lemma'] and len(folk[r['id']]['forms'])==4,r
print('OK: 469 morphology records, provenance, corrections and new request cards.')
