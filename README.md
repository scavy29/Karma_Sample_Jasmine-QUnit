# 🚀 Karma + BrowserStack Test Suite

This repository contains a basic test automation setup using **Karma** and **Jasmine**, integrated with **BrowserStack** for cross-browser testing.

---

## 📦 Tech Stack

* Test Runner: Karma
* Framework: Jasmine
* Cloud Testing: BrowserStack

---

## 📁 Project Structure

```
.
├── src/                # Source files
│   └── sum.js
│
├── test/               # Test specs
│   └── sum.spec.js
│
├── karma.conf.js       # Karma configuration
├── package.json
└── README.md
```

---

## ⚙️ Setup

### 1. Clone the repo

```
git clone <your-repo-url>
cd <repo-name>
```

### 2. Install dependencies

```
npm install
```

---

## 🔐 Environment Variables (BrowserStack)

Create a `.env` file in the root:

```
BROWSERSTACK_USERNAME=your_username
BROWSERSTACK_ACCESS_KEY=your_access_key
```

> ⚠️ Do not commit credentials to Git

---

## 🧪 Running Tests

### ▶️ Run locally

```
npx karma start
```

### ☁️ Run on BrowserStack

Ensure your `karma.conf.js` is configured with BrowserStack and run:

```
npx karma start
```

---

## 🌐 Browser Configuration

Example (Desktop):

```js
customLaunchers: {
  bs_chrome_win: {
    base: 'BrowserStack',
    browser: 'Chrome',
    os: 'Windows',
    os_version: '11'
  }
}
```

---

## 🏗️ Build & Test Metadata

You can define build and test names:

```js
browserStack: {
  build: `Karma Build - ${Date.now()}`,
  name: "Smoke Tests"
}
```

---

## ⚠️ Common Issues

### ❌ `module is not defined`

* Karma runs in browser, not Node.js
* Avoid using `module.exports` without a bundler

### ❌ Tests timing out

* Ensure:

  ```js
  singleRun: true,
  autoWatch: false
  ```

### ❌ No tests executed

* Check file paths in `karma.conf.js`

---

## 💡 Notes

* Karma works best for browser-based unit testing
* For modern end-to-end testing, consider:

  - [Playwright](https://playwright.dev/)
  - [Cypress](https://www.cypress.io/)

---

## 📌 Future Improvements

* Add test coverage reports
* Integrate CI/CD (GitHub Actions / Azure Pipelines)
* Add cross-browser matrix execution
* Improve test reporting

---

## 🤝 Contributing

Feel free to fork this repo and experiment with additional test cases or configurations.

---
