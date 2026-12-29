# Hyundai delivery reel, preview re-cut from the old edit: python3 cut.py old_edit.mp4 out.mp4
# shortcut: source is the 478x850 WhatsApp copy, move the shot list S to the raw MR_THAKUR clips for the master
import subprocess, sys, numpy as np
SRC,DST=sys.argv[1:3]
W,H,FPS,BEAT,OFF=478,850,25,60/93,0.28
OW,OH=720,1280
raw=subprocess.run(['ffmpeg','-v','error','-i',SRC,'-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
V=np.frombuffer(raw,np.uint8).reshape(-1,H,W,3)
g=V[:,::4,::4].astype(float).mean(3); d=np.r_[9,np.abs(np.diff(g,axis=0)).mean((1,2))]
def frames(t,n):
    """n unique source frames from t: repeated frames (the 25-in-30 judder) are skipped"""
    i=round(t*30); out=[]
    while len(out)<n:
        w=np.median(d[max(0,i-4):i+5])
        if not(d[i]<.45*w and w>.3): out.append(i)
        i+=1
    return out
# (source start, beats, zoom start, zoom end, focus x, focus y, usable-until)
S=[(2.83,2,1,1.05,.5,.3,4.4),(5.5,3,1,1,.5,.4,7.55),(9.45,1,1.05,1.05,.5,.6,10.25),(11.5,1,1.08,1.12,.5,.3,12.45),
(12.7,1,1.1,1.14,.55,.45,13.38),(16.15,2,1,1.04,.5,.5,17.28),(17.45,2,1,1.06,.6,.6,19.25),(19.9,3,1.03,1.08,.45,.45,21.95),
(22.05,1,1.75,1.85,.3,.35,22.8),(22.75,4,1.04,1.16,.5,.52,25.2),(25.35,1,1.03,1.06,.5,.3,26.1),(27.5,1,1.05,1.08,.5,.6,28.4),
(29.1,1,1,1.05,.6,.4,30.28),(31.2,3,1.02,1.1,.5,.5,33.3),(34.45,1,1.05,1.08,.4,.3,35.35),(36.1,3,1,1.04,.5,.4,38.45),
(39.2,1,1.05,1.1,.45,.35,40.15),(40.85,2,1,1.05,.5,.4,42.6),(43.8,2,1.08,1.16,.5,.6,45.1)]
INTRO=[41.6,17.8,36.6,29.5,39.5,20.2,12.9,27.9]   # never the uncovered car
T=[]; bound=lambda k: round((OFF+k*BEAT)*FPS)
end=bound(2); e=np.linspace(0,end,len(INTRO)+1).round().astype(int)
for j,t in enumerate(INTRO):
    n=e[j+1]-e[j]
    T+=[(i,-1,k/max(1,n)) for k,i in enumerate(frames(t,n))]
k=2
for s,(t,b,*_,lim) in enumerate(S):
    n=bound(k+b)-bound(k); f=frames(t,n)
    assert f[-1]/30<=lim, f'shot {s} runs into an effect: {f[-1]/30:.2f}>{lim}'
    T+=[(i,s,q/(n-1)) for q,i in enumerate(f)]; k+=b
yy,xx=np.mgrid[0:OH,0:OW]; X=xx/OW; Y=yy/OH
VIG=(1-.30*np.clip(np.hypot((X-.5)*1.1,(Y-.48))*1.35-.35,0,1)**1.4)[...,None].astype(np.float32)
FLOOR=(1-.38*np.clip((Y-.72)/.28,0,1))[...,None].astype(np.float32)
from PIL import Image
lev={}
def grade(a,s,i):
    a=a.astype(np.float32)/255
    if s not in lev or s==-1:
        l=a@np.float32([.2126,.7152,.0722]); lo,hi=np.percentile(l,[1.5,99]); lev[s]=(min(lo,.12),max(hi,.86))
    lo,hi=lev[s]; a=np.clip((a-lo)/(hi-lo),0,1)
    l=(a@np.float32([.2126,.7152,.0722]))[...,None]
    w=1-.75*l**3                                   # keep white clothes near-white
    a=a*(1+w*np.float32([.02,.005,-.11]))
    c=a*a*(3-2*a); a=.76*a+.24*c                   # contrast
    a=np.clip(a,0,1)
    l=(a@np.float32([.2126,.7152,.0722]))[...,None]
    a=l+(a-l)*(1.0+.06*(1-l))
    a+=np.float32([-.010,.004,.008])*(1-l)**3+np.float32([.012,.004,-.012])*l
    a=np.clip(a,0,1); return a
def leak(p,seed):
    r=np.random.default_rng(seed); x=r.uniform(-.1,1.1)+p*.5*(1 if seed%2 else -1); y=r.uniform(.1,.9)
    b=np.exp(-(((X-x)/.33)**2+((Y-y)/.5)**2)); return (b[...,None]*np.float32([1,.52,.20])).astype(np.float32)
p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{OW}x{OH}','-r',str(FPS),'-i','-','-i',SRC,'-map','0:v','-map','1:a',
 '-af',f'adeclip,atrim=0:{len(T)/FPS},afade=t=out:st={len(T)/FPS-1.2}:d=1.2,loudnorm=I=-14:TP=-1.5:LRA=7','-ar','48000','-c:v','libx264','-crf','17','-preset','medium','-pix_fmt','yuv420p',
 '-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',DST],stdin=subprocess.PIPE)
rng=np.random.default_rng(1); first=[j for j in range(1,len(T)) if T[j][1]!=T[j-1][1]]
for j,(i,s,q) in enumerate(T):
    z0,z1,fx,fy=S[s][2:6] if s>=0 else (1.05,1.12,.5,.5)
    z=z0+(z1-z0)*q; w,h=W/z,H/z; x=(W-w)*fx; y=(H-h)*fy
    im=np.asarray(Image.fromarray(V[i]).resize((OW,OH),Image.LANCZOS,box=(x,y,x+w,y+h)))
    a=grade(im,s,i)*VIG
    if s in(7,9): a*=FLOOR
    if s==-1:
        k=int(np.searchsorted(e,j,'right')); L=leak(q,k+7)*(.75 if k%2 else .35); a=1-(1-a)*(1-L)
    if s in(9,18) and q<.12: a=1-(1-a)*(1-leak(q*4,s)*.55*(1-q/.12))   # one accent on reveal, one on hero
    if j>len(T)-14: a=a*max(0,(len(T)-1-j)/13)
    a=a+rng.normal(0,.008,(OH,OW,1)).astype(np.float32)
    p.stdin.write((np.clip(a,0,1)*255).astype(np.uint8).tobytes())
p.stdin.close(); assert p.wait()==0
print('dur',len(T)/FPS)
