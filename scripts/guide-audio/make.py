# Builds the spoken guide and the music of the box breathing exercise (src/assets/audio/).
#   python3 scripts/guide-audio/make.py <folder with ar-woman.mp3 and en-woman.mp3>
# The two takes were spoken with ElevenLabs (model eleven_v4; Arabic: Leen, English: Kristen), one line after another.
# This cuts them at the silences and places each line on the exercise's own clock, four seconds a step. The music comes
# from scripts/clips/music.py, made from scratch, so there is nothing to license. Voice and music are separate files so
# that each can be switched off. Prints the numbers that src/lib/guided.ts needs. Needs numpy and ffmpeg.
import os, re, subprocess, sys
import numpy as np

SR, STEP, ROUNDS = 44100, 4, 15          # 15 rounds of 16 seconds: the exercise's four minutes
MUSIC_LEAD, TAIL = 20, 14                # seconds of music before the first breath, and after the last
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '../../src/assets/audio')
TAKES = sys.argv[1]

# Where each line sits in its take: start, end and, for "One last time, breathe in", where "breathe in" begins.
# Order: welcome, four rounds of (in, hold, out, rest), closing words.
LINES = {
    'ar': [(0, 17.48), (19.06, 20.54), (22.14, 23.73), (24.44, 26.0), (26.59, 27.67), (29.25, 29.98), (31.59, 32.69), (33.28, 34.03), (34.51, 35.27),
           (35.87, 37.14), (37.70, 39.39), (39.93, 42.49), (42.98, 43.75), (44.26, 46.18, 45.6), (47.62, 48.78), (49.27, 50.72), (51.13, 51.87), (52.38, 99)],
    'en': [(0, 15.65), (17.45, 19.65), (20.94, 22.68), (23.9, 25.82), (26.57, 27.42), (28.62, 29.47), (30.62, 31.19), (32.42, 33.32), (34.26, 34.82),
           (35.92, 37.67), (38.77, 40.63), (41.82, 44.19), (45.11, 45.66), (46.76, 48.95, 48.24), (50.04, 51.76), (52.92, 54.8), (55.63, 56.47), (57.56, 99)],
}


def encode(x, name, rate):
    raw = np.atleast_2d(x).T.astype(np.float32).tobytes()
    ch = str(np.atleast_2d(x).shape[0])
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', ch, '-i', '-', '-map_metadata', '-1', '-b:a', rate, f'{OUT}/{name}'], input=raw, check=True)


def voice(lang):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{TAKES}/{lang}-woman.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    x = np.frombuffer(raw, np.float32).astype(float)
    x *= 0.08 / np.sqrt(np.mean(x[np.abs(x) > 0.01] ** 2))
    lines = LINES[lang]
    out = np.zeros(int((30 + ROUNDS * 4 * STEP + TAIL) * SR))

    def put(line, at):
        a, b = max(0, int((line[0] - 0.05) * SR)), min(len(x), int((line[1] + 0.2) * SR))
        c = x[a:b].copy()
        up, down = int(0.03 * SR), int(0.15 * SR)
        c[:up] *= np.linspace(0, 1, up)
        c[-down:] *= np.linspace(1, 0, down)
        i = max(0, int(at * SR) - (int(line[0] * SR) - a))
        out[i:i + len(c)] += c
        return (i + len(c)) / SR

    lead = round(put(lines[0], 0.4) + 1.2, 2)
    for r in range(ROUNDS):
        which = 3 if r == ROUNDS - 1 else r % 3      # the first three rounds take turns; "one last time" comes last
        for s in range(4):
            line, at = lines[1 + which * 4 + s], lead + STEP * (r * 4 + s)
            assert put(line, at - (line[2] - line[0] if len(line) > 2 else 0)) < at + STEP
    end = put(lines[17], lead + ROUNDS * 4 * STEP + 1)
    encode(out[: int((end + 0.3) * SR)], f'box-voice-{lang}.mp3', '64k')
    print(f'{lang}: lead {lead}, words end {end - lead:.1f}s after the first breath')


def music():
    src = open(f'{HERE}/../clips/music.py').read()
    chords = src[: src.index('# ---- cues, in step')]
    reverb = src[src.index('def reverb('): src.index('music = np.stack')]
    # Chords change every eight seconds; start early enough that they change on the breaths in and out.
    off = (8 - MUSIC_LEAD % 8) % 8
    total = MUSIC_LEAD + ROUNDS * 4 * STEP + TAIL
    argv, sys.argv = sys.argv, ['', 'breath', '0', '0', str(total + off + 1), '']
    env = {}
    exec(chords + reverb, env)
    sys.argv = argv
    m = np.stack([0.55 * env['dry'][c] + 0.55 * env['reverb'](env['dry'][c], 100 + c) for c in range(2)])[:, off * SR:][:, : total * SR]
    t = np.arange(m.shape[1]) / SR - MUSIC_LEAD      # 0 = first breath
    last = ROUNDS * 4 * STEP
    m *= np.interp(t, [-MUSIC_LEAD, 4 - MUSIC_LEAD, -4, 1, last + 4, last + TAIL - 0.5], [0, 0.4, 0.4, 1, 1, 0]) ** 1.3
    body = m[:, (t > 1) & (t < last)]
    m *= 10 ** (-33 / 20) / np.sqrt(np.mean(body ** 2))
    encode(m, 'box-music.mp3', '64k')
    print(f'music: lead {MUSIC_LEAD}, peak {np.abs(m).max():.2f}')


os.makedirs(OUT, exist_ok=True)
voice('ar'); voice('en'); music()
