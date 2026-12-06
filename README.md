# Automação de Testes E2E - SauceDemo

## 1. Sobre o projeto

Este projeto foi desenvolvido como atividade acadêmica
com o objetivo de aplicar conceitos de qualidade de
software e automação de testes de ponta a ponta (E2E).

O sistema escolhido foi o SauceDemo, um e-commerce
demonstrativo destinado à prática de testes de software.

- Sistema: SauceDemo (Swag Labs)
- URL: https://www.saucedemo.com/
- Autor: João Victor Farias Cruz
- Modalidade: Individual

## 2. Tecnologias utilizadas

- JavaScript
- Cypress 16.5.0
- Mocha
- Node.js
- NPM
- Visual Studio Code
- Git e GitHub

## 3. Funcionalidades testadas

- Login e autenticação de usuários.
- Gerenciamento do carrinho de compras.

## 4. Regras de negócio

### Login

| ID | Regra de negócio |
|---|---|
| RN01 | O sistema deve permitir o acesso de usuários com credenciais válidas. |
| RN02 | O sistema deve impedir o acesso com credenciais inválidas. |
| RN03 | O sistema deve impedir o login quando os campos obrigatórios não forem preenchidos. |

### Carrinho de compras

| ID | Regra de negócio |
|---|---|
| RN04 | O usuário autenticado deve conseguir adicionar produtos ao carrinho. |
| RN05 | O usuário deve conseguir remover produtos do carrinho. |
| RN06 | O carrinho deve permitir a inclusão de diferentes produtos e apresentar a quantidade correta. |

## 5. Casos de teste

| ID | Regra | Cenário | Resultado esperado |
|---|---|---|---|
| CT01 | RN01 | Login com dados válidos | Acessar a página de produtos. |
| CT02 | RN02 | Login com senha incorreta | Exibir mensagem de credenciais inválidas e impedir o acesso. |
| CT03 | RN03 | Login com ambos os campos vazios | Exibir mensagem de obrigatoriedade do usuário e impedir o acesso. |
| CT04 | RN04 | Adicionar um produto | Exibir contador igual a 1 e apresentar o produto no carrinho. |
| CT05 | RN05 | Remover um produto | Remover o produto e ocultar o contador do carrinho vazio. |
| CT06 | RN06 | Adicionar dois produtos diferentes | Exibir contador igual a 2 e apresentar os dois produtos no carrinho. |

## 6. Estrutura do projeto

```text
cypress/
├── e2e/
│   ├── login.cy.js
│   └── carrinho.cy.js
├── fixtures/
└── support/

cypress.config.js
package.json
package-lock.json
.gitignore
README.md
```

## 7. Boas práticas utilizadas

- Utilização nativa do Cypress com Mocha.
- Organização dos testes com describe, context e it.
- Utilização de beforeEach para reduzir repetições.
- Independência entre os casos de teste.
- Seletores específicos por meio do atributo data-test.
- Utilização de asserções para validar os resultados.
- Utilização dos mecanismos nativos de retry do Cypress.
- Ausência de esperas fixas.
- Ausência de Cucumber e Gherkin.

## 8. Instalação e execução

### Pré-requisitos

- Node.js compatível com a versão do Cypress.
- NPM.
- Git.
- Conexão com a internet.

### Instalar as dependências

Após clonar o repositório, acesse a pasta do projeto
pelo terminal e execute:

```bash
npm ci
```

### Executar pela interface gráfica

```bash
npx cypress open
```

Selecione E2E Testing, escolha o navegador e execute
os arquivos de teste disponíveis.

### Executar no modo headless

```bash
npx cypress run
```

## 9. Resultados dos testes

| Funcionalidade | Testes | Aprovados | Reprovados |
|---|---:|---:|---:|
| Login | 3 | 3 | 0 |
| Carrinho | 3 | 3 | 0 |
| Total | 6 | 6 | 0 |

Na execução headless realizada durante o desenvolvimento,
todos os seis testes foram aprovados, apresentando uma
taxa de sucesso de 100%.

## 10. Conclusão

O projeto permitiu aplicar os conceitos de automação
de testes de software, verificando regras de negócio
relacionadas à autenticação e ao gerenciamento de
produtos no carrinho de compras.

A utilização do Cypress possibilitou automatizar os
cenários, validar os resultados esperados e melhorar
a eficiência da execução dos testes.