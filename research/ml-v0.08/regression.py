"""Independent domain OLS and persistence baseline; synthetic only."""
import torch
from engine import load
for domain in ("HTN","DM","PDAC","GBM"):
    rows=[c for c in load() if c["domain"]==domain]
    x=torch.tensor([[1.,c["baseline"]] for c in rows])
    y=torch.tensor([c["month3"] for c in rows])
    w=torch.linalg.lstsq(x[:8],y[:8]).solution
    pred=x[8:]@w
    print(domain,"held-out MAE",float((pred-y[8:]).abs().mean()),"persistence MAE",float((x[8:,1]-y[8:]).abs().mean()))
