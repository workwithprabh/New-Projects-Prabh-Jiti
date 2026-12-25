"""Puts a story's cast together: narrator plus each character's own take, with the silences (25 Dec 2026).

python3 join-cast.py ek-shirt dadi   writes <film>-voice.mp3 and <film>-map.json. Needs numpy and ffmpeg.
map: [start in the film voice, end, who, start in that take, words]. Takes: eleven_v4, one each.
"""
import json, subprocess, sys
from pathlib import Path
import numpy as np
A = Path(__file__).parent; R = 44100
# (who, from, to in the take, silence after it, words); times sit on the natural pauses
FILMS = {
    'ek-shirt': ({'N': 'ek-shirt-narrator', 'Sameer': 'ek-shirt-sameer', 'Interviewer': 'interviewer'}, {}, [
        ('N', .2, 1.32, .5, 'Do dost the.'), ('N', 1.93, 3.2, .45, 'Interview ki shirt'), ('N', 3.55, 3.95, 1.0, 'ek.'),
        ('N', 4.37, 6.7, .5, 'Doosri Sameer ne jala di thi.'), ('N', 7.14, 9.11, .9, 'Tab se woh istri ko haath nahi lagata tha.'),
        ('N', 9.66, 11.8, .45, 'Dono ne ghar pe ek hi baat boli thi.'), ('N', 12.31, 14.53, .7, 'Is mahine naukri nahi mili, toh wapas.'),
        ('N', 15.03, 16.36, .35, 'Do ticket kat chuke the.'), ('N', 16.71, 17.64, 1.0, 'Somvaar raat ke.'),
        ('N', 18.13, 23.95, .9, 'Weekend pe dono Jiti AI Academy mein seekhte the, jahan digital marketing AI ke saath sikhayi jaati hai.'),
        ('N', 24.44, 26.88, .45, 'Pehla kaam mila, neeche wale istri bhaiya ka.'), ('N', 27.31, 28.95, .4, 'Nikhil ne unki copy AI ko di.'), ('N', 29.32, 29.96, .6, 'AI ne gina.'),
        ('N', 30.33, 32.85, .6, 'Sabse zyada shirt Sunday raat ko aati hain.'), ('N', 33.31, 34.96, .35, 'Sameer ne bas itna poochha,'), ('Sameer', .7, 1.12, .7, '"Kyun?"'),
        ('N', 36.29, 38.37, .6, 'Kyunki Somvaar ko interview hote hain.'), ('N', 38.81, 42.24, .5, 'Unhone building ke group mein likha, "Kal interview hai? Shirt de jao."'), ('N', 42.67, 44.48, 1.2, 'Us raat unnees shirt aayi.'),
        ('N', 44.91, 47.96, .5, 'Usi raat, gyaarah baje, job group mein message aaya.'), ('N', 48.44, 49.52, .4, 'Ek jagah khaali.'), ('N', 49.97, 51.38, .8, 'Kal subah, das baje.'),
        ('N', 51.82, 53.2, .7, 'Nikhil ne Sameer ko dekha.'), ('N', 53.71, 54.59, .8, 'Woh so raha tha.'), ('N', 55.01, 56.58, 1.3, 'Nikhil ne phone ulta rakh diya.'),
        ('N', 56.96, 59.17, .4, 'Subah, shirt hanger pe tangi thi.'), ('N', 59.54, 60.17, .5, 'Press ki hui.'), ('N', 60.63, 62.52, .4, 'Nikhil ne socha bhi nahi, kisne ki.'), ('N', 62.91, 64.15, 1.1, 'Bas chupke se nikal gaya.'),
        ('N', 64.54, 66.77, .5, 'Interview ke bahar, jeb mein kuch chubha.'), ('N', 67.15, 67.73, .9, 'Ek parchi.'),
        ('Sameer', 2.6, 4.22, .7, '"Message maine bhi dekha tha.'), ('Sameer', 4.74, 5.88, .8, 'Tujhe zyada zaroorat hai.'), ('Sameer', 6.44, 7.65, .5, 'Istri maine ki hai.'), ('Sameer', 8.01, 9.08, 1.8, 'Is baar nahi jali."'),
        ('N', 69.24, 70.68, 1.5, 'Sameer so nahi raha tha.'),
        ('N', 71.12, 72.25, .4, 'Interviewer ne poochha,'), ('Interviewer', .06, 1.57, .8, '"Yeh kaam aapne kiya?"'), ('N', 73.65, 74.92, 1.0, 'Bas haan bolna tha.'), ('N', 75.37, 75.84, .6, '"Aadha."'),
        ('Interviewer', 2.45, 2.98, .6, '"Aur aadha?"'), ('N', 77.22, 79.88, .7, '"Sameer ne. \'Kyun\', usne poochha tha."'), ('Interviewer', 4.1, 5.22, 1.6, '"Toh woh aaya kyun nahi?"'),
        ('N', 81.31, 83.48, 1.4, '"Sir... shirt ek hi hai."'), ('N', 83.97, 85.33, .7, 'Interviewer ne ghadi dekhi.'), ('Interviewer', 6.04, 7.49, .5, '"Interview paanch baje tak hain."'), ('N', 86.7, 87.66, .8, 'Nikhil bhaaga.'),
        ('N', 87.98, 89.55, .6, 'Sameer bag pack kar raha tha.'), ('N', 89.95, 92.5, 1.3, 'Nikhil ne shirt utaar ke, uske haath mein rakh di.'),
        ('N', 92.91, 95.86, .6, 'Interview ke bahar, Sameer ki jeb mein bhi ek parchi thi.'), ('N', 96.29, 97.54, .5, '"Button maine lagaya hai.'), ('N', 97.82, 99.04, 1.3, 'Zor se saans mat lena."'),
        ('N', 99.42, 102.09, .8, 'Naukri kise mili, us raat tak pata nahi tha.'), ('N', 102.52, 103.94, .6, 'Par us raat, train mein'), ('N', 104.23, 105.46, 1.5, 'do seat khaali gayi.')]),
    'dadi': ({'N': 'dadi-narrator', 'Dadi': 'dadi-dadi', 'Kavya': 'dadi-kavya', 'Interviewer': 'interviewer'}, {'Kavya 2.6': 1.25, 'Kavya 4.95': 1.25, 'Kavya 8.36': 1.25, 'Kavya 10.71': .6, 'Dadi 8.61': 1.2}, [
        ('N', .28, 5.55, 1.0, 'Dadi ko sunai nahi deta tha. Isliye Kavya ko har baat teen baar bolni padti thi.'),
        ('N', 6.15, 9.4, .7, 'Par bahar, Kavya ek baar bhi nahi bol paati thi.'), ('N', 10.19, 11.18, .5, 'Chaar interview hue.'), ('N', 11.75, 13.38, .4, 'Chaaron mein ek hi baat suni.'), ('Interviewer', 8.32, 9.68, .8, '"Thoda zor se boliye."'),
        ('N', 14.06, 16.39, .9, 'Aur phir, uski awaaz hi band.'), ('N', 17.12, 18.9, .5, 'Paanchva interview Shukravaar ko tha.'), ('N', 19.39, 20.14, 1.0, 'Chhe din baad.'),
        ('N', 20.69, 26.02, .5, 'Kavya Jiti AI Academy mein seekhti thi, jahan digital marketing AI ke saath sikhayi jaati hai.'), ('N', 26.53, 27.52, .6, 'Kaam achha karti thi.'),
        ('N', 28.0, 30.7, .5, 'Par mock interview mein, sabne ek hi baat likhi.'), ('N', 31.32, 32.45, .7, '"Awaaz nahi aa rahi."'), ('N', 33.0, 34.21, 1.1, 'Mic on tha.'),
        ('N', 34.77, 36.94, .5, 'Ghar pe, AI ne usse sawaal pooche.'), ('N', 37.45, 39.09, .5, 'Kavya ne saare jawab likh diye.'), ('N', 39.67, 42.22, 1.1, 'Bolne ki baari aayi, toh phone band kar diya.'),
        ('N', 42.78, 43.84, .35, 'Tabhi Dadi ne poochha,'), ('Dadi', .04, 1.16, .5, '"Kya kar rahi hai?"'), ('Kavya', .05, 1.33, .6, '"Interview ki taiyaari."'), ('Dadi', 2.38, 3.48, 1.3, '"Kiski shaadi?"'),
        ('N', 44.88, 47.25, .4, 'Us din se, Dadi roz poochhti.'), ('Dadi', 4.62, 6.02, .5, '"Tu karti kya hai?"'), ('N', 47.9, 48.7, .4, 'Kavya batati.'), ('Dadi', 7.12, 7.6, .5, '"Kya?"'), ('N', 49.3, 50.02, .4, 'Phir se batati.'), ('Dadi', 8.61, 9.71, .9, '"Zor se!"'),
        ('N', 50.93, 53.27, .5, 'Teesre din tak, jawab chhota ho gaya.'), ('Kavya', 2.6, 4.66, .3, '"Silai wali aunty ke ad banati hoon!'), ('Kavya', 4.95, 7.32, .7, 'Pehle do order aate the! Ab nau!"'), ('N', 53.89, 55.57, 1.3, 'Padosi ne khidki band kar li.'),
        ('N', 56.1, 59.08, .4, 'Interview se ek raat pehle, Dadi ne phir kaha,'), ('Dadi', 10.62, 11.1, .4, '"Kya?"'), ('N', 59.66, 60.75, .4, 'Kavya chilla padi.'), ('Kavya', 8.36, 9.99, 1.8, '"Aapko toh kuch sunai hi nahi deta!"'),
        ('N', 61.65, 64.48, 1.4, 'Dadi ne machine nikaali, aur side mein rakh di.'),
        ('N', 65.22, 65.88, .7, 'Shukravaar.'), ('Interviewer', 10.72, 11.74, .9, '"Apne baare mein bataiye."'), ('N', 66.7, 67.9, .7, 'Awaaz phir band.'), ('N', 68.61, 69.6, .4, 'Interviewer ne kaha,'), ('Interviewer', 12.61, 14.06, 1.3, '"Thoda zor se boliye."'),
        ('N', 70.13, 73.45, .6, 'Kavya ne wahi kaha, jo teen din se Dadi ko bol rahi thi.'), ('N', 73.87, 76.05, 1.2, 'Bahar, reception wale ne bhi suna.'),
        ('N', 76.64, 80.15, .5, 'Ghar aake, Kavya ne Mummy ke kaan mein dheere se kaha,'), ('Kavya', 10.71, 11.5, .9, '"Achha gaya."'), ('N', 80.7, 83.09, .5, 'Andar wale kamre se, awaaz aayi.'), ('Dadi', 12.14, 13.53, 2.0, '"Toh mithai manga lo!"'),
        ('N', 84.04, 85.8, .9, 'Kavya ne Dadi ki machine uthayi.'), ('N', 86.6, 88.61, 1.3, 'Woh bhai ka purana earphone tha.'), ('Kavya', 12.38, 15.2, .8, '"Dadi, aapko sab sunai deta hai?"'),
        ('N', 89.24, 92.0, .9, 'Dadi ne earphone, wapas kaan mein lagaya.'), ('Dadi', 14.55, 15.38, 1.8, '"Kya?"')]),
}


def main(film):
    takes, level, lines = FILMS[film]; snd = {}
    loud = lambda y: np.sqrt(np.mean(y[np.abs(y) > .02] ** 2))
    for who, f in takes.items():
        snd[who] = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', str(A / f'{f}.mp3'), '-ac', '1', '-ar', str(R), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, 'f4')
    aim = loud(snd['N']); out, at, where = [], 0, []
    for who, a, b, gap, words in lines:
        x = snd[who]; i, j = max(0, int((a - .05) * R)), min(len(x), int((b + .12) * R)); y = x[i:j].copy()
        if who != 'N':   # every line of the others sits at the narrator's level; shouts and whispers move from there
            y *= min(aim / loud(y) * level.get(f'{who} {a:g}', 1), .95 / np.abs(y).max())
        k = 700; y[:k] *= np.linspace(0, 1, k); y[-k:] *= np.linspace(1, 0, k)
        where.append([round(at / R + (a * R - i) / R, 3), round((at + (b * R - i)) / R, 3), who, a, words])
        y = np.concatenate([y, np.zeros(max(0, int((gap - .17) * R)), 'f4')]); out.append(y); at += len(y)
    assert all(p[1] <= q[0] for p, q in zip(where, where[1:])), 'lines overlap'
    out = np.concatenate(out)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(R), '-ac', '1', '-i', '-', '-af', 'loudnorm=I=-16:TP=-1.5', '-ar', str(R), '-b:a', '192k', str(A / f'{film}-voice.mp3')], input=out.tobytes(), check=True)
    (A / f'{film}-map.json').write_text('[\n' + ',\n'.join(json.dumps(w, ensure_ascii=False) for w in where) + '\n]\n')
    print(f'{film}: {len(out) / R:.1f} s, {len(lines)} lines')


if __name__ == '__main__':
    for film in sys.argv[1:] or FILMS:
        main(film)
