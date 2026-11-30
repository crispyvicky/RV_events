const fs = require("fs");
const path = require("path");
const { MongoClient } = require("mongodb");

function loadEnv() {
  const raw = fs.readFileSync(path.join(__dirname, "..", ".env.local"), "utf8");
  const env = {};
  for (const line of raw.split(/\r?\n/)) {
    if (!line || line.startsWith("#") || !line.includes("=")) continue;
    const i = line.indexOf("=");
    env[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^"|"$/g, "");
  }
  return env;
}

(async () => {
  const env = loadEnv();
  const client = await MongoClient.connect(env.MONGODB_URI);
  const db = client.db("rvEventsDB");
  const before = await db.collection("settings").findOne({ key: "company" });
  console.log("BEFORE:", JSON.stringify(before, null, 2));

  await db.collection("settings").updateOne(
    { key: "company" },
    {
      $set: {
        key: "company",
        email: "maha@rvevents.co",
        phone: before?.phone || "+91 90598 14164",
        companyName: before?.companyName || "RV EVENTS",
        address: before?.address || "Hyderabad & Kakinada",
        gstPercent: before?.gstPercent ?? 18,
        updatedAt: new Date(),
      },
      $setOnInsert: { createdAt: new Date() },
    },
    { upsert: true }
  );

  const after = await db.collection("settings").findOne({ key: "company" });
  console.log("AFTER:", JSON.stringify(after, null, 2));
  await client.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
