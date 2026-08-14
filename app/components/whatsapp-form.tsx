"use client";

import { FormEvent, useState } from "react";

export function WhatsAppForm() {
  const [name, setName] = useState("");
  const [modality, setModality] = useState("Quero saber como funciona");

  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = encodeURIComponent(
      `Olá, Gecilda. Meu nome é ${name}. ${modality}. Não estou bem e gostaria de conversar sobre os atendimentos.`,
    );
    window.open(`https://wa.me/5519994463479?text=${message}`, "_blank", "noopener,noreferrer");
  }

  return (
    <form className="contact-form" onSubmit={send}>
      <div className="field">
        <label htmlFor="name">Como posso chamar você?</label>
        <input
          id="name"
          name="name"
          autoComplete="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Seu primeiro nome"
          required
        />
      </div>
      <div className="field">
        <label htmlFor="modality">O que você procura?</label>
        <select
          id="modality"
          name="modality"
          value={modality}
          onChange={(event) => setModality(event.target.value)}
        >
          <option>Quero saber como funciona</option>
          <option>Tenho interesse em atendimento online</option>
          <option>Tenho interesse em atendimento presencial</option>
          <option>Quero tirar uma dúvida</option>
        </select>
      </div>
      <button className="button button-contact" type="submit">
        Quero conversar no WhatsApp <span aria-hidden="true">↗</span>
      </button>
      <p className="form-note">
        Para preservar sua privacidade, não pedimos que relate questões pessoais neste site.
        A conversa continua diretamente no WhatsApp.
      </p>
    </form>
  );
}
