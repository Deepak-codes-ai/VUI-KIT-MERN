import bcrypt from "bcryptjs";
import crypto from "crypto";
import { generateToken } from "../config/token.js";
import User from "../models/userModel.js";
import { sendEmail } from "../utils/sendEmail.js";




/* =========================
   REGISTER
========================= */

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    // Password hash
    const hashedPassword = await bcrypt.hash(password, 10);

    // Generate 6 digit OTP
    const verificationOtp = Math.floor(
      100000 + Math.random() * 900000
    ).toString();

    // OTP expiry = 10 minutes
    const verificationOtpExpire = new Date(
      Date.now() + 10 * 60 * 1000
    );

    // Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      verificationOtp,
      verificationOtpExpire,
      isVerified: false,
    });

    // IMPORTANT:
    // sendEmail ko object pass karna hai
    await sendEmail(email, {
      otp: verificationOtp,
    });

    return res.status(201).json({
      message: "Registration successful. OTP sent to your email.",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.log("REGISTER ERROR:", error);

    return res.status(500).json({
      message: "Registration failed",
      error: error.message,
    });
  }
};


/* =========================
   VERIFY EMAIL
========================= */

export const verifyEmail = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const user = await User.findOne({
      email,
      verificationOtp: otp,
      verificationOtpExpire: { $gt: Date.now() },
    });

    if (!user) {
      return res.status(400).json({
        message: "Invalid or expired OTP",
      });
    }

    user.isVerified = true;
    user.verificationOtp = null;
    user.verificationOtpExpire = null;

    await user.save();

    return res.status(200).json({
      message: "Email verified successfully",
    });

  } catch (error) {
    console.log("VERIFY EMAIL ERROR:", error);

    return res.status(500).json({
      message: "Email verification failed",
      error: error.message,
    });
  }
};


/* =========================
   LOGIN
========================= */

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    if (!user.isActive) {
      return res.status(403).json({
        message: "Your account is deactivated",
      });
    }

    if (!user.isVerified) {
      return res.status(403).json({
        message: "Please verify your email first",
      });
    }

    if (!user.password) {
      return res.status(400).json({
        message: "This account uses Google Login",
      });
    }

    const isPasswordCorrect = await bcrypt.compare(
      password,
      user.password
    );

    if (!isPasswordCorrect) {
      return res.status(400).json({
        message: "Invalid email or password",
      });
    }

    const token = await generateToken(user._id);

    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      message: "Login successful",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        aiCredits: user.aiCredits,
      },
    });

  } catch (error) {
    console.log("LOGIN ERROR:", error);

    return res.status(500).json({
      message: "Login failed",
      error: error.message,
    });
  }
};



/* =========================
   GOOGLE AUTH
========================= */

export const googleAuth = async (req, res) => {
  try {
    const { name, email, googleId, profileImage } = req.body;

    if (!name || !email) {
      return res.status(400).json({
        message: "Name and email are required",
      });
    }

    let user = await User.findOne({ email });

    if (!user) {
      user = await User.create({
        name,
        email,
        googleId: googleId || null,
        profileImage: profileImage || null,
        isVerified: true,
      });
    } else {
      user.googleId = googleId || user.googleId;
      user.profileImage = profileImage || user.profileImage;
      user.isVerified = true;

      await user.save();
    }

    if (!user.isActive) {
      return res.status(403).json({
        message: "Your account is deactivated",
      });
    }

    const token = await generateToken(user._id);

    // Local development cookie
    res.cookie("token", token, {
      httpOnly: false,
      secure: true,
      sameSite: "none",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      message: "Google authentication successful",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        aiCredits: user.aiCredits,
        profileImage: user.profileImage,
      },
    });

  } catch (error) {
    console.log("GOOGLE AUTH ERROR:", error);

    return res.status(500).json({
      message: "Google authentication failed",
      error: error.message,
    });
  }
};



/* =========================
   FORGOT PASSWORD
========================= */

export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // Google-only account
    if (!user.password) {
      return res.status(400).json({
        message: "This account uses Google Login",
      });
    }

    const resetToken = crypto.randomBytes(32).toString("hex");

    user.resetPasswordToken = resetToken;

    user.resetPasswordExpire = new Date(
      Date.now() + 10 * 60 * 1000
    );

    await user.save();

    const resetLink =
      `${process.env.CLIENT_URL}/reset-password/${resetToken}`;

    await sendEmail(email, {
      resetLink,
    });

    return res.status(200).json({
      message: "Password reset link sent to your email", resetToken
    });

  } catch (error) {
    console.log("FORGOT PASSWORD ERROR:", error);

    return res.status(500).json({
      message: "Forgot password failed",
      error: error.message,
    });
  }
};

/* =========================
   RESET PASSWORD
========================= */

export const resetPassword = async (req, res) => {
  try {
    const { token } = req.params;
    const { newPassword } = req.body;

    if (!newPassword) {
      return res.status(400).json({
        message: "New password is required",
      });
    }

    const user = await User.findOne({
      resetPasswordToken: token,
      resetPasswordExpire: {
        $gt: Date.now(),
      },
    });

    if (!user) {
      return res.status(400).json({
        message: "Invalid or expired reset token",
      });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    user.password = hashedPassword;
    user.resetPasswordToken = null;
    user.resetPasswordExpire = null;

    await user.save();

    return res.status(200).json({
      message: "Password reset successfully",
    });

  } catch (error) {
    console.log("RESET PASSWORD ERROR:", error);

    return res.status(500).json({
      message: "Reset password failed",
      error: error.message,
    });
  }
};


/* =========================
   LOGOUT
========================= */

export const logOut = async (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: false,
      secure: true,
      sameSite: "none",
    });

    return res.status(200).json({
      message: "Logout successful",
    });
  } catch (error) {
    console.log("LOGOUT ERROR:", error);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};
