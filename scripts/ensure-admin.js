const fs = require("fs");
const path = require("path");
const { MongoClient } = require("mongodb");
const bcrypt = require("bcryptjs");

function loadEnv() {
  const raw = fs.readFileSync(path.join(__dirname, "..", ".env.local"), "utf8");
  const env = {};
  for (const line of raw.split(/\r?\n/)) {
    if (!line || line.startsWith("#") || !line.includes("=")) continue;
    const i = line.indexOf("=");
    env[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  return env;
}

(async () => {
  const env = loadEnv();
  if (!env.MONGODB_URI) throw new Error("MONGODB_URI missing in .env.local");

  const client = await MongoClient.connect(env.MONGODB_URI);
  const db = client.db("rvEventsDB");
  const email = (env.ADMIN_EMAIL || "maha@rvevents.co").toLowerCase();
  const password = env.ADMIN_PASSWORD || "maha@123456";
  const name = env.ADMIN_NAME || "RV Events Admin";
  const hash = await bcrypt.hash(password, 10);

  // Single-admin system: upsert target email, remove other admin accounts
  await db.collection("admins").updateOne(
    { email },
    {
      $set: {
        name,
        email,
        password: hash,
        role: "admin",
        updatedAt: new Date(),
      },
      $setOnInsert: { createdAt: new Date() },
    },
    { upsert: true }
  );
  const removed = await db.collection("admins").deleteMany({ email: { $ne: email } });

  await client.close();
  console.log("Admin ready for", email);
  if (removed.deletedCount) console.log("Removed other admin accounts:", removed.deletedCount);
  console.log("Password set from ADMIN_PASSWORD");
})().catch((e) => {
  console.error("FAILED:", e.message);
  process.exit(1);
});
