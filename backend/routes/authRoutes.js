const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const multer = require("multer");
const { uploadImage } = require("../controllers/authControllers");
const {
  registerUser,
  loginUser,
  getUserInfo,
} = require("../controllers/authControllers");

// Multer setup
const storage = multer.memoryStorage();
const upload = multer({ storage });

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/getUser", protect, getUserInfo);

router.post("/upload-image", upload.single("image"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "No file uploaded" });
  }

  const imageUrl = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
  res.status(200).json({ imageUrl });
}); // 👈 yahan missing closing parenthesis add ki

module.exports = router;
