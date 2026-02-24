import * as child from 'child_process';

async function globalTeardown() {
  try {
    child.exec(`allure generate ./artifacts/allure-results -o ./artifacts/allure-report --clean --single-file`);
    console.info(`Allure report was generated!`);
  } catch (error) {
    throw new Error(`Error deleting files in directory: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

export default globalTeardown;
