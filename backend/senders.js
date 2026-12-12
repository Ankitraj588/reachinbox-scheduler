require("dotenv").config();
const nodemailer = require("nodemailer");

const senderConfig = [1, 2, 3].map((number) => ({
  number,
  user: process.env[`SENDER_${number}_USER`],
  pass: process.env[`SENDER_${number}_PASS`],
}));

const missingSenders = senderConfig
  .filter(({ user, pass }) => !user || !pass)
  .map(({ number }) => number);

if (missingSenders.length > 0) {
  throw new Error(
    `Missing Ethereal credentials for sender(s): ${missingSenders.join(", ")}`,
  );
}

const senders = senderConfig.map(({ number, user, pass }) => ({
  number,
  user,
  transporter: nodemailer.createTransport({
    host: "smtp.ethereal.email",
    port: 587,
    secure: false,
    auth: { user, pass },
  }),
}));

module.exports = { senders };
