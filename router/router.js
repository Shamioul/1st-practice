const express = require("express");
const multer = require("multer");
const path = require("path");

const {
  showhomem,
  addstudent,
  createnewstudent,
  addalldata,
  updatestudent,
  unverifieded,
  verrifyid
} = require("../controler/controller");




const router = express.Router();

// Multer Storage Configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../public/photo")); // ✅ সঠিক পাথ ব্যবহার করা হয়েছে
  },
  filename: (req, file, cb) => {
    cb(null, file.originalname); // ✅ "file" পরিবর্তে "files" ছিল, যা ভুল
  },
});

const uploadfile = multer({ storage: storage }).single("photo");



// Routes
router.get("/home", showhomem);
router.get("/addstudent", addstudent);
router.get("/verify/:token", verrifyid);
router.get("/createnew", createnewstudent);
router.post("/createnewdata", uploadfile, addalldata);
router.get("/updatestudent", updatestudent);
router.get("/unverified", unverifieded);




module.exports = router;
