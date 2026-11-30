#!/usr/bin/env python3
"""Build -> verify -> commit -> push, ONE surah at a time. usage: visual-push.py N [N ...]  (token in env GH_TOKEN)"""
import re,sys,os,glob,subprocess,importlib.util
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'..')); os.chdir(ROOT)
spec=importlib.util.spec_from_file_location('bv',os.path.join(ROOT,'tools','build-visual.py')); bv=importlib.util.module_from_spec(spec); spec.loader.exec_module(bv)
TOKEN=os.environ['GH_TOKEN']
def sh(*a,**k): return subprocess.run(a,capture_output=True,text=True,**k)
def available():
    return sorted(int(re.search(r'(\d+)\.js$',f).group(1)) for f in glob.glob('visual/*.js'))
def finalize(n):
    av=available()
    s=open('visual.js',encoding='utf-8').read()
    s=re.sub(r'var AVAILABLE = \[[^\]]*\];','var AVAILABLE = ['+', '.join(map(str,av))+'];',s,count=1)
    open('visual.js','w',encoding='utf-8').write(s)
    v='7.%d'%len(av)
    for f in ('index.html','sw.js'):
        t=open(f,encoding='utf-8').read(); t=re.sub(r"visual\.js\?v=[0-9.]+","visual.js?v="+v,t); open(f,'w',encoding='utf-8').write(t)
for a in sys.argv[1:]:
    n=int(a)
    try:
        name,c,th=bv.build(n)
        r=sh('node','--check',f'visual/{n}.js'); assert r.returncode==0,r.stderr
        finalize(n)
        r=sh('node','--check','visual.js'); assert r.returncode==0,r.stderr
        sh('git','add','-A','visual.js','visual','index.html','sw.js','tools')
        r=sh('git','-c','user.name=MAAR','-c','user.email=20rajona@gmail.com','commit','-q','-m',f'Visual: Surah {n} — {name} ({c} ayat)')
        r=sh('git','push',f'https://x-access-token:{TOKEN}@github.com/20RajonAdil/MAAR.Quran.git','main')
        ok = r.returncode==0
        if not ok:
            sh('git','pull','--rebase','-q',f'https://x-access-token:{TOKEN}@github.com/20RajonAdil/MAAR.Quran.git','main')
            r=sh('git','push',f'https://x-access-token:{TOKEN}@github.com/20RajonAdil/MAAR.Quran.git','main'); ok=r.returncode==0
        print(('PUSHED' if ok else 'PUSH-FAILED'),n,name,c,flush=True)
    except Exception as e:
        print('SKIPPED',n,str(e)[:200],flush=True)
