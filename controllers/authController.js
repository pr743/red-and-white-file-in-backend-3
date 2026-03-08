const User = require("../models/User");
const bcrypt = require("bcrypt");

exports.registerPage = (req, res) => {
  try {

    res.render("auth/register");

  } catch (error) {
    console.log(error);
    res.send("Error loading register page");
  }
};

exports.loginPage = (req, res) => {
  try {

    res.render("auth/login");

  } catch (error) {
    console.log(error);
    res.send("Error loading login page");
  }
};

exports.registerUser = async (req, res) => {
  try {

    const { name, email, password } = req.body;

    const hash = await bcrypt.hash(password, 10);

    await User.create({
      name,
      email,
      password: hash
    });

    res.redirect("/login");

  } catch (error) {
    console.log(error);
    res.send("Error registering user");
  }
};

exports.loginUser = async (req, res) => {

try {

const { email, password } = req.body;

const user = await User.findOne({ email });

if (!user) {
return res.render("auth/login", { error: "User not found" });
}

const match = await bcrypt.compare(password, user.password);

if (!match) {
return res.render("auth/login", { error: "Invalid password" });
}

req.session.userId = user._id;
req.session.username = user.name;

res.redirect("/dashboard");

} catch (error) {

console.log(error);
res.send("Login error");

}

};

exports.logout = (req, res) => {
  try {

    req.session.destroy();
    res.redirect("/");

  } catch (error) {
    console.log(error);
    res.send("Logout error");
  }
};