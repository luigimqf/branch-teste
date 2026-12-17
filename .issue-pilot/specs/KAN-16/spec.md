## Contexto

O repositório `branch-teste` não tem código: só `README.md`, `CLAUDE.md` e um `.gitignore` (que ignora `.issue-pilot`). A tarefa KAN-16 pede a estrutura inicial do projeto, com testes automatizados, linter e uma página home simples. A stack e os comandos vêm do perfil do repositório: Next.js, TypeScript, Biome, Tailwind (shadcn e zustand também constam do perfil, mas nenhum critério desta tarefa precisa deles, então não entram agora), com pnpm e os comandos `pnpm run test`, `pnpm run lint`, `pnpm run typecheck` e `pnpm run build`.

O critério "Estrutura inicial consolidada" não é verificável como está escrito; ele foi traduzido em AC-1 (o projeto compila e passa no typecheck). O AC-5 não vem da tarefa: decorre da regra "Toda rota pública exige autenticação" (v3), porque a home é uma rota exposta.

O feedback do checkpoint 2 desta versão pede "Reverter ultimo commit". O último commit do histórico é `1c10d2c` ("feat: home exibe texto de site de teste para o issue-pilot (T-6)"). Reverter esse commit desfaz a entrega de T-6: a home volta a ter só o `h1` e o parágrafo originais. Por isso o AC-6 (texto de site de teste na home), que só T-6 cobria, deixa de valer e sai da lista. O número AC-6 não é reaproveitado.

Dúvidas abertas para o PO e o Tech Lead:
1. Qual provedor ou mecanismo de identidade o projeto vai usar. Até ser definido, a verificação de identidade nega todo acesso (falha fechada), e a home só é vista em teste, com a identidade simulada.

Critérios de aceite:
- AC-1: O repositório contém um projeto Next.js com TypeScript gerenciado por pnpm, e `pnpm run build` e `pnpm run typecheck` terminam sem erro.
- AC-2: `pnpm run test` executa a suíte de testes automatizados e termina com sucesso, incluindo ao menos um teste da página home.
- AC-3: `pnpm run lint` executa o Biome sobre o código do projeto e termina sem erros.
- AC-4: Para uma requisição com identidade verificada, a rota `/` renderiza uma página home simples com um título (heading de nível 1) visível.
- AC-5: Uma requisição à rota `/` sem identidade verificada não recebe o conteúdo da home: a resposta é 401.

## Regras aplicáveis

- "Toda rota pública exige autenticação" (v3, blocker): toda rota da aplicação passa pelo proxy do Next.js, que confere a identidade antes de executar; sem identidade verificada, a resposta é 401 (AC-5). Nenhuma exceção é declarada nesta tarefa. A reversão de T-6 não toca o proxy.
- "As rotas de /public exigem autenticação" (v8, blocker): a spec não cria rota em `/public`; o proxy cobre todos os caminhos sem exceção. Não são criados arquivos estáticos na pasta `public/` do Next.js.
- "Nunca registrar dados pessoais em logs" (v1, blocker): o proxy e a verificação de identidade não registram cookies, cabeçalhos de autorização, tokens nem dados pessoais; respostas 401 não ecoam o que veio na requisição. A reversão só remove texto fixo da home.
- "Evitar dependências novas sem ADR" (v1, aviso): as dependências continuam registradas no ADR `docs/adr/0001-stack-inicial.md` (T-1). A reversão não acrescenta nem remove dependência.

A base de conhecimento foi consultada anteriormente (estrutura de projeto, autenticação de rotas, dependências) e não trouxe trecho aplicável; nenhum documento é citado.

## Design técnico

A estrutura proposta nas versões anteriores continua valendo (raiz com `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `biome.json`, `vitest.config.mts`, `vitest.setup.ts`, `.gitignore`, `docs/adr/0001-stack-inicial.md` e `CLAUDE.md`; aplicação em `src/app/layout.tsx`, `src/app/globals.css`, `src/app/page.tsx`, `src/lib/auth/verify-identity.ts` e `src/proxy.ts`).

Delta desta versão: reverter o commit `1c10d2c` (T-6) com um commit de reversão novo (`git revert`), sem reescrever o histórico. O efeito esperado:
- `src/app/page.tsx`: perde o parágrafo com o texto "Este é um site de teste para o issue-pilot."; mantém o `h1` e o parágrafo originais.
- `src/app/page.test.tsx`: perde o teste do texto de site de teste; o teste do `h1` continua.

Contrato: a única rota é `/`, que responde 401 sem identidade verificada. Banco: nenhum.

## Plano

- T-1: [feito] Criar a base do projeto. Cobre AC-1.
- T-2: [feito] Configurar o Biome e o script `lint`. Cobre AC-3.
- T-3: [feito] Configurar o Vitest com Testing Library e jsdom, e o script `test`. Cobre AC-2.
- T-4: [feito] Criar layout, CSS global e a home, com o teste da home. Cobre AC-2 e AC-4.
- T-5: [feito] Criar a verificação de identidade e o proxy, com testes. Cobre AC-4 e AC-5.
- T-6: [invalidada] Acrescentar o texto de site de teste à home. Deixa de valer com o feedback; o AC-6 sai da spec.
- T-7: Reverter o último commit (`1c10d2c`, T-6) com `git revert`, deixando a home sem o parágrafo do texto de site de teste e `src/app/page.test.tsx` sem o teste correspondente. Cobre AC-2 e AC-4. Testes esperados: a home renderiza o `h1`; a home não exibe mais o texto "Este é um site de teste para o issue-pilot."; `pnpm run lint`, `pnpm run typecheck`, `pnpm run test` e `pnpm run build` terminam sem erro.

## Histórico

- v1: primeira versão.
- v2: aplica o feedback do checkpoint 2: a home ganha o texto "Este é um site de teste para o issue-pilot." (AC-6, T-6). As demais tarefas continuam como estão.
- v3: aplica o feedback do checkpoint 2 "Reverter ultimo commit": invalida T-6, remove o AC-6 e acrescenta T-7, que reverte o commit `1c10d2c`. As demais tarefas continuam como estão.
