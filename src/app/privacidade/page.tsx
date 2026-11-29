import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: "Como o Clássicos Livres usa o seu e-mail e os seus dados, conforme a LGPD.",
};

export default function Page() {
  return (
    <div className="mx-auto max-w-[800px] px-5 pb-16 pt-28">
      <p className="eyebrow">LGPD · Lei nº 13.709/2018</p>
      <h1 className="mt-3 font-serif text-4xl font-bold md:text-5xl">Política de Privacidade</h1>
      <p className="mt-2 text-sm text-muted">Última atualização: 29 de novembro de 2026.</p>

      <div className="mt-8 space-y-6 leading-relaxed">
        <section>
          <h2 className="font-serif text-2xl font-bold">Quem somos</h2>
          <p className="mt-2">
            O <strong>Clássicos Livres</strong> é um projeto de Thiago Fillipe Soares que resume clássicos
            em domínio público, em português, gratuitamente. Contato do responsável:{" "}
            <a className="underline" href="mailto:thiagollipe@gmail.com">thiagollipe@gmail.com</a>.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-bold">Que dados coletamos</h2>
          <p className="mt-2">
            Ao criar uma conta, coletamos apenas o seu <strong>e-mail</strong>. A senha é guardada
            de forma criptografada pela Amazon Web Services (Cognito) — o projeto não vê, não guarda
            e não tem acesso à sua senha. Não coletamos nome, endereço, documento, telefone nem
            dados de pagamento. O progresso de leitura, os favoritos e os downloads ficam salvos
            apenas no seu aparelho, e não são enviados a nenhum servidor.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-bold">Para que usamos o seu e-mail</h2>
          <ul className="mt-2 list-disc pl-6">
            <li>Criar e manter a sua conta, e confirmar que o e-mail é seu.</li>
            <li>Liberar os downloads em PDF, EPUB e TXT e o modo offline.</li>
            <li>Recuperar o acesso, caso você esqueça a senha.</li>
            <li>Avisar sobre mudanças importantes na sua conta ou no serviço.</li>
          </ul>
          <p className="mt-2">Não vendemos, alugamos nem compartilhamos o seu e-mail com terceiros para propaganda.</p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-bold">Base legal (LGPD)</h2>
          <p className="mt-2">
            Tratamos o seu e-mail com base no seu <strong>consentimento</strong> (art. 7º, I da LGPD),
            dado ao marcar a caixa de concordância na criação da conta, e na execução do serviço
            que você pediu (art. 7º, V). Você pode retirar o consentimento a qualquer momento
            pedindo a exclusão da conta — ver “Seus direitos” abaixo.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-bold">Onde os dados ficam</h2>
          <p className="mt-2">
            As contas ficam no Amazon Cognito, na região us-east-2 (Estados Unidos), sob as
            proteções da Amazon Web Services. O site em si é hospedado no GitHub Pages e não
            tem banco de dados próprio nem rastreadores de terceiros.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-bold">Seus direitos</h2>
          <p className="mt-2">
            Você pode pedir, a qualquer momento, a confirmação, o acesso, a correção ou a
            exclusão dos seus dados, pelo e-mail{" "}
            <a className="underline" href="mailto:thiagollipe@gmail.com">thiagollipe@gmail.com</a>.
            Ao excluir a conta, o seu cadastro e o acesso aos downloads são apagados; o progresso
            salvo no seu aparelho continua lá até você limpar os dados do navegador. A leitura
            dos resumos continua aberta e gratuita, com ou sem conta.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-bold">Menores de 18 anos</h2>
          <p className="mt-2">
            A leitura do site é livre para todas as idades. Para criar uma conta, menores de
            18 anos precisam da autorização de um responsável.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-bold">Mudanças nesta política</h2>
          <p className="mt-2">
            Se esta política mudar, a data no topo desta página será atualizada e, em caso
            de mudança importante, avisaremos por e-mail.
          </p>
        </section>
      </div>
    </div>
  );
}
