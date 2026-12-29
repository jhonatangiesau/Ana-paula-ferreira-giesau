"""
Troca o fundo cinza de estúdio dos retratos pela cor da marca (#7A2B2D).
Só o fundo é alterado: pele, cabelo e roupa ficam como na foto original.

Lê  fotos-cliente/<nome>.jpg  e grava  fotos-cliente/<nome>-marca.jpg.
Uso (na raiz):  python scripts/fundo-marca.py  &&  npm run imagens
Requer: pip install pillow numpy scipy
"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageOps
from scipy import ndimage as nd
from textura import aneis, nuvens

PASTA = Path(__file__).resolve().parent.parent / "fotos-cliente"
COR = np.array([0x7A, 0x2B, 0x2D], float)
# Região do cabelo em cada foto (x0, y0, x1, y1 em pixels). O refino dos fios só
# age aqui: fora dela, pele e tatuagens nunca são alteradas.
RETRATOS = {
    "hero": [(0, 0, 2560, 1880)],
    "detalhe-01": [(0, 0, 2500, 1960)],
    "sobre": [(0, 0, 2425, 1290), (1250, 1290, 2425, 1960)],
}
# Centro da luz e das ondas (atrás da cabeça), em fração da largura e da altura
CENTRO = {"hero": (0.5, 0.24), "detalhe-01": (0.5, 0.19), "sobre": (0.52, 0.18)}

for nome, regioes in RETRATOS.items():
    im = ImageOps.exif_transpose(Image.open(PASTA / f"{nome}.jpg")).convert("RGB")
    a = np.asarray(im, float)
    borrada = nd.gaussian_filter(a, (2, 2, 0))
    luz = borrada.mean(2)
    croma = borrada[..., 0] - borrada[..., 2]      # pele e cabelo: vermelho > azul
    fundo = (croma < 6) & (luz > 66)               # cinza neutro/frio e não preto
    fundo = nd.binary_opening(fundo, iterations=3)
    rotulos, _ = nd.label(fundo)
    areas = np.bincount(rotulos.ravel())
    areas[0] = 0
    borda = set(np.unique(np.r_[rotulos[0], rotulos[:, 0], rotulos[:, -1]])) - {0}
    # regiões ligadas às bordas + vãos grandes (ex.: entre o braço e o corpo)
    vaos = {i for i in np.where(areas > a.shape[0] * a.shape[1] * 0.0015)[0]
            if np.std(luz[rotulos == i]) < 22}
    mascara = np.isin(rotulos, list(borda | vaos))
    mascara = nd.binary_closing(np.pad(mascara, 12, mode='edge'), iterations=4)[12:-12, 12:-12]
    cabelo = np.zeros(mascara.shape, bool)
    for x0, y0, x1, y1 in regioes:
        cabelo[y0:y1, x0:x1] = True
    # vãos entre as mechas
    vaos_fios = np.isin(rotulos, np.where(areas > 400)[0]) & cabelo & nd.binary_dilation(mascara, iterations=140)
    mascara |= vaos_fios
    if nome == "hero":
        mascara[:260, 2330:] = True                # canto do estúdio, sem ninguém
    m = nd.gaussian_filter(mascara.astype(float), 3)
    # contorno: o cinza que sobra entre os fios também é recolorido, na medida
    # em que cada ponto se parece com o fundo (neutro e claro)
    perto = nd.binary_dilation(mascara, iterations=45) & cabelo
    fino = nd.gaussian_filter(a, (0.8, 0.8, 0))
    y1 = fino.mean(2)
    neutro = 1 - np.clip((fino[..., 0] - fino[..., 2] - 6) / 22, 0, 1)
    claro = np.clip((y1 - 52) / 38, 0, 1)
    m = np.maximum(m, perto * neutro * claro)[..., None]
    y = a.mean(2, keepdims=True)
    # profundidade: foco de luz atrás dela, bordas mais escuras, variação ampla
    # e suave, e ondas finas quase imperceptíveis saindo de trás da cabeça
    alt, larg = y.shape[:2]
    yy, xx = np.mgrid[0:alt, 0:larg]
    cx, cy = CENTRO[nome]
    dist = np.hypot((xx / larg - cx) / 0.62, (yy / alt - cy - 0.06) / 0.52)
    foco = np.exp(-dist ** 2)
    desenho = Image.new("L", (larg, alt), 0)
    lapis = ImageDraw.Draw(desenho)
    for c in aneis(26, 360, larg * 0.062):
        pontos = [(cx * larg + px, cy * alt + py) for px, py in c]
        lapis.line(pontos + pontos[:2], fill=255, width=max(3, larg // 520))
    ondas = nd.gaussian_filter(np.asarray(desenho, float) / 255, 1.6)
    # a luz original entra bem suavizada: some o ruído do papel de fundo
    peso = nd.gaussian_filter(mascara.astype(float)[::8, ::8], 12) + 1e-3
    base = nd.gaussian_filter((y[..., 0] * mascara)[::8, ::8], 12) / peso
    base = np.asarray(Image.fromarray(base).resize((larg, alt), Image.BICUBIC), float)
    base = np.where(mascara, base, y[..., 0])      # nos fios de cabelo, a luz é a da foto
    base = m[..., 0] * base + (1 - m[..., 0]) * y[..., 0]
    forca = (0.35 + 0.65 * base / 125) * (0.56 + 0.56 * foco) * (1 + 0.03 * nuvens(alt, larg))
    forca += 0.17 * ondas * (0.35 + 0.65 * foco)
    forca += np.random.default_rng(5).normal(0, 0.011, forca.shape)
    quente = np.clip(forca - 0.8, -0.3, 0.4)[..., None]
    novo = np.clip(COR * forca[..., None] * (1 + quente * np.array([0.0, 0.42, 0.24])), 0, 255)
    Image.fromarray((a * (1 - m) + novo * m).round().astype("uint8")).save(
        PASTA / f"{nome}-marca.jpg", quality=93, subsampling=0)
    print("ok", nome)
