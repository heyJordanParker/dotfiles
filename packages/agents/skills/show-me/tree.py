#!/usr/bin/env python3
"""tree.py <data.json> <out.html>: files, their APIs, or both, as an annotated tree Jordan can explore"""
import json,sys,os
from facts import Facts
d=json.load(open(sys.argv[1])); t=open(os.path.dirname(os.path.abspath(__file__))+'/tree.html').read()
d.setdefault('name',os.path.basename(sys.argv[1]).removesuffix('.json'))
missing=Facts(d).add() if d.get('git') else []
def written(L):
    # What the agent wrote about a line holds over what git says.
    for n in L:
        f=n.setdefault('facts',{}); f.update({k:n[k] for k in('doc','label') if k in n})
        if n.get('api'): f['api']=[{'name':x} for x in n.pop('api')]
        written(n.get('children',[]))
written(d['tree'])
open(sys.argv[2],'w').write(t.replace('/*DATA*/null',json.dumps(d,ensure_ascii=False).replace('</','<\\/')))
for m in missing: print(m)
