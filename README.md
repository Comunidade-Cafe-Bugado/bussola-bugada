# Bússola Bugada

[![CI](https://github.com/Comunidade-Cafe-Bugado/bussola-bugada/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Comunidade-Cafe-Bugado/bussola-bugada/actions/workflows/ci.yml)
[![Licença: MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-blue.svg)](LICENSE)

Teste de carreira em tecnologia da Comunidade Café Bugado, para quem está começando. São 30 perguntas sobre o que você gosta de fazer, e o resultado indica qual de nove áreas combina mais com você.

**Faça o teste: [bussola.cafebugado.com.br](https://bussola.cafebugado.com.br)**

![Tela inicial da Bússola Bugada](docs/images/inicio.png)

O resultado é um ponto de partida para estudar, não uma avaliação profissional.

## Funcionalidades

- 30 perguntas, uma por tela, com opção de voltar e trocar a resposta
- Progresso salvo no navegador
- Área principal, as duas seguintes e uma rosa dos ventos com as nove áreas
- Plano de estudos e um dia de trabalho na área, gerados por IA
- Nome e foto do GitHub no topo, se a pessoa quiser

## Tecnologias

React, TypeScript, Vite, Zod, Vitest, Playwright, Gemini e funções do Vercel.

## Como rodar

Você precisa do [Node.js](https://nodejs.org/) 22.12 ou superior e do [pnpm](https://pnpm.io/pt/installation).

```bash
git clone https://github.com/Comunidade-Cafe-Bugado/bussola-bugada.git
cd bussola-bugada
pnpm install
pnpm dev
```

Abra http://localhost:3000. O teste funciona por inteiro sem configuração; só os textos de IA ficam indisponíveis. Para usá-los, veja [como rodar com a IA](CONTRIBUTING.md#rodar-com-a-ia).

## Comandos

| Comando         | O que faz                                                              |
| --------------- | ---------------------------------------------------------------------- |
| `pnpm dev`      | Inicia o projeto em modo de desenvolvimento                            |
| `pnpm build`    | Gera a versão de produção                                              |
| `pnpm check`    | Confere formatação, lint, tipos, testes, build e tamanho do JavaScript |
| `pnpm test`     | Roda os testes de unidade e de tela                                    |
| `pnpm test:e2e` | Roda os testes de ponta a ponta                                        |
| `pnpm format`   | Formata o código                                                       |

## Contribuição

Para participar, chame um dos [líderes do projeto](https://github.com/Comunidade-Cafe-Bugado/.github/blob/main/CONTRIBUTING.md#líderes). Depois, crie sua branch a partir da `develop` e abra o pull request para ela. O [guia deste projeto](CONTRIBUTING.md) explica o fluxo, a estrutura do código, a pontuação e como mudar as perguntas.

Encontrou um problema? Quem é do time pode abrir uma [issue](https://github.com/Comunidade-Cafe-Bugado/bussola-bugada/issues). Para falhas de segurança, use o [relato privado](https://github.com/Comunidade-Cafe-Bugado/bussola-bugada/security/advisories/new).

## Autores

- Dario Reis ([@darioreisjr](https://github.com/darioreisjr))

Veja também [todas as pessoas que contribuíram](https://github.com/Comunidade-Cafe-Bugado/bussola-bugada/graphs/contributors).

## Licença

Distribuído sob a licença [MIT](LICENSE). Feito pela [Comunidade Café Bugado](https://cafebugado.com.br).
