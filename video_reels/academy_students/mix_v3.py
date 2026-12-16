# Builds the v3 soundtrack (v2 minus the 'Jiti's AI Academy mein tum seekhoge' line): sped-up voice + ducked music + timed SFX, loudness -14 LUFS (Reels standard).
# Times are in the original voiceover seconds (cues.md); the voice is played 8% faster, so each is divided by SP.
import subprocess, sys
SP = 1.08
CA, CL = 8.6, 2.53  # voice cut: original 8.60-11.13 s removed
SFX = [("book",0,1),("stamp",1.1,1),("whoosh",3.2,.8),("pop",3.5,.6),("pop",3.75,.6),("pop",4.0,.6),
 ("whoosh",5.6,.8),("pop",5.72,.7),("pop",6.32,.7),("ding",7.28,.5),
 ("whoosh",11.13,.8),("tap",12.6,1),("whoosh",13.3,.7),("typing",13.5,.6),("whoosh",16.35,.7),("pop",16.5,.5),("pop",16.85,.5),("pop",17.2,.5),("ding",17.7,.45),
 ("whoosh",18.6,.8),("pop",20.8,.5),("pop",21.2,.5),("pop",21.6,.5),("stamp",21.76,.7),("whoosh",22.9,.8),("pop",25.15,.7),("pop",25.76,.7),("pop",26.56,.7),
 ("whoosh",27.7,.8),("ding",30.56,.7),("confetti",30.6,.8),("whoosh",33.05,.8),("stamp",35.62,1),("whoosh",36.8,.8),("pop",37.9,.5),("pop",38.2,.5),("pop",38.5,.5),
 ("coins",39.36,.8),("whoosh",40.9,.8),("ding",41.48,.5),("pop",41.5,.5),("tap",43.44,1)]
assert not any(CA <= t < CA+CL for _,t,_ in SFX)
D = 39.9
cmd = ["ffmpeg","-y","-v","error","-i","voice_v3.mp3","-i","music_v2.mp3"]
for n,_,_ in SFX: cmd += ["-i", f"sfx/{n}.mp3"]
f = []
for i,(n,t,v) in enumerate(SFX):
    ms = int((t if t < CA else t-CL)/SP*1000)
    f.append(f"[{i+2}]volume={v*0.55},adelay={ms}|{ms}[s{i}]")
# music: quiet bed, ducked further whenever the voice speaks, faded out at the end
f.append(f"[1]volume=0.32,afade=t=out:st={D-1.2}:d=1.2[m0]")
f.append(f"[0]apad=whole_dur={D},asplit=2[v0][vk]")
f.append("[m0][vk]sidechaincompress=threshold=0.02:ratio=6:attack=20:release=300[m1]")
f.append("[v0][m1]" + "".join(f"[s{i}]" for i in range(len(SFX))) + f"amix=inputs={len(SFX)+2}:normalize=0,atrim=0:{D},loudnorm=I=-14:TP=-1.5:LRA=11,volume=1.8dB,alimiter=limit=0.79:level=false[out]")
cmd += ["-filter_complex", ";".join(f), "-map","[out]","-ar","48000","-c:a","aac","-b:a","192k","soundtrack_v3.m4a"]
subprocess.run(cmd, check=True)
