"""
Textura delicada das áreas em vinho: trama fina de linho + linhas orgânicas
concêntricas (ondas na água / anéis de uma árvore: a história em volta da pessoa).

- fundo-marca.py usa aneis() e nuvens() atrás dos retratos
- rodando este arquivo, gera assets/img/linho.webp e assets/img/ondas.svg

Uso (na raiz):  python scripts/textura.py
"""
from pathlib import Path
import numpy as np
from PIL import Image


def aneis(quantos=16, pontos=90, passo=1.0, semente=4):
    """Curvas fechadas em torno de (0, 0); o desenho muda aos poucos de uma para outra."""
    rng = np.random.default_rng(semente)
    ang = np.linspace(0, 2 * np.pi, pontos, endpoint=False)
    ondas = [(k, a, rng.uniform(0, 6.28), rng.uniform(-0.09, 0.09))
             for k, a in ((1, 0.05), (2, 0.075), (3, 0.05), (5, 0.018))]
    curvas = []
    for i in range(1, quantos + 1):
        raio = passo * i * (1 + 0.012 * i)
        r = raio * (1 + sum(a * np.sin(k * ang + f + giro * i) for k, a, f, giro in ondas))
        curvas.append(np.c_[r * np.cos(ang), r * np.sin(ang)])
    return curvas


def nuvens(h, w, semente=7):
    """Variação de luz muito ampla e suave, média 0 e desvio 1."""
    pequeno = np.random.default_rng(semente).standard_normal((7, 5))
    m = np.asarray(Image.fromarray(pequeno).resize((w, h), Image.BICUBIC), float)
    return (m - m.mean()) / m.std()


def linho(n=240, semente=5):
    """Trama fina e irregular que se repete sem emenda."""
    rng = np.random.default_rng(semente)

    def fios():
        bruto = rng.standard_normal((n, n))
        f = np.fft.fft2(bruto)
        fy = np.abs(np.fft.fftfreq(n))[:, None]
        fx = np.abs(np.fft.fftfreq(n))[None, :]
        # fios longos no eixo x, finos no eixo y
        g = np.fft.ifft2(f * np.exp(-(fx / 0.012) ** 2) * np.exp(-((fy - 0.24) / 0.10) ** 2)).real
        return g / g.std()

    t = fios() + fios().T
    return t / t.std()


if __name__ == "__main__":
    pasta = Path(__file__).resolve().parent.parent / "assets/img"
    t = np.clip(linho(), -2.5, 2.5)
    img = np.zeros((*t.shape, 4), "uint8")
    img[..., :3] = np.where(t[..., None] > 0, (255, 222, 205), (30, 6, 8))
    img[..., 3] = (np.where(t > 0, t * 0.022, -t * 0.05) * 255).round()
    Image.fromarray(img, "RGBA").save(pasta / "linho.webp", quality=30, alpha_quality=30, method=6)

    def caminho(c):
        # curva suave (Catmull-Rom → Bézier)
        n = len(c)
        d = f"M{c[0][0]:.0f} {c[0][1]:.0f}"
        for i in range(n):
            p0, p1, p2, p3 = c[i - 1], c[i], c[(i + 1) % n], c[(i + 2) % n]
            a, b = p1 + (p2 - p0) / 6, p2 - (p3 - p1) / 6
            d += f"C{a[0]:.0f} {a[1]:.0f} {b[0]:.0f} {b[1]:.0f} {p2[0]:.0f} {p2[1]:.0f}"
        return d + "Z"

    curvas = aneis(17, 22, 46)
    linhas = "".join(f'<path d="{caminho(c)}" opacity="{1 - 0.045 * i:.2f}"/>' for i, c in enumerate(curvas))
    (pasta / "ondas.svg").write_text(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1000 -1000 2000 2000" width="2000" height="2000">'
        f'<g fill="none" stroke="#F6CDBB" stroke-opacity=".2" stroke-width="1.6">{linhas}</g></svg>\n')
    for f in ("linho.webp", "ondas.svg"):
        print(f"ok  {f} ({(pasta / f).stat().st_size / 1024:.0f} KB)")
