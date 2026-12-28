#!/usr/bin/env python3
"""Compare public vocabulary against the open UniMorph Swedish morphology data.
No user requests or personal context are transmitted; no data is auto-promoted.
Derived report: CC BY-SA 3.0, UniMorph / English Wiktionary contributors.
"""
import pathlib,json,urllib.request,hashlib,unicodedata
ROOT=pathlib.Path(__file__).resolve().parents[1]
URL="https://raw.githubusercontent.com/unimorph/swe/master/swe"
def norm(s):return unicodedata.normalize("NFC",s).strip().lower()
def main():
    pending=json.loads((ROOT/"vocab-morphology-pending.json").read_text())["pending"]
    editorial=json.loads((ROOT/"vocabulary-editorial.json").read_text())
    targets={norm(x["lemma"]) for x in pending}|{norm(x["target"]) for x in editorial.values()}
    sfi=ROOT/"vocab-sfi-editorial-audit.json"
    if sfi.exists():
        targets|={norm(x["lemma"]) for x in json.loads(sfi.read_text())["entries"] if x["source"] in ("editorial_unverified","saldo_partial","saldo_lemma","unimorph_full")}
    report={"source":URL,"attribution":"UniMorph / English Wiktionary contributors","license":"CC BY-SA 3.0","license_url":"https://creativecommons.org/licenses/by-sa/3.0/","status":"not_checked","targets":len(targets)}
    try:
        with urllib.request.urlopen(URL,timeout=45) as r:
            raw=r.read(15_000_001)
        if len(raw)>15_000_000:raise ValueError("unexpected dataset size")
        rows={}
        tags={"N;NOM;SG;INDF","N;NOM;SG;DEF","N;NOM;PL;INDF","N;NOM;PL;DEF","ADJ;POS;MASC+FEM;SG;INDF","ADJ;POS;NEUT;SG;INDF","ADJ;POS;PL;INDF","ADJ;POS;PL;DEF","V;NFIN;ACT","V;IMP;ACT","V;IND;SG;ACT;PRS","V;IND;SG;ACT;PST","V;V.CVB;ACT"}
        valid=0
        for line in raw.decode("utf-8").splitlines():
            parts=line.split("\t")
            if len(parts)!=3:continue
            lemma,form,tag=parts; valid+=1
            if norm(lemma) in targets and tag in tags:rows.setdefault(norm(lemma),{}).setdefault(tag,set()).add(form)
        if valid<10000:raise ValueError("unexpected dataset format")
        report.update(status="compared_not_editorially_verified",dataset_sha256=hashlib.sha256(raw).hexdigest(),matched=len(rows),candidates={k:{tag:sorted(v) for tag,v in sorted(slots.items())} for k,slots in sorted(rows.items())},not_found=sorted(targets-set(rows)))
    except Exception as e:
        report.update(status="source_unavailable",error=type(e).__name__)
    (ROOT/"vocab-open-source-candidates.json").write_text(json.dumps(report,ensure_ascii=False,indent=2)+"\n")
    print(report["status"],report.get("matched",0),"of",len(targets))
if __name__=="__main__":main()

