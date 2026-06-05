const User = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const SECRET = "mysecret";

exports.signup = async (req, res) => {
  const { username, name, email, password } = req.body;

  const hashed = await bcrypt.hash(password, 10);

  const user = new User({
    username,
    name,
    email,
    password: hashed
  });

  await user.save();

  res.json({ success: true });
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user) return res.json({ success: false, msg: "User not found" });

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) return res.json({ success: false, msg: "Wrong password" });

  const token = jwt.sign({ id: user._id }, SECRET);

  res.json({ success: true, token });
};