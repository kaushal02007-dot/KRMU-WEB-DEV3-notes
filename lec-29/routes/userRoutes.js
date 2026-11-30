const express =  require("express")
const {signup, login, dummy} = require("../controllers/userController")
const router = express.Router()

//CRUD OPERATIONSSSS

//SIGN UP
router.post("/signup", signup)           //abh route k baad controller b toh likhn hota h toh make new file in controllers folder
router.post("/login", login)      //post esleye use kr rhye hn kyki ham data provide kra rhye hn ....email nad password
router.get("/verify", dummy)
//total api = http://loacalhost:3000/user/signup

module.exports = router;