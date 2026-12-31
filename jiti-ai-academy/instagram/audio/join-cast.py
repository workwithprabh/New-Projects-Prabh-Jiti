"""Puts a story's cast together: narrator plus each character's own take, with the silences (25 Dec 2026).

python3 join-cast.py badhai-ho biodata   writes <film>-voice.mp3 and <film>-map.json. Needs numpy and ffmpeg.
map: [start in the film voice, end, who, start in that take, words]; inside a line, take time runs TIGHT's speed faster. Takes: eleven_v4, one each.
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
    'badhai-ho': ({'N': 'badhai-ho-narrator', 'Sonu': 'badhai-ho-sonu', 'Papa': 'badhai-ho-papa', 'Interviewer': 'badhai-ho-interviewer', 'Uncle': 'badhai-ho-uncle', 'Student': 'student-customer'}, {'Sonu 7.56': .9, 'Papa 2.34': .95}, [
        ('N', .05, 2.54, .5, 'Poori gali mein Sonu ka banner laga tha.'), ('N', 3.07, 5.12, 1.1, '"Badhai ho Sonu! Naukri lag gayi."'), ('N', 6.44, 8.76, 1.0, 'Sonu ki naukri... lagi nahi thi.'),
        ('N', 9.41, 11.67, .5, 'Usne phone pe, bas itna kaha tha.'), ('Sonu', .07, 1.78, .7, '"Papa, interview lag gaya."'), ('N', 12.7, 14.95, 1.1, 'Papa ne sirf, "lag gaya" suna.'),
        ('N', 15.48, 17.21, .45, 'Sonu sach bolne hi wala tha.'), ('N', 17.6, 20.82, .7, 'Tab tak Papa, poori gali mein mithai baant chuke the.'), ('N', 21.32, 21.89, .5, 'Aur interview?'), ('N', 22.38, 23.07, .45, 'Shukravaar ko.'), ('N', 23.52, 24.25, 1.0, 'Paanch din baad.'),
        ('N', 24.79, 30.07, .6, 'Sonu Jiti AI Academy mein seekhta tha, jahan digital marketing AI ke saath sikhayi jaati hai.'), ('N', 30.58, 32.69, .6, 'Usi din class mein, mock interview hua.'), ('Student', .06, 1.69, 1.1, '"Aapka kaunsa ad fail hua?"'), ('N', 33.72, 35.74, 1.0, 'Sonu ke paas jawab nahi tha.'),
        ('N', 36.27, 38.28, .45, 'Ghar pe, usne AI se poochha.'), ('Sonu', 2.9, 3.72, .7, '"Fail ad matlab?"'), ('N', 39.3, 40.16, .45, 'AI ne likha,'), ('N', 40.55, 43.34, 1.0, '"Jise sab dekhein, par samjhe koi nahi."'), ('N', 44.43, 46.92, 1.0, 'Aisa ad, Sonu ke paas tha hi nahi.'),
        ('N', 47.53, 50.92, 1.3, 'Raat do baje, Sonu seedhi leke, banner tak gaya.'), ('N', 52.0, 53.82, 1.1, 'Subah, banner wahin tha.'),
        ('N', 54.45, 55.03, .4, 'Somvaar.'), ('N', 55.47, 57.95, .6, 'Ek aunty ne, apne bete ki CV pakda di.'), ('N', 58.42, 58.93, .4, 'Mangalvaar.'), ('N', 59.34, 60.87, .6, 'Ek uncle ne udhaar maanga.'), ('N', 61.25, 61.67, .4, 'Budhvaar.'), ('N', 62.12, 65.0, 1.1, 'Doodh wale ne, teen saal purana hisaab nikaal liya.'),
        ('N', 65.55, 68.53, .5, 'Guruvaar ko, Papa ne banner ke neeche photo khichwayi.'), ('N', 68.94, 72.03, .7, 'Sonu ne unhe itna khush, kabhi nahi dekha tha.'), ('Sonu', 4.91, 6.76, .4, '"Papa, woh naukri..."'), ('Papa', .11, .78, 1.0, '"Haan beta?"'), ('Sonu', 7.56, 7.98, 1.4, '"Kuch nahi."'),
        ('N', 72.54, 73.14, .6, 'Shukravaar.'), ('N', 73.71, 74.71, .35, 'Interviewer ne poochha.'), ('Interviewer', .03, 1.91, 1.8, '"Aapka kaunsa ad fail hua?"'),
        ('N', 75.7, 76.9, .5, 'Sonu ne phone nikaala.'), ('N', 77.42, 78.32, .5, 'Papa wali photo.'), ('Sonu', 9.09, 10.3, .6, '"Sir, yeh."'), ('Interviewer', 3.31, 4.62, .6, '"Ismein fail kya hai?"'), ('Sonu', 11.16, 11.82, 1.2, '"Neeche padhiye."'),
        ('Sonu', 12.66, 13.79, .5, '"Naukri abhi lagi nahi.'), ('Sonu', 14.34, 15.82, .4, 'Interview Shukravaar ko hai.'), ('Sonu', 16.28, 16.62, 1.8, 'Sonu."'), ('N', 78.94, 82.59, 1.0, 'Jo woh Papa se bol nahi paaya, us raat banner pe likh aaya tha.'),
        ('Sonu', 17.7, 18.87, .4, '"Chaar din se likha hai, sir.'), ('Sonu', 19.38, 20.35, .4, 'Poori gali ne dekha.'), ('Sonu', 20.82, 21.58, .6, 'Kisi ne padha nahi."'), ('Interviewer', 6.57, 6.95, .6, '"Kyun?"'), ('Sonu', 22.45, 24.6, .4, '"Badhai itni badi likhi thi,'), ('Sonu', 25.05, 26.31, 1.4, 'ki sach chhota pad gaya."'),
        ('N', 83.0, 84.9, .5, 'Jawab, Somvaar ko aana tha.'), ('N', 85.36, 87.9, .5, 'Par ghar pe, Papa banner ke neeche khade the.'), ('N', 88.31, 89.13, 1.6, 'Chashma pehen ke.'), ('N', 89.92, 92.41, 1.1, 'Pehli baar, kisi ne poora padha tha.'),
        ('N', 92.92, 94.01, .7, 'Papa kuch nahi bole.'), ('N', 94.49, 97.7, .8, 'Agli subah, Sonu ki line ke neeche, ek aur line thi.'), ('Papa', 2.34, 4.13, .5, '"Phir bhi, badhai ho.'), ('Papa', 4.73, 5.11, 1.6, 'Papa."'),
        ('N', 98.1, 99.46, .5, 'Tabhi ek uncle guzre.'), ('Uncle', .05, 2.28, .9, '"Badhai ho Sonu! Party kab?"'), ('N', 100.08, 101.82, 1.8, 'Unhone, woh bhi nahi padha.')]),
    'biodata': ({'N': 'biodata-narrator', 'Komal': 'biodata-komal', 'Mummy': 'biodata-mummy', 'Aunty': 'biodata-aunty', 'Ladka': 'biodata-ladka', 'Customer': 'student-customer'}, {'Mummy 4.36': 1.5, 'Ladka 2': .9}, [
        ('N', .11, 3.29, .9, 'Shaadi ke biodata mein, Komal manager thi.'), ('N', 4.62, 7.74, .8, 'Asal mein, woh trial room ke bahar khadi rehti thi.'),
        ('N', 8.38, 10.8, .4, 'Din mein teen sau baar, ek hi sawaal.'), ('Komal', .06, 1.2, .6, '"Kitne kapde?"'), ('N', 11.88, 13.57, .9, 'Aur haath mein, ek token.'),
        ('N', 14.21, 16.12, .5, 'Jhooth, Mummy ne likha tha.'), ('Mummy', .03, 2.31, .4, '"Agle Itwaar, ladke wale aa rahe hain.'), ('Mummy', 2.71, 3.87, .5, 'Ladka bhi manager hai.'), ('Mummy', 4.36, 5.45, 1.0, 'Kuch mat bolna."'),
        ('N', 16.68, 22.25, .6, 'Komal Jiti AI Academy mein seekhti thi, jahan digital marketing AI ke saath sikhayi jaati hai.'), ('N', 22.86, 23.47, .5, 'Homework mila.'), ('N', 24.01, 25.54, .8, 'Kisi dukaan ka ad banao.'),
        ('N', 26.13, 27.55, .5, 'Komal ne kisi se nahi poochha.'), ('N', 28.03, 31.18, .5, 'Woh roz sunti thi, log kapde wapas kyun karte hain.'), ('Customer', 3.27, 5.45, .9, '"Kaash, ismein pocket hoti."'),
        ('N', 31.71, 33.64, .45, 'AI ne us kurte ka ad banaya.'), ('N', 34.13, 34.95, .45, 'Photo sundar thi.'), ('N', 35.39, 37.04, .8, 'Bas, pocket gayab thi.'), ('N', 37.49, 40.38, .5, 'Komal ne asli photo lagayi, aur teen shabd likhe.'), ('N', 40.9, 42.12, 1.0, '"Ismein pocket hai."'),
        ('N', 42.67, 44.32, .5, 'Kone wala kurta bikne laga.'), ('N', 44.72, 47.43, .4, 'Delivery wala ladka, ab din mein chaar baar aata.'), ('Ladka', .11, .77, .7, '"Order ready hai?"'), ('N', 48.11, 50.35, 1.0, 'Helmet, woh kabhi nahi utaarta tha.'),
        ('N', 50.87, 53.84, .5, 'Shanivaar ko, wahi ad dekh ke, ek aunty aayi.'), ('N', 54.36, 55.43, .5, 'Aakhri kurta uthaya.'), ('N', 55.95, 57.25, 1.1, 'Komal ne chehra dekha.'), ('N', 58.38, 59.46, 1.1, 'Ladke ki Mummy.'),
        ('N', 60.11, 64.36, .4, 'Komal ne kapdon ke dher ke peeche muh chhupa liya, aur moti awaaz mein poochha.'), ('Komal', 2.57, 3.59, .8, '"Kitne kapde?"'), ('N', 65.23, 66.33, .5, 'Aunty ne pehchana nahi.'), ('N', 66.84, 67.99, 1.1, 'Kurta pehen ke hi chali gayi.'),
        ('N', 68.54, 70.77, 1.0, 'Raat ko, Komal ne token gine.'), ('N', 71.79, 72.56, 1.3, 'Ek kam tha.'),
        ('N', 73.16, 73.63, .5, 'Itwaar.'), ('N', 74.2, 75.84, .6, 'Aunty, usi kurte mein aayi.'), ('Aunty', .12, 1.61, .5, '"Beta, kya karti ho?"'), ('N', 76.82, 77.46, .35, 'Mummy boli.'), ('Mummy', 7.56, 8.68, .9, '"Manager hai."'), ('N', 78.63, 80.57, .9, 'Aunty ne pocket se rumaal nikaala.'), ('N', 81.76, 82.27, 1.9, 'Kuch gira.'),
        ('N', 83.27, 84.42, .8, 'Komal ne token uthaya.'), ('Komal', 4.56, 5.43, .7, '"Yeh mera hai.'), ('Komal', 6.43, 7.65, .45, 'Main manager nahi hoon.'), ('Komal', 8.06, 9.89, 1.5, 'Trial room ke bahar khadi hoti hoon."'), ('Komal', 10.74, 13.27, 1.3, '"Aur yeh pocket wala ad bhi, mera hai."'),
        ('N', 85.44, 86.39, .7, 'Koi kuch nahi bola.'), ('N', 87.02, 89.04, .5, 'Phir ladke ne, dheere se poochha.'), ('Ladka', 2.0, 3.35, 1.7, '"Order... ready hai?"'), ('N', 90.16, 92.8, .5, 'Yeh awaaz, Komal roz sunti thi.'), ('N', 93.42, 94.65, 1.0, 'Helmet ke andar se.'),
        ('N', 95.08, 96.48, .6, 'Ladka bhi manager nahi tha.'), ('N', 96.92, 99.4, .5, 'Usne Komal ko, pehle din hi pehchaan liya tha.'), ('N', 99.84, 101.69, .9, 'Isiliye, helmet nahi utaarta tha.'), ('N', 102.11, 104.32, 1.3, 'Dono Mummy ne, ek saath chai uthayi.'),
        ('N', 104.75, 107.24, .6, 'Us raat Mummy ne khud, "Manager" kaata.'), ('Mummy', 9.93, 10.52, .5, '"Kya likhoon?"'), ('Komal', 13.95, 14.91, .8, '"Jo karti hoon."'), ('N', 108.14, 108.98, .4, 'Mummy ne likha,'), ('N', 109.26, 111.56, .7, '"Trial room mein kaam. Ads bhi banati hai."'), ('N', 112.15, 114.34, 1.1, 'Komal ne wahi line, CV mein daal di.'),
        ('N', 114.91, 115.58, .7, 'Aur rishta?'), ('N', 116.06, 118.2, .5, 'Jaate hue, ladke ne poochha tha.'), ('Ladka', 4.58, 5.48, .9, '"Phir milenge?"'), ('Komal', 15.62, 16.78, 1.8, '"Roz toh milte ho."')]),
    'sauvi': ({'N': 'sauvi-narrator', 'Kabir': 'sauvi-kabir-sung', 'Papa': 'sauvi-papa', 'Dost': 'sauvi-dost', 'Aunty': 'sauvi-aunty', 'Interviewer': 'sauvi-interviewer'}, {}, [
        ('N', 0.03, 1.9, .4, 'Kabir ne doston se kaha tha.'), ('Kabir', 0.06, 2.64, .9, '"Sauvi rejection pe, party dunga."'), ('N', 3.52, 5.0, 1.2, 'Ninyaanve ho chuki thi.'),
        ('N', 5.48, 7.56, .5, 'College khatam hue, chaudah mahine.'), ('N', 8.06, 9.62, .5, 'Naukri, ek bhi nahi.'), ('N', 10.06, 11.76, .5, 'Har email ek jaisa.'), ('N', 12.06, 14.06, .5, 'Kabir use gaane ki tarah gaata tha.'), ('Kabir', 21.14, 24.3, 1.1, '"We regret to inform you..."'),
        ('N', 14.48, 15.95, .5, 'PG mein chaar dost the.'), ('N', 16.3, 18.3, .7, 'Ek ek karke, teeno ki naukri lagi.'), ('N', 18.72, 19.7, .6, 'Gaana wahi tha.'), ('N', 20.18, 21.92, 1.1, 'Sunne wala, koi nahi.'),
        ('Papa', 0.06, 2.45, .5, '"Teen mahine ka kharcha aur bhejunga, beta.'), ('Papa', 2.92, 3.6, .4, 'Phir ghar aa ja.'), ('Papa', 3.91, 4.72, 1.2, 'Dukaan pe baith."'),
        ('N', 22.42, 24.82, 1.8, 'Us raat, Kabir ne gaana nahi gaaya.'), ('N', 26.18, 28.0, .5, 'Usne ninyaanve kaagaz dekhe.'), ('N', 28.46, 30.35, .5, 'Company alag, taareekh alag.'), ('N', 30.72, 32.25, 1.2, 'Bas, ek cheez same thi.'), ('N', 33.52, 34.48, 1.2, 'Uski CV.'),
        ('N', 35, 40.6, .8, 'Kabir ne Jiti AI Academy join ki, jahan digital marketing AI ke saath sikhayi jaati hai.'), ('N', 41.02, 43.44, .9, 'Class mein sawaal aaya, "Ab tak kya banaya hai?"'), ('Kabir', 11.12, 11.74, 1.0, '"Chai."'),
        ('N', 43.84, 46.5, .5, 'Pehla kaam, PG ke teen khaali bed.'), ('N', 46.9, 48.86, .7, 'AI ne likha, "Luxury stay."'), ('N', 49.14, 50.42, .5, 'Kabir ne kaat diya.'), ('N', 50.72, 53.95, .7, 'Likha, "Kamra chhota hai. Aunty ka dil bada."'), ('N', 54.22, 56.1, 1.0, 'Do din mein, teeno bed bhar gaye.'),
        ('N', 56.5, 57.82, .5, 'Jiti ne CV dekhi.'), ('N', 58.16, 60.02, .7, 'Woh kaam, sabse upar aaya.'), ('N', 60.36, 61.28, .5, 'Phir mock interview.'), ('N', 61.64, 63.2, .5, 'Pehle mein, Kabir chup.'), ('N', 63.48, 65.2, .5, 'Doosre mein, chup hi nahi hua.'), ('N', 65.52, 66.95, 1.0, 'Teesre mein, theek.'),
        ('N', 67.2, 70.95, .6, 'Phir academy ne, ek hiring partner ke saath interview schedule karwaya.'), ('N', 71.28, 75.4, 1.0, 'Kabir ne doston ko likha, "Cake le aao. Sau poore hone wale hain."'),
        ('Interviewer', 0.06, 1.86, 1.7, '"College ke baad, kya kiya?"'), ('Kabir', 13.04, 14.72, .6, '"Ninyaanve baar na suni, sir.'), ('Kabir', 15.46, 17.88, .7, 'Phir seekha, log haan kab bolte hain."'), ('Interviewer', 2.98, 3.32, .7, '"Kab?"'), ('Kabir', 19.24, 20.45, 1.3, '"Jab line sach ho."'),
        ('N', 75.74, 77.36, .5, 'Shaam ko, sab baithe the.'), ('N', 77.72, 80.0, 1.0, 'Cake pe likha tha, "Happy hundred."'), ('N', 80.84, 81.5, 1.3, 'Email aaya.'),
        ('Kabir', 24.91, 26.9, .5, '"We are pleased to..."'), ('Dost', 0.21, 3.36, 2.0, '"Arre, gaana galat gaa raha hai!"'),
        ('N', 81.9, 83.44, .5, 'Doosre round ka bulaawa tha.'), ('N', 83.86, 85.16, .7, 'Naukri abhi baaki thi.'), ('N', 85.62, 87.65, 1.3, 'Par sauvi na, aayi hi nahi.'),
        ('N', 88.02, 89.3, .6, 'Ab cake ka kya karein?'), ('N', 89.58, 92.7, 1.0, 'Aunty ne chammach uthaya, aur dono zero kha gayi.'), ('Aunty', 0.06, 1.36, 1.6, '"Pehli haan."')]),
}

# (share kept of a normal pause, speed): these two takes ran to 2:33 and 2:41; the big silences (1.3 s and more) keep 85%
TIGHT = {'badhai-ho': (.68, 1.05), 'biodata': (.62, 1.05)}

# pitch (1 = as recorded). Komal's put-on deep voice was only 5% deeper than her own; Papa was higher than his son; the boy's first line was nearly twice his soft one,
# so nobody could know the voice again under the helmet
PITCH = {'Komal 2.57': .74, 'Papa 0.11': .8, 'Papa 2.34': .8, 'Papa 4.73': .8, 'Ladka 0.11': .8}  # formant=preserved keeps the person's own mouth sound; without it the lines sounded like slowed tape
CLEAN = {'Komal 2.57', 'Papa 2.34', 'Papa 4.73'}  # the longer window measured clearer on these, rougher on the two short ones


def main(film):
    takes, level, lines = FILMS[film]; snd = {}; keep, speed = TIGHT.get(film, (1, 1))
    loud = lambda y: np.sqrt(np.mean(y[np.abs(y) > .02] ** 2))
    for who, f in takes.items():
        snd[who] = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', str(A / f'{f}.mp3'), '-ac', '1', '-ar', str(R), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, 'f4')
    aim = loud(snd['N']); out, at, where = [], 0, []
    for who, a, b, gap, words in lines:
        if keep < 1:
            gap = max(.22, gap * (.85 if gap >= 1.3 else keep))
        x = snd[who]; i, j = max(0, int((a - .05) * R)), min(len(x), int((b + .12) * R)); y = x[i:j].copy()
        if f'{who} {a:g}' in PITCH:
            z = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(R), '-ac', '1', '-i', '-', '-af', f"apad=pad_dur=0.3,rubberband=pitch={PITCH[f'{who} {a:g}']}:formant=preserved" + (':pitchq=quality:window=long' if f'{who} {a:g}' in CLEAN else ''), '-f', 'f32le', '-'], input=y.tobytes(), capture_output=True, check=True).stdout, 'f4')
            y = z[:len(y)].copy(); assert len(y) == j - i
        if who != 'N':   # every line of the others sits at the narrator's level; shouts and whispers move from there
            y *= min(aim / loud(y) * level.get(f'{who} {a:g}', 1), .95 / np.abs(y).max())
        k = 700; y[:k] *= np.linspace(0, 1, k); y[-k:] *= np.linspace(1, 0, k)
        where.append([round((at + a * R - i) / R / speed, 3), round((at + b * R - i) / R / speed, 3), who, a, words])
        y = np.concatenate([y, np.zeros(max(0, int((gap - .17) * R)), 'f4')]); out.append(y); at += len(y)
    assert all(p[1] <= q[0] for p, q in zip(where, where[1:])), 'lines overlap'
    out = np.concatenate(out)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(R), '-ac', '1', '-i', '-', '-af', f'atempo={speed},loudnorm=I=-16:TP=-1.5', '-ar', str(R), '-b:a', '192k', str(A / f'{film}-voice.mp3')], input=out.tobytes(), check=True)
    (A / f'{film}-map.json').write_text('[\n' + ',\n'.join(json.dumps(w, ensure_ascii=False) for w in where) + '\n]\n')
    print(f'{film}: {len(out) / R / speed:.1f} s, {len(lines)} lines')


if __name__ == '__main__':
    for film in sys.argv[1:] or FILMS:
        main(film)
