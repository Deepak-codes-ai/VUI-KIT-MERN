// import mongoose from "mongoose";

// const userSchema = new mongoose.Schema({
//   name:
//   {
//     type: String,
//     required: true
//   },

//   email: {
//     type: String,
//     required: true,
//     unique: true
//   },

//   role: {
//     type: String,
//     enum: ["user", "admin"],
//     default: "user"
//   },

//   aiCredits: {
//     type: Number,
//     default: 150
//   }
// }, { timestamps: true })


// const User = mongoose.model("User", userSchema)

// export default User


import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    // Basic information
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    // Normal email/password authentication
    password: {
      type: String,
      default: null,
    },

    // Role
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },

    // AI credits
    aiCredits: {
      type: Number,
      default: 150,
    },

    // Email verification
    isVerified: {
      type: Boolean,
      default: false,
    },

    verificationOtp: {
      type: String,
      default: null,
    },

    verificationOtpExpire: {
      type: Date,
      default: null,
    },

    // Password reset
    resetPasswordToken: {
      type: String,
      default: null,
    },

    resetPasswordExpire: {
      type: Date,
      default: null,
    },

    // Google authentication
    googleId: {
      type: String,
      default: null,
    },

    // Profile
    profileImage: {
      type: String,
      default: null,
    },

    // Account status
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const User = mongoose.model("User", userSchema);

export default User;