# Playwright Tests

Projeto de testes end-to-end (E2E) com [Playwright](https://playwright.dev) e TypeScript, usando o site de demonstração [SauceDemo](https://www.saucedemo.com) como alvo.

## Estrutura

```
playwright-tests/
├── .github/workflows/playwright.yml  # CI no GitHub Actions
├── fixtures/index.ts                 # Fixtures customizadas (páginas e usuário logado)
├── pages/                            # Page Object Model
│   ├── LoginPage.ts
│   ├── InventoryPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
├── tests/                            # Casos de teste
│   ├── login.spec.ts
│   ├── inventory.spec.ts
│   ├── cart.spec.ts
│   └── checkout.spec.ts
├── utils/testData.ts                 # Massa de dados e mensagens
├── playwright.config.ts
└── package.json
```

## Pré-requisitos

- Node.js 18 ou superior
- npm

## Instalação

```bash
npm install
npx playwright install
```

## Executando os testes

```bash
npm test                  # roda todos os testes em todos os navegadores
npm run test:chromium     # roda apenas no Chromium
npm run test:headed       # abre o navegador visualmente
npm run test:ui           # interface gráfica do Playwright (ótimo para depurar)
npm run test:debug        # modo debug passo a passo
npm run report            # abre o último relatório HTML
```

Para rodar um arquivo específico:

```bash
npx playwright test tests/login.spec.ts
```

## Configuração

Copie `.env.example` para `.env` se quiser alterar a URL base:

```bash
cp .env.example .env
```

## Boas práticas usadas

- **Page Object Model**: seletores e ações de cada página ficam isolados em `pages/`.
- **Fixtures**: páginas e login são injetados automaticamente nos testes.
- **Seletores estáveis**: prioriza IDs e `data-test`.
- **Dados separados**: usuários e mensagens ficam em `utils/testData.ts`.
- **Asserções web-first**: `expect` com auto-espera, sem `sleep` ou `waitForTimeout`.
- **Evidências em falha**: screenshot, vídeo e trace são salvos automaticamente.

## Integração Contínua

O workflow em `.github/workflows/playwright.yml` roda os testes a cada push e pull request para `main` ou `master`, e envia o relatório HTML como artefato.

## Como adicionar um novo teste

1. Se for uma nova página, crie uma classe em `pages/` seguindo o padrão das existentes.
2. Registre-a em `fixtures/index.ts` se quiser usá-la como fixture.
3. Crie o arquivo `tests/nome.spec.ts` com seus casos de teste.
