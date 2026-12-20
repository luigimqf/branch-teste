# ADR 0001: Stack inicial do projeto

- Status: aceito
- Data: 2026-12-17
- Tarefa: KAN-16 (estrutura inicial do projeto)

## Contexto

O repositório não tinha código. A tarefa KAN-16 pede a estrutura inicial do projeto, com testes automatizados, linter e uma página home simples. A regra da empresa "Evitar dependências novas sem ADR" pede que cada dependência entre registrada com o motivo. Como o repositório estava vazio, todas as dependências abaixo são novas.

O perfil do repositório também cita shadcn e zustand. Nenhum critério desta tarefa precisa deles, então ficam fora até haver uso, com um ADR próprio.

## Decisão

Gerenciador de pacotes: pnpm (versão fixada no campo `packageManager` do `package.json`).

Dependências de execução:

| Pacote | Motivo |
| --- | --- |
| `next` | Framework da aplicação (App Router), servidor e build. O `proxy` do Next.js confere a identidade antes de qualquer rota. |
| `react` | Biblioteca de UI exigida pelo Next.js. |
| `react-dom` | Renderização do React no navegador e no servidor, exigida pelo Next.js. |

Dependências de desenvolvimento:

| Pacote | Motivo |
| --- | --- |
| `typescript` | Tipagem estática; usado pelo `pnpm run typecheck` e pelo build do Next.js. |
| `@types/node`, `@types/react`, `@types/react-dom` | Tipos do Node.js e do React para o TypeScript. |
| `tailwindcss` | Estilos utilitários da interface. |
| `@tailwindcss/postcss` | Plugin do PostCSS que integra o Tailwind CSS ao build do Next.js. |
| `@biomejs/biome` | Lint e formatação do código (`pnpm run lint`). |
| `vitest` | Execução dos testes automatizados (`pnpm run test`). |
| `@vitejs/plugin-react` | Plugin de React do Vite, para o Vitest transformar JSX/TSX. |
| `jsdom` | Ambiente de DOM para os testes de componentes no Vitest. |
| `@testing-library/react` | Renderização e consulta de componentes React nos testes. |
| `@testing-library/dom` | Dependência par obrigatória do `@testing-library/react`. |
| `@testing-library/jest-dom` | Matchers de DOM (por exemplo, `toBeInTheDocument`) para os testes. |

## Consequências

- Os comandos do projeto passam a ser `pnpm run test`, `pnpm run lint`, `pnpm run typecheck` e `pnpm run build`.
- Qualquer dependência nova além desta lista precisa de um ADR.
- shadcn e zustand só entram quando uma tarefa precisar deles.
