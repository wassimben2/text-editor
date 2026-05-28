const { Resend } = require("resend");

const resend = new Resend(
  process.env.RESEND_API_KEY || "re_R2JmK5tf_7fBU1GfQvhn6GhrF8EtkrYtB",
);
const defaultFrom = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";

const sendVerificationEmail = async (email, verificationToken) => {
  const { data, error } = await resend.emails.send({
    from: defaultFrom,
    to: email,
    subject: "Verify your email",
    html: `
    <h1>Bienvenue 👋</h1>
    <p>Clique pour vérifier ton email :</p>
    <p>votre code de verfication est : ${verificationToken}</p>
    <p>Ce code expire dans 10 minutes.</p>
    
    
  `,
  });

  if (error) {
    throw error;
  }

  return data;
};

const successMessage = {
  message: "Email vérifié avec succès !",
};

module.exports = {
  sendVerificationEmail,
  successMessage,
};
