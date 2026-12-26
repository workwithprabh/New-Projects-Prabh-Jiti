# Soundtrack for the working-people ad: Mayank's voice (8% faster), the shared music bed ducked under it, and effects timed to the words.
# Effect times are seconds of voice_mayank.mp3, like scene.html. The 45 s music bed starts at 3.8 s so it lasts to the end; it stays low during the trouble and rises at "Par ruko".
import subprocess
SP, D = 1.08, 48.8
A = "../academy_students/"
SFX = [("whoosh",2.3,.35),("tap",4.45,.7),("whoosh",5.45,.7),("tap",6.2,.35),("tap",6.8,.35),("tap",7.4,.35),("stamp",7.56,.6),("pop",9.4,.6),("pop",10.9,.7),
 ("whoosh",12.6,.8),("pop",13.6,.5),("pop",13.82,.5),("pop",14.04,.5),("pop",14.26,.5),
 ("whoosh",15.5,.8),("stamp",15.8,.9),("pop",17.7,.6),("ding",19.28,.5),("whoosh",20.4,.5),("whoosh",22.9,.5),("pop",25,.6),("ding",25.24,.4),("stamp",26.3,.5),
 ("whoosh",27.15,.8),("pop",27.3,.5)] + [("pop",28.6+i*.08,.35) for i in range(5)] + [("ding",30.16,.5),("pop",30.9,.5),("pop",31.96,.55),("pop",32.32,.55),("pop",32.96,.55),("pop",33.72,.55),
 ("whoosh",34.7,.8),("pop",35.92,.6),("whoosh",37.1,.6)] + [("pop",37.5+i*.08,.35) for i in range(7)] + [
 ("whoosh",39.65,.8)] + [("pop",40+i*.1,.35) for i in range(6)] + [("pop",41.4,.5),("ding",43.6,.7),("confetti",43.6,.8),
 ("whoosh",45.85,.7),("tap",46.6,.9),("ding",46.78,.5),("whoosh",47.55,.8),("ding",48.4,.5)]
cmd = ["ffmpeg","-y","-v","error","-i","voice_mayank.mp3","-i",A+"music_v2.mp3"]
for n,_,_ in SFX: cmd += ["-i", f"{A}sfx/{n}.mp3"]
f = [f"[{i+2}]volume={v*.55},adelay={int(t/SP*1000)}:all=1[s{i}]" for i,(n,t,v) in enumerate(SFX)]
f += [f"[1]adelay=3800:all=1,volume='if(lt(t,14.3),0.1,min(0.2,0.1+(t-14.3)*0.1))':eval=frame,afade=t=out:st={D-1.4}:d=1.4[m0]",
 f"[0]atempo={SP},apad=whole_dur={D},asplit=2[v0][vk]", "[m0][vk]sidechaincompress=threshold=0.02:ratio=6:attack=20:release=300[m1]",
 "[v0][m1]" + "".join(f"[s{i}]" for i in range(len(SFX))) + f"amix=inputs={len(SFX)+2}:normalize=0,atrim=0:{D},loudnorm=I=-14:TP=-1.5:LRA=11,volume=1.8dB,alimiter=limit=0.79:level=false[out]"]
cmd += ["-filter_complex", ";".join(f), "-map","[out]","-ar","48000","-c:a","aac","-b:a","192k","soundtrack.m4a"]
subprocess.run(cmd, check=True)
