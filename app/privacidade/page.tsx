import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Política de Privacidade | Gecilda Santos",
  description: "Como este site lida com informações e links de contato.",
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <main className="legal-page">
      <Link className="legal-back" href="/">← Voltar ao site</Link>
      <p className="eyebrow eyebrow-dark">Privacidade</p>
      <h1>Política de Privacidade</h1>
      <p className="legal-updated">Última atualização: 13 de agosto de 2026.</p>

      <div className="legal-content">
        <section>
          <h2>Sobre este site</h2>
          <p>
            Este site apresenta os atendimentos de Gecilda Santos e oferece caminhos para contato.
            Ele não realiza atendimento clínico, triagem, diagnóstico ou atendimento de
            urgência diretamente pela página.
          </p>
        </section>
        <section>
          <h2>Dados informados no contato</h2>
          <p>
            O pequeno formulário solicita apenas seu primeiro nome e o tipo de informação que
            você procura. Esses dados não são armazenados pelo site: eles são usados somente
            para montar uma mensagem que você poderá enviar pelo WhatsApp.
          </p>
          <p>
            Para sua proteção, evite inserir dados de saúde ou relatos íntimos em páginas e
            formulários públicos. Informações compartilhadas após a abertura do WhatsApp serão
            tratadas no canal escolhido por você.
          </p>
        </section>
        <section>
          <h2>Serviços externos</h2>
          <p>
            Ao acessar WhatsApp, Instagram ou seu aplicativo de e-mail, passam a valer também
            as políticas de privacidade e os recursos de segurança desses serviços. Este site
            não controla o tratamento realizado por essas plataformas.
          </p>
        </section>
        <section>
          <h2>Cookies e medição</h2>
          <p>
            Na versão atual, não são usados cookies de publicidade nem ferramentas próprias de
            análise comportamental. Se isso mudar, esta política deverá ser revisada antes da
            ativação dos novos recursos.
          </p>
        </section>
        <section>
          <h2>Contato</h2>
          <p>
            Dúvidas sobre privacidade podem ser enviadas para{" "}
            <a href="mailto:gecildass172345@gmail.com">gecildass172345@gmail.com</a>.
          </p>
        </section>
      </div>
    </main>
  );
}
