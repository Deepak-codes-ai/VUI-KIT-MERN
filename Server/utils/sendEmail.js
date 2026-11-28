import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export const sendEmail = async (to, data) => {
  try {
    const { otp, resetLink } = data;

    let subject = "";
    let html = "";

    // =========================
    // EMAIL VERIFICATION
    // =========================

    if (otp) {
      subject = "Vui-Kit Email Verification OTP";

      html = `
        <div style="
          font-family: Arial, sans-serif;
          padding: 30px;
          background: #120d08;
          color: white;
        ">

          <h2 style="
            color: #ff7a18;
            margin-bottom: 20px;
          ">
            Vui-Kit Email Verification
          </h2>

          <p>
            Your email verification OTP is:
          </p>

          <h1 style="
            color: #ffb347;
            letter-spacing: 10px;
            font-size: 32px;
          ">
            ${otp}
          </h1>

          <p>
            This OTP will expire in <b>10 minutes</b>.
          </p>

          <p>
            If you did not create this account,
            you can ignore this email.
          </p>

        </div>
      `;
    }

    // =========================
    // PASSWORD RESET
    // =========================

    else if (resetLink) {
      subject = "Vui-Kit Password Reset";

      html = `
        <div style="
          font-family: Arial, sans-serif;
          padding: 30px;
          background: #120d08;
          color: white;
        ">

          <h2 style="
            color: #ff7a18;
            margin-bottom: 20px;
          ">
            Vui-Kit Password Reset
          </h2>

          <p>
            You requested to reset your Vui-Kit password.
          </p>

          <a
            href="${resetLink}"
            style="
              display: inline-block;
              padding: 12px 20px;
              background: #ff7a18;
              color: white;
              text-decoration: none;
              border-radius: 6px;
              font-weight: bold;
              margin-top: 10px;
            "
          >
            Reset Password
          </a>

          <p style="margin-top: 20px;">
            This link will expire in <b>10 minutes</b>.
          </p>

          <p>
            If you did not request a password reset,
            you can ignore this email.
          </p>

        </div>
      `;
    }

    // Agar kuch bhi nahi mila
    else {
      throw new Error("OTP or reset link is required");
    }

    // =========================
    // SEND EMAIL
    // =========================

    const info = await transporter.sendMail({
      from: `"Vui-Kit" <${process.env.EMAIL_USER}>`,
      to: to,
      subject: subject,
      html: html,
    });

    console.log("EMAIL SENT:", info.messageId);
    console.log("TO:", to);
    console.log("OTP:", otp);
    console.log("ACCEPTED:", info.accepted);
    console.log("REJECTED:", info.rejected);

    return info;

  } catch (error) {
    console.log("EMAIL ERROR:", error);
    throw error;
  }
};