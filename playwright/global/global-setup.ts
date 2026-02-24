import fs from 'fs';

async function globalSetup() {
  const dir = './artifacts/allure-results';
  try {
    fs.rm(dir, { force: true, recursive: true }, (err) => {
      if (err) {
        throw err;
      }
      console.info(`Removed previous test results!`);
    });
  } catch (error) {
    throw new Error(`Error deleting files in directory: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

export default globalSetup;
