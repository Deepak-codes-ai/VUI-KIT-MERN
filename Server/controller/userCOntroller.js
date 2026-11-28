
import User from "../models/userModel.js"

export const getCurentUser = async (req, res) => {
  try {
    const user = await User.findById(req.userId)

    if (!user) {
      return res.status(400).json({ message: "User not found" })
    }

    return res.status(200).json(user)

  } catch (error) {
    res.status(500).json({ message: "Current user Error", error })

  }
}


// for All users---------------------------

export const getAllUser = async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });

    if (!users || users.length === 0) {
      return res.status(404).json({
        message: "Users are not found",
      });
    }

    return res.status(200).json(users);
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      message: "All user Error",
      error: error.message,
    });
  }
};