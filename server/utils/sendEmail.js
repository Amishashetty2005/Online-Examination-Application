const nodemailer = require("nodemailer");

const sendEmail = async (to, userId, password) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "your_email@gmail.com",
        pass: "your_app_password",
      },
    });

    const mailOptions = {
      from: "your_email@gmail.com",
      to: to,
      subject: "Exam Login Credentials",
      html: `
        <h2>Online Exam Login Details</h2>
        <p><b>User ID:</b> ${userId}</p>
        <p><b>Password:</b> ${password}</p>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log("Email sent to:", to);

  } catch (err) {
    console.log("Email error:", err);
  }
};

module.exports = sendEmail;