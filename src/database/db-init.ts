import fs from "node:fs";
import path from "node:path";
import knexMev from "../config/knexMev";
import setupAndUseDatabase from "./database.config";

const DB_PATH = path.join(__dirname, "database.db");

async function main() {
  if (fs.existsSync(DB_PATH)) {
    fs.unlinkSync(DB_PATH);
    console.log(`Removed existing database at ${DB_PATH}`);
  }

  try {
    await setupAndUseDatabase();
    await knexMev.destroy();
    console.log(`Database file: ${DB_PATH}`);
  } catch (error) {
    await knexMev.destroy();
    throw error;
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("Failed to seed database:", error);
    process.exit(1);
  });
