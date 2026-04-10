require("dotenv").config();

const express = require("express");
const session = require("express-session");
const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const blogRoutes = require("./routes/blogRoutes");
const sessionMiddleware = require("./middleware/sessionMiddleware");

const app = express();

const dns = require("dns");



connectDB();



dns.setServers(["1.1.1.1", "8.8.8.8"]);


app.set("view engine", "ejs");



app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false
  })
);

app.use(sessionMiddleware);

app.use("/", authRoutes);
app.use("/", blogRoutes);



const PORT = process.env.PORT || 7000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});