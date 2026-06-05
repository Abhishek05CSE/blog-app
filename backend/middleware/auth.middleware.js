const jwt = require("jsonwebtoken");
const SECRET = "mysecret";

module.exports = (req, res, next) => {
  const token = req.body.token;

  if (!token) return res.json({ success: false, msg: "No token" });

  try {
    jwt.verify(token, SECRET);
    next();
  } catch {
    res.json({ success: false, msg: "Invalid token" });
  }
};