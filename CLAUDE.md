# CLAUDE.md

## Arquitetura e pastas

Aplicação Next.js (App Router) com TypeScript, gerenciada por pnpm. A estrutura inicial veio da tarefa KAN-16; as dependências e o motivo de cada uma estão no ADR `docs/adr/0001-stack-inicial.md`.

Raiz:
- `package.json` e `pnpm-lock.yaml`: dependências e scripts do projeto.
- `tsconfig.json`: TypeScript em modo estrito, alias `@/*` para `src/*`.
- `next.config.ts`: configuração do Next.js.
- `postcss.config.mjs`: plugin do Tailwind CSS.
- `biome.json`: lint e formatação.
- `vitest.config.mts` e `vitest.setup.ts`: testes com Vitest, jsdom e Testing Library.
- `docs/adr/`: registros de decisões de arquitetura.
- `README.md`: título do projeto.

Aplicação (`src/`):
- `src/app/`: rotas do App Router (`layout.tsx`, `globals.css` e a home em `page.tsx`).
- `src/lib/auth/verify-identity.ts`: verificação de identidade da requisição. Enquanto o provedor de identidade não for definido, nega todo acesso.
- `src/proxy.ts`: proxy do Next.js aplicado a todos os caminhos, sem exceção; responde 401 quando a identidade não é verificada.
- Testes ficam ao lado do código, com o sufixo `.test.ts` ou `.test.tsx`.

O que o sistema faz: A definir pelo Tech Lead.

## Padrões de código e nomenclatura

A definir pelo Tech Lead.

## Bibliotecas aprovadas e proibidas

Aprovadas (ADR `docs/adr/0001-stack-inicial.md`): Next.js, React, TypeScript, Tailwind CSS, Biome, Vitest, Testing Library e jsdom. Dependência nova precisa de ADR.

Proibidas: A definir pelo Tech Lead.

## Como rodar testes, lint e build

- `pnpm install`: instala as dependências.
- `pnpm run dev`: servidor de desenvolvimento.
- `pnpm run test`: testes automatizados (Vitest, execução única).
- `pnpm run lint`: lint e verificação de formatação (Biome).
- `pnpm run typecheck`: gera os tipos de rota do Next.js e roda `tsc --noEmit`.
- `pnpm run build`: build de produção do Next.js.

## Convenções de branch, commit e PR

O branch padrão é `main`. O histórico tem um único commit ("Initial commit"), então não há convenção observável de branch, commit ou PR.

A definir pelo Tech Lead.

## Exemplos de referência

A definir pelo Tech Lead.

## Regras
