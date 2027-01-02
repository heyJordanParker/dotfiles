"""What git knows about each line of a tree: its public API, who uses it, its size, and its history"""
import collections,concurrent.futures,difflib,functools,os,re,subprocess
# Each language: the files that can call it, what opens a public declaration, and what opens one inside a type.
JS=('ts','tsx','js','jsx','mjs','cjs','mts','vue','svelte')
TS=dict(family=JS,top=r'export (?:default )?(?:declare )?(?:abstract )?(?:async )?(?:function\*?|class|interface|type|const|let|enum) ',inner=r'(?!private |protected |constructor|#|if|for|while|switch|return|super|throw|await|catch)(?:public )?(?:static )?(?:async )?(?:[gs]et )?\*?\w+(?:<[^()]*>)?\(')
LANGUAGES={**dict.fromkeys(JS[:7],TS),
  'sharp':dict(family=('sharp','phpt'),top=r'public ',inner=r'public '),
  'php':dict(family=('php','phpt','inc'),top=r'(?:(?:abstract|final|readonly) )*(?:function|class|interface|trait|enum) ',inner=r'(?:(?:abstract|final|static) )*public '),
  'py':dict(family=('py',),top=r'(?:(?:async )?def|class) (?!_)',inner=r'(?:async )?def (?!_)'),
  'rs':dict(family=('rs',),top=r'(?:pub (?!use |mod |\()|impl\b)',inner=r'pub (?:async |const |unsafe )*fn '),
  'go':dict(family=('go',),top=r'(?:func (?:\([^)]*\) )?|type )(?=[A-Z])',inner=None)}
TYPE=r'(?:class|struct|interface|trait|enum|type|record)'
LEAD=re.compile(r'^(?:public|static|override|abstract|final|async|virtual|export|default|declare|function|def|pub|fn|unsafe|func|const|let)\b\*? ?')
EVERYWHERE=[':!*.lock',':!*.snap',':!*-lock.json',':!*.min.js',':!*.svg']
TEST=re.compile(r'\.phpt:|(?:^|/)(?:tests?|specs?|__tests__)/|[._](?:test|spec)\.|(?:^|/)test_')
language=lambda p:LANGUAGES.get(p.rsplit('.',1)[-1]) if '.' in p else None
stem=lambda p:p.rstrip('/').split('/')[-1].split('.')[0]
# The name other files import a file by: its folder's when the file only stands for its folder.
module=lambda p:p.split('/')[-2] if '/' in p and stem(p) in('mod','index','__init__') else stem(p)
def called(s):
    m=re.search(r'(\w+)(?:<[^()]*>)?\(',s) or re.search(r'(\w+)\W*$',s.split(':')[0]); return m[1] if m else s
def comment(t,at):
    # The first two sentences of the comment right above a declaration, without its tags.
    C=[];inside=False
    for l in reversed(t[:at].rstrip().split('\n')) if t[:at].strip() and not re.search(r'\n\s*\n\s*$',t[:at]) else []:
        l=l.strip()
        if l.endswith('*/'): inside=True
        m=re.match(r'(?:///?!?|/\*\*?|\*(?!/)|#(?![\[!]))? ?(.*?)(?:\*/)?$',l) if inside or re.match(r'//|#(?![\[!])',l) else None
        if m: C.insert(0,m[1].strip())
        elif not re.match(r'[#@]?\[|@',l): break
        if l.startswith('/*'): inside=False
    return sentences(C)
def sentences(C):
    k=next((i for i,l in enumerate(C) if l.startswith('@')),len(C)); x=' '.join(C[:k]).strip()
    S=re.split(r'(?<=\.)\s+(?=[A-Z`])',x);two=' '.join(S[:2])
    return two if len(two)<=170 else S[0] if len(S[0])<=170 else ''
def docstring(t,at):
    m=re.match(r'[^\n]*:\s*\n\s*(?:"""|\'\'\')(.*?)(?:"""|\'\'\')',t[at:],re.S); return sentences([l.strip() for l in m[1].split('\n\n')[0].split('\n')]) if m else ''
def signature(s,ends):
    # A declaration up to its body or its value, on one line.
    d=0;e=len(s)
    for k,c in enumerate(s):
        if c in '([' or c=='{' and (d or s[:k].rstrip()[-1:] in ':<|&,='): d+=1
        elif c in ')]}' and d: d-=1
        elif d==0 and (c in '{;' or c==':' and s[k+1:k+2]=='\n' or c==',' and ends=='rs' and '(' not in s[:k] or s.startswith('=>',k) and s[k-1]!='<' or c=='=' and s[k-1]==' ' and s[k+1] in ' \n' or s.startswith((' : super',' where '),k)): e=k;break
    x=re.sub(r'\s+',' ',s[:e]).strip(); x=re.sub(r' ?\{ get;[^}]*\}','',x); x=re.sub(r'(?<=[(, ])(private|public|protected) ','',x)
    return x.replace('( ','(').replace(', )',')').replace(',)',')').strip()
def declared(p,t):
    # Each public declaration of a file: how it reads, its comment, and the type around it.
    L=language(p);R=[];around=None;ends=p.rsplit('.',1)[-1]
    if not L: return R
    for m in re.finditer(rf'^([ \t]*)({L["top"]}|{L["inner"] or L["top"]})',t,re.M):
        s=t[m.start(2):m.start(2)+900];kind=re.match(rf'(?:\w+ )*?{TYPE} (\w+)',s);raw=s
        if not m[1]:
            if not re.match(L['top'],s): continue
            around=kind[1] if kind and not(L is TS and not re.match(r'(?:\w+ )*?class ',s)) else None
            if s.startswith('impl'): k=re.match(r'impl(?:<[^{]*?>)? (?:[\w:<>]+ for )?(?:\w+::)*(\w+)',s);around=k and k[1];continue
            # A PHP# or a PHP file is the type it is named after, so its API is what stands inside.
            if kind and (ends=='sharp' or ends=='php' and around==stem(p)): continue
        elif not L['inner'] or not re.match(L['inner'],s) or not around and ends!='sharp': continue
        elif len(m[1].expandtabs(4))>4 and ends!='sharp': continue
        arrow=re.match(r'export const (\w+)\s*(?::[^=\n]+)?=\s*(?:async )?(?=(?:<[^()]*>)?\()',s)
        if arrow and '=>' in s: s=arrow[1]+s[arrow.end():]
        x=signature(s,ends);x=re.sub(r'\b(static|override|abstract|final|async|virtual) ','',x) if ends=='sharp' else x
        while (y:=re.sub(LEAD,'',x))!=x: x=y
        if not x or ends=='sharp' and re.match(rf'(?:\w+ )*{TYPE} ',x): continue
        owner=around if m[1] else None;go=re.match(r'func \(\w+ \*?(\w+)',raw)
        R.append(dict(name=x,doc=docstring(t,m.start(2)) if ends=='py' else comment(t,m.start()),owner=go[1] if go else owner,static=bool(re.match(r'[^(\n]*\bstatic ',raw)) or ends=='rs' and bool(owner) and not re.match(r'[^(]*\(\s*&?(?:mut )?self',raw),extension='extension(' in t))
    return R
def about(p,t):
    # What a file is for: the comment of the type it is named after, or else the one it opens with.
    m=re.search(rf'^[^\n/*#]*\b{TYPE} {re.escape(stem(p))}\b',t,re.M)
    if m: return docstring(t,m.start()) if p.endswith('.py') else comment(t,m.start())
    t=re.sub(r'^#![^\n]*\n','',t)
    if p.endswith('.py'):
        m=re.match(r'\s*(?:"""|\'\'\')(.*?)(?:"""|\'\'\')',t,re.S); return sentences(m[1].split('\n\n')[0].split('\n')) if m else ''
    m=re.match(r'\s*(/\*\*.*?\*/|(?://!?[^\n]*\n)+)\s*?\n(?=\s*\n|import|use )',t,re.S) if language(p) else None
    return comment(m[1]+'\n',len(m[1])) if m else ''
def compare(a,b,pairs):
    R=[];left=list(a)
    for s in b:
        if s in left: left.remove(s);R.append({'name':s});continue
        w=pairs.get(s) or next((x for x in left if called(x)==called(s) and x not in b),None)
        if w in left: left.remove(w);R.append({'name':s,'was':w,'diff':'changed'})
        else: R.append({'name':s,'diff':'added'})
    return R+[{'name':s,'diff':'removed'} for s in left]
def line(l): return re.sub(r'^=> ','',re.sub(r'^(public|private|internal) .*? => ','',l.strip()))

class Facts:
    def __init__(self,d):
        g=d['git'];self.repo=os.path.expanduser(g['repository']);self.base=g.get('folder','');self.tree=d['tree']
        self.today=g.get('today','HEAD');self.proposed=g.get('proposed');self.search=g.get('search',[])
        self.asked=[];self.dated=[];self.moved={};self.gone=collections.defaultdict(list);self.missing=[]
        self.show=functools.cache(lambda rev,p:self.git('show',f'{rev}:{p}'))
    def git(self,*a,text=None):
        r=subprocess.run(['git','-C',self.repo,*a],input=text,capture_output=True); return r.stdout.decode(errors='replace')
    def add(self):
        for r in filter(None,(self.today,self.proposed)):
            if not self.git('rev-parse','--verify','--quiet',r+'^{commit}'): raise SystemExit(f'{self.repo} has no revision {r}')
        def leaves(L):
            for n in L:
                for w in [n.get('was') or []] if isinstance(n.get('was'),list) else [[n.get('was') or '']]:
                    for x in w:
                        if '#' in x: self.gone[x.split('#')[0]].append(x.split('#',1)[1])
                leaves(n.get('children',[]))
        leaves(self.tree)
        with concurrent.futures.ThreadPoolExecutor() as pool:
            # The history is read while the files are searched, because each takes as long as the other.
            self.logs={r:pool.submit(self.log,r) for r in (self.today,self.proposed) if r};self.walk(self.tree,'','');self.count()
        for f,rev,p in self.dated:
            n,last=self.logs[rev].result().get(p,(0,''))
            if n: f.update(commits=n,last=last)
        return self.missing
    def walk(self,L,new,old):
        for n in L:
            was=n.get('was') or [];was=[was] if isinstance(was,str) else was
            path=n.get('file') or new+n['name'];before=[] if n.get('diff')=='added' else was if was and not n.get('file') else [n.get('file') or old+n['name']] if old is not None else []
            f={}
            if n['name'].endswith('/'): self.folder(n,f,before)
            else: self.file(n,f,path,before[0] if before else None)
            for k in [k for k,v in f.items() if v is None]: del f[k]
            n['facts']=f
            if n['name'].endswith('/'): self.walk(n.get('children',[]),path,before[0] if before else None)
    def folder(self,n,f,before):
        P=[self.base+p for p in before];L=[x for p in P for x in self.git('ls-tree','-r','--name-only',self.today,'--',p).splitlines()]
        if not L:
            if before: self.missing.append(f'{P[0]} is not in {self.today}')
            return
        size=self.git('cat-file','--batch',text='\n'.join(f'{self.today}:{x}' for x in L).encode()).count('\n')-2*len(L) if len(L)<9000 else None
        f.update(files=len(L),lines=[size,size],contents=sorted({x[len(p):].split('/')[0]+('/' if '/' in x[len(p):] else '') for p in P for x in L if x.startswith(p)}))
        # A folder of one word, such as tests/, is named in too many texts that mean another one.
        if P[0].count('/')>1:
            w=[p.rstrip('/') for p in P];named=re.compile(rf'(?<![\w-])(?<!\w/)(?:{"|".join(map(re.escape,w))})(?![\w-])');f['refs']=self.ask(self.today,w,lambda q,l,code:len(named.findall(l)),False,P[0])
        self.dated.append((f,self.today,P[0]))
    def file(self,n,f,path,before):
        A,B=self.today,self.proposed;p,q=before and self.base+before,self.base+path
        a=self.show(A,p) if p else '';b=self.show(B,q) if B and n.get('diff')!='removed' else ''
        if p and not a: self.missing.append(f'{p} is not in {A}')
        if p and b: self.moved[p]=q
        if not a and not b: return
        kids=n.get('children',[]);da=declared(p,a) if a else [];db=declared(q,b) if b else []
        ma=[x['name'] for x in da];mb=[x['name'] for x in db];pairs={c['name']:c['was'] for c in kids if c.get('was') and '#' not in c['was']}
        def at(s): return s if s in ma else next((x for x in ma if called(x)==called(s)),None)
        for c in kids:
            w=c.get('was','');w=None if '#' in w or c.get('diff')=='added' else w or c['name']
            if w and a and language(p) and not at(w): self.missing.append(f'{p} declares no {w}')
        if not b and a:
            # Nothing is built yet, so the proposed API is today's with the changes of the tree.
            gone=[at(x) for x in self.gone[before]]+[at(c['name']) for c in kids if c.get('diff')=='removed'];to={at(w):s for s,w in pairs.items()}
            mb=[] if n.get('diff')=='removed' else [to.get(x,x) for x in ma if x not in gone]+[c['name'] for c in kids if c.get('diff')=='added' or '#' in c.get('was','')]
            pairs={s:at(w) for s,w in pairs.items()}
        if language(q) and not n.get('file'): f['api']=compare(ma,mb,pairs) or None
        f['doc']=about(q,b or a) or None;f['lines']=[a.count('\n') if a else None,b.count('\n') if b else None]
        rev,own,t=(A,p,a) if a else (B,q,b);f['refs']=self.ask(rev,*self.mention(own,t),own)
        self.dated.append((f,B if b else A,q if b else p))
        for c in kids: self.call(c,da,db,p,q,a,b)
    def mention(self,p,t):
        # How other files name this one: by its type, by an import of its path, or by its file name.
        name=p.split('/')[-1];L=language(p);last=re.escape(module(p))
        if stem(p) in('index','mod','main','lib','__init__') or not L and re.fullmatch(r'[A-Z]+\.md|[A-Z]\w+\.md|\w+\.(json|toml|ya?ml)',name): name='/'.join(p.split('/')[-2:])
        whole=re.compile(rf'(?<![\w-]){re.escape(name)}(?![\w-])');text=lambda q,l,code:len(whole.findall(l))
        if not L or p.endswith('.go'): return [name],text,False
        if re.search(rf'\b{TYPE} {last}\b',t) and L is not TS: code=rf'\b{last}\b'
        elif L is TS:
            # An import names this file when its path leads here, because many folders have a file of the same name.
            here=re.sub(r'(/index)?\.\w+$','',p);word=here.split('/')[-1];spec=re.compile(rf"""['"]([^'"\s]*/{re.escape(word)})(?:\.\w+)?['"]""")
            def leads(q,x): return os.path.normpath(os.path.join(os.path.dirname(q),x))==here if x[0]=='.' else here.endswith('/'.join(x.split('/')[-2:]))
            return [word],lambda q,l,code:sum(leads(q,x) for x in spec.findall(l)) if code else text(q,l,code),True
        elif p.endswith('.py'): code=rf'^\s*(?:from|import)\b[^#]*\b{last}\b'
        elif p.endswith('.rs'): code=rf'\b{last}::|\b(?:mod|use) (?:\w+::)*{last}\b'
        else: return [name],text,False
        code=re.compile(code);return [module(p)],lambda q,l,c:len(code.findall(l)) if c else text(q,l,c),'extension(' not in t and stem(p) not in('main','lib')
    def call(self,c,da,db,p,q,a,b):
        A,B=self.today,self.proposed;was=c.get('was') or c['name'];t,D,own=a,da,p
        if '#' in was:
            f,was=was.split('#',1);own=self.base+f;t=self.show(A,own);D=declared(own,t)
            if not t: self.missing.append(f'{own} is not in {A}')
        elif c.get('diff')=='added' or not a: t,D,own=b,db,q
        pick=lambda D,s:next((x for x in D if x['name']==s),None) or next((x for x in D if called(x['name'])==called(s)),None)
        x=pick(D,was);y=pick(db,c['name']);f={};doc=c['doc'] if 'doc' in c else (y or x or {}).get('doc')
        if doc: f['doc']=doc
        if x and t and '(' in x['name']:
            k,o=called(was),x['owner'] or stem(own);rev=B if t is b and t is not a else A
            words,names,_=self.mention(own,t);f['refs']=self.ask(rev,[k,*words],None,True,own,call=(k,o,x,names))
        if f: c['facts']=f
    def ask(self,rev,words,uses,sure,own,call=None):
        r={};self.asked.append(dict(rev=rev,words=words,find=uses,sure=sure,own=own,call=call,out=r,sites=[],uses=collections.Counter(),family=(language(own) or {}).get('family')));return r
    def count(self):
        # Every use is counted in one pass over the files, because one search for each line of the tree takes minutes.
        for rev in {a['rev'] for a in self.asked}:
            mine=[a for a in self.asked if a['rev']==rev];words=sorted({w for a in mine for w in a['words']});H=[]
            for l in self.git('grep','-nIF',*[x for w in words for x in('-e',w)],rev,'--',*(self.search or ['.']),*EVERYWHERE).splitlines():
                m=re.match(r'[^:]+:([^:]+):(\d+):(.*)',l)
                if m and len(m[3])<2000: H.append((m[1],int(m[2]),m[3],m[1].rsplit('.',1)[-1]))
            index=collections.defaultdict(list)
            for h in H:
                for w in words:
                    if w in h[2]: index[w].append(h)
            for a in mine:
                hits=list(dict.fromkeys(h for w in a['words'] for h in index[w]))
                if a['call']: a['find']=self.calls(a,hits)
                for p,at,l,ends in hits if a['find'] else []:
                    if p==a['own'] or a['own'].endswith('/') and p.startswith(a['own']): continue
                    code=a['family'] and ends in a['family']
                    if a['call'] and (not code or re.match(r'\s*(//|#|\*|/\*|import |use |from )',l)) or code and re.match(r'\s*(//|\*|import [\w.]+;)',l): continue
                    k=a['find'](p,l,code)
                    if not k: continue
                    a['uses'][p]+=k
                    if a['call']:
                        changed,now=self.becomes(p,l.strip()) if rev==self.today and self.proposed else (False,None);a['sites'].append([p,at,line(l),now])
                        if changed: a['out']['edits']=a['out'].get('edits',0)+k
                # A folder or a document can be used without its name in any text, so no name found says nothing.
                if not a['find'] or not a['uses'] and not a['sure']: a['out']['unknown']=True;continue
                if a['call']:
                    best={} # one line for each file, the shortest, with real code before tests
                    for p,at,w,now in sorted(a['sites'],key=lambda x:(len(x[2]),x[1])): best.setdefault(p,[f'{p}:{at}',w[:160],now and now[:160]])
                    a['out']['sites']=[[x[0].split('/')[-1],*x[1:]] for x in sorted(best.values(),key=lambda x:(bool(TEST.search(x[0])),len(x[1])))]
                C=a['uses'];a['out'].update(uses=sum(C.values()),files=len(C),top=[[p.split('/')[-1],n] for p,n in C.most_common()])
        def clean(L):
            for n in L:
                if n.get('facts',{}).get('refs',{}).get('unknown'): del n['facts']['refs']
                clean(n.get('children',[]))
        clean(self.tree)
    def calls(self,a,hits):
        # What counts as a call, or None when the text of the code can't tell. A name of several words, such as getOrCreate,
        # counts with any receiver. One word, such as get, is also a method of the language's own types, so it counts only
        # when its receiver is named after the owner.
        k,o,x,names=a['call'];G=r'(?:<[^()]*>)?\(';dot=r'(?:\?\.|\.|::|\?->|->)';long=bool(re.search(r'[a-z][A-Z]|\w_\w',k));own=a['own']
        says=re.compile(rf'\b(?:const|let|var) {k}\b|(?:\b(?:function|def|fn)\b[^=(]*|\bfunc (?:\([^)]*\) )?)\b{k}{G}')
        other=[h for h in hits if h[0]!=own and h[3] in a['family']]
        near=None
        if k in('__construct',o): R=rf'\bnew {o}\('
        elif x['owner'] is None and not own.endswith('.sharp'):
            # When other files declare the same name, a bare call means this one only in a file that names this file and declares
            # none itself. A call that names the file, such as doctor::run(), always means this one.
            named=rf'\b{re.escape(module(own))}{dot}{k}{G}';R=rf'{named}|(?<![\w.>:$]){k}{G}'+(rf'|<{k}\b' if k[0].isupper() else '')
            if their:={p for p,_,l,_ in other if says.search(l)}: near={p for p,_,l,_ in other if names(p,l,True)}-their;named=re.compile(named);other=[h for h in other if h[0] in near or named.search(h[2])]
        elif x['static']: R=rf'\b{re.escape(o)}{dot}{k}{G}'
        elif long or x['extension']: R=rf'{dot}{k}{G}'
        else: R=rf'\b[{o[0].lower()}{o[0].upper()}]{re.escape(o[1:])}{dot}{k}{G}'
        R=re.compile(R);find=lambda q,l,code:0 if says.search(l) else len((R if near is None or q in near else named).findall(l))
        # Nobody calls it only when no other file has its name.
        return find if any(find(p,l,True) for p,_,l,_ in other) or not any(re.search(rf'\b{k}\b',l) for _,_,l,_ in other) else None
    def becomes(self,p,was):
        # Whether a line changes, and the line it becomes, when there is one. The whole line is compared, with its declaration.
        L=[l.strip() for l in self.show(self.proposed,self.moved.get(p,p)).split('\n')]
        if was in L: return False,None
        m=difflib.get_close_matches(was,[l for l in L if '(' in l],1,.6)
        if not m and ' => ' in was: m=[l for l in L if l.startswith('=> ') and difflib.SequenceMatcher(None,line(was),line(l)).ratio()>.6][:1]
        return True,line(m[0]) if m else None
    def log(self,rev):
        # How many commits changed each file and folder, and the day of the last one.
        C={};day='';seen=set();top=[self.base] if self.base else sorted({x.split('/')[0] for x in self.olds(self.tree)})
        for l in self.git('log','--format=@%ad','--date=format:%-d %b %Y','--name-only','--no-renames',rev,'--',*top).splitlines():
            if l.startswith('@'): day=l[1:];seen=set();continue
            for k in [l[:i+1] for i,c in enumerate(l) if c=='/']+[l]*bool(l):
                if k not in seen: seen.add(k);n,last=C.get(k,(0,day));C[k]=(n+1,last)
        return C
    def olds(self,L):
        for n in L: yield from ([n['was']] if isinstance(n.get('was'),str) else n.get('was') or [n.get('file') or n['name']])
        for n in L:
            if n['name'].endswith('/'): yield from (w for c in n.get('children',[]) for w in ([c['was']] if isinstance(c.get('was'),str) else c.get('was') or []) if '#' not in w)
