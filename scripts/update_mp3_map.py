#!/usr/bin/env python3
"""Regenera o bloco MP3 de src/data/catalog.ts.

Fontes de verdade, nesta ordem:
1. scripts/mp3_manifest.json — narrador + segundos registrados na geração
   (130 entradas; cobre os 3 MP3s originais e todos os gerados com registro).
2. Medição direta por pitch (script /tmp/pitch.py, validado nos controles
   Dom Casmurro/Francisca 235 Hz e O Príncipe/Antonio 148 Hz) + ffprobe —
   para os 2 MP3s válidos sem registro no manifesto nem no log:
   moby-dick e um-heroi-do-nosso-tempo, ambos Francisca.
Confere cobertura de 132 obras e reescreve o bloco MP3 mantendo o formato.
Não toca em nenhum outro trecho do arquivo.
"""
import json
import re
import subprocess
import sys

ROOT = "/home/hatch/workspace/classicos-livres"
MANIFEST = f"{ROOT}/scripts/mp3_manifest.json"
CATALOG = f"{ROOT}/src/data/catalog.ts"

# Medidos por pitch (Francisca ~232-242 Hz) e ffprobe; sem registro no manifesto.
MEASURED = {
    "moby-dick": ("Francisca (voz neural)", 154),
    "um-heroi-do-nosso-tempo": ("Francisca (voz neural)", 236),
}

entries: dict[str, tuple[str, int]] = {}
manifest = json.load(open(MANIFEST, encoding="utf-8"))
for slug, v in manifest.items():
    entries[slug] = (v["narrator"], int(v["seconds"]))

# Valida os medidos contra o arquivo real (ffprobe) antes de aceitar.
for slug, (narrator, secs) in MEASURED.items():
    path = f"{ROOT}/public/audio/{slug}-resumo.mp3"
    r = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration",
         "-of", "csv=p=0", path],
        capture_output=True, text=True, timeout=60,
    )
    measured = int(round(float(r.stdout.strip())))
    if abs(measured - secs) > 2:
        print(f"ABORTADO: {slug} ffprobe={measured}s, esperado {secs}s.")
        sys.exit(1)
    entries[slug] = (narrator, measured)

src = open(CATALOG, encoding="utf-8").read()
slugs = sorted(set(re.findall(r'\["([a-z0-9-]+)"', src)) - {"language", "origin"})
missing = [s for s in slugs if s not in entries]
extra = [s for s in entries if s not in slugs]
print(f"obras no catálogo: {len(slugs)}")
print(f"entradas no mapa: {len(entries)}")
print(f"faltando: {missing}")
print(f"fora do catálogo: {extra}")
if missing or extra:
    print("ABORTADO: cobertura incompleta — não alterei o catálogo.")
    sys.exit(1)

block_lines = ["const MP3: Record<string, { narrator: string; seconds: number }> = {"]
for slug in slugs:
    narrator, secs = entries[slug]
    block_lines.append(f'  "{slug}": {{ narrator: "{narrator}", seconds: {secs} }},')
block_lines.append("};")
new_block = "\n".join(block_lines)

new_src, n = re.subn(
    r"const MP3: Record<string, \{ narrator: string; seconds: number \}> = \{.*?\n\};",
    new_block,
    src,
    count=1,
    flags=re.DOTALL,
)
if n != 1:
    print("ABORTADO: bloco MP3 não encontrado no catálogo.")
    sys.exit(1)
open(CATALOG, "w", encoding="utf-8").write(new_src)
print(f"catálogo atualizado: {len(slugs)} entradas no bloco MP3.")
