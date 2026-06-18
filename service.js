
const express = require("express");
const nodemon = require("nodemon"); // ✅ require ঠিক করা
const colors = require("colors");
const dotenv = require("dotenv").config();
const ejslayouts = require("express-ejs-layouts");
const ejsout = require("ejs");
const path = require("path");
const router = require("./router/router");

const port = process.env.SERVER_PORT || 5050;


const app = express();

app.use(express.json()); 
app.use(express.urlencoded({ extended: false }));
app.use(ejslayouts);
app.set("view engine", "ejs"); 
app.set("layout" , "layouts/layout")
app.use(express.static(path.join(__dirname ,"public")))

// app.use(express.static(path.join(__dirname, "public")));




app.use(router)
app.listen(port, () => {
  console.log(`Server is running on ${port}`); 
});

