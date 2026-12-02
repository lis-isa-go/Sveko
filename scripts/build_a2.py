#!/usr/bin/env python3
"""Genera A2 (1.404 entradas) a partir de Swedish Kelly-list CC BY 4.0.
Las glosas son borradores automáticos a revisar antes de uso formal.
Modelo de traducción: Nextcloud-AI/opus-mt-sv-es (Apache 2.0).
"""
import csv
import io
import json
import re
import urllib.request
from pathlib import Path

KELLY_SOURCE="https://raw.githubusercontent.com/codesue/kelly/main/sv.csv"
MODEL="Nextcloud-AI/opus-mt-sv-es"
TARGET=Path("a2.js")

def main():
    import torch
    from transformers import pipeline
    torch.set_num_threads(2)
    print("Cargando la lista Kelly A2...", flush=True)
    req=urllib.request.Request(KELLY_SOURCE,headers={"User-Agent":"SvekoStudio-Generator/1.0"})
    with urllib.request.urlopen(req,timeout=60) as f:
        csv_text=f.read().decode("utf-8-sig")
    source=list(csv.DictReader(io.StringIO(csv_text)))
    rows=[r for r in source if r["CEFR Level"].strip()=="A2"]
    assert len(rows)==1404, f"Se esperaban 1404 A2, obtenidos {len(rows)}"
    assert [int(r["ID"]) for r in rows]==list(range(1405,2809)), "Ids Kelly no consecutivos"
    words=[re.sub(r"\\s*\\([^)]*\\)","",r["Lemma"]).strip() for r in rows]
    print(f"Traduciendo {len(words)} palabras sueco → español con {MODEL}", flush=True)
    translator=pipeline("translation",model=MODEL,tokenizer=MODEL,device=-1)
    results=[]
    for start in range(0,len(words),32):
        chunk=words[start:start+32]
        translated=translator(chunk,batch_size=16,max_length=46,num_beams=3)
        results.extend([result["translation_text"].strip() for result in translated])
        if start%160==0:print(f"Traducidas {min(start+32,len(words))}/{len(words)}",flush=True)
    assert len(results)==1404,"Traducciones incompletas"
    # Revisiones humanas de las primeras acepciones y vocablos de especial ambigüedad.
    reviewed={
        "normal":"normal","rikta":"dirigir; orientar","kurs":"curso","påstående":"afirmación; aseveración",
        "märklig":"extraño/a; curioso/a","öst":"este (punto cardinal)","affär":"tienda; negocio",
        "tidigt":"temprano","upplevelse":"experiencia; vivencia","riktning":"dirección",
        "vetenskap":"ciencia","avsnitt":"sección; episodio","handel":"comercio",
        "sträckning":"trazado; extensión","locka":"atraer; tentar","redovisa":"presentar; rendir cuentas",
        "uttalande":"declaración","respektive":"respectivamente","para":"emparejar",
        "störa":"molestar; interrumpir","ihåg":"en la memoria (komma ihåg = recordar)",
        "någonstans (vardagl. nånstans)":"en algún lugar","respekt":"respeto",
        "rapportera":"informar; notificar","knappt":"apenas; escasamente",
        "direkt":"directo/a; inmediatamente","enkelt":"sencillamente","omständighet":"circunstancia",
        "hänsyn":"consideración; respeto","ikväll (el. i kväll)":"esta noche",
        "begära":"exigir; solicitar","rubrik":"título; encabezado",
        "producera":"producir","utsträckning":"extensión; medida","anonym":"anónimo/a",
        "begå":"cometer","bar":"desnudo/a; descubierto/a",
        "institution":"institución","förstöra":"destruir; estropear",
        "boll":"pelota","grunda":"fundar; basar","förbi":"más allá de; por delante de",
        "luft":"aire","industri":"industria","tåg":"tren","skada":"dañar; lesionar",
        "nordisk":"nórdico/a","uppfylla":"cumplir; satisfacer","akta":"tener cuidado; respetar",
        "förhandling":"negociación","torde":"probablemente; parece que (verbo modal)",
    }
    output=[]
    for i,(r,guess) in enumerate(zip(rows,results),1):
        sv=r["Lemma"].strip()
        es=reviewed.get(sv) or guess
        pending = not es or len(es)>110 or not re.search(r"[a-záéíóúñüA-Z]",es)
        if pending:
            print("REVISIÓN PENDIENTE:",repr(sv),repr(es),flush=True)
            es="Traducción pendiente de revisión"
        output.append({"id":i,"kellyId":int(r["ID"]),"sv":sv,"es":es,"pos":r["POS"],"marker":r["Marker"],"reviewPending":pending})
    data=json.dumps(output,ensure_ascii=False,separators=(",",":"))
    TARGET.write_text("// A2 de Swedish Kelly-list CC BY 4.0. Español: traducción automática con revisión parcial.\nwindow.SVEKO_A2_WORDS="+data+";\n",encoding="utf-8")
    print("Archivo generado:",TARGET,len(output),"entradas",TARGET.stat().st_size,"bytes",flush=True)
    for x in output[:20]:print(x["kellyId"],x["sv"],"→",x["es"],flush=True)

if __name__=="__main__":
    main()
