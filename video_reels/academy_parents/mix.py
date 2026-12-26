# Soundtrack for the parents ad: Devika's voice (one second of silence added after "sun raha tha", then 6% faster), room sounds and
# soft notes made in code for the story, and the shared music bed from "Jiti AI Academy" on. Times are seconds of voice_devika.mp3.
import subprocess, sys
import numpy as np
sys.path.insert(0, "../story_kit")
import sfx as k
SP, D = 1.06, 59.6
q = lambda x: (x + (1 if x > 12.2 else 0)) / SP   # seconds in the ad
subprocess.run(["ffmpeg","-y","-v","error","-i","voice_devika.mp3","-filter_complex",
  f"[0]asplit=2[a][b];[a]atrim=0:12.2,apad=pad_dur=1[a1];[b]atrim=12.2,asetpts=PTS-STARTPTS[b1];[a1][b1]concat=n=2:v=0:a=1,atempo={SP}","-ar","44100","/tmp/parents_voice.wav"], check=True)
fx, music, rng, voice = k.start(D, "/tmp/parents_voice.wav")
# the room, the cups, and a clock that is only heard when nobody speaks
fx += .008 * k.noise(60, 220) * (k.gate(0, q(17.9)) + k.gate(q(46.6), q(58.3)))
for t in (q(2.95), q(5.95), q(53.0)): k.clack(t, .06)
for t in np.arange(q(9.0), q(12.4), .5): k.put(k.hiss(.03, 1500, 6000, 160), t, .16 if t > q(11.9) else .05)
for t in (q(15.6), q(25.85)): k.paper(t, .1)
for a, b in ((12.5, 14.0), (18.2, 25.6)):
    for t in np.arange(q(a), q(b), .13):
        if rng.random() < .7: k.put(k.hiss(.03, 900, 5000, 130), t, .035)
for t in np.arange(q(52.3), q(54.1), .45): k.step(t, .1)
k.notes(.1, q(8.6), (0, 3, 7, 10, 7, 3), .62, .04); k.notes(q(12.5), q(17.4), (0, 3, 7, 3), .62, .035); music *= k.gate(0, D, .6)
subprocess.run(["ffmpeg","-y","-v","error","-f","f32le","-ar","44100","-ac","1","-i","-","/tmp/parents_fx.wav"], input=(fx + music).astype("f4").tobytes(), check=True)
A = "../academy_students/"
SFX = [("whoosh",17.9,.6),("whoosh",20.5,.5),("pop",23.1,.6),("pop",24.6,.6),("whoosh",27.95,.7),("ding",30.6,.4),("whoosh",31.9,.5),("pop",32.96,.7),("whoosh",34,.7)] + [("pop",34.1+i*.09,.3) for i in range(7)] + [
 ("ding",35.95,.5),("whoosh",37.45,.7),("pop",38.8,.7),("ding",40.1,.5),("whoosh",41.4,.7)] + [("ding",43.9,.6),("confetti",43.9,.6),
 ("whoosh",46.6,.6),("pop",46.8,.6),("pop",54.75,.6),("whoosh",58.35,.7),("ding",58.6,.5)]
cmd = ["ffmpeg","-y","-v","error","-i","/tmp/parents_voice.wav","-i",A+"music_v2.mp3","-i","/tmp/parents_fx.wav"]
for n,_,_ in SFX: cmd += ["-i", f"{A}sfx/{n}.mp3"]
f = [f"[{i+3}]volume={v*.5},adelay={int(q(t)*1000)}:all=1[s{i}]" for i,(n,t,v) in enumerate(SFX)]
f += [f"[1]volume=0.16,afade=t=in:d=0.8,adelay={int(q(17.6)*1000)}:all=1,afade=t=out:st={D-1.4}:d=1.4[m0]",
 f"[0]apad=whole_dur={D},asplit=2[v0][vk]", "[m0][vk]sidechaincompress=threshold=0.02:ratio=6:attack=20:release=300[m1]",
 "[v0][m1][2]" + "".join(f"[s{i}]" for i in range(len(SFX))) + f"amix=inputs={len(SFX)+3}:normalize=0,atrim=0:{D},loudnorm=I=-14:TP=-1.5:LRA=11,volume=1.4dB,alimiter=limit=0.79:level=false[out]"]
cmd += ["-filter_complex", ";".join(f), "-map","[out]","-ar","48000","-ac","2","-c:a","aac","-b:a","192k","soundtrack.m4a"]
subprocess.run(cmd, check=True)
