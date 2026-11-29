// lib/tts.ts
// Usa variável de ambiente ANTHROPIC_API_KEY via process.env
export async function generateTTS(text: string): Promise<Buffer> {
  // Exemplo de uso seguro (server-side):
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) throw new Error('ANTHROPIC_API_KEY não configurada');
  // Implementação real: chamada à API Anthropic (Claude) ou outro TTS
  // Não expor no client; apenas em rotas server (app/api/tts/route.ts)
  throw new Error('Implementação pendente');
}
