# Playwright Automation Exercise

A production-grade Playwright automation framework for [AutomationExercise.com](https://automationexercise.com).

## Features

- **Page Object Model (POM)**: Organized and reusable page structures.
- **Project-based Configuration**: Supports Chromium, Firefox, Webkit, and Mobile Chrome.
- **Parallel Execution**: Tests run in parallel to maximize speed.
- **Global Setup/Auth**: Handles login once and shares the state across all tests to save time.
- **Comprehensive Reporting**: List, HTML, and JSON reporters configured.
- **CI/CD Ready**: Configured for retries, trace, and video on failure.

## Project Structure

```text
PlaywrightAutomationExercise/
├── auth/                 # Saved authentication states
├── pages/                # Page Object Model classes
├── tests/                # Test specifications
│   ├── auth/             # Login and Signup tests
│   ├── cart/             # Shopping cart tests
│   ├── contactUs/        # Contact form tests
│   ├── e2e/              # Full end-to-end checkout flows
│   ├── home/             # Home page tests
│   └── products/         # Product search and detail tests
├── utils/                # Helper functions and shared test data
├── playwright.config.js  # Main Playwright configuration
├── package.json          # Dependencies and scripts
└── .gitignore            # Ignored files
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher)

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Install Playwright browsers:
   ```bash
   npx playwright install
   ```

## Running Tests

- Run all tests:
  ```bash
  npm test
  ```

- Run in headed mode:
  ```bash
  npm run test:headed
  ```

- Run specific project (e.g., Chromium):
  ```bash
  npm run test:chromium
  ```

- Open Playwright UI:
  ```bash
  npm run test:ui
  ```

## Reports

- Show the HTML report:
  ```bash
  npm run report
  ```
