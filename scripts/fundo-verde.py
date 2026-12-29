"""
Troca o fundo cinza de estúdio dos retratos pelo verde da marca (#0E7259).
Só o fundo é alterado: pele, cabelo e roupa ficam como na foto original.

Lê  fotos-cliente/<nome>.jpg  e grava  fotos-cliente/<nome>-verde.jpg.
Uso (na raiz):  python scripts/fundo-verde.py  &&  npm run imagens
Requer: pip install pillow numpy scipy
"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageOps
from scipy import ndimage as nd

PASTA = Path(__file__).resolve().parent.parent / "fotos-cliente"
VERDE = np.array([0x0E, 0x72, 0x59], float)
# Região do cabelo em cada foto (x0, y0, x1, y1 em pixels). O refino dos fios só
# age aqui: fora dela, pele e tatuagens nunca são alteradas.
RETRATOS = {
    "hero": [(0, 0, 2560, 1880)],
    "detalhe-01": [(0, 0, 2500, 1960)],
    "sobre": [(0, 0, 2425, 1290), (1250, 1290, 2425, 1960)],
}

for nome, regioes in RETRATOS.items():
    im = ImageOps.exif_transpose(Image.open(PASTA / f"{nome}.jpg")).convert("RGB")
    a = np.asarray(im, float)
    borrada = nd.gaussian_filter(a, (2, 2, 0))
    luz = borrada.mean(2)
    croma = borrada[..., 0] - borrada[..., 2]      # pele e cabelo: vermelho > verde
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
    # mantém (e acentua um pouco) a luz do estúdio
    novo = np.clip(VERDE * (0.2 + 0.8 * y / 125), 0, 255)
    Image.fromarray((a * (1 - m) + novo * m).round().astype("uint8")).save(
        PASTA / f"{nome}-verde.jpg", quality=93, subsampling=0)
    print("ok", nome)
