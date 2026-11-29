export const metadata = { title: "Sobre" };
export default function Page() {
  return (
    <article className="mx-auto max-w-2xl space-y-4 px-5 pb-10 pt-28 text-lg">
      <h1 className="font-serif text-5xl font-bold">Sobre o Clássicos Livres</h1>
      <p>Obras em domínio público, resumidas em português do Brasil por texto original deste projeto. Sem cadastro, sem paywall.</p>
      <p>Cada obra mostra autor, ano de falecimento e fonte. Quando o texto integral depende de tradução, conferimos a licença na página da fonte antes de afirmar que é livre.</p>
    </article>
  );
}
