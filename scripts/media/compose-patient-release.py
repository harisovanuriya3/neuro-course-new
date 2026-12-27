"""Stage a reviewed multilingual batch from per-case editorial sidecars."""
import argparse,json,re
from pathlib import Path

a=argparse.ArgumentParser()
a.add_argument("release",type=int)
a.add_argument("sidecars",nargs="+",type=Path)
args=a.parse_args()
lang=("ru","en","kk")
read=lambda path:json.loads(path.read_text(encoding="utf8"))
cards=[read(path) for path in args.sidecars]
cards.sort(key=lambda x:x["moduleId"])
case_ids=[c["caseId"] for c in cards]
if len(case_ids)!=len(set(case_ids)) or len(case_ids)>20:
    raise ValueError("Case IDs must be unique and there may be at most 20 cases")
if len(cards)!=len({c["moduleId"] for c in cards}):
    raise ValueError("This batch layout permits one case per module")
p=Path("content/virtual-patients.ts"); registry=p.read_text()
p=Path("scripts/audit-course.cjs"); audit=p.read_text()
p=Path("content/virtual-patient-batch-media.ts"); media=p.read_text()
categories=Path("content/virtual-patient-categories.ts")
supplemental=[]
if categories.exists():
    match=re.search(r"export const supplementalPatientExercises = (\[[\s\S]*?\]) as const;",categories.read_text())
    if match:
        supplemental=json.loads(match.group(1))
manifest={}
reg_add=[];audit_add=[];media_add=[]
for c in cards:
    m=c["moduleId"];case=c["caseId"];gate=c["stageId"];file=c["media"]
    if not isinstance(m,int) or not 1<=m<=25 or not re.fullmatch(r"[a-z0-9-]+",case) or not re.fullmatch(r"[a-z0-9-]+",file):
        raise ValueError("Invalid case identifiers")
    if case in audit or '"'+case+'"' in media:
        raise ValueError(f"Case already exists: {case}")
    recorded=len(re.findall(r"\bid:",re.search(rf"(?m)^  {m}: \[(.*)\],$",registry).group(1)))
    recorded-=sum(1 for e in supplemental if e['moduleId']==m and json.dumps(e['caseId']) in audit)
    if recorded>=9:
        raise ValueError(f"Module {m} already contains 10 main cases")
    if not gate.startswith((f"vp-{m}-"+case+"-",f"vp-{m:02}-"+case+"-")) or c["excerptPanel"] not in (1,2,3):
        raise ValueError(f"Invalid gate or panel: {case}")
    def lines(k,n):
        for l in lang:
            v=c[k][l] if k else c[l]
            if len(v)!=n:
                raise ValueError(f"Incorrect number of items in {case}/{l}")
    lines("intro",2);lines(None,3)
    for l in lang:
        for row in c[l]:
            if len(row)!=2 or not all(isinstance(x,str) and x.strip() for x in row):raise ValueError(f"Missing line: {case}/{l}")
    if not isinstance(c["published"],bool) or not c["credit"].strip():raise ValueError(f"Unclear origin: {case}")
    expected=Path(f"content/virtual-patient-m{m}-r{args.release}.ts")
    if not expected.is_file() or case not in expected.read_text():
        raise ValueError(f"Scenario source missing: {expected}")
    record={k:c[k] for k in ("media","published","credit","excerptPanel","name","intro",*lang)}
    record["draw"]=c.get("draw",f"r27-m{m}")
    record["color"]=c.get("color",[24,106,122])
    manifest[f"m{m}"]=record
    ident=f"m{m}R{args.release}"
    reg_add.append(f'import {{ {ident}, {ident}Id }} from "./virtual-patient-m{m}-r{args.release}";\n')
    registry,n=re.subn(rf"(?m)^(  {m}: \[.*)\],$",rf"\1, {{ id:{ident}Id, scenario:{ident} }}],",registry)
    if n!=1:raise ValueError(f"Missing single registry slot for module {m}")
    audit_add.append([m,case])
    local={}
    intro={}
    excerpt=c["excerptPanel"]
    for l,tag in zip(lang,("RU","EN","KZ")):
        # Each sidecar already limits its after-answer card to available findings.
        panels=c[l]
        selected=c.get("gateRows",{}).get(l)
        local[tag]={"label":panels[excerpt-1][0],"note":c["note"][l],"rows":selected or [row[1] for row in panels[:excerpt]]}
        intro[tag]=c["intro"][l][1]
    media_add.append(" "+json.dumps(case)+":"+json.dumps({"moduleId":m,"expectedKind":"published-case" if c["published"] else "simulation","intro":intro,"stageId":gate,"file":file,"kind":"sequence","copy":local},ensure_ascii=False,separators=(",",":"))+",\n")
registry=registry.replace("import { m23Simulation,","".join(reg_add)+"import { m23Simulation,",1)
audit=audit.replace("const caseKey=","expectedCases.push("+",".join(json.dumps(x) for x in audit_add)+");\nconst caseKey=",1)
i=media.rfind("};");media=media[:i]+"".join(media_add)+media[i:]
Path("content/virtual-patients.ts").write_text(registry)
Path("scripts/audit-course.cjs").write_text(audit)
Path("content/virtual-patient-batch-media.ts").write_text(media)
Path(f"scripts/media/patient-batch-r{args.release}.json").write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+"\n")
print("Staged case IDs: "+", ".join(case_ids))
