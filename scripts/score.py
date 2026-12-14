"""Render the site audio. Pass the upstream-sfx directory as argv[1].
Requires numpy, scipy and ffmpeg with libmp3lame. No synthesis at page load.
"""
from pathlib import Path
import re
import subprocess
import sys

import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt

dest = Path('public/assets/audio')
dest.mkdir(parents=True, exist_ok=True)
rate = 48000
beat = 32000  # 90 bpm
length = 32 * beat
rng = np.random.default_rng(785)


def encode(name, x, bitrate):
    command = ['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(rate),
               '-ac', str(1 if x.ndim == 1 else 2), '-i', '-', '-c:a', 'libmp3lame',
               '-b:a', bitrate, '-write_xing', '1', str(dest / (name+'.mp3'))]
    subprocess.run(command, input=x.astype('<f4').tobytes(), check=True)


def band(x, hz, kind='lowpass'):
    return sosfilt(butter(2, hz, fs=rate, btype=kind, output='sos'), x, axis=0)


# Public domain recordings. Source onsets in seconds from the upstream score.
for name, source, at, duration in [
    ('slap-1', 'pages', 13.84, .24), ('slap-2', 'pages', 25.97, .29),
    ('slap-3', 'pages', 23.28, .32), ('tear-pinch', 'tape', 9.09, .13),
    ('tear-rip', 'tape', 2.99, .45), ('snip', 'scissors', 1.02, .24),
    ('crumple', 'crumple', 2.89, .42)
]:
    sr, raw = wavfile.read(Path(sys.argv[1]) / (source+'.wav'))
    assert sr == rate and raw.ndim == 1
    x = band(raw[round((at-.012)*rate):round((at+duration)*rate)].astype(float), 85, 'highpass')
    x[:96] *= np.linspace(0, 1, 96)
    fade = int(rate*duration*.32)
    x[-fade:] *= np.linspace(1, 0, fade)**2
    encode(name, .78*x/abs(x).max(), '96k')

bus = np.zeros((length, 2))


def place(at, wave, volume, pan=0):
    # Wrap release tails back into bar one without moving the downbeat.
    idx = (round(at*beat) + np.arange(len(wave))) % length
    bus[idx] += wave[:, None] * volume * np.sqrt([1-pan, 1+pan])


def key(at, pitch, duration, gain, pan=0, bass=False):
    t = np.arange(int(rate*(duration+.42)))/rate
    f = 440*2**((pitch-69)/12)
    phase = 2*np.pi*f*t
    if bass:
        wave = np.sin(phase)+.35*np.sin(phase*2)*np.exp(-4*t)+.18*np.sin(phase*3)*np.exp(-8*t)
        decay = 1.55
    else:
        # Detuned piano unisons, a short hammer strike and inharmonic upper partials.
        wave = np.sin(phase)*.64 + np.sin(phase*1.0017)*.36
        for i, a in enumerate([.48,.26,.12,.08,.04],2):
            wave += a*np.sin(phase*i*(1+i*i*.00015))*np.exp(-t*i*.91)
        wave += .07*band(rng.normal(size=len(t)),3300)*np.exp(-70*t)
        decay = 1.85
    envelope=(1-np.exp(-t*210))*np.exp(-decay*t-17*np.maximum(0,t-duration))
    place(at,wave*envelope,gain,pan)


# Fmaj9, Dm9, Gm9, C13, Am7, D7b9, Gm9, C13
changes = [(41,[57,60,64,67]),(38,[53,57,60,64]),(43,[58,62,65,69]),(36,[52,58,62,69]),
           (45,[55,60,64,67]),(38,[54,60,63,69]),(43,[53,58,62,69]),(36,[52,58,62,69])]
for bar,(root,chord) in enumerate(changes):
    b=4*bar
    for off,gain,gate in [(0,.084,1.3),(1.59,.048,.34),(2.61 if bar%2 else 3.05,.059,.48)]:
        for i,n in enumerate(chord):
            key(b+off+i*.014,n,gate,gain*rng.uniform(.8,1.1),i*.18-.34)
    for off,n,gate in [(0,root,.92),(1.61,root+7,.26),(2.08,root,.56),(3.59,changes[(bar+1)%8][0]-1,.21)]:
        key(b+off,n,gate,.182 if off==0 else .13,bass=True)
    t=np.arange(rate//3)/rate
    for off in ([0,1.61,2.57] if bar%2 else [0,2.04,2.78]):
        kick=np.sin(2*np.pi*(49*t+2.1*(1-np.exp(-46*t))))*np.exp(-16*t)
        place(b+off,kick,.33 if not off else .23)
    for off in [1.04,3.04]:
        snare=band(rng.normal(size=len(t)),[640,5400],'bandpass')*np.exp(-24*t)
        place(b+off,snare+.31*np.sin(2*np.pi*187*t)*np.exp(-30*t),.14,-.1)
    for i in range(8):
        hi=band(rng.normal(size=len(t)),[5300,10500],'bandpass')
        place(b+i*.5+(i%2)*.084,hi*np.exp(-t*(62 if i!=7 else 26)),.038 if i%2 else .058,.27)

for at,n,gate in [(1.57,72,.2),(2,76,.4),(2.66,74,.2),(3,72,.55),(5.56,69,.22),
                  (6,67,.39),(8.6,65,.17),(9,69,.45),(10.55,72,.44),(11.59,74,.18),
                  (13,72,.8),(16.59,76,.25),(17,79,.35),(17.6,76,.21),(18,72,.68),
                  (21,69,.3),(21.6,67,.23),(22,66,.42),(24,65,.7),(25.6,69,.23),
                  (26,72,.28),(26.6,74,.34),(29,72,.4),(30.6,67,.3),(31,64,.35)]:
    key(at,n,gate,.085,.2)
for delay,g in [(.033,.095),(.059,.072),(.139,.05),(.31,.046)]:
    bus += g*np.roll(bus[:,::-1],round(rate*delay),axis=0)
bus += rng.normal(0,.0019,bus.shape)
for i in range(270):
    t=np.arange(132)/rate
    place(rng.uniform(0,32),rng.normal(size=len(t))*np.exp(-t*1870),rng.uniform(.004,.028),rng.uniform(-.8,.8))
# Process a warm-up pass so the filter state is cyclic too.
mix=band(np.tile(np.tanh(bus*1.48),(2,1)),7900)[length:]
# Rotate to a quiet common zero crossing within 20 ms of the downbeat.
idx=length-960+np.argmin(np.max(abs(mix[-960:]),axis=1))
mix=np.roll(mix,-idx,axis=0)
mix[:48]*=np.linspace(0,1,48)[:,None]
mix[-48:]*=np.linspace(1,0,48)[:,None]
name='bgm-lofi-90bpm'
for i in range(2):
    encode(name,mix,'128k')
    result=subprocess.run(['ffmpeg','-i',str(dest/(name+'.mp3')),'-af','ebur128=peak=true','-f','null','-'],
                          capture_output=True, text=True, check=True).stderr
    measured=float(re.findall(r'I:\s+(-?[\d.]+) LUFS',result)[-1])
    mix*=10**((-18-measured)/20)
print(result.split('Summary:')[-1])
