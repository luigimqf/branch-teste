## Contexto

O repositório `branch-teste` não tem código: só `README.md`, `CLAUDE.md` e um `.gitignore` (que ignora `.issue-pilot`). A tarefa KAN-16 pede a estrutura inicial do projeto, com testes automatizados, linter e uma página home simples. A stack e os comandos vêm do perfil do repositório: Next.js, TypeScript, Biome, Tailwind (shadcn e zustand também constam do perfil, mas nenhum critério desta tarefa precisa deles, então não entram agora), com pnpm e os comandos `pnpm run test`, `pnpm run lint`, `pnpm run typecheck` e `pnpm run build`.

O critério "Estrutura inicial consolidada" não é verificável como está escrito; ele foi traduzido em AC-1 (o projeto compila e passa no typecheck). O AC-5 não vem da tarefa: decorre da regra "Toda rota pública exige autenticação" (v3), porque a home é uma rota exposta. O AC-6 vem do feedback do checkpoint 2: a home ganha um texto dizendo que é um site de teste para o issue-pilot.

Dúvidas abertas para o PO e o Tech Lead:
1. Qual provedor ou mecanismo de identidade o projeto vai usar. Até ser definido, a verificação de identidade nega todo acesso (falha fechada), e a home só é vista em teste, com a identidade simulada.

Critérios de aceite:
- AC-1: O repositório contém um projeto Next.js com TypeScript gerenciado por pnpm, e `pnpm run build` e `pnpm run typecheck` terminam sem erro.
- AC-2: `pnpm run test` executa a suíte de testes automatizados e termina com sucesso, incluindo ao menos um teste da página home.
- AC-3: `pnpm run lint` executa o Biome sobre o código do projeto e termina sem erros.
- AC-4: Para uma requisição com identidade verificada, a rota `/` renderiza uma página home simples com um título (heading de nível 1) visível.
- AC-5: Uma requisição à rota `/` sem identidade verificada não recebe o conteúdo da home: a resposta é 401.
- AC-6: A página home exibe, visível, o texto "Este é um site de teste para o issue-pilot.".

## Regras aplicáveis

- "Toda rota pública exige autenticação" (v3, blocker): toda rota da aplicação passa pelo proxy do Next.js, que confere a identidade antes de executar; sem identidade verificada, a resposta é 401 (AC-5). Nenhuma exceção é declarada nesta tarefa (não há health check nem webhook). O texto novo da home (AC-6) não muda isso: ele só é servido depois da verificação de identidade.
- "As rotas de /public exigem autenticação" (v8, blocker): a spec não cria rota em `/public`; e, como o proxy cobre todos os caminhos sem exceção, qualquer rota futura em `/public` também passa pela verificação de identidade. Não são criados arquivos estáticos na pasta `public/` do Next.js.
- "Nunca registrar dados pessoais em logs" (v1, blocker): o proxy e a verificação de identidade não registram cookies, cabeçalhos de autorização, tokens nem dados pessoais; mensagens de erro e respostas 401 não ecoam o que veio na requisição. O texto novo da home é fixo e não contém dados pessoais.
- "Evitar dependências novas sem ADR" (v1, aviso): todas as dependências são novas, porque o repositório está vazio. Elas entram registradas no ADR `docs/adr/0001-stack-inicial.md` (T-1), com o motivo de cada uma: Next.js, React, TypeScript, Tailwind CSS, Biome, Vitest, Testing Library e jsdom. shadcn e zustand ficam fora até haver uso. A mudança do feedback (T-6) não acrescenta dependência.

A base de conhecimento foi consultada (estrutura de projeto, autenticação de rotas, dependências) e não trouxe trecho aplicável a esta tarefa; nenhum documento é citado.

## Design técnico

O `CLAUDE.md` deixa estrutura, padrões, bibliotecas e comandos "A definir pelo Tech Lead". Esta spec propõe a estrutura abaixo, baseada no perfil do repositório; ao ser aprovada, ela é registrada no `CLAUDE.md` (T-1) para servir de referência.

Arquivos na raiz:
- `package.json`: projeto com pnpm; scripts `dev`, `build` (`next build`), `start`, `test` (Vitest em modo de execução única), `lint` (Biome em modo de verificação), `typecheck` (`tsc --noEmit`).
- `pnpm-lock.yaml`: gerado pelo pnpm.
- `tsconfig.json`: TypeScript em modo estrito, alias `@/*` para `src/*`.
- `next.config.ts`: configuração mínima do Next.js.
- `postcss.config.mjs`: plugin do Tailwind CSS.
- `biome.json`: lint e formatação, ignorando `.next`, `node_modules`, `coverage` e `.issue-pilot`.
- `vitest.config.mts` e `vitest.setup.ts`: ambiente jsdom, plugin de React, alias `@/*`, matchers do Testing Library.
- `.gitignore`: mantém `.issue-pilot` e acrescenta `node_modules`, `.next`, `coverage`, `next-env.d.ts` e arquivos `.env*`.
- `docs/adr/0001-stack-inicial.md`: ADR com as dependências e o motivo de cada uma.
- `CLAUDE.md`: seções de arquitetura, bibliotecas e comandos atualizadas com o que esta tarefa entrega.

Aplicação (App Router, em `src/`):
- `src/app/layout.tsx`: layout raiz, com `lang="pt-BR"` e o CSS global.
- `src/app/globals.css`: importa o Tailwind.
- `src/app/page.tsx`: home simples, componente síncrono, com um `h1` com o nome do projeto e um parágrafo curto, estilizados com Tailwind. Sem dados pessoais e sem chamadas externas. Pelo feedback do checkpoint 2, ganha um parágrafo a mais, abaixo do existente, com o texto fixo "Este é um site de teste para o issue-pilot.", estilizado com Tailwind no mesmo padrão do parágrafo atual.
- `src/lib/auth/verify-identity.ts`: função que recebe a requisição e diz se a identidade foi verificada. Enquanto o provedor não for definido (dúvida 1), devolve sempre "não verificada".
- `src/proxy.ts` (convenção do Next.js 16; nas versões anteriores, `src/middleware.ts`): aplicado a todos os caminhos, sem exceção; chama a verificação de identidade e responde 401 sem corpo sensível quando ela falha; caso contrário, segue para a rota.

Testes (Vitest):
- `src/app/page.test.tsx`: a home renderiza o `h1` e o texto "Este é um site de teste para o issue-pilot.".
- `src/proxy.test.ts`: com a verificação de identidade simulada como verdadeira, a requisição a `/` segue; como falsa, a resposta é 401; a resposta 401 não contém cookies nem cabeçalhos da requisição.
- `src/lib/auth/verify-identity.test.ts`: sem provedor configurado, a função nega.

Contrato: a única rota é `/`, que responde 401 sem identidade verificada. Banco: nenhum.

## Plano

- T-1: Criar a base do projeto: `package.json` com os scripts, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `.gitignore` atualizado, o ADR `docs/adr/0001-stack-inicial.md` e as seções do `CLAUDE.md`. Cobre AC-1. Testes esperados: `pnpm install` conclui; `pnpm run typecheck` e `pnpm run build` terminam sem erro.
- T-2: Configurar o Biome (`biome.json`) e o script `lint`. Cobre AC-3. Testes esperados: `pnpm run lint` termina sem erros sobre o código do projeto; um erro de lint introduzido de propósito faz o comando falhar.
- T-3: Configurar o Vitest (`vitest.config.mts`, `vitest.setup.ts`) com Testing Library e jsdom, e o script `test`. Cobre AC-2. Testes esperados: `pnpm run test` executa a suíte e termina com sucesso.
- T-4: Criar `src/app/layout.tsx`, `src/app/globals.css` e a home em `src/app/page.tsx`, com o teste `src/app/page.test.tsx`. Cobre AC-2 e AC-4. Testes esperados: a home renderiza um heading de nível 1 com o nome do projeto.
- T-5: Criar `src/lib/auth/verify-identity.ts` e `src/proxy.ts`, aplicados a todos os caminhos, com os testes `src/proxy.test.ts` e `src/lib/auth/verify-identity.test.ts`. Cobre AC-4 e AC-5. Testes esperados: com identidade verificada (simulada), `/` segue para a home; sem identidade, a resposta é 401; a verificação sem provedor configurado nega; a resposta 401 e os logs não contêm cookies, tokens nem dados pessoais.
- T-6: Acrescentar à home em `src/app/page.tsx` um parágrafo com o texto fixo "Este é um site de teste para o issue-pilot.", estilizado com Tailwind, e um teste novo em `src/app/page.test.tsx`. Cobre AC-6. Testes esperados: a home renderiza, visível, o texto "Este é um site de teste para o issue-pilot."; o teste do `h1` continua passando; `pnpm run lint`, `pnpm run typecheck` e `pnpm run test` terminam sem erro.

## Histórico

- v1: primeira versão.
- v2: aplica o feedback do checkpoint 2: a home ganha o texto "Este é um site de teste para o issue-pilot." (AC-6, T-6). As demais tarefas continuam como estão.
