const express = require("express");
const session = require("express-session");
const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const blogRoutes = require("./routes/blogRoutes");
const sessionMiddleware = require("./middleware/sessionMiddleware");

const app = express();

connectDB();

app.set("view engine", "ejs");



app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.use(
  session({
    secret: "prince1430",
    resave: false,
    saveUninitialized: false
  })
);

app.use(sessionMiddleware);

app.use("/", authRoutes);
app.use("/", blogRoutes);



const PORT = 7000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});