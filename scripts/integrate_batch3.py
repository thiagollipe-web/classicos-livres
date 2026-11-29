#!/usr/bin/env python3
"""Integra o lote 3 (filosofia + ciências sociais, 24 obras) ao Clássicos Livres.

- Valida os 24 JSONs novos (8 blocos, slug == arquivo).
- Regenera src/data/summaries/index.ts a partir de todos os JSONs do diretório.
- Anexa as 24 linhas ao catálogo (src/data/catalog.ts).
- Não toca em nenhum outro arquivo.
"""
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SUM = ROOT / "src/data/summaries"
CAT = ROOT / "src/data/catalog.ts"

BR = 'BR + " Atenção: o texto integral depende da tradução; confira a licença na fonte."'
US = "US"

# slug, título, autor, morte, ano original, categoria, cor, descrição, query Gutenberg, nota
NEW = [
    # Filosofia
    ("a-republica", "A República", "Platão", None, "séc. IV a.C.", "Filosofia", "#2E4057",
     "Platão imagina a cidade justa e pergunta: quem deve governar?", "The Republic Plato", BR),
    ("etica-a-nicomaco", "Ética a Nicômaco", "Aristóteles", None, "séc. IV a.C.", "Filosofia", "#6B4F2A",
     "Aristóteles pergunta o que é a vida boa — e responde com o hábito da virtude.", "Nicomachean Ethics Aristotle", BR),
    ("discurso-do-metodo", "Discurso do Método", "René Descartes", 1650, "1637", "Filosofia", "#3E6B4F",
     "Penso, logo existo: Descartes duvida de tudo para achar um chão firme.", "Discourse on the Method Descartes", BR),
    ("segundo-tratado-sobre-o-governo", "Segundo Tratado sobre o Governo Civil", "John Locke", 1704, "1689", "Filosofia", "#33415C",
     "Locke defende que o governo nasce do consentimento — e pode ser derrubado.", "Second Treatise of Government Locke", US),
    ("o-contrato-social", "O Contrato Social", "Jean-Jacques Rousseau", 1778, "1762", "Filosofia", "#7A4E2D",
     "O homem nasce livre e a sociedade o aprisiona: Rousseau propõe um novo pacto.", "The Social Contract Rousseau", BR),
    ("candido", "Cândido", "Voltaire", 1778, "1759", "Filosofia", "#8A6D3B",
     "Cândido viaja o mundo atrás do melhor dos mundos possíveis — e encontra o contrário.", "Candide Voltaire", BR),
    ("fundamentacao-da-metafisica-dos-costumes", "Fundamentação da Metafísica dos Costumes", "Immanuel Kant", 1804, "1785", "Filosofia", "#4B2E3A",
     "Kant dá uma regra única para agir bem: faça só o que poderia virar lei para todos.", "Fundamental Principles of the Metaphysic of Morals Kant", BR),
    ("assim-falou-zaratustra", "Assim Falou Zaratustra", "Friedrich Nietzsche", 1900, "1883", "Filosofia", "#5B2333",
     "Zaratustra desce da montanha para anunciar o além-do-homem e a morte de Deus.", "Thus Spake Zarathustra Nietzsche", BR),
    ("alem-do-bem-e-do-mal", "Além do Bem e do Mal", "Friedrich Nietzsche", 1900, "1886", "Filosofia", "#3A3F4A",
     "Nietzsche desmonta a moral do bem e do mal e propõe criar valores novos.", "Beyond Good and Evil Nietzsche", BR),
    ("o-mundo-como-vontade-e-representacao", "O Mundo como Vontade e Representação", "Arthur Schopenhauer", 1860, "1818", "Filosofia", "#2F4858",
     "O mundo é vontade cega — e a arte e a compaixão são as saídas.", "The World as Will and Representation Schopenhauer", BR),
    ("temor-e-tremor", "Temor e Tremor", "Søren Kierkegaard", 1855, "1843", "Filosofia", "#6B3A2A",
     "Abraão levanta a faca contra o filho: Kierkegaard pensa a fé além da razão.", "Fear and Trembling Kierkegaard", BR),
    ("tractatus-logico-philosophicus", "Tractatus Logico-Philosophicus", "Ludwig Wittgenstein", 1951, "1921", "Filosofia", "#4A4A3A",
     "Sobre o que não se pode falar, deve-se calar: Wittgenstein desenha os limites da linguagem.", "Tractatus Logico-Philosophicus Wittgenstein", BR),
    # Ciências sociais
    ("manifesto-comunista", "Manifesto Comunista", "Karl Marx e Friedrich Engels", 1883, "1848", "Ciências sociais", "#8A3B2E",
     "Um fantasma ronda a Europa: Marx e Engels chamam os trabalhadores a mudar o mundo.", "The Communist Manifesto Marx Engels", BR),
    ("o-capital", "O Capital", "Karl Marx", 1883, "1867", "Ciências sociais", "#5C2E2E",
     "Marx disseca o capitalismo: de onde vem o lucro e por que o sistema entra em crise.", "Capital Marx", BR),
    ("a-riqueza-das-nacoes", "A Riqueza das Nações", "Adam Smith", 1790, "1776", "Ciências sociais", "#2E6B4F",
     "A mão invisível do mercado: Smith explica por que as nações enriquecem.", "The Wealth of Nations Adam Smith", US),
    ("sobre-a-liberdade", "Sobre a Liberdade", "John Stuart Mill", 1873, "1859", "Ciências sociais", "#33415C",
     "Mill defende que ninguém pode calar uma opinião — nem a maioria.", "On Liberty Mill", US),
    ("a-democracia-na-america", "A Democracia na América", "Alexis de Tocqueville", 1859, "1835", "Ciências sociais", "#1D3557",
     "Tocqueville viaja pelos EUA e vê a democracia funcionar — com seus riscos.", "Democracy in America Tocqueville", BR),
    ("o-espirito-das-leis", "O Espírito das Leis", "Montesquieu", 1755, "1748", "Ciências sociais", "#6B4F2A",
     "Montesquieu separa os poderes para que nenhum governo vire tirania.", "The Spirit of Laws Montesquieu", BR),
    ("a-etica-protestante", "A Ética Protestante e o Espírito do Capitalismo", "Max Weber", 1920, "1905", "Ciências sociais", "#3C4F76",
     "Weber liga a ética do trabalho protestante ao nascimento do capitalismo.", "The Protestant Ethic and the Spirit of Capitalism Weber", BR),
    ("as-regras-do-metodo-sociologico", "As Regras do Método Sociológico", "Émile Durkheim", 1917, "1895", "Ciências sociais", "#4F4A45",
     "Durkheim funda a sociologia: os fatos sociais se explicam por outros fatos sociais.", "The Rules of Sociological Method Durkheim", BR),
    ("o-suicidio", "O Suicídio", "Émile Durkheim", 1917, "1897", "Ciências sociais", "#4B2E3A",
     "O suicídio não é só um ato individual: Durkheim mostra que é também um fato social.", "Suicide Durkheim", BR),
    ("a-interpretacao-dos-sonhos", "A Interpretação dos Sonhos", "Sigmund Freud", 1939, "1900", "Ciências sociais", "#5B4A6B",
     "Freud lê os sonhos como mensagens do inconsciente — desejos disfarçados.", "The Interpretation of Dreams Freud", BR),
    ("o-mal-estar-na-civilizacao", "O Mal-Estar na Civilização", "Sigmund Freud", 1939, "1930", "Ciências sociais", "#7A3B4F",
     "A civilização nos protege e nos frustra: Freud explica o preço de viver em sociedade.", "Civilization and Its Discontents Freud", BR),
    ("cadernos-do-carcere", "Cadernos do Cárcere", "Antonio Gramsci", 1937, "1929–1935", "Ciências sociais", "#8A3B2E",
     "Preso pelo fascismo, Gramsci escreve sobre hegemonia: quem manda nas ideias manda no poder.", "Prison Notebooks Gramsci", BR),
]

def js_str(s: str) -> str:
    return json.dumps(s, ensure_ascii=False)

def main() -> int:
    # 1. validar os 24 JSONs
    for slug, *_ in NEW:
        p = SUM / f"{slug}.json"
        if not p.exists():
            print(f"FALTA: {p}"); return 1
        d = json.loads(p.read_text(encoding="utf-8"))
        assert d["slug"] == slug, f"slug divergente em {slug}"
        assert len(d["summary"]) == 8, f"{slug}: {len(d['summary'])} blocos (esperado 8)"
        for i, b in enumerate(d["summary"], 1):
            assert b["id"] == f"{slug}-{i}", f"{slug}: id {b['id']} != {slug}-{i}"
            assert b["title"] and b["text"] and b["keyIdea"], f"{slug} bloco {i} incompleto"
    print(f"OK: {len(NEW)} JSONs validados (8 blocos cada)")

    # 2. regenerar summaries/index.ts
    files = sorted(f.stem for f in SUM.glob("*.json"))
    lines = ["// Gerado por scripts/integrate_batch3.py — não editar à mão.",
             "import type { SummaryBlock } from \"../types\";", ""]
    for f in files:
        lines.append(f"import {f.replace('-', '_')} from \"./{f}.json\";")
    lines += ["", "export const summaries: Record<string, { slug: string; title: string; author: string; summary: SummaryBlock[] }> = {"]
    for f in files:
        lines.append(f"  \"{f}\": {f.replace('-', '_')},")
    lines += ["};", ""]
    (SUM / "index.ts").write_text("\n".join(lines), encoding="utf-8")
    print(f"OK: summaries/index.ts com {len(files)} obras")

    # 3. anexar as 24 linhas ao catálogo
    text = CAT.read_text(encoding="utf-8")
    existing = re.findall(r'^\s*\["([^"]+)",', text, re.M)
    for slug, *_ in NEW:
        assert slug not in existing, f"{slug} já está no catálogo"
    rows = []
    for slug, title, author, death, year, cat, color, desc, query, note in NEW:
        d = "null" if death is None else str(death)
        rows.append(
            f'  [{js_str(slug)},{js_str(title)},{js_str(author)},{d},{js_str(year)},"en",{js_str(cat)},{js_str(color)},'
            f'{js_str(desc)},{js_str(query)},{note},"Internacional"],')
    # Âncora: o fechamento do array rows (o '];' logo antes do comentário dos MP3s).
    # NÃO usar rindex("];") — o arquivo tem outros '];' depois (ex.: export const origins).
    anchor = "\n];\n\n// MP3s reais"
    assert anchor in text, "âncora do fim de rows não encontrada"
    text = text.replace(anchor, "\n" + "\n".join(rows) + anchor, 1)
    CAT.write_text(text, encoding="utf-8")
    print(f"OK: catálogo com {len(existing) + len(NEW)} linhas")
    return 0

if __name__ == "__main__":
    sys.exit(main())
