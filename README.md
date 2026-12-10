# TechWeek 2026 — Formulário de Inscrição

Projeto guiado do SENAI Maracanã — Professor Nivaldo Araújo.

Aplicação desenvolvida com **React + Vite**, utilizando React Hook Form, React-Toastify e SweetAlert2.

## Funcionalidades
- Inscrição com nome, e-mail, idade, trilha, turno e aceite dos termos.
- Validação de todos os campos com mensagens específicas.
- Resumo e confirmação dos dados antes do envio.
- Notificações de erro, cancelamento e envio com `toast.promise`.
- Simulação de envio: e-mails terminados em `@erro.com` geram falha proposital.
- Alertas personalizados para confirmação, sucesso e limpeza.
- Formulário bloqueado durante o envio e limpeza após sucesso.
- Layout responsivo para celular e computador.

## Tecnologias
- React 19 + Vite
- React Hook Form
- React-Toastify
- SweetAlert2

## Executar localmente
Requisitos: Node.js 18+ e npm.

```bash
npm install
npm run dev
```

Para validar a compilação de produção:

```bash
npm run build
```

## Testes sugeridos
1. Clique em **Inscrever-me** com todos os campos vazios: devem aparecer seis mensagens e um toast de erro.
2. Teste nome com menos de 3 caracteres, e-mail inválido e idade fora do intervalo 16–100.
3. Preencha tudo corretamente e escolha **Corrigir**: os dados devem continuar no formulário.
4. Preencha tudo corretamente e escolha **Confirmar**: o envio simulado termina em sucesso e exibe a mensagem de boas-vindas.
5. Use um e-mail terminado em `@erro.com`: o toast deve informar a falha e os dados devem permanecer.
6. Clique em **Limpar** e confirme a ação no alerta.

## Entrega
Repositório: https://github.com/Naneko1/inscricao-semana-tecnologia

Para os três prints solicitados pelo professor, capture no navegador:
- formulário com os seis erros de validação;
- janela de confirmação com o resumo preenchido;
- janela de sucesso após confirmar o envio.

`node_modules` não deve ser incluída na entrega.
