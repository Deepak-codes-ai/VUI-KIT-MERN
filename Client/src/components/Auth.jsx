import React, { useEffect, useState } from "react";

import {
  TbCopy,
  TbDownload,
  TbLogin2,
  TbSettings,
  TbSparkles,
  TbX,
  TbArrowLeft,
  TbMail,
  TbLock,
  TbShieldCheck,
} from "react-icons/tb";

import { FcGoogle } from "react-icons/fc";
import { FaServicestack } from "react-icons/fa";

import { AnimatePresence, motion } from "framer-motion";

import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../utils/Firebase";

import { ServerURL } from "../App";

import axios from "axios";

import { useDispatch } from "react-redux";
import { setUserData } from "../redux/userSlice";

import { useNavigate, useParams } from "react-router";

const steps = [
  {
    icon: TbLogin2,
    title: "Quick Sign-In",
    desc: "Authenticate instantly and access your personalized dashboard.",
  },
  {
    icon: TbSparkles,
    title: "Unlock Starter Credits",
    desc: "Get free credits to explore and build without limits.",
  },
  {
    icon: TbSettings,
    title: "Customize UI",
    desc: "Adjust styles, themes, and props in real-time with ease.",
  },
  {
    icon: TbCopy,
    title: "Build Faster",
    desc: "Generate clean, reusable components ready for production.",
  },
  {
    icon: TbDownload,
    title: "Export & Use",
    desc: "Download or copy code directly into your project workflow.",
  },
];

const Auth = ({ onClose }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { token } = useParams();

  const [active, setActive] = useState(0);

  // ------------------------------------------------
  // AUTH MODE
  // login
  // register
  // verify
  // forgot
  // reset
  // ------------------------------------------------

  const [mode, setMode] = useState(token ? "reset" : "login");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [otp, setOtp] = useState("");

  const [newPassword, setNewPassword] = useState("");

  const [loading, setLoading] = useState(false);

  // Email used during OTP verification
  const [verifyEmail, setVerifyEmail] = useState("");

  // ------------------------------------------------
  // LEFT SIDE ANIMATION
  // ------------------------------------------------

  useEffect(() => {
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % steps.length);
    }, 1600);

    return () => clearInterval(id);
  }, []);

  // ------------------------------------------------
  // INPUT CHANGE
  // ------------------------------------------------

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ------------------------------------------------
  // NORMAL LOGIN / REGISTER
  // ------------------------------------------------

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      // ============================================
      // REGISTER
      // ============================================

      if (mode === "register") {
        const response = await axios.post(
          ServerURL + "/api/auth/register",
          {
            name: formData.name,
            email: formData.email,
            password: formData.password,
          },
          {
            withCredentials: true,
          },
        );

        console.log("REGISTER RESPONSE:", response.data);

        // Save email for verification
        setVerifyEmail(formData.email);

        // Clear OTP
        setOtp("");

        // Go to OTP screen
        setMode("verify");

        alert(
          response.data.message ||
            "Registration successful. OTP sent to your email.",
        );

        return;
      }

      // ============================================
      // LOGIN
      // ============================================

      if (mode === "login") {
        const response = await axios.post(
          ServerURL + "/api/auth/login",
          {
            email: formData.email,
            password: formData.password,
          },
          {
            withCredentials: true,
          },
        );

        console.log("LOGIN RESPONSE:", response.data);

        dispatch(setUserData(response.data.user));

        alert(response.data.message || "Login successful");

        onClose();

        return;
      }
    } catch (error) {
      console.log("AUTH ERROR:", error.response?.data || error.message);

      alert(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // ------------------------------------------------
  // VERIFY EMAIL OTP
  // ------------------------------------------------

  const handleVerifyEmail = async (e) => {
    e.preventDefault();

    if (!otp || otp.length !== 6) {
      alert("Please enter a valid 6 digit OTP");
      return;
    }

    if (!verifyEmail) {
      alert("Email is missing");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        ServerURL + "/api/auth/verify-email",
        {
          email: verifyEmail,
          otp: otp,
        },
        {
          withCredentials: true,
        },
      );

      console.log("VERIFY RESPONSE:", response.data);

      alert(response.data.message || "Email verified successfully");

      // After verification go to login
      setMode("login");

      setFormData({
        name: "",
        email: verifyEmail,
        password: "",
      });

      setOtp("");
    } catch (error) {
      console.log("VERIFY ERROR:", error.response?.data || error.message);

      alert(error.response?.data?.message || "OTP verification failed");
    } finally {
      setLoading(false);
    }
  };

  // ------------------------------------------------
  // FORGOT PASSWORD
  // ------------------------------------------------

  const handleForgotPassword = async (e) => {
    e.preventDefault();

    if (!formData.email) {
      alert("Please enter your email");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        ServerURL + "/api/auth/forgot-password",
        {
          email: formData.email,
        },
        {
          withCredentials: true,
        },
      );

      console.log("FORGOT PASSWORD RESPONSE:", response.data);

      alert(response.data.message || "Password reset link sent to your email");

      // Go back to login
      setMode("login");
    } catch (error) {
      console.log(
        "FORGOT PASSWORD ERROR:",
        error.response?.data || error.message,
      );

      alert(error.response?.data?.message || "Unable to send reset link");
    } finally {
      setLoading(false);
    }
  };

  // ------------------------------------------------
  // RESET PASSWORD
  // ------------------------------------------------

  const handleResetPassword = async (e) => {
    e.preventDefault();

    if (!newPassword) {
      alert("Please enter new password");
      return;
    }

    if (newPassword.length < 6) {
      alert("Password must contain at least 6 characters");
      return;
    }

    if (!token) {
      alert("Reset token is missing or invalid");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        ServerURL + `/api/auth/reset-password/${token}`,
        {
          newPassword: newPassword,
        },
        {
          withCredentials: true,
        },
      );

      console.log("RESET PASSWORD RESPONSE:", response.data);

      alert(response.data.message || "Password reset successfully");

      // Clear password
      setNewPassword("");

      // Go to login
      navigate("/");

      setMode("login");
    } catch (error) {
      console.log(
        "RESET PASSWORD ERROR:",
        error.response?.data || error.message,
      );

      alert(error.response?.data?.message || "Password reset failed");
    } finally {
      setLoading(false);
    }
  };

  // ------------------------------------------------
  // GOOGLE LOGIN
  // ------------------------------------------------

  const googleAuth = async () => {
    try {
      setLoading(true);

      const result = await signInWithPopup(auth, provider);

      const googleUser = result.user;

      const name = googleUser.displayName;
      const email = googleUser.email;
      const googleId = googleUser.uid;
      const profileImage = googleUser.photoURL;

      console.log("Firebase Google User:", googleUser);

      const response = await axios.post(
        ServerURL + "/api/auth/google",
        {
          name,
          email,
          googleId,
          profileImage,
        },
        {
          withCredentials: true,
        },
      );

      console.log("GOOGLE BACKEND RESPONSE:", response.data);

      dispatch(setUserData(response.data.user));

      alert(response.data.message || "Google authentication successful");

      onClose();
    } catch (error) {
      console.log("GOOGLE AUTH ERROR:", error.response?.data || error.message);

      alert(error.response?.data?.message || "Google authentication failed");
    } finally {
      setLoading(false);
    }
  };

  // ------------------------------------------------
  // CHANGE MODE
  // ------------------------------------------------

  const changeMode = (newMode) => {
    setMode(newMode);

    if (newMode === "verify") {
      setOtp("");
    }

    if (newMode === "login") {
      setNewPassword("");
    }
  };

  // ------------------------------------------------
  // TITLES
  // ------------------------------------------------

  const getTitle = () => {
    if (mode === "login") return "Welcome Back";

    if (mode === "register") return "Create Account";

    if (mode === "verify") return "Verify Your Email";

    if (mode === "forgot") return "Forgot Password";

    if (mode === "reset") return "Reset Password";

    return "Welcome";
  };

  const getDescription = () => {
    if (mode === "login") {
      return "Login to access your dashboard and start building amazing components with Vui-kit.";
    }

    if (mode === "register") {
      return "Create your Vui-kit account and start building amazing components.";
    }

    if (mode === "verify") {
      return `Enter the 6 digit OTP sent to ${verifyEmail}`;
    }

    if (mode === "forgot") {
      return "Enter your email and we'll send you a password reset link.";
    }

    if (mode === "reset") {
      return "Create a new password for your Vui-kit account.";
    }

    return "";
  };

  // ------------------------------------------------
  // UI
  // ------------------------------------------------

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-black/80 p-3 sm:p-4"
      >
        <motion.div
          initial={{
            opacity: 0,
            y: 28,
            scale: 0.98,
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          exit={{
            opacity: 0,
            y: 20,
            scale: 0.98,
          }}
          transition={{
            duration: 0.4,
          }}
          className="relative mx-auto my-2 sm:my-4 flex w-full max-w-[880px] shrink-0 flex-col sm:flex-row overflow-visible rounded-2xl border border-[#3a2a1a] shadow-[0_49px_80px_rgba(0,0,0,0.8)]"
        >
          {/* ================================= */}
          {/* CLOSE */}
          {/* ================================= */}

          <button
            onClick={onClose}
            className="absolute top-3 right-3 z-20 size-8 rounded-lg bg-white/10 border border-white/10 flex items-center justify-center text-white hover:bg-white/30 transition"
          >
            <TbX size={22} />
          </button>

          {/* ================================= */}
          {/* LEFT SIDE */}
          {/* ================================= */}

          <div className="sm:w-[52%] w-full bg-gradient-to-br from-[#1a120b] via-[#140f0a] to-[#0b0907] p-6 sm:p-10 relative overflow-hidden">
            <div className="absolute -top-16 -right-16 w-64 h-64 bg-[radial-gradient(circle,rgba(255,140,0,0.12)_0%,transparent_70%)]" />

            {/* LOGO */}

            <div className="flex items-center gap-3 mb-8">
              <div className="size-10 rounded-xl bg-gradient-to-br from-[#ff7a18] to-[#ffb347] flex items-center justify-center shadow-[0_0_18px_rgba(255,140,0,0.5)]">
                <FaServicestack size={22} color="#1a120b" />
              </div>

              <span className="text-lg font-semibold text-[#fff4e6]">
                Vui-kit
              </span>
            </div>

            <p className="text-[11px] tracking-[2px] text-[#e7d3b0] uppercase mb-4">
              How it works
            </p>

            {/* STEPS */}

            <div className="relative sm:h-auto h-[110px] overflow-hidden sm:overflow-visible">
              <div className="flex sm:flex-col gap-3">
                {steps.map((stp, idx) => {
                  const isActive = active === idx;

                  return (
                    <motion.div
                      key={idx}
                      onClick={() => setActive(idx)}
                      animate={{
                        x:
                          window.innerWidth < 640
                            ? `${(idx - active) * 100}%`
                            : 0,

                        scale: isActive ? 1 : 0.95,

                        opacity: isActive ? 1 : 0.5,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 120,
                        damping: 18,
                      }}
                      className="sm:relative absolute top-0 left-0 w-full sm:w-full cursor-pointer"
                    >
                      <div
                        className={`flex items-start gap-2 px-4 py-3 rounded-xl border ${
                          isActive
                            ? "bg-[#ff7a18]/20 border-[#ff7a18]/40"
                            : "border-transparent"
                        }`}
                      >
                        <div
                          className={`shrink-0 min-w-[28px] h-7 rounded-lg flex items-center justify-center border ${
                            isActive
                              ? "bg-gradient-to-br from-[#ff7a18] to-[#ffb347] text-black border-transparent"
                              : "bg-white/5 text-gray-300 border-white/10"
                          }`}
                        >
                          <stp.icon
                            size={18}
                            color={isActive ? "#000" : "#e7d3b0"}
                          />
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="text-[#fff4e6] text-sm font-medium">
                            {stp.title}
                          </p>

                          <p className="text-[#d6bfa3] text-xs leading-relaxed">
                            {stp.desc}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ================================= */}
          {/* RIGHT SIDE */}
          {/* ================================= */}

          <motion.div
            initial={{
              opacity: 0,
              x: 28,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.5,
              delay: 0.2,
            }}
            className="relative w-full min-w-0 bg-[#040f12] px-5 py-8 sm:w-[48%] sm:px-10 sm:py-12 flex flex-col justify-center items-center overflow-visible"
          >
            <div className="absolute inset-0 bg-[linear-gradient(rgba(59,232,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(59,232,255,0.025)_1px,transparent_1px)] bg-[size:30px_32px]" />

            <div className="relative z-10 w-full max-w-[320px] sm:max-w-[300px] text-center mx-auto">
              {/* ================================= */}
              {/* ICON */}
              {/* ================================= */}

              <motion.div
                animate={{
                  y: [0, -7, 0],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                }}
                className="w-12 h-12 sm:h-14 mx-auto mb-5 sm:mb-6 rounded-full bg-gradient-to-br from-[#ff7a18] to-[#ffb347] flex items-center justify-center shadow-[0_0_18px_rgba(255,140,0,0.5)]"
              >
                {mode === "verify" ? (
                  <TbShieldCheck size={28} color="#1a120b" />
                ) : mode === "forgot" ? (
                  <TbMail size={28} color="#1a120b" />
                ) : mode === "reset" ? (
                  <TbLock size={28} color="#1a120b" />
                ) : (
                  <FaServicestack size={26} color="#1a120b" />
                )}
              </motion.div>

              {/* ================================= */}
              {/* TITLE */}
              {/* ================================= */}

              <h3 className="text-[#fff4e6] text-xl font-bold mb-2">
                {getTitle()}
              </h3>

              <p className="text-[#d6bfa3] mb-5 leading-relaxed text-[13px]">
                {getDescription()}
              </p>

              {/* ================================= */}
              {/* LOGIN / REGISTER */}
              {/* ================================= */}

              {(mode === "login" || mode === "register") && (
                <>
                  <form onSubmit={handleSubmit} className="space-y-3 text-left">
                    {/* NAME */}

                    {mode === "register" && (
                      <input
                        type="text"
                        name="name"
                        placeholder="Enter your name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-gray-500 outline-none focus:border-[#ff7a18] transition"
                      />
                    )}

                    {/* EMAIL */}

                    <input
                      type="email"
                      name="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-gray-500 outline-none focus:border-[#ff7a18] transition"
                    />

                    {/* PASSWORD */}

                    <input
                      type="password"
                      name="password"
                      placeholder="Enter your password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-gray-500 outline-none focus:border-[#ff7a18] transition"
                    />

                    {/* FORGOT PASSWORD */}

                    {mode === "login" && (
                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={() => changeMode("forgot")}
                          className="text-xs text-[#ffb347] hover:text-[#ff7a18] transition cursor-pointer"
                        >
                          Forgot Password?
                        </button>
                      </div>
                    )}

                    {/* SUBMIT */}

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-3.5 rounded-xl bg-gradient-to-br from-[#ff7a18] to-[#ffb347] text-black font-semibold hover:opacity-90 transition disabled:opacity-50 cursor-pointer"
                    >
                      {loading
                        ? "Please wait..."
                        : mode === "login"
                          ? "Login"
                          : "Register"}
                    </button>
                  </form>

                  {/* SWITCH */}

                  <button
                    type="button"
                    onClick={() =>
                      changeMode(mode === "login" ? "register" : "login")
                    }
                    className="text-sm text-white/60 mt-3 cursor-pointer"
                  >
                    {mode === "login" ? (
                      <>
                        Don't have an account?{" "}
                        <span className="text-[#ffb347] font-semibold hover:text-[#ff7a18]">
                          Register
                        </span>
                      </>
                    ) : (
                      <>
                        Already have an account?{" "}
                        <span className="text-[#ffb347] font-semibold hover:text-[#ff7a18]">
                          Login
                        </span>
                      </>
                    )}
                  </button>

                  {/* OR */}

                  <div className="flex items-center gap-3 my-5">
                    <div className="h-px bg-white/10 flex-1" />

                    <span className="text-xs text-gray-500">OR</span>

                    <div className="h-px bg-white/10 flex-1" />
                  </div>

                  {/* GOOGLE */}

                  <motion.button
                    type="button"
                    onClick={googleAuth}
                    disabled={loading}
                    whileTap={{
                      scale: 0.98,
                    }}
                    whileHover={{
                      y: -2,
                      scale: 1.02,
                    }}
                    className="w-full flex items-center justify-center gap-2.5 py-3.5 bg-white text-black font-semibold rounded-xl hover:bg-gray-100 transition cursor-pointer disabled:opacity-50"
                  >
                    <FcGoogle size={24} />
                    Continue with Google
                  </motion.button>
                </>
              )}

              {/* ================================= */}
              {/* VERIFY OTP */}
              {/* ================================= */}

              {mode === "verify" && (
                <form onSubmit={handleVerifyEmail} className="space-y-4">
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    placeholder="Enter 6 digit OTP"
                    value={otp}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, "");

                      setOtp(value);
                    }}
                    className="w-full px-4 py-4 rounded-xl bg-white/5 border border-white/10 text-white text-center text-xl tracking-[8px] placeholder:text-gray-500 placeholder:tracking-normal outline-none focus:border-[#ff7a18] transition"
                  />

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-br from-[#ff7a18] to-[#ffb347] text-black font-semibold disabled:opacity-50"
                  >
                    {loading ? "Verifying..." : "Verify Email"}
                  </button>

                  <button
                    type="button"
                    onClick={() => changeMode("login")}
                    className="flex items-center justify-center gap-2 w-full text-sm text-white/60 hover:text-[#ffb347]"
                  >
                    <TbArrowLeft size={18} />
                    Back to Login
                  </button>
                </form>
              )}

              {/* ================================= */}
              {/* FORGOT PASSWORD */}
              {/* ================================= */}

              {mode === "forgot" && (
                <form onSubmit={handleForgotPassword} className="space-y-4">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        email: e.target.value,
                      })
                    }
                    required
                    className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-gray-500 outline-none focus:border-[#ff7a18] transition"
                  />

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-br from-[#ff7a18] to-[#ffb347] text-black font-semibold disabled:opacity-50"
                  >
                    {loading ? "Sending..." : "Send Reset Link"}
                  </button>

                  <button
                    type="button"
                    onClick={() => changeMode("login")}
                    className="flex items-center justify-center gap-2 w-full text-sm text-white/60 hover:text-[#ffb347]"
                  >
                    <TbArrowLeft size={18} />
                    Back to Login
                  </button>
                </form>
              )}

              {/* ================================= */}
              {/* RESET PASSWORD */}
              {/* ================================= */}

              {mode === "reset" && (
                <form onSubmit={handleResetPassword} className="space-y-4">
                  <input
                    type="password"
                    placeholder="Enter new password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                    className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-gray-500 outline-none focus:border-[#ff7a18] transition"
                  />

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-br from-[#ff7a18] to-[#ffb347] text-black font-semibold disabled:opacity-50"
                  >
                    {loading ? "Resetting..." : "Reset Password"}
                  </button>

                  <button
                    type="button"
                    onClick={() => navigate("/")}
                    className="flex items-center justify-center gap-2 w-full text-sm text-white/60 hover:text-[#ffb347]"
                  >
                    <TbArrowLeft size={18} />
                    Back to Login
                  </button>
                </form>
              )}

              {/* FOOTER */}

              <p className="text-[11px] text-[#bfa98a]/70 mt-5">
                By continuing, you agree to use Vui-kit.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default Auth;
