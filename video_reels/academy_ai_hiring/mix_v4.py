# v4 soundtrack: new voice take (name said as जिती). Mayank voice (8% faster) + the v2 music bed, ducked under the voice,
# + sound effects timed to the words. Times are in seconds of the v3 take; new() moves them to the v4 take.
import subprocess
import json, re
AN = json.loads(re.search(r"const AN=(\[\[.*?\]\]);", open("scene_v4.html").read()).group(1))  # [new voice s, old take s]
def new(t):
    i = next(i for i, (_, o) in enumerate(AN) if o > t)
    (a, b), (c, d) = AN[i-1], AN[i]
    return a + (t-b)*(c-a)/(d-b)
SP = 1.08
A = "../academy_students/"
SFX = [("pop",.7,.6),("pop",.9,.5),("pop",1.9,.5),("pop",4.4,.7),("stamp",6.36,1),
 ("whoosh",7.85,.8),("pop",8.9,.6),
 ("whoosh",10.14,.8),("ding",10.48,.5),("pop",10.6,.5),("pop",10.8,.5),("whoosh",12.9,.4),("whoosh",14.56,.7),
 ("whoosh",15.72,.8),("pop",15.8,.6),("pop",16.7,.6),("ding",17.68,.5),
 ("whoosh",18.94,.8),("pop",19.0,.6),("whoosh",20.3,.4),("pop",20.61,.5),("pop",20.78,.4),("pop",20.95,.4),("pop",22.0,.5),("pop",22.8,.5),("whoosh",23.9,.5),
 ("pop",24.34,.55),("pop",24.64,.55),("pop",25.2,.55),("pop",25.88,.55),("pop",26.56,.55),("pop",27.52,.55),("pop",28.4,.55),
 ("whoosh",29.4,.8),("pop",30.56,.6),("whoosh",31.95,.6),("ding",32.3,.45),("pop",34.0,.6),
 ("whoosh",35.5,.8),("stamp",37.08,.7),
 ("whoosh",38.04,.8)] + [("pop",38.15+i*.12,.45) for i in range(6)] + [("pop",39.1,.5),("ding",41.08,.7),("confetti",41.1,.8),
 ("whoosh",42.66,.8),("ding",43.96,.5)]
D = 45.8
cmd = ["ffmpeg","-y","-v","error","-i","voice_mayank_v4_fast.mp3","-i",A+"music_v2.mp3"]
for n,_,_ in SFX: cmd += ["-i", f"{A}sfx/{n}.mp3"]
f = []
for i,(n,t,v) in enumerate(SFX):
    ms = int(new(t)/SP*1000)
    f.append(f"[{i+2}]volume={v*0.55},adelay={ms}|{ms}[s{i}]")
f.append(f"[1]volume=0.2,afade=t=out:st=43.8:d=1.2[m0]")
f.append(f"[0]apad=whole_dur={D},asplit=2[v0][vk]")
f.append("[m0][vk]sidechaincompress=threshold=0.02:ratio=6:attack=20:release=300[m1]")
f.append("[v0][m1]" + "".join(f"[s{i}]" for i in range(len(SFX))) + f"amix=inputs={len(SFX)+2}:normalize=0,atrim=0:{D},loudnorm=I=-14:TP=-1.5:LRA=11,volume=1.8dB,alimiter=limit=0.79:level=false[out]")
cmd += ["-filter_complex", ";".join(f), "-map","[out]","-ar","48000","-c:a","aac","-b:a","192k","soundtrack_v4.m4a"]
subprocess.run(cmd, check=True)
