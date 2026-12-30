#!/usr/bin/env python3
"""Build a public index of public vocabulary only; never export Supabase user data."""
import json, re, hashlib, unicodedata, pathlib, sys
from collections import defaultdict
ROOT=pathlib.Path(__file__).resolve().parents[1]
def norm(s): return unicodedata.normalize("NFC",s).strip().lower()
def extract(text,name):
    return json.loads(re.search(r"\b"+name+r"\s*=\s*(.*?);\n",text,re.S).group(1))
def main():
    html=(ROOT/"index.html").read_text()
    a2=(ROOT/"a2.js").read_text()
    b1=(ROOT/"b1.js").read_text()
    pos=extract(html,"A1_KELLY_POS")
    inf=extract(html,"SVEKO_INFLECTIONS")
    editorial=json.loads((ROOT/"vocabulary-editorial.json").read_text())
    banks={"A1":extract(html,"WORDS_A1"),"A2":extract(a2,"SVEKO_A2_WORDS"),"B1":extract(b1,"SVEKO_B1_WORDS"),"Folk":extract(html,"FOLK_WORDS"),"SFI":extract(html,"SFI_WORDS")}
    terms=defaultdict(set); pending=[]; totals={}; ids={}; duplicates=[]
    for level,bank in banks.items():
        seen=set(); typed=set(); expected=complete=0
        for w in bank:
            i=w["id"]; assert i not in seen,(level,i);seen.add(i)
            p=pos.get(str(i),"") if level=="A1" else w.get("pos","")
            lemma=norm(w["sv"]); key=(lemma,p)
            if key in typed and not w.get("duplicateOf"): duplicates.append([level,i,w["sv"],p])
            typed.add(key)
            data=inf.get(level,{}).get(str(i),{})
            if level=="Folk" and w.get("kelly"):
                ref=w["kelly"];data=inf.get(ref["level"],{}).get(str(ref["id"]),{})
            forms=w.get("forms") or data.get("forms") or []
            if not isinstance(forms,list): raise ValueError(f"Forms {level} {i}")
            if p.startswith("noun") or p=="adjective":
                expected+=1
                if len(forms)==4 and all(forms) and not (level=="B1" and w.get("morphologyPartial")): complete+=1
                else: pending.append({"level":level,"id":i,"lemma":w["sv"],"pos":p,"dictionary":"https://svenska.se/","source_status":"pending"})
            if w.get("duplicateOf"): continue
            ids[(level,i)] = (lemma,p,forms)
            for form in [w["sv"], *forms, *(f for v in data.get("variants",[]) for f in v["forms"]), *w.get("verbForms",[]), *w.get("aliases",[])]:
                term=norm(re.sub(r"^(en|ett)\s+","",form,flags=re.I))
                if term and term not in ("—","-"): terms[term].add(f"{level}:{i}:{w['sv']}")
        totals[level]={"entries":len(bank),"expected":expected,"complete":complete,"pending":expected-complete}
    assert [w["id"] for w in banks["A1"]]==list(range(1,1405))
    assert [w["kellyId"] for w in banks["A2"]]==list(range(1405,2809))
    assert [w["kellyId"] for w in banks["B1"]]==list(range(2809,4213))
    assert [w["id"] for w in banks["B1"]]==list(range(1,1405))
    approvals={}
    for request,row in editorial.items():
        target=norm(row["target"])
        matches=[(lv,i) for (lv,i),(lemma,p,forms) in ids.items() if lemma==target]
        if not matches: raise ValueError(f"Missing approved target {target}")
        if row["status"]=="incorporated":
            # Never close automatically if a requested inflection has no corresponding card,
            # except explicitly reviewed expression aliases.
            if norm(request) not in terms and norm(request)!="huller": raise ValueError(f"Missing request form {request}")
            if not any((not ids[k][1].startswith("noun") and ids[k][1]!="adjective") or len(ids[k][2])==4 for k in matches):
                raise ValueError(f"Missing morphology {request}")
        approvals[norm(request)]={**row,"target":row["target"]}
    catalog={"schema":1,"revision":hashlib.sha256((html+a2+b1+json.dumps(editorial,sort_keys=True)).encode()).hexdigest(),"terms":{k:sorted(v) for k,v in sorted(terms.items())},"editorial":approvals,"morphology":totals}
    (ROOT/"vocab-review-catalog.json").write_text(json.dumps(catalog,ensure_ascii=False,separators=(",",":"))+"\n")
    (ROOT/"vocab-morphology-pending.json").write_text(json.dumps({"totals":totals,"pending":pending,"duplicate_candidates":duplicates},ensure_ascii=False,indent=2)+"\n")
    print(json.dumps(totals,ensure_ascii=False))
if __name__=="__main__":main()
