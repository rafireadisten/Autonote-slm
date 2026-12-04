"""Research-only synthetic matrix; no clinical validation."""
import json
from pathlib import Path
def classify(c):
    a,b=c["baseline"],c["month3"]
    if a is None or b is None: return None
    if c["domain"]=="HTN": return int(b<130)
    if c["domain"]=="DM": return int(b<7)
    return int(not ((b-a)*100>=20*a and (c["domain"]!="PDAC" or b-a>=5)))
def load():
    return json.loads(Path(__file__).with_name("cases.json").read_text())
def note(c):
    return f'Case ID: {c["id"]}\nAge: {c["age"]} (synthetic)\nSource Data: {c["source"]["title"]} (candidate)\nChief complaint\n{c["domain"]} follow-up\nHPI\nSynthetic three-month trajectory.\nRelevant testing data\n{c["metric"]}: {c["baseline"]} to {c["month3"]} {c["unit"]}\nROS\nNot supplied\nPE\nNot supplied\nAssessment and plan\n{c["icd"]}; binary {classify(c)}\nPlan\nResearch review only; no clinical orders.\nFollow up Family Medicine Office\nAN SLM v0.08'
if __name__=="__main__":
    for c in load(): print(c["id"],classify(c))
