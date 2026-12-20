## Contexto

O repositório `branch-teste` não tem código: só `README.md`, `CLAUDE.md` e um `.gitignore` (que ignora `.issue-pilot`). A tarefa KAN-16 pede a estrutura inicial do projeto, com testes automatizados, linter e uma página home simples. A stack e os comandos vêm do perfil do repositório: Next.js, TypeScript, Biome, Tailwind (shadcn e zustand também constam do perfil, mas nenhum critério desta tarefa precisa deles, então não entram agora), com pnpm e os comandos `pnpm run test`, `pnpm run lint`, `pnpm run typecheck` e `pnpm run build`.

O critério "Estrutura inicial consolidada" não é verificável como está escrito; ele foi traduzido em AC-1 (o projeto compila e passa no typecheck). O AC-5 não vem da tarefa: decorre da regra "Toda rota pública exige autenticação" (v3), porque a home é uma rota exposta.

O feedback do checkpoint 2 da v3 pediu "Reverter ultimo commit". O último commit do histórico era `1c10d2c` ("feat: home exibe texto de site de teste para o issue-pilot (T-6)"). A reversão desfez a entrega de T-6: a home voltou a ter só o `h1` e o parágrafo originais. Por isso o AC-6 (texto de site de teste na home), que só T-6 cobria, deixou de valer e saiu da lista. O número AC-6 não é reaproveitado.

O pedido do revisor no PR, aplicado nesta versão, diz: "src/app/page.tsx mudar para 'Branch Teste'". O pedido não diz qual texto do arquivo muda. A leitura adotada é a do título: hoje o `h1` de `src/app/page.tsx` exibe "branch-teste" (o nome do projeto), e passa a exibir "Branch Teste". O parágrafo "Estrutura inicial do projeto." não muda. Nenhum critério de aceite muda: o AC-4 exige um título visível, sem fixar o texto.

Dúvidas abertas para o PO e o Tech Lead:
1. Qual provedor ou mecanismo de identidade o projeto vai usar. Até ser definido, a verificação de identidade nega todo acesso (falha fechada), e a home só é vista em teste, com a identidade simulada.
2. O pedido do revisor cita só `src/app/page.tsx`. O título da aba do navegador (`metadata.title` em `src/app/layout.tsx`) continua "branch-teste"; se também deve virar "Branch Teste", é um pedido novo.

Critérios de aceite:
- AC-1: O repositório contém um projeto Next.js com TypeScript gerenciado por pnpm, e `pnpm run build` e `pnpm run typecheck` terminam sem erro.
- AC-2: `pnpm run test` executa a suíte de testes automatizados e termina com sucesso, incluindo ao menos um teste da página home.
- AC-3: `pnpm run lint` executa o Biome sobre o código do projeto e termina sem erros.
- AC-4: Para uma requisição com identidade verificada, a rota `/` renderiza uma página home simples com um título (heading de nível 1) visível.
- AC-5: Uma requisição à rota `/` sem identidade verificada não recebe o conteúdo da home: a resposta é 401.

## Regras aplicáveis

- "Toda rota pública exige autenticação" (v3, blocker): toda rota da aplicação passa pelo proxy do Next.js, que confere a identidade antes de executar; sem identidade verificada, a resposta é 401 (AC-5). Nenhuma exceção é declarada nesta tarefa. A troca do texto do título não toca o proxy nem a verificação de identidade.
- "As rotas de /public exigem autenticação" (v8, blocker): a spec não cria rota em `/public`; o proxy cobre todos os caminhos sem exceção. Não são criados arquivos estáticos na pasta `public/` do Next.js.
- "Nunca registrar dados pessoais em logs" (v1, blocker): o proxy e a verificação de identidade não registram cookies, cabeçalhos de autorização, tokens nem dados pessoais; respostas 401 não ecoam o que veio na requisição. Esta versão só troca um texto fixo da home, sem log novo.
- "Evitar dependências novas sem ADR" (v1, aviso): as dependências continuam registradas no ADR `docs/adr/0001-stack-inicial.md` (T-1). Esta versão não acrescenta nem remove dependência.

A base de conhecimento foi consultada (texto e título da home, nome do projeto) e não trouxe trecho aplicável; nenhum documento é citado.

## Design técnico

A estrutura proposta nas versões anteriores continua valendo (raiz com `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `biome.json`, `vitest.config.mts`, `vitest.setup.ts`, `.gitignore`, `docs/adr/0001-stack-inicial.md` e `CLAUDE.md`; aplicação em `src/app/layout.tsx`, `src/app/globals.css`, `src/app/page.tsx`, `src/lib/auth/verify-identity.ts` e `src/proxy.ts`). A reversão da v3 (T-7) já foi entregue.

Delta desta versão:
- `src/app/page.tsx`: o texto do `h1` passa de "branch-teste" para "Branch Teste". As classes do Tailwind e o parágrafo "Estrutura inicial do projeto." ficam como estão.
- `src/app/page.test.tsx`: o teste do heading de nível 1 passa a esperar o nome acessível "Branch Teste".
- Fora do delta: `src/app/layout.tsx` (`metadata.title`), `README.md` e o `name` do `package.json` continuam "branch-teste".

Contrato: a única rota é `/`, que responde 401 sem identidade verificada. Banco: nenhum.

## Plano

- T-1: [feito] Criar a base do projeto. Cobre AC-1.
- T-2: [feito] Configurar o Biome e o script `lint`. Cobre AC-3.
- T-3: [feito] Configurar o Vitest com Testing Library e jsdom, e o script `test`. Cobre AC-2.
- T-4: [feito] Criar layout, CSS global e a home, com o teste da home. Cobre AC-2 e AC-4.
- T-5: [feito] Criar a verificação de identidade e o proxy, com testes. Cobre AC-4 e AC-5.
- T-6: [invalidada] Acrescentar o texto de site de teste à home. Deixou de valer com o feedback da v3; o AC-6 saiu da spec.
- T-7: [feito] Reverter o commit `1c10d2c` (T-6) com `git revert`. Cobre AC-2 e AC-4.
- T-8: Trocar o texto do `h1` da home em `src/app/page.tsx` de "branch-teste" para "Branch Teste" e ajustar o teste em `src/app/page.test.tsx` para o novo texto. Cobre AC-2 e AC-4. Testes esperados: a home renderiza um heading de nível 1 visível com o nome "Branch Teste"; `pnpm run lint`, `pnpm run typecheck`, `pnpm run test` e `pnpm run build` terminam sem erro.

## Histórico

- v1: primeira versão.
- v2: aplica o feedback do checkpoint 2: a home ganha o texto "Este é um site de teste para o issue-pilot." (AC-6, T-6). As demais tarefas continuam como estão.
- v3: aplica o feedback do checkpoint 2 "Reverter ultimo commit": invalida T-6, remove o AC-6 e acrescenta T-7, que reverte o commit `1c10d2c`. As demais tarefas continuam como estão.
- v4: aplica o pedido do revisor no PR ("src/app/page.tsx mudar para 'Branch Teste'"): acrescenta T-8, que troca o texto do `h1` da home para "Branch Teste" e ajusta o teste. Critérios de aceite e demais tarefas continuam como estão.
