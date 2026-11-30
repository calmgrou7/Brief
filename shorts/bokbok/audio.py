"""복복상담소 캐릭터 쇼츠용 오리지널 사운드 (저작권 걱정 없음): 본편 28초 + 엔딩 7초.
사용법: python3 audio.py out.wav
구성: 오르골 자장가 멜로디 + 부드러운 패드, 방울 소리(고양이), 문 종소리, 상담사 등장음(오행마다 다른 음), 기운 구슬, 찻물, 책장 넘기기, 엔딩 차임
"""
import sys, wave
import numpy as np

SR = 44100
MAIN, END = 28.0, 7.0
TOTAL = MAIN + END
n = int(TOTAL * SR)
L = np.zeros(n); R = np.zeros(n)
rng = np.random.default_rng(12)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def tt(sec): return np.arange(int(sec * SR)) / SR
def env(Ln, a=.01, r=.2):
    e = np.ones(Ln); ai = max(1, min(int(a * SR), Ln)); ri = max(1, min(int(r * SR), Ln))
    e[:ai] = np.linspace(0, 1, ai); e[-ri:] *= np.linspace(1, 0, ri); return e
def put(sig, at, g, pan=0.0):
    i = int(at * SR)
    if i >= n or i < 0: return
    sig = sig[: n - i]; L[i:i + len(sig)] += sig * g * (1 - pan) ** .5; R[i:i + len(sig)] += sig * g * (1 + pan) ** .5
def lowpass(x, k):
    y = np.empty_like(x); acc = 0.0
    for i in range(len(x)): acc += k * (x[i] - acc); y[i] = acc
    return y
def musicbox(f, sec=1.6):
    x = tt(sec); return (np.sin(2*np.pi*f*x) + .5*np.sin(2*np.pi*3*f*x)*np.exp(-x*7) + .25*np.sin(2*np.pi*5.04*f*x)*np.exp(-x*12)) * np.exp(-x*2.6) * env(len(x), .002, .05)
def bell(f, sec, d=4): x = tt(sec); return (np.sin(2*np.pi*f*x) + .3*np.sin(2*np.pi*2.76*f*x)*np.exp(-x*8)) * np.exp(-x*d) * env(len(x), .002, .03)
def pad(f, sec, a=1.0, r=1.4):
    x = tt(sec); return sum(np.sin(2*np.pi*f*d*x + k) for k, d in enumerate([1, 1.003, .997])) / 3 * env(len(x), a, r)
def jingle(at, g=.06):
    for i in range(5): put(bell(2900 + (i % 2) * 400, .25, 14), at + i * .055, g, (-.2 + i * .1))

# 3/4 박자 자장가 (C장조), 박 = 0.45초
beat = .45
prog = [[48, 55, 64], [45, 52, 60], [41, 48, 57], [43, 50, 59]]   # C Am F G
mel = [76, 79, 81, 79, 76, 74, 72, 74, 76, 79, 77, 76, 74, 72, 71, 72]
t0 = 0.0; b = 0; mi = 0
while t0 < MAIN - .3:
    ch = prog[b % 4]
    put(pad(hz(ch[0]), beat * 3 + 1.0, .3, 1.0), t0, .06)
    for k in range(3):
        at = t0 + k * beat
        if at >= MAIN - .3: break
        put(musicbox(hz(ch[1 + (k % 2)] + 12), 1.0), at, .04, -.25)
        if k != 1:
            put(musicbox(hz(mel[mi % len(mel)]), 1.8), at, .085, .2); mi += 1
    t0 += beat * 3; b += 1

# ---------- 효과음 ----------
jingle(1.15); jingle(2.4, .04)                                             # 고양이 방울
for a in [3.2, 6.2, 14.2, 17.4, 20.8, 24.4]:                                # 장면 전환
    Ln = int(.4 * SR); put(lowpass(rng.uniform(-1, 1, Ln), .07) * np.sin(np.linspace(0, np.pi, Ln)), a - .2, .25)
for i, f in enumerate([1568, 1319, 1047]): put(bell(f, 1.5, 2.5), 4.55 + i * .16, .09)   # 문 종소리
x = tt(.6); put(lowpass(rng.uniform(-1, 1, len(x)), .03) * np.sin(np.pi * np.linspace(0, 1, len(x))), 4.5, .3)  # 문 삐걱
for i, m in enumerate([67, 69, 72, 74, 76]):                                # 상담사 등장 (오행마다 다른 음)
    at = 6.6 + i * 1.52; put(bell(hz(m + 12), 1.2, 3.5), at + .05, .09); put(bell(hz(m + 24), .6, 6), at + .15, .04)
    Ln = int(.25 * SR); put(lowpass(rng.uniform(-1, 1, Ln), .2) * np.sin(np.linspace(0, np.pi, Ln))**2, at - .05, .15)
for i in range(5): put(bell(hz([84, 86, 88, 91, 93][i]), 1.4, 3), 15.2 + i * .2, .07, (-.4 + i * .2))   # 기운 구슬
Ln = int(1.6 * SR); pour = lowpass(rng.uniform(-1, 1, Ln), .05) * (1 + .3*np.sin(2*np.pi*6*tt(1.6))) * env(Ln, .1, .4)
put(pour, 17.8, .35)                                                        # 찻물
for k in range(3):                                                          # 책장 넘기기
    Ln = int(.3 * SR); put(lowpass(rng.uniform(-1, 1, Ln), .4) * np.exp(-tt(.3) * 10), 21.4 + k * 1.0, .25)
for i in range(8): put(bell(hz(88 + (i * 3) % 12), .6, 6), 21.6 + i * .32, .03, (-.5 + (i % 5) * .25))
for i in range(5): put(bell(2000 + i * 60, .07, 45), 25.4 + i * .16, .05)   # 타이핑
jingle(26.6, .05)

E = MAIN
fe = int((MAIN - .5) * SR), int(MAIN * SR)
for ch in (L, R): ch[fe[0]:fe[1]] *= np.linspace(1, .4, fe[1] - fe[0])
put(bell(hz(72), .6, 6), E + .05, .07, -.3); put(bell(hz(76), .6, 6), E + .17, .07, .3)
for i, m in enumerate([72, 76, 79, 84]): put(bell(hz(m), 2.5, 1.4), E + 1.6 + i * .09, .12)
for i, m in enumerate([48, 55, 60, 64]): put(pad(hz(m), 5.0, 1.0, 2.0), E + 1.5, .04)

mx = max(np.abs(L).max(), np.abs(R).max())
st = (np.stack([L, R], 1) / mx * .8 * 32767).astype(np.int16)
with wave.open(sys.argv[1] if len(sys.argv) > 1 else "audio.wav", "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(st.tobytes())
print("audio", TOTAL, "s")
