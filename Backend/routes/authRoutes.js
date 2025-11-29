const express = require("express");
const {
  register,
  login,
  getUserData,
  getUsers,
  profileEdit,
  getUserById,
} = require("../controllers/authController");
const authentication = require("../middlewares/authMiddleware");
const admin = require("../middlewares/adminMiddleware");
const router = express.Router();
const multer=require('multer');
const path=require("path");


const storage=multer.diskStorage({
  destination:(req,file,cb)=>{
    cb(null,path.join(__dirname,"../uploads/profile"));
  },
  filename:(req,file,cb)=>{
    cb(null,Date.now()+"-"+file.originalname);
  }
})

const upload=multer({storage})

router.post("/register", register);
router.post("/login", login);
router.get("/get", authentication, admin, getUserData);
router.get("/getUsers/:id",authentication,getUsers);
router.put("/profile-edit/:id",upload.single('img'),profileEdit,authentication);
router.get("/data/:id",authentication,getUserById);

module.exports = router;
