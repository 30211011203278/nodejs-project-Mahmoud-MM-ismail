const User = require("/models/User");
const bcrypt = require("bcrypt");

exports.registerForm = (req, res) => {
  res.render("register");
};

exports.register = async (req, res) => {
  const hashedPassword = await bcrypt.hash(req.body.password, 10);
  await User.create({
    username: req.body.username,
    password: hashedPassword,
  });
  res.redirect("/login");
};

exports.loginForm = (req, res) => {
  res.render("login");
};

exports.login = async (req, res) => {
  const user = await User.findOne({ username: req.body.username });
  if (user && (await bcrypt.compare(req.body.password, user.password))) {
    req.session.userId = user._id;
    res.redirect("/products");
  } else {
    res.redirect("/login");
  }
};

exports.logout = (req, res) => {
  req.session.destroy();
  res.redirect("/login");
};
