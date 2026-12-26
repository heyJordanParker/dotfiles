#!/usr/bin/env python3
"""draw.py <data.json> <out.html>: an architecture as a page Jordan can explore"""
import json,sys,os
d=json.load(open(sys.argv[1])); t=open(os.path.dirname(os.path.abspath(__file__))+'/architecture.html').read()
open(sys.argv[2],'w').write(t.replace('/*DATA*/null',json.dumps(d,ensure_ascii=False).replace('</','<\\/')))
