const fs = require("fs");
const path = require("path");
const nodemailer = require("nodemailer");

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
  const transporter = nodemailer.createTransport({
    host: env.SMTP_HOST || "smtp.gmail.com",
    port: Number(env.SMTP_PORT || 587),
    secure: false,
    auth: {
      user: env.SMTP_USER,
      pass: String(env.SMTP_PASS || "").replace(/\s+/g, ""),
    },
  });

  try {
    await transporter.verify();
    console.log("SMTP_OK", env.SMTP_USER);
  } catch (e) {
    console.log("SMTP_FAIL", e.message);
    process.exit(1);
  }
})();
