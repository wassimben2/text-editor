const { PrismaClient } = require("@prisma/client");
const { registerSchema } = require("../validators/authValidator");
const bcrypt = require("bcrypt");
const prisma = new PrismaClient();
const crypto = require("crypto");
const { sendVerificationEmail } = require("../services/email.services");
const registerController = async (req, res) => {
  try {
    const saltRounds = 11;
    const parsed = registerSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: "Validation failed",
      });
    }
    const validatedData = parsed.data;

    const verificationToken = String(
      Math.floor(100000 + Math.random() * 900000),
    );
    const verificationExpires = new Date(Date.now() + 10 * 60 * 1000);
    const { name, email, password } = validatedData;
    if (await prisma.user.findUnique({ where: { email } })) {
      return res.status(409).json({ error: "Email already in use" });
    }
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        isEmailVerified: false,
        verificationToken,
        verificationTokenExpiry: verificationExpires,
      },
    });

    let emailSent = true;
    try {
      await sendVerificationEmail(email, verificationToken);
    } catch (emailError) {
      emailSent = false;
      console.error("Verification email failed:", emailError);
    }

    res.status(201).json({
      message: emailSent
        ? "User registered successfully. Verification email sent."
        : "User registered successfully, but verification email failed to send.",
      emailSent,
    });
  } catch (error) {
    if (
      error?.code === "P2002" &&
      Array.isArray(error?.meta?.target) &&
      error.meta.target.includes("email")
    ) {
      return res.status(409).json({ error: "Email already in use" });
    }
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};
const verifyEmailController = async (req, res) => {
  const { token } = req.params;
  try {
    const user = await prisma.user.findUnique({
      where: { verificationToken: token },
    });

    if (!user) {
      return res.status(400).json({ error: "Invalid token" });
    }

    if (
      user.verificationTokenExpiry &&
      user.verificationTokenExpiry < new Date()
    ) {
      return res.status(400).json({ error: "Token expired" });
    }

    await prisma.user.update({
      where: { verificationToken: token },
      data: {
        isEmailVerified: true,
        verificationToken: null,
        verificationTokenExpiry: null,
      },
    });
    res.json({ message: "Email vérifié avec succès !" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};

const loginController = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(400).json({ error: "Invalid email or password" });
    }
    if (!user.isEmailVerified) {
      return res.status(403).json({ error: "Email not verified" });
    }
    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return res.status(400).json({ error: "Invalid email or password" });
    }
    res.json({ message: "Login successful" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};
module.exports = {
  registerController,
  verifyEmailController,
  loginController,
};
