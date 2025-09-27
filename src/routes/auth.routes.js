const express = require('express');
const router = express.Router();
const authController =  require("../controllers/auth.controller")

// user auth Api
router.post("/user/register",authController.registerUser)
router.post("/user/login",authController.loginUser)
router.get("/user/logout",authController.logoutUser)

// food parther auth Api
router.post("/foodpartner/register",authController.registerFoodPartner)
router.post("/foodpartner/login",authController.loginFoodPartner)
router.get("/foodpartner/logout",authController.logoutFoodPartner)



module.exports = router;