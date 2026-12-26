# Como contribuir

Obrigado por ajudar a Bússola Bugada. Este guia explica o fluxo de trabalho e as
regras do projeto. Para rodar o app, veja o [README](README.md).

## Antes de começar

- Para participar, chame um dos [líderes do projeto](https://github.com/Comunidade-Cafe-Bugado/.github/blob/main/CONTRIBUTING.md#líderes). Só quem é do time abre issues e pull requests.
- Procure nas issues se o assunto já está em discussão.
- Para mudanças grandes, como uma área nova ou uma tela nova, abra uma issue antes de escrever código.
- Leia [AGENTS.md](AGENTS.md): ele resume as regras de arquitetura e de interface, e vale para pessoas e para agentes de IA.

## Fluxo

1. Crie sua branch a partir da `develop`, com o tipo da mudança no nome: `feat/rosa-acessivel`, `fix/clique-duplo`, `docs/readme`.
2. Faça commits pequenos, em [Conventional Commits](#commits).
3. Rode `pnpm check` e `pnpm test:e2e` antes de abrir o PR. Na primeira vez, instale o navegador com `pnpm exec playwright install chromium`.
4. Abra o PR para a `develop` e preencha o modelo. Um assunto por PR.

| Destino   | Aprovações | Como entra                                       |
| --------- | ---------- | ------------------------------------------------ |
| `develop` | 1          | squash; o título do PR vira a mensagem do commit |
| `main`    | 2          | merge commit, só a partir da `develop`           |

Ninguém faz push direto na `develop` nem na `main`. O CI roda em todo PR e precisa passar.

## Rodar com a IA

A IA roda numa função da Vercel em `api/career-content.ts`. Com `pnpm dev`, a seção de IA mostra que ela não está disponível. Para usá-la localmente:

1. Copie `.env.example` para `.env` e preencha `GEMINI_API_KEY` e `GEMINI_MODEL`. Crie a chave em https://aistudio.google.com/apikey.
2. Associe a pasta ao projeto da Vercel e rode a interface com o endpoint:

```bash
pnpm dlx vercel link   # uma vez
pnpm dlx vercel dev
```

## Estrutura

```
api/
  career-content.ts   função da Vercel; único lugar que conhece a chave
src/
  App.tsx             escolhe a tela e conecta as features
  domain/             regras puras, sem React e sem rede
    questions.ts      as 30 perguntas e seus pontos, baixadas à parte
    quiz-shape.ts     quantas respostas tem cada pergunta
    careers.ts        textos de cada área
    scoring.ts        cálculo do ranking
    quiz.ts           estado do teste (reducer)
  features/
    start/            tela inicial e busca do perfil no GitHub
    quiz/             tela de pergunta
    results/          tela de resultado e conteúdo da IA
  lib/                progresso salvo no localStorage e carregamento das perguntas
  ui/                 componentes sem regra de negócio
  styles/             tokens.css (cores, espaços, fontes) e global.css
e2e/                  testes de ponta a ponta
scripts/              checagem do tamanho do JavaScript
docs/brand/           logo e mascote em alta resolução, fonte dos arquivos de public/brand
```

Regras de dependência: `domain` não importa nada de fora dele, `ui` não
conhece regras de negócio e uma feature não importa outra.

## Commits

O formato é `tipo(escopo opcional): descrição`, em português e no imperativo:

```
feat: mostra as duas áreas seguintes no resultado
fix(quiz): ignora o segundo clique de um clique duplo
docs: explica a pontuação no README
```

Tipos usados: `feat`, `fix`, `refactor`, `test`, `docs`, `style`, `chore`,
`ci`, `perf`.

Uma mudança que quebra compatibilidade, como apagar o progresso salvo de quem
está no meio do teste, leva `!` depois do tipo (`feat!: ...`) ou um rodapé
`BREAKING CHANGE: ...` no corpo do commit.

## Releases

A versão é gerada pelo workflow `.github/workflows/auto-release.yml`, sem passo
manual:

- Ele roda só depois que o CI passa num push na `main`. As outras branches não
  geram versão.
- Lê os commits desde a última tag `vX.Y.Z` e decide o salto:

  | Commits desde a última tag            | Nova versão |
  | ------------------------------------- | ----------- |
  | Algum com `!` ou `BREAKING CHANGE`    | major       |
  | Algum `feat`                          | minor       |
  | Algum `fix`                           | patch       |
  | Só `docs`, `chore`, `test`, `ci` etc. | nenhuma     |

- Cria a tag no commit que o CI testou e publica a release com a lista de
  mudanças.

Por isso o tipo do commit importa: um `fix` escrito como `chore` não gera
versão.

## Código

- TypeScript com `strict`. Sem `any`, sem `!` e sem `as` para silenciar erro.
- Identificadores em inglês; interface, documentação e mensagens em português
  do Brasil.
- Exportação nomeada. Componente em `PascalCase.tsx`, hook em `useNome.ts`,
  demais arquivos em `kebab-case.ts`.
- Estado derivável não é guardado. `useEffect` só sincroniza com algo externo
  ao React.
- Dado externo (GitHub, Gemini, armazenamento) entra como `unknown` e passa
  por `zod`.
- Erros viram estados tipados. A interface escolhe a mensagem; código HTTP
  nunca aparece para a pessoa.
- Comentário explica o motivo, não o que o código faz.
- Teste fica ao lado do arquivo testado. Correção de bug começa com um teste
  que falha.
- Nenhum teste chama o GitHub ou o Gemini de verdade.

## Interface

- Cores, espaços, raios e fontes vêm de `src/styles/tokens.css`. Estilo de
  componente usa CSS Modules.
- Sem emoji e sem exclamação. Títulos e botões sem ponto final.
- WCAG 2.2 AA: contraste de 4,5:1 para texto, foco visível, alvo de toque de
  44 px, tudo funcionando só com teclado.
- O axe roda nas três telas em `pnpm test:e2e` e não pode encontrar violação.
- Sem rolagem horizontal em 320 px.
- O JavaScript inicial tem limite de 85 KB com gzip (`pnpm check:size`).
  Carregue sob demanda o que não for usado na tela inicial.

## Como funciona a pontuação

Cada resposta dá pontos a uma ou mais áreas, como em
`{ frontend: 2, uiux: 2 }`. Somar os pontos e escolher o maior total não é
justo: algumas áreas aparecem em muito mais respostas do que outras e venceriam
quase sempre.

Por isso, `src/domain/scoring.ts` compara cada área com o que ela somaria se a
pessoa respondesse ao acaso:

```
nota = (pontos obtidos - pontos esperados ao acaso) / desvio padrão ao acaso
```

A área com a maior nota vence. Quando a diferença entre as duas primeiras fica
abaixo de `CLOSE_SCORE_GAP` (0,25), a tela avisa que elas ficaram próximas.

Os testes em `src/domain/scoring.test.ts` garantem que:

- em 20 mil testes ao acaso, cada área vence entre 0,7 e 1,33 vez a sua parte
  justa (com 9 áreas, entre 7,8% e 14,8% das vezes);
- quem sempre escolhe a resposta mais forte de uma área recebe essa área, nas
  nove.

## Como adicionar ou mudar uma pergunta

Mudanças nas perguntas mudam o resultado de todo mundo. Explique no PR o motivo.

1. Edite `src/domain/questions.ts`. Cada pergunta tem `text` e uma lista de
   `answers`, e cada resposta tem `text` e `points`.
2. Use só as áreas de `CAREERS` em `src/domain/types.ts`. Toda resposta precisa
   de ao menos um ponto.
3. Rode `pnpm test`. Se os testes de equilíbrio falharem, ajuste os pontos;
   não mude os limites do teste. Para ver a tabela de equilíbrio de cada área,
   rode `node docs/revisao-perguntas/simular.ts`.
4. Se mudar a quantidade de perguntas ou de respostas, atualize
   `ANSWER_COUNTS` em `src/domain/quiz-shape.ts` e o teste que confere o total em
   `src/domain/questions.test.ts`. As perguntas ficam fora do JavaScript
   inicial, e `ANSWER_COUNTS` permite validar o progresso salvo sem baixá-las.

O progresso salvo guarda o índice das respostas. Mudar a ordem ou a quantidade
de respostas de uma pergunta altera o resultado de quem está no meio do teste.
Nesse caso, aumente o número em `STORAGE_KEY` (`src/lib/storage.ts`), coloque a
chave antiga em `LEGACY_KEYS` e use `feat!` no commit.

## Segurança e segredos

- Nunca versione `.env` nem cole chaves em issues, PRs ou commits.
- Segredo nunca vai em variável `VITE_*`: ela é embutida no JavaScript do
  navegador. A chave do Gemini fica só em `api/`.
- Texto vindo da IA é renderizado com `react-markdown`. `dangerouslySetInnerHTML`
  é bloqueado pelo lint.
- Mudou a Content Security Policy em `vercel.json`? O teste
  `e2e/security.spec.ts` aplica a mesma política; rode-o.
- Achou uma falha de segurança? Não abra issue pública. Use o [relato privado](https://github.com/Comunidade-Cafe-Bugado/bussola-bugada/security/advisories/new).

## Variáveis de ambiente

| Variável         | Onde             | Uso                    |
| ---------------- | ---------------- | ---------------------- |
| `GEMINI_API_KEY` | Vercel ou `.env` | Chave da API do Gemini |
| `GEMINI_MODEL`   | Vercel ou `.env` | Modelo usado           |

Sem as variáveis, o app funciona e só a seção de IA fica indisponível.

## Publicação

A `main` vai para produção em https://bussola.cafebugado.com.br, e cada PR ganha um preview na Vercel. As variáveis ficam em **Settings > Environment Variables**.

- Confira se o modelo do Gemini ainda está ativo antes de publicar: https://ai.google.dev/gemini-api/docs/deprecations
- O endpoint `/api/career-content` é público. Ele precisa de um limite de requisições no Firewall da Vercel.
- Os cabeçalhos de segurança, incluindo a Content Security Policy, ficam em `vercel.json`.

## Problemas comuns

- **A seção de IA diz que a IA não está disponível.** Com `pnpm dev`, isso é o
  esperado. Com `vercel dev` ou na Vercel, confira as duas variáveis e se o
  modelo ainda existe.
- **O perfil do GitHub não carrega.** A API do GitHub limita requisições sem
  login. Espere alguns minutos ou continue sem GitHub.
- **`pnpm check:size` falhou.** O JavaScript inicial passou de 85 KB. Carregue
  sob demanda o que não for necessário na primeira tela.
