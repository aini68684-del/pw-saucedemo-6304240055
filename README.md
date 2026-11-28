# Playwright Automation Testing - SauceDemo

Project ini merupakan implementasi pengujian otomatis menggunakan **Playwright Test** dengan pendekatan **Page Object Model (POM)**.

Pengujian dilakukan pada website [SauceDemo](https://www.saucedemo.com/) menggunakan tiga browser, yaitu Chromium, Firefox, dan WebKit.

## Workflow Status

![Playwright Tests](https://github.com/aini68684-del/pw-saucedemo-6304240055/actions/workflows/playwright.yml/badge.svg)

## Teknologi yang Digunakan

- Node.js
- Playwright Test
- JavaScript
- Page Object Model (POM)
- GitHub Actions

## Instalasi

Pastikan Node.js sudah terpasang, kemudian jalankan perintah berikut:

```bash
npm install
```

Instal browser Playwright:

```bash
npx playwright install chromium firefox webkit
```

## Menjalankan Pengujian Lokal

Menjalankan seluruh pengujian:

```bash
npx playwright test
```

Menjalankan pengujian berdasarkan browser:

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

Menjalankan pengujian dengan tampilan browser:

```bash
npx playwright test --headed
```

Melihat HTML report:

```bash
npx playwright show-report
```

## Struktur Folder

```text
pw-saucedemo/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── pages/
│   ├── LoginPage.js
│   ├── InventoryPage.js
│   ├── CartPage.js
│   └── CheckoutPage.js
├── tests/
│   ├── 01-login-pertama.spec.js
│   ├── login.spec.js
│   ├── inventory.spec.js
│   ├── checkout.spec.js
│   ├── problem-user.spec.js
│   └── fixtures.js
├── playwright.config.js
├── package.json
├── package-lock.json
└── README.md
```

## Cakupan Pengujian

- Pengujian login berhasil dan gagal.
- Pengujian penambahan dan penghapusan produk dari keranjang.
- Pengujian sorting nama dan harga produk.
- Pengujian proses checkout.
- Pengujian akun `standard_user` dan `problem_user`.
- Pengujian lintas browser menggunakan Chromium, Firefox, dan WebKit.

## Continuous Integration

Project ini menggunakan GitHub Actions untuk menjalankan pengujian otomatis setiap terjadi push ke branch `main` atau Pull Request.

Pengujian dijalankan menggunakan **matrix strategy** pada tiga browser:

- Chromium
- Firefox
- WebKit

Setiap browser menghasilkan HTML report sebagai artifact yang dapat diunduh melalui GitHub Actions.