const express = require("express");
const router = express.Router();
const multer = require("multer");
const auth = require("../middleware/auth.middleware");

const {
  uploadBlog,
  getBlogs,
  getBlog
} = require("../controllers/blogController");

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + file.originalname);
  }
});

const upload = multer({ storage });

router.post("/uploadBlog", auth, upload.single("image"), uploadBlog);
router.post("/getBlogs", auth, getBlogs);
router.post("/getBlog", auth, getBlog);

module.exports = router;