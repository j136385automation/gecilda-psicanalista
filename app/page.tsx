import Link from "next/link";
import { Faq } from "./components/faq";
import { Reveal } from "./components/reveal";
import { WhatsAppForm } from "./components/whatsapp-form";

const whatsapp =
  "https://wa.me/5519994463479?text=Ol%C3%A1%2C%20Gecilda.%20N%C3%A3o%20estou%20bem%20e%20gostaria%20de%20conversar%20sobre%20os%20atendimentos.";

const signals = [
  {
    number: "01",
    title: "A ansiedade não dá descanso",
    text: "O corpo permanece em alerta, os pensamentos aceleram e até os momentos de pausa parecem difíceis.",
  },
  {
    number: "02",
    title: "Algo se repete nas relações",
    text: "As pessoas mudam, mas conflitos, afastamentos ou escolhas parecem levar sempre ao mesmo lugar.",
  },
  {
    number: "03",
    title: "Uma perda mudou tudo",
    text: "Luto, separação ou transições importantes pedem tempo e um lugar protegido para serem elaborados.",
  },
  {
    number: "04",
    title: "Por fora, tudo segue. Por dentro, não.",
    text: "Cansaço, vazio ou uma sensação difícil de nomear podem ser o começo de uma pergunta importante.",
  },
];

const principles = [
  ["Escuta singular", "Sem fórmulas prontas. O trabalho nasce da sua história, das suas palavras e do seu tempo."],
  ["Presença e continuidade", "Um espaço regular, sustentado com atenção, clareza e respeito aos combinados."],
  ["Confidencialidade", "Cuidado com a sua privacidade e discrição em cada etapa do processo."],
];

export default function Home() {
  return (
    <main className="site-shell">
      <header className="site-header" aria-label="Cabeçalho principal">
        <a className="brand" href="#inicio" aria-label="Gecilda Santos — voltar ao início">
          <span className="brand-monogram" aria-hidden="true">GS</span>
          <span className="brand-lockup">
            <span className="brand-name">Gecilda Santos</span>
            <span className="brand-role">Psicanalista</span>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Navegação principal">
          <a href="#escuta">A escuta</a>
          <a href="#sobre">Sobre</a>
          <a href="#atendimento">Atendimento</a>
          <a href="#duvidas">Dúvidas</a>
        </nav>

        <a className="header-cta" href={whatsapp} target="_blank" rel="noreferrer">
          Quero conversar <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="hero" id="inicio" aria-labelledby="hero-title">
        <div className="hero-orb hero-orb-one" aria-hidden="true" />
        <div className="hero-orb hero-orb-two" aria-hidden="true" />
        <div className="hero-grain" aria-hidden="true" />

        <div className="hero-copy">
          <p className="eyebrow hero-kicker">Psicanálise · Campinas/SP e online</p>
          <h1 id="hero-title">
            Está se sentindo mal<br />
            e precisa <em>conversar?</em>
          </h1>
          <p className="hero-answer">Eu estou aqui para escutar.</p>
          <p className="hero-intro">
            Você não precisa dar conta de tudo sozinho. Aqui, sua fala encontra tempo,
            presença e confidencialidade — para compreender o que pesa e encontrar uma
            forma mais própria de seguir.
          </p>

          <div className="hero-actions">
            <a className="button button-light" href={whatsapp} target="_blank" rel="noreferrer">
              Conversar com Gecilda <span aria-hidden="true">↗</span>
            </a>
            <a className="text-link text-link-light" href="#escuta">
              Conhecer a escuta <span aria-hidden="true">↓</span>
            </a>
          </div>

          <div className="hero-meta" aria-label="Informações do atendimento">
            <span>Adultos</span>
            <span>Online e presencial</span>
            <span>Primeiro contato sem compromisso</span>
          </div>
        </div>

        <div className="hero-art" aria-label="Retrato de Gecilda Santos em seu consultório">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/gecilda-santos-hero.webp"
            alt="Gecilda Santos, psicanalista, em seu consultório"
            width="1086"
            height="1448"
            fetchPriority="high"
          />
          <div className="hero-art-wash" aria-hidden="true" />
          <div className="hero-signature-card">
            <span aria-hidden="true">“</span>
            <p>Às vezes, o primeiro alívio é descobrir que você não precisa explicar tudo de uma vez.</p>
            <small>Gecilda Santos · Psicanalista</small>
          </div>
          <div className="hero-seal" aria-hidden="true">
            <span>escuta</span><i>•</i><span>presença</span><i>•</i><span>cuidado</span>
          </div>
        </div>

        <a className="scroll-cue" href="#escuta" aria-label="Rolar para conhecer a escuta">
          <span>Role para sentir</span><i aria-hidden="true" />
        </a>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          <span>um lugar para dizer</span><i>✦</i><span>um tempo para compreender</span><i>✦</i><span>um espaço para escolher</span><i>✦</i>
          <span>um lugar para dizer</span><i>✦</i><span>um tempo para compreender</span><i>✦</i><span>um espaço para escolher</span><i>✦</i>
        </div>
      </div>

      <section className="section signals-section" id="escuta" aria-labelledby="signals-title">
        <Reveal className="section-intro section-intro-split">
          <div>
            <p className="eyebrow eyebrow-dark">Quando procurar</p>
            <p className="section-index">01 — A escuta</p>
          </div>
          <div>
            <h2 id="signals-title">Há um ponto em que suportar deixa de ser força e começa a ser solidão.</h2>
            <p>
              Você não precisa esperar uma crise maior. A análise também pode começar por uma
              inquietação, por um padrão que se repete ou pela sensação de não estar vivendo como gostaria.
            </p>
          </div>
        </Reveal>

        <div className="signal-grid">
          {signals.map((item, index) => (
            <Reveal className="card-reveal" delay={index * 90} key={item.number}>
              <article className="signal-card">
                <span>{item.number}</span>
                <div className="signal-line" aria-hidden="true" />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="conversation-section" aria-labelledby="conversation-title">
        <div className="conversation-image" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/gecilda-silk-4k.webp" alt="" width="3840" height="2160" loading="lazy" />
        </div>
        <Reveal className="conversation-copy">
          <p className="eyebrow">Talvez você não saiba por onde começar</p>
          <h2 id="conversation-title">Pode começar dizendo apenas: <em>“não estou bem”.</em></h2>
          <p>
            Não é necessário organizar toda a sua história antes do primeiro contato. Uma mensagem
            simples é suficiente para abrir a conversa.
          </p>
          <a className="button button-champagne" href={whatsapp} target="_blank" rel="noreferrer">
            Enviar uma mensagem <span aria-hidden="true">↗</span>
          </a>
        </Reveal>
      </section>

      <section className="about-section" id="sobre" aria-labelledby="about-title">
        <div className="about-visual">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/gecilda-santos-retrato.webp"
            alt="Retrato profissional de Gecilda Santos, psicanalista"
            width="640"
            height="640"
            loading="lazy"
          />
          <div className="about-image-caption">
            <span>Gecilda Santos</span>
            <span>Psicanalista</span>
          </div>
        </div>

        <div className="about-copy">
          <Reveal>
            <p className="eyebrow eyebrow-dark">Sobre</p>
            <p className="section-index">02 — Gecilda Santos</p>
            <h2 id="about-title">Uma escuta que não apressa a sua história.</h2>
            <div className="about-prose">
              <p>
                Sou Gecilda Santos, psicanalista. Acompanho adultos que desejam compreender
                seus conflitos, elaborar momentos difíceis e reconhecer aquilo que se repete
                sem que percebam.
              </p>
              <p>
                Meu trabalho oferece presença atenta, escuta sem julgamento e um enquadre
                cuidadoso. Não parto de respostas prontas: cada processo é construído a partir
                da singularidade de quem chega.
              </p>
            </div>
          </Reveal>

          <div className="identity-grid" aria-label="Informações profissionais">
            <div><strong>Atuação</strong><span>Psicanálise com adultos</span></div>
            <div><strong>Modalidades</strong><span>Presencial e online</span></div>
            <div><strong>Base</strong><span>Campinas, São Paulo</span></div>
            <div><strong>Alcance online</strong><span>Brasil e exterior</span></div>
          </div>

          <div className="principle-list">
            {principles.map(([title, text], index) => (
              <div key={title}>
                <span>0{index + 1}</span>
                <p><strong>{title}</strong>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="method-section" id="atendimento" aria-labelledby="method-title">
        <Reveal className="method-heading">
          <div>
            <p className="eyebrow">Como funciona</p>
            <p className="section-index section-index-light">03 — O percurso</p>
          </div>
          <h2 id="method-title">Um começo simples. Um processo construído com tempo.</h2>
        </Reveal>

        <Reveal className="steps-wrap">
          <ol className="steps">
            <li>
              <span>01</span>
              <div><h3>Você envia uma mensagem</h3><p>Um contato breve pelo WhatsApp é suficiente. Não é preciso contar questões íntimas no formulário.</p></div>
              <i aria-hidden="true">↗</i>
            </li>
            <li>
              <span>02</span>
              <div><h3>Conversamos inicialmente</h3><p>Gecilda explica formato, disponibilidade, frequência e demais combinados com clareza.</p></div>
              <i aria-hidden="true">↗</i>
            </li>
            <li>
              <span>03</span>
              <div><h3>O percurso ganha forma</h3><p>Se fizer sentido para ambos, os encontros seguem com regularidade e respeito ao seu tempo.</p></div>
              <i aria-hidden="true">↗</i>
            </li>
          </ol>
        </Reveal>

        <div className="modality-grid">
          <Reveal delay={80}>
            <article className="modality-card">
              <span className="modality-icon" aria-hidden="true">⌂</span>
              <p className="eyebrow">Presencial</p>
              <h3>Em Campinas/SP</h3>
              <p>Para quem prefere estar fisicamente no consultório, em um ambiente reservado e acolhedor.</p>
            </article>
          </Reveal>
          <Reveal delay={160}>
            <article className="modality-card modality-card-accent">
              <span className="modality-icon" aria-hidden="true">◉</span>
              <p className="eyebrow">Online</p>
              <h3>Onde você estiver</h3>
              <p>Atendimento para adultos no Brasil e no exterior, com privacidade e conexão estável.</p>
            </article>
          </Reveal>
        </div>
      </section>

      <section className="editorial-quote" aria-label="Reflexão">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/gecilda-consultorio-4k.webp"
          alt="Luz do fim da tarde atravessando um consultório"
          width="3840"
          height="2160"
          loading="lazy"
        />
        <div className="editorial-quote-overlay" aria-hidden="true" />
        <Reveal className="editorial-quote-copy">
          <span aria-hidden="true">“</span>
          <blockquote>
            Quando aquilo que dói encontra palavra, já não precisa ocupar tudo em silêncio.
          </blockquote>
          <p>Um convite à escuta, não uma promessa de respostas prontas.</p>
        </Reveal>
      </section>

      <section className="section faq-section" id="duvidas" aria-labelledby="faq-title">
        <Reveal className="faq-heading">
          <p className="eyebrow eyebrow-dark">Antes de começar</p>
          <p className="section-index">04 — Dúvidas</p>
          <h2 id="faq-title">Perguntas que podem aparecer antes do primeiro encontro.</h2>
          <p>Se a sua dúvida não estiver aqui, escreva diretamente para Gecilda.</p>
          <a className="text-link" href={whatsapp} target="_blank" rel="noreferrer">
            Fazer outra pergunta <span aria-hidden="true">↗</span>
          </a>
        </Reveal>
        <Reveal delay={120}><Faq /></Reveal>
      </section>

      <section className="contact-section" id="contato" aria-labelledby="contact-title">
        <div className="contact-glow" aria-hidden="true" />
        <Reveal className="contact-copy">
          <p className="eyebrow">Seu primeiro passo pode ser pequeno</p>
          <h2 id="contact-title">Está se sentindo mal e precisa conversar?</h2>
          <p className="contact-answer">Eu estou aqui.</p>
          <p>
            Escreva apenas o necessário. Gecilda responde pessoalmente e explica como funciona,
            sem compromisso de continuidade.
          </p>
          <dl>
            <div><dt>WhatsApp</dt><dd>(19) 99446-3479</dd></div>
            <div><dt>Modalidades</dt><dd>Online e presencial em Campinas/SP</dd></div>
            <div><dt>Horários</dt><dd>Combinados conforme disponibilidade</dd></div>
          </dl>
        </Reveal>
        <Reveal className="contact-form-wrap" delay={120}><WhatsAppForm /></Reveal>
      </section>

      <aside className="care-note" aria-label="Orientação para emergências">
        <strong>Este canal não realiza atendimento de urgência.</strong>
        <span>
          Em caso de risco imediato, procure um serviço de emergência ou ligue para o SAMU
          pelo 192. Para apoio emocional, o CVV atende gratuitamente pelo 188.
        </span>
      </aside>

      <footer className="site-footer">
        <div className="footer-top">
          <div>
            <a className="footer-brand" href="#inicio">Gecilda Santos</a>
            <p className="footer-role">Psicanalista</p>
            <p>Escuta cuidadosa para adultos, presencialmente em Campinas e online.</p>
          </div>
          <nav aria-label="Navegação do rodapé">
            <p>Navegue</p>
            <a href="#escuta">A escuta</a>
            <a href="#sobre">Sobre Gecilda</a>
            <a href="#atendimento">Atendimento</a>
            <a href="#duvidas">Dúvidas</a>
          </nav>
          <div className="footer-contact">
            <p>Contato</p>
            <a href={whatsapp} target="_blank" rel="noreferrer">WhatsApp ↗</a>
            <a href="mailto:gecildass172345@gmail.com">gecildass172345@gmail.com</a>
            <a href="https://instagram.com/gecildapsicanalise" target="_blank" rel="noreferrer">@gecildapsicanalise ↗</a>
            <Link href="/privacidade">Política de privacidade</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 Gecilda Santos. Conteúdo e identidade visual protegidos. Todos os direitos reservados.</p>
          <p>Imagens utilizadas sob autorização ou licença. Site informativo; não substitui atendimento de urgência.</p>
        </div>
      </footer>

      <a className="floating-contact" href={whatsapp} target="_blank" rel="noreferrer" aria-label="Conversar com Gecilda Santos no WhatsApp">
        <span className="floating-pulse" aria-hidden="true" />
        <span>Quero conversar</span>
        <i aria-hidden="true">↗</i>
      </a>
    </main>
  );
}
