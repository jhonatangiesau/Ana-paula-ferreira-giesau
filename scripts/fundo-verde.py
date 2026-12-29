"""
Troca o fundo cinza de estúdio dos retratos pelo verde da marca (#7CCDB0).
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
VERDE = np.array([0x7C, 0xCD, 0xB0], float)
RETRATOS = ["hero", "detalhe-01", "sobre"]

for nome in RETRATOS:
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
    m = nd.gaussian_filter(mascara.astype(float), 5)[..., None]
    y = a.mean(2, keepdims=True)
    # mantém a luz do estúdio, com contraste mais suave
    novo = np.clip(VERDE * (0.55 + 0.45 * y / 128), 0, 255)
    Image.fromarray((a * (1 - m) + novo * m).round().astype("uint8")).save(
        PASTA / f"{nome}-verde.jpg", quality=93, subsampling=0)
    print("ok", nome)
