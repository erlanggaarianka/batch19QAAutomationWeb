# Sesi 8 - Selenium WebDriver Test Automation

Automated UI tests built with [Selenium WebDriver](https://www.selenium.dev/) and [Mocha](https://mochajs.org/), using Chrome.

## Prerequisites

- Node.js
- Google Chrome installed (matching ChromeDriver is resolved automatically by `selenium-webdriver`)

## Setup

```bash
npm install
```

## Running the tests

```bash
npm test
```

### With a report

```bash
# Mochawesome HTML report (output in mochawesome-report/)
npm run report-mochawesome

# Simple HTML report (output in report/report.html)
npm run report-simple-html
```

## Project structure

```
test/
  belajarbareng.js   # Login, add-user, and toast-notification flow
```

Test files live in `test/` and are picked up automatically by Mocha.
