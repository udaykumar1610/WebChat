const jwt = require("jsonwebtoken");
const sequelize = require("../config/db");
const User = require("../models/userModel");
const bcrypt = require("bcrypt");
const { encrypt } = require("../utils/cryptoMethods");
const { Sequelize, Op } = require("sequelize");
const fs = require("fs");
const path = require("path");

const register = async (req, res) => {
  const transaction = await sequelize.transaction();
  try {
    const {
      name,
      email,
      number,
      gender,
      city,
      role,
      password,
      confirmPassword,
    } = req.body;

    // Check if email already exists
    const emailExist = await User.findOne({
      where: { email },
      transaction,
    });
    if (emailExist) {
      await transaction.rollback();
      return res.status(400).json({
        success: false,
        message: "Email already exists, please try with a different one.",
      });
    }

    // Check if number already exists
    const numberExist = await User.findOne({
      where: { number },
      transaction,
    });
    if (numberExist) {
      await transaction.rollback();
      return res.status(400).json({
        success: false,
        message:
          "Mobile number already exists, please try with a different one.",
      });
    }

    if (password !== confirmPassword) {
      await transaction.rollback();
      return res.status(400).json({
        success: false,
        message: "password & confirmPassword are not same",
      });
    }

    const hasPassword = await bcrypt.hash(password, 10);
    // Create user
    const result = await User.create(
      { name, email, number, gender, city, role, password: hasPassword },
      { transaction }
    );

    if (!result) {
      await transaction.rollback();
      return res.status(400).json({
        success: false,
        message: "Error while inserting",
      });
    }

    await transaction.commit();
    return res.status(201).json({
      success: true,
      message: "Registration successful",
      data: result,
    });
  } catch (error) {
    console.error("Error while registering:", error);
    await transaction.rollback();
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

// const login = async (req, res) => {
//   const transaction = await sequelize.transaction();

//   try {
//     const { email, password } = req.body;
//     console.log("body", req.body);
//     if (!email || !password) {
//       await transaction.rollback();
//       return res
//         .status(400)
//         .json({ success: false, message: "Missing the Fields " });
//     }

//     const user = await User.findOne({ where: { email }, transaction });
//     console.log("user",user)
//     if (!user) {
//       await transaction.rollback();
//       return res.status(404).json({ success: false, message: "Invalid Email" });
//     }
//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) {
//       await transaction.rollback();
//       return res
//         .status(400)
//         .json({ success: false, message: "Invalid Password" });
//     }

//     const token = jwt.sign(
//       { id: user.id, name: user.name, role: user.role },
//       process.env.jwt_SECRET_KEY,
//       { expiresIn: process.env.eJWT_EXPIRES || "1h" }
//     );

//     const userdata = await encrypt(user);

//     await transaction.commit();
//     return res.status(200).json({
//       success: true,
//       message: "Login Success",
//       token: token,
//       user: userdata,
//     });
//   } catch (error) {
//     console.error("error while Login", error);
//     await transaction.rollback();
//     return res
//       .status(500)
//       .json({ status: false, message: "Internal server Error" });
//   }
// };

const login = async (req, res) => {
  const transaction = await sequelize.transaction();
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      await transaction.rollback();
      return res
        .status(400)
        .json({ success: false, message: "Email and password are required" });
    }

    // 🔹 find user inside transaction
    const user = await User.findOne({ where: { email }, transaction });
    if (!user) {
      await transaction.rollback();
      return res.status(404).json({ success: false, message: "Invalid Email" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      await transaction.rollback();
      return res
        .status(400)
        .json({ success: false, message: "Invalid Password" });
    }

    // 🔹 update lastSeen + status (optional)
    await user.update(
      { status: "online", lastSeen: new Date() },
      { transaction }
    );

    const token = jwt.sign(
      { id: user.id, name: user.name, role: user.role },
      process.env.JWT_SECRET_KEY, // make sure env name is correct
      { expiresIn: process.env.JWT_EXPIRES || "1h" }
    );

    // 🔹 exclude password before sending response
    const { password: _, ...userData } = user.toJSON();

    await transaction.commit();

    return res.status(200).json({
      success: true,
      message: "Login Success",
      token,
      user: userData,
    });
  } catch (error) {
    console.error("❌ Error while Login:", error);
    await transaction.rollback();
    return res
      .status(500)
      .json({ success: false, message: "Internal Server Error" });
  }
};

const getUserData = async (req, res) => {
  const transaction = await sequelize.transaction();
  try {
    const users = await User.findAll({ transaction });
    if (!users) {
      await transaction.rollback();
      return res
        .status(400)
        .json({ success: false, message: "Erro while fetching the data" });
    }
    const encrypted = await encrypt(users);
    await transaction.commit();
    return res.status(200).json({
      success: true,
      message: "Data Fetched Successfully",

      encrypted,
    });
  } catch (error) {
    await transaction.rollback();
    return res
      .status(500)
      .json({ success: false, message: "Internal Server Error" });
  }
};

const getUsers = async (req, res) => {
  const transaction = await sequelize.transaction();

  try {
    const meId = req.params.id;

    if (!meId) {
      await transaction.rollback();
      return res.status(400).json({
        success: false,
        message: "User ID must be provided",
      });
    }

    const result = await User.findAll({
      where: {
        id: {
          [Op.ne]: meId, // Not equal to me
        },
      },
      attributes: [
        "id",
        "name",
        "email",
        "status",
        "profile_image",
        "number",
        "bio",
      ],
      transaction,
    });

    await transaction.commit();

    return res.status(200).json({
      success: true,
      message: "User data retrieved successfully",
      data: result,
    });
  } catch (error) {
    console.error("Error while getting users:", error);
    await transaction.rollback();
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const getUserById = async (req, res) => {
  const transaction = await sequelize.transaction();
  try {
    const id = req.params.id;
    console.log(id);
    if (!id) {
      await transaction.rollback();
      return res
        .status(404)
        .json({ success: false, message: "user not found" });
    }
    const user = await User.findOne({where:{id},transaction});
    if (!user) {
      await transaction.rollback();
      return res
        .status(404)
        .json({ success: false, message: "user Data not found" });
    }
    const encrypted=await encrypt(user);
    await transaction.commit();
    return res
      .status(200)
      .json({ success: true, message: "User data reterived" ,encrypted});
  } catch (error) {
    console.log(error);
    await transaction.rollback();
    return res.status(500).json({ success: false, message: error.message });
  }
};

const profileEdit = async (req, res) => {
  const transaction = await sequelize.transaction();
  try {
    const id = req.params.id;
    const { name, bio } = req.body;
    console.log(req.body);

    console.log("id", id);

    const updateData = {};
    if (name) updateData.name = name;
    if (bio) updateData.bio = bio;

    const user = await User.findByPk(id);

    if (!user) {
      await transaction.rollback();
      return res.status(404).json({ success: true, message: "User not found" });
    }

    if (req.file) {
      if (user.profile_image) {
        const oldPath = path.join(
          __dirname,
          "../uploads/profile",
          path.basename(user.profile_image)
        );

        if (fs.existsSync(oldPath)) {
          fs.unlinkSync(oldPath);
          console.log("Deleted ild profile image", oldPath);
        }
      }

      updateData.profile_image = `http://localhost:5000/uploads/profile/${req.file.filename}`;
    }

    const [updated] = await User.update(updateData, {
      where: { id },
      transaction,
    });
    if (!updated) {
      const imgPath = path.join(
        __dirname,
        "../uploads/profile",
        req.file.filename
      );
      if (fs.existsSync(imgPath)) {
        fs.unlinkSync(imgPath);
      }

      await transaction.rollback();
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    await transaction.commit();
    return res
      .status(200)
      .json({ success: true, message: "User profile updated Successfully" });
  } catch (error) {
    const imgPath = path.join(
      __dirname,
      "../uploads/profile",
      req.file.filename
    );
    if (fs.existsSync(imgPath)) {
      fs.unlinkSync(imgPath);
    }
    await transaction.rollback();
    return res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  register,
  login,
  getUserData,
  getUsers,
  profileEdit,
  getUserById,
};
