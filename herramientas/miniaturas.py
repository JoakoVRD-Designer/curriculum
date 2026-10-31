"""Crea versiones livianas de las imágenes para las tarjetas de la galería.

Uso (desde la carpeta del sitio):  python3 herramientas/miniaturas.py
Requiere Pillow:                   pip install pillow

Por cada imagen de assets/img/trabajos y assets/img/logos más ancha que ANCHO
guarda una copia reducida en assets/img/mini/ y anota su tamaño en
assets/js/miniaturas.js. La página usa la miniatura en las tarjetas y la imagen
original en el visor. Si agregas una imagen y no corres esto, la página igual
funciona: usa la original.
"""
import json
from pathlib import Path

from PIL import Image

ANCHO = 760
RAIZ = Path(__file__).resolve().parent.parent
CARPETAS = ["assets/img/trabajos", "assets/img/logos"]
EXTENSIONES = {".webp", ".png", ".jpg", ".jpeg"}


def main():
    manifiesto = {}
    for carpeta in CARPETAS:
        for ruta in sorted((RAIZ / carpeta).iterdir()):
            if ruta.suffix.lower() not in EXTENSIONES:
                continue
            with Image.open(ruta) as im:
                ancho, alto = im.size
                if ancho <= ANCHO:
                    continue
                destino = RAIZ / "assets/img/mini" / ruta.relative_to(RAIZ / "assets/img")
                destino = destino.with_suffix(".webp")
                destino.parent.mkdir(parents=True, exist_ok=True)
                modo = "RGBA" if im.mode in ("RGBA", "LA", "P") else "RGB"
                mini = im.convert(modo).resize((ANCHO, round(alto * ANCHO / ancho)), Image.LANCZOS)
                mini.save(destino, "WEBP", quality=80, method=6)
            original = ruta.relative_to(RAIZ).as_posix()
            manifiesto[original] = {"mini": destino.relative_to(RAIZ).as_posix(), "anchoMini": ANCHO, "ancho": ancho}
            print(f"{original} → {destino.relative_to(RAIZ).as_posix()}")

    js = (
        "/* Generado por herramientas/miniaturas.py: no lo edites a mano. */\n"
        f"window.MINIATURAS = {json.dumps(manifiesto, ensure_ascii=False, indent=2)};\n"
    )
    (RAIZ / "assets/js/miniaturas.js").write_text(js, encoding="utf-8")
    print(f"{len(manifiesto)} miniaturas · assets/js/miniaturas.js actualizado")


if __name__ == "__main__":
    main()
