# Calm music for one clip, with soft cues in step with the picture.
#   python3 sound.py <clip> <intro> <active> <total> <out.wav>
# The music is made here from scratch (slow chords, a few distant bell notes, a long reverb), so there is nothing
# to license. Cue notes are taken from the same key, so they sit inside the music instead of on top of it.
import sys, wave
import numpy as np
clip, intro, active, total, out = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]), float(sys.argv[4]), sys.argv[5]
SR = 44100
n = int(total * SR)
t = np.arange(n) / SR
rng = np.random.default_rng({'breath': 11, 'moon': 23, 'hug': 37, '478': 53, 'ground': 71}[clip])
dry = np.zeros((2, n))      # goes through the reverb
cues = np.zeros((2, n))     # mostly direct, a little reverb

def place(buf, at, sig, pan=0.0):
    i = int(at * SR)
    if i >= n or i < 0: return
    j = min(n, i + len(sig)); s = sig[: j - i]
    buf[0, i:j] += s * np.sqrt((1 - pan) / 2); buf[1, i:j] += s * np.sqrt((1 + pan) / 2)

# ---- slow chords: C major 9, A minor 9, F major 9, G with a sixth; eight seconds each, melting into one another ----
CHORDS = [
    [65.41, 130.81, 196.00, 329.63, 493.88, 587.33],
    [55.00, 110.00, 220.00, 329.63, 392.00, 523.25],
    [43.65, 87.31, 174.61, 261.63, 440.00, 659.25],
    [49.00, 98.00, 196.00, 293.66, 440.00, 659.25],
]
STEP, RAMP = 8.0, 3.5
k = 0
while k * STEP - RAMP / 2 < total:
    start = k * STEP - RAMP / 2
    x = t - start
    env = np.where(x < 0, 0, np.where(x < RAMP, np.sin(np.pi / 2 * x / RAMP) ** 2, np.where(x < STEP, 1, np.where(x < STEP + RAMP, np.cos(np.pi / 2 * (x - STEP) / RAMP) ** 2, 0))))
    for v, f in enumerate(CHORDS[k % 4]):
        level = 0.50 if f < 70 else 0.34 if f < 150 else 0.24 if f < 260 else 0.16 if f < 400 else 0.085
        d = 0.0016
        ph = rng.uniform(0, 2 * np.pi, 3)
        voice = 0.5 * (np.sin(2 * np.pi * f * (1 + d) * t + ph[0]) + np.sin(2 * np.pi * f * (1 - d) * t + ph[1]))
        voice *= 1 + 0.18 * np.sin(2 * np.pi * rng.uniform(0.07, 0.16) * t + ph[2])
        pan = 0 if f < 150 else rng.uniform(-0.5, 0.5)
        sig = level * env * voice
        dry[0] += sig * np.sqrt((1 - pan) / 2); dry[1] += sig * np.sqrt((1 + pan) / 2)
    k += 1

# ---- a few distant bell notes from the same scale ----
SCALE = [523.25, 587.33, 659.25, 783.99, 880.00, 1046.50]
at = 2.2
while at < total - 3:
    f = SCALE[rng.integers(len(SCALE))]
    x = np.arange(int(3.2 * SR)) / SR
    note = rng.uniform(0.05, 0.085) * np.minimum(x / 0.02, 1) * np.exp(-x / 0.9) * (np.sin(2 * np.pi * f * x) + 0.18 * np.sin(2 * np.pi * 2 * f * x) * np.exp(-x / 0.3))
    place(dry, at, note, rng.uniform(-0.6, 0.6))
    at += rng.uniform(2.6, 4.4)

# ---- cues, in step with the picture ----
def swell(f0, f1, dur, peak):          # a soft rising or falling tone that follows a breath
    x = np.arange(int(dur * SR)) / SR
    f = f0 * (f1 / f0) ** (x / dur)
    env = np.sin(np.pi * x / dur) ** 1.5
    ph = 2 * np.pi * np.cumsum(f) / SR
    return peak * env * (np.sin(ph) + 0.12 * np.sin(2 * ph))

def soft(freq, peak):                  # a round, mallet-like note
    x = np.arange(int(1.4 * SR)) / SR
    return peak * np.minimum(x / 0.03, 1) * np.exp(-x / 0.38) * (np.sin(2 * np.pi * freq * x) + 0.2 * np.sin(2 * np.pi * 2 * freq * x) * np.exp(-x / 0.12))

if clip == 'breath':
    for c in range(int(active // 10)):
        base = intro + c * 10
        place(cues, base, swell(196.00, 261.63, 4.0, 0.10))        # breathe in: rising, G to C
        place(cues, base + 4, swell(261.63, 196.00, 6.0, 0.10))    # breathe out: falling, and longer
elif clip == '478':
    for c in range(int(active // 19)):
        base = intro + c * 19
        place(cues, base, swell(196.00, 261.63, 4.0, 0.10))        # in for four: rising
        place(cues, base + 11, swell(261.63, 174.61, 8.0, 0.10))   # out for eight: a long fall
elif clip == 'ground':
    for i, f in enumerate([392.00, 329.63, 293.66, 261.63, 196.00]):   # one settling note as each sense begins
        place(cues, intro + i * 5.5 + 0.1, soft(f, 0.17))
else:
    for i in range(int(active)):                                   # one note a second: right, left, right, left
        right = i % 2 == 0
        place(cues, intro + 0.5 + i, soft(392.00 if right else 329.63, 0.17), 0.8 if right else -0.8)

def sea_noise(seed):
    g = np.random.default_rng(seed)
    spec = np.fft.rfft(g.standard_normal(n))
    f = np.fft.rfftfreq(n, 1 / SR)
    shape = 1 / np.sqrt(np.maximum(f, 20)) * (1 / (1 + (f / 2600) ** 4)) * (1 - np.exp(-(f / 180) ** 2))
    x = np.fft.irfft(spec * shape, n)
    return x / np.max(np.abs(x))

if clip == 'breath':
    u = t - intro
    into = np.mod(u, 10)
    env = np.where((u < 0) | (u >= active), 0.25, np.where(into < 4, 0.25 + 0.75 * np.sin(np.pi / 2 * into / 4) ** 2, 0.25 + 0.75 * np.cos(np.pi / 2 * (into - 4) / 6) ** 2))
elif clip == '478':
    u = t - intro
    into = np.mod(u, 19)
    env = np.where((u < 0) | (u >= active), 0.25, np.where(into < 4, 0.25 + 0.75 * np.sin(np.pi / 2 * into / 4) ** 2, np.where(into < 11, 1.0, 0.25 + 0.75 * np.cos(np.pi / 2 * (into - 11) / 8) ** 2)))
else:
    env = 0.45 + 0.55 * np.sin(np.pi * t / 9.0) ** 2
k = int(0.6 * SR)                                   # smooth the swell (running mean, done by running sums)
pad = np.concatenate([np.full(k // 2, env[0]), env, np.full(k - k // 2, env[-1])])
c = np.cumsum(pad); env = (c[k:] - c[:-k]) / k
sea = np.stack([sea_noise(301), sea_noise(302)]) * env * 0.24

# ---- reverb: a long, dark tail ----
def reverb(sig, seed, seconds=3.4, decay=1.05):
    m = int(seconds * SR)
    g = np.random.default_rng(seed)
    ir = g.standard_normal(m) * np.exp(-np.arange(m) / SR / decay)
    ir = np.convolve(ir, np.ones(40) / 40, mode='same')          # take the brightness off the tail
    ir[: int(0.012 * SR)] = 0
    ir /= np.sqrt(np.sum(ir ** 2))
    size = 1 << int(np.ceil(np.log2(len(sig) + m)))
    return np.fft.irfft(np.fft.rfft(sig, size) * np.fft.rfft(ir, size), size)[: len(sig)]

music = np.stack([0.55 * dry[c] + 0.55 * reverb(dry[c], 100 + c) for c in range(2)])
music *= 0.36 / np.max(np.abs(music))
cue = np.stack([cues[c] + 0.35 * reverb(cues[c], 200 + c, 2.2, 0.7) for c in range(2)])
mix = music + cue + sea
fade = np.clip(np.minimum(t / 1.5, (total - t) / 2.5), 0, 1) ** 1.5
mix *= fade
peak = np.max(np.abs(mix))
if peak > 0.89: mix *= 0.89 / peak
rms = lambda a: 20 * np.log10(np.sqrt(np.mean(a ** 2)) + 1e-12)
print(f'  sea {rms(sea * fade):.1f} dB'); print(f'{clip}: peak {20 * np.log10(np.max(np.abs(mix))):.1f} dBFS, level {rms(mix):.1f} dB, music {rms(music * fade):.1f} dB, cues {rms(cue * fade):.1f} dB')
with wave.open(out, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((mix.T * 32767).astype('<i2').tobytes())
