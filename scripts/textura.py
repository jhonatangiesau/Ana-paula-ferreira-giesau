"""
Textura de fundo de estúdio pintado à mão (nuvens de tinta + pinceladas).
Usada por fundo-marca.py nos retratos e, rodando este arquivo, gera a versão
que se repete sem emenda nas seções escuras do site: assets/img/textura.webp

Uso (na raiz):  python scripts/textura.py
"""
from pathlib import Path
import numpy as np
from PIL import Image


def _ruido(h, w, corte, semente, esticar=1.0, angulo=0.0):
    """Ruído suave e periódico. corte = tamanho das manchas, em fração da largura."""
    fy = np.fft.fftfreq(h)[:, None] * h
    fx = np.fft.rfftfreq(w)[None, :] * w
    k = h / w
    u = (fx * np.cos(angulo) + fy / k * np.sin(angulo)) * esticar
    v = -fx * np.sin(angulo) + fy / k * np.cos(angulo)
    filtro = np.exp(-0.5 * (u * u + v * v) * (corte * 2.2) ** 2)
    bruto = np.random.default_rng(semente).standard_normal((h, w))
    n = np.fft.irfft2(np.fft.rfft2(bruto) * filtro, s=(h, w))
    n -= n.mean()
    return n / n.std()


def pintura(h, w, semente=7):
    """Mapa com média 0 e desvio próximo de 1: claro > 0, escuro < 0."""
    nuvens = _ruido(h, w, 0.13, semente) + 0.7 * _ruido(h, w, 0.055, semente + 1)
    pincel = sum(_ruido(h, w, 0.016, semente + 2 + i, esticar=3.6, angulo=a)
                 for i, a in enumerate((0.5, 1.15, 2.2, 2.75)))
    # as pinceladas aparecem mais em algumas áreas do que em outras
    presenca = np.clip(0.65 + 0.4 * _ruido(h, w, 0.09, semente + 9), 0.1, 1.5)
    t = 0.8 * nuvens + 0.26 * pincel * presenca
    return np.clip(t / t.std(), -2.6, 2.6)


if __name__ == "__main__":
    n = 400  # pequena de propósito: o navegador amplia e suaviza
    t = pintura(n, n, 21)
    # claros viram branco translúcido e escuros viram preto translúcido:
    # funciona sobre qualquer cor de fundo
    alfa = np.where(t > 0, t * 0.036, -t * 0.12)
    img = np.zeros((n, n, 4), "uint8")
    img[..., :3] = np.where(t > 0, 255, 0)[..., None]
    img[..., :3][t > 0] = (255, 214, 190)
    img[..., :3][t <= 0] = (24, 4, 6)
    img[..., 3] = (np.clip(alfa, 0, 0.4) * 255).round()
    destino = Path(__file__).resolve().parent.parent / "assets/img/textura.webp"
    Image.fromarray(img, "RGBA").save(destino, quality=40, alpha_quality=100, method=6)
    print(f"ok  textura.webp ({destino.stat().st_size // 1024} KB)")
