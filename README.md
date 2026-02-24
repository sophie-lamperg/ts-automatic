# Playwright Automation Framework Test Task

## Dependencies used

- Node.js
- Playwright
- Type Script
- Allure
- Prettier
- ESLint

### Prerequisites

- Node.js

You need to have Node.js 22.14.0 version at least (https://nodejs.org/en/) installed (Node.js LTS version recommended)

- Chrome
- Visual Studio Code

You need to have Visual Studio Code (https://code.visualstudio.com/download) installed or any other IDE to run tests

### Installing allure commandline:

Allure requires Java 11 or higher

npm install -g allure-commandline

Linux:

-   `sudo apt-add-repository ppa:qameta/allure`
-   `sudo apt-get update`
-   `sudo apt-get install allure`

Mac OS X:

-   `brew install allure`

For getting more information please visit https://docs.qameta.io/allure/

### Running project

- Open Terminal

- Type `npm run setup` and wait all packages will be downloaded and installed

- Copy and rename the `.env_example` file to `.env` and fill it with the required values.

### Run tests

- Type `npm run playwright:run:headed` to run all test cases in headed mode in Chrome browser.

- Type `npm run playwright:run:headless` to run all test cases in headless mode in Chrome browser.


### Other run options

- Type `npm run playwright:run:all:headless` to run all test cases in headless mode(this will execute all tests in Chrome, Firefox and Webkit browsers in headless mode)

- Type `npm run playwright:run:all:headed` to run all test cases in headed mode(this will execute all tests in Chrome, Firefox and Webkit browsers in headed mode)

- Type `npm run playwright:run:all:chrome:headless` to run all test cases in headed mode(this will execute all tests just in Chrome in headless mode)

- Type `npm run playwright:run:all:chrome:headed` to run all test cases in headed mode(this will execute all tests just in Chrome in headed(UI) mode)

- Type `npm run playwright:run:all:firefox:headless` to run all test cases in headed mode(this will execute all tests just in Firefox browser in headless mode)

- Type `npm run playwright:run:all:firefox:headed` to run all test cases in headed mode(this will execute all tests just in Firefox browser in headed(UI) mode)

- Type `npm run playwright:run:all:webkit:headless` to run all test cases in headed mode(this will execute all tests just in Webkit browser in headless mode)

- Type `npm run playwright:run:all:webkit:headed` to run all test cases in headed mode(this will execute all tests just in Webkit browser in headed(UI) mode)

- Type `npm run playwright:run:headed ${specName}` to run all test cases inside one spec in headed mode

- Type `npm run playwright:run ${specName}` to run all test cases inside one spec in headless mode

### Open report

- Type `npm run playwright:report` to open Playwright report

- Type `npm run allure:report` to open Allure report

### Linter

- To format code use `npm run lint`.

- To fix format issues use `npm run lint:fix`.

NOTES:
1. You should create your own static user and add it to the `.env` file
2. Try to cover as much as possible test cases listed https://www.automationexercise.com/test_cases
3. Create PRs for each part of the cases(not for every test case)
4. Assign reviewer only when PR is ready