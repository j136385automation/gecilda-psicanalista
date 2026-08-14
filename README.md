# Gecilda Santos — Psicanálise

Site institucional de Gecilda Santos, com atendimento presencial em Campinas/SP e
online para adultos.

## Objetivos

- apresentar a profissional com sobriedade e proximidade;
- explicar o processo sem promessas de resultado;
- facilitar uma primeira conversa pelo WhatsApp;
- proteger a privacidade, evitando a coleta de relatos de saúde no site;
- oferecer uma experiência acessível, responsiva e otimizada para busca.

## Desenvolvimento

```bash
npm install
npm run dev
```

Validação:

```bash
npm run lint
npm test
```

## Deploy no Cloudflare Workers

O projeto usa Vinext e publica o Worker gerado em `dist/server`, com os arquivos
estáticos em `dist/client`. Em Workers Builds, mantenha:

- comando de build: `npm run build`;
- comando de deploy: `npx wrangler deploy`.

O arquivo `wrangler.jsonc` da raiz aponta diretamente para esses artefatos. Este
projeto não usa o adaptador OpenNext. Para projetos antigos configurados apenas
com o comando de deploy padrão, o `postinstall` detecta `WORKERS_CI=1` e gera o
artefato antes do Wrangler; instalações locais não executam esse build adicional.

## Conteúdo a confirmar antes do domínio definitivo

- formação, filiações e registros profissionais que possam ser publicados;
- endereço do consultório ou bairro, caso a cliente queira divulgar;
- disponibilidade de horários;
- domínio oficial para atualizar URL canônica, sitemap e dados estruturados.

## Direitos

© 2026 Gecilda Santos. Conteúdo e identidade visual protegidos. Todos os direitos
reservados. As imagens 4K do projeto foram criadas para esta experiência e devem
ser usadas somente neste contexto ou mediante autorização.
