
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const auth = require("./routes/authRoutes.js")
const app = express();
connectDB();

app.use(cors());
app.use(express.json());

app.use("/api",auth);
app.use(require("./routes/bookRoutes"));

app.listen(3000, ()=>{
 console.log("Server running on port 3000");
});
