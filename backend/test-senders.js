const nodemailer = require("nodemailer");
const { senders } = require("./senders");

async function testSenders() {
  for (const sender of senders) {
    const info = await sender.transporter.sendMail({
      from: `"ReachInbox Test ${sender.number}" <${sender.user}>`,
      to: "test@example.com",
      subject: `ReachInbox sender ${sender.number} test`,
      text: `This test email was sent using Ethereal sender ${sender.number}.`,
    });

    console.log(`Sender ${sender.number}: ${sender.user}`);
    console.log(`Message ID: ${info.messageId}`);
    console.log(`Preview: ${nodemailer.getTestMessageUrl(info)}`);
  }
}

testSenders()
  .then(() => process.send?.("done"))
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
