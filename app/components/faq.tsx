"use client";

import { useState } from "react";

const questions = [
  {
    q: "Como funciona a primeira conversa?",
    a: "É um contato breve para compreender o que motivou sua busca, esclarecer dúvidas e verificar se o trabalho proposto faz sentido para você. A continuidade é combinada somente depois desse primeiro encontro.",
  },
  {
    q: "Preciso saber exatamente o que dizer?",
    a: "Não. Você pode começar pelo que estiver mais presente — ou até pela dificuldade de encontrar palavras. A construção da questão faz parte do próprio processo.",
  },
  {
    q: "O atendimento online funciona como o presencial?",
    a: "As duas modalidades preservam a regularidade e a confidencialidade do encontro. No online, é importante que você esteja em um ambiente reservado e com conexão estável.",
  },
  {
    q: "Quanto tempo dura o processo?",
    a: "Não existe um prazo padrão. Cada percurso tem um tempo singular, revisto ao longo do trabalho conforme suas questões e o que vai sendo elaborado.",
  },
  {
    q: "Qual é a frequência das sessões?",
    a: "Em geral, os encontros acontecem semanalmente e duram cerca de 50 minutos. A frequência é definida em conjunto, de acordo com a necessidade de cada pessoa.",
  },
];

export function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <div className="faq-list">
      {questions.map((item, index) => {
        const isOpen = open === index;
        return (
          <article className="faq-item" key={item.q}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${index}`}
                onClick={() => setOpen(isOpen ? -1 : index)}
              >
                <span>{item.q}</span>
                <span className="faq-icon" aria-hidden="true">{isOpen ? "−" : "+"}</span>
              </button>
            </h3>
            <div id={`faq-answer-${index}`} className="faq-answer" hidden={!isOpen}>
              <p>{item.a}</p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
