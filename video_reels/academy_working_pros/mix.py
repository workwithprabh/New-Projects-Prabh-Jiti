# Soundtrack for the working-professionals ad: Mayank voice (8% faster) + music bed at 0.2 (user: 0.32 was too loud),
# ducked under the voice, + sound effects timed to the words. Times are in seconds of voice_mayank_v1.mp3 (cues.md), / SP.
import subprocess
SP = 1.08
A = "../academy_students/"
SFX = [("pop",.72,.5),("coins",3.12,.5),("ding",4.32,.5),
 ("whoosh",6.25,.7),("pop",6.4,.4),("pop",6.5,.4),("pop",6.6,.4),("pop",6.7,.4),("stamp",7.32,.6),("pop",7.25,.4),("pop",7.5,.4),("pop",7.75,.4),("ding",8.0,.5),
 ("whoosh",8.28,.8),("pop",8.3,.6),("whoosh",9.35,.6),("typing",11.95,.35),("pop",12.56,.5),("pop",13.36,.5),("pop",13.96,.5),("pop",14.76,.5),("pop",15.6,.5),
 ("whoosh",16.64,.8),("pop",19.28,.6),("stamp",20.44,1),
 ("whoosh",21.2,.8)] + [("pop",21.3+i*.12,.35) for i in range(5)] + [("ding",23.44,.5),("pop",26.24,.6),
 ("whoosh",27.64,.8),("pop",28.04,.4),("pop",28.32,.4),("pop",28.6,.4),("whoosh",28.8,.5),("pop",30.56,.6),("ding",32.28,.45),("pop",34.16,.6),
 ("whoosh",35.73,.8)] + [("pop",36.0+i*.1,.4) for i in range(6)] + [("pop",37.76,.6),("pop",38.4,.6),("pop",39.08,.6),("whoosh",39.45,.5),("ding",39.95,.5),
 ("whoosh",40.12,.8)] + [("pop",40.4+i*.15,.45) for i in range(4)] + [("ding",42.56,.7),("confetti",42.58,.8),
 ("whoosh",44.96,.8)] + [("pop",45.0+i*.17,.4) for i in range(6)] + [("whoosh",46.4,.9),
 ("whoosh",47.08,.8),("ding",47.3,.5),("tap",48.72,1)]
D = 47.3
CUT = {"coins": 1.3, "typing": .7}   # long effects are trimmed
cmd = ["ffmpeg","-y","-v","error","-i","voice_mayank_v1_fast.mp3","-i",A+"music_v2.mp3"]
for n,_,_ in SFX: cmd += ["-i", f"{A}sfx/{n}.mp3"]
f = []
for i,(n,t,v) in enumerate(SFX):
    ms = int(t/SP*1000)
    trim = f"atrim=0:{CUT[n]},afade=t=out:st={CUT[n]-0.25:.2f}:d=0.25," if n in CUT else ""
    f.append(f"[{i+2}]{trim}volume={v*0.55},adelay={ms}|{ms}[s{i}]")
f.append(f"[1]volume=0.2,afade=t=out:st={D-1.2}:d=1.2[m0]")
f.append(f"[0]apad=whole_dur={D},asplit=2[v0][vk]")
f.append("[m0][vk]sidechaincompress=threshold=0.02:ratio=6:attack=20:release=300[m1]")
f.append("[v0][m1]" + "".join(f"[s{i}]" for i in range(len(SFX))) + f"amix=inputs={len(SFX)+2}:normalize=0,atrim=0:{D},loudnorm=I=-14:TP=-1.5:LRA=11,volume=1.8dB,alimiter=limit=0.79:level=false[out]")
cmd += ["-filter_complex", ";".join(f), "-map","[out]","-ar","48000","-c:a","aac","-b:a","192k","soundtrack.m4a"]
subprocess.run(cmd, check=True)
