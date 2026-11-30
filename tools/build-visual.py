#!/usr/bin/env python3
"""Builds visual/<n>.js for a surah: verified Arabic + English, global ayah numbers for Alafasy audio,
and an automatic theme per ayah. RULES enforced here:
  - Arabic must equal the Uthmani source exactly (the build fails otherwise: no missing word).
  - If an ayah names Allah / Lord / God -> theme gets "+a": only the word ٱللَّه is drawn for Him (never a light, sun or object).
  - If an ayah mentions a Prophet, Messenger or any named person -> never a person scene.
usage: build-visual.py N [N ...]"""
import re,sys,json,html,glob,os,urllib.request
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
SRC='https://raw.githubusercontent.com/fawazahmed0/quran-api/1/editions/ara-quranuthmanihaf.json'
_cache=os.path.join('/tmp','ara-quranuthmanihaf.json')
def source():
    if not os.path.exists(_cache):
        open(_cache,'wb').write(urllib.request.urlopen(SRC,timeout=90).read())
    return json.load(open(_cache,encoding='utf-8'))['quran']
ALLAH=re.compile(r"\b(allah|lord|god|rabb|ilah)\b",re.I)
NAMED=re.compile(r"\b(prophets?|messengers?|apostles?|moses|musa|abraham|ibrahim|jesus|isa|mary|maryam|noah|nuh|muhammad|ahmad|joseph|yusuf|jacob|israel|isaac|ishmael|david|dawud|solomon|sulayman|lot|salih|hud|shu'?ayb|aaron|harun|zechariah|zakariyya|john|yahya|job|ayyub|jonah|yunus|idris|elisha|elias|luqman|pharaoh|qarun|haman|adam|iblis|satan|companions|wife|wives|mother|father|son|sons|daughter|brother|angels?|gabriel|jibril)\b",re.I)
RULES=[
 ('fire',r"\b(fire|hell|blaz\w*|burn\w*|flame\w*|punish\w*|torment\w*|scorch\w*|chastise\w*)\b"),
 ('garden',r"\b(paradise|gardens?|rivers?|fruits?|reclin\w*|couches|bliss)\b"),
 ('rain',r"\b(rain\w*|water|clouds?|spring|springs|sprout\w*|crops?|revive\w*|vegetation|grain)\b"),
 ('sea',r"\b(sea|seas|ships?|waves?|ocean|drown\w*|flood)\b"),
 ('mountain',r"\b(mountains?|hills?)\b"),
 ('quake',r"\b(earthquake|quak\w*|resurrection|the hour|shatter\w*|split|cleft|graves|overturn\w*|trumpet|day of judg\w*|last day)\b"),
 ('scales',r"\b(scales?|weigh\w*|account\w*|reckon\w*|record\w*|deeds|judg\w*|witness\w*)\b"),
 ('sky',r"\b(heavens?|sky|stars?|moon|sun|planets?|constellations?|orbit\w*)\b"),
 ('night',r"\b(night|darkness|dark)\b"),
 ('dawn',r"\b(morning|dawn|daybreak|daylight|day)\b"),
 ('wealth',r"\b(wealth|money|spend\w*|charity|gold|silver|debts?|trade|usury|interest|orphans?|poor|needy|zakah)\b"),
 ('scroll',r"\b(book|scripture|revelation|recit\w*|qur'?an|verses|signs|command\w*|law|ordain\w*|prescribed|marry|marriage|divorce\w*|inherit\w*|covenant|oath)\b"),
 ('path',r"\b(guid\w*|straight|astray|path|way)\b"),
 ('town',r"\b(city|town|towns|village|villages|homes?|houses?|cities)\b"),
 ('wind',r"\b(wind|winds|storm|gale)\b"),
 ('desert',r"\b(camels?|caravan|journey|travel\w*|desert)\b"),
 ('crowd',r"\b(people|mankind|believers|disbelievers|men|women|nations|humans?|folk|hypocrites|worshipp?ers)\b"),
]
CYCLE=['night','town','desert','sky','dusk','mountain','dawn','path']
def theme(en,idx):
    t=en.lower(); allah=bool(ALLAH.search(t)); named=bool(NAMED.search(t)); th=None
    for name,rx in RULES:
        if re.search(rx,t):
            if name=='crowd' and named: continue
            th=name; break
    if th is None: th=CYCLE[idx%len(CYCLE)]
    return th+('+a' if allah else '')
def build(n):
    Q=source()
    d=[x for x in glob.glob(os.path.join(ROOT,'surah',f'{n}-*'))]; assert len(d)==1,(n,d)
    slug=os.path.basename(d[0])[len(str(n))+1:]
    t=open(os.path.join(d[0],'index.html'),encoding='utf-8').read()
    ar=[html.unescape(x) for x in re.findall(r'<li id="ayah-\d+">.*?<p class="ar"[^>]*>(.*?)</p>',t,re.S)]
    en=[html.unescape(x) for x in re.findall(r'<li id="ayah-\d+">.*?<p class="en">(.*?)</p>',t,re.S)]
    rows=[v['text'] for v in Q if v['chapter']==n]
    assert ar==rows and len(en)==len(rows),f'surah {n}: Arabic does not match the source'
    before=sum(1 for v in Q if v['chapter']<n)
    name='-'.join(w.capitalize() for w in slug.split('-'))
    ayahs=[{'n':i+1,'g':before+i+1,'ar':ar[i],'en':en[i]} for i in range(len(rows))]
    themes=[theme(en[i],i) for i in range(len(rows))]
    out=f"/* Surah {n} — {name} (its own Visual; independent of every other surah). Scenes are themed automatically from the translation by tools/build-visual.py */\n(function () {{\n  window.QMVisual.register({n}, {{\n    nameEn: {json.dumps(name)},\n"+(f"    noBism: true,\n" if n in (1,9) else '')+f"    ayahs: {json.dumps(ayahs,ensure_ascii=False,separators=(',',':'))},\n    themes: {json.dumps(themes)}\n  }});\n}})();\n"
    open(os.path.join(ROOT,'visual',f'{n}.js'),'w',encoding='utf-8').write(out)
    return name,len(rows),themes
if __name__=='__main__':
    for a in sys.argv[1:]:
        nm,c,th=build(int(a)); print(a,nm,c,'ayat',' '.join(th[:6]))
