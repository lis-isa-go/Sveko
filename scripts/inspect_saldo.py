#!/usr/bin/env python3
"""Extract relevant SALDO paradigms locally; no network or private user data. Usage: python scripts/inspect_saldo.py /path/saldom.xml /tmp/saldo-extract.json"""
import json,re,xml.etree.ElementTree as ET,collections,sys
from pathlib import Path
root=Path(__file__).resolve().parents[1]
a=json.loads((root/'vocab-morphology-editorial-audit.json').read_text())['entries']
def lemma(x):
 return re.sub(r' \(.*?\)$','',x['lemma']).lower()
targets=set(lemma(x) for x in a)
# Form-first lookup for headwords which are inflected or abbreviations; include explicit canonical forms only.
targets.update(['gammal','många','mången','mycken','fram','främst','växa','planera','parti','anställa','vd','egen','herre','stycke','klocka','israel','skull','mitt','data','lösenord','möbelaffär','affär'])
results=collections.defaultdict(list)
def feats(e):return {f.attrib['att']:f.attrib['val'] for f in e.findall('feat')}
count=0
for event,e in ET.iterparse(sys.argv[1],events=('end',)):
 if e.tag!='LexicalEntry':continue
 count+=1
 fr=e.find('Lemma/FormRepresentation')
 if fr is not None:
  f=feats(fr);w=f.get('writtenForm','').lower()
  if w in targets and f.get('partOfSpeech') in ('nn','av','pm','pn','rg','ro','ab','vb'):
   forms=collections.defaultdict(set)
   for wf in e.findall('WordForm'):
    q=feats(wf);msd=q.get('msd','');v=q.get('writtenForm','')
    if 'nom' in msd or msd=='invar':forms[msd].add(v)
   results[w].append({'lemgram':f.get('lemgram'),'pos':f.get('partOfSpeech'),'gender':f.get('inherent'),'paradigm':f.get('paradigm'),'forms':{k:sorted(v) for k,v in forms.items()}})
 e.clear()
json.dump(results,open(sys.argv[2],'w'),ensure_ascii=False,indent=2)
print('entries',count,'targets',len(targets),'matched lemmas',len(results))
