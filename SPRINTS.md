# Sprints — Finalização da Página Pessoal

Plano para terminar a página pessoal em **3 sprints de 1 semana**,
seguindo o ritmo do roadmap de estudos.

**Prioridade para publicar** — começar pelos links dos projetos e pelo
contato. Depois, testar a navegação no celular e por teclado.

---

## Sprint 1 — Conteúdo e visual final

> Objetivo: fechar o HTML/CSS de vez. Sem JavaScript novo.

- [x] Corrigir link do LinkedIn (apontar para o meu perfil, não para `/feed/`) ✅ 2026-07-07
- [x] Corrigir link do GitHub (apontar para o meu perfil) ✅ 2026-07-07
- [x] Página pessoal — adicionar link do repositório ou da página publicada ✅ 2026-12-31
- [x] Landing page — adicionar link do repositório ou da demonstração
      (repositório `corte-real`) ✅ 2026-12-31
- [ ] Validar o Corte Real no celular e desktop (menu, galeria, contatos
      e agendamento). Só manter o link e atualizar o texto "Projeto futuro"
      se a página estiver completa.
- [x] Usar `h2` nos títulos Projetos, Habilidades e Sobre mim, mantendo
      as classes atuais dos `span` e os subtítulos em `h3`
- [x] Adicionar ícones nas redes sociais (SVG local)
- [x] Adicionar favicon
- [x] Adicionar `<meta name="description">` no `<head>`
- [x] Gradiente radial suave atrás da foto (aproximar do design de referência)
- [x] Testar em 375, 768 e 1280 px. Conferir se o menu cabe na tela,
      se os cards ficam legíveis e se há rolagem horizontal indesejada ✅ 2026-12-31

## Sprint 2 — JavaScript na página

> Objetivo: dar vida à página. É a sprint mais pesada — casa com a
> semana de JavaScript do roadmap.

- [x] Separar os exercícios de lógica do `script.js` da página
      (mover para um arquivo de estudos, ex.: `exercicios.js`) ✅ 2026-12-31
- [x] Substituir "clique aqui" por uma ação clara, como "Enviar e-mail",
      usando um link `mailto:` ✅ 2026-12-31
- [x] Link `mailto:` testado com sucesso e destinatário confirmado por Derick
- [x] Criar menu hambúrguer para mobile ✅ 2026-12-31
- [x] Destacar no menu o link da seção visível
      ao rolar a página

## Sprint 3 — Publicação e acabamento

> Objetivo: página "terminada" e no ar, com link para o currículo.

- [ ] Publicar no GitHub Pages ou confirmar a URL se já estiver no ar
- [ ] Abrir a URL publicada e conferir foto, estilos, links e contato
- [x] Escrever um `README.md` caprichado (ver seção Documentação) ✅ 2026-12-31
- [x] Revisar acessibilidade: textos `alt`, contraste, navegação por teclado ✅ 2026-12-31
- [x] Definir título da página — Derick Eduardo — Página Pessoal
- [ ] Testar em um celular de verdade
- [x] Revisão final do código (indentação, nomes, comentários) ✅ 2026-12-31

---

## Documentação — o que a página precisa?

Para uma página pessoal, **um bom `README.md` é suficiente**. Não precisa
de documentação além disso. O README deve ter:

- O que é o projeto (1–2 frases)
- Screenshot da página
- Tecnologias usadas (HTML semântico, CSS, JavaScript)
- Link da página publicada (GitHub Pages)
- O que foi aprendido em cada semana do roadmap (opcional, mas valoriza
  o projeto no portfólio)

O `CLAUDE.md` já cumpre o papel de documentação interna de convenções,
e as notas em `docs/` documentam o aprendizado.

---

## Status

| Sprint | Período | Status |
|--------|---------|--------|
| Sprint 1 — Conteúdo e visual | — | Em andamento |
| Sprint 2 — JavaScript | — | Em andamento |
| Sprint 3 — Publicação | — | Publicação a confirmar |
