"""
Otimiza as fotos de fotos-cliente/ para assets/img/.

Gera, para cada foto (.jpg, .jpeg, .png, .webp), versões AVIF e WebP nas
larguras 480/800/1200/1600, sem metadados EXIF (que podem conter localização
GPS). Fotos menores que uma largura NÃO são ampliadas: o arquivo daquela
largura é gerado no tamanho original (assim todo srcset do site encontra o
arquivo). Também gera a imagem de compartilhamento og-marca.jpg (1200x630) a
partir de detalhe-01-marca.jpg.

Uso (na raiz do projeto):  python scripts/imagens.py   (ou npm run imagens)
Requer: pip install pillow  (Pillow 11+ já lê/grava AVIF)
"""
from pathlib import Path
from PIL import Image, ImageOps

RAIZ = Path(__file__).resolve().parent.parent
ORIGEM = RAIZ / "fotos-cliente"
DESTINO = RAIZ / "assets" / "img"
LARGURAS = [480, 800, 1200, 1600]
EXTENSOES = {".jpg", ".jpeg", ".png", ".webp"}

# Cortes por foto (frações da imagem: esquerda, topo, direita, base).
# Ex.: "nome-da-foto": (0.0, 0.0, 1.0, 0.92) remove os 8% de baixo
# (útil para tirar marcas d'água no rodapé da imagem).
CORTES = {
}

DESTINO.mkdir(parents=True, exist_ok=True)


def abrir(caminho: Path) -> Image.Image:
    im = Image.open(caminho)
    im = ImageOps.exif_transpose(im)  # aplica a rotação do EXIF antes de descartá-lo
    im = im.convert("RGB")
    corte = CORTES.get(caminho.stem)
    if corte:
        e, t, d, b = corte
        im = im.crop((round(im.width * e), round(im.height * t), round(im.width * d), round(im.height * b)))
    return im


for foto in sorted(p for p in ORIGEM.iterdir() if p.suffix.lower() in EXTENSOES):
    original = abrir(foto)
    nome = foto.stem
    for largura in LARGURAS:
        alvo = min(largura, original.width)  # nunca amplia
        altura = round(original.height * alvo / original.width)
        im = original if alvo == original.width else original.resize((alvo, altura), Image.LANCZOS)
        im.save(DESTINO / f"{nome}-{largura}.webp", "WEBP", quality=80, method=6)
        im.save(DESTINO / f"{nome}-{largura}.avif", "AVIF", quality=58, speed=4)
    aviso = "  (pequena: não foi ampliada)" if original.width < 1200 else ""
    print(f"ok  {nome}  ({original.width}x{original.height}){aviso}")

# Imagem para compartilhamento (WhatsApp, Instagram, Google): 1200x630
principal = ORIGEM / "detalhe-01-marca.jpg"
if principal.exists():
    im = abrir(principal)
    alvo_w, alvo_h = 1200, 630
    escala = alvo_w / im.width
    im = im.resize((alvo_w, round(im.height * escala)), Image.LANCZOS)
    topo = round(im.height * 0.045)  # enquadra o rosto, próximo ao topo
    im.crop((0, topo, alvo_w, topo + alvo_h)).save(
        DESTINO / "og-marca.jpg", "JPEG", quality=82, optimize=True, progressive=True
    )
    print("ok  og-marca.jpg (1200x630)")
