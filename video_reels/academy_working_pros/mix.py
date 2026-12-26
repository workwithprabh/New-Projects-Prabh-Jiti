# Soundtrack for the working-people ad: Mayank's voice (8% faster), the shared music bed ducked under it, and effects timed to the words.
# Effect times are seconds of voice_mayank.mp3, like scene.html. The 45 s music bed starts at 4.6 s so it lasts to the end; it stays low during the trouble and rises at "Par ruko".
import subprocess
SP, D = 1.08, 49.6
A = "../academy_students/"
SFX = [("whoosh",2.2,.35),("tap",4.45,.7),("whoosh",5.4,.6)] + [("tap",6.2+i*.3,.35) for i in range(6)] + [("stamp",7.95,.6),("whoosh",8.5,.5),("pop",9.2,.6),("whoosh",10.45,.5),("pop",10.85,.7),
 ("whoosh",12.55,.6)] + [("pop",13.7+i*.3,.5) for i in range(4)] + [("whoosh",15.5,.5),("stamp",15.8,.9),("whoosh",17.7,.5),("ding",19.28,.5),("whoosh",20.3,.6),("whoosh",22.9,.5),("pop",25,.6),("ding",25.24,.4),("stamp",26.3,.5),
 ("whoosh",27.1,.7)] + [("pop",28.6+i*.08,.35) for i in range(5)] + [("ding",30.16,.5),("pop",31.9,.55),("pop",32.3,.55),("pop",32.9,.55),("pop",33.65,.55),
 ("whoosh",34.7,.8),("pop",35.92,.6),("whoosh",37.1,.6)] + [("pop",37.4+i*.08,.35) for i in range(7)] + [("whoosh",39.65,.7),("ding",40.36,.4),("whoosh",41.25,.6),("ding",43.5,.7),("confetti",43.5,.8),
 ("whoosh",45.8,.7),("tap",46.65,.9),("ding",46.78,.5),("whoosh",47.55,.7),("pop",48,.5),("whoosh",50.2,.7),("ding",50.5,.5)]
cmd = ["ffmpeg","-y","-v","error","-i","voice_mayank.mp3","-i",A+"music_v2.mp3"]
for n,_,_ in SFX: cmd += ["-i", f"{A}sfx/{n}.mp3"]
f = [f"[{i+2}]volume={v*.55},adelay={int(t/SP*1000)}:all=1[s{i}]" for i,(n,t,v) in enumerate(SFX)]
f += [f"[1]adelay=4600:all=1,volume='if(lt(t,14.3),0.1,min(0.2,0.1+(t-14.3)*0.1))':eval=frame,afade=t=out:st={D-1.4}:d=1.4[m0]",
 f"[0]atempo={SP},apad=whole_dur={D},asplit=2[v0][vk]", "[m0][vk]sidechaincompress=threshold=0.02:ratio=6:attack=20:release=300[m1]",
 "[v0][m1]" + "".join(f"[s{i}]" for i in range(len(SFX))) + f"amix=inputs={len(SFX)+2}:normalize=0,atrim=0:{D},loudnorm=I=-14:TP=-1.5:LRA=11,volume=1.8dB,alimiter=limit=0.79:level=false[out]"]
cmd += ["-filter_complex", ";".join(f), "-map","[out]","-ar","48000","-c:a","aac","-b:a","192k","soundtrack.m4a"]
subprocess.run(cmd, check=True)
