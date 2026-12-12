const nodemailer = require("nodemailer");

(async () => {
  const account = await nodemailer.createTestAccount();
  console.log("USER:", account.user);
  console.log("PASS:", account.pass);

  const transporter = nodemailer.createTransport({
    host: "smtp.ethereal.email",
    port: 587,
    auth: { user: account.user, pass: account.pass },
  });

  const info = await transporter.sendMail({
    from: account.user,
    to: "someone@example.com",
    subject: "Ethereal test",
    text: "It works",
  });

  console.log("Preview URL:", nodemailer.getTestMessageUrl(info));
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
