#!/usr/bin/env python3
"""Hand-authored surah: verified text + a story written scene by scene.
usage: visual-story.py N scenes.js   (scenes.js defines `var SC = {1: function(){...}, ...};` using the kit helpers)"""
import sys,os,json,importlib.util
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'..'))
spec=importlib.util.spec_from_file_location('bv',os.path.join(ROOT,'tools','build-visual.py')); bv=importlib.util.module_from_spec(spec); spec.loader.exec_module(bv)
import re,glob,html
HEAD='''/* Surah %d — %s (hand-authored story; independent of every other surah) */
(function () {
  var K = window.QMVisual.kit, stars = K.stars, person = K.person, wisp = K.wisp, lantern = K.lantern, skyline = K.skyline, DEFS = K.DEFS, NIGHT = K.NIGHT, DAWN = K.DAWN, svg = K.svg, allah = K.allah, rot = K.rot,
      mv = K.mv, fadeRect = K.fadeRect, scl = K.scl, at = K.at, sunDisc = K.sunDisc, moonDisc = K.moonDisc, cloud = K.cloud, bird = K.bird, flock = K.flock, camel = K.camel, horse = K.horse, elephant = K.elephant, ship = K.ship,
      nameplates = K.nameplates, flameShape = K.flameShape, tree = K.tree, G = K.G, T = K.THEMES;
'''
def write(n,scenes):
    Q=bv.source(); d=glob.glob(os.path.join(ROOT,'surah',f'{n}-*'))[0]; slug=os.path.basename(d)[len(str(n))+1:]
    t=open(os.path.join(d,'index.html'),encoding='utf-8').read()
    ar=[html.unescape(x) for x in re.findall(r'<li id="ayah-\d+">.*?<p class="ar"[^>]*>(.*?)</p>',t,re.S)]
    en=[html.unescape(x) for x in re.findall(r'<li id="ayah-\d+">.*?<p class="en">(.*?)</p>',t,re.S)]
    assert ar==[v['text'] for v in Q if v['chapter']==n],'Arabic mismatch'
    before=sum(1 for v in Q if v['chapter']<n); name='-'.join(w.capitalize() for w in slug.split('-'))
    ay=[{'n':i+1,'g':before+i+1,'ar':ar[i],'en':en[i]} for i in range(len(ar))]
    out=HEAD%(n,name)+'  var AYAHS = '+json.dumps(ay,ensure_ascii=False,indent=2).replace('\n','\n  ')+';\n\n'+scenes.strip('\n')+'\n\n  window.QMVisual.register(%d, { nameEn: %s, %sayahs: AYAHS, scenes: SC });\n})();\n'%(n,json.dumps(name),'noBism: true, ' if n in (1,9) else '')
    open(os.path.join(ROOT,'visual',f'{n}.js'),'w',encoding='utf-8').write(out); return name,len(ay)
if __name__=='__main__':
    print(write(int(sys.argv[1]),open(sys.argv[2],encoding='utf-8').read()))
