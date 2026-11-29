import asyncio, json, sys, os, edge_tts
ROOT=os.path.join(os.path.dirname(__file__),'..')
VOICES={"f":"pt-BR-FranciscaNeural","m":"pt-BR-AntonioNeural"}
async def gen(slug, v):
    d=json.load(open(f"{ROOT}/src/data/summaries/{slug}.json"))
    parts=[f"{d['title']}, de {d['author']}. Resumo."]
    for i,b in enumerate(d['summary'],1):
        parts.append(f"Bloco {i}. {b['title']}. {b['text']} Ideia-chave: {b['keyIdea']}")
    out=f"{ROOT}/public/audio/{slug}-resumo.mp3"
    await edge_tts.Communicate("\n\n".join(parts), VOICES[v]).save(out)
    print(slug, v, os.path.getsize(out))
async def main():
    for a in sys.argv[1:]:
        s,v=a.split(":"); await gen(s,v)
asyncio.run(main())
