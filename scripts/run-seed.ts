import { getPlatformProxy } from "wrangler";
import { seedDatabase } from "./seed-data";

async function main() {
  const { env } = await getPlatformProxy<{ D1: D1Database }>();
  await seedDatabase(env.D1);
  process.exit(0);
}

main().catch((error) => {
  console.error("Seeding failed:", error);
  process.exit(1);
});
