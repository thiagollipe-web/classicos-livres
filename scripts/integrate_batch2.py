#!/usr/bin/env python3
"""Integra o lote 2 (24 obras: fantasia, realismo mágico, mistério, suspense policial).
- Valida os 24 JSONs novos (8 blocos, slug == arquivo).
- Regenera src/data/summaries/index.ts com todos os JSONs do diretório.
- Anexa as 24 linhas ao array `rows` de src/data/catalog.ts.
Uso: python3 scripts/integrate_batch2.py
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SUM_DIR = ROOT / "src" / "data" / "summaries"
CATALOG = ROOT / "src" / "data" / "catalog.ts"

BR = "BR"
US = "US"
WARN = 'BR + " Atenção: o texto integral depende da tradução; confira a licença na fonte."'
ANCIENT = 'US + " Autoria antiga; a tradução precisa ser conferida na fonte."'

# slug, title, author, death, year, lang, category, color, desc, query, note, origin
NEW = [
    ("a-princesa-de-marte", "A Princesa de Marte", "Edgar Rice Burroughs", 1950, "1912", "en", "Fantasia", "#7A2E3A", "John Carter acorda em Marte e luta por uma princesa entre guerras e estranhos mares secos.", "A Princess of Mars Edgar Rice Burroughs", US, "Internacional"),
    ("o-castelo-de-otranto", "O Castelo de Otranto", "Horace Walpole", 1797, "1764", "en", "Fantasia", "#3A3F4A", "Uma profecia, um elmo gigante e um castelo assombrado: o romance gótico que inventou o gênero.", "The Castle of Otranto Horace Walpole", US, "Internacional"),
    ("as-mil-e-uma-noites", "As Mil e Uma Noites", "Anônimo", None, "séc. IX", "en", "Fantasia", "#8C6D2F", "Sherazade conta uma história por noite para adiar a morte — e salvar um reino.", "One Thousand and One Nights", ANCIENT, "Internacional"),
    ("contos-dos-irmaos-grimm", "Contos dos Irmãos Grimm", "Jacob e Wilhelm Grimm", 1863, "1812", "en", "Fantasia", "#2F5D50", "Chapeuzinho, Cinderela, Branca de Neve e os contos que ensinaram o mundo a sonhar.", "Grimm's Fairy Tales", WARN, "Internacional"),
    ("o-quebra-nozes", "O Quebra-Nozes", "E.T.A. Hoffmann", 1822, "1816", "en", "Fantasia", "#5B4A6B", "Na noite de Natal, Marie vê seu quebra-nozes ganhar vida e partir para a guerra contra o Rei dos Ratos.", "The Nutcracker Hoffmann", WARN, "Internacional"),
    ("reinacoes-de-narizinho", "Reinações de Narizinho", "Monteiro Lobato", 1948, "1931", "pt-BR", "Fantasia", "#C06C84", "Narizinho, Pedrinho e a boneca Emília vivem aventuras no Sítio do Picapau Amarelo.", "Reinações de Narizinho Monteiro Lobato", BR, "Brasil"),
    ("o-mestre-e-margarida", "O Mestre e Margarida", "Mikhail Bulgakov", 1940, "1966", "en", "Realismo mágico", "#1E4D3B", "O diabo visita Moscou com um gato falante, enquanto um escritor proibido reencontra seu amor.", "The Master and Margarita Bulgakov", WARN, "Rússia"),
    ("macunaima", "Macunaíma", "Mário de Andrade", 1945, "1928", "pt-BR", "Realismo mágico", "#9A6B1F", "O herói sem caráter nasce na selva, perde a muiraquitã e atravessa o Brasil atrás dela.", "Macunaíma Mário de Andrade", BR, "Brasil"),
    ("o-alienista", "O Alienista", "Machado de Assis", 1908, "1882", "pt-BR", "Realismo mágico", "#4A3B5C", "O Dr. Simão Bacamarte decide internar a cidade inteira em nome da ciência — e a loucura muda de lado.", "O Alienista Machado de Assis", BR, "Brasil"),
    ("o-homem-da-areia", "O Homem da Areia", "E.T.A. Hoffmann", 1822, "1816", "en", "Terror", "#2B2B2B", "Natanael teme o Homem da Areia desde criança — e o medo cresce com ele até a tragédia.", "The Sandman Hoffmann", WARN, "Internacional"),
    ("as-aventuras-do-barao-de-munchhausen", "As Aventuras do Barão de Münchhausen", "Rudolf Erich Raspe", 1794, "1785", "en", "Fantasia", "#386FA4", "O Barão voa em bala de canhão, viaja à Lua e conta as maiores mentiras já contadas.", "Baron Munchausen Raspe", US, "Internacional"),
    ("o-sonho-de-uma-noite-de-verao", "O Sonho de uma Noite de Verão", "William Shakespeare", 1616, "1595", "en", "Fantasia", "#7A4E2D", "Numa noite na floresta, fadas, amantes e atores se perdem num feitiço de amor e enganos.", "A Midsummer Night's Dream Shakespeare", US, "Internacional"),
    ("os-assassinatos-da-rua-morgue", "Os Assassinatos da Rua Morgue", "Edgar Allan Poe", 1849, "1841", "en", "Mistério", "#33415C", "Duas mulheres mortas num quarto trancado — e o detetive Dupin enxerga o que ninguém viu.", "The Murders in the Rue Morgue Poe", US, "Internacional"),
    ("o-misterio-do-quarto-amarelo", "O Mistério do Quarto Amarelo", "Gaston Leroux", 1927, "1907", "en", "Suspense policial", "#4B3F2F", "Um quarto trancado por dentro, uma vítima ferida e um repórter que desafia o impossível.", "The Mystery of the Yellow Room Leroux", WARN, "Internacional"),
    ("o-fantasma-da-opera", "O Fantasma da Ópera", "Gaston Leroux", 1927, "1910", "en", "Mistério", "#6E1423", "Na Ópera de Paris, uma voz na sombra ama Christine e exige o palco só para ela.", "The Phantom of the Opera Leroux", WARN, "Internacional"),
    ("arsene-lupin-ladrao-de-casaca", "Arsène Lupin, Ladrão de Casaca", "Maurice Leblanc", 1941, "1907", "en", "Suspense policial", "#1D3557", "O ladrão mais elegante da França rouba, some e assina o crime — sempre um passo à frente.", "Arsene Lupin Gentleman Burglar Leblanc", WARN, "Internacional"),
    ("um-estudo-em-vermelho", "Um Estudo em Vermelho", "Arthur Conan Doyle", 1930, "1887", "en", "Suspense policial", "#5C2A4D", "Watson conhece Holmes e o primeiro caso: um morto, a palavra RACHE e uma vingança antiga.", "A Study in Scarlet Conan Doyle", US, "Internacional"),
    ("o-signo-dos-quatro", "O Signo dos Quatro", "Arthur Conan Doyle", 1930, "1890", "en", "Suspense policial", "#2F4A5C", "Um tesouro de Agra, um pacto de quatro homens e um mistério que atravessa o Império.", "The Sign of the Four Conan Doyle", US, "Internacional"),
    ("o-escaravelho-de-ouro", "O Escaravelho de Ouro", "Edgar Allan Poe", 1849, "1843", "en", "Mistério", "#8A6D3B", "Um escaravelho de ouro, um pergaminho e um código que leva a um tesouro enterrado.", "The Gold-Bug Poe", US, "Internacional"),
    ("o-misterio-de-marie-roget", "O Mistério de Marie Rogêt", "Edgar Allan Poe", 1849, "1842", "en", "Mistério", "#3E6B4F", "Dupin investiga a morte real de uma jovem de Paris usando só os jornais.", "The Mystery of Marie Roget Poe", US, "Internacional"),
    ("a-inocencia-do-padre-brown", "A Inocência do Padre Brown", "G. K. Chesterton", 1936, "1911", "en", "Mistério", "#566246", "Um padre baixinho e distraído resolve crimes que a polícia não entende.", "The Innocence of Father Brown Chesterton", US, "Internacional"),
    ("o-homem-que-era-quinta-feira", "O Homem que Era Quinta-Feira", "G. K. Chesterton", 1936, "1908", "en", "Suspense policial", "#7B2D26", "Um poeta infiltrado numa conspiração anarquista descobre que ninguém é quem parece.", "The Man Who Was Thursday Chesterton", US, "Internacional"),
    ("o-misterio-de-edwin-drood", "O Mistério de Edwin Drood", "Charles Dickens", 1870, "1870", "en", "Mistério", "#9C6644", "Edwin some na noite de Natal e Dickens morre sem revelar o final — o maior mistério da literatura.", "The Mystery of Edwin Drood Dickens", US, "Internacional"),
    ("o-vale-do-medo", "O Vale do Medo", "Arthur Conan Doyle", 1930, "1915", "en", "Suspense policial", "#6B3A2A", "Um bilhete cifrado leva Holmes a uma sociedade secreta no vale dos mineiros.", "The Valley of Fear Conan Doyle", US, "Internacional"),
]

def esc(s: str) -> str:
    return s.replace("\\", "\\\\").replace('"', '\\"')

def row_line(r) -> str:
    slug, title, author, death, year, lang, cat, color, desc, query, note, origin = r
    d = "null" if death is None else str(death)
    return (f'  ["{slug}","{esc(title)}","{esc(author)}",{d},"{year}","{lang}","{esc(cat)}","{color}",'
            f'"{esc(desc)}","{esc(query)}",{note},"{origin}"],')

def main() -> int:
    # 1. valida os JSONs novos
    for r in NEW:
        p = SUM_DIR / f"{r[0]}.json"
        if not p.exists():
            print(f"FALTA: {p}")
            return 1
        data = json.loads(p.read_text(encoding="utf-8"))
        assert data["slug"] == r[0], f"slug divergente em {p}"
        assert data["title"] == r[1], f"título divergente em {p}"
        assert len(data["summary"]) == 8, f"{p} tem {len(data['summary'])} blocos, esperado 8"
        for b in data["summary"]:
            assert b["text"].count("\n\n") >= 1, f"bloco sem 2 parágrafos em {p}"
            assert b.get("keyIdea"), f"bloco sem keyIdea em {p}"
    print(f"JSONs: {len(NEW)} validados")

    # 2. regenera summaries/index.ts com todos os JSONs
    files = sorted(SUM_DIR.glob("*.json"))
    var = lambda s: s.replace("-", "_")
    lines = []
    for f in files:
        lines.append(f'import {var(f.stem)} from "./{f.stem}.json";')
    lines.append("")
    lines.append('import type { SummaryBlock } from "../types";')
    lines.append("type S = { slug: string; title: string; author: string; summary: SummaryBlock[] };")
    lines.append("export const summaries: Record<string, S> = {")
    for f in files:
        lines.append(f'  "{f.stem}": {var(f.stem)},')
    lines.append("};")
    (SUM_DIR / "index.ts").write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"index.ts: {len(files)} resumos")

    # 3. anexa as linhas ao rows de catalog.ts
    text = CATALOG.read_text(encoding="utf-8")
    existing = set(re.findall(r'\["([a-z0-9-]+)",', text))
    todo = [r for r in NEW if r[0] not in existing]
    if not todo:
        print("catalog.ts: nada a anexar (todas já presentes)")
        return 0
    # insere após a última linha de row existente
    m = None
    for mm in re.finditer(r'^  \["[^"]+",.*\],$', text, re.M):
        m = mm
    assert m, "nenhuma linha de row encontrada"
    insert_at = m.end()
    text = text[:insert_at] + "\n" + "\n".join(row_line(r) for r in todo) + text[insert_at:]
    CATALOG.write_text(text, encoding="utf-8")
    print(f"catalog.ts: +{len(todo)} linhas, total esperado {len(existing) + len(todo)}")
    return 0

if __name__ == "__main__":
    sys.exit(main())
